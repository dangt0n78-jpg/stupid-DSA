// Browser-side Static Store + Online Judge Engine for GitHub Pages (zero backend required)

const STORAGE_KEY = 'codeptit_dsa_user_data_v1';

export const TOPIC_ORDER = [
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

export const STARTER_TEMPLATES = {
  cpp17: `#include <bits/stdc++.h>
using namespace std;

void solve() {
    // Viết lời giải của bạn tại đây
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    cin >> t;
    while (t--) {
        solve();
    }
    return 0;
}
`,
  cpp20: `#include <bits/stdc++.h>
using namespace std;

void solve() {
    // Viết lời giải của bạn tại đây
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    cin >> t;
    while (t--) {
        solve();
    }
    return 0;
}
`,
  c11: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        // Viết lời giải của bạn tại đây
    }
    return 0;
}
`,
  python3: `import sys

def solve():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    # Viết lời giải của bạn tại đây

if __name__ == "__main__":
    solve()
`,
  java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int t = sc.nextInt();
        while (t-- > 0) {
            // Viết lời giải của bạn tại đây
        }
    }
}
`,
};

export const STATIC_LANGUAGES = {
  cpp17: {
    id: 'cpp17',
    label: 'C++ (G++ 17 / Cloud)',
    shortLabel: 'C++17',
    ext: '.cpp',
    codemirrorLang: 'cpp',
    available: true,
    version: 'GCC 14 (Compiler Explorer Sandbox)',
    timeMultiplier: 1.0,
    godboltId: 'g141',
    godboltOpts: '-O2 -std=c++17',
  },
  cpp20: {
    id: 'cpp20',
    label: 'C++ (G++ 20 / Cloud)',
    shortLabel: 'C++20',
    ext: '.cpp',
    codemirrorLang: 'cpp',
    available: true,
    version: 'GCC 14 (Compiler Explorer Sandbox)',
    timeMultiplier: 1.0,
    godboltId: 'g141',
    godboltOpts: '-O2 -std=c++20',
  },
  c11: {
    id: 'c11',
    label: 'C (GCC 11 / Cloud)',
    shortLabel: 'C',
    ext: '.c',
    codemirrorLang: 'cpp',
    available: true,
    version: 'GCC C 14 (Compiler Explorer Sandbox)',
    timeMultiplier: 1.0,
    godboltId: 'cg141',
    godboltOpts: '-O2 -std=c11',
  },
  python3: {
    id: 'python3',
    label: 'Python 3 (Cloud)',
    shortLabel: 'Python 3',
    ext: '.py',
    codemirrorLang: 'python',
    available: true,
    version: 'Python 3.12 (Compiler Explorer Sandbox)',
    timeMultiplier: 2.5,
    godboltId: 'python312',
    godboltOpts: '',
  },
  java: {
    id: 'java',
    label: 'Java (JDK 21 / Cloud)',
    shortLabel: 'Java',
    ext: '.java',
    codemirrorLang: 'java',
    available: true,
    version: 'JDK 21 (Compiler Explorer Sandbox)',
    timeMultiplier: 1.8,
    godboltId: 'java2100',
    godboltOpts: '',
  },
};

const DEFAULT_STORE = {
  nextSubmissionId: 1001,
  profile: {
    name: 'Sinh viên PTIT',
    studentId: 'B24DCCN001',
    darkMode: false,
    layoutMode: 'split',
    showHiddenDiff: true,
    defaultLanguage: 'cpp17',
  },
  submissions: [],
  drafts: {},
  bookmarks: [],
  notes: {},
  learnedLessons: [],
};

let problemsCache = null;
let solutionsCache = null;
const testsCache = new Map();

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STORE,
        ...parsed,
        profile: { ...DEFAULT_STORE.profile, ...(parsed.profile || {}) },
        submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
        drafts: parsed.drafts || {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        notes: parsed.notes || {},
        learnedLessons: Array.isArray(parsed.learnedLessons) ? parsed.learnedLessons : [],
      };
    }
  } catch (_) {}
  return JSON.parse(JSON.stringify(DEFAULT_STORE));
}

function saveStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (_) {}
}

function getStatusMap(store) {
  const statusMap = {};
  for (let i = store.submissions.length - 1; i >= 0; i--) {
    const s = store.submissions[i];
    const prev = statusMap[s.problemCode];
    if (!prev) {
      statusMap[s.problemCode] = {
        status: s.verdict,
        attempts: 1,
        bestRuntimeMs: s.verdict === 'AC' ? s.runtimeMs : null,
        lastSubmittedAt: s.submittedAt,
      };
    } else {
      prev.attempts += 1;
      prev.lastSubmittedAt = s.submittedAt;
      if (s.verdict === 'AC') {
        prev.status = 'AC';
        prev.bestRuntimeMs =
          prev.bestRuntimeMs == null ? s.runtimeMs : Math.min(prev.bestRuntimeMs, s.runtimeMs);
      } else if (prev.status !== 'AC') {
        prev.status = s.verdict;
      }
    }
  }
  return statusMap;
}

