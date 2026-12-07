import React, { useMemo, useState } from 'react';
import {
  Search,
  Shuffle,
  CheckCircle2,
  XCircle,
  Image as ImageIcon,
  Star,
  ArrowUpDown,
  Filter,
} from 'lucide-react';
import { normalizeVietnamese, VERDICT_META } from '../utils/api';

const TOPICS = [
  'Tất cả',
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

export default function ProblemList({
  problems,
  meta,
  onSelectProblem,
  onToggleBookmark,
  initialTopic = 'Tất cả',
  initialStatus = 'ALL',
}) {
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState(initialTopic);
  const [difficulty, setDifficulty] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState(initialStatus);
  const [sortBy, setSortBy] = useState('code');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);

  // Sync external topic/status jump (e.g. from StatsView)
  React.useEffect(() => {
    setTopic(initialTopic);
    setStatusFilter(initialStatus);
    setPage(1);
  }, [initialTopic, initialStatus]);

  const filtered = useMemo(() => {
    const q = normalizeVietnamese(search.trim());
    let list = problems.filter((p) => {
      if (topic !== 'Tất cả' && p.topic !== topic) return false;
      if (difficulty !== 'ALL' && String(p.difficulty) !== difficulty) return false;
      if (statusFilter === 'AC' && p.status !== 'AC') return false;
      if (statusFilter === 'WRONG' && (!p.status || p.status === 'AC')) return false;
      if (statusFilter === 'TODO' && p.status) return false;
      if (statusFilter === 'UNSOLVED' && p.status === 'AC') return false;
      if (statusFilter === 'BOOKMARK' && !p.bookmarked) return false;
      if (statusFilter === 'IMAGES' && !p.hasImages) return false;
      if (q) {
        const hay = normalizeVietnamese(`${p.code} ${p.title} ${p.topic}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const mult = sortDir === 'asc' ? 1 : -1;
    list = [...list].sort((a, b) => {
      if (sortBy === 'code') return 0; // preserve canonical CodePTIT order when asc
      if (sortBy === 'title') return a.title.localeCompare(b.title, 'vi') * mult;
      if (sortBy === 'topic') return a.topic.localeCompare(b.topic, 'vi') * mult;
      if (sortBy === 'difficulty') return (a.difficulty - b.difficulty) * mult;
      if (sortBy === 'tests') return (a.testCount - b.testCount) * mult;
      return 0;
    });
    if (sortBy === 'code' && sortDir === 'desc') list.reverse();
    return list;
  }, [problems, search, topic, difficulty, statusFilter, sortBy, sortDir]);

  const totalPages = pageSize === 9999 ? 1 : Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visible =
    pageSize === 9999
      ? filtered
      : filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (col) => {
    if (sortBy === col) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

  const pickRandom = () => {
    const pool = filtered.filter((p) => p.status !== 'AC');
    const source = pool.length > 0 ? pool : filtered;
    if (source.length === 0) return;
    const picked = source[Math.floor(Math.random() * source.length)];
    onSelectProblem(picked.code);
  };

  const solvedCount = meta?.solvedCount || 0;
  const totalCount = problems.length || 362;
  const pct = totalCount ? Math.round((solvedCount / totalCount) * 1000) / 10 : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Top Progress Banner */}
      <div className="card" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
        <div style={{ flex: '1 1 340px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
            <strong style={{ fontSize: 15 }}>
              Ngân hàng bài tập Cấu trúc dữ liệu & Giải thuật (CodePTIT DSA)
            </strong>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ac-text)' }}>
              Đã hoàn thành {solvedCount}/{totalCount} bài ({pct}%)
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={pickRandom}>
            <Shuffle size={15} /> Chọn bài ngẫu nhiên
          </button>
        </div>
      </div>

      {/* Main CodePTIT Problem Table Card */}
      <div className="card">
        <div className="filters-bar">
          <div className="search-wrap">
            <Search size={15} />
            <input
              className="input"
              placeholder="Tìm mã bài (DSA01001, CTDL_001...) hoặc tên bài..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <select
            className="select"
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              setPage(1);
            }}
            title="Lọc theo chủ đề"
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t === 'Tất cả' ? 'Chủ đề: Tất cả (362)' : t}
              </option>
            ))}
          </select>

          <select
            className="select"
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value);
              setPage(1);
            }}
            title="Lọc theo độ khó"
          >
            <option value="ALL">Độ khó: Tất cả</option>
            <option value="1">Độ khó 1 (Cơ bản)</option>
            <option value="2">Độ khó 2 (Dễ)</option>
            <option value="3">Độ khó 3 (Trung bình)</option>
            <option value="4">Độ khó 4 (Khá khó)</option>
            <option value="5">Độ khó 5 (Nâng cao)</option>
          </select>

          <select
            className="select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            title="Lọc theo trạng thái"
          >
            <option value="ALL">Trạng thái: Tất cả</option>
            <option value="UNSOLVED">Chưa AC</option>
            <option value="TODO">Chưa làm</option>
            <option value="AC">Đã AC (Đúng)</option>
            <option value="WRONG">Đang sai (WA/TLE/...)</option>
            <option value="BOOKMARK">Đã đánh dấu ★</option>
            <option value="IMAGES">Có hình ảnh minh họa</option>
          </select>

          {(search || topic !== 'Tất cả' || difficulty !== 'ALL' || statusFilter !== 'ALL') && (
            <button
              className="btn btn-sm"
              onClick={() => {
                setSearch('');
                setTopic('Tất cả');
                setDifficulty('ALL');
                setStatusFilter('ALL');
                setPage(1);
              }}
            >
              <Filter size={13} /> Xóa lọc
            </button>
          )}
        </div>

        <div className="table-wrap">
          <table className="ptit-table">
            <thead>
              <tr>
                <th style={{ width: 44, textAlign: 'center' }}>TT</th>
                <th className="sortable" style={{ width: 120 }} onClick={() => toggleSort('code')}>
                  Mã <ArrowUpDown size={12} style={{ verticalAlign: 'middle' }} />
                </th>
                <th className="sortable" onClick={() => toggleSort('title')}>
                  Tiêu đề <ArrowUpDown size={12} style={{ verticalAlign: 'middle' }} />
                </th>
                <th className="sortable" style={{ width: 185 }} onClick={() => toggleSort('topic')}>
                  Chủ đề <ArrowUpDown size={12} style={{ verticalAlign: 'middle' }} />
                </th>
                <th className="sortable" style={{ width: 90, textAlign: 'center' }} onClick={() => toggleSort('difficulty')}>
                  Độ khó <ArrowUpDown size={12} style={{ verticalAlign: 'middle' }} />
                </th>
                <th className="sortable" style={{ width: 80, textAlign: 'center' }} onClick={() => toggleSort('tests')}>
                  Test
                </th>
                <th style={{ width: 95, textAlign: 'center' }}>Kết quả</th>
                <th style={{ width: 44, textAlign: 'center' }}>★</th>
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: 36, color: 'var(--text-muted)' }}>
                    Không tìm thấy bài tập nào phù hợp bộ lọc.
                  </td>
                </tr>
              ) : (
                visible.map((p) => {
                  const rowCls =
                    p.status === 'AC' ? 'row-ac' : p.status ? 'row-wrong' : '';
                  const vmeta = p.status ? VERDICT_META[p.status] : null;
                  return (
                    <tr key={p.code} className={rowCls}>
                      <td style={{ textAlign: 'center' }}>
                        {p.status === 'AC' ? (
                          <CheckCircle2 size={17} color="#16a34a" title="Accepted" />
                        ) : p.status ? (
                          <XCircle size={17} color="#dc2626" title={vmeta?.full || p.status} />
                        ) : (
                          <span style={{ color: 'var(--text-light)' }}>—</span>
                        )}
                      </td>
                      <td>
                        <span className="code-link" onClick={() => onSelectProblem(p.code)}>
                          {p.code}
                        </span>
                      </td>
                      <td>
                        <span className="title-link" onClick={() => onSelectProblem(p.code)}>
                          <span>{p.title}</span>
                          {p.hasImages && (
                            <span className="img-badge" title={`Đề bài có ${p.imageCount} hình ảnh minh họa`}>
                              <ImageIcon size={11} /> Hình
                            </span>
                          )}
                        </span>
                      </td>
                      <td>
                        <span className="topic-badge">{p.topic}</span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className={`diff-pill diff-${p.difficulty}`}>{p.difficulty}</span>
                      </td>
                      <td style={{ textAlign: 'center', color: 'var(--text-muted)', fontWeight: 600 }}>
                        {p.testCount}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        {vmeta ? (
                          <span className={`verdict-badge ${vmeta.cls}`} title={vmeta.full}>
                            {vmeta.label}
                          </span>
                        ) : (
                          <span style={{ color: 'var(--text-light)', fontSize: 12 }}>Chưa nộp</span>
                        )}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          className={`star-btn ${p.bookmarked ? 'active' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(p.code);
                          }}
                          title={p.bookmarked ? 'Bỏ đánh dấu' : 'Đánh dấu ôn lại'}
                        >
                          <Star size={16} fill={p.bookmarked ? '#eab308' : 'none'} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <div style={{ color: 'var(--text-muted)', fontSize: 13 }}>
            Hiển thị <strong>{visible.length}</strong> / <strong>{filtered.length}</strong> bài tập
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <select
              className="select"
              style={{ height: 32, fontSize: 12.5 }}
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
            >
              <option value={50}>50 bài / trang</option>
              <option value={100}>100 bài / trang</option>
              <option value={9999}>Hiện tất cả ({filtered.length})</option>
            </select>

            {totalPages > 1 && (
              <div className="page-nums">
                <button
                  className="page-btn"
                  disabled={safePage <= 1}
                  onClick={() => setPage(safePage - 1)}
                >
                  ‹
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    className={`page-btn ${num === safePage ? 'active' : ''}`}
                    onClick={() => setPage(num)}
                  >
                    {num}
                  </button>
                ))}
                <button
                  className="page-btn"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage(safePage + 1)}
                >
                  ›
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
