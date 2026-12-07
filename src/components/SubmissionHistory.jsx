import React, { useEffect, useState } from 'react';
import { RefreshCw, Eye } from 'lucide-react';
import { api, formatDateTime, VERDICT_META } from '../utils/api';

export default function SubmissionHistory({ onSelectProblem, onInspectSubmission }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [problemFilter, setProblemFilter] = useState('');
  const [verdictFilter, setVerdictFilter] = useState('ALL');
  const [langFilter, setLangFilter] = useState('ALL');

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.getSubmissions({
        problemCode: problemFilter.trim(),
        verdict: verdictFilter,
        language: langFilter,
        limit: 200,
      });
      setSubmissions(res.submissions || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [verdictFilter, langFilter]);

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Lịch sử nộp bài</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            className="input"
            style={{ width: 210 }}
            placeholder="Lọc mã bài (DSA01001...)"
            value={problemFilter}
            onChange={(e) => setProblemFilter(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
          />
          <select className="select" value={verdictFilter} onChange={(e) => setVerdictFilter(e.target.value)}>
            <option value="ALL">Kết quả: Tất cả</option>
            <option value="AC">AC — Đúng</option>
            <option value="WA">WA — Sai kết quả</option>
            <option value="TLE">TLE — Quá thời gian</option>
            <option value="RTE">RTE — Lỗi thực thi</option>
            <option value="CE">CE — Lỗi biên dịch</option>
          </select>
          <select className="select" value={langFilter} onChange={(e) => setLangFilter(e.target.value)}>
            <option value="ALL">Ngôn ngữ: Tất cả</option>
            <option value="cpp17">C++17</option>
            <option value="cpp20">C++20</option>
            <option value="c11">C11</option>
            <option value="python3">Python 3</option>
            <option value="java">Java</option>
          </select>
          <button className="btn" onClick={load}>
            <RefreshCw size={14} /> Tải lại
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table className="ptit-table">
          <thead>
            <tr>
              <th style={{ width: 75 }}>ID</th>
              <th style={{ width: 165 }}>Thời gian nộp</th>
              <th style={{ width: 115 }}>Mã bài</th>
              <th>Tiêu đề</th>
              <th style={{ width: 95, textAlign: 'center' }}>Kết quả</th>
              <th style={{ width: 90, textAlign: 'center' }}>Bộ test</th>
              <th style={{ width: 90, textAlign: 'right' }}>Thời gian</th>
              <th style={{ width: 95, textAlign: 'right' }}>Bộ nhớ</th>
              <th style={{ width: 90, textAlign: 'center' }}>Ngôn ngữ</th>
              <th style={{ width: 70, textAlign: 'center' }}>Xem</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={10} style={{ textAlign: 'center', padding: 36, color: 'var(--text-muted)' }}>
                  Đang tải lịch sử...
                </td>
              </tr>
            ) : submissions.length === 0 ? (
              <tr>
                <td colSpan={10} style={{ textAlign: 'center', padding: 36, color: 'var(--text-muted)' }}>
                  Chưa có bài nộp nào. Hãy chọn một bài tập và bắt đầu luyện tập!
                </td>
              </tr>
            ) : (
              submissions.map((s) => {
                const vmeta = VERDICT_META[s.verdict] || VERDICT_META.WA;
                return (
                  <tr key={s.id} className={s.verdict === 'AC' ? 'row-ac' : ''}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>#{s.id}</td>
                    <td style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{formatDateTime(s.submittedAt)}</td>
                    <td>
                      <span className="code-link" onClick={() => onSelectProblem(s.problemCode)}>
                        {s.problemCode}
                      </span>
                    </td>
                    <td>
                      <span className="title-link" onClick={() => onSelectProblem(s.problemCode)}>
                        {s.problemTitle}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span className={`verdict-badge ${vmeta.cls}`} title={vmeta.full}>
                        {vmeta.label}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center', fontWeight: 600 }}>
                      {s.passedTests}/{s.totalTests}
                    </td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{s.runtimeMs} ms</td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{s.memoryKb} KB</td>
                    <td style={{ textAlign: 'center' }}>
                      <span className="topic-badge">{s.languageLabel}</span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button className="btn btn-sm" onClick={() => onInspectSubmission(s.id)} title="Xem code & chi tiết">
                        <Eye size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
