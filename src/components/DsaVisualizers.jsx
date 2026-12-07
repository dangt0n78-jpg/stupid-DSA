import React, { useMemo, useState } from 'react';
import { Play, SkipForward, RotateCcw } from 'lucide-react';

/* ============================================================================
 * 1. CLEAN SVG DIAGRAMS FOR ALL 12 DSA LESSONS
 * ========================================================================== */
export function TopicDiagram({ type }) {
  switch (type) {
    case 'complexity':
      return (
        <svg viewBox="0 0 640 220" className="dsa-svg">
          <rect x="0" y="0" width="640" height="220" rx="10" fill="var(--bg-subtle)" />
          <line x1="60" y1="190" x2="590" y2="190" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="60" y1="190" x2="60" y2="25" stroke="var(--border-strong)" strokeWidth="2" />
          <text x="585" y="208" fontSize="12" fill="var(--text-muted)" textAnchor="end">N (Kích thước đầu vào)</text>
          <text x="16" y="34" fontSize="12" fill="var(--text-muted)">Số phép tính</text>
          {/* O(1) */}
          <path d="M60 178 L560 178" stroke="#16a34a" strokeWidth="2.5" fill="none" />
          <text x="565" y="182" fontSize="11.5" fontWeight="700" fill="#16a34a">O(1)</text>
          {/* O(log N) */}
          <path d="M60 178 Q 200 155, 560 150" stroke="#0284c7" strokeWidth="2.5" fill="none" />
          <text x="565" y="154" fontSize="11.5" fontWeight="700" fill="#0284c7">O(log N)</text>
          {/* O(N) */}
          <path d="M60 185 L560 112" stroke="#2563eb" strokeWidth="2.5" fill="none" />
          <text x="565" y="116" fontSize="11.5" fontWeight="700" fill="#2563eb">O(N)</text>
          {/* O(N log N) */}
          <path d="M60 185 Q 320 130, 520 75" stroke="#d97706" strokeWidth="2.5" fill="none" />
          <text x="525" y="79" fontSize="11.5" fontWeight="700" fill="#d97706">O(N log N)</text>
          {/* O(N^2) */}
          <path d="M60 188 Q 200 175, 290 32" stroke="#ea580c" strokeWidth="2.5" fill="none" />
          <text x="296" y="40" fontSize="11.5" fontWeight="700" fill="#ea580c">O(N²)</text>
          {/* O(2^N) */}
          <path d="M60 188 Q 130 185, 165 28" stroke="#dc2626" strokeWidth="2.8" fill="none" />
          <text x="172" y="36" fontSize="11.5" fontWeight="700" fill="#dc2626">O(2ⁿ), O(N!)</text>
          <rect x="330" y="24" width="275" height="42" rx="6" fill="var(--bg-card)" stroke="var(--border)" />
          <text x="342" y="41" fontSize="11.5" fontWeight="700" fill="var(--text-main)">Ngưỡng 1 giây trên CodePTIT ≈ 10⁸ phép tính</text>
          <text x="342" y="57" fontSize="11" fill="var(--text-muted)">N=10⁵ → dùng O(N log N) hoặc O(N)</text>
        </svg>
      );

    case 'generation':
      return (
        <svg viewBox="0 0 640 200" className="dsa-svg">
          <rect x="0" y="0" width="640" height="200" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="28" fontSize="13" fontWeight="700" fill="var(--text-main)">Quy tắc Sinh xâu nhị phân kế tiếp: Duyệt từ phải sang trái</text>
          {[
            { s: '0 1 0 1 1', note: 'Gặp 1 → đổi 0, gặp 0 đầu tiên → đổi 1', y: 54 },
            { s: '0 1 1 0 0', note: 'Kết quả kế tiếp ngay sau!', y: 120 },
          ].map((row, idx) => (
            <g key={idx}>
              {row.s.split(' ').map((bit, bi) => {
                const bx = 35 + bi * 52;
                const highlight = bi === 2 ? '#16a34a' : bi > 2 ? '#d97706' : 'var(--border-strong)';
                return (
                  <g key={bi}>
                    <rect x={bx} y={row.y} width="42" height="42" rx="6" fill="var(--bg-card)" stroke={highlight} strokeWidth={bi >= 2 ? 2.5 : 1.5} />
                    <text x={bx + 21} y={row.y + 26} textAnchor="middle" fontFamily="monospace" fontSize="18" fontWeight="800" fill="var(--text-main)">{bit}</text>
                  </g>
                );
              })}
              <text x="315" y={row.y + 25} fontSize="12.5" fontWeight="600" fill={idx === 1 ? '#16a34a' : 'var(--text-muted)'}>{row.note}</text>
            </g>
          ))}
          <path d="M160 100 L160 116" stroke="#16a34a" strokeWidth="2.5" markerEnd="url(#arr)" />
          <text x="35" y="185" fontSize="11.5" fill="var(--text-muted)">Ô xanh: bit 0 đầu tiên từ phải sang đổi thành 1 · Ô cam: các bit 1 bên phải reset về 0</text>
        </svg>
      );

    case 'backtracking':
      return (
        <svg viewBox="0 0 640 210" className="dsa-svg">
          <rect x="0" y="0" width="640" height="210" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="var(--text-main)">Cây tìm kiếm Quay lui: Đi sâu → Đánh dấu → Lùi lại hoàn tác</text>
          {/* Root */}
          <line x1="320" y1="54" x2="180" y2="108" stroke="#2563eb" strokeWidth="2.2" />
          <line x1="320" y1="54" x2="460" y2="108" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="5,4" />
          <line x1="180" y1="108" x2="110" y2="165" stroke="#dc2626" strokeWidth="2.2" />
          <line x1="180" y1="108" x2="250" y2="165" stroke="#16a34a" strokeWidth="2.5" />
          <line x1="460" y1="108" x2="395" y2="165" stroke="var(--border-strong)" strokeWidth="1.8" />
          <line x1="460" y1="108" x2="530" y2="165" stroke="var(--border-strong)" strokeWidth="1.8" />
          <circle cx="320" cy="54" r="18" fill="var(--bg-card)" stroke="#2563eb" strokeWidth="2.2" />
          <text x="320" y="59" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-main)">Gốc</text>
          <circle cx="180" cy="108" r="17" fill="var(--bg-card)" stroke="#2563eb" strokeWidth="2.2" />
          <text x="180" y="113" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-main)">Chọn 1</text>
          <circle cx="460" cy="108" r="17" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1.8" />
          <text x="460" y="113" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">Chọn 0</text>
          <rect x="65" y="152" width="90" height="30" rx="6" fill="#fee2e2" stroke="#dc2626" />
          <text x="110" y="171" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b91c1c">Ngõ cụt ↺ Lùi</text>
          <rect x="205" y="152" width="90" height="30" rx="6" fill="#dcfce7" stroke="#16a34a" />
          <text x="250" y="171" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803d">Đáp án ✓</text>
          <text x="395" y="182" textAnchor="middle" fontSize="11.5" fill="var(--text-muted)">Thử tiếp...</text>
          <text x="530" y="182" textAnchor="middle" fontSize="11.5" fill="var(--text-muted)">Thử tiếp...</text>
        </svg>
      );

    case 'greedy':
      return (
        <svg viewBox="0 0 640 190" className="dsa-svg">
          <rect x="0" y="0" width="640" height="190" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="var(--text-main)">Tham lam Lập lịch: Luôn sắp xếp theo Thời gian KẾT THÚC tăng dần</text>
          <line x1="40" y1="158" x2="600" y2="158" stroke="var(--border-strong)" strokeWidth="2" />
          {[0, 2, 4, 6, 8, 10].map((t) => (
            <text key={t} x={40 + t * 54} y="175" fontSize="11" fill="var(--text-muted)" textAnchor="middle">{t}</text>
          ))}
          <rect x="40" y="45" width="162" height="26" rx="5" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <text x="121" y="62" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803d">Việc A [0..3] ✓ Chọn</text>
          <rect x="94" y="80" width="216" height="24" rx="5" fill="#fee2e2" stroke="#fca5a5" strokeDasharray="4,3" />
          <text x="202" y="96" textAnchor="middle" fontSize="11.5" fill="#b91c1c">Việc B [1..5] (trùng giờ → Bỏ)</text>
          <rect x="202" y="112" width="162" height="26" rx="5" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <text x="283" y="129" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803d">Việc C [3..6] ✓ Chọn</text>
          <rect x="418" y="45" width="162" height="26" rx="5" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <text x="499" y="62" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803d">Việc D [7..10] ✓ Chọn</text>
        </svg>
      );

    case 'divide':
      return (
        <svg viewBox="0 0 640 200" className="dsa-svg">
          <rect x="0" y="0" width="640" height="200" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="var(--text-main)">Chia và Trị: Lũy thừa nhị phân a¹⁰ chỉ cần 4 bước nhân thay vì 10!</text>
          <rect x="255" y="44" width="130" height="32" rx="6" fill="var(--bg-card)" stroke="#bb2019" strokeWidth="2" />
          <text x="320" y="64" textAnchor="middle" fontSize="13" fontWeight="800" fill="#bb2019">a¹⁰ = (a⁵)²</text>
          <line x1="320" y1="76" x2="320" y2="96" stroke="var(--border-strong)" strokeWidth="2" />
          <rect x="240" y="96" width="160" height="32" rx="6" fill="var(--bg-card)" stroke="#2563eb" strokeWidth="2" />
          <text x="320" y="116" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2563eb">a⁵ = (a²)² × a</text>
          <line x1="320" y1="128" x2="320" y2="148" stroke="var(--border-strong)" strokeWidth="2" />
          <rect x="250" y="148" width="140" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <text x="320" y="168" textAnchor="middle" fontSize="13" fontWeight="700" fill="#15803d">a² = (a¹)²</text>
        </svg>
      );

    case 'dp':
      return (
        <svg viewBox="0 0 640 210" className="dsa-svg">
          <rect x="0" y="0" width="640" height="210" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="var(--text-main)">Quy hoạch động 2D (LCS): Mỗi ô dp[i][j] nhớ đáp án để tái sử dụng</text>
          {[
            ['dp', '∅', 'G', 'X', 'T'],
            ['∅', '0', '0', '0', '0'],
            ['A', '0', '0', '0', '0'],
            ['G', '0', '1', '1', '1'],
            ['T', '0', '1', '1', '2'],
          ].map((row, r) =>
            row.map((val, c) => {
              const x = 45 + c * 54;
              const y = 42 + r * 31;
              const isMatch = (r === 3 && c === 2) || (r === 4 && c === 4);
              return (
                <g key={`${r}-${c}`}>
                  <rect x={x} y={y} width="52" height="29" rx="4" fill={isMatch ? '#dcfce7' : r === 0 || c === 0 ? 'var(--bg-hover)' : 'var(--bg-card)'} stroke={isMatch ? '#16a34a' : 'var(--border)'} strokeWidth={isMatch ? 2 : 1} />
                  <text x={x + 26} y={y + 19} textAnchor="middle" fontFamily="monospace" fontSize="13" fontWeight={isMatch || r === 0 || c === 0 ? '800' : '600'} fill={isMatch ? '#15803d' : 'var(--text-main)'}>{val}</text>
                </g>
              );
            })
          )}
          <rect x="340" y="55" width="275" height="118" rx="8" fill="var(--bg-card)" stroke="var(--border)" />
          <text x="355" y="80" fontSize="12.5" fontWeight="700" fill="#15803d">• Nếu A[i] == B[j] (ô xanh):</text>
          <text x="365" y="100" fontFamily="monospace" fontSize="12" fill="var(--text-main)">dp[i][j] = dp[i-1][j-1] + 1</text>
          <text x="355" y="128" fontSize="12.5" fontWeight="700" fill="#2563eb">• Nếu A[i] != B[j]:</text>
          <text x="365" y="148" fontFamily="monospace" fontSize="12" fill="var(--text-main)">dp[i][j] = max(trên, trái)</text>
        </svg>
      );

    case 'sortsearch':
      return (
        <svg viewBox="0 0 640 190" className="dsa-svg">
          <rect x="0" y="0" width="640" height="190" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="var(--text-main)">Tìm kiếm nhị phân trên mảng đã sắp xếp: Tìm số 19</text>
          {[2, 5, 8, 12, 16, 19, 23, 38].map((val, i) => {
            const x = 40 + i * 70;
            const isMid = val === 12;
            const isTarget = val === 19;
            return (
              <g key={i}>
                <rect x={x} y="56" width="62" height="44" rx="6" fill={isTarget ? '#dcfce7' : i <= 3 ? 'var(--bg-hover)' : 'var(--bg-card)'} stroke={isTarget ? '#16a34a' : isMid ? '#2563eb' : 'var(--border-strong)'} strokeWidth={isTarget || isMid ? 2.5 : 1.5} />
                <text x={x + 31} y="84" textAnchor="middle" fontFamily="monospace" fontSize="16" fontWeight="800" fill="var(--text-main)">{val}</text>
                <text x={x + 31} y="118" textAnchor="middle" fontSize="11" fill="var(--text-muted)">idx {i}</text>
              </g>
            );
          })}
          <text x="281" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2563eb">mid = 12 &lt; 19 → Bỏ toàn bộ nửa trái!</text>
          <text x="421" y="170" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16a34a">L = mid + 1 → Tìm thấy 19 ở O(log N)</text>
        </svg>
      );

    case 'stack':
      return (
        <svg viewBox="0 0 640 200" className="dsa-svg">
          <rect x="0" y="0" width="640" height="200" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="var(--text-main)">Ngăn xếp (Stack — LIFO): Vào sau ra trước</text>
          <path d="M90 50 L90 175 L230 175 L230 50" fill="none" stroke="var(--border-strong)" strokeWidth="3" />
          {[
            { label: 'Phần tử 3 (TOP)', y: 65, col: '#fee2e2', txt: '#b91c1c' },
            { label: 'Phần tử 2', y: 102, col: 'var(--bg-card)', txt: 'var(--text-main)' },
            { label: 'Phần tử 1 (Đáy)', y: 139, col: 'var(--bg-card)', txt: 'var(--text-main)' },
          ].map((b, i) => (
            <g key={i}>
              <rect x="102" y={b.y} width="116" height="30" rx="5" fill={b.col} stroke="var(--border-strong)" />
              <text x="160" y={b.y + 19} textAnchor="middle" fontSize="12" fontWeight="700" fill={b.txt}>{b.label}</text>
            </g>
          ))}
          <text x="285" y="75" fontSize="12.5" fontWeight="700" fill="#16a34a">• st.push(x) → Đặt lên đỉnh O(1)</text>
          <text x="285" y="105" fontSize="12.5" fontWeight="700" fill="#dc2626">• st.pop() → Lấy từ đỉnh ra O(1)</text>
          <text x="285" y="135" fontSize="12.5" fontWeight="700" fill="#2563eb">• st.top() → Xem phần tử trên cùng</text>
          <text x="285" y="165" fontSize="12" fill="var(--text-muted)">Ứng dụng: Ngoặc đúng, Hậu tố, Monotonic Stack</text>
        </svg>
      );

    case 'queue':
      return (
        <svg viewBox="0 0 640 190" className="dsa-svg">
          <rect x="0" y="0" width="640" height="190" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="var(--text-main)">Hàng đợi (Queue — FIFO): Vào trước ra trước (công cụ của BFS)</text>
          <line x1="120" y1="68" x2="500" y2="68" stroke="var(--border-strong)" strokeWidth="2.5" />
          <line x1="120" y1="122" x2="500" y2="122" stroke="var(--border-strong)" strokeWidth="2.5" />
          {[
            { txt: '9', x: 140, c: '#dcfce7' },
            { txt: '90', x: 220, c: 'var(--bg-card)' },
            { txt: '99', x: 300, c: 'var(--bg-card)' },
            { txt: '900', x: 380, c: '#dbeafe' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="76" width="68" height="38" rx="6" fill={b.c} stroke="var(--border-strong)" />
              <text x={b.x + 34} y="100" textAnchor="middle" fontFamily="monospace" fontSize="15" fontWeight="800" fill="var(--text-main)">{b.txt}</text>
            </g>
          ))}
          <text x="30" y="100" fontSize="12.5" fontWeight="700" fill="#16a34a">← pop() ra</text>
          <text x="515" y="100" fontSize="12.5" fontWeight="700" fill="#2563eb">← push() vào</text>
          <text x="310" y="158" textAnchor="middle" fontSize="12" fill="var(--text-muted)">Ví dụ sinh số 0 và 9 tăng dần: luôn rút số nhỏ nhất ở đầu (q.front()) rồi đẩy s+"0", s+"9" vào cuối!</text>
        </svg>
      );

    case 'graph':
      return (
        <svg viewBox="0 0 640 210" className="dsa-svg">
          <rect x="0" y="0" width="640" height="210" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="25" fontSize="13" fontWeight="700" fill="var(--text-main)">So sánh thứ tự duyệt: DFS (Đi sâu hết nhánh) vs BFS (Loang theo tầng)</text>
          {/* Left: Graph */}
          {[
            [140, 62, 85, 118],
            [140, 62, 195, 118],
            [85, 118, 55, 172],
            [85, 118, 120, 172],
            [195, 118, 225, 172],
          ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--border-strong)" strokeWidth="2.2" />
          ))}
          {[
            { id: 1, x: 140, y: 62, col: '#bb2019' },
            { id: 2, x: 85, y: 118, col: '#2563eb' },
            { id: 3, x: 195, y: 118, col: '#2563eb' },
            { id: 4, x: 55, y: 172, col: '#16a34a' },
            { id: 5, x: 120, y: 172, col: '#16a34a' },
            { id: 6, x: 225, y: 172, col: '#16a34a' },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="17" fill="var(--bg-card)" stroke={n.col} strokeWidth="2.4" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontWeight="800" fontSize="13" fill="var(--text-main)">{n.id}</text>
            </g>
          ))}
          <rect x="285" y="48" width="330" height="62" rx="8" fill="var(--bg-card)" stroke="var(--border)" />
          <text x="300" y="72" fontSize="13" fontWeight="800" fill="#bb2019">DFS từ đỉnh 1: 1 → 2 → 4 → 5 → 3 → 6</text>
          <text x="300" y="95" fontSize="11.5" fill="var(--text-muted)">Dùng đệ quy / Stack · Tốt cho chu trình, liên thông, trụ/cầu</text>
          <rect x="285" y="122" width="330" height="62" rx="8" fill="var(--bg-card)" stroke="var(--border)" />
          <text x="300" y="146" fontSize="13" fontWeight="800" fill="#2563eb">BFS từ đỉnh 1: 1 → 2, 3 → 4, 5, 6</text>
          <text x="300" y="169" fontSize="11.5" fill="var(--text-muted)">Dùng Queue · Đảm bảo đường đi ÍT CẠNH NHẤT</text>
        </svg>
      );

    case 'graphadv':
      return (
        <svg viewBox="0 0 640 195" className="dsa-svg">
          <rect x="0" y="0" width="640" height="195" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="var(--text-main)">Cây khung nhỏ nhất (Kruskal + DSU) & Đường đi ngắn nhất (Dijkstra)</text>
          <line x1="80" y1="105" x2="210" y2="65" stroke="#16a34a" strokeWidth="3" />
          <line x1="210" y1="65" x2="310" y2="120" stroke="#16a34a" strokeWidth="3" />
          <line x1="80" y1="105" x2="180" y2="155" stroke="#16a34a" strokeWidth="3" />
          <line x1="180" y1="155" x2="310" y2="120" stroke="#dc2626" strokeWidth="2" strokeDasharray="5,4" />
          <text x="136" y="75" fontSize="12" fontWeight="800" fill="#15803d">w=2 ✓</text>
          <text x="268" y="82" fontSize="12" fontWeight="800" fill="#15803d">w=3 ✓</text>
          <text x="115" y="146" fontSize="12" fontWeight="800" fill="#15803d">w=4 ✓</text>
          <text x="255" y="156" fontSize="11.5" fontWeight="700" fill="#dc2626">w=9 (tạo chu trình → Bỏ)</text>
          {[[80,105,1],[210,65,2],[310,120,3],[180,155,4]].map(([x,y,id]) => (
            <g key={id}>
              <circle cx={x} cy={y} r="16" fill="var(--bg-card)" stroke="#16a34a" strokeWidth="2.2" />
              <text x={x} y={y+5} textAnchor="middle" fontWeight="800" fontSize="13" fill="var(--text-main)">{id}</text>
            </g>
          ))}
          <rect x="370" y="50" width="245" height="115" rx="8" fill="var(--bg-card)" stroke="var(--border)" />
          <text x="385" y="76" fontSize="12.5" fontWeight="800" fill="var(--text-main)">Chọn nhanh thuật toán:</text>
          <text x="385" y="98" fontSize="11.5" fill="var(--text-muted)">• Nối mọi đỉnh rẻ nhất → Kruskal</text>
          <text x="385" y="118" fontSize="11.5" fill="var(--text-muted)">• Ngắn nhất từ s (w ≥ 0) → Dijkstra</text>
          <text x="385" y="138" fontSize="11.5" fill="var(--text-muted)">• Có cạnh âm → Bellman-Ford</text>
          <text x="385" y="156" fontSize="11.5" fill="var(--text-muted)">• Mọi cặp (N ≤ 100) → Floyd</text>
        </svg>
      );

    case 'tree':
      return (
        <svg viewBox="0 0 640 210" className="dsa-svg">
          <rect x="0" y="0" width="640" height="210" rx="10" fill="var(--bg-subtle)" />
          <text x="20" y="25" fontSize="13" fontWeight="700" fill="var(--text-main)">Cây nhị phân tìm kiếm (BST): Trái &lt; Gốc &lt; Phải</text>
          <line x1="150" y1="60" x2="90" y2="115" stroke="var(--border-strong)" strokeWidth="2.2" />
          <line x1="150" y1="60" x2="210" y2="115" stroke="var(--border-strong)" strokeWidth="2.2" />
          <line x1="90" y1="115" x2="55" y2="168" stroke="var(--border-strong)" strokeWidth="2.2" />
          <line x1="90" y1="115" x2="125" y2="168" stroke="var(--border-strong)" strokeWidth="2.2" />
          <line x1="210" y1="115" x2="245" y2="168" stroke="var(--border-strong)" strokeWidth="2.2" />
          {[
            { x: 150, y: 60, v: 20, c: '#bb2019' },
            { x: 90, y: 115, v: 10, c: '#2563eb' },
            { x: 210, y: 115, v: 30, c: '#16a34a' },
            { x: 55, y: 168, v: 5, c: '#2563eb' },
            { x: 125, y: 168, v: 15, c: '#2563eb' },
            { x: 245, y: 168, v: 40, c: '#16a34a' },
          ].map((n) => (
            <g key={n.v}>
              <circle cx={n.x} cy={n.y} r="17" fill="var(--bg-card)" stroke={n.c} strokeWidth="2.4" />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fontWeight="800" fontSize="13" fill="var(--text-main)">{n.v}</text>
            </g>
          ))}
          <rect x="290" y="48" width="325" height="135" rx="8" fill="var(--bg-card)" stroke="var(--border)" />
          <text x="305" y="72" fontSize="12.5" fontWeight="800" fill="#bb2019">Preorder (NLR):  20  10  5  15  30  40</text>
          <text x="305" y="98" fontSize="12.5" fontWeight="800" fill="#2563eb">Inorder  (LNR):  5  10  15  20  30  40 (Tăng dần!)</text>
          <text x="305" y="124" fontSize="12.5" fontWeight="800" fill="#16a34a">Postorder(LRN):  5  15  10  40  30  20</text>
          <text x="305" y="150" fontSize="12.5" fontWeight="800" fill="#d97706">Level-order:     20  10  30  5  15  40</text>
          <text x="305" y="172" fontSize="11" fill="var(--text-muted)">Mẹo: Duyệt Inorder trên BST luôn cho dãy đã sắp xếp!</text>
        </svg>
      );

    default:
      return null;
  }
}

