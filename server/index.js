const express = require('express');
const fs = require('fs');
const path = require('path');
const { detectCompilers, STARTER_TEMPLATES } = require('./compilers');
const store = require('./store');
const { runCustom, judgeSubmission } = require('./judge');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = path.join(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const TESTS_DIR = path.join(DATA_DIR, 'tests');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

app.use(express.json({ limit: '2mb' }));

// Load static datasets into memory on startup
let problems = [];
let problemsByCode = new Map();
let solutions = {};
const compilerInfo = detectCompilers();

function loadDatasets() {
  const probPath = path.join(DATA_DIR, 'problems.json');
  problems = JSON.parse(fs.readFileSync(probPath, 'utf8'));
  problemsByCode = new Map(problems.map((p) => [p.code, p]));
  const solPath = path.join(DATA_DIR, 'solutions.json');
  if (fs.existsSync(solPath)) {
    solutions = JSON.parse(fs.readFileSync(solPath, 'utf8'));
  }
}

loadDatasets();

function getTestCasesForProblem(problem) {
  const testFile = path.join(TESTS_DIR, `${problem.code}.json`);
  if (fs.existsSync(testFile)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(testFile, 'utf8'));
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (_) {}
  }
  return (problem.samples || []).map((s, idx) => ({
    label: `Ví dụ ${idx + 1}`,
    isSample: true,
    input: s.input || '',
    output: s.output || '',
  }));
}

function getTestCount(code) {
  const testFile = path.join(TESTS_DIR, `${code}.json`);
  if (fs.existsSync(testFile)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(testFile, 'utf8'));
      if (Array.isArray(parsed)) return parsed.length;
    } catch (_) {}
  }
  const p = problemsByCode.get(code);
  return p?.samples?.length || 1;
}

// Serialize judge queue to prevent CPU contention skewing runtime measurements
let judgeQueue = Promise.resolve();
function enqueueJudge(fn) {
  const next = judgeQueue.then(fn, fn);
  judgeQueue = next.catch(() => {});
  return next;
}

// Serve static assets (offline problem images + logo)
app.use('/images', express.static(path.join(PUBLIC_DIR, 'images')));

// API Routes
app.get('/api/meta', (req, res) => {
  const userStore = store.loadStore();
  const statusMap = store.getStatusMap();
  const solvedCount = Object.values(statusMap).filter((s) => s.status === 'AC').length;
  const attemptedCount = Object.keys(statusMap).length;

  const topicOrder = [
    'Mở đầu',
    'Sinh kế tiếp',
    'Quay lui - Nhánh cận',
    'Giải thuật tham lam',
    'Chia và trị',
    'Quy hoạch động',
    'Sắp xếp - Tìm kiếm',
    'Ngăn xếp',
    'Hàng đợi',
    'Duyệt đồ thị',
    'Đồ thị nâng cao',
    'Cây nhị phân',
  ];

  const topicStats = topicOrder.map((topic) => {
    const inTopic = problems.filter((p) => p.topic === topic);
    const solved = inTopic.filter((p) => statusMap[p.code]?.status === 'AC').length;
    const wrong = inTopic.filter((p) => statusMap[p.code] && statusMap[p.code].status !== 'AC').length;
    return { topic, total: inTopic.length, solved, wrong };
  });

  const diffStats = [1, 2, 3, 4, 5].map((d) => {
    const inDiff = problems.filter((p) => p.difficulty === d);
    const solved = inDiff.filter((p) => statusMap[p.code]?.status === 'AC').length;
    return { difficulty: d, total: inDiff.length, solved };
  });

  // Daily activity for last 60 days
  const dailyMap = {};
  for (const sub of userStore.submissions) {
    const day = (sub.submittedAt || '').slice(0, 10);
    if (!day) continue;
    if (!dailyMap[day]) dailyMap[day] = { total: 0, ac: 0 };
    dailyMap[day].total += 1;
    if (sub.verdict === 'AC') dailyMap[day].ac += 1;
  }

  res.json({
    totalProblems: problems.length,
    solvedCount,
    attemptedCount,
    totalSubmissions: userStore.submissions.length,
    profile: userStore.profile,
    languages: compilerInfo.languages,
    templates: STARTER_TEMPLATES,
    topicStats,
    diffStats,
    dailyActivity: dailyMap,
    bookmarksCount: userStore.bookmarks.length,
    learnedLessons: userStore.learnedLessons || [],
    mode: 'local',
  });
});

