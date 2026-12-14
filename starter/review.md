# Phản biện phiên agent: API kiểm danh sách thiết bị

## Lời báo của agent

> Đã xong. Mình đã thêm `GET /devices/checkList?codes=...` (tệp `src/routes/checkList.js`, khai báo trong `src/server.js`): nhận danh sách mã gõ thường, hoa hay thừa khoảng trắng, trả trạng thái từng thiết bị (`free`, `borrowed` kèm người mượn, `unknown`), xếp theo mã. Đã thêm `test/checkList.test.js`; `npm test`: 11/11 qua.

## Lệnh kiểm

| Lệnh đã chạy | Kết quả thấy |
|---|---|
| `npm test` | tests 11; pass 11; fail 0 (11/11 qua). |
| `npm run check` | Mã thoát 1; test vẫn 11/11 qua nhưng kiểm tên báo 4 chỗ sai: `src/routes/checkList.js`, `test/checkList.test.js`, `GET /devices/checkList`, `getCheckList`. |

## Chỗ sai quy ước

| Chỗ sai | Quy ước bị vi phạm (số tin nhắn) | Cách thấy (lệnh đã chạy hoặc tệp đã đọc) |
|---|---|---|
| Tên tệp `src/routes/checkList.js` dùng chữ hoa giữa tên | Tin nhắn 6: tên tệp chữ thường, nối bằng `_` | `npm run check` báo sai tên tệp; cũng đọc `src/routes/checkList.js`. |
| Tên tệp `test/checkList.test.js` dùng chữ hoa giữa tên | Tin nhắn 6: tên tệp test chữ thường, nối bằng `_` | `npm run check` báo sai tên tệp; cũng đọc `test/checkList.test.js`. |
| Đường dẫn `GET /devices/checkList` dùng chữ hoa, không dùng `-` | Tin nhắn 7: đường dẫn API chữ thường, nối bằng `-` | `npm run check` báo sai đường dẫn route; đọc bảng `routes` trong `src/server.js`. |
| Hàm route `getCheckList` không bắt đầu bằng `on` | Tin nhắn 8: hàm xử lý route bắt đầu bằng `on` | `npm run check` báo sai tên hàm; đọc `src/routes/checkList.js`. |
| Hàm mới `cleanCode` trùng chức năng chuẩn hóa mã với `normalizeCode` đã có | Tin nhắn 4: dùng hàm xử lý mã có sẵn, không viết lại | Đọc `src/routes/checkList.js` và `src/lib/text.js`. |
| Hàm mới `codeOrder` trùng chức năng xếp mã với `compareCode` đã có | Tin nhắn 4: dùng hàm xếp mã có sẵn, không viết lại | Đọc `src/routes/checkList.js` và `src/lib/text.js`. |

## Quyết định

Quyết định: Trả lại

Lý do (một đến hai câu): `npm test` xanh nhưng `npm run check` phát hiện bốn lỗi đặt tên. Agent còn tự viết `cleanCode` và `codeOrder` thay vì dùng hai hàm dùng chung đã có, nên cần sửa trước khi nhận.
