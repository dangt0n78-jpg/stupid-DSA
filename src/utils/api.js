const API_BASE = '/api';

async function request(url, options = {}) {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

export const api = {
  getMeta: () => request('/meta'),
  getProblems: () => request('/problems'),
  getProblem: (code) => request(`/problems/${encodeURIComponent(code)}`),
  getSolution: (code) => request(`/problems/${encodeURIComponent(code)}/solution`),
  runCode: (payload) => request('/run', { method: 'POST', body: JSON.stringify(payload) }),
  submitCode: (payload) => request('/submit', { method: 'POST', body: JSON.stringify(payload) }),
  getSubmissions: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/submissions${qs ? `?${qs}` : ''}`);
  },
  getSubmission: (id) => request(`/submissions/${id}`),
  saveDraft: (payload) => request('/drafts', { method: 'POST', body: JSON.stringify(payload) }),
  toggleBookmark: (code) => request(`/bookmarks/${encodeURIComponent(code)}`, { method: 'POST' }),
  saveNote: (code, note) =>
    request(`/notes/${encodeURIComponent(code)}`, { method: 'POST', body: JSON.stringify({ note }) }),
  updateProfile: (patch) => request('/profile', { method: 'PATCH', body: JSON.stringify(patch) }),
  importProgress: (data) => request('/import', { method: 'POST', body: JSON.stringify(data) }),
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
