/**
 * HOSHENO APP CONTROLLER
 * Render Mục lục & các trang tài nguyên từ `data/resources.js`,
 * xử lý Tìm kiếm / Lọc (bỏ dấu tiếng Việt & xếp hạng), Yêu thích (Bookmark),
 * Dark Mode và native <dialog> Modal.
 */

const BOOKMARKS_KEY = 'hosheno_bookmarks';
const THEME_KEY = 'hosheno_theme';
const ITEMS_PER_PAGE = 4;
const MAX_SEARCH_RESULTS = 12;

const FALLBACK_SVG =
    'data:image/svg+xml,' +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">' +
        '<rect width="40" height="40" rx="8" fill="#e2e8f0"/>' +
        '<text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" ' +
        'fill="#334155" font-family="sans-serif" font-size="12" font-weight="bold">Dev</text>' +
        '</svg>'
    );

let categoryPageMap = new Map();
let resourceLocationMap = new Map();
let bookmarksCache = null;

const escapeHTML = (value) =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const isSafeUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url.trim());

const normalizeText = (value) =>
    String(value ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase()
        .trim();

const getCategoryMeta = (id) =>
    CATEGORIES.find((c) => c.id === id) || { id, label: id, icon: 'list' };

function handleImageError(e) {
    const img = e.currentTarget;
    if (img && img.getAttribute('src') !== FALLBACK_SVG) {
        img.src = FALLBACK_SVG;
    }
}

function attachImageFallbacks(root) {
    if (!root) return;
    root.querySelectorAll('img').forEach((img) => {
        if (img.dataset.fallbackBound === '1') return;
        img.dataset.fallbackBound = '1';
        img.addEventListener('error', handleImageError, { once: true });
        if (img.complete && img.naturalWidth === 0 && img.getAttribute('src') !== FALLBACK_SVG) {
            img.src = FALLBACK_SVG;
        }
    });
}

// --- BOOKMARKS ---
function sanitizeBookmarks(raw) {
    if (!Array.isArray(raw)) return [];
    const validNames = new Set(RESOURCES.map((r) => r.name));
    const seen = new Set();
    const cleaned = [];
    raw.forEach((entry) => {
        if (typeof entry === 'string' && validNames.has(entry) && !seen.has(entry)) {
            seen.add(entry);
            cleaned.push(entry);
        }
    });
    return cleaned;
}

function getBookmarks() {
    if (bookmarksCache !== null) return [...bookmarksCache];
    try {
        const parsed = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]');
        bookmarksCache = sanitizeBookmarks(parsed);
    } catch (_) {
        bookmarksCache = [];
    }
    return [...bookmarksCache];
}

function saveBookmarks(list) {
    bookmarksCache = sanitizeBookmarks(list);
    try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarksCache));
    } catch (_) {}
}

function updateBookmarkUI(animatedName = null) {
    const bookmarks = getBookmarks();
    const countEl = document.getElementById('bookmarkCount');
    if (countEl) countEl.textContent = String(bookmarks.length);

    document.querySelectorAll('.bookmark-btn[data-bookmark-name]').forEach((btn) => {
        const name = btn.getAttribute('data-bookmark-name');
        const active = bookmarks.includes(name);
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.innerHTML = iconSVG(active ? 'bookmark-filled' : 'bookmark');
        btn.title = active ? 'Bỏ lưu' : 'Lưu tài nguyên';

        if (animatedName && name === animatedName) {
            btn.classList.remove('pop');
            void btn.offsetWidth;
            btn.classList.add('pop');
        }
    });
}

function toggleBookmark(name) {
    const list = getBookmarks();
    const idx = list.indexOf(name);
    if (idx === -1) list.push(name);
    else list.splice(idx, 1);
    saveBookmarks(list);
    updateBookmarkUI(name);
    renderBookmarksModal();
}

