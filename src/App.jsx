import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ProblemList from './components/ProblemList';
import ProblemDetail from './components/ProblemDetail';
import SubmissionHistory from './components/SubmissionHistory';
import SubmissionModal from './components/SubmissionModal';
import StatsView from './components/StatsView';
import GuideView from './components/GuideView';
import LearnView from './components/LearnView';
import { api } from './utils/api';

function parseHash() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash.startsWith('problem/')) {
    return { tab: 'problem', code: decodeURIComponent(hash.slice('problem/'.length)).toUpperCase() };
  }
  if (hash === 'learn') return { tab: 'learn', code: null };
  if (hash === 'history') return { tab: 'history', code: null };
  if (hash === 'stats') return { tab: 'stats', code: null };
  if (hash === 'guide') return { tab: 'guide', code: null };
  return { tab: 'problems', code: null };
}

export default function App() {
  const [route, setRoute] = useState(parseHash);
  const [meta, setMeta] = useState(null);
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inspectSubId, setInspectSubId] = useState(null);
  const [pendingEditorLoad, setPendingEditorLoad] = useState(null);
  const [listFilterSeed, setListFilterSeed] = useState({ topic: 'Tất cả', status: 'ALL' });
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200);
  };

  const loadAll = async () => {
    try {
      const [m, p] = await Promise.all([api.getMeta(), api.getProblems()]);
      setMeta(m);
      setProblems(p.problems || []);
      document.documentElement.setAttribute('data-theme', m.profile?.darkMode ? 'dark' : 'light');
    } catch (e) {
      showToast('Không thể kết nối máy chủ chấm bài: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (tab, code = null) => {
    if (tab === 'problem' && code) {
      window.location.hash = `#/problem/${code}`;
    } else if (tab === 'problems') {
      window.location.hash = '#/';
    } else {
      window.location.hash = `#/${tab}`;
    }
  };

  const handleToggleDark = async () => {
    const next = !meta?.profile?.darkMode;
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    setMeta((prev) => ({ ...prev, profile: { ...prev.profile, darkMode: next } }));
    await api.updateProfile({ darkMode: next }).catch(() => {});
  };

  const handleSaveProfile = async (patch) => {
    const res = await api.updateProfile(patch);
    setMeta((prev) => ({ ...prev, profile: res.profile }));
    showToast('Đã cập nhật hồ sơ & cài đặt');
  };

  const handleImportProgress = async (imported) => {
    await api.importProgress(imported);
    await loadAll();
    showToast('Đã khôi phục tiến độ thành công!');
  };

  const handleToggleBookmark = async (code) => {
    const res = await api.toggleBookmark(code);
    setProblems((prev) =>
      prev.map((p) => (p.code === code ? { ...p, bookmarked: res.bookmarked } : p))
    );
    return res.bookmarked;
  };

  const handleToggleLearned = async (lessonId) => {
    const res = await api.toggleLearnedLesson(lessonId);
    setMeta((prev) => ({ ...prev, learnedLessons: res.learnedLessons }));
  };

  const handleJumpTopic = (topic, status = 'UNSOLVED') => {
    setListFilterSeed({ topic, status });
    navigate('problems');
  };

  const handleLoadSubmissionIntoEditor = (problemCode, language, sourceCode) => {
    setPendingEditorLoad({ problemCode, language, sourceCode });
    navigate('problem', problemCode);
  };

  return (
    <div>
      <Navbar
        activeTab={route.tab}
        onNavigate={(t) => {
          if (t === 'problems') setListFilterSeed({ topic: 'Tất cả', status: 'ALL' });
          navigate(t);
        }}
        meta={meta}
        onToggleDark={handleToggleDark}
        onSaveProfile={handleSaveProfile}
        onImportProgress={handleImportProgress}
      />

      <main className="container">
        {loading ? (
          <div className="card" style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
            Đang khởi động hệ thống CodePTIT DSA...
          </div>
        ) : route.tab === 'problem' && route.code ? (
          <ProblemDetail
            code={route.code}
            meta={meta}
            pendingEditorLoad={pendingEditorLoad}
            onClearPendingLoad={() => setPendingEditorLoad(null)}
            onBack={() => navigate('problems')}
            onSelectProblem={(c) => navigate('problem', c)}
            onDataChanged={loadAll}
            onToggleBookmark={handleToggleBookmark}
            onInspectSubmission={setInspectSubId}
            onToast={showToast}
          />
        ) : route.tab === 'learn' ? (
          <LearnView
            learnedLessons={meta?.learnedLessons || []}
            onToggleLearned={handleToggleLearned}
            onSelectProblem={(c) => navigate('problem', c)}
            onJumpTopic={(topic) => handleJumpTopic(topic, 'ALL')}
            onToast={showToast}
          />
        ) : route.tab === 'history' ? (
          <SubmissionHistory
            onSelectProblem={(c) => navigate('problem', c)}
            onInspectSubmission={setInspectSubId}
          />
        ) : route.tab === 'stats' ? (
          <StatsView meta={meta} onJumpTopic={handleJumpTopic} />
        ) : route.tab === 'guide' ? (
          <GuideView meta={meta} />
        ) : (
          <ProblemList
            problems={problems}
            meta={meta}
            initialTopic={listFilterSeed.topic}
            initialStatus={listFilterSeed.status}
            onSelectProblem={(c) => navigate('problem', c)}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
      </main>

      <SubmissionModal
        submissionId={inspectSubId}
        onClose={() => setInspectSubId(null)}
        onLoadIntoEditor={handleLoadSubmissionIntoEditor}
        showHiddenDiff={meta?.profile?.showHiddenDiff ?? true}
      />

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
