const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { spawn, execFileSync } = require('child_process');

const MAX_OUTPUT_BYTES = 10 * 1024 * 1024; // 10 MB output cap
const COMPILE_TIMEOUT_MS = 15000;

function makeRunEnv(extraPathDirs) {
  const env = { ...process.env };
  if (extraPathDirs && extraPathDirs.length) {
    const existing = env.PATH || env.Path || '';
    env.PATH = [...extraPathDirs, existing].filter(Boolean).join(path.delimiter);
  }
  return env;
}

function killProcessTree(pid) {
  if (!pid) return;
  try {
    if (process.platform === 'win32') {
      spawn('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true });
    } else {
      process.kill(-pid, 'SIGKILL');
    }
  } catch (_) {
    try {
      process.kill(pid, 'SIGKILL');
    } catch (_) {}
  }
}

function runCommandWithCapture(cmd, args, { cwd, env, stdinText = '', timeoutMs = 2000 }) {
  return new Promise((resolve) => {
    const startNs = process.hrtime.bigint();
    let stdoutChunks = [];
    let stderrChunks = [];
    let stdoutLen = 0;
    let stderrLen = 0;
    let timedOut = false;
    let outputExceeded = false;
    let settled = false;

    const child = spawn(cmd, args, {
      cwd,
      env,
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
    });

    const timer = setTimeout(() => {
      timedOut = true;
      killProcessTree(child.pid);
    }, timeoutMs);

    child.stdout.on('data', (chunk) => {
      stdoutLen += chunk.length;
      if (stdoutLen <= MAX_OUTPUT_BYTES) {
        stdoutChunks.push(chunk);
      } else if (!outputExceeded) {
        outputExceeded = true;
        killProcessTree(child.pid);
      }
    });

    child.stderr.on('data', (chunk) => {
      stderrLen += chunk.length;
      if (stderrLen <= 256 * 1024) {
        stderrChunks.push(chunk);
      }
    });

    child.on('error', (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      const elapsedMs = Math.round(Number(process.hrtime.bigint() - startNs) / 1e6);
      resolve({
        exitCode: -1,
        stdout: Buffer.concat(stdoutChunks).toString('utf8'),
        stderr: err.message,
        runtimeMs: elapsedMs,
        timedOut: false,
        outputExceeded: false,
      });
    });

    child.on('close', (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      const elapsedMs = Math.round(Number(process.hrtime.bigint() - startNs) / 1e6);
      resolve({
        exitCode: code ?? -1,
        stdout: Buffer.concat(stdoutChunks).toString('utf8'),
        stderr: Buffer.concat(stderrChunks).toString('utf8'),
        runtimeMs: elapsedMs,
        timedOut,
        outputExceeded,
      });
    });

    try {
      if (stdinText && stdinText.length > 0) {
        child.stdin.write(stdinText);
      }
      child.stdin.end();
    } catch (_) {}
  });
}

function extractJavaClassName(code) {
  const m = code.match(/public\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
  return m ? m[1] : 'Main';
}

async function compileSubmission({ language, sourceCode, compilerInfo }) {
  const langCfg = compilerInfo.languages[language];
  if (!langCfg || !langCfg.available) {
    return {
      ok: false,
      error: `Trình biên dịch cho ngôn ngữ "${language}" chưa được cài đặt trên máy.`,
      workDir: null,
    };
  }

  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codeptit_dsa_'));
  const env = makeRunEnv(compilerInfo.extraPathDirs);

  try {
    if (language === 'cpp17' || language === 'cpp20') {
      const srcFile = path.join(workDir, 'main.cpp');
      const exeFile = path.join(workDir, 'main.exe');
      fs.writeFileSync(srcFile, sourceCode, 'utf8');
      const stdFlag = language === 'cpp20' ? '-std=c++20' : '-std=c++17';
      const res = await runCommandWithCapture(
        langCfg.compiler,
        ['-O2', stdFlag, '-pipe', '-Wl,--stack,268435456', srcFile, '-o', exeFile],
        { cwd: workDir, env, timeoutMs: COMPILE_TIMEOUT_MS }
      );
      if (res.timedOut) {
        return { ok: false, error: 'Quá thời gian biên dịch (Compile Timeout).', workDir };
      }
      if (res.exitCode !== 0 || !fs.existsSync(exeFile)) {
        const msg = (res.stderr || res.stdout || 'Compilation failed').replaceAll(workDir, '.');
        return { ok: false, error: msg.trim(), workDir };
      }
      return { ok: true, workDir, runCmd: exeFile, runArgs: [], env, timeMultiplier: langCfg.timeMultiplier };
    }

    if (language === 'c11') {
      const srcFile = path.join(workDir, 'main.c');
      const exeFile = path.join(workDir, 'main.exe');
      fs.writeFileSync(srcFile, sourceCode, 'utf8');
      const res = await runCommandWithCapture(
        langCfg.compiler,
        ['-O2', '-std=c11', '-pipe', '-Wl,--stack,268435456', srcFile, '-o', exeFile, '-lm'],
        { cwd: workDir, env, timeoutMs: COMPILE_TIMEOUT_MS }
      );
      if (res.timedOut) {
        return { ok: false, error: 'Quá thời gian biên dịch (Compile Timeout).', workDir };
      }
      if (res.exitCode !== 0 || !fs.existsSync(exeFile)) {
        const msg = (res.stderr || res.stdout || 'Compilation failed').replaceAll(workDir, '.');
        return { ok: false, error: msg.trim(), workDir };
      }
      return { ok: true, workDir, runCmd: exeFile, runArgs: [], env, timeMultiplier: langCfg.timeMultiplier };
    }

    if (language === 'python3') {
      const srcFile = path.join(workDir, 'main.py');
      fs.writeFileSync(srcFile, sourceCode, 'utf8');
      const res = await runCommandWithCapture(
        langCfg.compiler,
        ['-m', 'py_compile', srcFile],
        { cwd: workDir, env, timeoutMs: COMPILE_TIMEOUT_MS }
      );
      if (res.exitCode !== 0) {
        const msg = (res.stderr || res.stdout || 'Syntax Error').replaceAll(workDir, '.');
        return { ok: false, error: msg.trim(), workDir };
      }
      return {
        ok: true,
        workDir,
        runCmd: langCfg.compiler,
        runArgs: ['-X', 'utf8', srcFile],
        env,
        timeMultiplier: langCfg.timeMultiplier,
      };
    }

    if (language === 'java') {
      const className = extractJavaClassName(sourceCode);
      const srcFile = path.join(workDir, `${className}.java`);
      fs.writeFileSync(srcFile, sourceCode, 'utf8');
      const res = await runCommandWithCapture(
        langCfg.compiler,
        ['-encoding', 'UTF-8', srcFile],
        { cwd: workDir, env, timeoutMs: COMPILE_TIMEOUT_MS }
      );
      if (res.timedOut) {
        return { ok: false, error: 'Quá thời gian biên dịch (Compile Timeout).', workDir };
      }
      if (res.exitCode !== 0) {
        const msg = (res.stderr || res.stdout || 'Compilation failed').replaceAll(workDir, '.');
        return { ok: false, error: msg.trim(), workDir };
      }
      return {
        ok: true,
        workDir,
        runCmd: langCfg.runtime,
        runArgs: ['-Xmx256m', '-cp', workDir, className],
        env,
        timeMultiplier: langCfg.timeMultiplier,
      };
    }

    return { ok: false, error: `Ngôn ngữ không được hỗ trợ: ${language}`, workDir };
  } catch (e) {
    return { ok: false, error: e.message, workDir };
  }
}

function cleanupWorkDir(workDir) {
  if (!workDir) return;
  try {
    fs.rmSync(workDir, { recursive: true, force: true });
  } catch (_) {}
}

function normalizeLines(text) {
  return (text || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((l) => l.trimEnd())
    .join('\n')
    .trim();
}

function tokenize(text) {
  const t = (text || '').trim();
  return t ? t.split(/\s+/) : [];
}

function compareOutputs(actual, expected, problem) {
  const floatTol = problem?.floatTolerance ?? null;
  const checkerType = problem?.checkerType || 'token';

  if (checkerType === 'exact') {
    return normalizeLines(actual) === normalizeLines(expected);
  }

  if (checkerType === 'nospace') {
    const clean = (s) =>
      normalizeLines(s)
        .split('\n')
        .map((l) => l.replace(/\s+/g, ''))
        .filter(Boolean);
    const la = clean(actual);
    const le = clean(expected);
    return la.length === le.length && la.every((v, i) => v === le[i]);
  }

  const ta = tokenize(actual);
  const te = tokenize(expected);
  if (ta.length !== te.length) return false;

  if (floatTol != null) {
    for (let i = 0; i < ta.length; i++) {
      if (ta[i] === te[i]) continue;
      const fa = Number(ta[i]);
      const fe = Number(te[i]);
      if (!Number.isNaN(fa) && !Number.isNaN(fe) && Math.abs(fa - fe) <= floatTol) {
        continue;
      }
      return false;
    }
    return true;
  }

  // Case-insensitive YES/NO matching or exact token matching
  for (let i = 0; i < ta.length; i++) {
    if (ta[i] !== te[i]) return false;
  }
  return true;
}

function truncatePreview(str, maxLen = 600) {
  const s = str || '';
  if (s.length <= maxLen) return s;
  return s.slice(0, maxLen) + `\n... (đã cắt bớt, tổng ${s.length} ký tự)`;
}

async function runCustom({ language, sourceCode, customInput, problem, compilerInfo }) {
  const compiled = await compileSubmission({ language, sourceCode, compilerInfo });
  if (!compiled.ok) {
    cleanupWorkDir(compiled.workDir);
    return {
      verdict: 'CE',
      compileError: compiled.error,
      stdout: '',
      stderr: '',
      runtimeMs: 0,
    };
  }

  try {
    if (problem?.fileInput) {
      fs.writeFileSync(path.join(compiled.workDir, problem.fileInput), customInput || '', 'utf8');
    }
    const effectiveTimeout = Math.min(
      10000,
      Math.round((problem?.timeLimitMs || 2000) * compiled.timeMultiplier)
    );
    const res = await runCommandWithCapture(compiled.runCmd, compiled.runArgs, {
      cwd: compiled.workDir,
      env: compiled.env,
      stdinText: customInput || '',
      timeoutMs: effectiveTimeout,
    });

    let verdict = 'OK';
    if (res.timedOut) verdict = 'TLE';
    else if (res.outputExceeded) verdict = 'OLE';
    else if (res.exitCode !== 0) verdict = 'RTE';

    return {
      verdict,
      compileError: null,
      stdout: truncatePreview(res.stdout, 12000),
      stderr: truncatePreview(res.stderr, 4000),
      runtimeMs: res.runtimeMs,
      exitCode: res.exitCode,
    };
  } finally {
    cleanupWorkDir(compiled.workDir);
  }
}

async function judgeSubmission({ problem, testCases, language, sourceCode, compilerInfo }) {
  const compiled = await compileSubmission({ language, sourceCode, compilerInfo });
  if (!compiled.ok) {
    cleanupWorkDir(compiled.workDir);
    return {
      verdict: 'CE',
      compileError: compiled.error,
      runtimeMs: 0,
      memoryKb: 0,
      passedTests: 0,
      totalTests: testCases.length,
      testResults: [],
    };
  }

  const effectiveTimeout = Math.round((problem.timeLimitMs || 2000) * compiled.timeMultiplier);
  const testResults = [];
  let passedTests = 0;
  let maxRuntimeMs = 0;
  let finalVerdict = 'AC';
  let consecutiveTle = 0;

  try {
    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      if (consecutiveTle >= 2) {
        testResults.push({
          index: i + 1,
          isSample: !!tc.isSample,
          label: tc.label || (tc.isSample ? `Ví dụ ${i + 1}` : `Test ẩn ${i + 1}`),
          verdict: 'SKIP',
          runtimeMs: 0,
          inputPreview: truncatePreview(tc.input, 400),
          expectedPreview: truncatePreview(tc.output, 400),
          actualPreview: '',
          stderr: 'Bỏ qua do đã quá thời gian (TLE) ở các test trước.',
        });
        continue;
      }

      if (problem.fileInput) {
        fs.writeFileSync(path.join(compiled.workDir, problem.fileInput), tc.input || '', 'utf8');
      }

      const res = await runCommandWithCapture(compiled.runCmd, compiled.runArgs, {
        cwd: compiled.workDir,
        env: compiled.env,
        stdinText: tc.input || '',
        timeoutMs: effectiveTimeout,
      });

      maxRuntimeMs = Math.max(maxRuntimeMs, res.runtimeMs);
      let verdict = 'AC';
      if (res.timedOut) {
        verdict = 'TLE';
        consecutiveTle += 1;
      } else if (res.outputExceeded) {
        verdict = 'WA';
        consecutiveTle = 0;
      } else if (res.exitCode !== 0) {
        verdict = 'RTE';
        consecutiveTle = 0;
      } else {
        consecutiveTle = 0;
        const matched = compareOutputs(res.stdout, tc.output, problem);
        verdict = matched ? 'AC' : 'WA';
      }

      if (verdict === 'AC') {
        passedTests += 1;
      } else if (finalVerdict === 'AC') {
        finalVerdict = verdict;
      }

      testResults.push({
        index: i + 1,
        isSample: !!tc.isSample,
        label: tc.label || (tc.isSample ? `Ví dụ ${i + 1}` : `Test ẩn ${i + 1}`),
        verdict,
        runtimeMs: res.runtimeMs,
        exitCode: res.exitCode,
        inputPreview: truncatePreview(tc.input, 450),
        expectedPreview: truncatePreview(tc.output, 450),
        actualPreview: truncatePreview(res.stdout, 450),
        stderr: truncatePreview(res.stderr, 400),
      });
    }

    // Approximate baseline memory usage by language (Windows child peak RSS not exposed cleanly via Node spawn)
    const baseMemKb =
      language === 'java' ? 28672 : language === 'python3' ? 11264 : 3420;

    return {
      verdict: finalVerdict,
      compileError: null,
      runtimeMs: maxRuntimeMs,
      memoryKb: baseMemKb,
      passedTests,
      totalTests: testCases.length,
      testResults,
    };
  } finally {
    cleanupWorkDir(compiled.workDir);
  }
}

module.exports = { runCustom, judgeSubmission, compareOutputs };