function renderBookmarksModal() {
    const container = document.getElementById('bookmarksList');
    if (!container) return;
    const bookmarks = getBookmarks();

    if (bookmarks.length === 0) {
        container.innerHTML = `<p class="search-empty">Bạn chưa lưu tài nguyên nào. Nhấn biểu tượng ${iconSVG('bookmark')} ở mỗi công nghệ để lưu lại!</p>`;
        return;
    }

    container.innerHTML = bookmarks
        .map((name) => {
            const item = RESOURCES.find((r) => r.name === name);
            if (!item) return '';
            const cat = getCategoryMeta(item.category);
            return `
            <div class="bookmark-row">
                <div class="bookmark-row-main" data-jump-resource="${escapeHTML(item.name)}">
                    <img src="${escapeHTML(item.logoUrl)}" alt="${escapeHTML(item.name)}" loading="lazy">
                    <div>
                        <strong>${escapeHTML(item.name)}</strong>
                        <span>${escapeHTML(cat.label)}</span>
                    </div>
                </div>
                <button type="button" class="bookmark-btn active" data-remove-bookmark="${escapeHTML(item.name)}" aria-label="Bỏ lưu ${escapeHTML(item.name)}">
                    ${iconSVG('trash')}
                </button>
            </div>`;
        })
        .join('');

    attachImageFallbacks(container);

    container.querySelectorAll('[data-jump-resource]').forEach((el) => {
        el.addEventListener('click', () => {
            closeAllModals();
            jumpToResource(el.getAttribute('data-jump-resource'));
        });
    });

    container.querySelectorAll('[data-remove-bookmark]').forEach((btn) => {
        btn.addEventListener('click', () => toggleBookmark(btn.getAttribute('data-remove-bookmark')));
    });
}

// --- BUILD BOOK PAGES ---
function buildContentFaces() {
    const faces = [{ type: 'toc', category: { id: 'toc', label: 'Mục lục', icon: 'list' } }];

    CATEGORIES.forEach((cat) => {
        const items = RESOURCES.filter((r) => r.category === cat.id);
        if (items.length === 0) return;
        const totalParts = Math.ceil(items.length / ITEMS_PER_PAGE);
        for (let i = 0; i < totalParts; i++) {
            faces.push({
                type: 'category',
                category: cat,
                part: i + 1,
                totalParts,
                items: items.slice(i * ITEMS_PER_PAGE, (i + 1) * ITEMS_PER_PAGE)
            });
        }
    });

    return faces;
}

function createResourceHTML(item) {
    const name = escapeHTML(item.name);
    const linkHTML = isSafeUrl(item.url)
        ? `<a href="${escapeHTML(item.url.trim())}" target="_blank" rel="noopener noreferrer">
                Truy cập ${iconSVG('external-link')}
            </a>`
        : '';

    return `
    <article class="resource-item" data-resource-name="${name}">
        <div class="resource-logo">
            <img src="${escapeHTML(item.logoUrl)}" alt="${name}" loading="lazy">
        </div>
        <div class="resource-info">
            <div class="resource-title-row">
                <h3>${name}</h3>
                <button type="button" class="bookmark-btn" data-bookmark-name="${name}" aria-label="Lưu ${name}" aria-pressed="false">
                    ${iconSVG('bookmark')}
                </button>
            </div>
            <p>${escapeHTML(item.desc)}</p>
            ${linkHTML}
        </div>
    </article>`;
}

function createFaceHTML(face, displayPageNum) {
    if (!face) {
        return `
        <div class="page-content intro-page">
            <h2>Ghi chú</h2>
            <p>Cảm ơn bạn đã đồng hành cùng <strong>Hosheno</strong>! Bạn có thể đóng góp thêm công nghệ hoặc tài liệu hữu ích trên GitHub.</p>
        </div>
        <div class="page-number">Trang ${displayPageNum}</div>`;
    }

    if (face.type === 'toc') {
        const rows = CATEGORIES.map((cat) => {
            const count = RESOURCES.filter((r) => r.category === cat.id).length;
            const info = categoryPageMap.get(cat.id);
            return `
            <button type="button" class="toc-item" data-toc-cat="${escapeHTML(cat.id)}">
                <span class="toc-item-left">
                    ${iconSVG(cat.icon)}
                    <span>${escapeHTML(cat.label)}</span>
                </span>
                <span class="toc-item-right">${count} mục · Tr. ${info ? info.displayPage : '?'}</span>
            </button>`;
        }).join('');

        return `
        <div class="page-content">
            <div class="page-header">
                <h2>${iconSVG('list')} Mục lục</h2>
                <span class="search-result-page">${RESOURCES.length} công nghệ</span>
            </div>
            <div class="toc-list">${rows}</div>
        </div>
        <div class="page-number">Mục lục</div>`;
    }

    const part = face.totalParts > 1 ? ` (${face.part}/${face.totalParts})` : '';
    return `
    <div class="page-content">
        <div class="page-header">
            <h2>${iconSVG(face.category.icon)} ${escapeHTML(face.category.label)}${part}</h2>
            <span class="search-result-page">Tr. ${displayPageNum}</span>
        </div>
        ${face.items.map(createResourceHTML).join('')}
    </div>
    <div class="page-number">Trang ${displayPageNum}</div>`;
}

function buildFaceAttrs(face, fallbackLabel) {
    if (!face) return `data-page-label="${escapeHTML(fallbackLabel)}"`;
    if (face.type === 'toc') return 'data-face-type="toc" data-page-label="Mục lục"';
    const label = escapeHTML(face.category.label);
    return `data-page-label="${label}" data-category-label="${label}" data-part="${face.part}" data-total-parts="${face.totalParts}"`;
}

