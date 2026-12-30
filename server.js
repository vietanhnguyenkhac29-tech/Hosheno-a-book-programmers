'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const ASSETS_DIR = path.join(ROOT_DIR, 'assets');
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT) || 3000;

const ALLOWED_FILES = new Map([
    ['/', { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-cache' }],
    ['/index.html', { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-cache' }],
    ['/style.css', { file: 'style.css', type: 'text/css; charset=utf-8', cache: 'no-cache' }],
    ['/Book.js', { file: 'Book.js', type: 'application/javascript; charset=utf-8', cache: 'no-cache' }],
    ['/main.js', { file: 'main.js', type: 'application/javascript; charset=utf-8', cache: 'no-cache' }],
    ['/data/resources.js', { file: 'data/resources.js', type: 'application/javascript; charset=utf-8', cache: 'no-cache' }],
    ['/data/handbook.js', { file: 'data/handbook.js', type: 'application/javascript; charset=utf-8', cache: 'no-cache' }],
    ['/manifest.json', { file: 'manifest.json', type: 'application/manifest+json; charset=utf-8', cache: 'no-cache' }],
    ['/sw.js', { file: 'sw.js', type: 'application/javascript; charset=utf-8', cache: 'no-cache' }],
    ['/robots.txt', { file: 'robots.txt', type: 'text/plain; charset=utf-8', cache: 'public, max-age=3600' }],
    ['/sitemap.xml', { file: 'sitemap.xml', type: 'application/xml; charset=utf-8', cache: 'public, max-age=3600' }],
    ['/assets/apple-touch-icon.png', { file: 'assets/apple-touch-icon.png', type: 'image/png', cache: 'public, max-age=86400' }],
    ['/assets/icon-192.png', { file: 'assets/icon-192.png', type: 'image/png', cache: 'public, max-age=86400' }],
    ['/assets/icon-512.png', { file: 'assets/icon-512.png', type: 'image/png', cache: 'public, max-age=86400' }]
]);

const SAFE_SVG_PATTERN = /^\/assets\/([A-Za-z0-9._+-]+\.svg)$/;

const SECURITY_HEADERS = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

function sendError(res, status, message, extraHeaders = {}) {
    res.writeHead(status, {
        ...SECURITY_HEADERS,
        ...extraHeaders,
        'Content-Type': 'text/plain; charset=utf-8'
    });
    res.end(message);
}

function resolveAllowedFile(rawUrl) {
    let parsedUrl;
    try {
        parsedUrl = new URL(rawUrl, 'http://localhost');
    } catch {
        return { errorStatus: 400, errorMessage: '400 - Bad Request' };
    }

    let pathname;
    try {
        pathname = decodeURIComponent(parsedUrl.pathname);
    } catch {
        return { errorStatus: 400, errorMessage: '400 - Bad Request' };
    }

    // Reject obvious traversal or null bytes even before allowlist matching
    if (pathname.includes('\0') || pathname.includes('..') || pathname.includes('\\')) {
        return { errorStatus: 404, errorMessage: '404 - Không tìm thấy trang' };
    }

    const staticEntry = ALLOWED_FILES.get(pathname);
    if (staticEntry) {
        return {
            filePath: path.resolve(ROOT_DIR, staticEntry.file),
            contentType: staticEntry.type,
            cacheControl: staticEntry.cache
        };
    }

    const svgMatch = SAFE_SVG_PATTERN.exec(pathname);
    if (svgMatch) {
        const fileName = svgMatch[1];
        const resolved = path.resolve(ASSETS_DIR, fileName);
        if (resolved.startsWith(ASSETS_DIR + path.sep)) {
            return {
                filePath: resolved,
                contentType: 'image/svg+xml',
                cacheControl: 'public, max-age=3600'
            };
        }
    }

    return { errorStatus: 404, errorMessage: '404 - Không tìm thấy trang' };
}

const server = http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        sendError(res, 405, '405 - Method Not Allowed', { Allow: 'GET, HEAD' });
        return;
    }

    const target = resolveAllowedFile(req.url || '/');
    if (target.errorStatus) {
        sendError(res, target.errorStatus, target.errorMessage);
        return;
    }

    fs.stat(target.filePath, (statErr, stats) => {
        if (statErr || !stats.isFile()) {
            sendError(res, 404, '404 - Không tìm thấy trang');
            return;
        }

        const headers = {
            ...SECURITY_HEADERS,
            'Content-Type': target.contentType,
            'Content-Length': stats.size,
            'Cache-Control': target.cacheControl
        };

        res.writeHead(200, headers);
        if (req.method === 'HEAD') {
            res.end();
            return;
        }

        const stream = fs.createReadStream(target.filePath);
        stream.on('error', () => {
            if (!res.headersSent) {
                sendError(res, 500, '500 - Internal Server Error');
            } else {
                res.destroy();
            }
        });
        stream.pipe(res);
    });
});

server.listen(PORT, HOST, () => {
    console.log(`Server is running at http://${HOST}:${PORT}`);
});