app.get('/api/problems', (req, res) => {
  const userStore = store.loadStore();
  const statusMap = store.getStatusMap();
  const bookmarkSet = new Set(userStore.bookmarks);

  const list = problems.map((p) => ({
    code: p.code,
    title: p.title,
    topic: p.topic,
    difficulty: p.difficulty,
    timeLimitMs: p.timeLimitMs,
    memoryLimitKb: p.memoryLimitKb,
    hasImages: !!p.hasImages,
    imageCount: (p.images || []).length,
    testCount: p.testCount || getTestCount(p.code),
    status: statusMap[p.code]?.status || null,
    attempts: statusMap[p.code]?.attempts || 0,
    bestRuntimeMs: statusMap[p.code]?.bestRuntimeMs ?? null,
    bookmarked: bookmarkSet.has(p.code),
  }));

  res.json({ problems: list });
});

app.get('/api/problems/:code', (req, res) => {
  const code = req.params.code.toUpperCase();
  const problem = problemsByCode.get(code);
  if (!problem) {
    return res.status(404).json({ error: `Không tìm thấy bài tập ${code}` });
  }

  const userStore = store.loadStore();
  const statusMap = store.getStatusMap();
  const idx = problems.findIndex((p) => p.code === code);
  const prevCode = idx > 0 ? problems[idx - 1].code : null;
  const nextCode = idx < problems.length - 1 ? problems[idx + 1].code : null;
  const testCases = getTestCasesForProblem(problem);

  const problemSubs = userStore.submissions
    .filter((s) => s.problemCode === code)
    .slice(0, 30)
    .map(({ sourceCode, testResults, ...summary }) => summary);

  const drafts = {};
  for (const langId of Object.keys(compilerInfo.languages)) {
    const d = store.getDraft(code, langId);
    if (d !== null) drafts[langId] = d;
  }

  res.json({
    problem: {
      ...problem,
      testCount: testCases.length,
      sampleCount: testCases.filter((t) => t.isSample).length,
      hiddenCount: testCases.filter((t) => !t.isSample).length,
      hasReferenceSolution: !!solutions[code],
    },
    prevCode,
    nextCode,
    status: statusMap[code]?.status || null,
    bookmarked: userStore.bookmarks.includes(code),
    note: userStore.notes[code] || '',
    drafts,
    submissions: problemSubs,
  });
});

app.get('/api/problems/:code/solution', (req, res) => {
  const code = req.params.code.toUpperCase();
  const sol = solutions[code];
  if (!sol) {
    return res.status(404).json({ error: 'Chưa có code mẫu cho bài này.' });
  }
  res.json({ code, language: 'cpp17', source: sol.source, solutionCode: sol.code });
});