async function ensureProblems() {
  if (problemsCache) return problemsCache;
  const res = await fetch('./static-data/problems.json');
  if (!res.ok) throw new Error('Không thể tải dữ liệu đề bài tĩnh.');
  problemsCache = await res.json();
  return problemsCache;
}

async function ensureSolutions() {
  if (solutionsCache) return solutionsCache;
  const res = await fetch('./static-data/solutions.json');
  if (!res.ok) return {};
  solutionsCache = await res.json();
  return solutionsCache;
}

async function ensureTests(problem) {
  const code = problem.code;
  if (testsCache.has(code)) return testsCache.get(code);
  try {
    const res = await fetch(`./static-data/tests/${encodeURIComponent(code)}.json`);
    if (res.ok) {
      const list = await res.json();
      if (Array.isArray(list) && list.length > 0) {
        testsCache.set(code, list);
        return list;
      }
    }
  } catch (_) {}
  const fallback = (problem.samples || []).map((s, idx) => ({
    label: `Ví dụ ${idx + 1}`,
    isSample: true,
    input: s.input || '',
    output: s.output || '',
  }));
  testsCache.set(code, fallback);
  return fallback;
}

function stripAnsi(str) {
  return (str || '').replace(/\x1B\[[0-9;]*[A-Za-z]/g, '');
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
      if (!Number.isNaN(fa) && !Number.isNaN(fe) && Math.abs(fa - fe) <= floatTol) continue;
      return false;
    }
    return true;
  }
  return ta.every((val, i) => val === te[i]);
}

function truncatePreview(str, maxLen = 450) {
  const s = str || '';
  return s.length <= maxLen ? s : s.slice(0, maxLen) + `\n... (đã cắt bớt, tổng ${s.length} ký tự)`;
}

