import React from 'react';
import { Award, CheckCircle2, Target, Send, ArrowRight } from 'lucide-react';

export default function StatsView({ meta, onJumpTopic }) {
  if (!meta) return null;

  const solved = meta.solvedCount || 0;
  const total = meta.totalProblems || 362;
  const pct = total ? Math.round((solved / total) * 1000) / 10 : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="stats-grid">
        <div className="card stat-tile">
          <span className="stat-label">Tiến độ toàn bộ môn DSA</span>
          <span className="stat-value" style={{ color: 'var(--ac-text)' }}>
            {solved} / {total}
          </span>
          <div className="progress-track" style={{ marginTop: 6 }}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{pct}% hoàn thành</span>
        </div>

        <div className="card stat-tile">
          <span className="stat-label">Số bài đã thử làm</span>
          <span className="stat-value" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Target size={22} color="#2563eb" /> {meta.attemptedCount || 0}
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Còn {total - solved} bài chưa AC
          </span>
        </div>

        <div className="card stat-tile">
          <span className="stat-label">Tổng số lượt nộp bài</span>
          <span className="stat-value" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Send size={20} color="#bb2019" /> {meta.totalSubmissions || 0}
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Học viên: {meta.profile?.name} ({meta.profile?.studentId})
          </span>
        </div>

        <div className="card stat-tile">
          <span className="stat-label">Bài đánh dấu ôn lại ★</span>
          <span className="stat-value" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={22} color="#eab308" /> {meta.bookmarksCount || 0}
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Lưu ngoại tuyến trên máy
          </span>
        </div>
      </div>

      {/* Topic Progress Table */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Tiến độ theo từng chủ đề DSA CodePTIT</h2>
          <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
            Nhấn vào một chủ đề để luyện ngay các bài chưa làm
          </span>
        </div>
        <div style={{ padding: 18, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 12 }}>
          {(meta.topicStats || []).map((t) => {
            const p = t.total ? Math.round((t.solved / t.total) * 100) : 0;
            return (
              <div
                key={t.topic}
                className="card"
                style={{ padding: 14, cursor: 'pointer', background: 'var(--bg-subtle)' }}
                onClick={() => onJumpTopic(t.topic)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <strong style={{ fontSize: 14 }}>{t.topic}</strong>
                  <span style={{ fontSize: 13, fontWeight: 700, color: t.solved === t.total ? 'var(--ac-text)' : 'var(--text-main)' }}>
                    {t.solved}/{t.total} ({p}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${p}%` }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 7, fontSize: 12, color: 'var(--text-muted)' }}>
                  <span>{t.wrong > 0 ? `${t.wrong} bài đang sai` : 'Sẵn sàng luyện tập'}</span>
                  <span style={{ color: 'var(--ptit-red)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    Luyện tập <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Difficulty Breakdown */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Phân bố theo độ khó (1 → 5)</h2>
        </div>
        <div style={{ padding: 18, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          {(meta.diffStats || []).map((d) => {
            const p = d.total ? Math.round((d.solved / d.total) * 100) : 0;
            return (
              <div key={d.difficulty} style={{ padding: 12, borderRadius: 7, border: '1px solid var(--border)', background: 'var(--bg-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span className={`diff-pill diff-${d.difficulty}`}>Độ khó {d.difficulty}</span>
                  <strong>
                    {d.solved}/{d.total}
                  </strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${p}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
