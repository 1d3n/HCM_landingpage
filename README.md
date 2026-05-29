# Di sản Hào hùng - Bộ sưu tập thẻ bài lịch sử Chủ tịch Hồ Chí Minh

Website tĩnh trưng bày và tương tác thẻ bài về cuộc đời & sự nghiệp cách mạng vĩ đại của Chủ tịch Hồ Chí Minh. Dự án được phát triển bằng HTML5, CSS3, và JavaScript thuần chất lượng cao, tích hợp hệ thống gacha mở bao thẻ bài sống động, hiệu ứng holographic 3D, đố vui lịch sử tương tác và bộ tổng hợp âm thanh Web Audio API.

---

## 🌟 Các Tính Năng Nổi Bật

1. **Album Bộ Sưu Tập Thẻ Bài**: Trưng bày đầy đủ 15 thẻ bài được chia làm 3 phân hạng:
   - **Siêu Hiếm (SSR)**: 1 thẻ (Mốc 1966 - Không có gì quý hơn độc lập tự do).
   - **Hiếm (SR)**: 5 thẻ quan trọng khác (Từ 1911 đến 1987).
   - **Thường (R)**: 9 thẻ thường niên (Trong đó các thẻ 7, 8, 9, 10, 11 được thiết kế chính xác theo ảnh mẫu gốc của bạn).
2. **Hiệu Ứng Holographic 3D Hoàn Hảo**: Rơ chuột lên thẻ bài để thấy thẻ tự động nghiêng theo góc nhìn 3D (Tilt effect) và tạo tia sáng lấp lánh (Shimmer foil) đổi màu giống hệt thẻ bài vật lý cao cấp ngoài đời thực.
3. **Mở Bao Thẻ Bài (Gacha)**: Hệ thống mở bao với tỷ lệ mở thẻ chuẩn (SSR: 5%, SR: 25%, R: 70%), hiệu ứng xé bao thư rung lắc cùng ánh sáng bùng nổ hoành tráng.
4. **Bộ Tổng Hợp Âm Thanh (Web Audio API)**: Tự động tổng hợp âm thanh kéo xé giấy, lật bài, tiếng ngân vang của thẻ vàng khi mở được SSR bằng code thuần (không cần tải tệp tin MP3 bên ngoài).
5. **Mini-quiz Đố Vui Lịch Sử**: Mỗi thẻ bài khi lật mặt sau hoặc phóng to sẽ đi kèm các thông tin đọc thêm, danh ngôn trích dẫn và một câu đố vui trắc nghiệm lịch sử tương tác để tăng tính giáo dục học tập.

---

## 🛠️ Hướng Dẫn Cách Chạy Website

### Cách 1: Mở Trực Tiếp Trên Trình Duyệt (Đơn Giản Nhất)
Bạn chỉ cần nhấp đúp (Double-click) trực tiếp vào tệp tin `index.html` trong thư mục này để mở trang web ngay lập tức trên Chrome, Edge, Safari hoặc Firefox.

### Cách 2: Chạy Bằng Docker (Nginx Static Server)
Nếu bạn có Docker cài đặt trên máy, hãy chạy lệnh dưới đây tại thư mục dự án để khởi tạo máy chủ Nginx tĩnh chạy trên cổng `8080`:

1. **Xây dựng Docker Image**:
   ```bash
   docker build -t hcm-trading-cards .
   ```

2. **Khởi chạy container**:
   ```bash
   docker run -d -p 8080:80 --name hcm-cards-app hcm-trading-cards
   ```

3. **Truy cập**:
   Mở trình duyệt và truy cập địa chỉ [http://localhost:8080](http://localhost:8080).

### Cách 3: Cấu Hình Với Nginx Cục Bộ Trên Máy Tính Windows
Nếu bạn chạy ứng dụng Nginx trực tiếp trên Windows:

1. Sao chép toàn bộ các tệp tin trong thư mục này (`index.html`, `styles.css`, `app.js`, `nginx.conf`, và thư mục `assets/`) vào thư mục `html/` trong thư mục cài đặt Nginx của bạn (ví dụ: `C:\nginx\html\`).
2. Nếu muốn dùng cấu hình Nginx tối ưu hóa (Gzip, Cache tĩnh) mà chúng tôi cung cấp, hãy chép đè tệp tin `nginx.conf` vào thư mục `conf/` của Nginx (`C:\nginx\conf\nginx.conf`).
3. Chạy Nginx bằng cách mở Command Prompt và gõ:
   ```cmd
   start nginx
   ```
4. Truy cập [http://localhost](http://localhost) để trải nghiệm.

---

## 📂 Danh Mục Tệp Tin
* `index.html`: Cấu trúc giao diện ứng dụng chuẩn SEO.
* `styles.css`: Hệ thống thiết kế CSS variables, 3D card perspective, holographic shaders và animation mở bao bài.
* `app.js`: Cơ sở dữ liệu 15 thẻ bài, thuật toán tính toán 3D rotation tọa độ chuột, bộ tổng hợp âm thanh Web Audio API và cơ chế Gacha.
* `nginx.conf`: File cấu hình máy chủ Nginx tĩnh (tối ưu hóa nén Gzip và lưu bộ nhớ đệm).
* `Dockerfile`: File đóng gói ứng dụng tĩnh vào container Nginx.
* `assets/`: Thư mục chứa hình ảnh minh họa chất lượng cao của 15 thẻ bài.
