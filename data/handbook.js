/**
 * Nội dung đọc sâu offline của Hosheno (phong cách cheat-sheet súc tích).
 * - CHAPTER_GUIDES: trang mở đầu & bảng so sánh tổng kết theo id trong CATEGORIES.
 * - RESOURCE_GUIDES: bài đọc sâu theo id trong RESOURCES (Pilot v1.1: Ch1 + Ch2 = 15 mục).
 * Có thể bổ sung dần các chương khác mà không ảnh hưởng các mục chưa có bài viết.
 */

const CHAPTER_GUIDES = {
    "basic knowledge": {
        headline: "Bức tranh hệ thống Web trong 2 phút",
        summary: "Nắm đường đi của dữ liệu từ phần cứng → mạng Internet → giao thức HTTP → API trước khi viết dòng code đầu tiên.",
        goals: [
            "Phân biệt Internet, WWW, HTTP/HTTPS và API",
            "Đọc được cấu trúc 1 HTTP request/response tối thiểu",
            "Hiểu vai trò CPU, RAM, SSD và GPU khi chương trình chạy"
        ],
        comparisons: [
            {
                title: "Phân biệt nhanh 5 khái niệm nền",
                headers: ["Khái niệm", "Bản chất", "Ví dụ"],
                rows: [
                    ["Internet", "Hạ tầng mạng vật lý/logic", "Wi-Fi, cáp quang, TCP/IP"],
                    ["WWW", "Hệ thống tài liệu siêu văn bản", "Trang web, liên kết URL"],
                    ["HTTP/HTTPS", "Giao thức truyền dữ liệu Web", "GET /users → 200 OK"],
                    ["API", "Hợp đồng giao tiếp phần mềm", "REST JSON, GraphQL"],
                    ["Phần cứng", "Tài nguyên thực thi code", "CPU, RAM, SSD, GPU"]
                ]
            }
        ]
    },

    "frontend": {
        headline: "Ngăn xếp giao diện Web hiện đại",
        summary: "Từ bộ ba cốt lõi HTML / CSS / JavaScript đến TypeScript, styling hiện đại và các framework SPA/SSR phổ biến.",
        goals: [
            "Tách bạch cấu trúc (HTML), kiểu dáng (CSS) và logic (JS)",
            "Biết khi nào cần TypeScript, Tailwind CSS hoặc Sass",
            "Chọn đúng React, Vue, Angular hay Next.js theo bài toán"
        ],
        comparisons: [
            {
                title: "Bộ ba lõi & công cụ CSS",
                headers: ["Công nghệ", "Vai trò chính", "Ghi nhớ nhanh"],
                rows: [
                    ["HTML", "Cấu trúc ngữ nghĩa", "DOM, semantic tags, a11y"],
                    ["CSS", "Bố cục & giao diện", "Box model, Flex, Grid"],
                    ["JavaScript", "Logic & tương tác", "DOM API, async/await, Fetch"],
                    ["TypeScript", "An toàn kiểu tĩnh", "Biên dịch về JS thuần"],
                    ["Tailwind", "Utility-first CSS", "Viết class ngay trên markup"],
                    ["Sass/SCSS", "Tiền xử lý CSS", "Biến, mixin, nesting"]
                ]
            },
            {
                title: "React vs Vue vs Angular vs Next.js",
                headers: ["Tên", "Loại", "Phù hợp nhất"],
                rows: [
                    ["React.js", "UI Library", "SPA linh hoạt, hệ sinh thái lớn"],
                    ["Vue.js", "Framework", "Học nhanh, cú pháp gọn rõ"],
                    ["Angular", "Full Framework", "Hệ thống lớn, đội ngũ chuẩn hóa"],
                    ["Next.js", "Meta-framework", "Web cần SEO, SSR/SSG, fullstack"]
                ]
            }
        ]
    },

    "backend": {
        headline: "Xử lý nghiệp vụ & API phía máy chủ",
        summary: "Nơi xác thực người dùng, kiểm tra dữ liệu, kết nối cơ sở dữ liệu và phục vụ API cho Web/Mobile.",
        goals: [
            "Phân biệt ngôn ngữ hệ thống (C/C++/Go) với ngôn ngữ web/nghiệp vụ (JS/Python/Java/C#/PHP/Ruby)",
            "Chọn đúng stack theo tốc độ phát triển, hiệu năng và hệ sinh thái tuyển dụng",
            "Hiểu vòng đời 1 request backend: Router → Validate → Service → DB → JSON"
        ],
        comparisons: [
            {
                title: "Chọn nhanh ngôn ngữ Backend",
                headers: ["Ngôn ngữ", "Thế mạnh chính", "Thường dùng cho"],
                rows: [
                    ["Java / Spring", "Ổn định, đa luồng tốt", "Ngân hàng, hệ thống lớn"],
                    ["Node.js", "Chung JS với Frontend", "API JSON, chat realtime"],
                    ["Python", "Cú pháp gọn, mạnh AI/Data", "API nhanh, ML/automation"],
                    ["C# / .NET", "Hệ sinh thái Microsoft", "Enterprise, game Unity"],
                    ["Go", "Nhẹ, concurrency xuất sắc", "Microservices, CLI, infra"],
                    ["PHP / Ruby", "Dựng web/CRUD rất nhanh", "CMS, SaaS, startup"],
                    ["C / C++", "Sát phần cứng, cực nhanh", "OS, game engine, nhúng"]
                ]
            }
        ]
    },

    "database": {
        headline: "Lưu trữ bền vững, truy vấn nhanh & đúng",
        summary: "Nắm ranh giới giữa CSDL quan hệ (SQL), tài liệu (NoSQL) và bộ nhớ đệm trên RAM (Cache).",
        goals: [
            "Phân biệt SQL (schema chặt, giao dịch ACID) và NoSQL (linh hoạt JSON)",
            "Biết khi nào đặt Redis trước database để giảm tải đọc",
            "Hiểu vai trò của Index, khóa ngoại (Foreign Key) và Transaction"
        ],
        comparisons: [
            {
                title: "MySQL vs PostgreSQL vs MongoDB vs Redis",
                headers: ["Hệ CSDL", "Mô hình", "Điểm mạnh nổi bật"],
                rows: [
                    ["MySQL", "SQL (RDBMS)", "Phổ biến, nhẹ, dễ vận hành web"],
                    ["PostgreSQL", "SQL (RDBMS)", "Chuẩn SQL chặt, JSONB, mở rộng mạnh"],
                    ["MongoDB", "NoSQL Document", "Schema linh hoạt dạng JSON/BSON"],
                    ["Redis", "In-memory Key-Value", "Siêu nhanh trên RAM (cache/session)"]
                ]
            }
        ]
    },

    "mobile": {
        headline: "Một mã nguồn hay tối ưu riêng từng hệ điều hành?",
        summary: "So sánh nhanh hướng Native (Swift cho iOS) và Cross-platform (React Native, Flutter).",
        goals: [
            "Chọn đúng giữa Native và đa nền tảng theo ngân sách & tính năng",
            "Hiểu khác biệt cơ chế render của React Native và Flutter",
            "Biết vòng đời ứng dụng mobile, quyền thiết bị và build lên store"
        ],
        comparisons: [
            {
                title: "So sánh 3 hướng phát triển Mobile",
                headers: ["Công nghệ", "Ngôn ngữ", "Phù hợp nhất"],
                rows: [
                    ["React Native", "JS / TS", "Team đã biết React, cần 1 codebase"],
                    ["Flutter", "Dart", "UI đồng nhất 60fps trên nhiều nền tảng"],
                    ["Swift", "Swift", "App iOS/macOS cần hiệu năng tối đa"]
                ]
            }
        ]
    },

    "devops": {
        headline: "Từ máy cá nhân tới máy chủ chạy thật",
        summary: "Bộ kỹ năng xương sống để lưu lịch sử code, đóng gói môi trường đồng nhất và vận hành cloud.",
        goals: [
            "Thành thạo chu trình Git + Pull Request trên GitHub",
            "Dùng Linux CLI cơ bản & đóng gói app bằng Docker container",
            "Biết bản đồ dịch vụ cốt lõi của AWS (compute, storage, DB)"
        ],
        comparisons: [
            {
                title: "Vai trò từng lớp trong hạ tầng",
                headers: ["Công cụ", "Lớp trách nhiệm", "Câu hỏi nó giải quyết"],
                rows: [
                    ["Git", "Quản lý phiên bản", "Ai sửa dòng nào, quay lại thế nào?"],
                    ["GitHub", "Cộng tác & CI/CD", "Review code & build tự động ở đâu?"],
                    ["Docker", "Đóng gói runtime", "Chạy giống hệt nhau trên mọi máy?"],
                    ["Linux", "Hệ điều hành server", "Tiến trình, quyền file, mạng chạy ra sao?"],
                    ["AWS", "Hạ tầng đám mây", "Thuê máy, lưu file, scale ở đâu?"]
                ]
            }
        ]
    },

    "testing": {
        headline: "Thay đổi code tự tin nhờ kiểm thử tự động",
        summary: "Tập trung vào kim tự tháp kiểm thử: nhiều Unit test nhanh (Jest) và vừa đủ E2E test luồng chính (Selenium).",
        goals: [
            "Phân biệt Unit Test, Integration Test và End-to-End (E2E)",
            "Viết assertion rõ ràng và mock phụ thuộc bên ngoài với Jest",
            "Hiểu giới hạn tốc độ & độ ổn định của kiểm thử trình duyệt Selenium"
        ],
        comparisons: [
            {
                title: "Jest vs Selenium",
                headers: ["Công cụ", "Cấp độ", "Tốc độ & phạm vi"],
                rows: [
                    ["Jest", "Unit / Integration", "Rất nhanh; test hàm, component, API JS/TS"],
                    ["Selenium", "E2E (Trình duyệt thật)", "Chậm hơn; kiểm tra trọn luồng người dùng"]
                ]
            }
        ]
    },

    "security": {
        headline: "Phòng thủ từ kiến thức nền tảng",
        summary: "Bảo mật không phải bước gắn thêm cuối cùng — bắt đầu từ hiểu rủi ro web (OWASP), quan sát gói tin và thực hành đúng pháp luật.",
        goals: [
            "Nhận diện các lỗ hổng phổ biến trong OWASP Top 10",
            "Biết cách đọc gói tin mạng để debug & phát hiện bất thường bằng Wireshark",
            "Chỉ thực hành kiểm thử xâm nhập (Kali Linux) trên lab hoặc hệ thống được cấp phép"
        ],
        comparisons: [
            {
                title: "Vai trò 3 trụ cột Cybersecurity",
                headers: ["Tên", "Vai trò", "Đầu ra chính"],
                rows: [
                    ["OWASP", "Chuẩn & tài liệu", "Checklist phòng lỗi (SQLi, XSS, Auth)"],
                    ["Wireshark", "Phân tích gói tin", "Soi lưu lượng TCP/DNS/HTTP thực tế"],
                    ["Kali Linux", "Bộ công cụ pentest", "Kiểm thử xâm nhập trên môi trường lab"]
                ]
            }
        ]
    },

    "ai": {
        headline: "Dùng AI như đồng đội lập trình thông minh",
        summary: "Chọn đúng công cụ AI cho từng việc: giải thích khái niệm, đọc repo lớn, tra cứu có trích dẫn hay gọi API mô hình.",
        goals: [
            "Phân biệt công cụ chat (ChatGPT/Claude/Gemini), tìm kiếm trích nguồn (Perplexity) và môi trường API (AI Studio)",
            "Viết prompt có ngữ cảnh, đầu ra mong muốn và luôn kiểm chứng lại code AI sinh",
            "Không dán mật khẩu, API key hay dữ liệu nhạy cảm lên prompt công khai"
        ],
        comparisons: [
            {
                title: "Chọn nhanh công cụ AI",
                headers: ["Công cụ", "Thế mạnh nổi bật", "Tình huống hợp nhất"],
                rows: [
                    ["ChatGPT", "Đa năng, hệ sinh thái rộng", "Học nhanh, phác thảo ý tưởng & code"],
                    ["Claude AI", "Đọc dài & suy luận code tốt", "Review kiến trúc, refactor file dài"],
                    ["Gemini", "Đa phương thức, gắn Google", "Xử lý văn bản/ảnh/video & Workspace"],
                    ["Perplexity", "Tìm kiếm kèm trích dẫn", "Tra cứu tài liệu/tin mới cần nguồn"],
                    ["AI Studio", "Thử nghiệm prompt & API", "Lấy API key & test model Gemini"]
                ]
            }
        ]
    },

    "ide": {
        headline: "Chọn công cụ vừa tay thay vì chạy theo số đông",
        summary: "Từ editor siêu nhẹ (Notepad++, Sublime), đa năng (VS Code, VSCodium, Cursor) đến IDE chuyên sâu JetBrains, test API và thiết kế UI.",
        goals: [
            "Phân biệt Code Editor nhẹ và Full IDE tích hợp sẵn debugger/refactoring",
            "Tối ưu tốc độ bằng phím tắt tìm file, đa con trỏ và Git tích hợp",
            "Phối hợp bộ ba làm sản phẩm: Figma (UI) → Editor/IDE (Code) → Postman (API)"
        ],
        comparisons: [
            {
                title: "Nhóm Editor & IDE đa năng",
                headers: ["Công cụ", "Đặc trưng", "Hợp với"],
                rows: [
                    ["VS Code", "Nhẹ, kho extension khổng lồ", "Đa số ngôn ngữ, web, học sinh/dev"],
                    ["VSCodium", "Bản mở của VS Code", "Người ưu tiên quyền riêng tư"],
                    ["Cursor AI", "Fork VS Code tích hợp AI sâu", "Tăng tốc sửa/đọc code theo ngữ cảnh"],
                    ["Sublime / Notepad++", "Khởi động tức thì, cực nhẹ", "Sửa nhanh config, log, script nhỏ"],
                    ["Visual Studio", "IDE nặng đầy đủ của MS", ".NET, C#, ứng dụng Windows"]
                ]
            },
            {
                title: "Hệ sinh thái JetBrains & Công cụ phụ trợ",
                headers: ["Công cụ", "Chuyên dụng cho", "Ghi chú nhanh"],
                rows: [
                    ["IntelliJ / PyCharm / WebStorm", "Java/JVM · Python · JS/TS", "Refactoring & debug thông minh"],
                    ["CLion / Rider / GoLand", "C/C++ · .NET/Unity · Go", "Tích hợp toolchain chuyên sâu"],
                    ["RubyMine / RustRover", "Ruby/Rails · Rust", "Tối ưu cho từng hệ sinh thái riêng"],
                    ["Postman / Figma", "Test API · Thiết kế UI/UX", "Cầu nối giữa Frontend, Backend & Designer"]
                ]
            }
        ]
    }
};