/* ============================================================================
 * 2. INTERACTIVE ALGORITHM SIMULATORS FOR BEGINNERS
 * ========================================================================== */

function BigOEstimator() {
  const [nVal, setNVal] = useState(100000);
  const analysis = useMemo(() => {
    const n = Math.max(1, Number(nVal) || 1);
    if (n <= 10) return { o: 'O(N!) hoặc O(2ⁿ)', algo: 'Quay lui hoán vị, Sinh toàn bộ, TSP', color: '#dc2626' };
    if (n <= 20) return { o: 'O(2ⁿ) hoặc O(2ⁿ · N)', algo: 'Sinh nhị phân, Quay lui tập con, DP Bitmask', color: '#ea580c' };
    if (n <= 150) return { o: 'O(N³)', algo: 'Floyd-Warshall, Nhân ma trận, DP 3 chiều', color: '#d97706' };
    if (n <= 3000) return { o: 'O(N²)', algo: 'DP 2 chiều (LCS, Cái túi), 2 vòng for, Sắp xếp cơ bản', color: '#2563eb' };
    if (n <= 1000000) return { o: 'O(N log N) hoặc O(N)', algo: 'std::sort, Binary Search, Stack/Queue, DFS/BFS, Dijkstra, DSU', color: '#16a34a' };
    return { o: 'O(log N) hoặc O(1)', algo: 'Lũy thừa nhị phân, Nhân ma trận, Tìm kiếm nhị phân, Công thức Toán', color: '#15803d' };
  }, [nVal]);

  return (
    <div className="sim-box">
      <div className="sim-header">
        <strong>Thử đoán thuật toán theo giới hạn N của đề bài</strong>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {[10, 20, 100, 1000, 100000, 1000000000].map((v) => (
            <button key={v} className={`btn btn-sm ${Number(nVal) === v ? 'btn-primary' : ''}`} onClick={() => setNVal(v)}>
              N={v >= 1e9 ? '10⁹' : v >= 1e5 ? '10⁵' : v}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginTop: 10 }}>
        <label style={{ fontWeight: 600 }}>Nhập N:</label>
        <input
          type="number"
          className="input"
          style={{ width: 160 }}
          value={nVal}
          onChange={(e) => setNVal(e.target.value)}
        />
        <div style={{ flex: 1, minWidth: 220, padding: '8px 12px', borderRadius: 6, background: 'var(--bg-card)', border: `1.5px solid ${analysis.color}` }}>
          <div style={{ fontWeight: 800, color: analysis.color }}>Độ phức tạp phù hợp: {analysis.o}</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Gợi ý: {analysis.algo}</div>
        </div>
      </div>
    </div>
  );
}

function GenerationSim() {
  const [bits, setBits] = useState(['0', '1', '0', '1', '1']);
  const [stepMsg, setStepMsg] = useState('Nhấn "Sinh cấu hình kế tiếp" để xem thuật toán biến đổi từng bước!');

  const nextStep = () => {
    const a = [...bits];
    let i = a.length - 1;
    while (i >= 0 && a[i] === '1') {
      a[i] = '0';
      i--;
    }
    if (i < 0) {
      setBits(a);
      setStepMsg('Gặp toàn số 1 → Quay vòng về cấu hình đầu tiên 00000!');
    } else {
      a[i] = '1';
      setBits(a);
      setStepMsg(`Tìm thấy số '0' đầu tiên từ phải sang ở vị trí ${i} → đổi thành '1', các bit sau đặt về '0'.`);
    }
  };

  return (
    <div className="sim-box">
      <div className="sim-header">
        <strong>Mô phỏng Sinh xâu nhị phân kế tiếp (5 bit)</strong>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="btn btn-primary btn-sm" onClick={nextStep}>
            <SkipForward size={14} /> Sinh kế tiếp
          </button>
          <button className="btn btn-sm" onClick={() => { setBits(['0', '0', '0', '0', '0']); setStepMsg('Đã đặt lại về 00000.'); }}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        {bits.map((b, idx) => (
          <div key={idx} className={`sim-cell ${b === '1' ? 'active' : ''}`}>{b}</div>
        ))}
        <span style={{ fontSize: 13, color: 'var(--text-muted)', marginLeft: 8 }}>{stepMsg}</span>
      </div>
    </div>
  );
}

function NQueensSim() {
  const [n] = useState(4);
  const solutions = [
    [1, 3, 0, 2],
    [2, 0, 3, 1],
  ];
  const [idx, setIdx] = useState(0);
  const board = solutions[idx];

  return (
    <div className="sim-box">
      <div className="sim-header">
        <strong>Minh họa Quay lui xếp 4 Quân Hậu (Nghiệm {idx + 1}/2)</strong>
        <button className="btn btn-primary btn-sm" onClick={() => setIdx((idx + 1) % solutions.length)}>
          <SkipForward size={14} /> Xem nghiệm tiếp theo
        </button>
      </div>
      <div style={{ display: 'flex', gap: 18, alignItems: 'center', marginTop: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 34px)`, border: '2px solid var(--border-strong)' }}>
          {Array.from({ length: n * n }, (_, k) => {
            const r = Math.floor(k / n);
            const c = k % n;
            const hasQueen = board[r] === c;
            const dark = (r + c) % 2 === 1;
            return (
              <div
                key={k}
                style={{
                  width: 34,
                  height: 34,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: hasQueen ? '#bb2019' : dark ? 'var(--bg-hover)' : 'var(--bg-card)',
                  color: hasQueen ? '#fff' : 'var(--text-main)',
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                {hasQueen ? '♛' : ''}
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', maxWidth: 340 }}>
          Mỗi hàng đặt đúng 1 quân hậu tại cột: <code>[{board.map((x) => x + 1).join(', ')}]</code>. Không 2 quân nào cùng cột hoặc cùng 2 đường chéo!
        </div>
      </div>
    </div>
  );
}

function GreedyActivitySim() {
  const jobs = [
    { name: 'J1', s: 1, f: 4, ok: true },
    { name: 'J2', s: 3, f: 5, ok: false },
    { name: 'J3', s: 0, f: 6, ok: false },
    { name: 'J4', s: 5, f: 7, ok: true },
    { name: 'J5', s: 8, f: 9, ok: true },
  ];
  const [step, setStep] = useState(5);

  return (
    <div className="sim-box">
      <div className="sim-header">
        <strong>Mô phỏng Tham lam chọn việc (đã sort theo Kết thúc tăng dần)</strong>
        <button className="btn btn-sm" onClick={() => setStep(step >= jobs.length ? 1 : step + 1)}>
          <SkipForward size={14} /> Bước ({step}/{jobs.length})
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
        {jobs.slice(0, step).map((j) => (
          <div key={j.name} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
            <strong style={{ width: 28 }}>{j.name}</strong>
            <span style={{ fontFamily: 'monospace', width: 65 }}>[{j.s}, {j.f}]</span>
            <span className={`verdict-badge ${j.ok ? 'verdict-ac' : 'verdict-wa'}`}>
              {j.ok ? 'CHỌN ✓' : 'TRÙNG GIỜ ✗'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SortBSearchSim() {
  const arr = [3, 7, 11, 15, 19, 24, 30, 42];
  const [target, setTarget] = useState(19);
  const steps = useMemo(() => {
    let l = 0, r = arr.length - 1;
    const out = [];
    while (l <= r) {
      const m = Math.floor((l + r) / 2);
      out.push({ l, r, m, val: arr[m], found: arr[m] === Number(target) });
      if (arr[m] === Number(target)) break;
      if (arr[m] < Number(target)) l = m + 1;
      else r = m - 1;
    }
    return out;
  }, [target]);
  const [stepIdx, setStepIdx] = useState(0);
  const cur = steps[Math.min(stepIdx, steps.length - 1)] || steps[0];

  return (
    <div className="sim-box">
      <div className="sim-header">
        <strong>Mô phỏng Tìm kiếm nhị phân từng bước</strong>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <select className="select" style={{ height: 30 }} value={target} onChange={(e) => { setTarget(Number(e.target.value)); setStepIdx(0); }}>
            {arr.map((x) => <option key={x} value={x}>Tìm X = {x}</option>)}
            <option value={20}>Tìm X = 20 (Không có)</option>
          </select>
          <button className="btn btn-primary btn-sm" onClick={() => setStepIdx((stepIdx + 1) % steps.length)}>
            <SkipForward size={14} /> Bước {Math.min(stepIdx + 1, steps.length)}/{steps.length}
          </button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
        {arr.map((v, idx) => {
          const inRange = idx >= cur.l && idx <= cur.r;
          const isMid = idx === cur.m;
          return (
            <div key={idx} className={`sim-cell ${isMid ? (cur.found ? 'ok' : 'active') : !inRange ? 'dim' : ''}`}>
              {v}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 12.5, marginTop: 8, color: 'var(--text-muted)' }}>
        Đoạn <code>[L={cur.l}, R={cur.r}]</code>, xét <code>mid={cur.m}</code> có giá trị <code>{cur.val}</code> →{' '}
        {cur.found ? 'Tìm thấy!' : cur.val < target ? 'Nhỏ hơn X → dịch L = mid + 1' : 'Lớn hơn X → dịch R = mid - 1'}
      </div>
    </div>
  );
}

function StackBracketSim() {
  const [expr, setExpr] = useState('(()[])');
  const [pos, setPos] = useState(0);

  const trace = useMemo(() => {
    const st = [];
    const frames = [];
    let valid = true;
    for (let i = 0; i < expr.length; i++) {
      const ch = expr[i];
      if ('([{'.includes(ch)) {
        st.push(ch);
        frames.push({ ch, stack: [...st], msg: `Đẩy '${ch}' vào Stack` });
      } else if (')]}'.includes(ch)) {
        const match = (ch === ')' && st.at(-1) === '(') || (ch === ']' && st.at(-1) === '[') || (ch === '}' && st.at(-1) === '{');
        if (match) {
          st.pop();
          frames.push({ ch, stack: [...st], msg: `Khớp ngoặc '${ch}' → pop đỉnh Stack` });
        } else {
          valid = false;
          frames.push({ ch, stack: [...st], msg: `LỖI: '${ch}' không khớp đỉnh Stack!` });
          break;
        }
      }
    }
    return { frames, valid: valid && st.length === 0 };
  }, [expr]);

  const cur = trace.frames[Math.min(pos, Math.max(0, trace.frames.length - 1))];

  return (
    <div className="sim-box">
      <div className="sim-header">
        <strong>Mô phỏng Stack kiểm tra Dãy ngoặc đúng</strong>
        <div style={{ display: 'flex', gap: 6 }}>
          <input className="input" style={{ width: 130, height: 30, fontFamily: 'monospace' }} value={expr} onChange={(e) => { setExpr(e.target.value); setPos(0); }} />
          <button className="btn btn-primary btn-sm" onClick={() => setPos((p) => (p + 1) % Math.max(1, trace.frames.length))}>
            <SkipForward size={14} /> Bước {trace.frames.length ? Math.min(pos + 1, trace.frames.length) : 0}/{trace.frames.length}
          </button>
        </div>
      </div>
      {cur && (
        <div style={{ marginTop: 10, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          <div>Stack hiện tại: <code>[{cur.stack.join(' ')}]</code></div>
          <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{cur.msg}</span>
          <span className={`verdict-badge ${trace.valid ? 'verdict-ac' : 'verdict-wa'}`}>
            {trace.valid ? 'Xâu hợp lệ' : 'Xâu sai'}
          </span>
        </div>
      )}
    </div>
  );
}

function QueueBfsSim() {
  const [count, setCount] = useState(6);
  const generated = useMemo(() => {
    const q = ['1'];
    const res = [];
    for (let i = 0; i < count; i++) {
      const s = q.shift();
      res.push(s);
      q.push(s + '0');
      q.push(s + '1');
    }
    return res;
  }, [count]);

  return (
    <div className="sim-box">
      <div className="sim-header">
        <strong>Mô phỏng Queue sinh số nhị phân từ 1 đến N (DSA08005)</strong>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="btn btn-primary btn-sm" onClick={() => setCount((c) => Math.min(15, c + 1))}>
            <Play size={14} /> Thêm 1 số (N={count})
          </button>
          <button className="btn btn-sm" onClick={() => setCount(3)}>Reset</button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
        {generated.map((s, idx) => (
          <span key={idx} className="topic-badge" style={{ fontFamily: 'monospace', fontSize: 13 }}>{s}</span>
        ))}
      </div>
    </div>
  );
}

function GraphDfsBfsSim() {
  const [mode, setMode] = useState('DFS');
  const [step, setStep] = useState(6);
  const dfsOrder = [1, 2, 4, 5, 3, 6];
  const bfsOrder = [1, 2, 3, 4, 5, 6];
  const order = mode === 'DFS' ? dfsOrder : bfsOrder;

  return (
    <div className="sim-box">
      <div className="sim-header">
        <strong>So sánh thứ tự duyệt {mode} từ đỉnh 1</strong>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className={`btn btn-sm ${mode === 'DFS' ? 'btn-primary' : ''}`} onClick={() => { setMode('DFS'); setStep(1); }}>DFS</button>
          <button className={`btn btn-sm ${mode === 'BFS' ? 'btn-primary' : ''}`} onClick={() => { setMode('BFS'); setStep(1); }}>BFS</button>
          <button className="btn btn-sm" onClick={() => setStep((s) => (s >= order.length ? 1 : s + 1))}>
            <SkipForward size={14} /> Bước ({step}/{order.length})
          </button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        {order.slice(0, step).map((node, i) => (
          <React.Fragment key={node}>
            <div className="sim-cell ok">{node}</div>
            {i < step - 1 && <span style={{ fontWeight: 700 }}>→</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function TreeTraversalSim() {
  const [orderType, setOrderType] = useState('NLR');
  const orders = {
    NLR: { name: 'Preorder (Gốc → Trái → Phải)', seq: [20, 10, 5, 15, 30, 40] },
    LNR: { name: 'Inorder (Trái → Gốc → Phải — Tăng dần trên BST!)', seq: [5, 10, 15, 20, 30, 40] },
    LRN: { name: 'Postorder (Trái → Phải → Gốc)', seq: [5, 15, 10, 40, 30, 20] },
    BFS: { name: 'Level-order (Từng tầng từ trên xuống)', seq: [20, 10, 30, 5, 15, 40] },
  };
  const [step, setStep] = useState(6);
  const cur = orders[orderType];

  return (
    <div className="sim-box">
      <div className="sim-header">
        <strong>Mô phỏng 4 phép duyệt Cây nhị phân</strong>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {Object.keys(orders).map((k) => (
            <button key={k} className={`btn btn-sm ${orderType === k ? 'btn-primary' : ''}`} onClick={() => { setOrderType(k); setStep(1); }}>
              {k}
            </button>
          ))}
          <button className="btn btn-sm" onClick={() => setStep((s) => (s >= 6 ? 1 : s + 1))}>
            <SkipForward size={14} /> Bước ({step}/6)
          </button>
        </div>
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 6 }}>{cur.name}</div>
      <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
        {cur.seq.slice(0, step).map((v, i) => (
          <div key={i} className="sim-cell active">{v}</div>
        ))}
      </div>
    </div>
  );
}

function DpLcsSim() {
  const [showFill, setShowFill] = useState(4);
  const steps = [
    'Khởi tạo hàng 0 và cột 0 bằng 0 (xâu rỗng không có ký tự chung).',
    'i=1 (A): so với G, X, T đều khác → giữ nguyên max(trên, trái) = 0.',
    'i=2 (G): gặp G ở cột 2 trùng nhau! dp[3][2] = dp[2][1] + 1 = 1.',
    'i=3 (T): gặp T ở cột 4 trùng nhau! dp[4][4] = dp[3][3] + 1 = 2 (Đáp án = "GT" dài 2!).',
  ];
  return (
    <div className="sim-box">
      <div className="sim-header">
        <strong>Giải thích từng bước điền bảng LCS("AGT", "GXT")</strong>
        <button className="btn btn-primary btn-sm" onClick={() => setShowFill((s) => (s >= 4 ? 1 : s + 1))}>
          <SkipForward size={14} /> Bước {showFill}/4
        </button>
      </div>
      <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 13 }}>
        {steps.slice(0, showFill).map((s, idx) => <li key={idx}>{s}</li>)}
      </ul>
    </div>
  );
}

export function InteractiveSimulator({ type }) {
  switch (type) {
    case 'bigo-estimator':
      return <BigOEstimator />;
    case 'generation-sim':
      return <GenerationSim />;
    case 'nqueens-sim':
      return <NQueensSim />;
    case 'greedy-activity-sim':
      return <GreedyActivitySim />;
    case 'sort-bsearch-sim':
      return <SortBSearchSim />;
    case 'stack-sim':
      return <StackBracketSim />;
    case 'queue-bfs-sim':
      return <QueueBfsSim />;
    case 'graph-dfs-bfs-sim':
      return <GraphDfsBfsSim />;
    case 'tree-traversal-sim':
      return <TreeTraversalSim />;
    case 'dp-lcs-sim':
      return <DpLcsSim />;
    default:
      return null;
  }
}
