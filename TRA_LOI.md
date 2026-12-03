# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18B07
- Mã lớp: CDCNTT18B
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

- Dữ liệu đầu vào là chuỗi ký tự (TextInput) do người dùng nhập vào.
- Giao diện hiển thị:
- Hiển thị ô nhập dữ liệu, Nút Lưu, Nút Xóa và một vùng để hiển thi dữ liệu đã lưu, Ban đầu, vùng hiển thị dữ liệu có nội dung “Chưa lưu nội dung”, Khi người dùng nhập nội dung và nhấn Lưu, vùng hiển thị sẽ hiển thị dữ liệu đã lưu sau khi loại bỏ khoảng trắng ở đầu và cuối chuỗi, Nếu người dùng không nhập nội dung hoặc chỉ nhập khoảng trắng rồi nhấn Lưu thì giữ nguyên dữ liệu đã lưu trước đó, Khi nhấn Xóa, nội dung trong ô nhập sẽ được xóa và vùng hiển thị trở về “Chưa lưu nội dung”.

### 1.2. Các state và vai trò

inputValue: Quản lý nội dung người dùng đang nhập.
savedContent: Quản lý nội dung đã được lưu và hiển thị kết quả.

### 1.3. Luồng nhập / Lưu / Xóa

- Khi nhập: Sử dụng onChangeText để cập nhật nội dung vào state inputValue.
- Khi nhấn Lưu: Sử dụng trim() để loại bỏ khoảng trắng ở đầu và cuối chuỗi. Nếu nội dung hợp lệ thì cập nhật state savedContent.
- Khi nhấn Xóa: Đặt cả hai state về chuỗi rỗng, xóa nội dung trong ô nhập và hiển thị “Chưa lưu nội dung”.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống: Người dùng chỉ nhập nội dung là các khoảng trắng rồi nhấn Lưu.
- Cách xử lý: Sử dụng trim() để loại bỏ khoảng trắng. Nếu chuỗi sau khi xử lý là chuỗi rỗng thì dừng hàm xử lý, không cập nhật state savedContent.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@dai2121/ghinhonhanh

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Khi sử dụng onPress={increase()}, dấu ngoặc () làm cho hàm increase được gọi ngay khi component render, thay vì chờ người dùng nhấn nút, tạo thành vòng lặp liên tục gây ra lỗi too many re-render.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />
loại bỏ dấu ngoặc của hàm increase tham chiếu vào thuộc onPress. sau khi sửa dòng này hàm chỉ được thực hiện khi người dùng nhấn nút tăng và cập nhật giá cho count.

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

nhập dữ liệu "CDCNTT18B"

**Hành động:**

nhấn Nút Lưu

**Kết quả mong đợi:**

dữ liệu "CDCNTT18B" được lưu vào vùng dữ liệu.

**Kết quả quan sát:**

Vùng dữ liệu hiển thị dữ liệu "CDCNTT18B" đã được lưu trước đó.

**Kết luận:** Chưa kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

nhập dữ liệu rỗng, dữ liệu được lưu trước là "CDCNTT18B"

**Hành động:**

nhấn Nút Lưu khi ô nhập liệu rỗng

**Kết quả mong đợi:**

dữ liệu không bị ghi đè, giữ nguyên kết quả "CDCNTT18B

**Kết quả quan sát:**

vùng dữ liệu vẫn hiển thị "CDCNTT18B"

**Kết luận:** Chưa kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

nhập vào ô nhập liệu chuỗi dấu cách , dữ liệu được lưu là "CDCNTT18B"

**Hành động:**

nhấn Nút Lưu

**Kết quả mong đợi:**

các chuỗi khoảng cách không được lưu, giữ nguyên kết quả ban đầu.

**Kết quả quan sát:**

vùng hiển thị "CDCNTT18B" không bị ghi đè.

**Kết luận:** Chưa kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

ô nhập liệu,vùng hiển thị đang có "CDCNTT18B"

**Hành động:**

nhấn Nút Xóa

**Kết quả mong đợi:**

ô nhập rỗng và dữ liệu bị xóa

**Kết quả quan sát:**

vùng dữ liệu hiển thị " Chưa có nội dung"

**Kết luận:** Chưa kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/daibao1234/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
