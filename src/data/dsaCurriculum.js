// Giáo trình Cấu trúc dữ liệu & Giải thuật (DSA) đầy đủ từ A-Z bám sát 100% CodePTIT

export const DSA_CURRICULUM = [
  {
    id: 'intro-bigo',
    number: 'Bài 00',
    title: 'Nhập môn DSA, Big-O & Bộ công cụ C++ STL',
    topic: 'Mở đầu',
    level: 'Nền tảng bắt buộc',
    readMinutes: 10,
    summary: 'Hiểu Cấu trúc dữ liệu & Giải thuật là gì, cách đọc giới hạn N để đoán thuật toán (Big-O), và làm chủ STL C++.',
    intuition:
      'Hãy tưởng tượng bạn cần tìm số điện thoại của "Minh" trong danh bạ 10.000 người. Nếu lật từng trang từ đầu (Tìm kiếm tuần tự), bạn mất tới 10.000 bước. Nếu danh bạ đã xếp theo bảng chữ cái và bạn mở ở giữa rồi chia đôi liên tiếp (Tìm kiếm nhị phân), bạn chỉ mất tối đa 14 lần mở! Cách tổ chức danh bạ theo vần A-Z là CẤU TRÚC DỮ LIỆU, còn cách mở chia đôi là GIẢI THUẬT.',
    whenToUse: [
      'Luôn đọc kỹ ràng buộc N, T, A[i] trong đề CodePTIT trước khi viết một dòng code nào.',
      'Máy chấm chạy khoảng ~10^8 phép tính trong 1 giây. Dựa vào N có thể đoán gần như chính xác 90% thuật toán cần dùng!',
      'Kiểm tra xem đáp án có vượt quá 2 × 10^9 không: nếu có, BẮT BUỘC dùng kiểu long long (lên tới 9 × 10^18).',
    ],
    concepts: [
      {
        heading: '1. Bảng vàng suy luận thuật toán từ giới hạn N (Time Limit 1s–2s)',
        bullets: [
          'N ≤ 10 → O(N!) — Hoán vị, Quay lui thuần.',
          'N ≤ 20 → O(2^N) hoặc O(2^N · N) — Sinh nhị phân, Quay lui, Quy hoạch động Bitmask.',
          'N ≤ 100 → O(N^3) — Floyd-Warshall, Nhân ma trận, DP 3 chiều.',
          'N ≤ 1.000 – 5.000 → O(N^2) — 2 vòng for lồng nhau, DP cơ bản (LCS, Edit Distance, Cái túi).',
          'N ≤ 10^5 – 10^6 → O(N log N) hoặc O(N) — Sort, Binary Search, Two Pointers, Stack/Queue, BFS/DFS, Dijkstra, Segment Tree.',
          'N ≥ 10^9 → O(log N) hoặc O(1) — Lũy thừa nhị phân, Nhân ma trận, Tìm kiếm nhị phân, Công thức toán.',
        ],
      },
      {
        heading: '2. Các cấu trúc dữ liệu C++ STL dùng xuyên suốt 362 bài',
        bullets: [
          'vector<int> a(n): Mảng động thay thế mảng tĩnh, có .push_back(), .size(), sort(a.begin(), a.end()).',
          'pair<int, int>: Cặp 2 giá trị .first và .second (cực hay dùng cho cạnh đồ thị, tọa độ, khoảng thời gian).',
          'set<int> / multiset<int>: Tự động sắp xếp tăng dần; set loại bỏ phần tử trùng, multiset giữ phần tử trùng. Tìm/thêm/xóa O(log N).',
          'map<key, val> / unordered_map<key, val>: Ánh xạ đếm tần suất xuất hiện của số hoặc xâu ký tự.',
          'string: Chuỗi ký tự có .length(), .substr(pos, len), + để nối xâu, getline(cin, s) để đọc cả dòng có dấu cách.',
        ],
      },
      {
        heading: '3. Khung sườn chuẩn khi làm bài CodePTIT',
        bullets: [
          'Mọi bài nhiều bộ test T đều có dạng: cin >> t; while (t--) { solve(); }.',
          'Khi chuyển từ `cin >> n` sang `getline(cin, s)`, PHẢI gọi `cin.ignore()` (hoặc `cin >> ws`) để xóa dấu xuống dòng thừa!',
          'Phép chia lấy dư MOD = 1e9 + 7 (1000000007): áp dụng công thức `(a + b) % MOD`, `(a * b) % MOD`, `((a - b) % MOD + MOD) % MOD` ở TỪNG BƯỚC tính toán.',
        ],
      },
    ],
    diagramType: 'complexity',
    interactiveType: 'bigo-estimator',
    codeTemplates: [
      {
        title: 'Template C++ chuẩn tốc độ cao cho mọi bài CodePTIT',
        code: `#include <bits/stdc++.h>
using namespace std;

using ll = long long;
const ll MOD = 1e9 + 7;

void solve() {
    int n;
    cin >> n;
    vector<ll> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // Sắp xếp tăng dần: O(N log N)
    sort(a.begin(), a.end());
    cout << a[0] << "\\n";
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    cin >> t; // Bỏ dòng này nếu đề bài chỉ có 1 test không cho T
    while (t--) {
        solve();
    }
    return 0;
}`,
      },
    ],
    pitfalls: [
      'Tràn số nguyên (Integer Overflow): nhân 2 số int cỡ 10^5 ra 10^10 sẽ bị tràn thành số âm! Luôn ép kiểu `1LL * a * b` hoặc dùng `long long`.',
      'Quên xóa dấu xuống dòng trước `getline(cin, s)` làm chuỗi đọc vào bị rỗng.',
      'Dùng `endl` trong vòng lặp in 10^5 dòng gây TLE (vì `endl` ép flush bộ đệm). Hãy dùng `"\\n"`.',
    ],
    practiceProblems: [
      { code: 'CHELLO', title: 'Hello World' },
      { code: 'CTDL_005', title: 'Xóa dữ liệu trong DSLK đơn' },
      { code: 'CTDL_006', title: 'Lọc dữ liệu trùng trong DSLK đơn' },
    ],
  },

  {
    id: 'generation',
    number: 'Bài 01',
    title: 'Thuật toán Sinh kế tiếp (Generation)',
    topic: 'Sinh kế tiếp',
    level: 'Cơ bản',
    readMinutes: 12,
    summary: 'Liệt kê mọi cấu hình nhị phân, tổ hợp, hoán vị, phân tích số theo đúng thứ tự từ điển.',
    intuition:
      'Giống như cách đồng hồ công-tơ-mét xe máy đếm số: từ 009 nhảy lên 010 — ta nhìn từ chữ số ngoài cùng bên phải, các chữ số đã chạm ngưỡng tối đa (9) thì quay về 0, còn chữ số đầu tiên chưa chạm ngưỡng thì tăng lên 1! Thuật toán Sinh hoạt động y hệt như vậy trên mọi cấu hình toán học.',
    whenToUse: [
      'Đề bài cho một cấu hình hiện tại (xâu nhị phân, tập con, hoán vị) và hỏi "CẤU HÌNH KẾ TIẾP" hoặc "CẤU HÌNH PHÍA TRƯỚC".',
      'Đề bài yêu cầu liệt kê tất cả các cấu hình với N nhỏ (N ≤ 20 cho nhị phân/tổ hợp, N ≤ 10 cho hoán vị) theo thứ tự từ điển.',
      'Các biến thể: Mã Gray, Xâu AB, Phát lộc, Chọn số từ ma trận vuông, Phân tích số nguyên.',
    ],
    concepts: [
      {
        heading: '1. Sinh xâu nhị phân kế tiếp (O(N))',
        bullets: [
          'Bước 1: Đi từ cuối xâu (i = n - 1) về đầu: chừng nào gặp `1` thì đổi thành `0` và lùi `i--`.',
          'Bước 2: Nếu `i >= 0` (tức gặp số `0` đầu tiên từ phải sang), đổi `s[i] = \'1\'`.',
          'Nếu `i < 0`: xâu ban đầu toàn `1` (cấu hình cuối cùng), tất cả đã thành `0`.',
        ],
      },
      {
        heading: '2. Sinh tổ hợp chập K của N phần tử (a[1] < a[2] < ... < a[K])',
        bullets: [
          'Giá trị lớn nhất có thể tại vị trí thứ `i` (1-indexed) là `N - K + i`.',
          'Tìm từ phải sang (i = K về 1) vị trí đầu tiên thỏa mãn `a[i] < N - K + i`.',
          'Tăng `a[i]++`, rồi gán mọi phần tử đứng sau tăng dần từng đơn vị: `a[j] = a[j-1] + 1` (với `j = i+1..K`).',
        ],
      },
      {
        heading: '3. Sinh hoán vị kế tiếp (hoặc dùng std::next_permutation)',
        bullets: [
          'Bước 1: Tìm từ phải sang vị trí `i` đầu tiên mà `a[i] < a[i + 1]`.',
          'Bước 2: Nếu không có -> đang là hoán vị giảm dần (cuối cùng), lật ngược thành tăng dần.',
          'Bước 3: Tìm phần tử nhỏ nhất bên phải `i` mà vẫn `> a[i]`, đổi chỗ nó với `a[i]`, rồi đảo ngược đoạn `[i + 1 .. N]`.',
          'Mẹo nhanh C++: `next_permutation(a.begin(), a.end())` và `prev_permutation(...)` làm sẵn toàn bộ 3 bước trên!',
        ],
      },
    ],
    diagramType: 'generation',
    interactiveType: 'generation-sim',
    codeTemplates: [
      {
        title: 'Mẫu 1: Sinh tất cả xâu nhị phân / Tổ hợp / Hoán vị bằng vòng lặp Sinh',
        code: `#include <bits/stdc++.h>
using namespace std;

// Sinh tập con chập K của 1..N theo thứ tự từ điển
void sinhToHop(int n, int k) {
    vector<int> a(k + 1);
    for (int i = 1; i <= k; i++) a[i] = i; // Cấu hình đầu: 1 2 ... K

    while (true) {
        for (int i = 1; i <= k; i++) cout << a[i];
        cout << " ";

        // Tìm vị trí i từ phải sang chưa đạt max (n - k + i)
        int i = k;
        while (i >= 1 && a[i] == n - k + i) i--;
        if (i == 0) break; // Đã là cấu hình cuối

        a[i]++;
        for (int j = i + 1; j <= k; j++) a[j] = a[j - 1] + 1;
    }
    cout << "\\n";
}`,
      },
      {
        title: 'Mẫu 2: Hoán vị kế tiếp (DSA01003) & Hoán vị ngược (DSA01006)',
        code: `// Hoán vị kế tiếp của mảng a
if (!next_permutation(a.begin(), a.end())) {
    // Nếu là cấu hình cuối (n..1), quay về cấu hình đầu (1..n)
    sort(a.begin(), a.end());
}

// Hoán vị ngược từ N về 1 (DSA01006)
vector<int> p(n);
iota(p.begin(), p.end(), 1);
reverse(p.begin(), p.end());
do {
    for (int x : p) cout << x;
    cout << " ";
} while (prev_permutation(p.begin(), p.end()));`,
      },
    ],
    pitfalls: [
      'Nhầm lẫn chỉ số 0-based và 1-based trong công thức giới hạn trên của tổ hợp `n - k + i` (nếu 1-based là `n - k + i`, nếu 0-based phải là `n - k + i + 1`!).',
      'Khi đề yêu cầu quay vòng cấu hình cuối về cấu hình đầu (ví dụ DSA01001, DSA01002, DSA01003), nhớ kiểm tra kỹ trường hợp `i == 0` / `next_permutation` trả `false`.',
    ],
    practiceProblems: [
      { code: 'CTDL_001', title: 'Thuật toán sinh' },
      { code: 'DSA01001', title: 'Xâu nhị phân kế tiếp' },
      { code: 'DSA01002', title: 'Tập con kế tiếp' },
      { code: 'DSA01004', title: 'Sinh tổ hợp' },
      { code: 'DSA01005', title: 'Sinh hoán vị' },
      { code: 'DSA01016', title: 'Phân tích số 1' },
    ],
  },

  {
    id: 'backtracking',
    number: 'Bài 02',
    title: 'Quay lui & Nhánh cận (Backtracking)',
    topic: 'Quay lui - Nhánh cận',
    level: 'Cơ bản → Trung bình',
    readMinutes: 14,
    summary: 'Kỹ thuật đệ quy thử mọi nhánh lựa chọn, đánh dấu và hoàn tác trạng thái (undo), kèm cắt tỉa nhánh cận.',
    intuition:
      'Bạn đang đi trong mê cung có nhiều ngã rẽ. Tại mỗi ngã ba, bạn rẽ thử hướng A và thả một viên sỏi đánh dấu đường đi. Nếu hướng A đi vào ngõ cụt, bạn lùi lại đúng ngã ba vừa rồi, nhặt viên sỏi lên (hoàn tác / backtrack), rồi thử tiếp hướng B!',
    whenToUse: [
      'Bài toán tìm tất cả đường đi trong mê cung (Di chuyển trong mê cung 1, 2), xếp N quân hậu không ăn nhau.',
      'Tìm tất cả tập con có tổng bằng K (loại bỏ trùng lặp), chia mảng thành K tập con bằng nhau.',
      'Bài toán tối ưu hóa NP-khó với N nhỏ (N ≤ 15–20) như Người du lịch (TSP), Đổi tiền ít tờ nhất → dùng Nhánh cận (cắt nhánh nếu chi phí hiện tại đã tệ hơn kỷ lục tốt nhất).',
    ],
    concepts: [
      {
        heading: '1. Khuôn mẫu 3 bước của mọi hàm Quay lui Try(i)',
        bullets: [
          '1) Điều kiện dừng (Base case): Khi đã chọn đủ cấu hình (ví dụ `i > n` hoặc `sum == K`), ghi nhận kết quả và `return`.',
          '2) Vòng lặp thử các ứng cử viên `j` hợp lệ tại bước `i`.',
          '3) Chọn `j` & Đánh dấu (`used[j] = true`) → Gọi đệ quy `Try(i + 1)` → Bỏ đánh dấu (`used[j] = false`) để trả lại trạng thái sạch cho nhánh sau!',
        ],
      },
      {
        heading: '2. Tối ưu Nhánh cận (Branch & Bound)',
        bullets: [
          'Giữ biến toàn cục `best = +∞` (kỷ lục tốt nhất tính tới hiện tại).',
          'Tại một bước đang đi, tính cận dưới `lower_bound = cur_cost + min_edge * remaining_steps`.',
          'Nếu `lower_bound >= best`: CẮT NGAY nhánh này (`return` không đệ quy tiếp) vì chắc chắn không thể thắng kỷ lục!',
        ],
      },
      {
        heading: '3. Mẹo xếp N-Hậu kinh điển (DSA02016)',
        bullets: [
          'Mỗi hàng đặt đúng 1 quân hậu → `Try(row)`. Chỉ cần kiểm tra xem cột `col` và 2 đường chéo đã bị chiếm chưa:',
          'Cột: `colUsed[c]`',
          'Đường chéo chính (`row - col` luôn bằng nhau): dùng `diag1[row - col + n]`',
          'Đường chéo phụ (`row + col` luôn bằng nhau): dùng `diag2[row + col]`',
        ],
      },
    ],
    diagramType: 'backtracking',
    interactiveType: 'nqueens-sim',
    codeTemplates: [
      {
        title: 'Mẫu 1: Quay lui tìm dãy con tổng bằng K (DSA02006)',
        code: `int n, k, a[20];
vector<int> cur;
bool hasAns = false;

void Try(int idx, int sum) {
    if (sum == k) {
        hasAns = true;
        cout << "[";
        for (int i = 0; i < (int)cur.size(); i++)
            cout << cur[i] << (i + 1 == cur.size() ? "" : " ");
        cout << "] ";
        return;
    }
    for (int j = idx; j < n; j++) {
        if (sum + a[j] <= k) { // Cắt tỉa nếu vượt K (với số dương)
            cur.push_back(a[j]);
            Try(j + 1, sum + a[j]);
            cur.pop_back(); // Quay lui: hoàn tác lựa chọn!
        }
    }
}`,
      },
      {
        title: 'Mẫu 2: Nhánh cận Người du lịch (TSP - DSA02027)',
        code: `int n, c[20][20], cmin = 1e9, ans = 1e9;
bool visited[20];

void tsp(int u, int cnt, int cost) {
    // Cắt nhánh cận: chi phí hiện tại + số bước còn lại * cạnh nhỏ nhất >= kỷ lục
    if (cost + (n - cnt + 1) * cmin >= ans) return;
    if (cnt == n) {
        ans = min(ans, cost + c[u][1]); // Quay về đỉnh 1
        return;
    }
    for (int v = 2; v <= n; v++) {
        if (!visited[v]) {
            visited[v] = true;
            tsp(v, cnt + 1, cost + c[u][v]);
            visited[v] = false;
        }
    }
}`,
      },
    ],
    pitfalls: [
      'Quên hoàn tác trạng thái (ví dụ quên `visited[x] = false` hoặc quên `cur.pop_back()`) sau khi gọi đệ quy.',
      'Không reset biến toàn cục (`ans`, `visited[]`, `res.clear()`) giữa các test case `T`.',
      'Khi di chuyển mê cung theo thứ tự từ điển `D, L, R, U`: phải thử đúng thứ tự ký tự `\'D\' < \'L\' < \'R\' < \'U\'` hoặc sort kết quả sau.',
    ],
    practiceProblems: [
      { code: 'DSA02001', title: 'Dãy số 1' },
      { code: 'DSA02003', title: 'Di chuyển trong mê cung 1' },
      { code: 'DSA02006', title: 'Dãy con có tổng bằng K' },
      { code: 'DSA02016', title: 'Sắp xếp quân hậu 1' },
      { code: 'DSA02027', title: 'Người du lịch' },
      { code: 'DSA02029', title: 'Tháp Hà Nội' },
    ],
  },

  {
    id: 'greedy',
    number: 'Bài 03',
    title: 'Giải thuật Tham lam (Greedy)',
    topic: 'Giải thuật tham lam',
    level: 'Cơ bản → Trung bình',
    readMinutes: 11,
    summary: 'Chọn phương án tối ưu nhất tại mỗi bước, kết hợp sắp xếp và hàng đợi ưu tiên priority_queue.',
    intuition:
      'Khi trả tiền thừa 85.000đ bằng các tờ tiền VNĐ (50k, 20k, 10k, 5k, 2k, 1k), bạn luôn rút tờ mệnh giá LỚN NHẤT có thể trước: 50k → 20k → 10k → 5k (chỉ mất 4 tờ!). Quyết định "lấy cái lợi nhất ngay trước mắt" đó chính là Tham lam.',
    whenToUse: [
      'Bài toán hỏi giá trị lớn nhất / nhỏ nhất và thứ tự lựa chọn không làm hỏng lựa chọn tương lai.',
      'Thường đi kèm bước SẮP XẾP mảng trước (theo giá trị, theo thời gian kết thúc, theo tỉ lệ giá trị/trọng lượng).',
      'Thấy thao tác "luôn lấy 2 phần tử nhỏ nhất gộp lại rồi bỏ vào tập hợp" → dùng ngay Min-Heap `priority_queue<ll, vector<ll>, greater<ll>>`.',
    ],
    concepts: [
      {
        heading: '1. Cảnh giác: Khi nào Tham lam SAI?',
        bullets: [
          'Nếu hệ tiền là `{1, 3, 4}` và cần đổi `6`: Tham lam chọn `4 + 1 + 1 = 3 tờ`, nhưng đáp án đúng là `3 + 3 = 2 tờ`!',
          'Bài toán cái túi 0-1 (không được chặt nhỏ đồ vật) cũng KHÔNG giải bằng Tham lam được mà phải dùng Quy hoạch động (DSA05027). Chỉ Cái túi không nguyên (được cắt lẻ, DSA05045) mới dùng Tham lam!',
        ],
      },
      {
        heading: '2. Sắp xếp khoảng thời gian (Lập lịch công việc - DSA03008)',
        bullets: [
          'Mỗi công việc có `[start, finish]`. Muốn chọn được NHIỀU việc nhất không chồng lấn:',
          'Bí quyết: Sắp xếp tăng dần theo **thời gian KẾT THÚC `finish`** (ai xong sớm chọn trước để nhường thời gian cho việc sau!).',
          'Duyệt qua các việc: nếu `job.start >= last_finish` → chọn và cập nhật `last_finish = job.finish`.',
        ],
      },
      {
        heading: '3. Min-Heap Nối dây (DSA03010)',
        bullets: [
          'Cần nối N sợi dây với chi phí bằng tổng độ dài 2 dây được nối.',
          'Luôn lấy 2 dây ngắn nhất ở đỉnh Min-Heap, cộng vào tổng chi phí, rồi đẩy sợi dây mới `(a + b)` vào lại Heap. Độ phức tạp `O(N log N)`.',
        ],
      },
    ],
    diagramType: 'greedy',
    interactiveType: 'greedy-activity-sim',
    codeTemplates: [
      {
        title: 'Mẫu 1: Sắp xếp công việc (DSA03008)',
        code: `struct Job { int start, finish; };
// Sắp xếp theo thời gian kết thúc tăng dần
sort(jobs.begin(), jobs.end(), [](const Job& a, const Job& b) {
    return a.finish < b.finish;
});

int countJobs = 0, lastEnd = -1;
for (const auto& j : jobs) {
    if (j.start >= lastEnd) {
        countJobs++;
        lastEnd = j.finish;
    }
}`,
      },
      {
        title: 'Mẫu 2: Min-Heap nối dây (DSA03010)',
        code: `priority_queue<long long, vector<long long>, greater<long long>> pq;
for (int i = 0; i < n; i++) {
    long long x; cin >> x;
    pq.push(x);
}
long long totalCost = 0;
while (pq.size() > 1) {
    long long a = pq.top(); pq.pop();
    long long b = pq.top(); pq.pop();
    totalCost += a + b;
    pq.push(a + b);
}`,
      },
    ],
    pitfalls: [
      'Bài lập lịch công việc nhiều bạn sắp xếp nhầm theo `start` tăng dần hoặc theo độ dài `(finish - start)` ngắn nhất — cả 2 cách đó đều SAI!',
      'Trong bài Nối dây 2 (DSA03011), đề yêu cầu lấy dư `10^9 + 7` nhưng KHÔNG được lấy dư phần tử trước khi đẩy vào `priority_queue` (vì phần tử lấy dư nhỏ đi sẽ làm sai thứ tự Heap!), chỉ dùng `long long` rồi lấy dư khi cộng kết quả.',
    ],
    practiceProblems: [
      { code: 'DSA03001', title: 'Đổi tiền' },
      { code: 'DSA03005', title: 'Chia mảng thành hai mảng con có tổng lớn nhất' },
      { code: 'DSA03008', title: 'Sắp xếp công việc 1' },
      { code: 'DSA03010', title: 'Nối dây 1' },
      { code: 'DSA03012', title: 'Sắp đặt xâu ký tự 1' },
      { code: 'DSA03022', title: 'Tích lớn nhất' },
    ],
  },

  {
    id: 'divide-conquer',
    number: 'Bài 04',
    title: 'Chia và trị (Divide and Conquer)',
    topic: 'Chia và trị',
    level: 'Trung bình',
    readMinutes: 13,
    summary: 'Chia bài toán kích thước N thành nửa N/2: Lũy thừa nhị phân, Nhân ma trận, Xâu Fibonacci và Merge Sort.',
    intuition:
      'Muốn tính 2^100, thay vì nhân số 2 tới 100 lần, ta chỉ cần tính 2^50 rồi bình phương lên! Để tính 2^50, ta lại chỉ cần tính 2^25 rồi bình phương! Từ 100 phép nhân giảm xuống chỉ còn 7 bước (log2 N)!',
    whenToUse: [
      'Số mũ N rất lớn (10^9 đến 10^18) → Lũy thừa nhị phân hoặc Lũy thừa ma trận.',
      'Đề bài định nghĩa cấu trúc lặp vô hạn/cực lớn kiểu `F(n) = F(n-2) + F(n-1)` (Xâu Fibonacci) hoặc `S(n) = S(n-1) + n + S(n-1)` (Gấp đôi dãy số) rồi hỏi ký tự ở vị trí thứ K!',
      'Đếm số cặp nghịch thế `i < j` mà `A[i] > A[j]` với `N = 10^5` → dùng Merge Sort.',
    ],
    concepts: [
      {
        heading: '1. Lũy thừa nhị phân (Binary Exponentiation) — O(log K)',
        bullets: [
          'Nếu K == 0 trả về 1. Tính `half = powMod(a, K / 2)`.',
          'Nếu K chẵn: `half * half % MOD`. Nếu K lẻ: `(half * half % MOD) * a % MOD`.',
        ],
      },
      {
        heading: '2. Lũy thừa ma trận tính Fibonacci thứ N ≤ 10^9 (DSA04008)',
        bullets: [
          'Nhận xét: [[1, 1], [1, 0]]^N cho phần tử ở hàng 0 cột 1 chính là F(N)!',
          'Dùng thuật toán lũy thừa nhị phân áp dụng cho phép nhân ma trận 2×2 → chạy chỉ 30 bước với N = 10^9!',
        ],
      },
      {
        heading: '3. Tìm kiếm trên cấu trúc tự tương đồng (Xâu Fibonacci / Gấp đôi dãy số)',
        bullets: [
          'Xâu Fibonacci `F[1]="A"`, `F[2]="B"`, `F[n] = F[n-2] + F[n-1]`. Không được tạo cả xâu vì dài tới 10^18!',
          'Tính trước mảng độ dài `len[n] = len[n-2] + len[n-1]`. Để tìm ký tự thứ `k` trong `F[n]`:',
          'Nếu `k <= len[n-2]` → tìm tại `F[n-2]` vị trí `k`. Ngược lại → tìm tại `F[n-1]` vị trí `k - len[n-2]`.',
        ],
      },
    ],
    diagramType: 'divide',
    interactiveType: null,
    codeTemplates: [
      {
        title: 'Mẫu 1: Lũy thừa nhị phân & Đệ quy tìm ký tự Xâu Fibonacci',
        code: `long long powMod(long long a, long long k, long long mod = 1e9 + 7) {
    long long res = 1;
    a %= mod;
    while (k > 0) {
        if (k & 1) res = (res * a) % mod;
        a = (a * a) % mod;
        k >>= 1;
    }
    return res;
}

// DSA04005 - Xâu Fibonacci (len[1]=1, len[2]=1, len[i]=len[i-2]+len[i-1])
char findFibo(int n, long long k, const vector<long long>& len) {
    if (n == 1) return 'A';
    if (n == 2) return 'B';
    if (k <= len[n - 2]) return findFibo(n - 2, k, len);
    return findFibo(n - 1, k - len[n - 2], len);
}`,
      },
    ],
    pitfalls: [
      'Viết `return powMod(a, k/2) * powMod(a, k/2)` gọi hàm 2 lần sẽ biến độ phức tạp thành `O(K)` chứ không phải `O(log K)`! Phải lưu vào biến `half`.',
      'Khi tính Lũy thừa đảo (DSA04002), nhớ đảo ngược chữ số cẩn thận bằng `long long` (vì số lớn tới 10^9).',
    ],
    practiceProblems: [
      { code: 'DSA04001', title: 'Lũy thừa' },
      { code: 'DSA04004', title: 'Gấp đôi dãy số' },
      { code: 'DSA04005', title: 'Xâu nhị phân Fibonaci' },
      { code: 'DSA04008', title: 'Số Fibonacci thứ N' },
      { code: 'DSA04010', title: 'Dãy con liên tiếp có tổng lớn nhất' },
      { code: 'DSA04020', title: 'Tìm kiếm nhị phân' },
    ],
  },

  {
    id: 'dp',
    number: 'Bài 05',
    title: 'Quy hoạch động (Dynamic Programming)',
    topic: 'Quy hoạch động',
    level: 'Trung bình → Khó',
    readMinutes: 18,
    summary: 'Chương quan trọng nhất kỳ thi DSA! Tư duy 4 bước lập bảng DP: LIS, LCS, Cái túi 0/1, Bậc thang, Coin Change.',
    intuition:
      'Nếu ai đó hỏi "1 + 1 + 1 + 1 + 1 bằng mấy?", bạn đếm rồi trả lời "5". Nếu họ viết thêm "+ 1" vào cuối rồi hỏi lại "bằng mấy?", bạn nói ngay "6!" mà KHÔNG đếm lại từ đầu vì bạn đã NHỚ kết quả "5" ở bước trước! Quy hoạch động chính là nghệ thuật ghi nhớ đáp án các bài toán con vào mảng `dp[]` để tính bài toán lớn hơn.',
    whenToUse: [
      'Đếm số cách làm (thường kèm modulo 10^9 + 7) mà N quá lớn cho Quay lui (N = 100..10^5).',
      'Tìm giá trị Tối ưu (lớn nhất / nhỏ nhất) mà Tham lam không chứng minh được đúng.',
      'Các từ khóa kinh điển: "Dãy con tăng dài nhất", "Xâu con chung dài nhất", "Xâu đối xứng", "Cái túi", "Bậc thang", "Tổng bằng K".',
    ],
    concepts: [
      {
        heading: '1. Công thức 4 bước giải MỌI bài Quy hoạch động',
        bullets: [
          'Bước 1 (Định nghĩa trạng thái): `dp[i]` hoặc `dp[i][j]` đại diện cho kết quả tối ưu của bài toán con kích thước `i` (hoặc `i, j`).',
          'Bước 2 (Bài toán cơ sở - Base case): Gán giá trị cho trường hợp nhỏ nhất (`dp[0]`, `dp[1]`).',
          'Bước 3 (Công thức chuyển trạng thái): Tính `dp[i]` dựa vào các trạng thái nhỏ hơn đã tính trước đó.',
          'Bước 4 (Đáp án): Không phải lúc nào cũng là `dp[n]`! Ví dụ LIS là `max(dp[1..n])`.',
        ],
      },
      {
        heading: '2. Năm bài DP "tủ" xuất hiện dày đặc trong đề thi PTIT',
        bullets: [
          '1) Dãy con tăng dài nhất (LIS): `dp[i]` = độ dài dãy con tăng kết thúc tại `a[i]`. `dp[i] = max(dp[j] + 1)` với mọi `j < i` mà `a[j] < a[i]`. (Bản N=10^5 dùng Binary Search `lower_bound` đạt `O(N log N)`!).',
          '2) Xâu con chung dài nhất (LCS - DSA05001): Nếu `A[i-1] == B[j-1]` thì `dp[i][j] = dp[i-1][j-1] + 1`, ngược lại `max(dp[i-1][j], dp[i][j-1])`.',
          '3) Bậc thang / Con ếch (DSA05013, DSA05025): `dp[i] = sum(dp[i-k .. i-1]) % MOD`.',
          '4) Cái túi 0/1 (DSA05027): Với mỗi vật `i`, duyệt dung tích `j` TỪ `V` XUỐNG `w[i]`: `dp[j] = max(dp[j], dp[j - w[i]] + v[i])`.',
          '5) Nhà không kề nhau (DSA05007): `dp[i] = max(dp[i-1], dp[i-2] + a[i])`.',
        ],
      },
    ],
    diagramType: 'dp',
    interactiveType: 'dp-lcs-sim',
    codeTemplates: [
      {
        title: 'Mẫu 1: Xâu con chung dài nhất (LCS - DSA05001)',
        code: `string s1, s2;
cin >> s1 >> s2;
int n = s1.size(), m = s2.size();
vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));

for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) {
        if (s1[i - 1] == s2[j - 1])
            dp[i][j] = dp[i - 1][j - 1] + 1;
        else
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
    }
}
cout << dp[n][m] << "\\n";`,
      },
      {
        title: 'Mẫu 2: Cái túi 0/1 tối ưu bộ nhớ 1 chiều (DSA05027)',
        code: `int n, V;
cin >> n >> V;
vector<int> w(n), v(n);
for (int i = 0; i < n; i++) cin >> w[i];
for (int i = 0; i < n; i++) cin >> v[i];

vector<int> dp(V + 1, 0);
for (int i = 0; i < n; i++) {
    // QUAN TRỌNG: Duyệt NGƯỢC từ V về w[i] để mỗi đồ vật chỉ lấy tối đa 1 lần!
    for (int j = V; j >= w[i]; j--) {
        dp[j] = max(dp[j], dp[j - w[i]] + v[i]);
    }
}
cout << dp[V] << "\\n";`,
      },
    ],
    pitfalls: [
      'Trong Cái túi 0/1 mảng 1D, nếu lỡ duyệt xuôi `j = w[i]..V` thì 1 đồ vật có thể bị chọn nhiều lần thành bài Unbounded Knapsack!',
      'Không phân biệt DP Tổng bằng K có thứ tự (DSA05024: vòng lặp `sum` ngoài, `a[j]` trong) vs không thứ tự / tập con (DSA05008: vòng lặp `a[i]` ngoài, `sum` duyệt ngược trong).',
      'Khai báo mảng DP khổng lồ bên trong hàm `solve()` gây tràn Stack → dùng `vector` hoặc khai báo biến toàn cục.',
    ],
    practiceProblems: [
      { code: 'DSA05001', title: 'Xâu con chung dài nhất' },
      { code: 'DSA05004', title: 'Dãy con tăng dài nhất' },
      { code: 'DSA05007', title: 'Tổng lớn nhất của dãy con không kề nhau' },
      { code: 'DSA05008', title: 'Dãy con có tổng bằng S' },
      { code: 'DSA05013', title: 'Bậc thang' },
      { code: 'DSA05027', title: 'Cái túi' },
    ],
  },

  {
    id: 'sort-search',
    number: 'Bài 06',
    title: 'Sắp xếp, Tìm kiếm nhị phân & Hai con trỏ',
    topic: 'Sắp xếp - Tìm kiếm',
    level: 'Cơ bản → Trung bình',
    readMinutes: 13,
    summary: '4 thuật toán sắp xếp cơ bản in từng bước, std::sort, lower_bound/upper_bound và kỹ thuật Two Pointers.',
    intuition:
      'Tìm số 73 trong quyển sách 100 trang đã đánh số: mở trang 50 → thấy nhỏ hơn → bỏ hẳn nửa bên trái, mở trang 75 → thấy lớn hơn → bỏ nửa bên phải. Mỗi lần chặt đôi miền tìm kiếm giúp `N = 1.000.000` chỉ mất tối đa 20 bước!',
    whenToUse: [
      'Đề bắt in từng bước `Buoc 1: ...` của Sắp xếp Đổi chỗ trực tiếp / Chọn / Chèn / Nổi bọt.',
      'Với N = 10^5 cần tìm cặp phần tử có tổng = K, tổng < K, giao/hợp nhiều dãy, phần tử xuất hiện > N/2 lần.',
      'Khi thấy `sorted` hoặc có thể sắp xếp mảng mà không làm sai đề bài → sắp xếp xong dùng Binary Search (`lower_bound`/`upper_bound`) hoặc Hai con trỏ.',
    ],
    concepts: [
      {
        heading: '1. Các thuật toán sắp xếp hay bị hỏi mô phỏng từng bước',
        bullets: [
          'Đổi chỗ trực tiếp (Interchange Sort): `for i=0..n-2` đổi với mọi `j > i` nếu `a[i] > a[j]`.',
          'Sắp xếp chọn (Selection Sort): Tìm phần tử nhỏ nhất đoạn `[i..n-1]`, swap về vị trí `i` (mỗi bước tối đa 1 swap).',
          'Sắp xếp chèn (Insertion Sort): Chèn `a[i]` vào đúng vị trí trong đoạn `[0..i-1]` đã sắp xếp (nhớ bước 0 in `Buoc 0: a[0]`).',
          'Sắp xếp nổi bọt (Bubble Sort): Đổi chỗ các cặp kề `a[j] > a[j+1]`; dừng ngay nếu cả lượt không có swap nào.',
        ],
      },
      {
        heading: '2. lower_bound & upper_bound trong C++',
        bullets: [
          '`lower_bound(a.begin(), a.end(), x)`: Trả về iterator tới phần tử đầu tiên `>= x`.',
          '`upper_bound(a.begin(), a.end(), x)`: Trả về iterator tới phần tử đầu tiên `> x`.',
          'Số lần xuất hiện của `x` trong mảng đã sort = `upper_bound(...) - lower_bound(...)`.',
          'Số phần tử nhỏ hơn `x` = `lower_bound(...) - a.begin()`.',
        ],
      },
      {
        heading: '3. Kỹ thuật Hai con trỏ (Two Pointers) O(N)',
        bullets: [
          'Tìm cặp có tổng `= K` trên mảng ĐÃ SORT: đặt `l = 0, r = n - 1`. Nếu `a[l]+a[r] < K` tăng `l++`, nếu `> K` giảm `r--`.',
          'Tìm giao 3 dãy đã sắp xếp (`DSA06040`): dùng 3 con trỏ `i, j, k`, tăng con trỏ trỏ vào giá trị nhỏ nhất trong 3 số!',
        ],
      },
    ],
    diagramType: 'sortsearch',
    interactiveType: 'sort-bsearch-sim',
    codeTemplates: [
      {
        title: 'Mẫu 1: Đếm cặp phần tử có tổng bằng K (DSA06009) bằng Binary Search',
        code: `sort(a.begin(), a.end());
long long ans = 0;
for (int i = 0; i < n; i++) {
    int target = k - a[i];
    // Chỉ đếm các phần tử đứng sau i (j > i)
    auto lo = lower_bound(a.begin() + i + 1, a.end(), target);
    auto hi = upper_bound(a.begin() + i + 1, a.end(), target);
    ans += (hi - lo);
}`,
      },
    ],
    pitfalls: [
      'Dùng `lower_bound` trên mảng CHƯA SẮP XẾP sẽ cho kết quả sai hoàn toàn.',
      'Trong `DSA06025` (Insertion Sort), bước đầu tiên là `Buoc 0: a[0]`, không phải `Buoc 1`.',
      'Khi đếm số cặp với `N = 10^5`, số cặp tối đa là `N*(N-1)/2 ≈ 5 × 10^9` → vượt `int`, PHẢI dùng `long long`!',
    ],
    practiceProblems: [
      { code: 'DSA06009', title: 'Cặp số tổng bằng K' },
      { code: 'DSA06014', title: 'Tổng cặp số nguyên tố' },
      { code: 'DSA06024', title: 'Sắp xếp chọn' },
      { code: 'DSA06025', title: 'Sắp xếp chèn' },
      { code: 'DSA06026', title: 'Sắp xếp nổi bọt' },
      { code: 'DSA06040', title: 'Giao của ba dãy số' },
    ],
  },

  {
    id: 'stack',
    number: 'Bài 07',
    title: 'Ngăn xếp (Stack & Monotonic Stack)',
    topic: 'Ngăn xếp',
    level: 'Trung bình',
    readMinutes: 14,
    summary: 'Cơ chế LIFO, xử lý dãy ngoặc, biểu thức Tiền tố/Trung tố/Hậu tố và Ngăn xếp đơn điệu tìm Hình chữ nhật lớn nhất.',
    intuition:
      'Hãy tưởng tượng một chồng đĩa ăn: đĩa đặt vào sau cùng nằm ở trên cùng, và khi lấy ra dùng bạn cũng phải nhấc chiếc đĩa trên cùng ra trước (LIFO — Last In, First Out). Nhờ tính chất "ghi nhớ thứ vừa mở gần nhất", Stack là công cụ số 1 cho ngoặc lồng nhau và biểu thức toán học.',
    whenToUse: [
      'Kiểm tra dãy ngoặc đúng `()[]{}`, tìm dãy ngoặc đúng dài nhất, đếm dấu ngoặc dư thừa.',
      'Biến đổi & tính giá trị biểu thức Trung tố ↔ Hậu tố ↔ Tiền tố.',
      'Tìm phần tử lớn hơn / nhỏ hơn đầu tiên bên phải (`DSA07027`), Nhịp chứng khoán, Hình chữ nhật lớn nhất (`DSA07019`, `DSA07024`, `DSA07030`).',
    ],
    concepts: [
      {
        heading: '1. Kiểm tra ngoặc & Dãy ngoặc đúng dài nhất (DSA07021)',
        bullets: [
          'Gặp ngoặc mở `(`, `[`, `{` → `st.push(...)`.',
          'Gặp ngoặc đóng → kiểm tra `st.empty()` hoặc đỉnh `st.top()` có khớp loại ngoặc mở không rồi `st.pop()`.',
          'Mẹo tìm độ dài ngoặc đúng dài nhất: lưu CHỈ SỐ vào stack! Ban đầu `st.push(-1)`. Gặp `)` thì `pop()`: nếu rỗng thì `push(i)` (làm mốc mới), ngược lại cập nhật `ans = max(ans, i - st.top())`.',
        ],
      },
      {
        heading: '2. Trung tố → Hậu tố & Tính giá trị (DSA07008..07015)',
        bullets: [
          'Tính Hậu tố (`231*+9-`): Duyệt trái → phải. Gặp số thì đẩy vào stack; gặp toán tử thì pop 2 số `b` rồi `a` (chú ý thứ tự `a op b`!) tính rồi push lại.',
          'Tính Tiền tố (`-+8/632`): Y hệt Hậu tố nhưng duyệt TỪ PHẢI SANG TRÁI, pop `a` trước `b` sau!',
        ],
      },
      {
        heading: '3. Monotonic Stack — Hình chữ nhật lớn nhất (DSA07019)',
        bullets: [
          'Với mỗi cột `i` cao `h[i]`, ta muốn mở rộng sang trái và phải tối đa bao xa mà vẫn giữ được chiều cao `h[i]`?',
          'Dùng 1 stack giữ các chỉ số có chiều cao tăng dần: tìm cột đầu tiên bên trái thấp hơn (`L[i]`) và bên phải thấp hơn (`R[i]`). Diện tích qua đỉnh `i` = `h[i] * (R[i] - L[i] - 1)`!',
        ],
      },
    ],
    diagramType: 'stack',
    interactiveType: 'stack-sim',
    codeTemplates: [
      {
        title: 'Mẫu 1: Phần tử bên phải đầu tiên lớn hơn (DSA07027)',
        code: `vector<int> ans(n, -1);
stack<int> st; // Lưu các chỉ số chưa tìm được phần tử lớn hơn bên phải
for (int i = 0; i < n; i++) {
    while (!st.empty() && a[i] > a[st.top()]) {
        ans[st.top()] = a[i];
        st.pop();
    }
    st.push(i);
}`,
      },
      {
        title: 'Mẫu 2: Diện tích Hình chữ nhật lớn nhất (DSA07019)',
        code: `long long maxHistogram(vector<long long>& h) {
    h.push_back(0); // Lính canh cuối để ép pop hết các cột còn lại
    stack<int> st;
    long long best = 0;
    for (int i = 0; i < (int)h.size(); i++) {
        while (!st.empty() && h[i] < h[st.top()]) {
            long long height = h[st.top()];
            st.pop();
            long long width = st.empty() ? i : (i - st.top() - 1);
            best = max(best, height * width);
        }
        st.push(i);
    }
    return best;
}`,
      },
    ],
    pitfalls: [
      'Luôn kiểm tra `!st.empty()` TRƯỚC KHI gọi `st.top()` hoặc `st.pop()`, nếu không sẽ bị lỗi thực thi RTE (Segmentation Fault)!',
      'Khi tính phép trừ/chia từ biểu thức Hậu tố: phần tử pop ra ĐẦU TIÊN là toán hạng BÊN PHẢI `b`, phần tử pop thứ 2 mới là `a` (`a - b`, `a / b`).',
    ],
    practiceProblems: [
      { code: 'DSA07001', title: 'Ngăn xếp 1' },
      { code: 'DSA07009', title: 'Biến đổi Tiền tố - Trung tố' },
      { code: 'DSA07013', title: 'Tính giá trị biểu thức hậu tố' },
      { code: 'DSA07019', title: 'Hình chữ nhật lớn nhất' },
      { code: 'DSA07021', title: 'Dãy ngoặc đúng dài nhất' },
      { code: 'DSA07027', title: 'Phần tử bên phải đầu tiên lớn hơn' },
    ],
  },

  {
    id: 'queue',
    number: 'Bài 08',
    title: 'Hàng đợi (Queue, Deque & BFS ngắn nhất)',
    topic: 'Hàng đợi',
    level: 'Trung bình',
    readMinutes: 13,
    summary: 'Cơ chế FIFO, sinh số theo cấp độ (Số nhị phân, BDN, Lộc phát) và BFS tìm số bước biến đổi ngắn nhất.',
    intuition:
      'Giống hàng người xếp hàng mua vé xem phim: ai đến trước được phục vụ trước (FIFO — First In, First Out). Nhờ thứ tự vào trước ra trước, mọi trạng thái cách xuất phát 1 bước được xử lý hết rồi mới tới 2 bước, 3 bước... Vì vậy lần ĐẦU TIÊN chạm đích bằng Queue CHẮC CHẮN là đường đi ngắn nhất!',
    whenToUse: [
      'Sinh các số chỉ chứa một tập chữ số (0/1, 0/9, 6/8) theo thứ tự tăng dần.',
      'Hỏi "số bước ÍT NHẤT" để biến đổi từ trạng thái S sang T (S→T, Biến đổi số tự nhiên, Biến đổi số nguyên tố, Quay hình vuông, Hexgame).',
      'Tìm đường đi ngắn nhất cho Quân mã, Di chuyển trên ma trận, Mê cung 2D/3D (không gian A×B×C).',
    ],
    concepts: [
      {
        heading: '1. Sinh số theo thứ tự tăng dần bằng Queue',
        bullets: [
          'Muốn sinh số chỉ gồm {0, 9} chia hết cho N (DSA08006): Bắt đầu đẩy `"9"` vào Queue.',
          'Mỗi vòng lấy `s = q.front(); q.pop();`: kiểm tra `stoll(s) % N == 0` thì in ra và dừng!',
          'Ngược lại đẩy lần lượt `s + "0"` rồi `s + "9"` vào cuối Queue → đảm bảo xét số nhỏ trước, lớn sau!',
        ],
      },
      {
        heading: '2. Khuôn mẫu BFS tìm số bước ít nhất (Shortest Path State)',
        bullets: [
          'Dùng `queue<pair<State, int>> q` (lưu trạng thái + số bước) và `set/map/visited[]` đánh dấu trạng thái ĐÃ THĂM.',
          'Đẩy `(start, 0)` vào Queue, đánh dấu `visited[start] = true`.',
          'Mỗi khi chuyển sang `nextState`: chỉ đẩy vào Queue nếu CHƯA từng thăm (tránh lặp vô hạn và TLE!).',
        ],
      },
    ],
    diagramType: 'queue',
    interactiveType: 'queue-bfs-sim',
    codeTemplates: [
      {
        title: 'Mẫu 1: Biến đổi S → T ít bước nhất (DSA08009)',
        code: `int minSteps(int s, int t) {
    if (s >= t) return s - t; // Chỉ còn cách trừ 1 liên tiếp
    queue<pair<int, int>> q;
    vector<bool> vis(20005, false);
    q.push({s, 0});
    vis[s] = true;

    while (!q.empty()) {
        auto [u, step] = q.front(); q.pop();
        if (u == t) return step;
        if (u - 1 > 0 && !vis[u - 1]) {
            vis[u - 1] = true;
            q.push({u - 1, step + 1});
        }
        if (u < t && u * 2 < 20005 && !vis[u * 2]) {
            vis[u * 2] = true;
            q.push({u * 2, step + 1});
        }
    }
    return -1;
}`,
      },
    ],
    pitfalls: [
      'Quên đánh dấu `visited[next] = true` NGAY KHI `q.push(next)` (mà lại đợi lúc `q.pop()` mới đánh dấu) làm cùng 1 trạng thái bị đẩy vào Queue hàng nghìn lần → TLE & MLE!',
      'Trong `DSA08006` (Số 0 và 9) hoặc `DSA08008` (Số BDN 2), kết quả có thể tới hàng chục chữ số vượt `long long` → hãy tính phép chia lấy dư bằng duyệt từng chữ số trên `string`!',
    ],
    practiceProblems: [
      { code: 'DSA08001', title: 'Cấu trúc dữ liệu hàng đợi 1' },
      { code: 'DSA08005', title: 'Số nhị phân từ 1 đến N' },
      { code: 'DSA08006', title: 'Số 0 và số 9' },
      { code: 'DSA08009', title: 'Biến đổi S – T' },
      { code: 'DSA08017', title: 'Số lộc phát 1' },
      { code: 'DSA08025', title: 'Quân mã' },
    ],
  },

  {
    id: 'graph-traversal',
    number: 'Bài 09',
    title: 'Duyệt đồ thị: DFS, BFS, Thành phần liên thông & Chu trình',
    topic: 'Duyệt đồ thị',
    level: 'Trung bình → Khó',
    readMinutes: 16,
    summary: 'Biểu diễn đồ thị bằng danh sách kề, thuật toán DFS/BFS, tìm đường đi, đỉnh trụ, cạnh cầu và phát hiện chu trình.',
    intuition:
      'Đồ thị giống như bản đồ các thành phố (Đỉnh) nối với nhau bằng các tuyến đường (Cạnh). DFS giống như người thám hiểm luôn đi sâu hết một tuyến đường tới tận cùng rồi mới quay lại ngã rẽ; còn BFS giống như vết dầu loang từ tâm ra từng vòng khoảng cách 1, 2, 3 cạnh.',
    whenToUse: [
      'Thấy các từ khóa: Đỉnh `V`, Cạnh `E`, Đồ thị vô hướng / có hướng, Thành phần liên thông, Đường đi từ `u` đến `v`, Hòn đảo / Đếm ao.',
      'Kiểm tra xem có đường đi ngắn nhất ít cạnh nhất giữa 2 đỉnh → dùng BFS.',
      'Tìm Đỉnh trụ, Cạnh cầu, Kiểm tra chu trình, Kiểm tra đồ thị hai phía (Bipartite).',
    ],
    concepts: [
      {
        heading: '1. Chuẩn hóa cách lưu đồ thị: Danh sách kề vector<int> adj[1005]',
        bullets: [
          'Với đồ thị VÔ HƯỚNG có cạnh `(u, v)`: `adj[u].push_back(v); adj[v].push_back(u);`.',
          'Với đồ thị CÓ HƯỚNG có cung `u -> v`: chỉ `adj[u].push_back(v);`.',
          'Chú ý CodePTIT: hay bắt liệt kê đỉnh duyệt theo thứ tự từ điển tăng dần → nhớ `sort(adj[i].begin(), adj[i].end())` sau khi nhập xong!',
        ],
      },
      {
        heading: '2. Truy vết đường đi & Đếm thành phần liên thông',
        bullets: [
          'Đếm thành phần liên thông: Lặp `i = 1..V`, nếu `!visited[i]` thì `cnt++; dfs(i);`.',
          'Truy vết đường đi `s -> t`: khi đi từ `u` sang `v`, lưu `parent[v] = u`. Nếu `visited[t]` đúng thì lần ngược `t -> parent[t] -> ... -> s` rồi đảo ngược!',
        ],
      },
      {
        heading: '3. Phân biệt kiểm tra Chu trình Vô hướng vs Có hướng (Rất hay nhầm!)',
        bullets: [
          'Đồ thị VÔ HƯỚNG: Trong DFS, nếu gặp đỉnh kề `v` đã thăm mà `v != parent[u]` → CÓ CHU TRÌNH!',
          'Đồ thị CÓ HƯỚNG: KHÔNG dùng được cách trên! Phải dùng 3 màu `color[u]`: `0` (chưa thăm), `1` (đang nằm trên đường DFS hiện tại), `2` (đã duyệt xong hoàn toàn). Chỉ khi gặp `v` có `color[v] == 1` mới CÓ CHU TRÌNH!',
        ],
      },
      {
        heading: '4. Đỉnh trụ & Cạnh cầu (DSA09012, DSA09013)',
        bullets: [
          'Đỉnh trụ: Thử xóa đỉnh `u` (đánh dấu `visited[u] = true` trước khi đếm TPLT): nếu số TPLT tăng lên → `u` là đỉnh trụ!',
          'Cạnh cầu: Thử bỏ cạnh `(u, v)`: nếu số TPLT tăng lên → `(u, v)` là cạnh cầu. (Với V ≤ 1000, cách xóa thử hay Tarjan `low/tin` đều AC tốt!).',
        ],
      },
    ],
    diagramType: 'graph',
    interactiveType: 'graph-dfs-bfs-sim',
    codeTemplates: [
      {
        title: 'Mẫu chuẩn: DFS, BFS và Truy vết đường đi trên CodePTIT',
        code: `vector<int> adj[1005];
bool vis[1005];
int parent[1005];

void dfs(int u) {
    vis[u] = true;
    cout << u << " ";
    for (int v : adj[u]) {
        if (!vis[v]) {
            parent[v] = u;
            dfs(v);
        }
    }
}

void bfs(int start) {
    queue<int> q;
    q.push(start);
    vis[start] = true;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        for (int v : adj[u]) {
            if (!vis[v]) {
                vis[v] = true;
                parent[v] = u;
                q.push(v);
            }
        }
    }
}`,
      },
    ],
    pitfalls: [
      'QUÊN xóa `adj[i].clear()` và `memset(vis, false, sizeof(vis))` giữa các bộ test `T` làm cạnh của test 1 dính sang test 2!',
      'Dùng thuật toán kiểm tra chu trình vô hướng áp cho đồ thị có hướng (một đồ thị hình thoi `1->2, 1->3, 2->4, 3->4` KHÔNG có chu trình nhưng đỉnh 4 bị gặp 2 lần!).',
      'Khi đồ thị yêu cầu cạnh cầu `(a, b)` theo thứ tự từ điển, nhớ đưa về `min(a,b) < max(a,b)` và sort danh sách cạnh cầu.',
    ],
    practiceProblems: [
      { code: 'DSA09001', title: 'Chuyển danh sách cạnh sang danh sách kề' },
      { code: 'DSA09004', title: 'DFS trên đồ thị vô hướng' },
      { code: 'DSA09005', title: 'BFS trên đồ thị vô hướng' },
      { code: 'DSA09006', title: 'Đường đi theo DFS với đồ thị vô hướng' },
      { code: 'DSA09012', title: 'Liệt kê đỉnh trụ' },
      { code: 'DSA09015', title: 'Kiểm tra chu trình trên đồ thị có hướng' },
    ],
  },

  {
    id: 'graph-advanced',
    number: 'Bài 10',
    title: 'Đồ thị nâng cao: DSU, Euler, Kruskal & Dijkstra',
    topic: 'Đồ thị nâng cao',
    level: 'Khó',
    readMinutes: 16,
    summary: 'Cấu trúc tập rời rạc DSU, chu trình Euler, cây khung nhỏ nhất (Kruskal) và đường đi ngắn nhất (Dijkstra, Bellman-Ford, Floyd).',
    intuition:
      'Nếu bạn cần nối mạng cáp quang tới 1000 tòa nhà với tổng chi phí dây RẺ NHẤT (Kruskal), hay tìm tuyến đường lái xe từ nhà đến trường tốn ÍT PHÚT NHẤT qua bản đồ có độ dài đường (Dijkstra), đây chính là các thuật toán đồ thị nâng cao giúp bạn giải quyết nhanh gọn!',
    whenToUse: [
      'Gộp nhóm bạn bè, kiểm tra 2 đỉnh có cùng thành phần, hoặc kiểm tra chu trình đồ thị vô hướng siêu nhanh → dùng DSU.',
      'Đồ thị có TRỌNG SỐ trên cạnh:',
      '  • Cần nối tất cả đỉnh với tổng trọng số nhỏ nhất → Cây khung nhỏ nhất (Kruskal).',
      '  • Cần đường đi ngắn nhất từ 1 đỉnh (trọng số ≥ 0) → Dijkstra.',
      '  • Cần phát hiện Chu trình ÂM hoặc đồ thị có cạnh âm → Bellman-Ford.',
      '  • Cần trả lời nhiều truy vấn đường đi ngắn nhất giữa mọi cặp `(u, v)` với `N ≤ 100` → Floyd-Warshall.',
    ],
    concepts: [
      {
        heading: '1. Disjoint Set Union (DSU) — Chỉ 12 dòng code!',
        bullets: [
          '`find(u)`: tìm gốc đại diện của tập chứa `u` (kèm nén đường `parent[u] = find(parent[u])`).',
          '`unite(u, v)`: tìm `pu = find(u)`, `pv = find(v)`. Nếu `pu == pv` tức `u` và `v` đã nối với nhau (thêm cạnh `(u,v)` sẽ tạo CHU TRÌNH!). Ngược lại gán `parent[pv] = pu`.',
        ],
      },
      {
        heading: '2. Cây khung nhỏ nhất Kruskal (DSA10015)',
        bullets: [
          'Bước 1: Sắp xếp tất cả cạnh tăng dần theo trọng số `w`.',
          'Bước 2: Duyệt từng cạnh `(u, v, w)`: nếu `unite(u, v)` thành công (chưa nối nhau) thì cộng `w` vào kết quả!',
        ],
      },
      {
        heading: '3. Đường đi ngắn nhất Dijkstra (DSA10008)',
        bullets: [
          'Khởi tạo `dist[1..V] = +∞`, `dist[s] = 0`. Đẩy `{0, s}` vào Min-Heap.',
          'Mỗi bước rút `{d, u}` nhỏ nhất: nếu `d > dist[u]` thì bỏ qua (`continue` — cực kỳ quan trọng để đạt `O((V+E) log V)`!).',
          'Thư giãn mọi cạnh `(u -> v, w)`: nếu `dist[u] + w < dist[v]` thì cập nhật và đẩy `{dist[v], v}` vào Heap.',
        ],
      },
    ],
    diagramType: 'graphadv',
    interactiveType: null,
    codeTemplates: [
      {
        title: 'Mẫu 1: DSU & Thuật toán Kruskal (DSA10015)',
        code: `struct Edge { int u, v, w; };
int parent[1005];

int findRoot(int u) {
    return parent[u] == u ? u : (parent[u] = findRoot(parent[u]));
}

bool unite(int u, int v) {
    u = findRoot(u); v = findRoot(v);
    if (u == v) return false;
    parent[v] = u;
    return true;
}

// Trong solve():
iota(parent, parent + n + 1, 0);
sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b) { return a.w < b.w; });
long long mst = 0;
for (const auto& e : edges) {
    if (unite(e.u, e.v)) mst += e.w;
}`,
      },
      {
        title: 'Mẫu 2: Dijkstra với Priority Queue (DSA10008)',
        code: `vector<long long> dist(n + 1, 1e18);
priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
dist[start] = 0;
pq.push({0, start});

while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue; // Bỏ qua bản ghi cũ trong heap
    for (auto [v, w] : adj[u]) {
        if (dist[u] + w < dist[v]) {
            dist[v] = dist[u] + w;
            pq.push({dist[v], v});
        }
    }
}`,
      },
    ],
    pitfalls: [
      'Dùng Dijkstra trên đồ thị có cạnh âm sẽ cho kết quả SAI → phải dùng Bellman-Ford hoặc Floyd-Warshall.',
      'Trong Floyd-Warshall (`for k` ở ngoài cùng, rồi `for i`, rồi `for j`): ĐỪNG BAO GIỜ đặt vòng lặp `k` vào trong cùng!',
      'Chu trình Euler trên đồ thị vô hướng: cần kiểm tra thêm đồ thị (các đỉnh có cạnh) phải liên thông, không chỉ đếm bậc chẵn.',
    ],
    practiceProblems: [
      { code: 'DSA10003', title: 'Kiểm tra chu trình sử dụng Disjoint Set' },
      { code: 'DSA10004', title: 'Đường đi và chu trình Euler với đồ thị vô hướng' },
      { code: 'DSA10008', title: 'Dijkstra' },
      { code: 'DSA10009', title: 'Floyd' },
      { code: 'DSA10015', title: 'Kruskal' },
      { code: 'DSA10017', title: 'Chu trình âm' },
    ],
  },

  {
    id: 'binary-tree',
    number: 'Bài 11',
    title: 'Cây nhị phân & Cây nhị phân tìm kiếm (Tree & BST)',
    topic: 'Cây nhị phân',
    level: 'Trung bình → Khó',
    readMinutes: 16,
    summary: '4 phép duyệt cây (Preorder, Inorder, Postorder, Level-order), cây biểu thức, dựng cây từ cạnh, và BST / BST cân bằng.',
    intuition:
      'Cây giống như sơ đồ gia phả lật ngược: ông tổ (Root) ở trên cùng, bên dưới chia tối đa 2 nhánh con Trái (`left`) và Phải (`right`). Những người không có con nào gọi là Node Lá (Leaf). Đặc biệt, Cây nhị phân tìm kiếm (BST) tuân thủ luật vàng: mọi node bên trái luôn NHỎ HƠN gốc, mọi node bên phải luôn LỚN HƠN gốc!',
    whenToUse: [
      'Đề cho N cặp `(u, v, \'L\'/\'R\')` → dựng cây bằng `map<int, Node*>` để tra node cha trong `O(log N)` thay vì duyệt lại từ gốc.',
      'Đề cho mảng duyệt Trước (Preorder) và Giữa (Inorder) rồi bắt in duyệt Sau (Postorder) (`DSA11003`).',
      'Thấy "Cây nhị phân tìm kiếm (BST)" hoặc "BST cân bằng": nhớ ngay quy tắc duyệt Inorder (LNR) trên BST luôn cho dãy TĂNG DẦN, và dựng BST cân bằng từ mảng đã sort chỉ cần chọn `mid = (l + r) / 2` làm gốc!',
    ],
    concepts: [
      {
        heading: '1. Bốn phép duyệt cây bắt buộc nhớ thuộc lòng',
        bullets: [
          'Tiền thứ tự (Preorder — NLR): Thăm Gốc → Trái → Phải. (Phần tử đầu tiên luôn là gốc!).',
          'Trung thứ tự (Inorder — LNR): Trái → Thăm Gốc → Phải. (Gốc nằm ở giữa để chia mảng thành cây con trái và cây con phải!).',
          'Hậu thứ tự (Postorder — LRN): Trái → Phải → Thăm Gốc. (Phần tử cuối cùng luôn là gốc!).',
          'Theo mức (Level-order): Dùng Queue duyệt từ trên xuống dưới, trái sang phải.',
        ],
      },
      {
        heading: '2. Dựng BST cân bằng từ dãy số bất kỳ (DSA11024, DSA11025)',
        bullets: [
          'Bước 1: Sắp xếp mảng tăng dần (`sort`).',
          'Bước 2: Chọn phần tử giữa `mid = (l + r) / 2` làm gốc hiện tại, rồi đệ quy dựng nửa trái `[l, mid-1]` và nửa phải `[mid+1, r]`.',
          'Lưu ý nho nhỏ của CodePTIT: Với mảng có số phần tử chẵn, `mid = (l + r) / 2` chọn phần tử giữa bên trái!',
        ],
      },
    ],
    diagramType: 'tree',
    interactiveType: 'tree-traversal-sim',
    codeTemplates: [
      {
        title: 'Mẫu 1: Dựng cây từ danh sách cạnh (u, v, L/R) siêu nhanh bằng map',
        code: `struct Node {
    int val;
    Node *left = nullptr, *right = nullptr;
    Node(int v) : val(v) {}
};

// Trong solve():
int n; cin >> n;
map<int, Node*> mp;
Node* root = nullptr;

for (int i = 0; i < n; i++) {
    int u, v; char dir;
    cin >> u >> v >> dir;
    if (!mp.count(u)) {
        mp[u] = new Node(u);
        if (!root) root = mp[u]; // Node cha đầu tiên là gốc cây
    }
    Node* child = new Node(v);
    mp[v] = child;
    if (dir == 'L') mp[u]->left = child;
    else mp[u]->right = child;
}`,
      },
      {
        title: 'Mẫu 2: Xây dựng BST cân bằng & Duyệt Preorder (DSA11025)',
        code: `void buildBalancedBST(const vector<int>& a, int l, int r) {
    if (l > r) return;
    int mid = (l + r) / 2;
    cout << a[mid] << " "; // Duyệt trước (NLR)
    buildBalancedBST(a, l, mid - 1);
    buildBalancedBST(a, mid + 1, r);
}`,
      },
    ],
    pitfalls: [
      'Khi dựng cây bằng `insert(root, u, v, dir)` đệ quy tìm `u` từ đầu cho N=1000 cạnh, nếu cây bị lệch thành đường thẳng sẽ tốn `O(N^2)` dễ TLE → hãy dùng `map<int, Node*> mp` để chèn trong `O(log N)`!',
      'Đề bài Cây biểu thức (DSA11001, DSA11002): trong biểu thức hậu tố, phần tử pop đầu là con PHẢI (`right`), pop thứ 2 là con TRÁI (`left`).',
      'Khi tính Khoảng cách 2 node trên cây tổng quát (`DSA11030`), cây cho bằng danh sách cạnh N-1 cạnh vô hướng: không nhất thiết phải dựng `Node*`, cứ coi như đồ thị cây và chạy BFS/DFS tìm đường đi giữa 2 đỉnh!',
    ],
    practiceProblems: [
      { code: 'DSA11001', title: 'Cây biểu thức 1' },
      { code: 'DSA11003', title: 'Duyệt cây 1' },
      { code: 'DSA11004', title: 'Duyệt cây theo mức' },
      { code: 'DSA11006', title: 'Duyệt cây kiểu xoắn ốc' },
      { code: 'DSA11017', title: 'Duyệt cây nhị phân tìm kiếm 1' },
      { code: 'DSA11025', title: 'Cây nhị phân tìm kiếm cân bằng 2' },
    ],
  },
];
