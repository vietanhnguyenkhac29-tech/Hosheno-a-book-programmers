/**
 * BOOK LOGIC CONTROLLER
 * Quản lý lật trang 3D trên Desktop, Single-Page trên Mobile/Tablet dọc,
 * vuốt cảm ứng, phím tắt, tiến độ đọc, accessibility (inert) và lưu vị trí đọc.
 */

const LAST_SHEET_KEY = 'hosheno_last_sheet';
const mobileQuery = window.matchMedia('(max-width: 820px)');

let currentLocation = 1; // Desktop: 1 = bìa trước, 2..numOfPages = mở, numOfPages+1 = bìa sau
let mobileFaceIndex = 0; // Mobile: 0 = bìa trước, 1..faces.length-1 = từng mặt
let slideDirection = 'next';
let numOfPages = 0;
let maxLocation = 0;
let isMobileMode = mobileQuery.matches;
let pageFeedbackTimer = null;

function iconSVG(name, cls = '') {
    const extra = cls ? ` ${cls}` : '';
    return `<svg class="icon${extra}" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}

function cssEscape(value) {
    const str = String(value ?? '');
    if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
        return CSS.escape(str);
    }
    return str.replace(/["\\\n\r\f]/g, (ch) => {
        if (ch === '\n') return '\\a ';
        if (ch === '\r') return '\\d ';
        if (ch === '\f') return '\\c ';
        return `\\${ch}`;
    });
}

const getPages = () => Array.from(document.querySelectorAll('.page'));

function getFaces() {
    const faces = [];
    getPages().forEach((page, sheetIdx) => {
        const front = page.querySelector(':scope > .front');
        const back = page.querySelector(':scope > .back');
        if (front) faces.push({ el: front, sheetIdx, side: 'front' });
        if (back) faces.push({ el: back, sheetIdx, side: 'back' });
    });
    return faces;
}

function getVisibleFaces() {
    if (isMobileMode) {
        const face = getFaces()[mobileFaceIndex]?.el;
        return face ? [face] : [];
    }
    const pages = getPages();
    if (pages.length === 0) return [];
    if (currentLocation === 1) {
        const front = pages[0]?.querySelector(':scope > .front');
        return front ? [front] : [];
    }
    if (currentLocation === maxLocation) {
        const back = pages[pages.length - 1]?.querySelector(':scope > .back');
        return back ? [back] : [];
    }
    const left = pages[currentLocation - 2]?.querySelector(':scope > .back');
    const right = pages[currentLocation - 1]?.querySelector(':scope > .front');
    return [left, right].filter(Boolean);
}

function showPageFeedback(message) {
    const el = document.getElementById('pageFeedback');
    if (!el) return;
    if (pageFeedbackTimer) {
        clearTimeout(pageFeedbackTimer);
        pageFeedbackTimer = null;
    }
    el.textContent = message;
    el.classList.toggle('visible', Boolean(message));
    if (message) {
        pageFeedbackTimer = setTimeout(() => {
            el.textContent = '';
            el.classList.remove('visible');
            pageFeedbackTimer = null;
        }, 2600);
    }
}

function saveProgress() {
    if (numOfPages < 2) return;
    try {
        if (isMobileMode) {
            const faces = getFaces();
            if (mobileFaceIndex <= 0 || mobileFaceIndex >= faces.length - 1) return;
            const currentFace = faces[mobileFaceIndex];
            if (!currentFace) return;
            const sheet = currentFace.sheetIdx + 1;
            const side = currentFace.side === 'back' ? 'back' : 'front';
            localStorage.setItem(LAST_SHEET_KEY, JSON.stringify({ sheet, side }));
        } else {
            // Không lưu bìa trước hoặc bìa sau — giữ lại trang nội dung gần nhất
            if (currentLocation <= 2 || currentLocation >= maxLocation) return;
            const sheet = Math.max(2, Math.min(numOfPages - 1, currentLocation - 1));
            localStorage.setItem(LAST_SHEET_KEY, JSON.stringify({ sheet, side: 'back' }));
        }
    } catch (_) {}
}

function getSavedProgress() {
    if (numOfPages < 2) return null;
    try {
        const raw = localStorage.getItem(LAST_SHEET_KEY);
        if (!raw) return null;
        const trimmed = raw.trim();

        // Tương thích ngược với dữ liệu cũ dạng số nguyên ("5")
        if (/^\d+$/.test(trimmed)) {
            const num = parseInt(trimmed, 10);
            if (!isNaN(num) && num >= 2) {
                const safeSheet = Math.min(numOfPages - 1, num);
                return safeSheet >= 2 ? { sheet: safeSheet, side: 'back' } : null;
            }
            return null;
        }

        const parsed = JSON.parse(trimmed);
        if (!parsed || typeof parsed !== 'object') return null;
        const sheet = Number(parsed.sheet);
        const side = parsed.side === 'back' ? 'back' : parsed.side === 'front' ? 'front' : null;
        if (!Number.isInteger(sheet) || !side) return null;
        if (sheet < 1 || sheet > numOfPages) return null;
        // Không khôi phục bìa trước hoặc bìa sau
        if (sheet === 1 && side === 'front') return null;
        if (sheet === numOfPages && side === 'back') return null;
        return { sheet, side };
    } catch (_) {
        return null;
    }
}

function updateResumeButton() {
    const btn = document.getElementById('btnResumeBook');
    if (!btn) return;
    const saved = getSavedProgress();
    if (!saved) {
        btn.classList.add('hidden');
        return;
    }

    if (isMobileMode) {
        const faces = getFaces();
        const faceIdx = faces.findIndex((f) => f.sheetIdx === saved.sheet - 1 && f.side === saved.side);
        if (faceIdx <= 0 || faceIdx >= faces.length - 1) {
            btn.classList.add('hidden');
            return;
        }
        btn.innerHTML = `${iconSVG('history')} Đọc tiếp mặt <span id="resumeSheetNum">${faceIdx + 1}</span>`;
    } else {
        const targetLoc = Math.min(
            maxLocation - 1,
            Math.max(2, saved.side === 'back' ? saved.sheet + 1 : saved.sheet)
        );
        const desktopSheet = Math.max(1, targetLoc - 1);
        btn.innerHTML = `${iconSVG('history')} Đọc tiếp tờ <span id="resumeSheetNum">${desktopSheet}</span>`;
    }
    btn.classList.remove('hidden');
}

function resetScroll() {
    getVisibleFaces().forEach((face) => {
        face.querySelectorAll('.page-content').forEach((el) => {
            el.scrollTop = 0;
        });
    });
}

function setProgressBar(ratio) {
    const bar = document.getElementById('readingProgressBar');
    if (bar) bar.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
}

function getFaceDisplayLabel(el, fallback = '') {
    if (!el) return fallback;
    const catLabel = el.getAttribute('data-category-label');
    const part = el.getAttribute('data-part');
    const totalParts = Number(el.getAttribute('data-total-parts') || 0);
    if (catLabel) {
        return totalParts > 1 && part ? `${catLabel} (${part}/${totalParts})` : catLabel;
    }
    return el.getAttribute('data-page-label') || fallback;
}

function formatSpreadLabel(leftEl, rightEl, fallback) {
    if (!leftEl && !rightEl) return fallback;
    if (leftEl && rightEl) {
        const leftCat = leftEl.getAttribute('data-category-label');
        const rightCat = rightEl.getAttribute('data-category-label');
        if (leftCat && rightCat && leftCat === rightCat) {
            const leftPart = Number(leftEl.getAttribute('data-part') || 0);
            const rightPart = Number(rightEl.getAttribute('data-part') || 0);
            const totalParts = Number(leftEl.getAttribute('data-total-parts') || rightEl.getAttribute('data-total-parts') || 0);
            if (totalParts > 1 && leftPart && rightPart) {
                return leftPart === rightPart
                    ? `${leftCat} (${leftPart}/${totalParts})`
                    : `${leftCat} (${leftPart}–${rightPart}/${totalParts})`;
            }
            return leftCat;
        }
        const leftLabel = getFaceDisplayLabel(leftEl);
        const rightLabel = getFaceDisplayLabel(rightEl);
        if (leftLabel && rightLabel) return `${leftLabel} · ${rightLabel}`;
        return leftLabel || rightLabel || fallback;
    }
    return getFaceDisplayLabel(leftEl || rightEl, fallback);
}

function syncUI() {
    const container = document.getElementById('bookContainer');
    const controls = document.getElementById('controls');
    const input = document.getElementById('pageInput');
    const inputLabel = document.getElementById('pageInputLabel');
    const btnJump = document.getElementById('btnJump');
    const totalEl = document.getElementById('totalPages');
    const spreadInfo = document.getElementById('spreadInfo');
    const prevBtns = [document.getElementById('btnPrev'), document.getElementById('sidePrev')];
    const nextBtns = [document.getElementById('btnNext'), document.getElementById('sideNext')];

    const faces = getFaces();

    if (inputLabel) inputLabel.textContent = isMobileMode ? 'Mặt' : 'Tờ';
    if (input) input.setAttribute('aria-label', isMobileMode ? 'Số mặt sách' : 'Số tờ sách');
    if (btnJump) btnJump.setAttribute('aria-label', isMobileMode ? 'Nhảy tới mặt sách' : 'Nhảy tới tờ sách');

    if (isMobileMode) {
        const totalFaces = faces.length;
        mobileFaceIndex = Math.max(0, Math.min(Math.max(0, totalFaces - 1), mobileFaceIndex));

        faces.forEach((f, idx) => {
            const active = idx === mobileFaceIndex;
            f.el.setAttribute('data-face-active', active ? 'true' : 'false');
            f.el.inert = !active;
            if (active) f.el.setAttribute('data-slide-dir', slideDirection);
        });

        container?.classList.remove('book-open-state', 'book-closed-back');
        const isFirst = mobileFaceIndex === 0;
        const isLast = mobileFaceIndex >= totalFaces - 1;

        if (controls) {
            controls.classList.toggle('disabled', isFirst);
            controls.inert = isFirst;
        }
        if (totalEl) totalEl.textContent = String(totalFaces);
        if (input) {
            input.max = String(totalFaces);
            input.value = String(mobileFaceIndex + 1);
        }
        prevBtns.forEach((b) => { if (b) b.disabled = isFirst; });
        nextBtns.forEach((b) => { if (b) b.disabled = isLast; });
        setProgressBar(totalFaces > 1 ? mobileFaceIndex / (totalFaces - 1) : 0);

        if (spreadInfo) {
            if (isFirst) spreadInfo.textContent = 'Bìa trước';
            else if (isLast) spreadInfo.textContent = 'Bìa sau';
            else spreadInfo.textContent = getFaceDisplayLabel(faces[mobileFaceIndex]?.el, `Mặt ${mobileFaceIndex + 1}`);
        }
    } else {
        const pages = getPages();
        const visibleSet = new Set(getVisibleFaces());

        faces.forEach((f) => {
            f.el.removeAttribute('data-face-active');
            f.el.removeAttribute('data-slide-dir');
            f.el.inert = !visibleSet.has(f.el);
        });

        pages.forEach((page, idx) => {
            const flipped = idx < currentLocation - 1;
            page.classList.toggle('flipped', flipped);
            page.style.zIndex = String(flipped ? idx + 1 : numOfPages - idx);
        });

        const isFirst = currentLocation === 1;
        const isLast = currentLocation === maxLocation;

        container?.classList.toggle('book-open-state', !isFirst && !isLast);
        container?.classList.toggle('book-closed-back', isLast);
        if (controls) {
            controls.classList.toggle('disabled', isFirst);
            controls.inert = isFirst;
        }

        if (totalEl) totalEl.textContent = String(numOfPages);
        if (input) {
            input.max = String(numOfPages);
            input.value = String(isFirst ? 1 : Math.min(numOfPages, currentLocation - 1));
        }
        prevBtns.forEach((b) => { if (b) b.disabled = isFirst; });
        nextBtns.forEach((b) => { if (b) b.disabled = isLast; });
        setProgressBar(maxLocation > 1 ? (currentLocation - 1) / (maxLocation - 1) : 0);

        if (spreadInfo) {
            if (isFirst) spreadInfo.textContent = 'Bìa trước';
            else if (isLast) spreadInfo.textContent = 'Bìa sau';
            else {
                const leftEl = pages[currentLocation - 2]?.querySelector(':scope > .back');
                const rightEl = pages[currentLocation - 1]?.querySelector(':scope > .front');
                spreadInfo.textContent = formatSpreadLabel(leftEl, rightEl, `Tờ ${currentLocation - 1}`);
            }
        }
    }

    updateResumeButton();
}

function refreshBookLogic() {
    numOfPages = getPages().length;
    maxLocation = numOfPages + 1;
    currentLocation = Math.max(1, Math.min(maxLocation, currentLocation));
    syncUI();
}

function openBook() {
    slideDirection = 'next';
    if (isMobileMode) mobileFaceIndex = 1;
    else currentLocation = 2;
    resetScroll();
    syncUI();
    saveProgress();
}

function closeBook() {
    slideDirection = 'prev';
    currentLocation = 1;
    mobileFaceIndex = 0;
    resetScroll();
    syncUI();
}

function goNext() {
    slideDirection = 'next';
    if (isMobileMode) {
        if (mobileFaceIndex < getFaces().length - 1) {
            mobileFaceIndex++;
            resetScroll();
            syncUI();
            saveProgress();
        }
    } else if (currentLocation < maxLocation) {
        currentLocation++;
        resetScroll();
        syncUI();
        saveProgress();
    }
}

function goPrev() {
    slideDirection = 'prev';
    if (isMobileMode) {
        if (mobileFaceIndex > 0) {
            mobileFaceIndex--;
            resetScroll();
            syncUI();
            saveProgress();
        }
    } else if (currentLocation > 1) {
        currentLocation--;
        resetScroll();
        syncUI();
        saveProgress();
    }
}

function jumpToSavedProgress(saved) {
    if (!saved) return;
    if (isMobileMode) {
        const faces = getFaces();
        const idx = faces.findIndex((f) => f.sheetIdx === saved.sheet - 1 && f.side === saved.side);
        if (idx <= 0 || idx >= faces.length - 1) return;
        slideDirection = idx >= mobileFaceIndex ? 'next' : 'prev';
        mobileFaceIndex = idx;
    } else {
        currentLocation = Math.min(
            maxLocation - 1,
            Math.max(2, saved.side === 'back' ? saved.sheet + 1 : saved.sheet)
        );
    }
    resetScroll();
    syncUI();
    saveProgress();
}

function jumpToSheet(sheetNumber, highlightName = null) {
    const clamped = Math.max(1, Math.min(numOfPages, sheetNumber));
    const escapedName = highlightName ? cssEscape(highlightName) : null;

    if (isMobileMode) {
        const faces = getFaces();
        let target = faces.findIndex((f) => f.sheetIdx === clamped - 1);
        if (escapedName) {
            const exact = faces.findIndex((f) => f.el.querySelector(`[data-resource-name="${escapedName}"]`));
            if (exact !== -1) target = exact;
        }
        const nextIdx = target >= 0 ? target : 1;
        slideDirection = nextIdx >= mobileFaceIndex ? 'next' : 'prev';
        mobileFaceIndex = nextIdx;
    } else {
        if (escapedName) {
            const pages = getPages();
            const foundIdx = pages.findIndex((p) => p.querySelector(`[data-resource-name="${escapedName}"]`));
            if (foundIdx !== -1) {
                const inBack = Boolean(
                    pages[foundIdx].querySelector(':scope > .back')?.querySelector(`[data-resource-name="${escapedName}"]`)
                );
                currentLocation = Math.max(2, inBack ? foundIdx + 2 : foundIdx + 1);
            } else {
                currentLocation = Math.min(maxLocation, clamped + 1);
            }
        } else {
            currentLocation = Math.min(maxLocation, clamped + 1);
        }
    }

    resetScroll();
    syncUI();
    saveProgress();

    if (escapedName) {
        setTimeout(() => {
            const el = document.querySelector(`[data-resource-name="${escapedName}"]`);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.classList.add('highlight');
                setTimeout(() => el.classList.remove('highlight'), 2200);
            }
        }, 300);
    }
}

function jumpToFaceById(pageId, side = 'front') {
    const sheetIdx = getPages().findIndex((p) => p.id === pageId);
    if (sheetIdx === -1) return;

    if (isMobileMode) {
        const fIdx = getFaces().findIndex((f) => f.sheetIdx === sheetIdx && f.side === side);
        const nextIdx = fIdx !== -1 ? fIdx : 0;
        slideDirection = nextIdx >= mobileFaceIndex ? 'next' : 'prev';
        mobileFaceIndex = nextIdx;
    } else {
        currentLocation = Math.max(2, Math.min(maxLocation, side === 'back' ? sheetIdx + 2 : sheetIdx + 1));
    }

    resetScroll();
    syncUI();
    saveProgress();
}

function handleInputJump() {
    const input = document.getElementById('pageInput');
    if (!input) return;

    const rawText = input.value.trim();
    const parsed = parseInt(rawText, 10);
    const total = isMobileMode ? getFaces().length : numOfPages;
    const unit = isMobileMode ? 'mặt' : 'tờ';

    let target;
    if (rawText === '' || isNaN(parsed) || parsed < 1) {
        target = 1;
        showPageFeedback(`Đã chuyển về ${unit} đầu tiên`);
    } else if (parsed > total) {
        target = total;
        showPageFeedback(`Đã chuyển tới ${unit} cuối`);
    } else {
        target = parsed;
        showPageFeedback('');
    }

    if (isMobileMode) {
        slideDirection = target - 1 >= mobileFaceIndex ? 'next' : 'prev';
        mobileFaceIndex = target - 1;
    } else {
        currentLocation = Math.min(maxLocation, target + 1);
    }

    input.value = String(target);
    resetScroll();
    syncUI();
    saveProgress();
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnOpenBook')?.addEventListener('click', openBook);
    document.getElementById('btnCloseBook')?.addEventListener('click', closeBook);
    document.getElementById('btnPrev')?.addEventListener('click', goPrev);
    document.getElementById('btnNext')?.addEventListener('click', goNext);
    document.getElementById('sidePrev')?.addEventListener('click', goPrev);
    document.getElementById('sideNext')?.addEventListener('click', goNext);
    document.getElementById('btnJump')?.addEventListener('click', handleInputJump);
    document.getElementById('btnResumeBook')?.addEventListener('click', () => {
        const saved = getSavedProgress();
        if (saved) jumpToSavedProgress(saved);
    });

    document.getElementById('pageInput')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleInputJump();
        }
    });

    // Click trực tiếp lên mặt trang trên Desktop để lật sách
    document.getElementById('book')?.addEventListener('click', (e) => {
        if (isMobileMode) return;
        if (window.getSelection()?.toString()) return;
        if (e.target.closest('a, button, input, select, .resource-item, .toc-item, .cover-front .front, .cover-back .back, .intro-page p, .intro-page ul, .intro-page li, .intro-tips, .signature')) return;
        const face = e.target.closest('.front, .back');
        if (!face) return;
        if (face.classList.contains('front')) goNext();
        else if (face.classList.contains('back')) goPrev();
    });

    // Vuốt cảm ứng trái/phải (chỉ ở chế độ Mobile/Tablet dọc)
    let activeTouchId = null;
    let startX = 0;
    let startY = 0;
    const resetTouch = () => {
        activeTouchId = null;
        startX = 0;
        startY = 0;
    };

    const stage = document.getElementById('bookContainer');
    stage?.addEventListener('touchstart', (e) => {
        if (!isMobileMode) return;
        if (e.touches.length > 1) {
            resetTouch();
            return;
        }
        if (e.target.closest('a, button, input, select')) {
            resetTouch();
            return;
        }
        const t = e.changedTouches[0];
        if (!t) return;
        activeTouchId = t.identifier;
        startX = t.clientX;
        startY = t.clientY;
    }, { passive: true });

    stage?.addEventListener('touchcancel', () => {
        if (!isMobileMode) return;
        resetTouch();
    }, { passive: true });

    stage?.addEventListener('touchend', (e) => {
        if (!isMobileMode || activeTouchId === null) return;
        const t = Array.from(e.changedTouches).find((touch) => touch.identifier === activeTouchId);
        if (!t) return;
        const dx = t.clientX - startX;
        const dy = t.clientY - startY;
        resetTouch();
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            if (dx < 0) goNext();
            else goPrev();
        }
    }, { passive: true });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const searchResults = document.getElementById('searchResults');
        const searchInput = document.getElementById('searchInput');
        if (searchInput && document.activeElement === searchInput && searchResults && !searchResults.classList.contains('hidden')) {
            e.preventDefault();
        }
        searchResults?.classList.add('hidden');
        searchInput?.setAttribute('aria-expanded', 'false');
        document.getElementById('mainNav')?.classList.remove('open');
        document.getElementById('mobileMenuBtn')?.setAttribute('aria-expanded', 'false');
        document.querySelectorAll('dialog.modal-dialog[open]').forEach((dialog) => {
            if (typeof dialog.close === 'function') dialog.close();
            else dialog.removeAttribute('open');
        });
        return;
    }

    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
    else if (e.key === 'Home') { e.preventDefault(); closeBook(); }
    else if (e.key === 'End') {
        e.preventDefault();
        slideDirection = 'next';
        if (isMobileMode) mobileFaceIndex = Math.max(0, getFaces().length - 1);
        else currentLocation = maxLocation;
        resetScroll();
        syncUI();
        saveProgress();
    } else if (e.key === '/') {
        const search = document.getElementById('searchInput');
        if (search) { e.preventDefault(); search.focus(); }
    }
});

mobileQuery.addEventListener('change', (e) => {
    if (isMobileMode === e.matches) return;
    isMobileMode = e.matches;

    if (isMobileMode) {
        if (currentLocation === 1) mobileFaceIndex = 0;
        else if (currentLocation === maxLocation) mobileFaceIndex = Math.max(0, getFaces().length - 1);
        else mobileFaceIndex = Math.max(1, (currentLocation - 2) * 2 + 1);
    } else {
        const faces = getFaces();
        if (mobileFaceIndex === 0) currentLocation = 1;
        else if (mobileFaceIndex >= faces.length - 1) currentLocation = maxLocation;
        else {
            const f = faces[mobileFaceIndex];
            currentLocation = Math.min(maxLocation, Math.max(2, (f?.sheetIdx ?? 0) + (f?.side === 'back' ? 2 : 1)));
        }
    }
    syncUI();
});