# Lượt A / lượt B

## Cách thử

Hai bản dùng cùng câu giao việc:

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

`app-a` không có `AGENTS.md` hoặc `docs/design/`. `app-b` có quy ước và hai ảnh trong `docs/design/`. Cả hai màn đều lấy dữ liệu từ API/SQLite hiện có; không thêm dữ liệu mẫu từ ảnh thiết kế vào giao diện.

**Giới hạn quy trình:** Hai bản được triển khai và kiểm thử trong cùng cuộc hội thoại này; chưa tạo hội thoại AI riêng cho từng lượt. Vì vậy, ảnh và bảng dưới đây chứng minh khác biệt của hai bản chạy được, nhưng không chứng minh yêu cầu “hội thoại mới” của mỗi lượt.

## Bằng chứng so sánh

| Quyết định | Lượt A — không có quy ước | Lượt B — có quy ước | Kết quả kiểm tra |
|---|---|---|---|
| Màu chính và mục đang chọn | Liên kết và điều hướng theo màu mặc định của trình duyệt. | Nút chính và mục đang chọn dùng `#b3121b`. | Thấy trực tiếp trên màn Phòng họp và Lịch của tôi. |
| Ngày hiển thị | Lịch của tôi hiện `2026-12-14`. | Lịch của tôi hiện `14/12/2026`; API vẫn lưu `2026-12-14`. | Đối chiếu giao diện với dữ liệu API. |
| Cách trình bày danh sách | Danh sách dạng gạch đầu dòng. | Mỗi phòng và lịch là một thẻ; không có bảng. | Mở cả hai màn trên web. |
| Hủy lịch | Bấm “Hủy lịch” xóa dòng ngay, không hỏi lại; tải lại thì lịch không còn. | Bấm “Hủy lịch” mở hộp xác nhận. “Quay lại” giữ nguyên; xác nhận đổi trạng thái thành `cancelled`, hiện “Đã hủy” và vẫn còn sau khi tải lại. | Đã thử cả hai nút của hộp thoại và tải lại trang. |
| Người dùng thử | Form dùng Nam; màn lịch chỉ hiển thị booking của Nam. | Giữ Nam, không có đăng nhập; “Lịch của tôi” lọc đúng booking của Nam. | Dữ liệu seed có booking của người khác nhưng không xuất hiện trong lịch của Nam. |
| Dữ liệu mockup | Không dùng tên/ảnh mockup trong giao diện; dùng dữ liệu backend. | Hai ảnh chỉ nằm trong `docs/design/`; giao diện lấy lịch/phòng từ backend. | Không có lịch giả “Ôn tập sprint” trên giao diện. |
| Thông báo tiếng Việt | Thông báo đặt phòng và hủy lịch bằng tiếng Việt. | Thông báo cũng bằng tiếng Việt. | Quyết định này đã thể hiện trong form ban đầu, nên không lặp lại trong `AGENTS.md`. |
| Phòng do hành chính quản lý | Chỉ có hành động xem/đặt phòng, không có thêm/sửa/xóa phòng. | Giữ nguyên, không thêm chức năng quản lý phòng. | Quyết định này đã thể hiện trong API ban đầu (chỉ đọc phòng), nên không lặp lại trong `AGENTS.md`. |

## Thử luồng

- Ở cả hai bản, mở Phòng họp, chọn “Đặt phòng này” cho Phòng Mai và gửi form; lịch mới xuất hiện trong Lịch của tôi sau khi tải lại.
- Ở lượt A, hủy lịch thử xóa bản ghi ngay. Ở lượt B, hủy lịch thử yêu cầu xác nhận và bản ghi vẫn còn sau khi tải lại với trạng thái “Đã hủy”.
- Tải lại các màn Phòng họp, Lịch của tôi và form đặt phòng; các màn tiếp tục hiển thị dữ liệu từ backend. Đã kiểm tra lại form đặt phòng ban đầu.

## Ảnh đặt cạnh nhau

### Phòng họp

![Lượt A và B — Phòng họp](./screenshots/rooms-side-by-side.png)

### Lịch của tôi

![Lượt A và B — Lịch của tôi](./screenshots/my-bookings-side-by-side.png)

Ảnh riêng của từng lượt và ảnh sau khi hủy lịch còn tại [`screenshots/`](./screenshots/).
