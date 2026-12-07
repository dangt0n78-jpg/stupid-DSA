import { staticApi } from './staticEngine';

let detectedMode = null; // 'local' | 'static'

async function detectMode() {
  if (detectedMode) return detectedMode;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1600);
    const res = await fetch('./api/meta', { signal: ctrl.signal });
    clearTimeout(timer);
    const ct = res.headers.get('content-type') || '';
    if (res.ok && ct.includes('application/json')) {
      const json = await res.json();
      if (json && typeof json.totalProblems === 'number') {
        detectedMode = 'local';
        return detectedMode;
      }
    }
  } catch (_) {}
  detectedMode = 'static';
  return detectedMode;
}

async function requestLocal(url, options = {}) {
  const res = await fetch(`./api${url}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

async function call(localFn, staticFn) {
  const mode = await detectMode();
  return mode === 'local' ? localFn() : staticFn();
}

export const api = {
  getMode: () => detectMode(),
  getMeta: () => call(() => requestLocal('/meta'), () => staticApi.getMeta()),
  getProblems: () => call(() => requestLocal('/problems'), () => staticApi.getProblems()),
  getProblem: (code) =>
    call(
      () => requestLocal(`/problems/${encodeURIComponent(code)}`),
      () => staticApi.getProblem(code)
    ),
  getSolution: (code) =>
    call(
      () => requestLocal(`/problems/${encodeURIComponent(code)}/solution`),
      () => staticApi.getSolution(code)
    ),
  runCode: (payload) =>
    call(
      () => requestLocal('/run', { method: 'POST', body: JSON.stringify(payload) }),
      () => staticApi.runCode(payload)
    ),
  submitCode: (payload) =>
    call(
      () => requestLocal('/submit', { method: 'POST', body: JSON.stringify(payload) }),
      () => staticApi.submitCode(payload)
    ),
  getSubmissions: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return call(
      () => requestLocal(`/submissions${qs ? `?${qs}` : ''}`),
      () => staticApi.getSubmissions(params)
    );
  },
  getSubmission: (id) =>
    call(() => requestLocal(`/submissions/${id}`), () => staticApi.getSubmission(id)),
  saveDraft: (payload) =>
    call(
      () => requestLocal('/drafts', { method: 'POST', body: JSON.stringify(payload) }),
      () => staticApi.saveDraft(payload)
    ),
  toggleBookmark: (code) =>
    call(
      () => requestLocal(`/bookmarks/${encodeURIComponent(code)}`, { method: 'POST' }),
      () => staticApi.toggleBookmark(code)
    ),
  toggleLearnedLesson: (lessonId) =>
    call(
      () => requestLocal(`/learn/${encodeURIComponent(lessonId)}`, { method: 'POST' }),
      () => staticApi.toggleLearnedLesson(lessonId)
    ),
  saveNote: (code, note) =>
    call(
      () => requestLocal(`/notes/${encodeURIComponent(code)}`, { method: 'POST', body: JSON.stringify({ note }) }),
      () => staticApi.saveNote(code, note)
    ),
  updateProfile: (patch) =>
    call(
      () => requestLocal('/profile', { method: 'PATCH', body: JSON.stringify(patch) }),
      () => staticApi.updateProfile(patch)
    ),
  exportProgress: async () => {
    const mode = await detectMode();
    const data = mode === 'local' ? await requestLocal('/export') : await staticApi.exportProgress();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codeptit_dsa_progress.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
  importProgress: (data) =>
    call(
      () => requestLocal('/import', { method: 'POST', body: JSON.stringify(data) }),
      () => staticApi.importProgress(data)
    ),
};

export function normalizeVietnamese(str) {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export const VERDICT_META = {
  AC: { label: 'AC', full: 'Accepted (Kết quả đúng)', cls: 'verdict-ac' },
  WA: { label: 'WA', full: 'Wrong Answer (Kết quả sai)', cls: 'verdict-wa' },
  TLE: { label: 'TLE', full: 'Time Limit Exceeded (Quá thời gian)', cls: 'verdict-tle' },
  MLE: { label: 'MLE', full: 'Memory Limit Exceeded (Quá bộ nhớ)', cls: 'verdict-mle' },
  RTE: { label: 'RTE', full: 'Runtime Error (Lỗi thực thi)', cls: 'verdict-rte' },
  CE: { label: 'CE', full: 'Compile Error (Lỗi biên dịch)', cls: 'verdict-ce' },
  IR: { label: 'IR', full: 'Invalid Return', cls: 'verdict-rte' },
  OLE: { label: 'OLE', full: 'Output Limit Exceeded', cls: 'verdict-wa' },
  SKIP: { label: 'SKIP', full: 'Đã bỏ qua', cls: 'verdict-ce' },
};
