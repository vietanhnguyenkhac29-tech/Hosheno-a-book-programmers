const CACHE_NAME = 'hosheno-v1.1.0';

const PRECACHE_ASSETS = [
    './',
    './index.html',
    './style.css',
    './Book.js',
    './main.js',
    './data/resources.js',
    './data/handbook.js',
    './manifest.json',
    './assets/apple-touch-icon.png',
    './assets/icon-192.png',
    './assets/icon-512.png',
    './assets/Vscodium--Streamline-Simple-Icons.svg',
    './assets/angular-icon-svgrepo-com.svg',
    './assets/api-interface-svgrepo-com.svg',
    './assets/aws-svgrepo-com.svg',
    './assets/c--4.svg',
    './assets/c-1.svg',
    './assets/c-plus-plus.svg',
    './assets/chatgpt-icon.svg',
    './assets/claude-ai-icon.svg',
    './assets/clion-ide-icon.svg',
    './assets/computer-device-hardware-svgrepo-com.svg',
    './assets/css-3.svg',
    './assets/cursor-ai-code-icon.svg',
    './assets/docker-svgrepo-com.svg',
    './assets/favicon.svg',
    './assets/figma-svgrepo-com.svg',
    './assets/flutter-svgrepo-com.svg',
    './assets/git-svgrepo-com.svg',
    './assets/github-svgrepo-com.svg',
    './assets/go-svgrepo-com.svg',
    './assets/goland-ide-icon.svg',
    './assets/google-ai-studio-icon.svg',
    './assets/google-gemini-icon.svg',
    './assets/html-1.svg',
    './assets/icons8-notepad++.svg',
    './assets/intellij-idea-ide-icon.svg',
    './assets/internet-www-svgrepo-com.svg',
    './assets/java-svgrepo-com.svg',
    './assets/javascript-1.svg',
    './assets/jest-svgrepo-com.svg',
    './assets/kalilinux-svgrepo-com.svg',
    './assets/laptop-http-svgrepo-com.svg',
    './assets/linux-svgrepo-com.svg',
    './assets/mongodb-svgrepo-com.svg',
    './assets/mysql-icon.svg',
    './assets/nextjs-icon-svgrepo-com.svg',
    './assets/node-js-svgrepo-com.svg',
    './assets/owasp-svgrepo-com.svg',
    './assets/perplexity-ai-icon.svg',
    './assets/php-programming-language-icon.svg',
    './assets/postgresql-icon.svg',
    './assets/postman-icon-svgrepo-com.svg',
    './assets/pycharm-icon.svg',
    './assets/python-5.svg',
    './assets/react-svgrepo-com.svg',
    './assets/redis-svgrepo-com.svg',
    './assets/rider-ide-icon.svg',
    './assets/ruby-svgrepo-com.svg',
    './assets/rubymine-svgrepo-com.svg',
    './assets/rustrover-ide-icon.svg',
    './assets/sass-svgrepo-com.svg',
    './assets/selenium-svgrepo-com.svg',
    './assets/spring-boot-1.svg',
    './assets/sublime-text-icon.svg',
    './assets/swift-svgrepo-com.svg',
    './assets/tailwind-css-2.svg',
    './assets/typescript-2.svg',
    './assets/visual-studio-svgrepo-com.svg',
    './assets/vs-code-svgrepo-com.svg',
    './assets/vue-svgrepo-com.svg',
    './assets/webstorm-ide-icon.svg',
    './assets/wifi-svgrepo-com.svg',
    './assets/wireshark-svgrepo-com.svg'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(PRECACHE_ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        caches.match(request, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;

            return fetch(request)
                .then((response) => {
                    if (response && response.ok && response.type === 'basic') {
                        const copy = response.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() => {
                    if (request.mode === 'navigate') {
                        return caches.match('./index.html');
                    }
                    return new Response('Offline', {
                        status: 503,
                        statusText: 'Service Unavailable',
                        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
                    });
                });
        })
    );
});
