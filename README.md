<div align="center">

<img src="assets/favicon.svg" alt="Hosheno Logo" width="76" height="76" />

# HOSHENO

**Cuốn cẩm nang lập trình tương tác toàn màn hình dành cho người mới bắt đầu**

Khám phá bức tranh tổng thể về **63 công nghệ & công cụ cốt lõi** thuộc **10 chương** dưới dạng một cuốn sách lật trang 3D mượt mà — trọn bộ **63 bài cheat-sheet đọc sâu offline**, trang mở đầu, bảng so sánh nhanh, theo dõi tiến độ học, 8 màu giấy đọc sách (PWA & Android APK).

[![Phiên bản mới nhất](https://img.shields.io/badge/Release-v1.1.0-2c6f52?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers/releases/tag/v1.1.0)
[![Trải nghiệm ngay](https://img.shields.io/badge/Tr%E1%BA%A3i_nghi%E1%BB%87m_ngay-GitHub_Pages-b4362a?style=for-the-badge&logo=githubpages&logoColor=white)](https://vietanhnguyenkhac29-tech.github.io/Hosheno-a-book-programmers/)
[![Mã nguồn mở](https://img.shields.io/badge/Open_Source-Community-1f3142?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers)

**[Mở sách ngay tại đây → vietanhnguyenkhac29-tech.github.io/Hosheno-a-book-programmers](https://vietanhnguyenkhac29-tech.github.io/Hosheno-a-book-programmers/)**

</div>

---

## Điểm mới ở phiên bản v1.1.0

- **Trọn bộ 10/10 chương & 63/63 bài cheat-sheet đọc sâu offline (`data/handbook.js`):** Mỗi công nghệ không còn chỉ là mô tả ngắn kèm link ngoài — nay có **Reading Sheet** giữ nguyên màu giấy của sách gồm *Tóm tắt 1 dòng*, *Ý cốt lõi*, *Khi nào dùng*, *Ví dụ code/lệnh có nút Copy*, *Tránh nhầm lẫn* và *Liên kết chéo nội bộ* (`Nên biết trước` / `Liên quan`), còn tài liệu chính thức trở thành mục **Đọc thêm**.
- **Trang mở đầu & bảng tra cứu so sánh nhanh:** Mỗi chương có trang mở đầu (tổng quan, mục tiêu, thanh tiến độ học) và trang tổng kết so sánh trực quan — tròn **40 trang logic / 22 tờ vật lý (0 trang đệm rỗng)**.
- **Theo dõi tiến độ học (`Chưa học / Đang học / Đã hiểu`):** Lưu cục bộ theo `id` ổn định, đồng bộ trực tiếp trên thẻ, Reading Sheet, thanh tiến độ đầu chương, Mục lục và trang Kết thúc. Tự động migrate danh sách yêu thích cũ (`name` → `id`) và lưu tiến trình đọc tiếp theo anchor (`hosheno_last_anchor`).
- **Tìm kiếm sâu & tinh chỉnh 3D/phím tắt:** Ô tìm kiếm tra cả nội dung cheat-sheet; xếp `z-index` động khi lật xếp tầng, giữ đúng mặt trái/phải khi đổi `2 trang ↔ 1 trang`, sửa `pointer-events` mặt trái đã lật và chặn phím `/` hay cử chỉ vuốt trên khối code/bảng.
- **100% offline-ready (`hosheno-v1.1.0`):** Bổ sung 4 biểu tượng SVG nội tuyến (`check`, `copy`, `book-text`, `clock`) và precache đầy đủ `data/handbook.js` trong Service Worker lẫn allowlist `server.js`.

## Điểm nổi bật từ nền tảng v1.0.2

- **Không gian đọc toàn màn hình (`100dvh`) & một nút Settings duy nhất:** Gom Mục lục, Tìm kiếm & lọc, Yêu thích (ẩn badge `0`), Giao diện, Giới thiệu và Đóng góp vào một ngăn kéo kính mờ (Web) / bottom sheet (Mobile/Android App).
- **8 bảng màu giấy đọc chuyên biệt:** `Sáng`, `Giấy ấm`, `Sepia`, `Trà xanh`, `Oải hương`, `Xanh đêm (Nord)`, `Tối ấm (Espresso)` và `OLED Đen` — tùy chỉnh thêm cỡ chữ, bố cục, tốc độ lật và âm thanh lật giấy nhẹ.

## Vì sao nên dùng Hosheno?

Người mới học lập trình rất dễ bị choáng ngợp giữa hàng trăm ngôn ngữ, framework và công cụ khác nhau. **Hosheno** gom gọn những kiến thức nền tảng và phổ biến nhất thành một cuốn sách dễ mở, dễ đọc ngay cả khi không có mạng — để bạn hiểu nhanh bản chất trước khi đi sâu vào tài liệu gốc.

- **Không cần cài đặt (Web PWA & Android APK):** Mở link là đọc ngay, cài ra màn hình chính hoặc tải file APK trực tiếp ở mục [Releases](https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers/releases/latest).
- **Nhẹ, nhanh và riêng tư:** Giao diện tối giản, không cần đăng nhập; theme, cỡ chữ, danh sách yêu thích, trạng thái học và tiến trình đọc được lưu cục bộ ngay trên thiết bị.
- **Đọc sâu nội bộ + đường dẫn chính thống:** Mỗi mục có cheat-sheet súc tích ngay trong sách kèm liên kết trực tiếp tới tài liệu chính thức để đọc thêm.

## Trải nghiệm & Phím tắt

- **Trên máy tính (Web):** Sách mở đôi 2 trang 3D, hỗ trợ nút mũi tên hai bên mép màn hình, thanh trạng thái trang tự mờ ở đáy và phím tắt:
  - `←` / `→`: Lật trang trước / sau
  - `/`: Mở nhanh ô tìm kiếm công nghệ
  - `Home`: Đóng sách về bìa trước
  - `End`: Nhảy tới bìa sau
  - `Esc`: Đóng bảng Settings hoặc hộp thoại Giới thiệu
- **Trên điện thoại & App Android:** Tự động chuyển sang chế độ đọc **1 trang** full màn hình, vuốt trái/phải mượt mà (tách biệt rõ với thao tác cuộn dọc trong trang) và bảng cài đặt dạng bottom sheet dễ thao tác bằng một tay.

## Nội dung bên trong sách

| Danh mục | Công nghệ & công cụ tiêu biểu | Số mục |
| :--- | :--- | :---: |
| **Kiến thức nền tảng** | WWW, Internet, HTTP/HTTPS, API, Phần cứng máy tính | 5 |
| **Frontend** | HTML, CSS, JavaScript, TypeScript, React, Vue, Angular, Tailwind CSS, Sass/SCSS, Next.js | 10 |
| **Backend** | Java, Spring Boot, PHP, Node.js, Python, C++, C, C#, Go, Ruby | 10 |
| **Database** | MySQL, PostgreSQL, MongoDB, Redis | 4 |
| **Mobile** | React Native, Swift, Flutter | 3 |
| **DevOps & Infra** | Git, GitHub, Docker, Linux, AWS | 5 |
| **Testing & QA** | Jest, Selenium | 2 |
| **Cybersecurity** | OWASP, Kali Linux, Wireshark | 3 |
| **AI Tools** | ChatGPT, Claude AI, Gemini, Perplexity, Google AI Studio | 5 |
| **IDE & Tools** | VS Code, VSCodium, Cursor AI, Visual Studio, Sublime Text, bộ JetBrains IDE, Notepad++, Postman, Figma | 16 |

## Chạy thử trên máy cá nhân

```bash
git clone https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers.git
cd Hosheno-a-book-programmers
node server.js
```

Sau đó mở trình duyệt tại `http://127.0.0.1:3000` (hoặc mở trực tiếp tệp `index.html`).

## Tải ứng dụng Android (APK)

Mỗi khi phát hành tag mới (`v*`), GitHub Actions (`.github/workflows/build-apk.yml`) tự động đóng gói phiên bản **Capacitor Android APK** và đính kèm vào trang [Releases](https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers/releases).

## Đóng góp cùng cộng đồng

Hosheno là dự án mã nguồn mở luôn chào đón mọi ý tưởng và đóng góp:

- **Đề xuất công nghệ mới** hoặc **báo lỗi** tại mục [Issues](https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers/issues).
- **Cập nhật nội dung** bằng cách chỉnh sửa danh sách `RESOURCES` (kèm `id` duy nhất) trong `data/resources.js`, bổ sung bài cheat-sheet đọc sâu trong `data/handbook.js`, thêm icon tương ứng vào `assets/` (và `sw.js`), rồi gửi Pull Request.
- **Nhấn Star** hoặc chia sẻ dự án nếu cuốn sách hữu ích cho hành trình học lập trình của bạn!

---

<div align="center">

**© 2024–2026 Hosheno · Built with ❤ by Vanhleg**

[Đọc ngay trên GitHub Pages](https://vietanhnguyenkhac29-tech.github.io/Hosheno-a-book-programmers/) · [Tải v1.1.0](https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers/releases/tag/v1.1.0)

</div>