const RESOURCE_GUIDES = {
    // --- CHƯƠNG 1: KIẾN THỨC NỀN TẢNG (5 mục) ---
    "www": {
        tldr: "Hệ thống tài liệu và tài nguyên siêu văn bản (hypertext) liên kết với nhau qua URL, truy cập bằng trình duyệt qua giao thức HTTP/HTTPS.",
        keyPoints: [
            "URL định vị chính xác tài nguyên: giao thức + tên miền + đường dẫn + query",
            "HTML là định dạng liên kết tài liệu bằng thẻ <a>; DNS dịch tên miền sang IP",
            "WWW chỉ là MỘT dịch vụ chạy trên nền Internet (bên cạnh email, SSH, FTP)"
        ],
        whenToUse: "Hiểu rõ khi làm web, cấu hình tên miền, SEO hoặc debug lỗi DNS/URL.",
        pitfalls: [
            "Đánh đồng Internet với Web (mạng mất DNS vẫn có thể ping IP được)",
            "Bỏ qua đường dẫn tương đối (/img) vs tuyệt đối (https://...)"
        ],
        snippet: {
            lang: "text",
            title: "Cấu trúc 1 URL chuẩn",
            code: "https://example.com:443/books/hosheno?lang=vi#ch1\n  │          │       │         │          │     │\nscheme     host     port     path       query  hash"
        }
    },

    "internet": {
        tldr: "Mạng lưới toàn cầu kết nối thiết bị qua bộ giao thức TCP/IP, truyền dữ liệu dưới dạng các gói tin (packet).",
        keyPoints: [
            "IP (IPv4/IPv6) định danh địa chỉ thiết bị; DNS ánh xạ domain → địa chỉ IP",
            "TCP đảm bảo gói tin tới đủ và đúng thứ tự (HTTP); UDP nhanh hơn, chấp nhận rớt (video/game)",
            "Latency (độ trễ) quyết định phản hồi nhanh chậm; Bandwidth (băng thông) quyết định lưu lượng/giây"
        ],
        whenToUse: "Chẩn đoán kết nối mạng, hiểu độ trễ API, deploy server hoặc cấu hình firewall.",
        pitfalls: [
            "Nhầm lẫn mạng LAN nội bộ (127.0.0.1 / 192.168.x.x) với IP công khai",
            "Nghĩ băng thông cao luôn đồng nghĩa với ping thấp"
        ],
        snippet: {
            lang: "sh",
            title: "Lệnh kiểm tra mạng nhanh",
            code: "ping -c 3 example.com       # kiểm tra độ trễ & kết nối\nnslookup example.com        # tra IP từ tên miền\ncurl -I https://example.com # xem HTTP header phản hồi"
        }
    },

    "http": {
        tldr: "Giao thức request–response không lưu trạng thái (stateless) giữa client và server; HTTPS bổ sung mã hóa TLS.",
        keyPoints: [
            "Method chính: GET (đọc), POST (tạo), PUT/PATCH (sửa), DELETE (xóa)",
            "Status code: 2xx (OK), 3xx (redirect), 4xx (lỗi client), 5xx (lỗi server)",
            "Stateless → muốn duy trì phiên đăng nhập phải gửi kèm Cookie, Session hoặc Token"
        ],
        whenToUse: "Mọi ứng dụng web/mobile gọi server, debug lỗi tab Network trong DevTools.",
        pitfalls: [
            "Dùng GET để thực hiện thao tác thay đổi/xóa dữ liệu",
            "Nhầm 401 (chưa xác thực) với 403 (đã đăng nhập nhưng không đủ quyền)"
        ],
        snippet: {
            lang: "http",
            title: "Request & Response tối giản",
            code: "GET /api/books/1 HTTP/1.1\nHost: hosheno.dev\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n{\"id\": 1, \"title\": \"Hosheno\"}"
        }
    },

    "api": {
        tldr: "Hợp đồng giao tiếp chuẩn cho phép các phần mềm hoặc tầng frontend/backend trao đổi dữ liệu mà không lộ logic nội bộ.",
        keyPoints: [
            "REST dùng HTTP method + URL danh từ + dữ liệu JSON (phổ biến nhất cho web/mobile)",
            "Input gồm endpoint, method, header (Auth/Content-Type), query/body; output gồm status + JSON",
            "Nên thiết kế rõ schema lỗi, phân trang (pagination) và phiên bản (/v1/...)"
        ],
        whenToUse: "Kết nối frontend với backend, tích hợp thanh toán, đăng nhập OAuth, dịch vụ bên thứ ba.",
        pitfalls: [
            "Tin tưởng dữ liệu từ client mà không kiểm tra (validate) ở phía server",
            "Để lộ API key bí mật ngay trong mã JavaScript phía trình duyệt"
        ],
        snippet: {
            lang: "js",
            title: "Gọi REST API bằng fetch",
            code: "const res = await fetch('https://api.example.com/books');\nif (!res.ok) throw new Error(`HTTP ${res.status}`);\nconst books = await res.json();\nconsole.log(books);"
        }
    },

    "computer-components": {
        tldr: "Bốn trụ cột thực thi phần mềm: CPU xử lý lệnh, RAM giữ dữ liệu đang chạy, SSD/HDD lưu trữ lâu dài, GPU tăng tốc tính toán song song.",
        keyPoints: [
            "Tốc độ truy xuất: CPU register/cache >> RAM >> SSD >> HDD >> mạng Internet",
            "RAM mất dữ liệu khi tắt nguồn (volatile); SSD/HDD lưu bền vững nhưng chậm hơn",
            "GPU có hàng nghìn nhân nhỏ, tối ưu cho đồ họa, 3D và huấn luyện/chạy mô hình AI"
        ],
        whenToUse: "Đọc hiểu lỗi tràn RAM (OOM), nghẽn cổ chai I/O, CPU 100% và chọn cấu hình máy/server.",
        pitfalls: [
            "Nghĩ thêm nhân CPU luôn làm mọi chương trình đơn luồng chạy nhanh hơn",
            "Nhầm dung lượng lưu trữ (SSD) với bộ nhớ chạy chương trình (RAM)"
        ],
        snippet: {
            lang: "text",
            title: "Thứ tự tốc độ truy xuất (nhanh → chậm)",
            code: "CPU Cache  (~1 ns)   → biến/lệnh nóng nhất\nRAM        (~100 ns) → ứng dụng đang mở, Redis\nNVMe SSD   (~100 µs) → database, tệp hệ thống\nMạng WAN   (~50 ms)  → gọi API qua Internet"
        }
    },

    // --- CHƯƠNG 2: FRONTEND (10 mục) ---
    "html": {
        tldr: "Ngôn ngữ đánh dấu dựng cây cấu trúc (DOM) và ý nghĩa nội dung (semantic) cho mọi trang web.",
        keyPoints: [
            "Ưu tiên thẻ ngữ nghĩa: <header>, <nav>, <main>, <article>, <section>, <footer>",
            "Dùng đúng <button> cho hành động và <a> cho điều hướng để đảm bảo bàn phím & a11y",
            "Luôn khai báo lang, <meta viewport>, alt cho <img> và <label> gắn với input"
        ],
        whenToUse: "Mọi dự án web — nền tảng của SEO, khả năng tiếp cận (accessibility) và hiệu năng render.",
        pitfalls: [
            "Lạm dụng <div> cho nút bấm làm mất focus bàn phím và screen reader",
            "Bỏ qua thứ tự cấp tiêu đề (h1 → h2 → h3) hoặc thiếu thuộc tính type='button'"
        ],
        snippet: {
            lang: "html",
            title: "Khung trang ngữ nghĩa tối thiểu",
            code: "<main>\n  <article>\n    <h1>Hosheno</h1>\n    <p>Cẩm nang lập trình súc tích.</p>\n    <button type=\"button\">Mở sách</button>\n  </article>\n</main>"
        }
    },

    "css": {
        tldr: "Ngôn ngữ định kiểu kiểm soát bố cục, màu sắc, kiểu chữ và phản hồi đa màn hình (responsive).",
        keyPoints: [
            "Luôn đặt box-sizing: border-box để padding/border không làm phình width/height",
            "Flexbox cho bố cục 1 chiều (hàng hoặc cột); CSS Grid cho bố cục 2 chiều (lưới)",
            "Dùng biến CSS (--token) để đổi theme nhất quán và clamp() cho chữ/khoảng cách linh hoạt"
        ],
        whenToUse: "Mọi giao diện web, từ landing page đơn giản đến hệ thống thiết kế nhiều theme.",
        pitfalls: [
            "Lạm dụng !important và selector quá sâu gây khó ghi đè khi bảo trì",
            "Đặt width/height cố định bằng px thay vì %, max-width, rem hoặc min/max"
        ],
        snippet: {
            lang: "css",
            title: "Layout Grid tự động co giãn",
            code: ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}"
        }
    },

    "javascript": {
        tldr: "Ngôn ngữ lập trình động chạy trực tiếp trong trình duyệt (và Node.js), xử lý tương tác, DOM và tác vụ bất đồng bộ.",
        keyPoints: [
            "Ưu tiên const mặc định, let khi cần gán lại; tránh var do phạm vi function dễ gây lỗi",
            "Bất đồng bộ chạy trên Event Loop: Promise + async/await thay cho callback lồng nhau",
            "Nắm chắc thao tác mảng bất biến (map, filter, find, reduce) và destructuring"
        ],
        whenToUse: "Mọi tương tác web phía client, gọi API, validate form và xây SPA.",
        pitfalls: [
            "So sánh lỏng == gây ép kiểu ngầm (luôn ưu tiên ===)",
            "Quên await khiến biến nhận về Promise thay vì dữ liệu thật"
        ],
        snippet: {
            lang: "js",
            title: "Lọc & biến đổi mảng bất biến",
            code: "const coreNames = resources\n  .filter((r) => r.level === 'core')\n  .map((r) => r.name);\n\nconsole.log(coreNames);"
        }
    },

    "typescript": {
        tldr: "Siêu tập của JavaScript thêm hệ thống kiểu tĩnh tại lúc biên dịch (compile-time), giúp bắt lỗi sớm và gợi ý code chính xác.",
        keyPoints: [
            "Mọi file JS hợp lệ cơ bản đều nâng cấp dần sang TS được; khi chạy vẫn biên dịch về JS",
            "Dùng interface/type cho object, union type ('todo' | 'done') thay cho chuỗi tự do",
            "Bật strict: true trong tsconfig.json để tận dụng tối đa khả năng bắt null/undefined"
        ],
        whenToUse: "Dự án trung bình–lớn, làm việc nhóm hoặc dùng React/Next.js/Angular.",
        pitfalls: [
            "Lạm dụng kiểu any làm mất toàn bộ lợi ích kiểm tra kiểu",
            "Nghĩ TypeScript kiểm tra dữ liệu API lúc runtime (cần validator như Zod)"
        ],
        snippet: {
            lang: "ts",
            title: "Kiểu hóa dữ liệu tài nguyên",
            code: "type Level = 'core' | 'popular' | 'advanced';\ninterface Resource {\n  id: string;\n  name: string;\n  level?: Level;\n}\nconst item: Resource = { id: 'http', name: 'HTTP/HTTPS', level: 'core' };"
        }
    },

    "react": {
        tldr: "Thư viện UI mô hình hóa giao diện bằng component tái sử dụng và state — UI là hàm của dữ liệu (UI = f(state)).",
        keyPoints: [
            "Dữ liệu đi một chiều (cha → con qua props); state thay đổi thì React tự re-render",
            "Hooks cơ bản: useState (trạng thái), useEffect (đồng bộ side-effect), useMemo/useRef",
            "Luôn cập nhật state theo kiểu bất biến (tạo mảng/object mới) và truyền key ổn định cho list"
        ],
        whenToUse: "Ứng dụng web giàu tương tác (dashboard, SaaS, SPA) cần hệ sinh thái thư viện phong phú.",
        pitfalls: [
            "Sửa trực tiếp mảng/object state (push/mutate) khiến giao diện không cập nhật",
            "Dùng index mảng làm key khi danh sách có thể thêm, xóa hoặc sắp xếp lại"
        ],
        snippet: {
            lang: "jsx",
            title: "Component đếm gọn nhẹ",
            code: "import { useState } from 'react';\n\nexport function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount((c) => c + 1)}>Lượt: {count}</button>;\n}"
        }
    },

    "vue": {
        tldr: "Framework tiến hóa (progressive) với Single-File Component (.vue) gom template, script và style rõ ràng, dễ tiếp cận.",
        keyPoints: [
            "Vue 3 khuyến nghị Composition API (<script setup>) với ref() và computed()",
            "Directive trực quan: v-if, v-for, v-model (two-way binding), @click",
            "Hệ sinh thái chính chủ đồng bộ: Vue Router (điều hướng), Pinia (state)"
        ],
        whenToUse: "Dự án cần tốc độ dựng nhanh, đội ngũ thích cú pháp gần HTML/CSS truyền thống.",
        pitfalls: [
            "Quên .value khi đọc/ghi ref() bên trong <script setup> (trong template thì tự unwrap)",
            "Destructure trực tiếp reactive object làm mất tính phản ứng (dùng toRefs)"
        ],
        snippet: {
            lang: "vue",
            title: "Single-File Component Vue 3",
            code: "<script setup>\nimport { ref } from 'vue';\nconst count = ref(0);\n</script>\n\n<template>\n  <button @click=\"count++\">Lượt: {{ count }}</button>\n</template>"
        }
    },

    "angular": {
        tldr: "Framework TypeScript trọn gói của Google (routing, forms, HTTP, DI, testing) với kiến trúc chuẩn hóa cao.",
        keyPoints: [
            "Bắt buộc TypeScript và tư duy Dependency Injection (DI) để tách biệt service",
            "Angular hiện đại dùng standalone components, control flow (@if/@for) và Signals",
            "Phù hợp dự án doanh nghiệp nhiều team cần quy ước thư mục & kiến trúc thống nhất"
        ],
        whenToUse: "Ứng dụng nội bộ lớn, ngân hàng, ERP có vòng đời dài và nhiều lập trình viên.",
        pitfalls: [
            "Quá cồng kềnh nếu chỉ làm trang giới thiệu nhỏ hoặc MVP thử nghiệm nhanh",
            "Quên hủy subscribe Observable (nên dùng async pipe hoặc takeUntilDestroyed)"
        ],
        snippet: {
            lang: "ts",
            title: "Standalone Component tối giản",
            code: "@Component({\n  selector: 'app-counter',\n  standalone: true,\n  template: `<button (click)=\"inc()\">Lượt: {{ count() }}</button>`\n})\nexport class Counter {\n  count = signal(0);\n  inc() { this.count.update((n) => n + 1); }\n}"
        }
    },

    "tailwind": {
        tldr: "Framework utility-first cung cấp các class nhỏ gọn (flex, gap-4, text-sm) để tạo giao diện ngay trong markup.",
        keyPoints: [
            "Responsive mobile-first bằng tiền tố: sm:, md:, lg:, xl: và trạng thái hover:, dark:",
            "Loại bỏ class không dùng khi build → bundle CSS sản phẩm rất nhỏ",
            "Hạn chế phải đặt tên class rườm rà và chuyển qua lại giữa HTML và file CSS"
        ],
        whenToUse: "Phát triển nhanh UI với React/Vue/Next.js và cần hệ thống spacing/màu đồng nhất.",
        pitfalls: [
            "Không nắm CSS gốc (Flex/Grid/specificity) khiến khó debug bố cục phức tạp",
            "Copy lặp lại chuỗi 15 class ở nhiều nơi thay vì tách thành component"
        ],
        snippet: {
            lang: "html",
            title: "Thẻ card responsive với Tailwind",
            code: "<div class=\"flex items-center gap-3 rounded-xl border p-4 hover:shadow-md\">\n  <img src=\"logo.svg\" alt=\"Logo\" class=\"h-10 w-10 rounded-lg\" />\n  <h3 class=\"text-base font-bold\">Hosheno</h3>\n</div>"
        }
    },

    "sass": {
        tldr: "CSS preprocessor bổ sung biến ($), nesting selector, mixin và module (@use) rồi biên dịch ra CSS thuần.",
        keyPoints: [
            "Giúp chia stylesheet lớn thành nhiều partial file (_variables.scss, _card.scss)",
            "Dùng @mixin / @include để tái sử dụng nhóm thuộc tính (ví dụ responsive breakpoint)",
            "CSS hiện đại đã hỗ trợ sẵn biến (--) và native nesting — cân nhắc có thực sự cần Sass không"
        ],
        whenToUse: "Dự án CSS truyền thống/legacy lớn cần tổ chức module rõ ràng và hàm hỗ trợ.",
        pitfalls: [
            "Nesting quá 3–4 cấp sinh ra selector CSS nặng và khó ghi đè",
            "Vẫn dùng @import cũ thay vì @use / @forward chuẩn mới"
        ],
        snippet: {
            lang: "scss",
            title: "Biến & Mixin cơ bản trong SCSS",
            code: "$accent: #2c6f52;\n@mixin flex-center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.badge { @include flex-center; color: $accent; }"
        }
    },

    "nextjs": {
        tldr: "Meta-framework trên nền React hỗ trợ định tuyến theo thư mục, Server Components, SSR/SSG và API routes.",
        keyPoints: [
            "App Router: mỗi folder có page.tsx tự thành 1 route; layout.tsx bọc giao diện dùng chung",
            "Mặc định là Server Component (giảm JS gửi xuống client); thêm 'use client' khi cần state/event",
            "Chọn chiến lược render phù hợp: SSG (tĩnh nhanh), SSR (dữ liệu mới mỗi request), ISR"
        ],
        whenToUse: "Web React cần SEO tốt, tải trang đầu nhanh hoặc muốn gom cả frontend & backend nhẹ.",
        pitfalls: [
            "Gọi window/localStorage bên trong Server Component (sẽ lỗi lúc render server)",
            "Đánh dấu 'use client' ở layout gốc làm mất lợi ích giảm bundle JS"
        ],
        snippet: {
            lang: "tsx",
            title: "Server Component (App Router)",
            code: "// app/books/page.tsx\nexport default async function BooksPage() {\n  const res = await fetch('https://api.example.com/books');\n  const books = await res.json();\n  return <ul>{books.map((b: any) => <li key={b.id}>{b.title}</li>)}</ul>;\n}"
        }
    },

    // --- CHƯƠNG 3: BACKEND (10 mục) ---
    "java": {
        tldr: "Ngôn ngữ hướng đối tượng tĩnh kiểu mạnh, chạy trên JVM (Write Once, Run Anywhere), nổi bật ở độ ổn định và đa luồng.",
        keyPoints: [
            "Code biên dịch sang bytecode chạy trên JVM — đa nền tảng, tối ưu tốt nhờ JIT",
            "Hệ thống kiểu chặt + quản lý bộ nhớ tự động (Garbage Collector)",
            "Phổ biến bậc nhất ở ngân hàng, doanh nghiệp lớn, microservices (Spring) và Android"
        ],
        whenToUse: "Hệ thống backend quy mô lớn, yêu cầu ổn định, dễ bảo trì nhiều năm.",
        pitfalls: [
            "Lạm dụng so sánh chuỗi bằng == thay vì .equals()",
            "Bỏ qua NullPointerException (dùng Optional và kiểm tra null rõ ràng)"
        ],
        snippet: {
            lang: "java",
            title: "Record & main tối giản (Java 17+)",
            code: "record Book(String id, String title) {}\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println(new Book(\"http\", \"HTTP/HTTPS\"));\n  }\n}"
        }
    },

    "spring-boot": {
        tldr: "Framework giúp dựng API backend và microservices bằng Java nhanh chóng nhờ cấu hình tự động (auto-configuration).",
        keyPoints: [
            "Tích hợp sẵn server nhúng (Tomcat), Dependency Injection (IoC) và Spring Data JPA",
            "Cấu trúc chuẩn 3 tầng: Controller (nhận HTTP) → Service (nghiệp vụ) → Repository (DB)",
            "Quản lý cấu hình môi trường gọn qua application.yml / biến môi trường"
        ],
        whenToUse: "REST API doanh nghiệp, microservices Java, hệ thống cần bảo mật Spring Security.",
        pitfalls: [
            "Trả thẳng Entity DB ra API làm lộ trường nhạy cảm (nên dùng DTO)",
            "Gặp lỗi truy vấn N+1 với JPA mà không kiểm tra log SQL"
        ],
        snippet: {
            lang: "java",
            title: "REST Controller tối giản",
            code: "@RestController\n@RequestMapping(\"/api/books\")\npublic class BookController {\n  @GetMapping(\"/{id}\")\n  public Map<String, String> get(@PathVariable String id) {\n    return Map.of(\"id\", id, \"status\", \"ok\");\n  }\n}"
        }
    },

    "php": {
        tldr: "Ngôn ngữ kịch bản phía server thiết kế riêng cho web, triển khai đơn giản, nền tảng của WordPress và Laravel.",
        keyPoints: [
            "Mô hình request–response rõ ràng: mỗi request chạy độc lập, ít rò rỉ bộ nhớ",
            "PHP 8+ hỗ trợ kiểu dữ liệu, arrow function, match và hiệu năng tăng mạnh",
            "Hệ sinh thái Laravel (MVC, ORM Eloquent) giúp làm CRUD và SaaS rất nhanh"
        ],
        whenToUse: "Website nội dung/CMS, thương mại điện tử, MVP web và hệ thống Laravel.",
        pitfalls: [
            "Nối chuỗi trực tiếp vào SQL (luôn dùng prepared statements / PDO)",
            "Vẫn học theo tài liệu PHP 5 cũ thay vì chuẩn PHP 8 hiện đại & Composer"
        ],
        snippet: {
            lang: "php",
            title: "Trả JSON an toàn trong PHP 8",
            code: "<?php\ndeclare(strict_types=1);\nheader('Content-Type: application/json');\necho json_encode(['ok' => true, 'book' => 'Hosheno']);"
        }
    },

    "nodejs": {
        tldr: "Môi trường chạy JavaScript/TypeScript phía máy chủ (V8 + libuv) với I/O bất đồng bộ không chặn (non-blocking).",
        keyPoints: [
            "Dùng chung 1 ngôn ngữ JS/TS cho cả frontend và backend, dễ chia sẻ kiểu/validator",
            "Event Loop đơn luồng rất mạnh cho tác vụ I/O nhiều (API JSON, WebSocket, chat)",
            "Quản lý gói qua npm/pnpm; framework phổ biến: Express, Fastify, NestJS"
        ],
        whenToUse: "API JSON nhanh, ứng dụng realtime (Socket.io), BFF (Backend for Frontend).",
        pitfalls: [
            "Chạy tác vụ nặng CPU ngay trên luồng chính làm nghẽn toàn bộ server",
            "Quên bắt lỗi async/Promise khiến server sập bất ngờ"
        ],
        snippet: {
            lang: "js",
            title: "HTTP server thuần Node.js",
            code: "import http from 'node:http';\nhttp.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ ok: true, path: req.url }));\n}).listen(3000);"
        }
    },

    "python": {
        tldr: "Ngôn ngữ đa năng cú pháp sạch, dễ đọc bậc nhất — thống trị AI/Data và rất gọn cho backend (FastAPI, Django).",
        keyPoints: [
            "Dùng thụt lề (indentation) thay cho dấu {}; cấu trúc dữ liệu sẵn mạnh (list, dict, set)",
            "Tạo môi trường ảo (venv / uv) riêng cho mỗi dự án để tránh xung đột thư viện",
            "Hệ sinh thái đồ sộ: FastAPI/Django (web), NumPy/Pandas (data), PyTorch (AI)"
        ],
        whenToUse: "Học lập trình lần đầu, automation script, API nhanh (FastAPI), AI/ML.",
        pitfalls: [
            "Cài toàn bộ thư viện vào Python global của hệ thống thay vì venv",
            "Dùng tham số mặc định có thể biến đổi như def f(x=[]): (nên dùng None)"
        ],
        snippet: {
            lang: "python",
            title: "API FastAPI 5 dòng",
            code: "from fastapi import FastAPI\napp = FastAPI()\n\n@app.get('/books/{book_id}')\ndef read_book(book_id: str):\n    return {'id': book_id, 'status': 'ok'}"
        }
    },

    "cpp": {
        tldr: "Ngôn ngữ biên dịch hiệu năng cực cao kết hợp lập trình gần phần cứng với hướng đối tượng, template và STL.",
        keyPoints: [
            "Kiểm soát sâu bộ nhớ và cache CPU; hỗ trợ RAII & smart pointers (unique_ptr, shared_ptr)",
            "Thư viện chuẩn STL mạnh (vector, unordered_map, sort, algorithm)",
            "Xương sống của game engine (Unreal), trình duyệt, database và hệ thống nhúng"
        ],
        whenToUse: "Phần mềm nhạy hiệu năng/độ trễ thấp, đồ họa 3D, game engine, thi đấu thuật toán.",
        pitfalls: [
            "Dùng new/delete thủ công thay vì smart pointer gây memory leak",
            "Chủ quan với undefined behavior (truy cập ngoài mảng, dangling reference)"
        ],
        snippet: {
            lang: "cpp",
            title: "Smart pointer & vector (C++17)",
            code: "#include <iostream>\n#include <vector>\nint main() {\n  std::vector<int> nums{1, 2, 3};\n  for (int n : nums) std::cout << n << ' ';\n}"
        }
    },

    "c": {
        tldr: "Ngôn ngữ thủ tục nhỏ gọn, gần sát máy, nền móng của hệ điều hành (Linux/Windows), trình biên dịch và khoa học máy tính.",
        keyPoints: [
            "Làm chủ con trỏ (pointer), địa chỉ bộ nhớ, stack vs heap và quản lý cấp phát malloc/free",
            "Không có garbage collector hay exception — lập trình viên kiểm soát từng byte",
            "Biên dịch trực tiếp sang mã máy bằng GCC/Clang với tốc độ thực thi rất cao"
        ],
        whenToUse: "Học bản chất máy tính, lập trình vi điều khiển/nhúng, kernel, thư viện hiệu năng.",
        pitfalls: [
            "Tràn bộ đệm (buffer overflow) khi không kiểm tra độ dài chuỗi/mảng",
            "Quên free() hoặc gọi free() 2 lần (double free)"
        ],
        snippet: {
            lang: "c",
            title: "Con trỏ & cấp phát mảng động",
            code: "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n  int *a = malloc(3 * sizeof(int));\n  if (!a) return 1;\n  a[0] = 42; printf(\"%d\\n\", a[0]);\n  free(a); return 0;\n}"
        }
    },

    "csharp": {
        tldr: "Ngôn ngữ hướng đối tượng hiện đại của Microsoft trên nền .NET, nổi bật với LINQ, async/await và hiệu năng cao.",
        keyPoints: [
            "ASP.NET Core dựng Web API/microservices rất nhanh và đa nền tảng (Windows/Linux/macOS)",
            "LINQ cho phép truy vấn collection/DB nhất quán, ngắn gọn, an toàn kiểu",
            "Ngôn ngữ chính của Unity game engine và ứng dụng doanh nghiệp hệ .NET"
        ],
        whenToUse: "Backend doanh nghiệp ASP.NET Core, game 2D/3D với Unity, app desktop/cloud Azure.",
        pitfalls: [
            "Chặn luồng async bằng .Result hoặc .Wait() dễ gây deadlock",
            "Tạo chuỗi lặp đi lặp lại trong vòng lặp lớn thay vì dùng StringBuilder"
        ],
        snippet: {
            lang: "csharp",
            title: "Minimal API với ASP.NET Core",
            code: "var app = WebApplication.Create(args);\napp.MapGet(\"/books/{id}\", (string id) => new { id, ok = true });\napp.Run();"
        }
    },

    "go": {
        tldr: "Ngôn ngữ biên dịch của Google tối giản cú pháp, build ra 1 file binary duy nhất và xử lý đồng thời (concurrency) xuất sắc.",
        keyPoints: [
            "Goroutine siêu nhẹ + Channel giúp xử lý hàng chục nghìn kết nối đồng thời dễ dàng",
            "Xử lý lỗi tường minh (if err != nil) thay cho try/catch ẩn",
            "Thư viện chuẩn net/http, encoding/json mạnh sẵn; thống trị công cụ cloud (Docker, K8s)"
        ],
        whenToUse: "Microservices chịu tải cao, CLI tool, proxy, hạ tầng Cloud/DevOps.",
        pitfalls: [
            "Bỏ qua lỗi bằng dấu _ làm mất manh mối khi debug sự cố",
            "Khởi chạy goroutine không có điều kiện dừng gây rò rỉ goroutine"
        ],
        snippet: {
            lang: "go",
            title: "HTTP server gọn nhẹ bằng stdlib",
            code: "package main\nimport \"net/http\"\nfunc main() {\n  http.HandleFunc(\"/ping\", func(w http.ResponseWriter, r *http.Request) {\n    w.Write([]byte(\"pong\"))\n  })\n  http.ListenAndServe(\":8080\", nil)\n}"
        }
    },

    "ruby": {
        tldr: "Ngôn ngữ hướng đối tượng cú pháp tự nhiên hướng tới trải nghiệm lập trình viên, nổi tiếng qua framework Ruby on Rails.",
        keyPoints: [
            "Mọi thứ trong Ruby đều là object; block/yield giúp viết DSL cực gọn",
            "Rails theo triết lý Convention over Configuration — dựng MVP SaaS siêu nhanh",
            "Quản lý thư viện bằng Bundler (Gemfile), rất hợp startup ưu tiên tốc độ ra sản phẩm"
        ],
        whenToUse: "Dựng nhanh ứng dụng web CRUD/SaaS (Rails), script tự động hóa nhẹ.",
        pitfalls: [
            "Dùng quá nhiều metaprogramming khiến người mới khó lần nguồn code",
            "Chậm hơn Go/Java ở tác vụ tính toán CPU nặng"
        ],
        snippet: {
            lang: "ruby",
            title: "Lọc & biến đổi mảng kiểu Ruby",
            code: "books = [{ name: 'HTTP', core: true }, { name: 'Sass', core: false }]\np books.select { |b| b[:core] }.map { |b| b[:name] }"
        }
    },

    // --- CHƯƠNG 4: DATABASE (4 mục) ---
    "mysql": {
        tldr: "CSDL quan hệ (RDBMS) mã nguồn mở rất phổ biến cho web, nổi bật ở sự đơn giản, nhẹ và tương thích rộng (LAMP/WordPress).",
        keyPoints: [
            "Lưu dữ liệu dạng bảng (row/column) có schema rõ ràng; dùng engine InnoDB hỗ trợ ACID & FK",
            "Đánh Index đúng cột WHERE/JOIN để tránh quét toàn bộ bảng (full table scan)",
            "Cân bằng tốt cho đọc nhiều, dễ triển khai trên hầu hết dịch vụ hosting"
        ],
        whenToUse: "Web app/CMS truyền thống, thương mại điện tử quy mô nhỏ đến lớn.",
        pitfalls: [
            "Quên dùng bảng mã utf8mb4 gây lỗi lưu tiếng Việt có dấu hoặc emoji",
            "Lạm dụng SELECT * và không giới hạn LIMIT khi truy vấn bảng lớn"
        ],
        snippet: {
            lang: "sql",
            title: "Tạo bảng & truy vấn có Index",
            code: "CREATE TABLE books (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  title VARCHAR(120) NOT NULL,\n  category VARCHAR(40) NOT NULL,\n  INDEX idx_cat (category)\n);\nSELECT id, title FROM books WHERE category = 'frontend' LIMIT 10;"
        }
    },

    "postgresql": {
        tldr: "CSDL quan hệ mã nguồn mở mạnh mẽ, tuân thủ chuẩn SQL chặt chẽ và hỗ trợ nâng cao như JSONB, Full-Text Search, GIS.",
        keyPoints: [
            "Xử lý xuất sắc transaction phức tạp, CTE (WITH), Window Function và ràng buộc toàn vẹn",
            "Cột JSONB vừa giữ được độ linh hoạt NoSQL vừa đánh GIN index truy vấn nhanh",
            "Hệ sinh thái mở rộng phong phú: PostGIS (bản đồ), pgvector (AI embeddings)"
        ],
        whenToUse: "Lựa chọn mặc định an toàn cho hầu hết backend mới, tài chính, SaaS, AI/RAG.",
        pitfalls: [
            "Không dùng connection pooler (PgBouncer) khi có hàng trăm kết nối ngắn",
            "Quên chạy EXPLAIN ANALYZE khi thấy query chậm dần theo lượng dữ liệu"
        ],
        snippet: {
            lang: "sql",
            title: "Truy vấn trường JSONB trong Postgres",
            code: "SELECT id, title\nFROM books\nWHERE meta->>'level' = 'core'\nORDER BY id ASC;"
        }
    },

    "mongodb": {
        tldr: "CSDL NoSQL lưu dữ liệu dạng document (BSON giống JSON) trong collection, schema linh hoạt và dễ mở rộng ngang.",
        keyPoints: [
            "Hợp dữ liệu lồng nhau ít JOIN (profile, catalog sản phẩm, log, cấu hình động)",
            "Dễ bắt đầu với Node.js/JS vì cấu trúc document gần tương đồng object JSON",
            "Hỗ trợ Aggregation Pipeline để lọc, nhóm và thống kê trực tiếp trong DB"
        ],
        whenToUse: "Dữ liệu biến thiên liên tục, prototype nhanh, catalog/CMS phân cấp sâu.",
        pitfalls: [
            "Dùng MongoDB cho dữ liệu quan hệ chằng chịt/giao dịch tiền tệ nhiều bảng",
            "Nhúng mảng document phình vô hạn (vượt giới hạn 16MB/document)"
        ],
        snippet: {
            lang: "js",
            title: "Tìm & sắp xếp document",
            code: "const core = await db.collection('books')\n  .find({ category: 'frontend', level: 'core' })\n  .sort({ name: 1 })\n  .toArray();"
        }
    },

    "redis": {
        tldr: "Kho dữ liệu key–value chạy trực tiếp trên RAM tốc độ cực cao (dưới 1ms), chuyên làm cache, session và rate limiter.",
        keyPoints: [
            "Cấu trúc dữ liệu giàu có: String, Hash, List, Set, Sorted Set, Stream",
            "Hỗ trợ TTL (EX/PX) tự xóa dữ liệu hết hạn — lý tưởng cho OTP, token, cache API",
            "Thường đặt CẠNH Postgres/MySQL để giảm tải đọc, không thay thế DB chính"
        ],
        whenToUse: "Cache kết quả truy vấn nặng, giới hạn request/phút, bảng xếp hạng, Pub/Sub.",
        pitfalls: [
            "Không đặt TTL cho key cache khiến RAM đầy dần rồi bị OOM",
            "Xem Redis là nơi duy nhất lưu dữ liệu quan trọng không có DB gốc dự phòng"
        ],
        snippet: {
            lang: "sh",
            title: "Lệnh Redis CLI cơ bản",
            code: "SET book:http \"cached-json\" EX 300   # lưu 5 phút\nGET book:http                         # đọc cực nhanh\nINCR rate:ip:127.0.0.1                # đếm giới hạn request"
        }
    },

    // --- CHƯƠNG 5: MOBILE (3 mục) ---
    "react-native": {
        tldr: "Framework đa nền tảng cho phép viết app iOS & Android bằng JavaScript/TypeScript và tư duy component React.",
        keyPoints: [
            "Ánh xạ sang thành phần UI gốc (native view) thay vì chạy trong WebView thuần",
            "Expo giúp khởi tạo, test trên máy thật và build iOS/Android nhanh hơn nhiều",
            "Chia sẻ được logic nghiệp vụ, validate và gọi API với web React"
        ],
        whenToUse: "Team đã thành thạo React/JS muốn ra mắt cả iOS & Android bằng 1 mã nguồn.",
        pitfalls: [
            "Dùng quá nhiều thư viện cũ không tương thích phiên bản Expo/RN mới",
            "Quên kiểm thử hiệu năng danh sách dài (nên dùng FlatList/FlashList thay map)"
        ],
        snippet: {
            lang: "jsx",
            title: "Màn hình React Native tối giản",
            code: "import { Text, View, Pressable } from 'react-native';\nexport default function App() {\n  return (\n    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>\n      <Pressable><Text>Mở Hosheno</Text></Pressable>\n    </View>\n  );\n}"
        }
    },

    "swift": {
        tldr: "Ngôn ngữ hiện đại, an toàn bộ nhớ của Apple dành riêng cho hệ sinh thái iOS, iPadOS, macOS, watchOS và visionOS.",
        keyPoints: [
            "Cú pháp rõ ràng, bắt lỗi null từ lúc biên dịch qua Optional (String?, if let, guard let)",
            "SwiftUI xây giao diện khai báo (declarative) gọn nhẹ tương tự React/Flutter",
            "Cho hiệu năng, pin và quyền truy cập API phần cứng Apple tốt nhất"
        ],
        whenToUse: "Ứng dụng chuyên iOS/macOS đòi hỏi độ mượt gốc, AR, widget hoặc Apple Watch.",
        pitfalls: [
            "Lạm dụng ép kiểu/unwrap dấu ! (force unwrap) dễ gây crash ứng dụng",
            "Phụ thuộc Xcode & macOS để build/ký app đưa lên App Store"
        ],
        snippet: {
            lang: "swift",
            title: "View SwiftUI gọn nhẹ",
            code: "import SwiftUI\nstruct ContentView: View {\n  @State private var count = 0\n  var body: some View {\n    Button(\"Lượt: \\(count)\") { count += 1 }\n  }\n}"
        }
    },

    "flutter": {
        tldr: "UI toolkit đa nền tảng của Google dùng ngôn ngữ Dart, tự vẽ giao diện đồng nhất trên Android, iOS, Web và Desktop.",
        keyPoints: [
            "Mọi thứ là Widget (StatelessWidget / StatefulWidget); Hot Reload thấy thay đổi tức thì",
            "Tự engine render nên UI giống hệt nhau trên mọi đời máy iOS/Android",
            "Dart có null-safety chặt, hỗ trợ async/await dễ tiếp cận cho người biết JS/Java"
        ],
        whenToUse: "App cần giao diện tùy biến đẹp mắt, đồng nhất đa nền tảng từ 1 codebase.",
        pitfalls: [
            "Nhồi cả logic gọi API và state vào hàm build() làm app giật khó bảo trì",
            "Kích thước bản cài có thể nặng hơn app native rất nhỏ do đóng gói engine"
        ],
        snippet: {
            lang: "dart",
            title: "Widget Stateless tối giản",
            code: "import 'package:flutter/material.dart';\nclass HoshenoCard extends StatelessWidget {\n  const HoshenoCard({super.key});\n  @override\n  Widget build(BuildContext context) => const Card(\n    child: Padding(padding: EdgeInsets.all(16), child: Text('Hosheno')),\n  );\n}"
        }
    },

    // --- CHƯƠNG 6: DEVOPS & INFRA (5 mục) ---
    "git": {
        tldr: "Hệ thống quản lý phiên bản phân tán ghi lại lịch sử từng thay đổi mã nguồn, cho phép tách nhánh và hoàn tác an toàn.",
        keyPoints: [
            "3 khu vực cốt lõi: Working Directory → Staging (git add) → Repository (git commit)",
            "Làm tính năng trên branch riêng (git switch -c) để giữ nhánh main luôn sạch",
            "Viết commit ngắn gọn, mô tả rõ lý do thay đổi thay vì 'update' / 'fix'"
        ],
        whenToUse: "Bắt buộc cho mọi dự án lập trình, kể cả dự án cá nhân 1 người.",
        pitfalls: [
            "Commit nhầm file .env, mật khẩu hoặc node_modules (phải cấu hình .gitignore sớm)",
            "Chạy git push --force lên nhánh chung làm mất commit của đồng đội"
        ],
        snippet: {
            lang: "sh",
            title: "Quy trình Git hằng ngày",
            code: "git switch -c feat/handbook\ngit status\ngit add data/handbook.js\ngit commit -m \"feat: add handbook cheat-sheets\"\ngit push -u origin feat/handbook"
        }
    },

    "github": {
        tldr: "Nền tảng lưu trữ repo Git, quản lý Issues/Pull Request, tự động hóa CI/CD (GitHub Actions) và host web tĩnh (Pages).",
        keyPoints: [
            "Pull Request (PR) là nơi review code, kiểm tra diff và chạy test tự động trước khi merge",
            "GitHub Actions tự build APK, chạy lint/test hoặc deploy khi push tag/branch",
            "GitHub Pages phát hành miễn phí trang tĩnh (như chính cuốn Hosheno này)"
        ],
        whenToUse: "Lưu trữ & sao lưu mã nguồn, làm việc nhóm, đóng góp mã nguồn mở.",
        pitfalls: [
            "Để repo công khai nhưng lộ token/API key trong lịch sử commit",
            "Push thẳng mọi thay đổi lên main không qua kiểm tra hay tag phiên bản"
        ],
        snippet: {
            lang: "sh",
            title: "Thao tác nhanh bằng GitHub CLI",
            code: "gh repo view --web\ngh pr create --title \"feat: complete handbook\" --fill\ngh run list --limit 5"
        }
    },

    "docker": {
        tldr: "Nền tảng đóng gói ứng dụng cùng toàn bộ thư viện/môi trường vào container nhẹ, chạy đồng nhất từ máy dev tới server.",
        keyPoints: [
            "Dockerfile (bản thiết kế) → Image (gói bất biến) → Container (tiến trình đang chạy)",
            "Dùng Volume để giữ dữ liệu DB bền vững khi khởi động lại/xóa container",
            "docker-compose quản lý nhiều dịch vụ (app + Postgres + Redis) bằng 1 file YAML"
        ],
        whenToUse: "Chấm dứt lỗi 'trên máy em chạy được', dựng môi trường dev nhanh và deploy cloud.",
        pitfalls: [
            "COPY . . trước bước npm install làm mất cache layer, build lại rất chậm",
            "Quên .dockerignore khiến image phình to và đóng gói nhầm secret"
        ],
        snippet: {
            lang: "dockerfile",
            title: "Dockerfile Node.js tối giản",
            code: "FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nCMD [\"node\", \"server.js\"]"
        }
    },

    "linux": {
        tldr: "Hệ điều hành mã nguồn mở ổn định, chiếm phần lớn máy chủ web, cloud, Docker container và thiết bị nhúng.",
        keyPoints: [
            "Mọi thứ tổ chức dạng cây từ gốc /; nắm chắc phân quyền rwx (chmod/chown)",
            "Thao tác chủ yếu bằng shell: ls, cd, grep, find, curl, tail -f, systemctl, ssh",
            "Nối các lệnh nhỏ bằng pipe (|) và chuyển hướng output (>, >>)"
        ],
        whenToUse: "Quản trị VPS/cloud, dùng Docker, CI/CD, hoặc làm việc trong terminal hằng ngày.",
        pitfalls: [
            "Chạy sudo rm -rf mà không kiểm tra kỹ đường dẫn hiện tại",
            "Đặt quyền chmod 777 bừa bãi cho tệp cấu hình trên server thật"
        ],
        snippet: {
            lang: "sh",
            title: "Lệnh Linux hay dùng khi debug server",
            code: "ps aux | grep node            # tìm tiến trình đang chạy\ntail -f /var/log/app.log      # theo dõi log trực tiếp\ndf -h && free -h              # xem ổ cứng & RAM còn trống"
        }
    },

    "aws": {
        tldr: "Nền tảng điện toán đám mây lớn nhất cung cấp theo nhu cầu: máy chủ (EC2), lưu file (S3), DB (RDS), serverless (Lambda).",
        keyPoints: [
            "Dịch vụ nền: IAM (phân quyền), EC2/ECS (compute), S3 (object storage), RDS (SQL)",
            "Áp dụng nguyên tắc quyền tối thiểu (least privilege) cho IAM role/policy",
            "Luôn bật cảnh báo chi phí (Billing Alarm) ngay khi tạo tài khoản"
        ],
        whenToUse: "Triển khai sản phẩm production cần mở rộng linh hoạt, độ sẵn sàng cao.",
        pitfalls: [
            "Dùng tài khoản root hoặc hardcode Access Key lên GitHub",
            "Quên tắt máy EC2/RDS/NAT Gateway thử nghiệm gây phát sinh hóa đơn ngoài ý muốn"
        ],
        snippet: {
            lang: "sh",
            title: "Kiểm tra danh tính & đồng bộ S3 bằng CLI",
            code: "aws sts get-caller-identity\naws s3 ls s3://my-bucket/\naws s3 sync ./dist s3://my-bucket/ --delete"
        }
    },

    // --- CHƯƠNG 7: TESTING & QA (2 mục) ---
    "jest": {
        tldr: "Framework kiểm thử JavaScript/TypeScript chạy nhanh, tích hợp sẵn test runner, assertion, mocking và đo coverage.",
        keyPoints: [
            "Cấu trúc AAA rõ ràng: Arrange (chuẩn bị) → Act (thực thi) → Assert (expect)",
            "Mock API hoặc module bằng jest.fn() / jest.mock() để test độc lập không cần mạng",
            "Chạy chế độ watch (npm test -- --watch) khi phát triển để bắt lỗi ngay"
        ],
        whenToUse: "Unit test logic nghiệp vụ, tiện ích thuần, API Node.js và component React/TS.",
        pitfalls: [
            "Lạm dụng snapshot test quá lớn khiến ai cũng bấm update mà không đọc diff",
            "Test chi tiết cài đặt nội bộ thay vì hành vi đầu ra mong đợi"
        ],
        snippet: {
            lang: "js",
            title: "Unit test tối giản với Jest",
            code: "import { sum } from './math';\n\ntest('cộng hai số dương', () => {\n  expect(sum(2, 3)).toBe(5);\n});"
        }
    },

    "selenium": {
        tldr: "Bộ công cụ tự động hóa trình duyệt thật (Chrome/Firefox/Safari) giúp kiểm thử E2E giao diện web đa nền tảng.",
        keyPoints: [
            "Hỗ trợ nhiều ngôn ngữ (Python, Java, JS, C#) thông qua chuẩn WebDriver",
            "Mô phỏng thao tác người dùng thật: mở trang, nhập form, click nút, xác minh kết quả",
            "Dùng Explicit Wait (WebDriverWait) thay cho sleep cứng để giảm test chập chờn (flaky)"
        ],
        whenToUse: "Kiểm thử luồng nghiệp vụ quan trọng (đăng nhập, thanh toán) trên nhiều trình duyệt.",
        pitfalls: [
            "Chạy quá nhiều E2E test chậm thay vì đặt phần lớn ở Unit/Integration test",
            "Dựa vào CSS selector giòn dễ gãy khi đổi giao diện (ưu tiên data-testid/role)"
        ],
        snippet: {
            lang: "python",
            title: "Kiểm tra tiêu đề trang bằng Selenium",
            code: "from selenium import webdriver\nwith webdriver.Chrome() as driver:\n    driver.get('https://example.com')\n    assert 'Example' in driver.title"
        }
    },

    // --- CHƯƠNG 8: CYBERSECURITY (3 mục) ---
    "owasp": {
        tldr: "Tổ chức cộng đồng phát hành chuẩn bảo mật ứng dụng web uy tín nhất — nổi tiếng với danh sách rủi ro OWASP Top 10.",
        keyPoints: [
            "Nhóm lỗi kinh điển: Broken Access Control, Injection (SQLi/XSS), Cryptographic Failures",
            "Nguyên tắc vàng: validate input ở server, escape output HTML, parameterized query SQL",
            "Bổ sung các security header (CSP, X-Content-Type-Options, HSTS) và quản lý quyền chặt"
        ],
        whenToUse: "Rà soát bảo mật trước khi release web/API hoặc khi review Pull Request nhạy cảm.",
        pitfalls: [
            "Chỉ kiểm tra phân quyền ở frontend (ẩn nút bấm) mà không chặn ở backend",
            "Lưu mật khẩu dạng plain text hoặc MD5 thay vì bcrypt/Argon2"
        ],
        snippet: {
            lang: "text",
            title: "Checklist phòng thủ nhanh trước khi deploy",
            code: "[x] Parameterized query cho mọi truy vấn SQL (chống SQLi)\n[x] Escape HTML trước khi render dữ liệu người dùng (chống XSS)\n[x] Kiểm tra quyền sở hữu tài nguyên ở API (chống IDOR)\n[x] Hash mật khẩu bằng Argon2/bcrypt & bật HTTPS"
        }
    },

    "kali-linux": {
        tldr: "Bản phân phối Linux dựa trên Debian đóng gói sẵn hàng trăm công cụ kiểm thử xâm nhập (pentest) và điều tra số.",
        keyPoints: [
            "Tích hợp sẵn công cụ trinh sát (nmap), kiểm thử web (Burp Suite, sqlmap), mật khẩu (john)",
            "Chạy an toàn trong máy ảo (VM/Docker) hoặc môi trường lab tách biệt",
            "Nền tảng quan trọng là nắm vững Linux, mạng TCP/IP và HTTP trước khi học công cụ"
        ],
        whenToUse: "Học bảo mật thực hành trên nền tảng hợp pháp (TryHackMe, Hack The Box, lab riêng).",
        pitfalls: [
            "Quét hoặc tấn công hệ thống không có sự cho phép bằng văn bản (vi phạm pháp luật)",
            "Dùng Kali Linux làm hệ điều hành chính hằng ngày thay vì Ubuntu/Fedora/macOS"
        ],
        snippet: {
            lang: "sh",
            title: "Quét cổng trên máy lab nội bộ (localhost)",
            code: "nmap -sV -p 80,443,3000 127.0.0.1\n# Chỉ thực hiện trên máy cá nhân hoặc hệ thống được cấp phép"
        }
    },

    "wireshark": {
        tldr: "Trình bắt và phân tích gói tin mạng (packet sniffer) trực quan, soi chi tiết từng lớp TCP/IP, DNS, TLS và HTTP.",
        keyPoints: [
            "Dùng Display Filter để lọc nhanh lưu lượng: http, dns, tcp.port == 443, ip.addr == ...",
            "Tính năng Follow → TCP Stream ghép trọn hội thoại giữa client và server",
            "Giúp xác định rõ lỗi do DNS, bắt tay TLS, timeout mạng hay phản hồi sai từ ứng dụng"
        ],
        whenToUse: "Debug giao thức mạng tầng thấp, sự cố mất gói, chậm kết nối hoặc học TCP/IP.",
        pitfalls: [
            "Quên bật bộ lọc khiến màn hình ngập hàng nghìn gói tin nhiễu khó đọc",
            "Bắt gói tin mạng công cộng không được phép hoặc chia sẻ file .pcap lộ token"
        ],
        snippet: {
            lang: "text",
            title: "Display filter Wireshark hay dùng",
            code: "dns                          # xem mọi truy vấn phân giải tên miền\nhttp.request.method == \"GET\" # lọc riêng HTTP GET\ntcp.port == 3000 && tcp.flags.syn == 1  # bắt tay mở kết nối"
        }
    },

    // --- CHƯƠNG 9: AI TOOLS (5 mục) ---
    "chatgpt": {
        tldr: "Trợ lý AI hội thoại đa năng của OpenAI, hỗ trợ giải thích kiến thức, viết code, debug, tạo test và tự động hóa công việc.",
        keyPoints: [
            "Prompt rõ 4 phần: Vai trò + Bối cảnh/Code lỗi + Yêu cầu cụ thể + Định dạng đầu ra",
            "Hữu ích nhất khi nhờ giải thích từng dòng lỗi, so sánh phương án hoặc sinh test case",
            "Luôn đọc hiểu và chạy kiểm thử lại — AI có thể tự tin đưa ra API không tồn tại"
        ],
        whenToUse: "Học khái niệm mới, gỡ bí khi debug, phác thảo cấu trúc code và tài liệu.",
        pitfalls: [
            "Copy–paste code AI sinh thẳng vào production mà không chạy test hay kiểm tra bảo mật",
            "Dán secret, token, khóa API hoặc dữ liệu khách hàng thật vào cuộc trò chuyện"
        ],
        snippet: {
            lang: "text",
            title: "Mẫu prompt debug súc tích",
            code: "Ngữ cảnh: Node.js 22, Express 4.\nLỗi: [dán thông báo lỗi đầy đủ].\nCode liên quan: [chỉ dán hàm lỗi].\nYêu cầu: Giải thích nguyên nhân gốc trong 3 ý và đề xuất diff tối thiểu."
        }
    },

    "claude": {
        tldr: "Trợ lý AI của Anthropic nổi bật ở khả năng suy luận chặt chẽ, đọc tài liệu/mã nguồn dài và refactor cẩn trọng.",
        keyPoints: [
            "Cửa sổ ngữ cảnh lớn, giữ nhất quán tốt khi đọc nhiều file liên kết với nhau",
            "Rất mạnh trong việc review kiến trúc, phát hiện edge-case và giải thích mạch lạc",
            "Kết hợp tốt với công cụ agentic/IDE để lập kế hoạch trước khi sửa nhiều file"
        ],
        whenToUse: "Đọc hiểu codebase lớn, thiết kế kiến trúc, review PR và viết tài liệu kỹ thuật.",
        pitfalls: [
            "Đưa cả vấn đề lẫn mong muốn quá mơ hồ khiến AI sửa vượt phạm vi cần thiết",
            "Tin tuyệt đối kết luận review mà không kiểm tra thực tế bằng compiler/test"
        ],
        snippet: {
            lang: "text",
            title: "Mẫu prompt review code hiệu quả",
            code: "Hãy review diff sau theo 3 tiêu chí: (1) lỗi logic/edge-case,\n(2) bảo mật & hiệu năng, (3) chỗ đơn giản hóa được.\nChỉ nêu vấn đề có thật kèm dòng code cụ thể."
        }
    },

    "gemini": {
        tldr: "Trợ lý AI đa phương thức của Google hiểu mượt văn bản, ảnh chụp màn hình lỗi, PDF, audio/video và hệ Google Workspace.",
        keyPoints: [
            "Hữu ích khi chụp trực tiếp lỗi giao diện/sơ đồ kiến trúc để hỏi cách khắc phục",
            "Tích hợp sâu với Docs, Sheets, Gmail, Drive và Android",
            "Khi cần kiểm soát tham số mô hình hoặc nhúng API, chuyển sang Google AI Studio"
        ],
        whenToUse: "Phân tích tài liệu đa phương thức (ảnh UI, sơ đồ, PDF), nghiên cứu và lập trình.",
        pitfalls: [
            "Dùng giao diện chat thông thường cho tác vụ cần đầu ra JSON chuẩn lập trình (nên dùng API)",
            "Không đối chiếu lại số liệu hoặc phiên bản thư viện mới nhất"
        ],
        snippet: {
            lang: "text",
            title: "Mẹo dùng Gemini với ảnh chụp UI",
            code: "Đính kèm ảnh màn hình lỗi + mô tả ngắn:\n\"Khối card thứ 4 bị tràn viền ở viewport 1366×768.\nĐề xuất thay đổi CSS tối thiểu để vừa khung mà không mất khoảng thở.\""
        }
    },

    "perplexity": {
        tldr: "Công cụ tìm kiếm tổng hợp bằng AI theo thời gian thực, trả lời kèm trích dẫn nguồn web để dễ kiểm chứng.",
        keyPoints: [
            "Mỗi nhận định đều gắn liên kết nguồn — bấm thẳng về docs gốc kiểm tra nhanh",
            "Rất hợp tra cứu breaking change, release note, so sánh thư viện cập nhật mới nhất",
            "Đặt câu hỏi kèm năm hoặc phiên bản cụ thể (ví dụ 'Next.js App Router 2026')"
        ],
        whenToUse: "Tìm thông tin mới, khảo sát công nghệ, xác minh cú pháp/bản vá bảo mật.",
        pitfalls: [
            "Chỉ đọc phần tóm tắt mà không mở nguồn chính thức (MDN/GitHub/docs) xác nhận",
            "Dùng thay cho IDE khi cần phân tích sâu mã nguồn nội bộ dự án"
        ],
        snippet: {
            lang: "text",
            title: "Mẫu câu truy vấn rõ nguồn",
            code: "So sánh Node.js built-in test runner vs Jest năm 2026.\nChỉ trích dẫn từ tài liệu chính thức nodejs.org và jestjs.io."
        }
    },

    "google-ai-studio": {
        tldr: "Bàn làm việc web cho lập trình viên để thử nghiệm prompt, chọn model Gemini, cấu hình JSON schema và lấy mã gọi API.",
        keyPoints: [
            "Thử nghiệm system instructions, temperature và structured output trực tiếp trên trình duyệt",
            "Xuất sẵn snippet code Python/TypeScript/cURL để tích hợp thẳng vào ứng dụng",
            "Quản lý API key riêng cho dev và production (không commit key lên Git)"
        ],
        whenToUse: "Xây tính năng AI thật trong app (tóm tắt, trích xuất JSON, chatbot, phân loại).",
        pitfalls: [
            "Gọi API Gemini trực tiếp từ code frontend lộ API key (nên đi qua backend proxy)",
            "Bỏ qua giới hạn tốc độ (rate limit) và xử lý lỗi retry khi đưa lên production"
        ],
        snippet: {
            lang: "js",
            title: "Gọi Gemini API phía server (TS/JS)",
            code: "import { GoogleGenAI } from '@google/genai';\nconst ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });\nconst res = await ai.models.generateContent({\n  model: 'gemini-2.5-flash',\n  contents: 'Tóm tắt HTTP status 401 vs 403 trong 2 dòng.'\n});\nconsole.log(res.text);"
        }
    },

    // --- CHƯƠNG 10: IDE & TOOLS (16 mục) ---
    "vscode": {
        tldr: "Trình soạn thảo mã nguồn miễn phí, nhẹ và phổ biến nhất nhờ hệ sinh thái extension khổng lồ cho hầu hết ngôn ngữ.",
        keyPoints: [
            "Làm chủ 3 phím tắt vàng: Ctrl/Cmd+P (mở file), Ctrl/Cmd+Shift+P (command palette), Ctrl/Cmd+D (đa con trỏ)",
            "Hỗ trợ Git diff, terminal tích hợp, Dev Containers, Remote SSH và debugger",
            "Lưu cấu hình dùng chung cho nhóm bằng .vscode/settings.json & extensions.json"
        ],
        whenToUse: "Lựa chọn mặc định tuyệt vời cho Web (HTML/CSS/JS/TS), Python, Go, Docker và người mới.",
        pitfalls: [
            "Cài hàng chục extension trùng chức năng khiến editor nặng và xung đột format",
            "Chỉnh tay thay vì bật Format on Save (Prettier/ESLint) thống nhất"
        ],
        snippet: {
            lang: "json",
            title: ".vscode/settings.json gọn sạch",
            code: "{\n  \"editor.formatOnSave\": true,\n  \"editor.tabSize\": 2,\n  \"files.trimTrailingWhitespace\": true\n}"
        }
    },

    "vscodium": {
        tldr: "Bản build mã nguồn mở hoàn toàn (giấy phép MIT) của VS Code, loại bỏ phần telemetry theo dõi và branding Microsoft.",
        keyPoints: [
            "Trải nghiệm, phím tắt và settings gần như giống hệt 100% VS Code",
            "Dùng kho extension mở Open VSX thay cho Microsoft Marketplace",
            "Phù hợp môi trường doanh nghiệp/Linux ưu tiên mã nguồn mở thuần và quyền riêng tư"
        ],
        whenToUse: "Bạn thích VS Code nhưng muốn bản FOSS sạch telemetry.",
        pitfalls: [
            "Một số extension độc quyền (Remote SSH, Pylance, C# Dev Kit) không có sẵn trên Open VSX",
            "Nhớ kiểm tra tương thích trước nếu cả nhóm phụ thuộc vào extension riêng của Microsoft"
        ],
        snippet: {
            lang: "sh",
            title: "Cài extension qua CLI (codium)",
            code: "codium --list-extensions\ncodium --install-extension esbenp.prettier-vscode"
        }
    },

    "cursor": {
        tldr: "Trình soạn thảo xây trên nền VS Code tích hợp AI sâu, lập chỉ mục (index) toàn bộ dự án để sửa nhiều file theo ngữ cảnh.",
        keyPoints: [
            "Giữ nguyên phím tắt và extension VS Code, chuyển sang gần như không tốn thời gian làm quen",
            "Nổi bật ở gợi ý Tab dự đoán thay đổi tiếp theo và chat/agent hiểu cấu trúc repo",
            "Rà soát kỹ diff từng dòng trước khi nhấn Accept để tránh sinh code thừa/sai"
        ],
        whenToUse: "Lập trình viên muốn tăng tốc đọc repo, viết boilerplate và refactor đa file.",
        pitfalls: [
            "Phụ thuộc hoàn toàn vào AI làm giảm khả năng tự đọc hiểu lỗi và tư duy thuật toán",
            "Quên file .cursorignore để chặn AI đọc file chứa khóa bí mật (.env)"
        ],
        snippet: {
            lang: "text",
            title: "Mẫu quy tắc ngắn cho .cursorignore",
            code: ".env\n.env.*\n*.pem\nnode_modules/\ndist/"
        }
    },

    "visual-studio": {
        tldr: "IDE đầy đủ của Microsoft (khác với VS Code) chuyên sâu cho hệ sinh thái .NET, C#, C++ và ứng dụng Windows.",
        keyPoints: [
            "Có sẵn trình biên dịch, profiler, debugger trực quan và công cụ thiết kế giao diện desktop",
            "Quản lý solution (.sln) và nhiều project (.csproj) phức tạp cực mượt",
            "Bản Community miễn phí cho cá nhân, sinh viên và dự án mã nguồn mở"
        ],
        whenToUse: "Làm ASP.NET Core, WPF/MAUI, C++ Windows hoặc game engine (Unity/Unreal).",
        pitfalls: [
            "Nhầm lẫn Visual Studio (IDE nặng chuyên .NET/C++) với VS Code (editor nhẹ đa ngôn ngữ)",
            "Cài toàn bộ workload khi mới bắt đầu chiếm hàng chục GB ổ cứng"
        ],
        snippet: {
            lang: "sh",
            title: "Phím tắt hữu ích & lệnh dotnet đi kèm",
            code: "# F5: Chạy kèm Debug | Ctrl+.: Quick Actions | Ctrl+K,D: Format\ndotnet build\ndotnet test"
        }
    },

    "sublime-text": {
        tldr: "Trình soạn thảo mã nguồn cực nhẹ, khởi động gần như tức thì và mở mượt các file văn bản/log rất lớn.",
        keyPoints: [
            "Tính năng Goto Anything (Ctrl/Cmd+P) và đa con trỏ (Ctrl/Cmd+D) rất nhanh",
            "Tiêu thụ RAM rất thấp so với các IDE/editor chạy Electron",
            "Có thể mở rộng bằng Package Control cho syntax, build script và Git"
        ],
        whenToUse: "Sửa nhanh file cấu hình, script, ghi chú code hoặc duyệt file log hàng chục MB.",
        pitfalls: [
            "Ít tính năng IDE tích hợp sẵn (refactoring sâu, debug phức tạp) hơn JetBrains/VS Code",
            "Bản quyền thương mại cần mua license nếu dùng lâu dài cho công việc"
        ],
        snippet: {
            lang: "text",
            title: "3 phím tắt đặc trưng của Sublime",
            code: "Ctrl/Cmd + P       → Goto Anything (nhảy tới file / @hàm / :dòng)\nCtrl/Cmd + Shift+P → Command Palette\nCtrl/Cmd + D       → Chọn thêm lần xuất hiện tiếp theo"
        }
    },

    "intellij-idea": {
        tldr: "IDE tiêu chuẩn vàng của JetBrains cho Java/Kotlin/JVM, nổi bật ở khả năng hiểu ngữ nghĩa code, refactoring và debug sâu.",
        keyPoints: [
            "Tự phân tích lỗi kiểu, cảnh báo bug tiềm ẩn, gợi ý code và đổi tên/tách hàm cực an toàn",
            "Tích hợp mượt Maven/Gradle, JUnit, Git diff trực quan và database tools (bản Ultimate)",
            "Bản Community hoàn toàn miễn phí cho Java/Kotlin cốt lõi"
        ],
        whenToUse: "Dự án Java/Kotlin backend, Spring Boot, Maven/Gradle quy mô vừa đến lớn.",
        pitfalls: [
            "Ngốn nhiều RAM (nên cấu hình máy tối thiểu 16GB RAM khi chạy kèm Docker)",
            "Không quen phím tắt Search Everywhere (nhấn Shift 2 lần) nên thao tác chậm"
        ],
        snippet: {
            lang: "text",
            title: "Phím tắt vàng hệ JetBrains",
            code: "Shift + Shift    → Search Everywhere (tìm file, class, lệnh)\nAlt/Opt + Enter  → Quick-fix & tự động import\nCtrl/Cmd + Alt+L → Format toàn bộ file"
        }
    },

    "pycharm": {
        tldr: "IDE chuyên dụng của JetBrains cho Python, mạnh về quản lý virtualenv, debug từng bước và hỗ trợ dữ liệu/web.",
        keyPoints: [
            "Tự động phát hiện/tạo môi trường ảo (venv, Conda, Poetry, uv) cho từng project",
            "Debugger đồ họa xem rõ biến, stack frame và biểu thức điều kiện",
            "Chạy test pytest/unittest và xem diff Git rất trực quan"
        ],
        whenToUse: "Dự án Python có cấu trúc rõ (FastAPI/Django), khoa học dữ liệu hoặc script lớn.",
        pitfalls: [
            "Chọn sai Python Interpreter ở góc dưới phải khiến báo đỏ import dù đã cài",
            "Nặng hơn VS Code nếu chỉ cần sửa nhanh 1 script Python ngắn"
        ],
        snippet: {
            lang: "sh",
            title: "Tạo venv chuẩn trước khi mở PyCharm",
            code: "python3 -m venv .venv\nsource .venv/bin/activate   # Windows: .venv\\Scripts\\activate\npip install -r requirements.txt"
        }
    },

    "webstorm": {
        tldr: "IDE chuyên dụng của JetBrains cho hệ sinh thái JavaScript, TypeScript, React, Vue, Angular và Node.js.",
        keyPoints: [
            "Hiểu sâu cấu trúc dự án web ngay khi mở — ít phải tự cài và cấu hình nhiều plugin",
            "Refactoring đổi tên/di chuyển file tự cập nhật toàn bộ đường dẫn import/export",
            "Tích hợp sẵn Jest/Vitest runner, HTTP client và công cụ merge Git 3 chiều rất tốt"
        ],
        whenToUse: "Dự án Frontend/Fullstack TS lớn cần refactoring và debug đáng tin cậy.",
        pitfalls: [
            "Nặng RAM hơn VS Code trên máy cấu hình thấp",
            "Cần kiểm tra lại điều khoản bản quyền (hiện miễn phí cho mục đích phi thương mại)"
        ],
        snippet: {
            lang: "text",
            title: "Thao tác tăng tốc trong WebStorm",
            code: "Shift + Shift → Tìm nhanh component/route/script npm\nShift + F6    → Rename symbol an toàn xuyên toàn bộ repo\nCtrl/Cmd + E  → Mở lại nhanh các file vừa xem"
        }
    },

    "clion": {
        tldr: "IDE đa nền tảng của JetBrains cho C và C++, tích hợp sâu CMake, trình gỡ lỗi GDB/LLDB và phân tích lỗi bộ nhớ.",
        keyPoints: [
            "Phân tích tĩnh mạnh (clang-tidy) phát hiện sớm rò rỉ bộ nhớ, uninitialized variable",
            "Tích hợp Valgrind/Sanitizers để soi lỗi vùng nhớ trực quan ngay trong IDE",
            "Quản lý tự động các target build/run/test với CMake hoặc Makefile"
        ],
        whenToUse: "Học/làm C và C++ đa nền tảng, lập trình nhúng hoặc hệ thống phức tạp.",
        pitfalls: [
            "Quên cài toolchain hệ thống (gcc/clang, cmake, gdb) trước khi cấu hình",
            "Chỉnh file CMakeLists.txt mà chưa Reload CMake Project"
        ],
        snippet: {
            lang: "cmake",
            title: "CMakeLists.txt tối giản cho CLion",
            code: "cmake_minimum_required(VERSION 3.20)\nproject(hosheno_cpp LANGUAGES CXX)\nset(CMAKE_CXX_STANDARD 17)\nadd_executable(app main.cpp)"
        }
    },

    "rider": {
        tldr: "IDE đa nền tảng nhanh và hiện đại của JetBrains cho C#/.NET và phát triển game Unity, Unreal, Godot.",
        keyPoints: [
            "Chạy mượt trên cả macOS và Linux (lựa chọn thay thế sáng giá cho Visual Studio)",
            "Phân tích mã nguồn ReSharper tích hợp sẵn: gợi ý tối ưu, đổi tên & bắt cảnh báo tức thì",
            "Kết nối sâu với Unity/Unreal Editor để debug, xem asset và cảnh báo hiệu năng"
        ],
        whenToUse: "Phát triển .NET đa nền tảng hoặc làm game C#/C++ với Unity, Unreal, Godot.",
        pitfalls: [
            "Cần cài sẵn .NET SDK đúng phiên bản khớp với target của dự án",
            "Tốn thời gian index lần đầu với project game lớn"
        ],
        snippet: {
            lang: "sh",
            title: "Kiểm tra SDK trước khi mở Rider",
            code: "dotnet --info\ndotnet restore && dotnet build"
        }
    },

    "goland": {
        tldr: "IDE chuyên sâu của JetBrains dành riêng cho Go (Golang) với refactoring, debug và phân tích concurrency thông minh.",
        keyPoints: [
            "Bắt sớm lỗi quên xử lý error, race condition, interface implementation và struct tag",
            "Tích hợp trình chạy go test, benchmark và profiler pprof trực quan",
            "Tự động điền import/module khi làm việc với go.mod và nhiều workspace"
        ],
        whenToUse: "Dự án Go microservices, CLI hoặc hệ thống hạ tầng lớn.",
        pitfalls: [
            "Không cấu hình đúng GOROOT / GOPATH khi máy cài nhiều phiên bản Go",
            "Bỏ qua cờ -race khi chạy kiểm thử code dùng goroutine"
        ],
        snippet: {
            lang: "sh",
            title: "Chạy test kèm kiểm tra race condition",
            code: "go test -race ./...\ngo vet ./..."
        }
    },

    "rubymine": {
        tldr: "IDE của JetBrains chuyên cho Ruby và Ruby on Rails, hiểu rõ các quy ước động (metaprogramming/MVC) của Rails.",
        keyPoints: [
            "Nhảy nhanh giữa Model ↔ Controller ↔ View ↔ Route ↔ Spec trong dự án Rails",
            "Tích hợp sẵn RSpec/Minitest, Bundler, Rake và Rails generator",
            "Debugger và phân tích code giúp hạn chế lỗi do ngôn ngữ động gây ra"
        ],
        whenToUse: "Dự án Ruby on Rails có quy mô lớn, nhiều model và team đông người.",
        pitfalls: [
            "Chưa trỏ đúng Ruby manager (rbenv/rvm/asdf) nên thiếu gem khi phân tích code",
            "Để quá nhiều thư mục log/tmp không exclude làm chậm tìm kiếm"
        ],
        snippet: {
            lang: "sh",
            title: "Kiểm tra môi trường Ruby & Rails",
            code: "ruby -v && bundle check\nbundle exec rspec"
        }
    },

    "rustrover": {
        tldr: "IDE chuyên dụng của JetBrains cho ngôn ngữ lập trình Rust, tích hợp Cargo, trình giải thích ownership/borrow checker và debug.",
        keyPoints: [
            "Hiển thị gợi ý kiểu nội tuyến (inlay hints) rõ ràng cho lifetime và kiểu phức tạp",
            "Tích hợp trực tiếp cargo check, clippy, rustfmt và trình chạy test ngay trong editor",
            "Giúp người mới làm quen với borrow checker trực quan hơn nhiều"
        ],
        whenToUse: "Lập trình Rust (CLI tốc độ cao, WebAssembly, backend Actix/Axum, hệ thống).",
        pitfalls: [
            "Tự động tải quá nhiều crate làm chậm index và tốn dung lượng thư mục target/",
            "Bỏ qua cảnh báo cargo clippy thay vì sửa thói quen viết code chuẩn Rust"
        ],
        snippet: {
            lang: "sh",
            title: "Bộ lệnh Cargo cốt lõi",
            code: "cargo run\ncargo clippy -- -D warnings\ncargo test"
        }
    },

    "notepadpp": {
        tldr: "Trình soạn thảo văn bản & mã nguồn siêu nhẹ, miễn phí, mã nguồn mở dành riêng cho Windows.",
        keyPoints: [
            "Khởi động tích tắc, ăn vài MB RAM, hỗ trợ highlight cú pháp hơn 70 ngôn ngữ",
            "Tìm/thay thế mạnh bằng Regular Expression (Regex) và chỉnh sửa chế độ cột (Alt+kéo)",
            "Có plugin hữu ích như Compare (so sánh file), JSON Viewer, XML Tools"
        ],
        whenToUse: "Sửa nhanh file .txt/.csv/.ini/.sql/HTML đơn lẻ hoặc xem log trên Windows.",
        pitfalls: [
            "Chỉ hỗ trợ chính thức trên Windows (macOS/Linux nên dùng Sublime/VS Code)",
            "Không phải IDE cho dự án nhiều file cần debug, IntelliSense hay build tự động"
        ],
        snippet: {
            lang: "text",
            title: "Thủ thuật Regex nhanh trong Find & Replace",
            code: "Find:    ^\\s*$\\r?\\n   (tìm dòng trống)\nReplace: (để trống)    → xóa toàn bộ dòng trống thừa"
        }
    },

    "postman": {
        tldr: "Công cụ trực quan để thiết kế, gửi request HTTP/REST/GraphQL, lưu collection và kiểm thử tự động API.",
        keyPoints: [
            "Tổ chức request theo Collection và tách biến môi trường (dev/staging/prod) bằng {{baseUrl}}",
            "Viết script test nhỏ sau response để kiểm tra status code, schema JSON và tự lưu token",
            "Chia sẻ collection cho frontend/backend/QA làm việc cùng 1 hợp đồng API"
        ],
        whenToUse: "Thử nghiệm endpoint backend khi frontend chưa làm xong hoặc debug lỗi API.",
        pitfalls: [
            "Hardcode URL localhost và token trực tiếp thay vì dùng Environment variable",
            "Sync collection công khai chứa bearer token/API key nhạy cảm lên workspace chung"
        ],
        snippet: {
            lang: "js",
            title: "Test script đơn giản trong tab Tests",
            code: "pm.test('Status là 200 OK', () => pm.response.to.have.status(200));\npm.test('Trả JSON hợp lệ', () => {\n  const body = pm.response.json();\n  pm.expect(body).to.have.property('id');\n});"
        }
    },

    "figma": {
        tldr: "Công cụ thiết kế giao diện UI/UX chạy trên nền web, hỗ trợ cộng tác thời gian thực và bàn giao thông số cho developer.",
        keyPoints: [
            "Nắm 3 khái niệm cốt lõi: Frame (khung màn hình), Auto Layout (giống Flexbox) và Component/Variants",
            "Dùng Design Tokens / Variables để đồng bộ màu sắc, spacing, typography giữa Figma và CSS",
            "Developer chỉ cần đọc kích thước, khoảng cách, font và xuất asset SVG/PNG trực tiếp"
        ],
        whenToUse: "Phác thảo wireframe, thiết kế UI web/app trước khi code, cộng tác với Designer.",
        pitfalls: [
            "Thiết kế bằng tọa độ cứng không dùng Auto Layout khiến UI vỡ khi dịch sang code responsive",
            "Xuất ảnh SVG/PNG quá nặng thay vì nén và tối ưu trước khi đưa vào assets/"
        ],
        snippet: {
            lang: "text",
            title: "Ánh xạ Figma → CSS nhanh",
            code: "Frame Auto Layout (Horizontal, Gap 12) → display: flex; gap: 12px;\nFill / Hug Contents                    → flex: 1 / width: fit-content;\nPadding 16, Corner radius 12           → padding: 16px; border-radius: 12px;"
        }
    }
};
