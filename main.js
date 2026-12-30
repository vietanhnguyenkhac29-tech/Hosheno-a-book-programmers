/**
 * HOSHENO v1.0.2 — APP & UI CONTROLLER
 * - Dữ liệu lấy trực tiếp từ data/resources.js (CATEGORIES & RESOURCES)
 * - 100% offline-ready SVG icon sprite (không phụ thuộc CDN bên ngoài)
 * - Ẩn tuyệt đối badge số 0 của mục Yêu thích
 * - 8 chủ đề màu giấy đọc sách, mục lục theo chương, tìm kiếm & lọc tức thì
 */

const THEMES = [
    { id: 'light',    name: 'Sáng',      desc: 'Giấy trắng tinh',       bg: '#fdfbf7', ink: '#22262b', accent: '#b8422f', meta: '#eceae4' },
    { id: 'cream',    name: 'Giấy ấm',   desc: 'Kem dịu buổi chiều',    bg: '#fbf3e2', ink: '#35291e', accent: '#a64a22', meta: '#e5dccb' },
    { id: 'sepia',    name: 'Sepia',     desc: 'Sách cũ Kindle',        bg: '#f1e3c6', ink: '#3b2d1f', accent: '#8f471c', meta: '#cbb99a' },
    { id: 'sage',     name: 'Trà xanh',  desc: 'Bảo vệ mắt lâu',        bg: '#eaf2e6', ink: '#223127', accent: '#2c6f52', meta: '#cfd8ce' },
    { id: 'lavender', name: 'Oải hương', desc: 'Tím phấn êm dịu',       bg: '#f2eef8', ink: '#2b2439', accent: '#6c46a4', meta: '#d6d0e0' },
    { id: 'slate',    name: 'Xanh đêm',  desc: 'Nord dịu ban đêm',      bg: '#192231', ink: '#e2e8f0', accent: '#7ab3ef', meta: '#0f1621' },
    { id: 'charcoal', name: 'Tối ấm',    desc: 'Espresso ánh hổ phách', bg: '#231d19', ink: '#ece0d0', accent: '#e5a95e', meta: '#161210' },
    { id: 'oled',     name: 'OLED Đen',  desc: 'Đen sâu tiết kiệm pin', bg: '#0c0d10', ink: '#dde1e8', accent: '#7fd4b0', meta: '#000000' }
];

const STORAGE_KEYS = {
    favorites: 'hosheno_favorites',
    theme: 'hosheno_theme',
    fontScale: 'hosheno_font_scale',
    motion: 'hosheno_motion',
    viewMode: 'hosheno_view_mode',
    sound: 'hosheno_sound',
    lastFace: 'hosheno_last_face'
};

const ITEMS_PER_PAGE = 4;

const appState = {
    favorites: loadFavorites(),
    selectedCategory: 'all',
    searchQuery: '',
    activeFilter: { category: 'all', query: '' },
    resourcePageMap: new Map(),
    chapterStartMap: new Map(),
    renderedResources: []
};