async function execViaGodbolt({ language, sourceCode, stdinText }) {
  const lang = STATIC_LANGUAGES[language] || STATIC_LANGUAGES.cpp17;
  let preparedSource = sourceCode;
  if (language === 'java') {
    preparedSource = sourceCode.replace(/\bpublic\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/, 'class $1');
  }

  const payload = {
    source: preparedSource,
    options: {
      userArguments: lang.godboltOpts || '',
      compilerOptions: { executorRequest: true },
      executeParameters: { args: [], stdin: stdinText || '' },
    },
  };

  const res = await fetch(`https://godbolt.org/api/compiler/${lang.godboltId}/compile`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Máy chủ biên dịch online trả về lỗi HTTP ${res.status}`);
  }
  const data = await res.json();
  const buildCode = data.buildResult?.code ?? 0;
  const compileStderr = stripAnsi((data.buildResult?.stderr || []).map((x) => x.text).join('\n'));
  const execStdout = (data.stdout || []).map((x) => x.text).join('\n');
  const execStderr = stripAnsi((data.stderr || []).map((x) => x.text).join('\n'));

  if ((buildCode !== 0 || (!data.didExecute && !data.timedOut)) && language !== 'python3') {
    return {
      compiled: false,
      compileError: (compileStderr || execStderr || 'Lỗi biên dịch (Compilation Error)').trim(),
      stdout: '',
      stderr: '',
      runtimeMs: 0,
      exitCode: buildCode,
      timedOut: false,
    };
  }

  if (language === 'python3' && !data.didExecute && data.code !== 0 && !data.timedOut) {
    return {
      compiled: false,
      compileError: (execStderr || compileStderr || 'Syntax Error').trim(),
      stdout: '',
      stderr: '',
      runtimeMs: 0,
      exitCode: data.code,
      timedOut: false,
    };
  }

  return {
    compiled: true,
    compileError: null,
    stdout: execStdout,
    stderr: execStderr,
    runtimeMs: Math.max(1, Math.round(Number(data.execTime) || 10)),
    exitCode: data.code ?? 0,
    timedOut: !!data.timedOut,
  };
}

export const staticApi = {
  async getMeta() {
    const problems = await ensureProblems();
    const store = loadStore();
    const statusMap = getStatusMap(store);
    const solvedCount = Object.values(statusMap).filter((s) => s.status === 'AC').length;
    const attemptedCount = Object.keys(statusMap).length;

    const topicStats = TOPIC_ORDER.map((topic) => {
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

    const dailyMap = {};
    for (const sub of store.submissions) {
      const day = (sub.submittedAt || '').slice(0, 10);
      if (!day) continue;
      if (!dailyMap[day]) dailyMap[day] = { total: 0, ac: 0 };
      dailyMap[day].total += 1;
      if (sub.verdict === 'AC') dailyMap[day].ac += 1;
    }

    return {
      mode: 'static',
      totalProblems: problems.length,
      solvedCount,
      attemptedCount,
      totalSubmissions: store.submissions.length,
      profile: store.profile,
      languages: STATIC_LANGUAGES,
      templates: STARTER_TEMPLATES,
      topicStats,
      diffStats,
      dailyActivity: dailyMap,
      bookmarksCount: store.bookmarks.length,
      learnedLessons: store.learnedLessons || [],
    };
  },

  async getProblems() {
    const problems = await ensureProblems();
    const store = loadStore();
    const statusMap = getStatusMap(store);
    const bookmarkSet = new Set(store.bookmarks);

    return {
      problems: problems.map((p) => ({
        code: p.code,
        title: p.title,
        topic: p.topic,
        difficulty: p.difficulty,
        timeLimitMs: p.timeLimitMs,
        memoryLimitKb: p.memoryLimitKb,
        hasImages: !!p.hasImages,
        imageCount: (p.images || []).length,
        testCount: p.testCount || p.samples?.length || 1,
        status: statusMap[p.code]?.status || null,
        attempts: statusMap[p.code]?.attempts || 0,
        bestRuntimeMs: statusMap[p.code]?.bestRuntimeMs ?? null,
        bookmarked: bookmarkSet.has(p.code),
      })),
    };
  },

  async getProblem(code) {
    const upper = code.toUpperCase();
    const problems = await ensureProblems();
    const solutions = await ensureSolutions();
    const idx = problems.findIndex((p) => p.code === upper);
    if (idx < 0) throw new Error(`Không tìm thấy bài tập ${upper}`);

    const problem = problems[idx];
    const testCases = await ensureTests(problem);
    const store = loadStore();
    const statusMap = getStatusMap(store);

    const drafts = {};
    for (const langId of Object.keys(STATIC_LANGUAGES)) {
      const d = store.drafts[`${upper}::${langId}`];
      if (d !== undefined) drafts[langId] = d;
    }

    const problemSubs = store.submissions
      .filter((s) => s.problemCode === upper)
      .slice(0, 30)
      .map(({ sourceCode, testResults, ...summary }) => summary);

    return {
      problem: {
        ...problem,
        testCount: testCases.length,
        sampleCount: testCases.filter((t) => t.isSample).length,
        hiddenCount: testCases.filter((t) => !t.isSample).length,
        hasReferenceSolution: !!solutions[upper],
      },
      prevCode: idx > 0 ? problems[idx - 1].code : null,
      nextCode: idx < problems.length - 1 ? problems[idx + 1].code : null,
      status: statusMap[upper]?.status || null,
      bookmarked: store.bookmarks.includes(upper),
      note: store.notes[upper] || '',
      drafts,
      submissions: problemSubs,
    };
  },

  async getSolution(code) {
    const upper = code.toUpperCase();
    const solutions = await ensureSolutions();
    const sol = solutions[upper];
    if (!sol) throw new Error('Chưa có code mẫu cho bài này.');
    return { code: upper, language: 'cpp17', source: sol.source, solutionCode: sol.code };
  },

  async runCode({ language = 'cpp17', sourceCode, customInput = '' }) {
    if (!sourceCode || !sourceCode.trim()) throw new Error('Mã nguồn không được để trống.');
    const res = await execViaGodbolt({ language, sourceCode, stdinText: customInput });
    if (!res.compiled) {
      return { verdict: 'CE', compileError: res.compileError, stdout: '', stderr: '', runtimeMs: 0 };
    }
    let verdict = 'OK';
    if (res.timedOut) verdict = 'TLE';
    else if (res.exitCode !== 0) verdict = 'RTE';
    return {
      verdict,
      compileError: null,
      stdout: res.stdout,
      stderr: res.stderr,
      runtimeMs: res.runtimeMs,
      exitCode: res.exitCode,
    };
  },

  async submitCode({ problemCode, language = 'cpp17', sourceCode }) {
    const upper = (problemCode || '').toUpperCase();
    const problems = await ensureProblems();
    const problem = problems.find((p) => p.code === upper);
    if (!problem) throw new Error(`Không tìm thấy bài tập ${upper}`);
    if (!sourceCode || !sourceCode.trim()) throw new Error('Mã nguồn không được để trống.');

    const store = loadStore();
    store.drafts[`${upper}::${language}`] = sourceCode;
    saveStore(store);

    const testCases = await ensureTests(problem);
    const langLabel = STATIC_LANGUAGES[language]?.shortLabel || language;
    const testResults = [];
    let passedTests = 0;
    let maxRuntimeMs = 0;
    let finalVerdict = 'AC';
    let compileError = null;

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const execRes = await execViaGodbolt({ language, sourceCode, stdinText: tc.input || '' });
      if (!execRes.compiled) {
        finalVerdict = 'CE';
        compileError = execRes.compileError;
        break;
      }

      maxRuntimeMs = Math.max(maxRuntimeMs, execRes.runtimeMs);
      let verdict = 'AC';
      if (execRes.timedOut) verdict = 'TLE';
      else if (execRes.exitCode !== 0) verdict = 'RTE';
      else verdict = compareOutputs(execRes.stdout, tc.output, problem) ? 'AC' : 'WA';

      if (verdict === 'AC') passedTests += 1;
      else if (finalVerdict === 'AC') finalVerdict = verdict;

      testResults.push({
        index: i + 1,
        isSample: !!tc.isSample,
        label: tc.label || (tc.isSample ? `Ví dụ ${i + 1}` : `Test ẩn ${i + 1}`),
        verdict,
        runtimeMs: execRes.runtimeMs,
        exitCode: execRes.exitCode,
        inputPreview: truncatePreview(tc.input, 450),
        expectedPreview: truncatePreview(tc.output, 450),
        actualPreview: truncatePreview(execRes.stdout, 450),
        stderr: truncatePreview(execRes.stderr, 400),
      });
    }

    const baseMemKb = language === 'java' ? 28672 : language === 'python3' ? 11264 : 3420;
    const latestStore = loadStore();
    const record = {
      id: latestStore.nextSubmissionId++,
      submittedAt: new Date().toISOString(),
      problemCode: problem.code,
      problemTitle: problem.title,
      topic: problem.topic,
      language,
      languageLabel: langLabel,
      verdict: finalVerdict,
      runtimeMs: maxRuntimeMs,
      memoryKb: finalVerdict === 'CE' ? 0 : baseMemKb,
      passedTests,
      totalTests: testCases.length,
      compileError,
      testResults: finalVerdict === 'CE' ? [] : testResults,
      sourceCode,
    };

    latestStore.submissions.unshift(record);
    if (latestStore.submissions.length > 2000) latestStore.submissions.length = 2000;
    saveStore(latestStore);

    return { submission: record };
  },

  async getSubmissions(params = {}) {
    const store = loadStore();
    let list = store.submissions;
    if (params.problemCode) {
      const q = params.problemCode.toUpperCase();
      list = list.filter((s) => s.problemCode.includes(q) || (s.problemTitle || '').toUpperCase().includes(q));
    }
    if (params.verdict && params.verdict !== 'ALL') {
      list = list.filter((s) => s.verdict === params.verdict);
    }
    if (params.language && params.language !== 'ALL') {
      list = list.filter((s) => s.language === params.language);
    }
    const lim = Math.min(500, Math.max(1, Number(params.limit) || 100));
    return {
      total: list.length,
      submissions: list.slice(0, lim).map(({ sourceCode, testResults, ...summary }) => summary),
    };
  },

  async getSubmission(id) {
    const store = loadStore();
    const sub = store.submissions.find((s) => s.id === Number(id));
    if (!sub) throw new Error('Không tìm thấy bài nộp.');
    return { submission: sub };
  },

  async saveDraft({ problemCode, language, sourceCode }) {
    const store = loadStore();
    store.drafts[`${problemCode.toUpperCase()}::${language}`] = sourceCode || '';
    saveStore(store);
    return { ok: true };
  },

  async toggleBookmark(code) {
    const upper = code.toUpperCase();
    const store = loadStore();
    const idx = store.bookmarks.indexOf(upper);
    if (idx >= 0) store.bookmarks.splice(idx, 1);
    else store.bookmarks.push(upper);
    saveStore(store);
    return { code: upper, bookmarked: store.bookmarks.includes(upper) };
  },

  async toggleLearnedLesson(lessonId) {
    const store = loadStore();
    if (!Array.isArray(store.learnedLessons)) store.learnedLessons = [];
    const idx = store.learnedLessons.indexOf(lessonId);
    if (idx >= 0) store.learnedLessons.splice(idx, 1);
    else store.learnedLessons.push(lessonId);
    saveStore(store);
    return { learnedLessons: store.learnedLessons };
  },

  async saveNote(code, note) {
    const upper = code.toUpperCase();
    const store = loadStore();
    if (!note || !note.trim()) delete store.notes[upper];
    else store.notes[upper] = note;
    saveStore(store);
    return { code: upper, note: store.notes[upper] || '' };
  },

  async updateProfile(patch) {
    const store = loadStore();
    store.profile = { ...store.profile, ...patch };
    saveStore(store);
    return { profile: store.profile };
  },

  async exportProgress() {
    const store = loadStore();
    return store;
  },

  async importProgress(data) {
    const merged = {
      ...DEFAULT_STORE,
      ...data,
      profile: { ...DEFAULT_STORE.profile, ...(data.profile || {}) },
    };
    saveStore(merged);
    return { ok: true };
  },
};
