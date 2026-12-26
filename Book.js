/**
 * BOOK LOGIC CONTROLLER
 * Quản lý lật trang 3D trên Desktop, Single-Page trên Mobile/Tablet dọc,
 * vuốt cảm ứng, phím tắt, tiến độ đọc và lưu trang gần nhất.
 */

const LAST_SHEET_KEY = 'hosheno_last_sheet';
const mobileQuery = window.matchMedia('(max-width: 820px)');

let currentLocation = 1; // Desktop: 1 = bìa trước, 2..numOfPages = mở, numOfPages+1 = bìa sau
let mobileFaceIndex = 0; // Mobile: 0 = bìa trước, 1..faces.length-1 = từng mặt
let slideDirection = 'next';
let numOfPages = 0;
let maxLocation = 0;
let isMobileMode = mobileQuery.matches;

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

function saveProgress() {
    try {
        const sheet = isMobileMode
            ? Math.max(1, (getFaces()[mobileFaceIndex]?.sheetIdx ?? 0) + 1)
            : Math.max(1, Math.min(numOfPages, currentLocation > 1 ? currentLocation - 1 : 1));
        if (sheet > 1) localStorage.setItem(LAST_SHEET_KEY, String(sheet));
    } catch (_) {}
}

function getSavedSheet() {
    try {
        const raw = parseInt(localStorage.getItem(LAST_SHEET_KEY), 10);
        if (!isNaN(raw) && raw >= 2 && raw <= numOfPages) return raw;
    } catch (_) {}
    return null;
}

function updateResumeButton() {
    const btn = document.getElementById('btnResumeBook');
    const span = document.getElementById('resumeSheetNum');
    if (!btn || !span) return;
    const saved = getSavedSheet();
    if (saved) {
        span.textContent = String(saved);
        btn.classList.remove('hidden');
    } else {
        btn.classList.add('hidden');
    }
}

function resetScroll() {
    document.querySelectorAll('.page-content').forEach((el) => { el.scrollTop = 0; });
}

function setProgressBar(ratio) {
    const bar = document.getElementById('readingProgressBar');
    if (bar) bar.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
}