// ============================================================================
// TIỆN ÍCH AN TOÀN, SVG ICON & LƯU TRỮ
// ============================================================================
function svgIcon(name, extraClass = '') {
    const cls = extraClass ? `icon ${extraClass}` : 'icon';
    return `<svg class="${cls}" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function safeUrl(url) {
    try {
        const parsed = new URL(url);
        return (parsed.protocol === 'https:' || parsed.protocol === 'http:') ? parsed.href : '#';
    } catch (_) {
        return '#';
    }
}

function normalizeText(str) {
    return String(str ?? '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .trim();
}

function getChapterMeta(categoryId) {
    const found = CATEGORIES.find((c) => c.id === categoryId);
    return found || { id: categoryId, label: categoryId, icon: 'bookmark' };
}

function loadFavorites() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.favorites);
        const parsed = raw ? JSON.parse(raw) : [];
        return new Set(Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : []);
    } catch (_) {
        return new Set();
    }
}

function saveFavorites() {
    try {
        localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([...appState.favorites]));
    } catch (_) {}
}

function getPref(key, fallback) {
    try {
        const v = localStorage.getItem(key);
        return v !== null ? v : fallback;
    } catch (_) {
        return fallback;
    }
}

function setPref(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (_) {}
}

let toastTimer = null;
function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        el.classList.remove('is-visible');
    }, 2200);
}

// ============================================================================
// TẠO TRANG SÁCH THEO CHƯƠNG (HỖ TRỢ LỌC MƯỢT)
// ============================================================================
function getFilteredResources(category, query) {
    const q = normalizeText(query);
    return RESOURCES.filter((item) => {
        if (category !== 'all' && item.category !== category) return false;
        if (!q) return true;
        const ch = getChapterMeta(item.category);
        const haystack = normalizeText(`${item.name} ${item.desc} ${ch.label}`);
        return haystack.includes(q);
    });
}

function buildLogicalPages(list) {
    const pages = [];
    const grouped = new Map();

    CATEGORIES.forEach((ch) => grouped.set(ch.id, []));
    list.forEach((item) => {
        if (!grouped.has(item.category)) grouped.set(item.category, []);
        grouped.get(item.category).push(item);
    });

    grouped.forEach((items, catId) => {
        if (!items.length) return;
        const chapter = getChapterMeta(catId);
        for (let i = 0; i < items.length; i += ITEMS_PER_PAGE) {
            pages.push({
                chapter,
                isChapterStart: i === 0,
                items: items.slice(i, i + ITEMS_PER_PAGE)
            });
        }
    });

    return pages;
}

function handleLogoError(img) {
    const name = img.getAttribute('data-name') || '?';
    const initial = name.trim().charAt(0).toUpperCase() || '?';
    const parent = img.parentElement;
    if (!parent) return;
    parent.innerHTML = `<span class="resource-logo-fallback" aria-hidden="true">${escapeHtml(initial)}</span>`;
}

function createResourceHTML(item) {
    const isSaved = appState.favorites.has(item.name);
    const safeName = escapeHtml(item.name);
    const safeDesc = escapeHtml(item.desc);
    const href = safeUrl(item.url);
    const logoSrc = escapeHtml(item.logoUrl || '');
    const favLabel = isSaved ? `Bỏ lưu ${safeName}` : `Lưu ${safeName} vào yêu thích`;

    return `
    <article class="resource-item" data-resource="${safeName}">
        <div class="resource-logo">
            <img src="${logoSrc}" alt="${safeName}" data-name="${safeName}" loading="lazy" decoding="async" onerror="handleLogoError(this)">
        </div>
        <div class="resource-info">
            <div class="resource-head">
                <h3>${safeName}</h3>
                <button class="fav-toggle ${isSaved ? 'is-saved' : ''}" type="button" data-fav-name="${safeName}" aria-pressed="${isSaved}" aria-label="${favLabel}" title="${favLabel}">
                    ${svgIcon(isSaved ? 'bookmark-filled' : 'bookmark')}
                </button>
            </div>
            <p>${safeDesc}</p>
            <div class="resource-meta">
                <a class="resource-link" href="${href}" target="_blank" rel="noopener noreferrer">
                    <span>Tài liệu chính thức</span>
                    ${svgIcon('external-link')}
                </a>
            </div>
        </div>
    </article>`;
}

function renderFaceHTML(pageObj, pageNumber, sideLabel) {
    if (!pageObj) {
        return `
        <div class="${sideLabel}" data-face-title="Ghi chú">
            <div class="page-header">
                <div>
                    <span class="chapter-tag">Khoảng nghỉ</span>
                    <h2 class="page-title">Trang ghi chú</h2>
                </div>
            </div>
            <div class="empty-filter-page">
                ${svgIcon('feather')}
                <p>Lật tiếp sang trang kết thúc hoặc mở mục lục để quay lại bất kỳ chương nào.</p>
            </div>
            <div class="page-footer">
                <span>Hosheno Handbook</span>
                <span class="page-number">${pageNumber}</span>
            </div>
        </div>`;
    }

    const chapterIndex = CATEGORIES.findIndex((c) => c.id === pageObj.chapter.id);
    const chapterPrefix = chapterIndex >= 0 ? `Chương ${chapterIndex + 1}` : 'Chuyên đề';
    const cardsHtml = pageObj.items.map(createResourceHTML).join('');

    return `
    <div class="${sideLabel}" data-face-title="${escapeHtml(pageObj.chapter.label)}">
        <div class="page-header">
            <div>
                <span class="chapter-tag">${escapeHtml(chapterPrefix)}</span>
                <h2 class="page-title">${escapeHtml(pageObj.chapter.label)}</h2>
            </div>
        </div>
        <div class="page-content">
            ${cardsHtml}
        </div>
        <div class="page-footer">
            <span>${escapeHtml(pageObj.chapter.label)}</span>
            <span class="page-number">${pageNumber}</span>
        </div>
    </div>`;
}

function initBookContent(options = {}) {
    const container = document.getElementById('dynamic-pages');
    if (!container) return;

    const { category, query } = appState.activeFilter;
    const filtered = getFilteredResources(category, query);
    appState.renderedResources = filtered;
    appState.resourcePageMap.clear();
    appState.chapterStartMap.clear();

    const logicalPages = buildLogicalPages(filtered);
    let html = '';

    if (logicalPages.length === 0) {
        html = `
        <div class="page" id="p1">
            <div class="front" data-face-title="Không có kết quả">
                <div class="page-header">
                    <div>
                        <span class="chapter-tag">Tìm kiếm</span>
                        <h2 class="page-title">Chưa tìm thấy công nghệ phù hợp</h2>
                    </div>
                </div>
                <div class="empty-filter-page">
                    ${svgIcon('search')}
                    <p>Hãy thử từ khóa ngắn hơn hoặc đặt lại bộ lọc để xem toàn bộ cẩm nang.</p>
                    <button class="btn-ui btn-ui-primary" type="button" onclick="resetBookFilter()">
                        ${svgIcon('rotate-left')}
                        <span>Hiện lại toàn bộ sách</span>
                    </button>
                </div>
                <div class="page-footer">
                    <span>Hosheno Handbook</span>
                    <span class="page-number">—</span>
                </div>
            </div>
            ${renderFaceHTML(null, '—', 'back')}
        </div>`;
    } else {
        for (let i = 0; i < logicalPages.length; i += 2) {
            const sheetNum = Math.floor(i / 2) + 1;
            const frontPage = logicalPages[i];
            const backPage = logicalPages[i + 1] || null;

            const registerMapping = (pageObj, sideOffset, pageNum) => {
                if (!pageObj) return;
                const faceIndex = 2 + i + sideOffset;
                const pos = { sheetIndex: sheetNum, faceIndex, pageNumber: pageNum };
                if (pageObj.isChapterStart && !appState.chapterStartMap.has(pageObj.chapter.id)) {
                    appState.chapterStartMap.set(pageObj.chapter.id, pos);
                }
                pageObj.items.forEach((item) => {
                    appState.resourcePageMap.set(item.name, pos);
                });
            };

            registerMapping(frontPage, 0, i + 1);
            if (backPage) registerMapping(backPage, 1, i + 2);

            html += `<div class="page" id="p${sheetNum}">`;
            html += renderFaceHTML(frontPage, i + 1, 'front');
            html += renderFaceHTML(backPage, i + 2, 'back');
            html += `</div>`;
        }
    }

    container.innerHTML = html;

    const statRes = document.getElementById('statTotalResources');
    const statCh = document.getElementById('statTotalChapters');
    if (statRes) statRes.textContent = String(filtered.length);
    if (statCh) {
        const chCount = new Set(filtered.map((r) => r.category)).size;
        statCh.textContent = String(chCount);
    }

    updateActiveFilterChip();
    renderTocList();

    if (typeof refreshBookLogic === 'function') {
        refreshBookLogic(options);
    }
}

function updateActiveFilterChip() {
    const chip = document.getElementById('activeFilterChip');
    const label = document.getElementById('activeFilterLabel');
    if (!chip || !label) return;

    const { category, query } = appState.activeFilter;
    const hasFilter = category !== 'all' || query.trim() !== '';

    chip.hidden = !hasFilter;
    if (!hasFilter) return;

    const parts = [];
    if (category !== 'all') parts.push(getChapterMeta(category).label);
    if (query.trim()) parts.push(`"${query.trim()}"`);
    label.textContent = parts.join(' · ');
}

function resetBookFilter() {
    appState.selectedCategory = 'all';
    appState.searchQuery = '';
    appState.activeFilter = { category: 'all', query: '' };

    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.hidden = true;

    renderCategoryChips();
    renderSearchResults();
    initBookContent({ jumpToFirstContent: false });
    showToast('Đã đặt lại toàn bộ nội dung sách');
}

// ============================================================================
// YÊU THÍCH (TUYỆT ĐỐI KHÔNG HIỆN BADGE SỐ 0)
// ============================================================================
function syncFavoriteUI(popName = '') {
    const count = appState.favorites.size;

    const badge = document.getElementById('favBadge');
    if (badge) {
        if (count > 0) {
            badge.textContent = count > 99 ? '99+' : String(count);
            badge.hidden = false;
        } else {
            badge.textContent = '';
            badge.hidden = true;
        }
    }

    const btnEndFav = document.getElementById('btnEndOpenFav');
    if (btnEndFav) btnEndFav.hidden = count === 0;

    document.querySelectorAll('.fav-toggle[data-fav-name]').forEach((btn) => {
        const name = btn.getAttribute('data-fav-name');
        const saved = appState.favorites.has(name);
        btn.classList.toggle('is-saved', saved);
        btn.setAttribute('aria-pressed', String(saved));
        btn.setAttribute('aria-label', saved ? `Bỏ lưu ${name}` : `Lưu ${name} vào yêu thích`);
        btn.setAttribute('title', saved ? `Bỏ lưu ${name}` : `Lưu ${name} vào yêu thích`);
        const useEl = btn.querySelector('use');
        if (useEl) {
            useEl.setAttribute('href', saved ? '#icon-bookmark-filled' : '#icon-bookmark');
        }
        if (popName && name === popName) {
            btn.classList.remove('is-pop');
            void btn.offsetWidth;
            btn.classList.add('is-pop');
        }
    });

    renderFavoritesList();
    renderSearchResults();
}

function toggleFavorite(name) {
    if (!name) return;
    if (appState.favorites.has(name)) {
        appState.favorites.delete(name);
        showToast(`Đã bỏ lưu ${name}`);
    } else {
        appState.favorites.add(name);
        showToast(`Đã lưu ${name} vào Yêu thích`);
    }
    saveFavorites();
    syncFavoriteUI(name);
}

function buildMiniItemHTML(item, showJump = true) {
    const safeName = escapeHtml(item.name);
    const ch = getChapterMeta(item.category);
    const pos = appState.resourcePageMap.get(item.name);
    const isSaved = appState.favorites.has(item.name);
    const href = safeUrl(item.url);
    const subText = pos ? `${ch.label} · Trang ${pos.pageNumber}` : ch.label;

    return `
    <div class="mini-item">
        <div class="mini-logo">
            <img src="${escapeHtml(item.logoUrl || '')}" alt="${safeName}" data-name="${safeName}" loading="lazy" onerror="handleLogoError(this)">
        </div>
        <div class="mini-body">
            <div class="mini-title">${safeName}</div>
            <div class="mini-sub">${escapeHtml(subText)}</div>
        </div>
        <div class="mini-actions">
            ${showJump && pos ? `<button class="mini-btn" type="button" data-jump-face="${pos.faceIndex}" title="Mở tới trang ${pos.pageNumber}" aria-label="Mở tới trang ${pos.pageNumber}">${svgIcon('book-open')}</button>` : ''}
            <button class="mini-btn ${isSaved ? 'is-saved' : ''}" type="button" data-fav-name="${safeName}" title="${isSaved ? 'Bỏ lưu' : 'Lưu yêu thích'}" aria-label="${isSaved ? 'Bỏ lưu' : 'Lưu yêu thích'}">
                ${svgIcon(isSaved ? 'bookmark-filled' : 'bookmark')}
            </button>
            <a class="mini-btn" href="${href}" target="_blank" rel="noopener noreferrer" title="Mở tài liệu" aria-label="Mở tài liệu ${safeName}">
                ${svgIcon('external-link')}
            </a>
        </div>
    </div>`;
}

function renderFavoritesList() {
    const list = document.getElementById('favList');
    const header = document.getElementById('favHeaderLabel');
    if (!list) return;

    const savedItems = RESOURCES.filter((r) => appState.favorites.has(r.name));
    if (header) {
        header.textContent = savedItems.length > 0
            ? `Đã lưu (${savedItems.length} mục)`
            : 'Chưa có mục yêu thích';
    }

    if (savedItems.length === 0) {
        list.innerHTML = `
        <div class="drawer-empty">
            ${svgIcon('bookmark')}
            <p>Chưa lưu công nghệ nào.<br>Chạm biểu tượng đánh dấu trên thẻ sách để lưu lại đọc sau nhé.</p>
        </div>`;
        return;
    }

    list.innerHTML = savedItems.map((item) => buildMiniItemHTML(item, true)).join('');
}

// ============================================================================
// MỤC LỤC, TÌM KIẾM & LỌC DANH MỤC
// ============================================================================
function renderTocList() {
    const list = document.getElementById('tocList');
    if (!list) return;

    const items = [];
    items.push(`
    <button class="toc-item" type="button" data-jump-face="1">
        <span class="toc-item-left">
            <span class="toc-icon">${svgIcon('feather')}</span>
            <span>
                <span class="toc-name">Lời mở đầu</span><br>
                <span class="toc-sub">Bắt đầu hành trình</span>
            </span>
        </span>
        <span class="toc-page">Mở đầu</span>
    </button>`);

    CATEGORIES.forEach((ch, idx) => {
        const pos = appState.chapterStartMap.get(ch.id);
        if (!pos) return;
        const count = appState.renderedResources.filter((r) => r.category === ch.id).length;
        items.push(`
        <button class="toc-item" type="button" data-jump-face="${pos.faceIndex}">
            <span class="toc-item-left">
                <span class="toc-icon">${svgIcon(ch.icon)}</span>
                <span>
                    <span class="toc-name">${idx + 1}. ${escapeHtml(ch.label)}</span><br>
                    <span class="toc-sub">${count} tài nguyên</span>
                </span>
            </span>
            <span class="toc-page">Tr. ${pos.pageNumber}</span>
        </button>`);
    });

    list.innerHTML = items.join('');
}

function renderCategoryChips() {
    const box = document.getElementById('categoryChips');
    if (!box) return;

    const chips = [{ id: 'all', label: 'Tất cả' }, ...CATEGORIES];
    box.innerHTML = chips.map((ch) => {
        const active = appState.selectedCategory === ch.id ? 'is-active' : '';
        return `<button class="chip ${active}" type="button" data-category="${escapeHtml(ch.id)}">${escapeHtml(ch.label)}</button>`;
    }).join('');
}

function renderSearchResults() {
    const box = document.getElementById('searchResults');
    const countLabel = document.getElementById('searchCountLabel');
    if (!box) return;

    const matched = getFilteredResources(appState.selectedCategory, appState.searchQuery);
    if (countLabel) {
        countLabel.textContent = `Kết quả (${matched.length})`;
    }

    if (matched.length === 0) {
        box.innerHTML = `
        <div class="drawer-empty">
            ${svgIcon('search')}
            <p>Không tìm thấy công nghệ nào khớp với lựa chọn hiện tại.</p>
        </div>`;
        return;
    }

    box.innerHTML = matched.map((item) => buildMiniItemHTML(item, true)).join('');
}

// ============================================================================
// GIAO DIỆN (8 CHỦ ĐỀ), CỠ CHỮ, BỐ CỤC, HIỆU ỨNG & ÂM THANH
// ============================================================================
function applyTheme(themeId, notify = false) {
    const theme = THEMES.find((t) => t.id === themeId) || THEMES[5];
    document.documentElement.setAttribute('data-theme', theme.id);
    setPref(STORAGE_KEYS.theme, theme.id);

    const meta = document.getElementById('metaThemeColor');
    if (meta) meta.setAttribute('content', theme.meta);

    document.querySelectorAll('.theme-card[data-theme-id]').forEach((card) => {
        const active = card.getAttribute('data-theme-id') === theme.id;
        card.classList.toggle('is-active', active);
        card.setAttribute('aria-pressed', String(active));
    });

    if (notify) showToast(`Giao diện: ${theme.name}`);
}

function renderThemeGrid() {
    const grid = document.getElementById('themeGrid');
    if (!grid) return;
    const current = document.documentElement.getAttribute('data-theme') || 'slate';

    grid.innerHTML = THEMES.map((t) => {
        const isActive = t.id === current;
        return `
        <button class="theme-card ${isActive ? 'is-active' : ''}" type="button" data-theme-id="${t.id}" aria-pressed="${isActive}">
            <span class="theme-swatch" style="background:${t.bg};" aria-hidden="true">
                <span class="theme-swatch-line" style="background:${t.ink};"></span>
                <span class="theme-swatch-line short" style="background:${t.ink};"></span>
                <span class="theme-swatch-dot" style="background:${t.accent};"></span>
            </span>
            <span class="theme-meta">
                <strong>${escapeHtml(t.name)}</strong>
                <span>${escapeHtml(t.desc)}</span>
            </span>
        </button>`;
    }).join('');
}

function syncSegmented(containerId, value) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.querySelectorAll('button[data-value]').forEach((btn) => {
        const active = btn.getAttribute('data-value') === value;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
    });
}

// ============================================================================
// NGĂN KÉO SETTINGS & MODAL GIỚI THIỆU
// ============================================================================
function setDrawerTab(tabName) {
    document.querySelectorAll('.drawer-tab[data-tab]').forEach((btn) => {
        const active = btn.getAttribute('data-tab') === tabName;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.drawer-panel[data-panel]').forEach((panel) => {
        panel.classList.toggle('is-active', panel.getAttribute('data-panel') === tabName);
    });
}

function openSettings(tabName) {
    const drawer = document.getElementById('settingsDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const fab = document.getElementById('settingsFab');
    if (tabName) setDrawerTab(tabName);
    if (drawer) {
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
    }
    if (backdrop) backdrop.classList.add('is-open');
    if (fab) fab.setAttribute('aria-expanded', 'true');
    if (tabName === 'search') {
        setTimeout(() => document.getElementById('searchInput')?.focus(), 180);
    }
}

function closeSettings() {
    const drawer = document.getElementById('settingsDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const fab = document.getElementById('settingsFab');
    if (drawer) {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
    }
    if (backdrop) backdrop.classList.remove('is-open');
    if (fab) fab.setAttribute('aria-expanded', 'false');
}

function openAboutModal() {
    closeSettings();
    const modal = document.getElementById('aboutModal');
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeAboutModal() {
    const modal = document.getElementById('aboutModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
}

// ============================================================================
// GẮN SỰ KIỆN UI
// ============================================================================
function bindUIEvents() {
    const fab = document.getElementById('settingsFab');
    const drawerClose = document.getElementById('drawerClose');
    const backdrop = document.getElementById('drawerBackdrop');
    const aboutClose = document.getElementById('aboutClose');
    const aboutModal = document.getElementById('aboutModal');
    const activeChip = document.getElementById('activeFilterChip');
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');

    fab?.addEventListener('click', () => {
        const isOpen = document.getElementById('settingsDrawer')?.classList.contains('is-open');
        if (isOpen) closeSettings();
        else openSettings();
    });
    drawerClose?.addEventListener('click', closeSettings);
    backdrop?.addEventListener('click', closeSettings);
    aboutClose?.addEventListener('click', closeAboutModal);
    aboutModal?.addEventListener('click', (e) => {
        if (e.target === aboutModal) closeAboutModal();
    });

    activeChip?.addEventListener('click', resetBookFilter);

    document.querySelectorAll('.drawer-tab[data-tab]').forEach((btn) => {
        btn.addEventListener('click', () => setDrawerTab(btn.getAttribute('data-tab')));
    });

    document.getElementById('drawerHomeBtn')?.addEventListener('click', () => {
        closeSettings();
        if (typeof closeBook === 'function') closeBook();
    });
    document.getElementById('drawerResumeBtn')?.addEventListener('click', () => {
        closeSettings();
        if (typeof resumeReading === 'function') resumeReading();
    });
    document.getElementById('drawerAboutBtn')?.addEventListener('click', openAboutModal);
    document.getElementById('btnBackCoverAbout')?.addEventListener('click', openAboutModal);
    document.getElementById('btnEndOpenToc')?.addEventListener('click', () => openSettings('nav'));
    document.getElementById('btnEndOpenFav')?.addEventListener('click', () => openSettings('fav'));
    document.getElementById('pagePill')?.addEventListener('click', () => openSettings('nav'));

    searchInput?.addEventListener('input', () => {
        appState.searchQuery = searchInput.value;
        if (searchClear) searchClear.hidden = searchInput.value.length === 0;
        renderSearchResults();
    });
    searchClear?.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        appState.searchQuery = '';
        searchClear.hidden = true;
        renderSearchResults();
        searchInput?.focus();
    });

    document.getElementById('btnApplyFilter')?.addEventListener('click', () => {
        appState.activeFilter = {
            category: appState.selectedCategory,
            query: appState.searchQuery.trim()
        };
        initBookContent({ jumpToFirstContent: true });
        closeSettings();
        const isAll = appState.activeFilter.category === 'all' && !appState.activeFilter.query;
        showToast(isAll ? 'Hiển thị toàn bộ sách' : `Đã lọc ${appState.renderedResources.length} công nghệ`);
    });
    document.getElementById('btnResetFilter')?.addEventListener('click', resetBookFilter);

    document.addEventListener('click', (e) => {
        const favBtn = e.target.closest('[data-fav-name]');
        if (favBtn) {
            e.stopPropagation();
            toggleFavorite(favBtn.getAttribute('data-fav-name'));
            return;
        }

        const jumpBtn = e.target.closest('[data-jump-face]');
        if (jumpBtn) {
            const targetFace = parseInt(jumpBtn.getAttribute('data-jump-face'), 10);
            if (!isNaN(targetFace) && typeof jumpToFace === 'function') {
                closeSettings();
                jumpToFace(targetFace);
            }
            return;
        }

        const chip = e.target.closest('.chip[data-category]');
        if (chip) {
            appState.selectedCategory = chip.getAttribute('data-category') || 'all';
            renderCategoryChips();
            renderSearchResults();
            return;
        }

        const themeCard = e.target.closest('.theme-card[data-theme-id]');
        if (themeCard) {
            applyTheme(themeCard.getAttribute('data-theme-id'), true);
        }
    });

    document.getElementById('fontScaleControl')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-value]');
        if (!btn) return;
        const val = btn.getAttribute('data-value');
        document.documentElement.setAttribute('data-font-scale', val);
        setPref(STORAGE_KEYS.fontScale, val);
        syncSegmented('fontScaleControl', val);
    });

    document.getElementById('viewModeControl')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-value]');
        if (!btn) return;
        const val = btn.getAttribute('data-value');
        setPref(STORAGE_KEYS.viewMode, val);
        syncSegmented('viewModeControl', val);
        if (typeof applyLayoutMode === 'function') applyLayoutMode(val);
    });

    document.getElementById('motionControl')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-value]');
        if (!btn) return;
        const val = btn.getAttribute('data-value');
        document.documentElement.setAttribute('data-motion', val);
        setPref(STORAGE_KEYS.motion, val);
        syncSegmented('motionControl', val);
    });

    const soundToggle = document.getElementById('soundToggle');
    if (soundToggle) {
        soundToggle.checked = getPref(STORAGE_KEYS.sound, 'off') === 'on';
        soundToggle.addEventListener('change', () => {
            setPref(STORAGE_KEYS.sound, soundToggle.checked ? 'on' : 'off');
            if (soundToggle.checked && typeof playPageFlipSound === 'function') {
                playPageFlipSound();
            }
        });
    }

    document.getElementById('btnResetPrefs')?.addEventListener('click', () => {
        applyTheme('slate', false);
        document.documentElement.setAttribute('data-font-scale', 'md');
        document.documentElement.setAttribute('data-motion', 'smooth');
        setPref(STORAGE_KEYS.fontScale, 'md');
        setPref(STORAGE_KEYS.motion, 'smooth');
        setPref(STORAGE_KEYS.viewMode, 'auto');
        setPref(STORAGE_KEYS.sound, 'off');
        if (soundToggle) soundToggle.checked = false;
        syncSegmented('fontScaleControl', 'md');
        syncSegmented('viewModeControl', 'auto');
        syncSegmented('motionControl', 'smooth');
        if (typeof applyLayoutMode === 'function') applyLayoutMode('auto');
        showToast('Đã khôi phục cài đặt mặc định');
    });

    document.addEventListener('keydown', (e) => {
        const tag = e.target?.tagName;
        if (e.key === 'Escape') {
            closeAboutModal();
            closeSettings();
            return;
        }
        if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
            e.preventDefault();
            openSettings('search');
        }
    });
}

// Khởi chạy ứng dụng khi DOM sẵn sàng
document.addEventListener('DOMContentLoaded', () => {
    const initialTheme = document.documentElement.getAttribute('data-theme') || 'slate';
    const initialFont = getPref(STORAGE_KEYS.fontScale, 'md');
    const initialMotion = getPref(STORAGE_KEYS.motion, 'smooth');
    const initialView = getPref(STORAGE_KEYS.viewMode, 'auto');

    renderThemeGrid();
    applyTheme(initialTheme, false);
    document.documentElement.setAttribute('data-font-scale', initialFont);
    document.documentElement.setAttribute('data-motion', initialMotion);
    syncSegmented('fontScaleControl', initialFont);
    syncSegmented('viewModeControl', initialView);
    syncSegmented('motionControl', initialMotion);

    renderCategoryChips();
    initBookContent();
    syncFavoriteUI();
    renderSearchResults();
    bindUIEvents();
});
