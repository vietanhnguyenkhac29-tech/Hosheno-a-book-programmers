/**
 * HOSHENO v1.1.0 — APP & UI CONTROLLER
 * - Khóa ổn định theo `item.id` (tự migrate dữ liệu yêu thích cũ lưu theo `name`)
 * - Hỗ trợ trang mở chương (`chapter-intro`), trang thẻ (`resources`), trang tổng kết so sánh (`chapter-summary`)
 * - Reading Sheet `#guideReader` đọc sâu offline (cheat-sheet súc tích, copy code, liên kết chéo)
 * - Trạng thái học cục bộ (`todo` / `learning` / `done`) đồng bộ trên thẻ, sheet, mục lục & trang kết
 * - 100% offline-ready SVG icon sprite, 8 chủ đề giấy đọc, ẩn tuyệt đối badge số 0 của Yêu thích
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
    progress: 'hosheno_progress',
    theme: 'hosheno_theme',
    fontScale: 'hosheno_font_scale',
    motion: 'hosheno_motion',
    viewMode: 'hosheno_view_mode',
    sound: 'hosheno_sound',
    lastFace: 'hosheno_last_face',
    lastAnchor: 'hosheno_last_anchor'
};

const LEVEL_META = {
    core: { label: 'Cốt lõi', cls: 'is-core' },
    popular: { label: 'Phổ biến', cls: 'is-popular' },
    advanced: { label: 'Nâng cao', cls: 'is-advanced' }
};

const STATUS_META = {
    todo: { label: 'Chưa học', short: '', icon: 'clock' },
    learning: { label: 'Đang học', short: 'Đang học', icon: 'clock' },
    done: { label: 'Đã hiểu', short: 'Đã hiểu', icon: 'check' }
};

const ITEMS_PER_PAGE = 4;

const HANDBOOK_CHAPTERS = (typeof CHAPTER_GUIDES !== 'undefined' && CHAPTER_GUIDES) ? CHAPTER_GUIDES : {};
const HANDBOOK_ITEMS = (typeof RESOURCE_GUIDES !== 'undefined' && RESOURCE_GUIDES) ? RESOURCE_GUIDES : {};

function getResourceId(item) {
    return item?.id || normalizeText(item?.name || '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const RESOURCE_BY_ID = new Map(RESOURCES.map((item) => [getResourceId(item), item]));
const RESOURCE_ID_BY_NAME = new Map(RESOURCES.map((item) => [item.name, getResourceId(item)]));

const appState = {
    favorites: loadFavorites(),
    progress: loadProgress(),
    selectedCategory: 'all',
    searchQuery: '',
    activeFilter: { category: 'all', query: '' },
    activeGuideId: null,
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
    return found || { id: categoryId, label: categoryId, icon: 'bookmark', tagline: '' };
}

function getResourceGuide(itemId) {
    return itemId && Object.prototype.hasOwnProperty.call(HANDBOOK_ITEMS, itemId)
        ? HANDBOOK_ITEMS[itemId]
        : null;
}

function getChapterGuide(categoryId) {
    return categoryId && Object.prototype.hasOwnProperty.call(HANDBOOK_CHAPTERS, categoryId)
        ? HANDBOOK_CHAPTERS[categoryId]
        : null;
}

function getResourceStatus(itemId) {
    const status = appState.progress[itemId];
    return (status === 'learning' || status === 'done') ? status : 'todo';
}

function loadFavorites() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.favorites);
        const parsed = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) return new Set();

        const migrated = new Set();
        let changed = false;
        parsed.forEach((entry) => {
            if (typeof entry !== 'string') return;
            if (RESOURCE_BY_ID.has(entry)) {
                migrated.add(entry);
            } else if (RESOURCE_ID_BY_NAME.has(entry)) {
                migrated.add(RESOURCE_ID_BY_NAME.get(entry));
                changed = true;
            }
        });
        if (changed) {
            localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([...migrated]));
        }
        return migrated;
    } catch (_) {
        return new Set();
    }
}

function saveFavorites() {
    try {
        localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([...appState.favorites]));
    } catch (_) {}
}

function loadProgress() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.progress);
        const parsed = raw ? JSON.parse(raw) : {};
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
        const clean = {};
        Object.keys(parsed).forEach((key) => {
            const val = parsed[key];
            if (RESOURCE_BY_ID.has(key) && (val === 'learning' || val === 'done')) {
                clean[key] = val;
            }
        });
        return clean;
    } catch (_) {
        return {};
    }
}

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(appState.progress));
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
// TÌM KIẾM & XÂY DỰNG TRANG SÁCH (INTRO / RESOURCES / SUMMARY)
// ============================================================================
function getFilteredResources(category, query) {
    const q = normalizeText(query);
    return RESOURCES.filter((item) => {
        if (category !== 'all' && item.category !== category) return false;
        if (!q) return true;
        const id = getResourceId(item);
        const ch = getChapterMeta(item.category);
        const guide = getResourceGuide(id);
        const guideText = guide
            ? `${guide.tldr || ''} ${(guide.keyPoints || []).join(' ')} ${guide.whenToUse || ''} ${(guide.pitfalls || []).join(' ')} ${guide.snippet?.title || ''}`
            : '';
        const haystack = normalizeText(`${item.name} ${item.desc} ${ch.label} ${guideText}`);
        return haystack.includes(q);
    });
}

function buildLogicalPages(list, includeEditorial = true) {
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
        const chapterGuide = includeEditorial ? getChapterGuide(catId) : null;

        if (chapterGuide) {
            pages.push({
                kind: 'chapter-intro',
                chapter,
                guide: chapterGuide,
                isChapterStart: true,
                chapterItems: items
            });
        }

        for (let i = 0; i < items.length; i += ITEMS_PER_PAGE) {
            pages.push({
                kind: 'resources',
                chapter,
                isChapterStart: !chapterGuide && i === 0,
                items: items.slice(i, i + ITEMS_PER_PAGE)
            });
        }

        if (chapterGuide && Array.isArray(chapterGuide.comparisons) && chapterGuide.comparisons.length > 0) {
            pages.push({
                kind: 'chapter-summary',
                chapter,
                guide: chapterGuide,
                isChapterStart: false,
                chapterItems: items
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

function countChapterStats(items) {
    let done = 0;
    let learning = 0;
    let guides = 0;
    items.forEach((item) => {
        const id = getResourceId(item);
        const st = getResourceStatus(id);
        if (st === 'done') done += 1;
        else if (st === 'learning') learning += 1;
        if (getResourceGuide(id)) guides += 1;
    });
    return { total: items.length, done, learning, guides };
}

function createStatusBadgeHTML(itemId) {
    const st = getResourceStatus(itemId);
    if (st === 'todo') return '';
    const meta = STATUS_META[st];
    return `<span class="status-pill is-${st}" data-status-badge="${escapeHtml(itemId)}">${svgIcon(meta.icon)}<span>${escapeHtml(meta.short)}</span></span>`;
}

function createResourceHTML(item) {
    const id = getResourceId(item);
    const isSaved = appState.favorites.has(id);
    const status = getResourceStatus(id);
    const guide = getResourceGuide(id);
    const levelInfo = item.level ? LEVEL_META[item.level] : null;
    const safeId = escapeHtml(id);
    const safeName = escapeHtml(item.name);
    const safeDesc = escapeHtml(item.desc);
    const href = safeUrl(item.url);
    const logoSrc = escapeHtml(item.logoUrl || '');
    const favLabel = isSaved ? `Bỏ lưu ${safeName}` : `Lưu ${safeName} vào yêu thích`;

    const primaryAction = guide
        ? `<button class="resource-read-btn" type="button" data-open-guide="${safeId}">${svgIcon('book-text')}<span>Đọc nhanh</span></button>`
        : `<span class="resource-compact-tag">Tóm tắt</span>`;

    const linkAction = `
        <a class="resource-link ${guide ? 'is-secondary' : ''}" href="${href}" target="_blank" rel="noopener noreferrer" data-ext-link="true">
            <span>${guide ? 'Docs' : 'Tài liệu chính thức'}</span>
            ${svgIcon('external-link')}
        </a>`;

    const levelTag = levelInfo
        ? `<span class="level-tag ${levelInfo.cls}">${escapeHtml(levelInfo.label)}</span>`
        : '';

    return `
    <article class="resource-item ${guide ? 'has-guide' : ''} is-status-${status}" data-resource-id="${safeId}" ${guide ? `data-open-guide="${safeId}"` : ''}>
        <div class="resource-logo">
            <img src="${logoSrc}" alt="${safeName}" data-name="${safeName}" loading="lazy" decoding="async" onerror="handleLogoError(this)">
        </div>
        <div class="resource-info">
            <div class="resource-head">
                <div class="resource-title-group">
                    <h3>${safeName}</h3>
                    ${levelTag}
                    <span class="status-slot" data-status-slot="${safeId}">${createStatusBadgeHTML(id)}</span>
                </div>
                <button class="fav-toggle ${isSaved ? 'is-saved' : ''}" type="button" data-fav-id="${safeId}" aria-pressed="${isSaved}" aria-label="${favLabel}" title="${favLabel}">
                    ${svgIcon(isSaved ? 'bookmark-filled' : 'bookmark')}
                </button>
            </div>
            <p>${safeDesc}</p>
            <div class="resource-meta">
                ${primaryAction}
                ${linkAction}
            </div>
        </div>
    </article>`;
}

function renderChapterIntroFaceHTML(pageObj, pageNumber, sideLabel) {
    const chIdx = CATEGORIES.findIndex((c) => c.id === pageObj.chapter.id);
    const chapterNum = chIdx >= 0 ? chIdx + 1 : '';
    const chapterPrefix = chapterNum ? `Chương ${chapterNum}` : 'Chuyên đề';
    const guide = pageObj.guide;
    const stats = countChapterStats(pageObj.chapterItems);
    const pct = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;
    const anchor = `chapter:${pageObj.chapter.id}:intro`;
    const shortLabel = chapterNum ? `Mở Ch.${chapterNum}` : pageObj.chapter.label;

    const goalsHtml = (guide.goals || []).map((g) => `
        <li>${svgIcon('check')}<span>${escapeHtml(g)}</span></li>
    `).join('');

    const firstResId = pageObj.chapterItems[0] ? getResourceId(pageObj.chapterItems[0]) : '';

    return `
    <div class="${sideLabel} is-editorial-face" data-face-title="${escapeHtml(pageObj.chapter.label)}" data-face-label="${escapeHtml(shortLabel)}" data-face-anchor="${escapeHtml(anchor)}">
        <div class="page-header">
            <div>
                <span class="chapter-tag">${escapeHtml(chapterPrefix)} · Tổng quan</span>
                <h2 class="page-title">${escapeHtml(pageObj.chapter.label)}</h2>
            </div>
            <span class="chapter-icon-pill" aria-hidden="true">${svgIcon(pageObj.chapter.icon)}</span>
        </div>
        <div class="page-content chapter-intro-body">
            <h3 class="intro-headline">${escapeHtml(guide.headline)}</h3>
            <p class="intro-summary">${escapeHtml(guide.summary)}</p>

            <div class="intro-card">
                <div class="section-label">Mục tiêu ngắn gọn</div>
                <ul class="intro-goals">${goalsHtml}</ul>
            </div>

            <div class="intro-progress-box" data-chapter-progress="${escapeHtml(pageObj.chapter.id)}">
                <div class="intro-progress-top">
                    <span>Tiến độ chương</span>
                    <strong data-chapter-progress-text="${escapeHtml(pageObj.chapter.id)}">${stats.done} / ${stats.total} đã hiểu</strong>
                </div>
                <div class="intro-progress-track" aria-hidden="true">
                    <span class="intro-progress-fill" data-chapter-progress-fill="${escapeHtml(pageObj.chapter.id)}" style="width:${pct}%"></span>
                </div>
                <div class="intro-progress-meta">${stats.guides} bài cheat-sheet đọc offline · ${stats.total} mục</div>
            </div>

            ${firstResId && getResourceGuide(firstResId) ? `
            <div class="intro-actions">
                <button class="btn-ui btn-ui-primary" type="button" data-open-guide="${escapeHtml(firstResId)}">
                    ${svgIcon('book-text')}
                    <span>Bắt đầu với ${escapeHtml(pageObj.chapterItems[0].name)}</span>
                </button>
            </div>` : ''}
        </div>
        <div class="page-footer">
            <span>${escapeHtml(chapterPrefix)} · Mở đầu</span>
            <span class="page-number">${pageNumber}</span>
        </div>
    </div>`;
}

function renderChapterSummaryFaceHTML(pageObj, pageNumber, sideLabel) {
    const chIdx = CATEGORIES.findIndex((c) => c.id === pageObj.chapter.id);
    const chapterNum = chIdx >= 0 ? chIdx + 1 : '';
    const chapterPrefix = chapterNum ? `Chương ${chapterNum}` : 'Chuyên đề';
    const anchor = `chapter:${pageObj.chapter.id}:summary`;
    const shortLabel = chapterNum ? `So sánh Ch.${chapterNum}` : `Tổng kết ${pageObj.chapter.label}`;

    const tablesHtml = (pageObj.guide.comparisons || []).map((tbl) => {
        const thead = (tbl.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join('');
        const tbody = (tbl.rows || []).map((row) => `
            <tr>${row.map((cell, idx) => idx === 0 ? `<th scope="row">${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`).join('')}</tr>
        `).join('');
        return `
        <div class="compare-block">
            <div class="section-label">${escapeHtml(tbl.title)}</div>
            <div class="table-scroll">
                <table class="comparison-table">
                    <thead><tr>${thead}</tr></thead>
                    <tbody>${tbody}</tbody>
                </table>
            </div>
        </div>`;
    }).join('');

    const nextChapter = chIdx >= 0 ? CATEGORIES[chIdx + 1] : null;
    const nextBtnHtml = nextChapter
        ? `<button class="btn-ui" type="button" data-jump-chapter="${escapeHtml(nextChapter.id)}"><span>Sang ${escapeHtml(nextChapter.label)}</span>${svgIcon('arrow-right')}</button>`
        : '';

    return `
    <div class="${sideLabel} is-editorial-face" data-face-title="So sánh ${escapeHtml(pageObj.chapter.label)}" data-face-label="${escapeHtml(shortLabel)}" data-face-anchor="${escapeHtml(anchor)}">
        <div class="page-header">
            <div>
                <span class="chapter-tag">${escapeHtml(chapterPrefix)} · Tổng kết</span>
                <h2 class="page-title">Bảng tra cứu nhanh</h2>
            </div>
        </div>
        <div class="page-content chapter-summary-body">
            ${tablesHtml}
            ${nextBtnHtml ? `<div class="summary-next-row">${nextBtnHtml}</div>` : ''}
        </div>
        <div class="page-footer">
            <span>${escapeHtml(chapterPrefix)} · So sánh nhanh</span>
            <span class="page-number">${pageNumber}</span>
        </div>
    </div>`;
}

function renderFaceHTML(pageObj, pageNumber, sideLabel) {
    if (!pageObj) {
        return `
        <div class="${sideLabel}" data-face-title="Ghi chú" data-face-label="Khoảng nghỉ">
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

    if (pageObj.kind === 'chapter-intro') {
        return renderChapterIntroFaceHTML(pageObj, pageNumber, sideLabel);
    }
    if (pageObj.kind === 'chapter-summary') {
        return renderChapterSummaryFaceHTML(pageObj, pageNumber, sideLabel);
    }

    const chapterIndex = CATEGORIES.findIndex((c) => c.id === pageObj.chapter.id);
    const chapterNum = chapterIndex >= 0 ? chapterIndex + 1 : '';
    const chapterPrefix = chapterNum ? `Chương ${chapterNum}` : 'Chuyên đề';
    const firstId = pageObj.items[0] ? getResourceId(pageObj.items[0]) : pageObj.chapter.id;
    const anchor = `res:${firstId}`;
    const shortLabel = `${pageObj.chapter.label} · Tr.${pageNumber}`;
    const cardsHtml = pageObj.items.map(createResourceHTML).join('');

    return `
    <div class="${sideLabel}" data-face-title="${escapeHtml(pageObj.chapter.label)}" data-face-label="${escapeHtml(shortLabel)}" data-face-anchor="${escapeHtml(anchor)}">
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
    const hasFilter = category !== 'all' || query.trim() !== '';
    const filtered = getFilteredResources(category, query);
    appState.renderedResources = filtered;
    appState.resourcePageMap.clear();
    appState.chapterStartMap.clear();

    const logicalPages = buildLogicalPages(filtered, !hasFilter);
    let html = '';

    if (logicalPages.length === 0) {
        html = `
        <div class="page" id="p1">
            <div class="front" data-face-title="Không có kết quả" data-face-label="Không tìm thấy">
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
                if (pageObj.kind === 'resources') {
                    pageObj.items.forEach((item) => {
                        appState.resourcePageMap.set(getResourceId(item), pos);
                    });
                }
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

    syncProgressUI();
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
// TRẠNG THÁI HỌC & READING SHEET (#guideReader)
// ============================================================================
function syncProgressUI() {
    // 1. Cập nhật thẻ ngoài sách
    document.querySelectorAll('.resource-item[data-resource-id]').forEach((card) => {
        const id = card.getAttribute('data-resource-id');
        const st = getResourceStatus(id);
        card.classList.toggle('is-status-todo', st === 'todo');
        card.classList.toggle('is-status-learning', st === 'learning');
        card.classList.toggle('is-status-done', st === 'done');
        const slot = card.querySelector(`[data-status-slot="${id}"]`);
        if (slot) slot.innerHTML = createStatusBadgeHTML(id);
    });

    // 2. Cập nhật thanh tiến độ ở trang mở chương
    CATEGORIES.forEach((ch) => {
        const chItems = appState.renderedResources.filter((r) => r.category === ch.id);
        if (!chItems.length) return;
        const stats = countChapterStats(chItems);
        const pct = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;
        const textEl = document.querySelector(`[data-chapter-progress-text="${ch.id}"]`);
        const fillEl = document.querySelector(`[data-chapter-progress-fill="${ch.id}"]`);
        if (textEl) textEl.textContent = `${stats.done} / ${stats.total} đã hiểu`;
        if (fillEl) fillEl.style.width = `${pct}%`;
    });

    // 3. Cập nhật tổng "Đã hiểu" ở trang kết thúc
    const doneCount = RESOURCES.reduce((acc, item) => acc + (getResourceStatus(getResourceId(item)) === 'done' ? 1 : 0), 0);
    const statDone = document.getElementById('statDoneCount');
    if (statDone) statDone.textContent = `${doneCount} / ${RESOURCES.length}`;

    // 4. Cập nhật segmented trong #guideReader nếu đang mở
    if (appState.activeGuideId) {
        syncSegmented('guideStatusControl', getResourceStatus(appState.activeGuideId));
    }

    renderTocList();
}

function setResourceStatus(itemId, status) {
    if (!RESOURCE_BY_ID.has(itemId)) return;
    const item = RESOURCE_BY_ID.get(itemId);
    if (status === 'learning' || status === 'done') {
        appState.progress[itemId] = status;
    } else {
        delete appState.progress[itemId];
    }
    saveProgress();
    syncProgressUI();
    renderFavoritesList();
    renderSearchResults();
    showToast(`${item.name}: ${STATUS_META[status === 'learning' || status === 'done' ? status : 'todo'].label}`);
}

function buildCrossLinkChips(ids) {
    if (!Array.isArray(ids) || !ids.length) return '';
    return ids.map((refId) => {
        const refItem = RESOURCE_BY_ID.get(refId);
        if (!refItem) return '';
        const hasGuide = Boolean(getResourceGuide(refId));
        const pos = appState.resourcePageMap.get(refId);
        const safeRef = escapeHtml(refId);
        const safeName = escapeHtml(refItem.name);
        if (hasGuide) {
            return `<button class="xref-chip" type="button" data-open-guide="${safeRef}">${svgIcon('book-text')}<span>${safeName}</span></button>`;
        }
        if (pos) {
            return `<button class="xref-chip is-jump" type="button" data-jump-guide-face="${pos.faceIndex}">${svgIcon('book-open')}<span>${safeName}</span></button>`;
        }
        return `<span class="xref-chip is-static">${safeName}</span>`;
    }).join('');
}

function openGuideReader(itemId, alsoJumpBook = false) {
    const item = RESOURCE_BY_ID.get(itemId);
    const guide = getResourceGuide(itemId);
    if (!item || !guide) return;

    closeSettings();
    closeAboutModal();

    appState.activeGuideId = itemId;
    const ch = getChapterMeta(item.category);
    const pos = appState.resourcePageMap.get(itemId);
    const levelInfo = item.level ? LEVEL_META[item.level] : null;
    const isSaved = appState.favorites.has(itemId);
    const status = getResourceStatus(itemId);

    const overlay = document.getElementById('guideReader');
    const logoEl = document.getElementById('guideLogo');
    const titleEl = document.getElementById('guideTitle');
    const metaEl = document.getElementById('guideSubtitle');
    const favBtn = document.getElementById('guideFavBtn');
    const bodyEl = document.getElementById('guideBody');
    const extLink = document.getElementById('guideExternalLink');
    const jumpBtn = document.getElementById('guideJumpBookBtn');

    if (!overlay || !bodyEl) return;

    if (logoEl) {
        logoEl.innerHTML = `<img src="${escapeHtml(item.logoUrl || '')}" alt="${escapeHtml(item.name)}" data-name="${escapeHtml(item.name)}" onerror="handleLogoError(this)">`;
    }
    if (titleEl) titleEl.textContent = item.name;
    if (metaEl) {
        metaEl.innerHTML = `<span>${escapeHtml(ch.label)}</span>${levelInfo ? ` · <span class="level-tag ${levelInfo.cls}">${escapeHtml(levelInfo.label)}</span>` : ''}`;
    }
    if (favBtn) {
        favBtn.setAttribute('data-fav-id', itemId);
        favBtn.classList.toggle('is-saved', isSaved);
        favBtn.setAttribute('aria-pressed', String(isSaved));
        favBtn.setAttribute('aria-label', isSaved ? `Bỏ lưu ${item.name}` : `Lưu ${item.name} vào yêu thích`);
        const useEl = favBtn.querySelector('use');
        if (useEl) useEl.setAttribute('href', isSaved ? '#icon-bookmark-filled' : '#icon-bookmark');
    }
    if (extLink) {
        extLink.href = safeUrl(item.url);
    }
    if (jumpBtn) {
        jumpBtn.hidden = !pos;
        if (pos) jumpBtn.setAttribute('data-jump-guide-face', String(pos.faceIndex));
    }

    syncSegmented('guideStatusControl', status);

    const keyPointsHtml = (guide.keyPoints || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('');
    const pitfallsHtml = (guide.pitfalls || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('');
    const prereqHtml = buildCrossLinkChips(item.prerequisites);
    const relatedHtml = buildCrossLinkChips(item.related);

    const snippetHtml = guide.snippet ? `
        <section class="guide-section">
            <div class="code-card">
                <div class="code-card-head">
                    <span>${escapeHtml(guide.snippet.title || guide.snippet.lang || 'Ví dụ')}</span>
                    <button class="code-copy-btn" type="button" data-copy-code="true" aria-label="Sao chép ví dụ">
                        ${svgIcon('copy')}
                        <span>Copy</span>
                    </button>
                </div>
                <pre><code class="language-${escapeHtml(guide.snippet.lang || 'text')}">${escapeHtml(guide.snippet.code)}</code></pre>
            </div>
        </section>` : '';

    const xrefHtml = (prereqHtml || relatedHtml) ? `
        <section class="guide-section guide-xref-grid">
            ${prereqHtml ? `<div><div class="section-label">Nên biết trước</div><div class="xref-list">${prereqHtml}</div></div>` : ''}
            ${relatedHtml ? `<div><div class="section-label">Liên quan</div><div class="xref-list">${relatedHtml}</div></div>` : ''}
        </section>` : '';

    bodyEl.innerHTML = `
        <section class="guide-tldr">
            <div class="section-label">Tóm tắt 1 dòng</div>
            <p>${escapeHtml(guide.tldr)}</p>
        </section>

        ${keyPointsHtml ? `
        <section class="guide-section">
            <div class="section-label">Ý cốt lõi</div>
            <ul class="guide-bullets">${keyPointsHtml}</ul>
        </section>` : ''}

        ${guide.whenToUse ? `
        <section class="guide-section guide-inline-note">
            <strong>Khi nào dùng:</strong> <span>${escapeHtml(guide.whenToUse)}</span>
        </section>` : ''}

        ${snippetHtml}

        ${pitfallsHtml ? `
        <section class="guide-section guide-pitfalls">
            <div class="section-label">Tránh nhầm lẫn</div>
            <ul class="guide-bullets">${pitfallsHtml}</ul>
        </section>` : ''}

        ${xrefHtml}
    `;

    bodyEl.scrollTop = 0;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');

    if (alsoJumpBook && pos && typeof jumpToFace === 'function') {
        jumpToFace(pos.faceIndex);
    }
}

function closeGuideReader() {
    const overlay = document.getElementById('guideReader');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    appState.activeGuideId = null;
}

async function copyCodeFromButton(btn) {
    const codeEl = btn.closest('.code-card')?.querySelector('code');
    if (!codeEl) return;
    const text = codeEl.textContent || '';
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
        } else {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        }
        const label = btn.querySelector('span');
        if (label) {
            const prev = label.textContent;
            label.textContent = 'Đã copy';
            setTimeout(() => { label.textContent = prev; }, 1400);
        }
        showToast('Đã sao chép đoạn code');
    } catch (_) {
        showToast('Không thể sao chép tự động');
    }
}

// ============================================================================
// YÊU THÍCH (TUYỆT ĐỐI KHÔNG HIỆN BADGE SỐ 0)
// ============================================================================
function syncFavoriteUI(popId = '') {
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

    document.querySelectorAll('.fav-toggle[data-fav-id]').forEach((btn) => {
        const id = btn.getAttribute('data-fav-id');
        const item = RESOURCE_BY_ID.get(id);
        const name = item ? item.name : id;
        const saved = appState.favorites.has(id);
        btn.classList.toggle('is-saved', saved);
        btn.setAttribute('aria-pressed', String(saved));
        btn.setAttribute('aria-label', saved ? `Bỏ lưu ${name}` : `Lưu ${name} vào yêu thích`);
        btn.setAttribute('title', saved ? `Bỏ lưu ${name}` : `Lưu ${name} vào yêu thích`);
        const useEl = btn.querySelector('use');
        if (useEl) {
            useEl.setAttribute('href', saved ? '#icon-bookmark-filled' : '#icon-bookmark');
        }
        if (popId && id === popId) {
            btn.classList.remove('is-pop');
            void btn.offsetWidth;
            btn.classList.add('is-pop');
        }
    });

    renderFavoritesList();
    renderSearchResults();
}

function toggleFavorite(itemId) {
    if (!itemId || !RESOURCE_BY_ID.has(itemId)) return;
    const item = RESOURCE_BY_ID.get(itemId);
    if (appState.favorites.has(itemId)) {
        appState.favorites.delete(itemId);
        showToast(`Đã bỏ lưu ${item.name}`);
    } else {
        appState.favorites.add(itemId);
        showToast(`Đã lưu ${item.name} vào Yêu thích`);
    }
    saveFavorites();
    syncFavoriteUI(itemId);
}

function buildMiniItemHTML(item, showJump = true) {
    const id = getResourceId(item);
    const safeId = escapeHtml(id);
    const safeName = escapeHtml(item.name);
    const ch = getChapterMeta(item.category);
    const pos = appState.resourcePageMap.get(id);
    const isSaved = appState.favorites.has(id);
    const hasGuide = Boolean(getResourceGuide(id));
    const status = getResourceStatus(id);
    const href = safeUrl(item.url);
    const statusSuffix = status === 'done' ? ' · Đã hiểu' : (status === 'learning' ? ' · Đang học' : '');
    const subText = (pos ? `${ch.label} · Trang ${pos.pageNumber}` : ch.label) + statusSuffix;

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
            ${hasGuide ? `<button class="mini-btn" type="button" data-open-guide="${safeId}" title="Đọc nhanh ${safeName}" aria-label="Đọc nhanh ${safeName}">${svgIcon('book-text')}</button>` : ''}
            ${showJump && pos ? `<button class="mini-btn" type="button" data-jump-face="${pos.faceIndex}" title="Mở tới trang ${pos.pageNumber}" aria-label="Mở tới trang ${pos.pageNumber}">${svgIcon('book-open')}</button>` : ''}
            <button class="mini-btn ${isSaved ? 'is-saved' : ''}" type="button" data-fav-id="${safeId}" title="${isSaved ? 'Bỏ lưu' : 'Lưu yêu thích'}" aria-label="${isSaved ? 'Bỏ lưu' : 'Lưu yêu thích'}">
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

    const savedItems = RESOURCES.filter((r) => appState.favorites.has(getResourceId(r)));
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
        const chItems = appState.renderedResources.filter((r) => r.category === ch.id);
        const stats = countChapterStats(chItems);
        const subParts = [`${stats.total} mục`];
        if (stats.guides > 0) subParts.push(`${stats.guides} đọc sâu`);
        if (stats.done > 0) subParts.push(`${stats.done}/${stats.total} hiểu`);
        items.push(`
        <button class="toc-item" type="button" data-jump-face="${pos.faceIndex}">
            <span class="toc-item-left">
                <span class="toc-icon">${svgIcon(ch.icon)}</span>
                <span>
                    <span class="toc-name">${idx + 1}. ${escapeHtml(ch.label)}</span><br>
                    <span class="toc-sub">${escapeHtml(subParts.join(' · '))}</span>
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
    closeGuideReader();
    closeAboutModal();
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
    closeGuideReader();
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
    const guideReader = document.getElementById('guideReader');
    const guideClose = document.getElementById('guideClose');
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
    guideClose?.addEventListener('click', closeGuideReader);
    guideReader?.addEventListener('click', (e) => {
        if (e.target === guideReader) closeGuideReader();
    });

    document.getElementById('guideStatusControl')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-value]');
        if (!btn || !appState.activeGuideId) return;
        setResourceStatus(appState.activeGuideId, btn.getAttribute('data-value'));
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
        // Không kích hoạt mở Reading Sheet khi người dùng bấm link ngoài
        if (e.target.closest('[data-ext-link="true"]')) {
            e.stopPropagation();
            return;
        }

        const copyBtn = e.target.closest('[data-copy-code]');
        if (copyBtn) {
            e.stopPropagation();
            copyCodeFromButton(copyBtn);
            return;
        }

        const favBtn = e.target.closest('[data-fav-id]');
        if (favBtn) {
            e.stopPropagation();
            toggleFavorite(favBtn.getAttribute('data-fav-id'));
            return;
        }

        const jumpGuideBtn = e.target.closest('[data-jump-guide-face]');
        if (jumpGuideBtn) {
            const targetFace = parseInt(jumpGuideBtn.getAttribute('data-jump-guide-face'), 10);
            if (!isNaN(targetFace) && typeof jumpToFace === 'function') {
                closeGuideReader();
                jumpToFace(targetFace);
            }
            return;
        }

        const jumpChapterBtn = e.target.closest('[data-jump-chapter]');
        if (jumpChapterBtn) {
            const chId = jumpChapterBtn.getAttribute('data-jump-chapter');
            const pos = appState.chapterStartMap.get(chId);
            if (pos && typeof jumpToFace === 'function') {
                jumpToFace(pos.faceIndex);
            }
            return;
        }

        const openGuideBtn = e.target.closest('[data-open-guide]');
        if (openGuideBtn) {
            const guideId = openGuideBtn.getAttribute('data-open-guide');
            if (guideId) {
                e.stopPropagation();
                openGuideReader(guideId);
            }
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
        const target = e.target;
        const tag = target?.tagName;
        if (e.key === 'Escape') {
            if (appState.activeGuideId) {
                closeGuideReader();
                return;
            }
            closeAboutModal();
            closeSettings();
            return;
        }
        const guideOpen = document.getElementById('guideReader')?.classList.contains('is-open');
        const modalOpen = document.getElementById('aboutModal')?.classList.contains('is-open');
        if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && !target?.isContentEditable && !guideOpen && !modalOpen) {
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
