# HOSHENO — Cẩm Nang Tương Tác Dành Cho Lập Trình Viên

**Hosheno** là dự án mã nguồn mở phi lợi nhuận giúp người mới bước chân vào thế giới lập trình có một cuốn cẩm nang trực quan, dễ tra cứu dưới dạng **sách lật trang kỹ thuật số**.

## Tính Năng Nổi Bật

- **Giao diện sách lật trang 3D (Desktop) & Single-Page Mode (Mobile):** Hỗ trợ click trực tiếp lên trang, nút điều hướng, phím tắt (`←`, `→`, `Home`, `End`, `/`) và vuốt cảm ứng trái/phải trên điện thoại.
- **Mục lục tương tác (Table of Contents):** Tổng hợp theo **10 danh mục** (63 công nghệ & công cụ):
  - **Kiến thức nền tảng:** WWW, Internet, HTTP/HTTPS, API, Phần cứng máy tính
  - **Frontend:** HTML, CSS, JavaScript, TypeScript, React, Vue, Angular, Tailwind CSS, Sass/SCSS, Next.js
  - **Backend:** Java, Spring Boot, PHP, Node.js, Python, C++, C, C#, Go, Ruby
  - **Database:** MySQL, PostgreSQL, MongoDB, Redis
  - **Mobile:** React Native, Swift, Flutter
  - **DevOps & Infra:** Git, GitHub, Docker, Linux, AWS
  - **Testing & QA:** Jest, Selenium
  - **Cybersecurity:** OWASP, Kali Linux, Wireshark
  - **AI Tools:** ChatGPT, Claude AI, Gemini, Perplexity, Google AI Studio
  - **IDE & Tools:** VS Code, VSCodium, Cursor AI, Visual Studio, Sublime Text, bộ JetBrains IDE, Notepad++, Postman, Figma
- **Tìm kiếm & lọc theo danh mục:** Gõ nhanh (hoặc nhấn `/`) để tìm công nghệ và nhảy thẳng đến trang chứa nó.
- **Yêu thích (Bookmark) & Đọc tiếp:** Lưu tài nguyên yêu thích và ghi nhớ tờ sách đang đọc ngay trên trình duyệt (`localStorage`).
- **Dark Mode:** Chuyển đổi giao diện Sáng / Tối mượt mà.

## Cấu Trúc Dự Án

```text
Hosheno-a-book-programmers/
├── assets/            # Logo SVG của các công nghệ & favicon.svg
├── data/
│   └── resources.js   # Danh sách 10 danh mục & 63 tài nguyên
├── index.html         # Khung giao diện, modal & điều hướng
├── style.css          # Theme Light/Dark, layout 3D & Mobile Single-Page
├── Book.js            # Logic lật trang, swipe, keyboard & localStorage
├── main.js            # Render trang sách, Mục lục, Tìm kiếm & Bookmark
├── server.js          # Server Express phục vụ file tĩnh
└── package.json
```

## Hướng Dẫn Chạy Cục Bộ

### Cách 1: Chạy bằng Node.js / Express (Khuyến nghị)
```bash
git clone https://github.com/vietanhnguyenkhac29-tech/Hosheno-a-book-programmers.git
cd Hosheno-a-book-programmers
npm install
npm start
```
Sau đó mở trình duyệt tại `http://localhost:3000`.

### Cách 2: Mở trực tiếp file tĩnh
Bạn có thể mở trực tiếp tệp `index.html` bằng trình duyệt hoặc chạy với Live Server / `python3 -m http.server 8080`.

## Đóng Góp

Hosheno luôn chào đón đóng góp từ cộng đồng:
1. Mở [`data/resources.js`](data/resources.js) để thêm hoặc cập nhật tài nguyên mới.
2. Thêm icon SVG tương ứng vào thư mục `assets/`.
3. Tạo Pull Request hoặc mở Issue nếu phát hiện lỗi / liên kết hỏng.

Chúc bạn học lập trình vui vẻ và bền bỉ trên hành trình của mình!
