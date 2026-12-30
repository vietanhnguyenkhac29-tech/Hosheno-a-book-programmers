/**
 * HOSHENO BOOK CONTROLLER
 * - Fit 100% viewport động trên cả Web (2 trang) và App/Mobile (1 trang)
 * - Chuyển động mở/đóng/lật trang 3D mượt mà, không nhấp nháy z-index
 * - Hỗ trợ vuốt cảm ứng (có tách biệt cuộn dọc), bàn phím, âm thanh lật giấy nhẹ
 */

// --- TRẠNG THÁI SÁCH ---
let pages = [];               // Danh sách thẻ .page (tờ giấy vật lý)
let faces = [];               // Danh sách mặt .front / .back (dùng cho chế độ 1 trang)
let numOfSheets = 0;          // Tổng số tờ giấy (gồm bìa trước & bìa sau)
let currentSheetLoc = 0;      // Số tờ đã lật sang trái: 0 = bìa trước đóng, numOfSheets = bìa sau đóng
let currentFaceIdx = 0;       // Chỉ số mặt hiện tại (chế độ 1 trang): 0 .. faces.length - 1
let layoutMode = 'spread';    // 'spread' | 'single'
let flipTimers = new WeakMap();
let cascadeTimers = [];
let idlePillTimer = null;
let audioCtx = null;
let isAnimatingSingle = false;
let turnZCounter = 1000;      // Xếp z-index động cho các tờ đang lật, tránh kẹt cùng 999
let lastFocusedSpreadSide = 'right'; // Ghi nhớ mặt vừa đọc khi chuyển spread <-> single

// --- CẤU HÌNH KÍCH THƯỚC FULL-VIEWPORT ---
function getViewportSize() {
    const vv = window.visualViewport;
    return {
        w: vv ? vv.width : window.innerWidth,
        h: vv ? vv.height : window.innerHeight
    };
}

function getPreferredViewMode() {
    try {
        const saved = localStorage.getItem('hosheno_view_mode');
        if (saved === 'spread' || saved === 'single' || saved === 'auto') return saved;
    } catch (_) {}
    return 'auto';
}

function resolveMode(pref) {
    const { w, h } = getViewportSize();
    if (pref === 'single') return 'single';
    if (pref === 'spread') return w >= 600 ? 'spread' : 'single';
    // Tự động: điện thoại / màn dọc dùng 1 trang full màn; tablet ngang & desktop dùng 2 trang mở rộng
    return (w < 820 || w < h * 1.08) ? 'single' : 'spread';
}

/**
 * Tính toán --book-w & --book-h sao cho sách luôn chiếm tối đa màn hình
 * mà vẫn giữ tỉ lệ đẹp mắt, chừa khoảng thở tinh tế cho bóng đổ và nút mũi tên.
 */
function updateBookScale() {
    const { w, h } = getViewportSize();
    const root = document.documentElement;
    let bookW, bookH;

    if (layoutMode === 'spread') {
        const padX = w >= 1200 ? 64 : (w >= 900 ? 44 : 26);
        const padTop = h >= 720 ? 18 : 12;
        const padBottom = h >= 720 ? 44 : 36;
        const availW = Math.max(320, w - padX * 2);
        const availH = Math.max(320, h - padTop - padBottom);

        // Giữ tỉ lệ trang sách cân đối (cho phép rộng hơn chút trên màn wide để tận dụng chiều cao)
        const targetRatio = 0.78;
        const maxRatio = 0.92;
        const minRatio = 0.6;

        bookH = availH;
        bookW = bookH * targetRatio;

        if (bookW * 2 > availW) {
            bookW = availW / 2;
            const actualRatio = bookW / bookH;
            if (actualRatio < minRatio) {
                bookH = Math.min(availH, bookW / minRatio);
            }
        } else if ((availW / 2) / availH <= maxRatio) {
            // Mở rộng nhẹ để spread ôm sát hơn trên màn 16:9 / 16:10
            bookW = Math.min(availW / 2, bookH * Math.min(maxRatio, Math.max(targetRatio, (availW / 2) / bookH * 0.94)));
        }
    } else {
        // Chế độ App / Mobile 1 trang: lấp gần như toàn bộ màn hình như Apple Books / Kindle
        const padX = w < 480 ? 10 : 18;
        const padTop = h < 660 ? 12 : 16;
        const padBottom = h < 660 ? 34 : 40;
        const availW = Math.max(260, w - padX * 2);
        const availH = Math.max(380, h - padTop - padBottom);

        bookW = Math.min(availW, 640);
        bookH = Math.min(availH, Math.round(bookW * 2.05));
        if (w >= 540 && bookW / bookH < 0.62) {
            bookW = Math.min(availW, Math.round(bookH * 0.76));
        }
    }

    root.style.setProperty('--book-w', `${Math.round(bookW)}px`);
    root.style.setProperty('--book-h', `${Math.round(bookH)}px`);
}