function syncUI() {
    const container = document.getElementById('bookContainer');
    const controls = document.getElementById('controls');
    const input = document.getElementById('pageInput');
    const totalEl = document.getElementById('totalPages');
    const spreadInfo = document.getElementById('spreadInfo');
    const prevBtns = [document.getElementById('btnPrev'), document.getElementById('sidePrev')];
    const nextBtns = [document.getElementById('btnNext'), document.getElementById('sideNext')];

    const faces = getFaces();

    if (isMobileMode) {
        const totalFaces = faces.length;
        mobileFaceIndex = Math.max(0, Math.min(totalFaces - 1, mobileFaceIndex));

        faces.forEach((f, idx) => {
            const active = idx === mobileFaceIndex;
            f.el.setAttribute('data-face-active', active ? 'true' : 'false');
            if (active) f.el.setAttribute('data-slide-dir', slideDirection);
        });

        container?.classList.remove('book-open-state', 'book-closed-back');
        const isFirst = mobileFaceIndex === 0;
        const isLast = mobileFaceIndex >= totalFaces - 1;

        controls?.classList.toggle('disabled', isFirst);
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
            else spreadInfo.textContent = faces[mobileFaceIndex]?.el.getAttribute('data-page-label') || `Mặt ${mobileFaceIndex + 1}`;
        }
    } else {
        faces.forEach((f) => {
            f.el.removeAttribute('data-face-active');
            f.el.removeAttribute('data-slide-dir');
        });

        const pages = getPages();
        pages.forEach((page, idx) => {
            const flipped = idx < currentLocation - 1;
            page.classList.toggle('flipped', flipped);
            page.style.zIndex = String(flipped ? idx + 1 : numOfPages - idx);
        });

        const isFirst = currentLocation === 1;
        const isLast = currentLocation === maxLocation;

        container?.classList.toggle('book-open-state', !isFirst && !isLast);
        container?.classList.toggle('book-closed-back', isLast);
        controls?.classList.toggle('disabled', isFirst);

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
                const left = pages[currentLocation - 2]?.querySelector(':scope > .back')?.getAttribute('data-page-label');
                const right = pages[currentLocation - 1]?.querySelector(':scope > .front')?.getAttribute('data-page-label');
                spreadInfo.textContent = left && right ? `${left} · ${right}` : (left || right || `Tờ ${currentLocation - 1}`);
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

function jumpToSheet(sheetNumber, highlightName = null) {
    const clamped = Math.max(1, Math.min(numOfPages, sheetNumber));

    if (isMobileMode) {
        const faces = getFaces();
        let target = faces.findIndex((f) => f.sheetIdx === clamped - 1);
        if (highlightName) {
            const exact = faces.findIndex((f) => f.el.querySelector(`[data-resource-name="${CSS.escape(highlightName)}"]`));
            if (exact !== -1) target = exact;
        }
        const nextIdx = target >= 0 ? target : 1;
        slideDirection = nextIdx >= mobileFaceIndex ? 'next' : 'prev';
        mobileFaceIndex = nextIdx;
    } else {
        if (highlightName) {
            const pages = getPages();
            const foundIdx = pages.findIndex((p) => p.querySelector(`[data-resource-name="${CSS.escape(highlightName)}"]`));
            if (foundIdx !== -1) {
                const inBack = Boolean(pages[foundIdx].querySelector(':scope > .back')?.querySelector(`[data-resource-name="${CSS.escape(highlightName)}"]`));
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

    if (highlightName) {
        setTimeout(() => {
            const el = document.querySelector(`[data-resource-name="${CSS.escape(highlightName)}"]`);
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

    let raw = parseInt(input.value, 10);
    if (isMobileMode) {
        const total = getFaces().length;
        raw = isNaN(raw) ? 1 : Math.max(1, Math.min(total, raw));
        slideDirection = raw - 1 >= mobileFaceIndex ? 'next' : 'prev';
        mobileFaceIndex = raw - 1;
    } else {
        raw = isNaN(raw) ? 1 : Math.max(1, Math.min(numOfPages, raw));
        currentLocation = raw + 1;
    }
    input.value = String(raw);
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
        const saved = getSavedSheet();
        if (saved) jumpToSheet(saved);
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
        if (e.target.closest('a, button, input, select, .resource-item, .toc-item, .cover-front .front, .cover-back .back')) return;
        const face = e.target.closest('.front, .back');
        if (!face) return;
        if (face.classList.contains('front')) goNext();
        else if (face.classList.contains('back')) goPrev();
    });

    // Vuốt cảm ứng trái/phải
    let startX = 0;
    let startY = 0;
    const stage = document.getElementById('bookContainer');
    stage?.addEventListener('touchstart', (e) => {
        const t = e.changedTouches[0];
        startX = t.clientX;
        startY = t.clientY;
    }, { passive: true });
    stage?.addEventListener('touchend', (e) => {
        const t = e.changedTouches[0];
        const dx = t.clientX - startX;
        const dy = t.clientY - startY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            if (dx < 0) goNext();
            else goPrev();
        }
    }, { passive: true });
});

document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
    else if (e.key === 'Home') { e.preventDefault(); closeBook(); }
    else if (e.key === 'End') {
        e.preventDefault();
        slideDirection = 'next';
        if (isMobileMode) mobileFaceIndex = getFaces().length - 1;
        else currentLocation = maxLocation;
        syncUI();
    } else if (e.key === '/') {
        const search = document.getElementById('searchInput');
        if (search) { e.preventDefault(); search.focus(); }
    } else if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
        document.getElementById('searchResults')?.classList.add('hidden');
        document.getElementById('mainNav')?.classList.remove('open');
        document.getElementById('mobileMenuBtn')?.setAttribute('aria-expanded', 'false');
    }
});

mobileQuery.addEventListener('change', (e) => {
    if (isMobileMode === e.matches) return;
    isMobileMode = e.matches;

    if (isMobileMode) {
        if (currentLocation === 1) mobileFaceIndex = 0;
        else if (currentLocation === maxLocation) mobileFaceIndex = getFaces().length - 1;
        else mobileFaceIndex = Math.max(1, (currentLocation - 2) * 2 + 1);
    } else {
        const faces = getFaces();
        if (mobileFaceIndex === 0) currentLocation = 1;
        else if (mobileFaceIndex >= faces.length - 1) currentLocation = maxLocation;
        else currentLocation = Math.min(maxLocation, Math.max(2, (faces[mobileFaceIndex]?.sheetIdx ?? 0) + 2));
    }
    syncUI();
});