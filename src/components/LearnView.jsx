import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Search,
  Copy,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  BookOpen,
  Code2,
  Target,
} from 'lucide-react';
import { DSA_CURRICULUM } from '../data/dsaCurriculum';
import { TopicDiagram, InteractiveSimulator } from './DsaVisualizers';
import { normalizeVietnamese } from '../utils/api';

export default function LearnView({
  learnedLessons = [],
  onToggleLearned,
  onSelectProblem,
  onJumpTopic,
  onToast,
}) {
  const [selectedId, setSelectedId] = useState(DSA_CURRICULUM[0].id);
  const [search, setSearch] = useState('');

  const filteredLessons = useMemo(() => {
    const q = normalizeVietnamese(search.trim());
    if (!q) return DSA_CURRICULUM;
    return DSA_CURRICULUM.filter((l) => {
      const hay = normalizeVietnamese(
        `${l.number} ${l.title} ${l.topic} ${l.summary} ${l.concepts.map((c) => c.heading + ' ' + c.bullets.join(' ')).join(' ')}`
      );
      return hay.includes(q);
    });
  }, [search]);

  const currentIndex = DSA_CURRICULUM.findIndex((l) => l.id === selectedId);
  const lesson = DSA_CURRICULUM[currentIndex >= 0 ? currentIndex : 0];
  const prevLesson = currentIndex > 0 ? DSA_CURRICULUM[currentIndex - 1] : null;
  const nextLesson = currentIndex < DSA_CURRICULUM.length - 1 ? DSA_CURRICULUM[currentIndex + 1] : null;

  const learnedSet = useMemo(() => new Set(learnedLessons), [learnedLessons]);
  const isLearned = learnedSet.has(lesson.id);
  const learnedCount = DSA_CURRICULUM.filter((l) => learnedSet.has(l.id)).length;
  const pct = Math.round((learnedCount / DSA_CURRICULUM.length) * 100);

  return (
    <div className="learn-layout">
      {/* Left Sidebar: Curriculum Syllabus */}
      <aside className="card learn-sidebar">
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <strong style={{ fontSize: 14.5 }}>Lộ trình học DSA (A → Z)</strong>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ac-text)' }}>
              {learnedCount}/{DSA_CURRICULUM.length} ({pct}%)
            </span>
          </div>
          <div className="progress-track" style={{ marginBottom: 10 }}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="search-wrap" style={{ minWidth: 0 }}>
            <Search size={14} />
            <input
              className="input"
              style={{ height: 33, fontSize: 13 }}
              placeholder="Tìm kiến thức (DP, Stack, Dijkstra...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="learn-nav-list">
          {filteredLessons.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
              Không tìm thấy bài học phù hợp.
            </div>
          ) : (
            filteredLessons.map((item) => {
              const active = item.id === lesson.id;
              const done = learnedSet.has(item.id);
              return (
                <button
                  key={item.id}
                  className={`learn-nav-item ${active ? 'active' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span style={{ marginTop: 2, flexShrink: 0 }}>
                    {done ? (
                      <CheckCircle2 size={16} color="#16a34a" />
                    ) : (
                      <Circle size={16} color="var(--text-light)" />
                    )}
                  </span>
                  <div style={{ textAlign: 'left', flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: active ? 'var(--ptit-red)' : 'var(--text-muted)' }}>
                      {item.number} · {item.topic}
                    </div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.35 }}>
                      {item.title}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Right Main Lesson Content */}
      <section className="card learn-content">
        <div className="statement-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
          <div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="verdict-badge verdict-ce">{lesson.number}</span>
              <span className="topic-badge">{lesson.topic}</span>
              <span className="topic-badge">{lesson.level}</span>
              <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>~{lesson.readMinutes} phút đọc</span>
            </div>
            <h1 style={{ margin: 0, fontSize: 21, fontWeight: 800, color: 'var(--ptit-red)' }}>
              {lesson.title}
            </h1>
            <p style={{ margin: '6px 0 0', color: 'var(--text-muted)', fontSize: 14 }}>
              {lesson.summary}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              className={`btn btn-sm ${isLearned ? 'btn-success' : ''}`}
              onClick={() => onToggleLearned?.(lesson.id)}
            >
              <CheckCircle2 size={14} />
              {isLearned ? 'Đã học xong ✓' : 'Đánh dấu đã học'}
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => onJumpTopic?.(lesson.topic)}
            >
              Luyện bài {lesson.topic} <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* 1. Beginner Intuition */}
          <div className="learn-callout learn-callout-blue">
            <div className="learn-callout-title">
              <Sparkles size={16} /> Hiểu bản chất thật đơn giản (Cho người mới bắt đầu)
            </div>
            <p style={{ margin: 0, lineHeight: 1.65 }}>{lesson.intuition}</p>
          </div>

          {/* 2. Visual SVG Diagram */}
          {lesson.diagramType && (
            <div>
              <h3 className="learn-section-title">
                <BookOpen size={16} /> Sơ đồ minh họa trực quan
              </h3>
              <TopicDiagram type={lesson.diagramType} />
            </div>
          )}

          {/* 3. Interactive Step-by-Step Simulator */}
          {lesson.interactiveType && <InteractiveSimulator type={lesson.interactiveType} />}

          {/* 4. When to use in CodePTIT */}
          <div className="learn-callout learn-callout-green">
            <div className="learn-callout-title">
              <Target size={16} /> Dấu hiệu nhận biết khi đọc đề CodePTIT
            </div>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.65 }}>
              {lesson.whenToUse.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>

          {/* 5. Core Concepts */}
          <div>
            <h3 className="learn-section-title">
              <Lightbulb size={16} /> Kiến thức cốt lõi cần nắm vững
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {lesson.concepts.map((c, idx) => (
                <div key={idx} className="learn-concept-card">
                  <h4 style={{ margin: '0 0 8px', fontSize: 15, color: 'var(--text-main)' }}>{c.heading}</h4>
                  <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.65 }}>
                    {c.bullets.map((b, bi) => (
                      <li key={bi} style={{ marginBottom: 4 }}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Code Templates */}
          {lesson.codeTemplates && lesson.codeTemplates.length > 0 && (
            <div>
              <h3 className="learn-section-title">
                <Code2 size={16} /> Khung code mẫu C++ chuẩn thi CodePTIT
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {lesson.codeTemplates.map((tpl, idx) => (
                  <div key={idx} style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
                    <div style={{ padding: '8px 12px', background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: 13 }}>{tpl.title}</strong>
                      <button
                        className="btn btn-sm"
                        onClick={() => {
                          navigator.clipboard.writeText(tpl.code);
                          onToast?.('Đã sao chép code mẫu vào bộ nhớ tạm!');
                        }}
                      >
                        <Copy size={13} /> Sao chép
                      </button>
                    </div>
                    <pre className="sample-pre" style={{ background: 'var(--bg-card)', maxHeight: 380 }}>
                      {tpl.code}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. Pitfalls */}
          {lesson.pitfalls && lesson.pitfalls.length > 0 && (
            <div className="learn-callout learn-callout-warn">
              <div className="learn-callout-title">
                <AlertTriangle size={16} /> Lỗi kinh điển hay gặp (WA / TLE / RTE) & Cách tránh
              </div>
              <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.65 }}>
                {lesson.pitfalls.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          {/* 8. Direct Practice Links */}
          <div style={{ padding: 14, borderRadius: 8, background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
            <strong style={{ display: 'block', marginBottom: 10, fontSize: 14 }}>
              Thực hành ngay trên các bài CodePTIT tiêu biểu (nhấn để làm bài):
            </strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {lesson.practiceProblems.map((p) => (
                <button
                  key={p.code}
                  className="btn btn-sm"
                  onClick={() => onSelectProblem?.(p.code)}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, color: 'var(--ptit-red)' }}>
                    {p.code}
                  </span>
                  <span>— {p.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Lesson Footer Nav */}
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 14, borderTop: '1px solid var(--border)', flexWrap: 'wrap', gap: 10 }}>
            <button
              className="btn"
              disabled={!prevLesson}
              onClick={() => prevLesson && setSelectedId(prevLesson.id)}
            >
              <ChevronLeft size={15} /> {prevLesson ? `${prevLesson.number}: ${prevLesson.topic}` : 'Bài đầu tiên'}
            </button>
            <button
              className="btn btn-primary"
              disabled={!nextLesson}
              onClick={() => nextLesson && setSelectedId(nextLesson.id)}
            >
              {nextLesson ? `Học tiếp ${nextLesson.number}: ${nextLesson.topic}` : 'Đã hết giáo trình!'} <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
