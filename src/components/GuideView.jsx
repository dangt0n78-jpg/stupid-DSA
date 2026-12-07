import React from 'react';
import { CheckCircle2, XCircle, Terminal, Keyboard, ShieldCheck, Globe } from 'lucide-react';
import { VERDICT_META } from '../utils/api';

export default function GuideView({ meta }) {
  const languages = Object.values(meta?.languages || {});
  const isStatic = meta?.mode === 'static';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 980, margin: '0 auto' }}>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">
            {isStatic ? <Globe size={18} /> : <Terminal size={18} />}{' '}
            {isStatic
              ? 'Chế độ GitHub Pages (Chấm bài qua Sandbox Online & Lưu LocalStorage)'
              : 'Trạng thái trình biên dịch trên máy (Local Online Judge)'}
          </h2>
        </div>
        <div className="table-wrap">
          <table className="ptit-table">
            <thead>
              <tr>
                <th>Ngôn ngữ</th>
                <th>Trạng thái</th>
                <th>Phiên bản phát hiện</th>
                <th>Hệ số thời gian</th>
              </tr>
            </thead>
            <tbody>
              {languages.map((l) => (
                <tr key={l.id}>
                  <td>
                    <strong>{l.label}</strong>
                  </td>
                  <td>
                    {l.available ? (
                      <span style={{ color: 'var(--ac-text)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <CheckCircle2 size={15} /> Sẵn sàng
                      </span>
                    ) : (
                      <span style={{ color: 'var(--wa-text)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <XCircle size={15} /> Chưa tìm thấy
                      </span>
                    )}
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    {l.version || '—'}
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>×{l.timeMultiplier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">
            <ShieldCheck size={18} /> Ý nghĩa các kết quả chấm bài (giống hệ thống CodePTIT)
          </h2>
        </div>
        <div style={{ padding: 18, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
          {['AC', 'WA', 'TLE', 'MLE', 'RTE', 'CE'].map((k) => {
            const v = VERDICT_META[k];
            return (
              <div key={k} style={{ padding: 12, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--bg-subtle)' }}>
                <span className={`verdict-badge ${v.cls}`}>{v.label}</span>
                <div style={{ marginTop: 6, fontWeight: 600 }}>{v.full}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">
            <Keyboard size={18} /> Mẹo sử dụng & Phím tắt ôn luyện hiệu quả
          </h2>
        </div>
        <div style={{ padding: 18, lineHeight: 1.75 }}>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>
              <strong>Đầy đủ 362/362 bài DSA CodePTIT</strong> kèm toàn bộ 22 hình ảnh minh họa gốc được lưu ngoại tuyến ngay trên máy — không cần đăng nhập hay đăng ký lớp học phần.
            </li>
            <li>
              <strong>Hệ thống chấm bài linh hoạt:</strong> Khi chạy trên máy qua <code>START_CODEPTIT_DSA.bat</code>, code được biên dịch trực tiếp bằng <code>g++ -O2</code> siêu nhanh không cần mạng; khi truy cập qua <strong>GitHub Pages</strong>, hệ thống tự chuyển sang chấm qua Compiler Explorer Sandbox và lưu toàn bộ tiến độ vào trình duyệt (<code>localStorage</code>).
            </li>
            <li>
              <strong>Phím tắt trong Editor:</strong> <code>Ctrl + Enter</code> để chạy thử Input mẫu/tùy chỉnh; <code>Ctrl + Shift + Enter</code> để nộp bài chấm điểm ngay.
            </li>
            <li>
              <strong>Nộp từ tệp có sẵn:</strong> Nhấn nút <strong>Chọn tệp</strong> để mở trực tiếp file <code>.cpp</code>, <code>.c</code>, <code>.py</code>, hoặc <code>.java</code> từ VS Code / Dev-C++ giống hệt trang CodePTIT.
            </li>
            <li>
              <strong>Tự lưu tiến độ:</strong> Toàn bộ bài nộp, trạng thái AC/WA, bản nháp code, đánh dấu sao và ghi chú cá nhân được lưu tự động trong <code>data/user_data.json</code> (có thể Sao lưu / Khôi phục JSON bất cứ lúc nào từ nút Hồ sơ trên thanh tiêu đề).
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