function getFlipDurationMs() {
    const motion = document.documentElement.getAttribute('data-motion');
    if (motion === 'reduced') return 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && motion !== 'smooth') return 0;
    if (motion === 'fast') return 420;
    return 780;
}

// --- ÂM THANH LẬT GIẤY NHẸ (WEB AUDIO API, KHÔNG CẦN FILE NGOÀI) ---
function playPageFlipSound() {
    try {
        if (localStorage.getItem('hosheno_sound') !== 'on') return;
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        if (!audioCtx) audioCtx = new AudioContext();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const duration = 0.16;
        const bufferSize = Math.floor(audioCtx.sampleRate * duration);
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            const env = Math.sin((i / bufferSize) * Math.PI);
            data[i] = (Math.random() * 2 - 1) * env * 0.22;
        }

        const source = audioCtx.createBufferSource();
        source.buffer = buffer;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1600, audioCtx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(650, audioCtx.currentTime + duration);
        filter.Q.value = 1.1;

        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.14, audioCtx.currentTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

        source.connect(filter).connect(gain).connect(audioCtx.destination);
        source.start();
    } catch (_) {
        /* Im lặng nếu trình duyệt chặn audio */
    }
}

// --- DỌN BỘ HẸN GIỜ KHI LẬT GẤP ---
function clearCascadeTimers() {
    while (cascadeTimers.length) {
        clearTimeout(cascadeTimers.pop());
    }
}

function resetScrollInEl(el) {
    if (!el) return;
    el.querySelectorAll('.page-content').forEach((c) => {
        c.scrollTop = 0;
    });
}

// --- QUẢN LÝ Z-INDEX CHUẨN 3D CHO TỜ GIẤY ---
function setSheetRestingZ(sheetIdx) {
    const page = pages[sheetIdx];
    if (!page) return;
    if (page.classList.contains('flipped')) {
        page.style.zIndex = String(sheetIdx + 1);
    } else {
        page.style.zIndex = String(numOfSheets - sheetIdx);
    }
}

function animateSheetFlip(sheetIdx, toFlipped, silent = false) {
    const page = pages[sheetIdx];
    if (!page) return;
    const isFlipped = page.classList.contains('flipped');
    if (isFlipped === toFlipped) return;

    const existing = flipTimers.get(page);
    if (existing) clearTimeout(existing);

    const dur = getFlipDurationMs();
    if (!silent) playPageFlipSound();

    if (dur === 0) {
        page.classList.toggle('flipped', toFlipped);
        page.classList.remove('is-turning');
        setSheetRestingZ(sheetIdx);
        return;
    }

    // Nâng tờ đang lật lên trên các tờ trước đó (tránh kẹt cùng z-index 999 khi lật ngược)
    turnZCounter += 1;
    page.style.zIndex = String(turnZCounter);
    page.classList.add('is-turning');
    page.classList.toggle('flipped', toFlipped);

    // Chờ hết animation rồi trả z-index nghỉ về đúng chồng trái / phải
    const timer = setTimeout(() => {
        page.classList.remove('is-turning');
        setSheetRestingZ(sheetIdx);
        flipTimers.delete(page);
        if (!document.querySelector('#book .page.is-turning')) {
            turnZCounter = 1000;
        }
    }, dur + 30);
    flipTimers.set(page, timer);
}

