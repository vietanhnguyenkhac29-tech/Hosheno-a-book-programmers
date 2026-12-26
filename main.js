/**
 * HOSHENO APP CONTROLLER
 * Render Mục lục & các trang tài nguyên từ `data/resources.js`,
 * xử lý Tìm kiếm / Lọc, Yêu thích (Bookmark), Dark Mode và Modal.
 */

const BOOKMARKS_KEY = 'hosheno_bookmarks';
const THEME_KEY = 'hosheno_theme';
const ITEMS_PER_PAGE = 5;

const FALLBACK_SVG =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='8' fill='%23e2e8f0'/%3E%3Ctext x='50%25' y='55%25' dominant-baseline='middle' text-anchor='middle' fill='%23334155' font-family='sans-serif' font-size='12' font-weight='bold'%3EDev%3C/text%3E%3C/svg%3E";

let categoryPageMap = new Map();
let resourceLocationMap = new Map();

const escapeHTML = (value) =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const getCategoryMeta = (id) =>
    CATEGORIES.find((c) => c.id === id) || { id, label: id, icon: 'fa-solid fa-folder' };

// --- BOOKMARKS ---
function getBookmarks() {
    try {
        const parsed = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
        return [];
    }
}

function saveBookmarks(list) {
    try { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(list)); } catch (_) {}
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
        btn.innerHTML = `<i class="fa-${active ? 'solid' : 'regular'} fa-bookmark" aria-hidden="true"></i>`;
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
        container.innerHTML = `<p class="search-empty">Bạn chưa lưu tài nguyên nào. Nhấn biểu tượng <i class="fa-regular fa-bookmark" aria-hidden="true"></i> ở mỗi công nghệ để lưu lại!</p>`;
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
                    <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
                </button>
            </div>`;
        })
        .join('');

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
    const faces = [{ type: 'toc', category: { id: 'toc', label: 'Mục lục', icon: 'fa-solid fa-list' } }];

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
    return `
    <article class="resource-item" data-resource-name="${name}">
        <div class="resource-logo">
            <img src="${escapeHTML(item.logoUrl)}" alt="${name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_SVG}'">
        </div>
        <div class="resource-info">
            <div class="resource-title-row">
                <h3>${name}</h3>
                <button type="button" class="bookmark-btn" data-bookmark-name="${name}" aria-label="Lưu ${name}" aria-pressed="false">
                    <i class="fa-regular fa-bookmark" aria-hidden="true"></i>
                </button>
            </div>
            <p>${escapeHTML(item.desc)}</p>
            <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">
                Truy cập <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
            </a>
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
                    <i class="${escapeHTML(cat.icon)}" aria-hidden="true"></i>
                    <span>${escapeHTML(cat.label)}</span>
                </span>
                <span class="toc-item-right">${count} mục · Tr. ${info ? info.displayPage : '?'}</span>
            </button>`;
        }).join('');

        return `
        <div class="page-content">
            <div class="page-header">
                <h2><i class="fa-solid fa-list" aria-hidden="true"></i> Mục lục</h2>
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
            <h2><i class="${escapeHTML(face.category.icon)}" aria-hidden="true"></i> ${escapeHTML(face.category.label)}${part}</h2>
            <span class="search-result-page">Tr. ${displayPageNum}</span>
        </div>
        ${face.items.map(createResourceHTML).join('')}
    </div>
    <div class="page-number">Trang ${displayPageNum}</div>`;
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
            <div class="front" data-page-label="${escapeHTML(front.type === 'toc' ? 'Mục lục' : front.category.label)}">
                ${createFaceHTML(front, i)}
            </div>
            <div class="back" data-page-label="${escapeHTML(back ? back.category.label : 'Ghi chú')}">
                ${createFaceHTML(back, i + 1)}
            </div>
        </div>`;
    }

    container.innerHTML = html;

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

    function syncClearBtn() {
        clearBtn?.classList.toggle('hidden', !input.value.trim());
    }

    function renderResults() {
        const query = input.value.trim().toLowerCase();
        const selectedCat = filter.value;
        syncClearBtn();

        if (!query && selectedCat === 'all') {
            results.classList.add('hidden');
            results.innerHTML = '';
            return;
        }

        const matched = RESOURCES.filter((item) => {
            const matchCat = selectedCat === 'all' || item.category === selectedCat;
            const matchText =
                !query ||
                item.name.toLowerCase().includes(query) ||
                item.desc.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query);
            return matchCat && matchText;
        });

        if (matched.length === 0) {
            results.innerHTML = `<div class="search-empty">Không tìm thấy công nghệ phù hợp với "${escapeHTML(input.value)}".</div>`;
        } else {
            results.innerHTML = matched
                .slice(0, 12)
                .map((item) => {
                    const cat = getCategoryMeta(item.category);
                    const loc = resourceLocationMap.get(item.name);
                    return `
                    <button type="button" class="search-result-item" data-pick-resource="${escapeHTML(item.name)}">
                        <img src="${escapeHTML(item.logoUrl)}" alt="${escapeHTML(item.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_SVG}'">
                        <div class="search-result-meta">
                            <strong>${escapeHTML(item.name)}</strong>
                            <span>${escapeHTML(cat.label)}</span>
                        </div>
                        <span class="search-result-page">Tr. ${loc ? loc.displayPage : '?'}</span>
                    </button>`;
                })
                .join('');

            results.querySelectorAll('[data-pick-resource]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    results.classList.add('hidden');
                    input.value = '';
                    filter.value = 'all';
                    syncClearBtn();
                    jumpToResource(btn.getAttribute('data-pick-resource'));
                });
            });
        }

        results.classList.remove('hidden');
    }

    input.addEventListener('input', renderResults);
    input.addEventListener('focus', renderResults);
    clearBtn?.addEventListener('click', () => {
        input.value = '';
        syncClearBtn();
        renderResults();
        input.focus();
    });
    filter.addEventListener('change', renderResults);

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.toolbar')) results.classList.add('hidden');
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
        toggle.innerHTML = `<i class="fa-solid fa-${dark ? 'sun' : 'moon'}" aria-hidden="true"></i>`;
        toggle.title = dark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối';
    };

    syncIcon();
    toggle?.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        try { localStorage.setItem(THEME_KEY, document.body.classList.contains('dark-mode') ? 'dark' : 'light'); } catch (_) {}
        syncIcon();
    });
}

// --- MODALS & NAV ---
const closeAllModals = () =>
    document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));

function openModal(id) {
    closeAllModals();
    document.getElementById(id)?.classList.remove('hidden');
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
            else if (action === 'toc') jumpToFaceById('p1', 'front');
            else if (action === 'about') openModal('aboutModal');
            else if (action === 'bookmarks') {
                renderBookmarksModal();
                openModal('bookmarksModal');
            }
        });
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => btn.addEventListener('click', closeAllModals));
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
        backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeAllModals(); });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initBookContent();
    initSearchAndFilter();
    initNavAndModals();
});
