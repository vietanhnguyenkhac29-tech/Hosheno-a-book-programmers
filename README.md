<div align="center">

<img src="assets/favicon.svg" alt="Hosheno Logo" width="76" height="76" />

# HOSHENO

**Cuốn cẩm nang lập trình tương tác toàn màn hình dành cho người mới bắt đầu**

Khám phá bức tranh tổng thể về **63 công nghệ & công cụ cốt lõi** thuộc **10 danh mục** dưới dạng một cuốn sách lật trang 3D mượt mà — tối giản tối đa, 8 màu giấy đọc sách, hỗ trợ offline (PWA & Android APK).

[![Phiên bản mới nhất](https://img.shields.io/badge/Release-v1.0.2-2c6f52?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers/releases/tag/v1.0.2)
[![Trải nghiệm ngay](https://img.shields.io/badge/Tr%E1%BA%A3i_nghi%E1%BB%87m_ngay-GitHub_Pages-b4362a?style=for-the-badge&logo=githubpages&logoColor=white)](https://vietanhnguyenkhac29-tech.github.io/Hosheno-a-book-programmers/)
[![Mã nguồn mở](https://img.shields.io/badge/Open_Source-Community-1f3142?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers)

**[Mở sách ngay tại đây → vietanhnguyenkhac29-tech.github.io/Hosheno-a-book-programmers](https://vietanhnguyenkhac29-tech.github.io/Hosheno-a-book-programmers/)**

</div>

---

## Điểm mới ở phiên bản v1.0.2

- **Không gian đọc toàn màn hình (`100dvh`):** Gỡ bỏ hoàn toàn thanh tiêu đề, chân trang và thanh tìm kiếm cố định để sách phóng lớn chiếm gần như trọn vẹn màn hình trên cả máy tính lẫn điện thoại.
- **Một nút Settings duy nhất:** Gom toàn bộ chức năng (**Mục lục**, **Tìm kiếm & lọc**, **Yêu thích**, **Giao diện**, **Giới thiệu**, **Đóng góp**) vào một ngăn kéo kính mờ bên phải (Web) và bottom sheet gọn gàng (Mobile/Android App).
- **8 bảng màu giấy đọc chuyên biệt:** `Sáng`, `Giấy ấm`, `Sepia`, `Trà xanh`, `Oải hương`, `Xanh đêm (Nord)`, `Tối ấm (Espresso)` và `OLED Đen` — tùy chỉnh thêm cỡ chữ (`Nhỏ` / `Vừa` / `Lớn`), bố cục (`Tự động` / `2 trang` / `1 trang`), tốc độ lật và âm thanh lật giấy nhẹ.
- **Animation mở, đóng & lật sách 3D mềm mại:** Đóng sách/nhảy trang xếp tầng (cascade), bóng quét động trên mặt giấy, căn giữa chính xác ở bìa trước/mở đôi/bìa sau, xử lý triệt để vùng nhấn trên các trang đã lật (`pointer-events` 3D) và tự chuyển chế độ `1 trang ↔ 2 trang` không lệch trang khi thay đổi kích thước màn hình.
- **Gọn gàng hơn ở mục Yêu thích:** Ẩn hoàn toàn badge số khi chưa có mục nào được lưu (không còn hiển thị số `0` gây rối mắt), chỉ hiện khi có ít nhất 1 mục đã lưu.
- **100% offline-ready:** Toàn bộ biểu tượng UI dùng SVG sprite nội tuyến (không phụ thuộc CDN ngoài), cập nhật Service Worker `hosheno-v3` precache đầy đủ icon PWA & SVG.

## Vì sao nên dùng Hosheno?

Người mới học lập trình rất dễ bị choáng ngợp giữa hàng trăm ngôn ngữ, framework và công cụ khác nhau. **Hosheno** gom gọn những kiến thức nền tảng và phổ biến nhất thành một cuốn sách dễ mở, dễ đọc — để bạn luôn biết *mình nên tìm hiểu gì tiếp theo*.

- **Không cần cài đặt (Web PWA & Android APK):** Mở link là đọc ngay, cài ra màn hình chính hoặc tải file APK trực tiếp ở mục [Releases](https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers/releases/latest).
- **Nhẹ, nhanh và riêng tư:** Giao diện tối giản, không cần đăng nhập; theme, cỡ chữ, danh sách yêu thích và tiến trình đọc được lưu cục bộ ngay trên trình duyệt/thiết bị.
- **Đường dẫn chính thống:** Mỗi công nghệ đi kèm mô tả ngắn gọn và liên kết trực tiếp tới tài liệu chính thức.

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

[Đọc ngay trên GitHub Pages](https://vietanhnguyenkhac29-tech.github.io/Hosheno-a-book-programmers/) · [Tải v1.0.2](https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers/releases/tag/v1.0.2)

</div>