// --- ĐỒNG BỘ CHẾ ĐỘ 2 TRANG <-> 1 TRANG ---
function applyLayoutMode(pref = getPreferredViewMode()) {
    const nextMode = resolveMode(pref);
    const prevMode = layoutMode;
    layoutMode = nextMode;
    document.body.setAttribute('data-mode', layoutMode);

    updateBookScale();

    if (prevMode !== nextMode) {
        // Ngăn transition CSS bị dở dang gây lệch độ rộng 2 trang khi resize qua lại single <-> spread
        const scene = document.getElementById('scene');
        scene?.classList.add('no-transition');

        if (nextMode === 'single') {
            // Chuyển từ spread -> single: giữ đúng mặt trái/phải người đọc vừa dừng
            if (currentSheetLoc === 0) currentFaceIdx = 0;
            else if (currentSheetLoc >= numOfSheets) currentFaceIdx = Math.max(0, faces.length - 1);
            else {
                const candidate = lastFocusedSpreadSide === 'left'
                    ? Math.max(1, currentSheetLoc * 2 - 1)
                    : currentSheetLoc * 2;
                currentFaceIdx = Math.min(faces.length - 1, candidate);
            }
            syncSingleFacesInstant();
        } else {
            // Chuyển từ single -> spread
            lastFocusedSpreadSide = currentFaceIdx % 2 === 1 ? 'left' : 'right';
            currentSheetLoc = Math.min(numOfSheets, Math.ceil(currentFaceIdx / 2));
            syncSpreadSheetsInstant();
        }

        if (scene) {
            void scene.offsetWidth;
            requestAnimationFrame(() => scene.classList.remove('no-transition'));
        }
    }

    updateChromeUI();
}

function syncSpreadSheetsInstant() {
    clearCascadeTimers();
    pages.forEach((page, i) => {
        const pending = flipTimers.get(page);
        if (pending) {
            clearTimeout(pending);
            flipTimers.delete(page);
        }
        const flipped = i < currentSheetLoc;
        page.classList.remove('is-turning');
        page.classList.toggle('flipped', flipped);
        setSheetRestingZ(i);
    });
    const bookContainer = document.getElementById('bookContainer');
    if (bookContainer) {
        bookContainer.classList.toggle('book-open-state', currentSheetLoc > 0 && currentSheetLoc < numOfSheets);
        bookContainer.classList.toggle('book-back-state', numOfSheets > 0 && currentSheetLoc >= numOfSheets);
    }
}

function syncSingleFacesInstant() {
    faces.forEach((face, i) => {
        face.classList.remove('single-exit-next', 'single-enter-next', 'single-exit-prev', 'single-enter-prev');
        face.classList.toggle('single-active', i === currentFaceIdx);
    });
}

// --- LÀM MỚI DỮ LIỆU SAU KHI main.js RENDER DOM ---
function refreshBookLogic(options = {}) {
    clearCascadeTimers();
    pages = Array.from(document.querySelectorAll('#book .page'));
    numOfSheets = pages.length;

    faces = [];
    pages.forEach((page) => {
        const front = page.querySelector('.front');
        const back = page.querySelector('.back');
        if (front) faces.push(front);
        if (back) faces.push(back);
    });

    layoutMode = resolveMode(getPreferredViewMode());
    document.body.setAttribute('data-mode', layoutMode);
    updateBookScale();

    if (options.jumpToFirstContent && numOfSheets > 1) {
        currentSheetLoc = 1;
        currentFaceIdx = Math.min(2, faces.length - 1);
    } else if (options.keepPosition) {
        currentSheetLoc = Math.min(currentSheetLoc, numOfSheets);
        currentFaceIdx = Math.min(currentFaceIdx, Math.max(0, faces.length - 1));
    } else {
        currentSheetLoc = 0;
        currentFaceIdx = 0;
    }

    syncSpreadSheetsInstant();
    syncSingleFacesInstant();
    updateResumeButton();
    updateChromeUI();
}

// --- LƯU & HIỂN THỊ TIẾN TRÌNH ĐỌC (THEO ANCHOR ỔN ĐỊNH) ---
function findFaceByAnchor(anchor) {
    if (!anchor) return -1;
    return faces.findIndex((f) => f.getAttribute('data-face-anchor') === anchor);
}