function initBookContent() {
    const container = document.getElementById('dynamic-pages');
    if (!container) return;

    categoryPageMap = new Map();
    resourceLocationMap = new Map();
    const faces = buildContentFaces();

    faces.forEach((face, idx) => {
        const sheetNum = Math.floor(idx / 2) + 2;
        const pageId = `p${Math.floor(idx / 2) + 1}`;
        const side = idx % 2 === 0 ? 'front' : 'back';
        if (face.type === 'category') {
            if (!categoryPageMap.has(face.category.id)) {
                categoryPageMap.set(face.category.id, { pageId, side, sheetNum, displayPage: idx });
            }
            face.items.forEach((item) => {
                resourceLocationMap.set(item.name, { pageId, side, sheetNum, displayPage: idx });
            });
        }
    });

    let html = '';
    for (let i = 0; i < faces.length; i += 2) {
        const front = faces[i];
        const back = faces[i + 1] || null;
        html += `
        <div class="page" id="p${Math.floor(i / 2) + 1}">
            <div class="front" ${buildFaceAttrs(front, 'Mục lục')}>
                ${createFaceHTML(front, i)}
            </div>
            <div class="back" ${buildFaceAttrs(back, 'Ghi chú')}>
                ${createFaceHTML(back, i + 1)}
            </div>
        </div>`;
    }

    container.innerHTML = html;
    attachImageFallbacks(container);

    document.querySelector('#p0 > .front')?.setAttribute('data-page-label', 'Bìa trước');
    document.querySelector('#p0 > .back')?.setAttribute('data-page-label', 'Lời mở đầu');
    document.querySelector('#p-end > .front')?.setAttribute('data-page-label', 'Lời kết');
    document.querySelector('#p-end > .back')?.setAttribute('data-page-label', 'Bìa sau');

    container.querySelectorAll('[data-toc-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const info = categoryPageMap.get(btn.getAttribute('data-toc-cat'));
            if (info) jumpToFaceById(info.pageId, info.side);
        });
    });

    container.querySelectorAll('[data-bookmark-name]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark(btn.getAttribute('data-bookmark-name'));
        });
    });

    const resCount = document.getElementById('aboutResourceCount');
    const catCount = document.getElementById('aboutCategoryCount');
    if (resCount) resCount.textContent = String(RESOURCES.length);
    if (catCount) catCount.textContent = String(CATEGORIES.length);

    updateBookmarkUI();
    if (typeof refreshBookLogic === 'function') refreshBookLogic();
}

function jumpToResource(name) {
    const loc = resourceLocationMap.get(name);
    if (loc) jumpToSheet(loc.sheetNum, name);
}

function jumpToTOC() {
    const tocFace = document.querySelector('[data-face-type="toc"]');
    const page = tocFace?.closest('.page');
    if (page?.id) {
        const side = tocFace.classList.contains('back') ? 'back' : 'front';
        jumpToFaceById(page.id, side);
    }
}

