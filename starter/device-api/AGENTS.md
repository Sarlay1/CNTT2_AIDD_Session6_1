## Lệnh
- Chạy test: `npm test`
- Chạy test và kiểm tên: `npm run check`
- Mở API trên cổng 3000: `npm start`
- Kiểm tra các thay đổi trước khi giao Nam: `git diff`

## Cấu trúc thư mục
- `src/lib/text.js` có các hàm dùng chung `normalizeCode`, `compareCode`, `sameName`.
- `src/lib/reply.js` có `reply`, `replyError` và `readBody` để tạo phản hồi API.
- `src/routes/devices.js` chứa route thiết bị; bảng `routes` nằm trong `src/server.js`.
- `src/store/device_store.js` đọc và ghi `data/devices.json`.
- `test/start_server.js` chép dữ liệu vào tệp tạm cho các bài test.
- `scripts/check_names.js` kiểm tên tệp, đường dẫn route và tên hàm xử lý route.

## Quy ước code
- Tên tệp JavaScript viết chữ thường; các từ nối bằng `_`, ví dụ `device_store.js`.
- Tên tệp test cũng theo quy tắc đó, với hậu tố `.test.js`.
- Đường dẫn route viết chữ thường, nối các từ bằng `-`, ví dụ `/devices/:code/borrow`.
- Hàm xử lý route bắt đầu bằng `on`, ví dụ `onListDevices`.
- Chuẩn hóa mã và xếp mã dùng `normalizeCode` và `compareCode` trong `src/lib/text.js`; không viết hàm thay thế.
- Tạo phản hồi qua `reply` hoặc `replyError` trong `src/lib/reply.js`; phản hồi thành công có `{ "ok": true, "data": ... }`, lỗi có `{ "ok": false, "code", "message" }`.
- Chạy API bằng `npm start`; danh sách thiết bị xem tại `http://localhost:3000/devices`.

## Không được làm
- Không sửa tay hoặc ghi vào `data/devices.json` khi thử (đây là sổ mượn thật; test dùng bản sao tạm).
- Không gửi `POST` tới API đang chạy (route mượn và trả có thể ghi vào sổ thật).
- Không sửa `scripts/check_names.js` để bỏ qua lỗi tên (đây là luật chung của nhóm).
- Không cài thêm gói npm (repo dùng Node thuần, không cần gói ngoài).
- Không tự commit (Nam đọc `git diff` rồi mới commit).
