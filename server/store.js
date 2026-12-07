const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const USER_DATA_PATH = path.join(DATA_DIR, 'user_data.json');

const DEFAULT_DATA = {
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

let cache = null;

function loadStore() {
  if (cache) return cache;
  try {
    if (fs.existsSync(USER_DATA_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(USER_DATA_PATH, 'utf8'));
      cache = {
        ...DEFAULT_DATA,
        ...parsed,
        profile: { ...DEFAULT_DATA.profile, ...(parsed.profile || {}) },
        submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
        drafts: parsed.drafts || {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        notes: parsed.notes || {},
        learnedLessons: Array.isArray(parsed.learnedLessons) ? parsed.learnedLessons : [],
      };
      return cache;
    }
  } catch (e) {
    console.error('Failed to read user_data.json, starting fresh:', e.message);
  }
  cache = JSON.parse(JSON.stringify(DEFAULT_DATA));
  saveStore();
  return cache;
}

function saveStore() {
  if (!cache) return;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpPath = USER_DATA_PATH + '.tmp';
  fs.writeFileSync(tmpPath, JSON.stringify(cache, null, 2), 'utf8');
  fs.renameSync(tmpPath, USER_DATA_PATH);
}

function addSubmission(sub) {
  const store = loadStore();
  const id = store.nextSubmissionId++;
  const record = { id, submittedAt: new Date().toISOString(), ...sub };
  store.submissions.unshift(record);
  // Keep up to 2000 most recent submissions
  if (store.submissions.length > 2000) {
    store.submissions.length = 2000;
  }
  saveStore();
  return record;
}

function getStatusMap() {
  const store = loadStore();
  const statusMap = {};
  // Submissions are newest-first; AC takes absolute precedence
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

function updateProfile(patch) {
  const store = loadStore();
  store.profile = { ...store.profile, ...patch };
  saveStore();
  return store.profile;
}

function saveDraft(problemCode, language, code) {
  const store = loadStore();
  store.drafts[`${problemCode}::${language}`] = code;
  saveStore();
}

function getDraft(problemCode, language) {
  const store = loadStore();
  return store.drafts[`${problemCode}::${language}`] ?? null;
}

function toggleBookmark(problemCode) {
  const store = loadStore();
  const idx = store.bookmarks.indexOf(problemCode);
  if (idx >= 0) {
    store.bookmarks.splice(idx, 1);
  } else {
    store.bookmarks.push(problemCode);
  }
  saveStore();
  return store.bookmarks.includes(problemCode);
}

function toggleLearnedLesson(lessonId) {
  const store = loadStore();
  if (!Array.isArray(store.learnedLessons)) store.learnedLessons = [];
  const idx = store.learnedLessons.indexOf(lessonId);
  if (idx >= 0) {
    store.learnedLessons.splice(idx, 1);
  } else {
    store.learnedLessons.push(lessonId);
  }
  saveStore();
  return store.learnedLessons;
}

function saveNote(problemCode, note) {
  const store = loadStore();
  if (!note || !note.trim()) {
    delete store.notes[problemCode];
  } else {
    store.notes[problemCode] = note;
  }
  saveStore();
  return store.notes[problemCode] || '';
}

function replaceAllData(imported) {
  cache = {
    ...DEFAULT_DATA,
    ...imported,
    profile: { ...DEFAULT_DATA.profile, ...(imported.profile || {}) },
    submissions: Array.isArray(imported.submissions) ? imported.submissions : [],
    drafts: imported.drafts || {},
    bookmarks: Array.isArray(imported.bookmarks) ? imported.bookmarks : [],
    notes: imported.notes || {},
    learnedLessons: Array.isArray(imported.learnedLessons) ? imported.learnedLessons : [],
  };
  saveStore();
  return cache;
}

module.exports = {
  loadStore,
  saveStore,
  addSubmission,
  getStatusMap,
  updateProfile,
  saveDraft,
  getDraft,
  toggleBookmark,
  toggleLearnedLesson,
  saveNote,
  replaceAllData,
};