// --- SEARCH & FILTER ---
function initSearchAndFilter() {
    const input = document.getElementById('searchInput');
    const clearBtn = document.getElementById('searchClearBtn');
    const filter = document.getElementById('categoryFilter');
    const results = document.getElementById('searchResults');
    if (!input || !filter || !results) return;

    CATEGORIES.forEach((cat) => {
        const opt = document.createElement('option');
        opt.value = cat.id;
        opt.textContent = cat.label;
        filter.appendChild(opt);
    });

    const searchIndex = RESOURCES.map((item, index) => {
        const cat = getCategoryMeta(item.category);
        return {
            item,
            cat,
            index,
            nameN: normalizeText(item.name),
            catLabelN: normalizeText(cat.label),
            catIdN: normalizeText(item.category),
            descN: normalizeText(item.desc)
        };
    });

    function syncClearBtn() {
        clearBtn?.classList.toggle('hidden', !input.value.trim());
    }

    function closeResults() {
        results.classList.add('hidden');
        input.setAttribute('aria-expanded', 'false');
    }

    function openResults() {
        results.classList.remove('hidden');
        input.setAttribute('aria-expanded', 'true');
    }

    function renderResults() {
        const query = normalizeText(input.value);
        const selectedCat = filter.value;
        syncClearBtn();

        if (!query && selectedCat === 'all') {
            closeResults();
            results.innerHTML = '';
            return;
        }

        const matched = [];
        for (const entry of searchIndex) {
            if (selectedCat !== 'all' && entry.item.category !== selectedCat) continue;
            if (!query) {
                matched.push({ ...entry, score: 0 });
                continue;
            }
            let score = -1;
            if (entry.nameN === query) score = 0;
            else if (entry.nameN.startsWith(query)) score = 1;
            else if (entry.nameN.includes(query)) score = 2;
            else if (entry.catLabelN.includes(query) || entry.catIdN.includes(query)) score = 3;
            else if (entry.descN.includes(query)) score = 4;
            if (score !== -1) matched.push({ ...entry, score });
        }

        matched.sort((a, b) => a.score - b.score || a.index - b.index);

        if (matched.length === 0) {
            results.innerHTML = `<div class="search-empty">Không tìm thấy công nghệ phù hợp với "${escapeHTML(input.value)}".</div>`;
        } else {
            const visible = matched.slice(0, MAX_SEARCH_RESULTS);
            const itemsHTML = visible
                .map(({ item, cat }) => {
                    const loc = resourceLocationMap.get(item.name);
                    return `
                    <button type="button" class="search-result-item" role="option" data-pick-resource="${escapeHTML(item.name)}">
                        <img src="${escapeHTML(item.logoUrl)}" alt="${escapeHTML(item.name)}" loading="lazy">
                        <div class="search-result-meta">
                            <strong>${escapeHTML(item.name)}</strong>
                            <span>${escapeHTML(cat.label)}</span>
                        </div>
                        <span class="search-result-page">Tr. ${loc ? loc.displayPage : '?'}</span>
                    </button>`;
                })
                .join('');

            const noteHTML =
                matched.length > MAX_SEARCH_RESULTS
                    ? `<div class="search-results-note" role="status">Hiển thị ${MAX_SEARCH_RESULTS} / ${matched.length} kết quả — gõ thêm từ khóa để thu hẹp</div>`
                    : '';

            results.innerHTML = itemsHTML + noteHTML;
            attachImageFallbacks(results);

            results.querySelectorAll('[data-pick-resource]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    closeResults();
                    input.value = '';
                    filter.value = 'all';
                    syncClearBtn();
                    jumpToResource(btn.getAttribute('data-pick-resource'));
                });
            });
        }

        openResults();
    }

    input.addEventListener('input', renderResults);
    input.addEventListener('focus', renderResults);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            e.preventDefault();
            closeResults();
        }
    });
    clearBtn?.addEventListener('click', () => {
        input.value = '';
        syncClearBtn();
        renderResults();
        input.focus();
    });
    filter.addEventListener('change', renderResults);

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.toolbar')) closeResults();
    });
}

// --- THEME ---
function initTheme() {
    const toggle = document.getElementById('themeToggle');
    try {
        if (localStorage.getItem(THEME_KEY) === 'dark') document.body.classList.add('dark-mode');
    } catch (_) {}

    const syncIcon = () => {
        if (!toggle) return;
        const dark = document.body.classList.contains('dark-mode');
        toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
        toggle.innerHTML = iconSVG(dark ? 'sun' : 'moon');
        toggle.title = dark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối';
    };

    syncIcon();
    toggle?.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        try {
            localStorage.setItem(THEME_KEY, document.body.classList.contains('dark-mode') ? 'dark' : 'light');
        } catch (_) {}
        syncIcon();
    });
}

// --- MODALS & NAV ---
function closeAllModals() {
    document.querySelectorAll('dialog.modal-dialog[open]').forEach((dialog) => {
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
    });
}

function openModal(id) {
    closeAllModals();
    const dialog = document.getElementById(id);
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
}

function initNavAndModals() {
    const nav = document.getElementById('mainNav');
    const mobileBtn = document.getElementById('mobileMenuBtn');

    mobileBtn?.addEventListener('click', () => {
        const isOpen = nav?.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.getElementById('logoHome')?.addEventListener('click', (e) => {
        e.preventDefault();
        closeBook();
        nav?.classList.remove('open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
    });

    document.querySelectorAll('[data-action]').forEach((el) => {
        el.addEventListener('click', () => {
            const action = el.getAttribute('data-action');
            nav?.classList.remove('open');
            mobileBtn?.setAttribute('aria-expanded', 'false');

            if (action === 'home') closeBook();
            else if (action === 'toc') jumpToTOC();
            else if (action === 'about') openModal('aboutModal');
            else if (action === 'bookmarks') {
                renderBookmarksModal();
                openModal('bookmarksModal');
            }
        });
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => btn.addEventListener('click', closeAllModals));
    document.querySelectorAll('dialog.modal-dialog').forEach((dialog) => {
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) dialog.close();
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initBookContent();
    initSearchAndFilter();
    initNavAndModals();
});