function saveReadingProgress() {
    try {
        // Không ghi đè tiến trình đọc khi đang xem chế độ lọc tìm kiếm/danh mục
        if (typeof appState !== 'undefined' && (appState.activeFilter.category !== 'all' || appState.activeFilter.query)) {
            return;
        }
        const faceToSave = layoutMode === 'single'
            ? currentFaceIdx
            : (currentSheetLoc === 0 ? 0 : Math.min(faces.length - 1, currentSheetLoc * 2));

        // Chỉ lưu khi đang đọc phần nội dung (tránh lưu bìa trước/bìa sau)
        if (faceToSave >= 2 && faceToSave < faces.length - 1) {
            localStorage.setItem('hosheno_last_face', String(faceToSave));
            const anchor = faces[faceToSave]?.getAttribute('data-face-anchor');
            if (anchor) {
                localStorage.setItem('hosheno_last_anchor', anchor);
            }
        }
    } catch (_) {}
    updateResumeButton();
}

function getSavedFace() {
    try {
        const savedAnchor = localStorage.getItem('hosheno_last_anchor');
        if (savedAnchor) {
            const idx = findFaceByAnchor(savedAnchor);
            if (idx >= 2 && idx < faces.length - 1) return idx;
        }
        const raw = parseInt(localStorage.getItem('hosheno_last_face') || '0', 10);
        if (!isNaN(raw) && raw >= 2 && raw < faces.length - 1) return raw;
    } catch (_) {}
    return 0;
}

function updateResumeButton() {
    const savedFace = getSavedFace();
    const coverBtn = document.getElementById('btnResumeBook');
    const coverLabel = document.getElementById('resumeLabel');
    const drawerBtn = document.getElementById('drawerResumeBtn');
    const drawerText = document.getElementById('drawerResumeText');

    const hasResume = savedFace >= 2 && faces[savedFace];
    if (coverBtn) coverBtn.hidden = !hasResume;
    if (drawerBtn) drawerBtn.hidden = !hasResume;

    if (hasResume) {
        const faceTitle = faces[savedFace].getAttribute('data-face-label') || faces[savedFace].getAttribute('data-face-title');
        const sheetNum = Math.floor((savedFace + 1) / 2);
        const text = faceTitle
            ? `Đọc tiếp · ${faceTitle}`
            : (layoutMode === 'spread' ? `Đọc tiếp tờ ${sheetNum}` : `Đọc tiếp trang ${savedFace - 1}`);
        if (coverLabel) coverLabel.textContent = text;
        if (drawerText) drawerText.textContent = text;
    }
}

function resumeReading() {
    const savedFace = getSavedFace();
    if (savedFace >= 2) jumpToFace(savedFace);
    else openBook();
}

