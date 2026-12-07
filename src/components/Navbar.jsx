import React, { useState } from 'react';
import {
  ListChecks,
  GraduationCap,
  History,
  BarChart3,
  BookOpen,
  Moon,
  Sun,
  User,
  Award,
  X,
  Download,
  Upload,
} from 'lucide-react';
import { api } from '../utils/api';

export default function Navbar({
  activeTab,
  onNavigate,
  meta,
  onToggleDark,
  onSaveProfile,
  onImportProgress,
}) {
  const [showProfile, setShowProfile] = useState(false);
  const [nameInput, setNameInput] = useState(meta?.profile?.name || 'Sinh viên PTIT');
  const [idInput, setIdInput] = useState(meta?.profile?.studentId || 'B24DCCN001');
  const [showDiff, setShowDiff] = useState(meta?.profile?.showHiddenDiff ?? true);

  const openProfile = () => {
    setNameInput(meta?.profile?.name || 'Sinh viên PTIT');
    setIdInput(meta?.profile?.studentId || 'B24DCCN001');
    setShowDiff(meta?.profile?.showHiddenDiff ?? true);
    setShowProfile(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    await onSaveProfile({
      name: nameInput.trim() || 'Sinh viên PTIT',
      studentId: idInput.trim() || 'PTIT',
      showHiddenDiff: showDiff,
    });
    setShowProfile(false);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result);
        await onImportProgress(parsed);
        setShowProfile(false);
      } catch (err) {
        alert('Tệp JSON không hợp lệ: ' + err.message);
      }
    };
    reader.readAsText(file);
  };

  const solved = meta?.solvedCount || 0;
  const total = meta?.totalProblems || 362;
  const darkMode = !!meta?.profile?.darkMode;

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <div className="brand" onClick={() => onNavigate('problems')}>
            <img src="./images/ptit-logo.svg" alt="PTIT Logo" />
            <div>
              <div className="brand-title">CodePTIT · DSA</div>
              <div className="brand-sub">
                {meta?.mode === 'static' ? 'GitHub Pages · Tự học & Chấm Online' : 'Cấu trúc dữ liệu & Giải thuật — Tự luyện'}
              </div>
            </div>
          </div>

          <nav className="nav-links">
            <button
              className={`nav-btn ${activeTab === 'learn' ? 'active' : ''}`}
              onClick={() => onNavigate('learn')}
            >
              <GraduationCap size={16} /> Kiến thức
            </button>
            <button
              className={`nav-btn ${activeTab === 'problems' || activeTab === 'problem' ? 'active' : ''}`}
              onClick={() => onNavigate('problems')}
            >
              <ListChecks size={16} /> Bài tập
            </button>
            <button
              className={`nav-btn ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => onNavigate('history')}
            >
              <History size={16} /> Lịch sử
            </button>
            <button
              className={`nav-btn ${activeTab === 'stats' ? 'active' : ''}`}
              onClick={() => onNavigate('stats')}
            >
              <BarChart3 size={16} /> Thống kê
            </button>
            <button
              className={`nav-btn ${activeTab === 'guide' ? 'active' : ''}`}
              onClick={() => onNavigate('guide')}
            >
              <BookOpen size={16} /> Hướng dẫn
            </button>
          </nav>

          <div className="nav-right">
            <div className="progress-pill" title="Số bài DSA đã AC">
              <Award size={15} />
              <span>
                {solved} / {total} AC
              </span>
            </div>

            <button
              className="icon-btn"
              onClick={onToggleDark}
              title={darkMode ? 'Chế độ sáng' : 'Chế độ tối'}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button className="icon-btn" onClick={openProfile} title="Hồ sơ & Cài đặt">
              <User size={15} />
              <span>{meta?.profile?.studentId || 'PTIT'}</span>
            </button>
          </div>
        </div>
      </header>

      {showProfile && (
        <div className="modal-backdrop" onClick={() => setShowProfile(false)}>
          <div className="modal-box" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <strong>Hồ sơ học viên & Cài đặt tự luyện</strong>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowProfile(false)}>
                <X size={16} />
              </button>
            </div>
            <form className="modal-body" onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Họ và tên</label>
                <input
                  className="input"
                  style={{ width: '100%' }}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>Mã sinh viên</label>
                <input
                  className="input"
                  style={{ width: '100%' }}
                  value={idInput}
                  onChange={(e) => setIdInput(e.target.value)}
                />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={showDiff}
                  onChange={(e) => setShowDiff(e.target.checked)}
                />
                <span>Cho phép xem input/output test ẩn bị sai (chế độ tự ôn luyện)</span>
              </label>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="btn btn-sm" onClick={() => api.exportProgress()}>
                    <Download size={14} /> Sao lưu
                  </button>
                  <label className="btn btn-sm" style={{ margin: 0 }}>
                    <Upload size={14} /> Khôi phục
                    <input type="file" accept=".json" style={{ display: 'none' }} onChange={handleImportFile} />
                  </label>
                </div>
                <button type="submit" className="btn btn-primary">
                  Lưu thay đổi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