app.post('/api/run', async (req, res) => {
  const { problemCode, language, sourceCode, customInput } = req.body || {};
  if (!sourceCode || !sourceCode.trim()) {
    return res.status(400).json({ error: 'Mã nguồn không được để trống.' });
  }
  const problem = problemsByCode.get((problemCode || '').toUpperCase()) || null;

  try {
    const result = await enqueueJudge(() =>
      runCustom({
        language: language || 'cpp17',
        sourceCode,
        customInput: customInput ?? '',
        problem,
        compilerInfo,
      })
    );
    res.json(result);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/submit', async (req, res) => {
  const { problemCode, language = 'cpp17', sourceCode } = req.body || {};
  const code = (problemCode || '').toUpperCase();
  const problem = problemsByCode.get(code);
  if (!problem) {
    return res.status(404).json({ error: `Không tìm thấy bài tập ${code}` });
  }
  if (!sourceCode || !sourceCode.trim()) {
    return res.status(400).json({ error: 'Mã nguồn không được để trống.' });
  }

  // Save draft automatically on submit
  store.saveDraft(code, language, sourceCode);

  const testCases = getTestCasesForProblem(problem);
  const langLabel = compilerInfo.languages[language]?.shortLabel || language;

  try {
    const judgeRes = await enqueueJudge(() =>
      judgeSubmission({
        problem,
        testCases,
        language,
        sourceCode,
        compilerInfo,
      })
    );

    const record = store.addSubmission({
      problemCode: problem.code,
      problemTitle: problem.title,
      topic: problem.topic,
      language,
      languageLabel: langLabel,
      verdict: judgeRes.verdict,
      runtimeMs: judgeRes.runtimeMs,
      memoryKb: judgeRes.memoryKb,
      passedTests: judgeRes.passedTests,
      totalTests: judgeRes.totalTests,
      compileError: judgeRes.compileError,
      testResults: judgeRes.testResults,
      sourceCode,
    });

    res.json({ submission: record });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/submissions', (req, res) => {
  const userStore = store.loadStore();
  const { problemCode, verdict, language, limit = 100 } = req.query;
  let list = userStore.submissions;
  if (problemCode) {
    const q = problemCode.toUpperCase();
    list = list.filter(
      (s) => s.problemCode.includes(q) || (s.problemTitle || '').toUpperCase().includes(q)
    );
  }
  if (verdict && verdict !== 'ALL') {
    list = list.filter((s) => s.verdict === verdict);
  }
  if (language && language !== 'ALL') {
    list = list.filter((s) => s.language === language);
  }
  const lim = Math.min(500, Math.max(1, Number(limit) || 100));
  res.json({
    total: list.length,
    submissions: list.slice(0, lim).map(({ sourceCode, testResults, ...summary }) => summary),
  });
});

app.get('/api/submissions/:id', (req, res) => {
  const id = Number(req.params.id);
  const userStore = store.loadStore();
  const sub = userStore.submissions.find((s) => s.id === id);
  if (!sub) return res.status(404).json({ error: 'Không tìm thấy bài nộp.' });
  res.json({ submission: sub });
});

app.post('/api/drafts', (req, res) => {
  const { problemCode, language, sourceCode } = req.body || {};
  if (!problemCode || !language) return res.status(400).json({ error: 'Thiếu tham số.' });
  store.saveDraft(problemCode.toUpperCase(), language, sourceCode || '');
  res.json({ ok: true });
});

app.post('/api/bookmarks/:code', (req, res) => {
  const code = req.params.code.toUpperCase();
  const bookmarked = store.toggleBookmark(code);
  res.json({ code, bookmarked });
});

app.post('/api/learn/:id', (req, res) => {
  const learnedLessons = store.toggleLearnedLesson(req.params.id);
  res.json({ learnedLessons });
});

app.post('/api/notes/:code', (req, res) => {
  const code = req.params.code.toUpperCase();
  const note = store.saveNote(code, req.body?.note || '');
  res.json({ code, note });
});

app.patch('/api/profile', (req, res) => {
  const allowed = ['name', 'studentId', 'darkMode', 'layoutMode', 'showHiddenDiff', 'defaultLanguage'];
  const patch = {};
  for (const k of allowed) {
    if (req.body && req.body[k] !== undefined) patch[k] = req.body[k];
  }
  const profile = store.updateProfile(patch);
  res.json({ profile });
});

app.get('/api/export', (req, res) => {
  const data = store.loadStore();
  res.setHeader('Content-Disposition', 'attachment; filename="codeptit_dsa_progress.json"');
  res.json(data);
});

app.post('/api/import', (req, res) => {
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({ error: 'Dữ liệu JSON không hợp lệ.' });
  }
  store.replaceAllData(req.body);
  res.json({ ok: true });
});

// Serve built React SPA
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Not found' });
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send('CodePTIT DSA Server đang chạy. Hãy chạy "npm run build" để biên dịch giao diện.');
  });
}

app.listen(PORT, '127.0.0.1', () => {
  console.log(`\n======================================================`);
  console.log(`  CodePTIT DSA Offline Judge đang chạy!`);
  console.log(`  Truy cập ngay: http://localhost:${PORT}`);
  console.log(`  Tổng số bài DSA: ${problems.length} bài`);
  const avail = Object.values(compilerInfo.languages)
    .filter((l) => l.available)
    .map((l) => l.shortLabel)
    .join(', ');
  console.log(`  Trình biên dịch sẵn sàng: ${avail}`);
  console.log(`======================================================\n`);
});
