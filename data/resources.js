/**
 * Dữ liệu danh mục & tài nguyên lập trình của Hosheno.
 * Để đóng góp thêm công nghệ mới, chỉ cần thêm một object vào mảng `RESOURCES` bên dưới.
 */

const CATEGORIES = [
    { id: "basic knowledge", label: "Kiến thức nền tảng", icon: "globe" },
    { id: "frontend", label: "Frontend", icon: "laptop-code" },
    { id: "backend", label: "Backend", icon: "server" },
    { id: "database", label: "Database", icon: "database" },
    { id: "mobile", label: "Mobile", icon: "smartphone" },
    { id: "devops", label: "DevOps & Infra", icon: "settings" },
    { id: "testing", label: "Testing & QA", icon: "flask" },
    { id: "security", label: "Cybersecurity", icon: "shield" },
    { id: "ai", label: "AI Tools", icon: "bot" },
    { id: "ide", label: "IDE & Tools", icon: "wrench" }
];

const RESOURCES = [
    // --- BASIC KNOWLEDGE (Nền tảng) ---
    {
        name: "World Wide Web (WWW)",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/World_Wide_Web",
        desc: "Hệ thống thông tin toàn cầu gồm các trang web được liên kết qua Internet bằng siêu văn bản.",
        category: "basic knowledge",
        logoUrl: "assets/internet-www-svgrepo-com.svg"
    },
    {
        name: "Internet",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work",
        desc: "Mạng lưới kết nối hàng tỷ thiết bị trên toàn cầu, nền tảng cơ sở để truyền tải thông tin.",
        category: "basic knowledge",
        logoUrl: "assets/wifi-svgrepo-com.svg"
    },
    {
        name: "HTTP/HTTPS",
        url: "https://cystack.net/vi/blog/http-va-https-la-gi",
        desc: "Giao thức truyền tải siêu văn bản, quy định cách dữ liệu được gửi giữa trình duyệt và server.",
        category: "basic knowledge",
        logoUrl: "assets/laptop-http-svgrepo-com.svg"
    },
    {
        name: "API",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/API",
        desc: "Giao diện lập trình ứng dụng, cho phép các phần mềm tương tác và trao đổi dữ liệu với nhau.",
        category: "basic knowledge",
        logoUrl: "assets/api-interface-svgrepo-com.svg"
    },
    {
        name: "Computer Components",
        url: "https://vi.wikipedia.org/wiki/Ph%E1%BA%A7n_c%E1%BB%A9ng_m%C3%A1y_t%C3%ADnh#M%C3%A1y_t%C3%ADnh_c%C3%A1_nh%C3%A2n",
        desc: "Tổng quan về phần cứng máy tính (CPU, RAM, ổ cứng, GPU) giúp hiểu cách chương trình vận hành và tối ưu hiệu suất.",
        category: "basic knowledge",
        logoUrl: "assets/computer-device-hardware-svgrepo-com.svg"
    },

    // --- FRONTEND (Giao diện người dùng) ---
    {
        name: "HTML",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        desc: "Ngôn ngữ đánh dấu siêu văn bản, đóng vai trò cấu trúc nền tảng cho mọi trang web.",
        category: "frontend",
        logoUrl: "assets/html-1.svg"
    },
    {
        name: "CSS",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        desc: "Ngôn ngữ định kiểu dùng để thiết kế màu sắc, kiểu chữ và bố cục (layout) cho trang web.",
        category: "frontend",
        logoUrl: "assets/css-3.svg"
    },
    {
        name: "JavaScript",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        desc: "Ngôn ngữ lập trình cốt lõi tạo nên sự tương tác và xử lý logic phía trình duyệt.",
        category: "frontend",
        logoUrl: "assets/javascript-1.svg"
    },
    {
        name: "TypeScript",
        url: "https://www.typescriptlang.org/",
        desc: "Siêu tập của JavaScript bổ sung kiểu dữ liệu tĩnh (static typing), giúp code an toàn và dễ bảo trì.",
        category: "frontend",
        logoUrl: "assets/typescript-2.svg"
    },
    {
        name: "React.js",
        url: "https://react.dev/",
        desc: "Thư viện JavaScript của Meta dùng để xây dựng giao diện người dùng dựa trên component.",
        category: "frontend",
        logoUrl: "assets/react-svgrepo-com.svg"
    },
    {
        name: "Vue.js",
        url: "https://vuejs.org/",
        desc: "Framework JavaScript linh hoạt, gọn nhẹ với tài liệu hướng dẫn rõ ràng và thân thiện cho người mới.",
        category: "frontend",
        logoUrl: "assets/vue-svgrepo-com.svg"
    },
    {
        name: "Angular",
        url: "https://angular.dev/",
        desc: "Framework TypeScript toàn diện do Google phát triển, phù hợp cho ứng dụng web quy mô lớn.",
        category: "frontend",
        logoUrl: "assets/angular-icon-svgrepo-com.svg"
    },
    {
        name: "Tailwind CSS",
        url: "https://tailwindcss.com/",
        desc: "Utility-first CSS framework giúp xây dựng giao diện nhanh chóng bằng các class dựng sẵn.",
        category: "frontend",
        logoUrl: "assets/tailwind-css-2.svg"
    },
    {
        name: "Sass/SCSS",
        url: "https://sass-lang.com/",
        desc: "CSS preprocessor hỗ trợ biến, lồng selector và mixin giúp tổ chức stylesheet gọn gàng hơn.",
        category: "frontend",
        logoUrl: "assets/sass-svgrepo-com.svg"
    },
    {
        name: "Next.js",
        url: "https://nextjs.org/",
        desc: "React framework hỗ trợ SSR/SSG, định tuyến hiện đại và tối ưu SEO cho ứng dụng web.",
        category: "frontend",
        logoUrl: "assets/nextjs-icon-svgrepo-com.svg"
    },

    // --- BACKEND ---
    {
        name: "Java",
        url: "https://dev.java/",
        desc: "Ngôn ngữ hướng đối tượng ổn định, phổ biến cho hệ thống doanh nghiệp, backend và Android.",
        category: "backend",
        logoUrl: "assets/java-svgrepo-com.svg"
    },
    {
        name: "Spring Boot",
        url: "https://spring.io/projects/spring-boot/",
        desc: "Framework Java giúp xây dựng ứng dụng backend và microservices nhanh chóng, dễ cấu hình.",
        category: "backend",
        logoUrl: "assets/spring-boot-1.svg"
    },
    {
        name: "PHP",
        url: "https://www.php.net/",
        desc: "Ngôn ngữ kịch bản phía server phổ biến cho web, nền tảng của WordPress và Laravel.",
        category: "backend",
        logoUrl: "assets/php-programming-language-icon.svg"
    },
    {
        name: "Node.js",
        url: "https://nodejs.org/",
        desc: "Môi trường chạy JavaScript trên máy chủ (server-side), phù hợp cho API và ứng dụng thời gian thực.",
        category: "backend",
        logoUrl: "assets/node-js-svgrepo-com.svg"
    },
    {
        name: "Python",
        url: "https://www.python.org/",
        desc: "Ngôn ngữ có cú pháp rõ ràng, dễ học, phổ biến trong AI, khoa học dữ liệu và phát triển backend.",
        category: "backend",
        logoUrl: "assets/python-5.svg"
    },
    {
        name: "C++",
        url: "https://isocpp.org/",
        desc: "Ngôn ngữ hiệu năng cao, thường dùng cho game engine, hệ thống nhúng và hạ tầng phần mềm.",
        category: "backend",
        logoUrl: "assets/c-plus-plus.svg"
    },
    {
        name: "C Language",
        url: "https://en.cppreference.com/w/c",
        desc: "Ngôn ngữ lập trình thủ tục gọn nhẹ, nền tảng của hệ điều hành và khoa học máy tính.",
        category: "backend",
        logoUrl: "assets/c-1.svg"
    },
    {
        name: "C#",
        url: "https://learn.microsoft.com/dotnet/csharp/",
        desc: "Ngôn ngữ hướng đối tượng hiện đại của Microsoft, cốt lõi của nền tảng .NET.",
        category: "backend",
        logoUrl: "assets/c--4.svg"
    },
    {
        name: "Go (Golang)",
        url: "https://go.dev/",
        desc: "Ngôn ngữ biên dịch của Google, nổi bật về hiệu năng cao và xử lý đồng thời (concurrency).",
        category: "backend",
        logoUrl: "assets/go-svgrepo-com.svg"
    },
    {
        name: "Ruby",
        url: "https://www.ruby-lang.org/",
        desc: "Ngôn ngữ có cú pháp tự nhiên, dễ đọc, nổi tiếng qua framework web Ruby on Rails.",
        category: "backend",
        logoUrl: "assets/ruby-svgrepo-com.svg"
    },

    // --- DATABASE ---
    {
        name: "MySQL",
        url: "https://www.mysql.com/",
        desc: "Hệ quản trị CSDL quan hệ (RDBMS) mã nguồn mở phổ biến cho các ứng dụng web.",
        category: "database",
        logoUrl: "assets/mysql-icon.svg"
    },
    {
        name: "PostgreSQL",
        url: "https://www.postgresql.org/",
        desc: "Hệ quản trị CSDL quan hệ mã nguồn mở mạnh mẽ, tuân thủ chuẩn SQL và hỗ trợ tính năng nâng cao.",
        category: "database",
        logoUrl: "assets/postgresql-icon.svg"
    },
    {
        name: "MongoDB",
        url: "https://www.mongodb.com/",
        desc: "CSDL NoSQL lưu trữ dữ liệu dạng document (JSON/BSON), linh hoạt về schema và dễ mở rộng.",
        category: "database",
        logoUrl: "assets/mongodb-svgrepo-com.svg"
    },
    {
        name: "Redis",
        url: "https://redis.io/",
        desc: "Kho lưu trữ dữ liệu trên RAM tốc độ cao, thường dùng làm cache, session store và message broker.",
        category: "database",
        logoUrl: "assets/redis-svgrepo-com.svg"
    },

    // --- MOBILE ---
    {
        name: "React Native",
        url: "https://reactnative.dev/",
        desc: "Framework của Meta cho phép xây dựng ứng dụng iOS và Android bằng JavaScript/React.",
        category: "mobile",
        logoUrl: "assets/react-svgrepo-com.svg"
    },
    {
        name: "Swift",
        url: "https://developer.apple.com/swift/",
        desc: "Ngôn ngữ hiện đại của Apple dùng để phát triển ứng dụng cho iOS, macOS và hệ sinh thái Apple.",
        category: "mobile",
        logoUrl: "assets/swift-svgrepo-com.svg"
    },
    {
        name: "Flutter",
        url: "https://flutter.dev/",
        desc: "UI toolkit của Google dùng ngôn ngữ Dart để xây dựng ứng dụng đa nền tảng (mobile, web, desktop) từ một mã nguồn.",
        category: "mobile",
        logoUrl: "assets/flutter-svgrepo-com.svg"
    },

    // --- DEVOPS & INFRA ---
    {
        name: "Git",
        url: "https://git-scm.com/",
        desc: "Hệ thống quản lý phiên bản phân tán giúp theo dõi lịch sử thay đổi và cộng tác trên mã nguồn.",
        category: "devops",
        logoUrl: "assets/git-svgrepo-com.svg"
    },
    {
        name: "GitHub",
        url: "https://github.com/",
        desc: "Nền tảng lưu trữ mã nguồn Git, quản lý dự án và cộng tác phổ biến cho lập trình viên.",
        category: "devops",
        logoUrl: "assets/github-svgrepo-com.svg"
    },
    {
        name: "Docker",
        url: "https://www.docker.com/",
        desc: "Nền tảng container hóa giúp đóng gói và vận hành ứng dụng đồng nhất trên nhiều môi trường.",
        category: "devops",
        logoUrl: "assets/docker-svgrepo-com.svg"
    },
    {
        name: "Linux",
        url: "https://www.kernel.org/",
        desc: "Hệ điều hành mã nguồn mở ổn định, đóng vai trò nền tảng cho hầu hết máy chủ và hạ tầng cloud.",
        category: "devops",
        logoUrl: "assets/linux-svgrepo-com.svg"
    },
    {
        name: "AWS",
        url: "https://aws.amazon.com/",
        desc: "Nền tảng điện toán đám mây của Amazon cung cấp dịch vụ lưu trữ, máy chủ, mạng và AI.",
        category: "devops",
        logoUrl: "assets/aws-svgrepo-com.svg"
    },

    // --- TESTING & QA ---
    {
        name: "Jest",
        url: "https://jestjs.io/",
        desc: "Framework kiểm thử JavaScript/TypeScript phổ biến, dễ cấu hình với snapshot và mocking tích hợp.",
        category: "testing",
        logoUrl: "assets/jest-svgrepo-com.svg"
    },
    {
        name: "Selenium",
        url: "https://www.selenium.dev/",
        desc: "Bộ công cụ tự động hóa trình duyệt giúp kiểm thử E2E giao diện web trên nhiều nền tảng.",
        category: "testing",
        logoUrl: "assets/selenium-svgrepo-com.svg"
    },

    // --- CYBERSECURITY ---
    {
        name: "OWASP",
        url: "https://owasp.org/",
        desc: "Tổ chức phi lợi nhuận cung cấp chuẩn bảo mật ứng dụng web nổi tiếng như OWASP Top 10.",
        category: "security",
        logoUrl: "assets/owasp-svgrepo-com.svg"
    },
    {
        name: "Kali Linux",
        url: "https://www.kali.org/",
        desc: "Bản phân phối Linux chuyên dụng cho kiểm thử xâm nhập (pentest) và nghiên cứu bảo mật.",
        category: "security",
        logoUrl: "assets/kalilinux-svgrepo-com.svg"
    },
    {
        name: "Wireshark",
        url: "https://www.wireshark.org/",
        desc: "Công cụ phân tích gói tin mạng mã nguồn mở dùng để gỡ lỗi và kiểm tra lưu lượng mạng.",
        category: "security",
        logoUrl: "assets/wireshark-svgrepo-com.svg"
    },

    // --- AI ---
    {
        name: "ChatGPT",
        url: "https://chatgpt.com/",
        desc: "Trợ lý AI hội thoại của OpenAI hỗ trợ giải đáp kiến thức, viết nội dung và lập trình.",
        category: "ai",
        logoUrl: "assets/chatgpt-icon.svg"
    },
    {
        name: "Claude AI",
        url: "https://claude.ai/",
        desc: "Trợ lý AI của Anthropic nổi bật ở khả năng suy luận, đọc hiểu tài liệu dài và hỗ trợ viết code.",
        category: "ai",
        logoUrl: "assets/claude-ai-icon.svg"
    },
    {
        name: "Gemini",
        url: "https://gemini.google.com/",
        desc: "Trợ lý AI đa phương thức của Google trên nền web, hỗ trợ văn bản, hình ảnh và lập trình.",
        category: "ai",
        logoUrl: "assets/google-gemini-icon.svg"
    },
    {
        name: "Perplexity",
        url: "https://www.perplexity.ai/",
        desc: "Công cụ tìm kiếm và tổng hợp thông tin thời gian thực dựa trên AI, có trích dẫn nguồn.",
        category: "ai",
        logoUrl: "assets/perplexity-ai-icon.svg"
    },
    {
        name: "Google AI Studio",
        url: "https://aistudio.google.com/",
        desc: "Môi trường phát triển trên web cho phép thử nghiệm và xây dựng ứng dụng nhanh với các mô hình Gemini của Google.",
        category: "ai",
        logoUrl: "assets/google-ai-studio-icon.svg"
    },

    // --- IDE & TOOLS ---
    {
        name: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        desc: "Trình soạn thảo mã nguồn miễn phí, nhẹ và phổ biến với hệ sinh thái extension phong phú.",
        category: "ide",
        logoUrl: "assets/vs-code-svgrepo-com.svg"
    },
    {
        name: "VSCodium",
        url: "https://vscodium.com/",
        desc: "Bản build mã nguồn mở hoàn toàn của VS Code, loại bỏ telemetry theo dõi người dùng.",
        category: "ide",
        logoUrl: "assets/Vscodium--Streamline-Simple-Icons.svg"
    },
    {
        name: "Cursor AI",
        url: "https://cursor.com/",
        desc: "Trình soạn thảo mã nguồn tích hợp AI sâu, có khả năng hiểu ngữ cảnh toàn bộ dự án.",
        category: "ide",
        logoUrl: "assets/cursor-ai-code-icon.svg"
    },
    {
        name: "Visual Studio",
        url: "https://visualstudio.microsoft.com/",
        desc: "IDE đầy đủ tính năng của Microsoft dành cho phát triển ứng dụng .NET và C++.",
        category: "ide",
        logoUrl: "assets/visual-studio-svgrepo-com.svg"
    },
    {
        name: "Sublime Text",
        url: "https://www.sublimetext.com/",
        desc: "Trình soạn thảo mã nguồn gọn nhẹ, tốc độ khởi động và tìm kiếm tệp nhanh.",
        category: "ide",
        logoUrl: "assets/sublime-text-icon.svg"
    },
    {
        name: "IntelliJ IDEA",
        url: "https://www.jetbrains.com/idea/",
        desc: "IDE chuyên sâu của JetBrains dành cho Java, Kotlin và các ngôn ngữ trên nền tảng JVM.",
        category: "ide",
        logoUrl: "assets/intellij-idea-ide-icon.svg"
    },
    {
        name: "PyCharm",
        url: "https://www.jetbrains.com/pycharm/",
        desc: "IDE chuyên dụng của JetBrains dành cho Python, khoa học dữ liệu và phát triển web.",
        category: "ide",
        logoUrl: "assets/pycharm-icon.svg"
    },
    {
        name: "WebStorm",
        url: "https://www.jetbrains.com/webstorm/",
        desc: "IDE chuyên dụng của JetBrains cho phát triển web JavaScript và TypeScript.",
        category: "ide",
        logoUrl: "assets/webstorm-ide-icon.svg"
    },
    {
        name: "CLion",
        url: "https://www.jetbrains.com/clion/",
        desc: "IDE đa nền tảng của JetBrains dành cho lập trình C và C++.",
        category: "ide",
        logoUrl: "assets/clion-ide-icon.svg"
    },
    {
        name: "Rider",
        url: "https://www.jetbrains.com/rider/",
        desc: "IDE đa nền tảng của JetBrains dành cho .NET, C# và phát triển game với Unity/Unreal.",
        category: "ide",
        logoUrl: "assets/rider-ide-icon.svg"
    },
    {
        name: "GoLand",
        url: "https://www.jetbrains.com/go/",
        desc: "IDE chuyên dụng của JetBrains dành cho ngôn ngữ lập trình Go.",
        category: "ide",
        logoUrl: "assets/goland-ide-icon.svg"
    },
    {
        name: "RubyMine",
        url: "https://www.jetbrains.com/ruby/",
        desc: "IDE thông minh dành cho ngôn ngữ Ruby và framework Ruby on Rails, do JetBrains phát triển.",
        category: "ide",
        logoUrl: "assets/rubymine-svgrepo-com.svg"
    },
    {
        name: "RustRover",
        url: "https://www.jetbrains.com/rust/",
        desc: "IDE chuyên dụng cho ngôn ngữ lập trình Rust, được phát triển bởi JetBrains.",
        category: "ide",
        logoUrl: "assets/rustrover-ide-icon.svg"
    },
    {
        name: "Notepad++",
        url: "https://notepad-plus-plus.org/",
        desc: "Trình soạn thảo văn bản và mã nguồn gọn nhẹ, mã nguồn mở dành cho Windows.",
        category: "ide",
        logoUrl: "assets/icons8-notepad++.svg"
    },
    {
        name: "Postman",
        url: "https://www.postman.com/",
        desc: "Nền tảng hỗ trợ thiết kế, gửi yêu cầu và kiểm thử API một cách trực quan.",
        category: "ide",
        logoUrl: "assets/postman-icon-svgrepo-com.svg"
    },
    {
        name: "Figma",
        url: "https://www.figma.com/",
        desc: "Công cụ thiết kế giao diện UI/UX chạy trên trình duyệt, hỗ trợ cộng tác thời gian thực.",
        category: "ide",
        logoUrl: "assets/figma-svgrepo-com.svg"
    }
];