// --- CẬP NHẬT NÚT MŨI TÊN, PILL & THANH TRƯỢT TRANG ---
function updateChromeUI() {
    const prevBtn = document.getElementById('navPrev');
    const nextBtn = document.getElementById('navNext');
    const pagePill = document.getElementById('pagePill');
    const pagePillText = document.getElementById('pagePillText');
    const pagePillFill = document.getElementById('pagePillFill');
    const pageInput = document.getElementById('pageInput');
    const pageSlider = document.getElementById('pageSlider');
    const totalLabel = document.getElementById('totalPagesLabel');
    const jumpLabel = document.getElementById('jumpLabel');

    let current, total, atStart, atEnd, isOpen;

    if (layoutMode === 'spread') {
        total = Math.max(1, numOfSheets);
        current = Math.max(1, Math.min(total, currentSheetLoc === 0 ? 1 : currentSheetLoc));
        atStart = currentSheetLoc === 0;
        atEnd = currentSheetLoc >= numOfSheets;
        isOpen = !atStart && !atEnd;
        if (jumpLabel) jumpLabel.textContent = 'Chuyển tới tờ';
        if (totalLabel) totalLabel.textContent = `/ ${Math.max(1, numOfSheets - 1)}`;
        if (pagePillText) {
            const rightFace = faces[currentSheetLoc * 2];
            const label = rightFace?.getAttribute('data-face-label');
            pagePillText.textContent = label
                ? `Tờ ${currentSheetLoc}/${Math.max(1, numOfSheets - 1)} · ${label}`
                : `Tờ ${currentSheetLoc} / ${Math.max(1, numOfSheets - 1)}`;
        }
        if (pageSlider) {
            pageSlider.max = String(Math.max(1, numOfSheets - 1));
            pageSlider.value = String(Math.max(1, Math.min(numOfSheets - 1, currentSheetLoc)));
        }
        if (pageInput) {
            pageInput.max = String(Math.max(1, numOfSheets - 1));
            pageInput.value = String(Math.max(1, Math.min(numOfSheets - 1, currentSheetLoc)));
        }
        if (pagePillFill) {
            const pct = numOfSheets > 1 ? Math.round((currentSheetLoc / (numOfSheets - 1)) * 100) : 0;
            pagePillFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        }
    } else {
        total = Math.max(1, faces.length - 2);
        const contentPos = Math.max(0, Math.min(total, currentFaceIdx));
        current = Math.max(1, contentPos);
        atStart = currentFaceIdx === 0;
        atEnd = currentFaceIdx >= faces.length - 1;
        isOpen = !atStart && !atEnd;
        if (jumpLabel) jumpLabel.textContent = 'Chuyển tới trang';
        if (totalLabel) totalLabel.textContent = `/ ${Math.max(1, faces.length - 1)}`;
        if (pagePillText) {
            const faceEl = faces[currentFaceIdx];
            const customLabel = faceEl?.getAttribute('data-face-label');
            const numText = currentFaceIdx === 1
                ? 'Lời mở đầu'
                : (currentFaceIdx >= faces.length - 2
                    ? 'Kết thúc'
                    : (customLabel || `${currentFaceIdx - 1} / ${Math.max(1, faces.length - 4)}`));
            pagePillText.textContent = numText || faceEl?.getAttribute('data-face-title') || '';
        }
        if (pageSlider) {
            pageSlider.max = String(Math.max(1, faces.length - 1));
            pageSlider.value = String(Math.max(1, currentFaceIdx));
        }
        if (pageInput) {
            pageInput.max = String(Math.max(1, faces.length - 1));
            pageInput.value = String(Math.max(1, currentFaceIdx));
        }
        if (pagePillFill) {
            const pct = faces.length > 1 ? Math.round((currentFaceIdx / (faces.length - 1)) * 100) : 0;
            pagePillFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        }
    }

    if (prevBtn) prevBtn.classList.toggle('is-hidden', atStart);
    if (nextBtn) nextBtn.classList.toggle('is-hidden', atEnd);

    if (pagePill) {
        pagePill.classList.toggle('is-visible', isOpen);
        pagePill.classList.remove('is-idle');
        clearTimeout(idlePillTimer);
        if (isOpen) {
            idlePillTimer = setTimeout(() => {
                pagePill.classList.add('is-idle');
            }, 2400);
        }
    }

    const bookContainer = document.getElementById('bookContainer');
    if (bookContainer && layoutMode === 'spread') {
        bookContainer.classList.toggle('book-open-state', isOpen);
        bookContainer.classList.toggle('book-back-state', atEnd && numOfSheets > 0);
    }
}

// --- CHUYỂN MẶT MỀM MẠI Ở CHẾ ĐỘ 1 TRANG (APP / MOBILE) ---
function transitionSingleFace(targetIdx) {
    if (targetIdx === currentFaceIdx || targetIdx < 0 || targetIdx >= faces.length) return;
    if (isAnimatingSingle) return;

    const outgoing = faces[currentFaceIdx];
    const incoming = faces[targetIdx];
    if (!outgoing || !incoming) return;

    const forward = targetIdx > currentFaceIdx;
    const dur = getFlipDurationMs();
    resetScrollInEl(incoming);
    playPageFlipSound();

    if (dur === 0) {
        outgoing.classList.remove('single-active');
        incoming.classList.add('single-active');
        currentFaceIdx = targetIdx;
        saveReadingProgress();
        updateChromeUI();
        return;
    }

    isAnimatingSingle = true;
    outgoing.classList.remove('single-active');
    incoming.classList.remove('single-active');

    outgoing.classList.add(forward ? 'single-exit-next' : 'single-exit-prev');
    incoming.classList.add(forward ? 'single-enter-next' : 'single-enter-prev');

    currentFaceIdx = targetIdx;
    saveReadingProgress();
    updateChromeUI();

    setTimeout(() => {
        outgoing.classList.remove('single-exit-next', 'single-exit-prev');
        incoming.classList.remove('single-enter-next', 'single-enter-prev');
        incoming.classList.add('single-active');
        isAnimatingSingle = false;
    }, dur + 20);
}

