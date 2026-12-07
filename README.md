# CodePTIT · DSA Offline (Hệ thống tự ôn luyện & Chấm bài)

Ứng dụng web mô phỏng đầy đủ hệ thống **CodePTIT** cho học phần **Cấu trúc dữ liệu và Giải thuật (DSA)** — chạy hoàn toàn ngoại tuyến trên máy tính cá nhân, không cần đăng ký lớp học phần.

## Tính năng chính

- **Đầy đủ 362 / 362 bài tập DSA CodePTIT** thuộc đầy đủ 12 chủ đề:
  - Mở đầu (`CHELLO`), Sinh kế tiếp, Quay lui - Nhánh cận, Giải thuật tham lam, Chia và trị, Quy hoạch động, Sắp xếp - Tìm kiếm, Ngăn xếp, Hàng đợi, Duyệt đồ thị, Đồ thị nâng cao, Cây nhị phân.
- **Đầy đủ toàn bộ 22 hình ảnh minh họa gốc** từ đề bài CodePTIT (lưu offline tại `public/images/problems/`, nhấn vào hình để phóng to toàn màn hình).
- **Hệ thống chấm bài thật (Local Online Judge)** giống CodePTIT:
  - Hỗ trợ **C++ (G++ 17 / G++ 20 -O2)**, **C (GCC 11 -O2)**, **Python 3**, **Java**.
  - Cấp 256MB stack cho C/C++ trên Windows giống máy chủ Linux CodePTIT.
  - Chấm đầy đủ kết quả: `AC`, `WA`, `TLE`, `MLE`, `RTE`, `CE` kèm log lỗi biên dịch và chi tiết từng bộ test (test ví dụ + nhiều bộ test ẩn đã kiểm chứng chéo).
  - Hỗ trợ cả trình soạn thảo **CodeMirror 6** trực tiếp (tô màu cú pháp, tự lưu nháp) lẫn nút **Chọn tệp** (`.cpp`, `.c`, `.py`, `.java`) như trên trang CodePTIT.
- **Công cụ tự ôn luyện tiện lợi:**
  - Giao diện **Chia đôi IDE** hoặc **Cổ điển CodePTIT** + **Chế độ tối (Dark Mode)**.
  - Bảng trạng thái màu xanh (AC) / đỏ (WA) giống hệt CodePTIT, tìm kiếm tiếng Việt không dấu, lọc theo chủ đề / độ khó / trạng thái / có hình ảnh, chọn bài ngẫu nhiên.
  - Chạy thử nhanh Input mẫu hoặc Input tùy chỉnh (`Ctrl + Enter`), nộp bài (`Ctrl + Shift + Enter`).
  - Lịch sử nộp bài chi tiết, bảng thống kê tiến độ theo chủ đề, đánh dấu sao ôn lại, ghi chú cá nhân từng bài, và mở xem **Code mẫu C++ AC đã kiểm chứng** khi cần tham khảo.
  - Tự động lưu tiến độ tại `data/user_data.json` + hỗ trợ Sao lưu / Khôi phục file JSON.

## Cách chạy nhanh (1 chạm)

1. Nháy đúp tệp **`START_CODEPTIT_DSA.bat`** trong thư mục này.
2. Trình duyệt sẽ tự động mở tại địa chỉ: **`http://localhost:3000`**.

Hoặc chạy bằng dòng lệnh PowerShell / CMD:
```powershell
npm start
```