// --- HÀNH ĐỘNG ĐIỀU HƯỚNG CHÍNH ---
function openBook() {
    clearCascadeTimers();
    if (layoutMode === 'single') {
        if (currentFaceIdx === 0) transitionSingleFace(1);
        return;
    }
    if (currentSheetLoc === 0 && numOfSheets > 0) {
        resetScrollInEl(pages[0]);
        animateSheetFlip(0, true);
        currentSheetLoc = 1;
        saveReadingProgress();
        updateChromeUI();
    }
}

function closeBook() {
    clearCascadeTimers();
    if (layoutMode === 'single') {
        if (currentFaceIdx !== 0) transitionSingleFace(0);
        return;
    }
    if (currentSheetLoc === 0) return;

    const startLoc = currentSheetLoc;
    const dur = getFlipDurationMs();
    currentSheetLoc = 0;

    // Lật xếp tầng mềm mại khi đóng sách từ bất kỳ trang nào
    const countToFlip = startLoc;
    const stagger = dur === 0 ? 0 : Math.min(55, Math.max(22, Math.round(420 / Math.max(1, countToFlip))));

    const bookContainer = document.getElementById('bookContainer');
    if (bookContainer) {
        bookContainer.classList.remove('book-open-state', 'book-back-state');
    }

    for (let step = 0; step < countToFlip; step++) {
        const sheetIdx = startLoc - 1 - step;
        const isLast = step === countToFlip - 1;
        const t = setTimeout(() => {
            animateSheetFlip(sheetIdx, false, step > 0);
            if (isLast) updateChromeUI();
        }, step * stagger);
        cascadeTimers.push(t);
    }
    updateChromeUI();
}

function goNext() {
    clearCascadeTimers();
    if (layoutMode === 'single') {
        if (currentFaceIdx < faces.length - 1) transitionSingleFace(currentFaceIdx + 1);
        return;
    }
    if (currentSheetLoc < numOfSheets) {
        const idx = currentSheetLoc;
        resetScrollInEl(pages[idx]);
        animateSheetFlip(idx, true);
        currentSheetLoc++;
        saveReadingProgress();
        updateChromeUI();
    }
}

function goPrev() {
    clearCascadeTimers();
    if (layoutMode === 'single') {
        if (currentFaceIdx > 0) transitionSingleFace(currentFaceIdx - 1);
        return;
    }
    if (currentSheetLoc > 0) {
        currentSheetLoc--;
        const idx = currentSheetLoc;
        resetScrollInEl(pages[idx]);
        animateSheetFlip(idx, false);
        saveReadingProgress();
        updateChromeUI();
    }
}

/**
 * Nhảy trực tiếp tới một mặt trang logic (dùng chung cho Mục lục, Tìm kiếm, Yêu thích, Đọc tiếp).
 */
function jumpToFace(targetFaceIdx) {
    clearCascadeTimers();
    const clampedFace = Math.max(0, Math.min(faces.length - 1, targetFaceIdx));

    if (layoutMode === 'single') {
        transitionSingleFace(clampedFace);
        return;
    }

    // Trong spread 2 trang:
    // face 0 -> sheetLoc 0 (bìa trước)
    // face 1 hoặc 2 -> sheetLoc 1 (mở bìa: trái = lời mở đầu, phải = trang 1)
    // face 3 hoặc 4 -> sheetLoc 2
    const targetLoc = clampedFace === 0
        ? 0
        : Math.min(numOfSheets, Math.floor((clampedFace + 1) / 2));

    if (targetLoc === currentSheetLoc) {
        lastFocusedSpreadSide = clampedFace % 2 === 1 ? 'left' : 'right';
        return;
    }

    lastFocusedSpreadSide = clampedFace % 2 === 1 ? 'left' : 'right';
    const dur = getFlipDurationMs();
    const diff = Math.abs(targetLoc - currentSheetLoc);
    const stagger = dur === 0 ? 0 : Math.min(60, Math.max(20, Math.round(380 / Math.max(1, diff))));
    const goingForward = targetLoc > currentSheetLoc;
    const startLoc = currentSheetLoc;

    currentSheetLoc = targetLoc;
    resetScrollInEl(faces[clampedFace]);
    saveReadingProgress();
    updateChromeUI();

    for (let step = 0; step < diff; step++) {
        const sheetIdx = goingForward ? (startLoc + step) : (startLoc - 1 - step);
        const t = setTimeout(() => {
            animateSheetFlip(sheetIdx, goingForward, step > 0);
        }, step * stagger);
        cascadeTimers.push(t);
    }
}

function handleInputJump() {
    const input = document.getElementById('pageInput');
    if (!input) return;
    let val = parseInt(input.value, 10);
    if (isNaN(val) || val < 1) val = 1;

    if (layoutMode === 'single') {
        val = Math.min(faces.length - 1, val);
        jumpToFace(val);
    } else {
        val = Math.min(numOfSheets - 1, val);
        jumpToFace(val * 2);
    }
}

// --- CỬ CHỈ VUỐT CẢM ỨNG (PHÂN BIỆT VUỐT NGANG & CUỘN DỌC) ---
function bindTouchGestures() {
    const scene = document.getElementById('scene');
    if (!scene) return;

    let startX = 0;
    let startY = 0;
    let tracking = false;
    let lockedHorizontal = false;

    scene.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        if (e.target.closest('button, a, input, textarea, select, pre, code, .code-card, .table-scroll, [contenteditable="true"]')) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        tracking = true;
        lockedHorizontal = false;
    }, { passive: true });

    scene.addEventListener('touchmove', (e) => {
        if (!tracking || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (!lockedHorizontal && Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            lockedHorizontal = true;
        }
    }, { passive: true });

    scene.addEventListener('touchend', (e) => {
        if (!tracking) return;
        tracking = false;
        if (!lockedHorizontal || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) >= 48) {
            if (dx < 0) goNext();
            else goPrev();
        }
    }, { passive: true });
}

// --- GẮN SỰ KIỆN ĐIỀU KHIỂN ---
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnOpenBook')?.addEventListener('click', openBook);
    document.getElementById('btnResumeBook')?.addEventListener('click', resumeReading);
    document.getElementById('btnCloseBook')?.addEventListener('click', closeBook);
    document.getElementById('btnBackToStart')?.addEventListener('click', closeBook);
    document.getElementById('navPrev')?.addEventListener('click', goPrev);
    document.getElementById('navNext')?.addEventListener('click', goNext);

    document.getElementById('btnJumpPage')?.addEventListener('click', handleInputJump);
    document.getElementById('pageInput')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleInputJump();
    });
    document.getElementById('pageSlider')?.addEventListener('input', (e) => {
        const pageInput = document.getElementById('pageInput');
        if (pageInput) pageInput.value = e.target.value;
    });
    document.getElementById('pageSlider')?.addEventListener('change', (e) => {
        const pageInput = document.getElementById('pageInput');
        if (pageInput) pageInput.value = e.target.value;
        handleInputJump();
    });

    // Resize mượt có debounce rAF
    let resizeRaf = null;
    const onResize = () => {
        if (resizeRaf) cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => applyLayoutMode());
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onResize, { passive: true });
    window.visualViewport?.addEventListener('resize', onResize, { passive: true });

    // Phím tắt bàn phím (bỏ qua khi đang gõ hoặc mở drawer/modal/guideReader)
    document.addEventListener('keydown', (e) => {
        const target = e.target;
        const tag = target?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return;
        const drawerOpen = document.getElementById('settingsDrawer')?.classList.contains('is-open');
        const modalOpen = document.getElementById('aboutModal')?.classList.contains('is-open');
        const guideOpen = document.getElementById('guideReader')?.classList.contains('is-open');
        if (drawerOpen || modalOpen || guideOpen) return;

        if (e.key === 'ArrowRight') {
            e.preventDefault();
            goNext();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goPrev();
        } else if (e.key === 'Home') {
            e.preventDefault();
            closeBook();
        } else if (e.key === 'End') {
            e.preventDefault();
            jumpToFace(faces.length - 1);
        }
    });

    bindTouchGestures();
});
