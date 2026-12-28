/* ==========================================================================
   Color Pour — Multi-Screen Mobile Game App, History Back-Button Router,
   HiDPI Glass Bottle Renderer & Smooth Pouring Physics Engine
   ========================================================================== */

(function () {
  const { THEMES, COLORS, REWARDS, Audio: SFX, Levels } = window.ColorPour;
  const CAPACITY = Levels.CAPACITY;
  const MIN_MAP_LEVELS = 50;

  const STORAGE_LEVEL = 'colorPour_level_v1';
  const STORAGE_BEST = 'colorPour_bestLevel_v1';
  const STORAGE_CLEARED = 'colorPour_clearedMax_v1';
  const STORAGE_STARS = 'colorPour_stars_v1';
  const STORAGE_THEME = 'colorPour_theme_v1';
  const STORAGE_MUTE = 'colorPour_muted_v1';
  const STORAGE_HAPTICS = 'colorPour_haptics_v1';
  const STORAGE_EFFECTS = 'colorPour_effects_v1';
  const STORAGE_NAME = 'colorPour_playerName_v1';
  const STORAGE_AVATAR = 'colorPour_avatar_v1';

  const THEME_ORDER = ['midnight', 'aurora', 'sunset'];
  const THEME_SHORT = { midnight: 'MIDNIGHT', aurora: 'AURORA', sunset: 'OASIS' };

  // DOM References
  const dom = {
    html: document.documentElement,
    screens: {
      home: document.getElementById('screenHome'),
      levels: document.getElementById('screenLevels'),
      rewards: document.getElementById('screenRewards'),
      settings: document.getElementById('screenSettings'),
      game: document.getElementById('screenGame')
    },
    homePlayBtn: document.getElementById('homePlayBtn'),
    homePlayText: document.getElementById('homePlayText'),
    homeBestLvl: document.getElementById('homeBestLvl'),
    homeStarsCount: document.getElementById('homeStarsCount'),
    homeRewardsCount: document.getElementById('homeRewardsCount'),
    homeProfileChip: document.getElementById('homeProfileChip'),
    homeAvatarImg: document.getElementById('homeAvatarImg'),
    homePlayerName: document.getElementById('homePlayerName'),
    levelsSubInfo: document.getElementById('levelsSubInfo'),
    modalStars: document.getElementById('modalStars'),
    openLevelsBtn: document.getElementById('openLevelsBtn'),
    openRewardsBtn: document.getElementById('openRewardsBtn'),
    openHowToBtn: document.getElementById('openHowToBtn'),
    openSettingsBtn: document.getElementById('openSettingsBtn'),
    levelsGrid: document.getElementById('levelsGrid'),
    rewardsList: document.getElementById('rewardsList'),
    backBtns: document.querySelectorAll('[data-back-btn]'),
    muteBtns: [document.getElementById('homeMuteBtn'), document.getElementById('gameMuteBtn')],
    cycleThemeBtns: document.querySelectorAll('[data-cycle-theme]'),
    homeThemeLabel: document.getElementById('homeThemeLabel'),
    firefliesLayer: document.getElementById('firefliesLayer'),

    // Settings controls
    settingsAvatarImg: document.getElementById('settingsAvatarImg'),
    avatarFileInput: document.getElementById('avatarFileInput'),
    playerNameInput: document.getElementById('playerNameInput'),
    saveNameBtn: document.getElementById('saveNameBtn'),
    resetAvatarBtn: document.getElementById('resetAvatarBtn'),
    toggleSound: document.getElementById('toggleSound'),
    toggleHaptics: document.getElementById('toggleHaptics'),
    toggleEffects: document.getElementById('toggleEffects'),
    settingsThemeBtns: document.querySelectorAll('[data-set-theme]'),
    resetProgressBtn: document.getElementById('resetProgressBtn'),

    stageWrap: document.getElementById('stageWrap'),
    canvas: document.getElementById('gameCanvas'),
    movesVal: document.getElementById('movesVal'),
    sortedVal: document.getElementById('sortedVal'),
    levelBadge: document.getElementById('levelBadge'),
    levelTitle: document.getElementById('levelTitle'),
    rewardHint: document.getElementById('rewardHint'),
    tapGuide: document.getElementById('tapGuide'),
    undoBtn: document.getElementById('undoBtn'),
    undoCount: document.getElementById('undoCount'),
    hintBtn: document.getElementById('hintBtn'),
    addBottleBtn: document.getElementById('addBottleBtn'),
    extraBadge: document.getElementById('extraBadge'),
    restartBtn: document.getElementById('restartBtn'),

    winModal: document.getElementById('winModal'),
    modalIcon: document.getElementById('modalIcon'),
    modalEyebrow: document.getElementById('modalEyebrow'),
    modalTitle: document.getElementById('modalTitle'),
    modalDesc: document.getElementById('modalDesc'),
    voucherTicket: document.getElementById('voucherTicket'),
    voucherTier: document.getElementById('voucherTier'),
    voucherOffer: document.getElementById('voucherOffer'),
    voucherCode: document.getElementById('voucherCode'),
    copyCodeBtn: document.getElementById('copyCodeBtn'),
    modalLevel: document.getElementById('modalLevel'),
    modalMoves: document.getElementById('modalMoves'),
    modalBest: document.getElementById('modalBest'),
    nextLevelBtn: document.getElementById('nextLevelBtn'),
    modalHomeBtn: document.getElementById('modalHomeBtn'),

    howToModal: document.getElementById('howToModal'),
    closeHowToBtn: document.getElementById('closeHowToBtn'),
    toast: document.getElementById('toast')
  };

  const ctx = dom.canvas.getContext('2d');

  // Easing helpers
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  // App & Game State
  const state = {
    activeScreen: 'home',
    themeId: 'midnight',
    playerName: 'Player',
    avatarData: '',
    hapticsEnabled: true,
    effectsEnabled: true,
    resetConfirmArmed: false,
    level: 1,
    bestLevel: 1,
    clearedMax: 0,
    starsMap: {}, // { [levelNum]: 1 | 2 | 3 }
    initialBottles: [],
    bottles: [],
    history: [],
    moves: 0,
    extraLeft: 1,
    selectedIdx: -1,
    hintPair: null,
    hintTimer: 0,
    won: false,

    pour: null,
    anim: [],
    particles: [],
    confetti: [],
    time: 0,

    width: 360,
    height: 460,
    dpr: 1,
    slots: [],
    bottleW: 56,
    bottleH: 146
  };

  let toastTimer = null;

  // =========================================================================
  // Init & Persistence
  // =========================================================================
  function init() {
    try {
      const savedLevel = parseInt(localStorage.getItem(STORAGE_LEVEL) || '1', 10);
      if (!Number.isNaN(savedLevel) && savedLevel >= 1) state.level = savedLevel;

      const savedBest = parseInt(localStorage.getItem(STORAGE_BEST) || '1', 10);
      if (!Number.isNaN(savedBest) && savedBest >= 1) state.bestLevel = savedBest;

      const savedCleared = parseInt(localStorage.getItem(STORAGE_CLEARED) || '0', 10);
      if (!Number.isNaN(savedCleared) && savedCleared >= 0) state.clearedMax = savedCleared;

      const savedStars = JSON.parse(localStorage.getItem(STORAGE_STARS) || '{}');
      if (savedStars && typeof savedStars === 'object') state.starsMap = savedStars;

      const savedTheme = localStorage.getItem(STORAGE_THEME);
      if (savedTheme && THEMES[savedTheme]) state.themeId = savedTheme;

      const savedMute = localStorage.getItem(STORAGE_MUTE) === 'true';
      SFX.setMuted(savedMute);
      updateMuteUI(savedMute);

      const savedHaptics = localStorage.getItem(STORAGE_HAPTICS);
      state.hapticsEnabled = savedHaptics === null ? true : savedHaptics === 'true';
      SFX.setHapticsEnabled(state.hapticsEnabled);

      const savedEffects = localStorage.getItem(STORAGE_EFFECTS);
      state.effectsEnabled = savedEffects === null ? true : savedEffects === 'true';

      const savedName = localStorage.getItem(STORAGE_NAME);
      if (savedName && savedName.trim()) state.playerName = savedName.trim();

      const savedAvatar = localStorage.getItem(STORAGE_AVATAR);
      if (savedAvatar) state.avatarData = savedAvatar;
    } catch (_) {}

    applyProfileUI();
    applyPreferencesUI();
    applyTheme(state.themeId, false);
    loadLevel(state.level);
    updateHomeSummary();

    // Seed browser history so phone Back button navigates smoothly inside app
    try {
      window.history.replaceState({ screen: 'home' }, '', '#home');
    } catch (_) {}

    // Register lightweight offline PWA service worker when served over HTTP(S)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    bindEvents();

    let last = performance.now();
    function loop(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (state.activeScreen === 'game') {
        update(dt);
        render();
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  // =========================================================================
  // Multi-Screen Router + Native Phone Back Button (History API)
  // =========================================================================
  function navigateTo(screenName, pushHistory) {
    if (!dom.screens[screenName]) return;

    // Close open dialogs when navigating
    if (dom.winModal.open) dom.winModal.close();
    if (dom.howToModal.open) dom.howToModal.close();

    Object.keys(dom.screens).forEach((key) => {
      dom.screens[key].classList.toggle('active', key === screenName);
    });
    state.activeScreen = screenName;

    if (screenName === 'home') {
      updateHomeSummary();
    } else if (screenName === 'levels') {
      renderLevelsGrid();
    } else if (screenName === 'rewards') {
      renderRewardsList();
    } else if (screenName === 'settings') {
      state.resetConfirmArmed = false;
      if (dom.resetProgressBtn) dom.resetProgressBtn.textContent = 'Reset Game Progress';
      applyProfileUI();
      applyPreferencesUI();
    } else if (screenName === 'game') {
      requestAnimationFrame(() => resizeCanvas());
    }

    if (pushHistory !== false) {
      try {
        window.history.pushState({ screen: screenName }, '', `#${screenName}`);
      } catch (_) {}
    }
  }

  function handleBackAction() {
    if (dom.winModal.open) {
      dom.winModal.close();
      return;
    }
    if (dom.howToModal.open) {
      dom.howToModal.close();
      return;
    }
    if (state.activeScreen !== 'home') {
      SFX.playDeselect();
      // Use history.back() if we pushed a state, else fallback directly
      if (window.history.state && window.history.state.screen && window.history.state.screen !== 'home') {
        window.history.back();
      } else {
        navigateTo('home', false);
      }
    }
  }

  function getTotalStars() {
    return Object.values(state.starsMap).reduce((acc, s) => acc + (Number(s) || 0), 0);
  }

  function updateHomeSummary() {
    dom.homePlayText.textContent = `PLAY LEVEL ${state.level}`;
    dom.homeBestLvl.textContent = String(state.bestLevel);
    if (dom.homeStarsCount) dom.homeStarsCount.textContent = String(getTotalStars());
    const unlockedCount = Object.keys(REWARDS).filter((lvl) => state.clearedMax >= Number(lvl)).length;
    dom.homeRewardsCount.textContent = `${unlockedCount}/${Object.keys(REWARDS).length}`;
  }

  function renderLevelsGrid() {
    // Minimum 50 levels, and auto-expands infinitely in blocks of 10 as you progress!
    const totalToShow = Math.max(MIN_MAP_LEVELS, Math.ceil((state.bestLevel + 10) / 10) * 10);
    if (dom.levelsSubInfo) {
      dom.levelsSubInfo.textContent = `★ ${getTotalStars()} earned · ${totalToShow}+ infinite levels`;
    }

    dom.levelsGrid.innerHTML = '';
    for (let lvl = 1; lvl <= totalToShow; lvl++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'level-tile';

      const isUnlocked = lvl <= state.bestLevel;
      const isCompleted = lvl <= state.clearedMax;
      const isCurrent = lvl === state.level;
      const hasReward = Boolean(REWARDS[lvl]);
      const earnedStars = Number(state.starsMap[lvl] || 0);

      if (isCurrent) btn.classList.add('current');
      else if (isCompleted) btn.classList.add('completed');
      else if (!isUnlocked) btn.classList.add('locked');

      btn.disabled = !isUnlocked;

      let bottomHtml;
      if (isCompleted) {
        const sCount = earnedStars || 3;
        const starsMarkup = [1, 2, 3]
          .map((n) => `<span class="${n <= sCount ? 'st-on' : 'st-off'}">★</span>`)
          .join('');
        bottomHtml = `<span class="level-stars" aria-label="${sCount} out of 3 stars">${starsMarkup}</span>`;
      } else {
        const statusText = isCurrent ? 'Play' : isUnlocked ? 'Open' : '🔒';
        bottomHtml = `<span class="level-tag">${statusText}</span>`;
      }

      btn.innerHTML = `
        ${hasReward ? '<span class="milestone-pin" title="Reward Milestone">🎁</span>' : ''}
        <span class="level-num">${lvl}</span>
        ${bottomHtml}
      `;

      if (isUnlocked) {
        btn.addEventListener('click', () => {
          SFX.playSelect();
          loadLevel(lvl);
          navigateTo('game', true);
        });
      }
      dom.levelsGrid.appendChild(btn);
    }
  }

  function renderRewardsList() {
    dom.rewardsList.innerHTML = '';
    Object.keys(REWARDS).forEach((lvlKey) => {
      const reqLvl = Number(lvlKey);
      const r = REWARDS[reqLvl];
      const unlocked = state.clearedMax >= reqLvl;

      const card = document.createElement('div');
      card.className = `reward-card ${unlocked ? 'unlocked' : 'locked'}`;
      card.innerHTML = `
        <div class="reward-card-head">
          <span class="reward-card-tier">${r.tier}</span>
          <span class="reward-status-pill">${unlocked ? 'UNLOCKED ✓' : `CLEAR LEVEL ${reqLvl}`}</span>
        </div>
        <div class="reward-card-offer">${r.offer}</div>
        ${
          unlocked
            ? `<div class="voucher-code-row">
                 <code class="voucher-code">${r.code}</code>
                 <button type="button" class="copy-btn" data-copy-code="${r.code}">Copy</button>
               </div>`
            : `<p class="modal-desc" style="margin:0;text-align:left;">Complete Level ${reqLvl} to reveal this Vouchermatic reward code.</p>`
        }
      `;
      dom.rewardsList.appendChild(card);
    });

    dom.rewardsList.querySelectorAll('[data-copy-code]').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyText(btn.dataset.copyCode, () => {
          btn.textContent = 'Copied ✓';
        });
      });
    });
  }

  // =========================================================================
  // Theme, Audio & Toast
  // =========================================================================
  function applyProfileUI() {
    const avatarSrc = state.avatarData || 'favicon.svg';
    if (dom.homeAvatarImg) dom.homeAvatarImg.src = avatarSrc;
    if (dom.settingsAvatarImg) dom.settingsAvatarImg.src = avatarSrc;
    if (dom.homePlayerName) dom.homePlayerName.textContent = state.playerName || 'Player';
    if (dom.playerNameInput && document.activeElement !== dom.playerNameInput) {
      dom.playerNameInput.value = state.playerName || 'Player';
    }
  }

  function applyPreferencesUI() {
    if (dom.toggleSound) dom.toggleSound.checked = !SFX.muted;
    if (dom.toggleHaptics) dom.toggleHaptics.checked = state.hapticsEnabled;
    if (dom.toggleEffects) dom.toggleEffects.checked = state.effectsEnabled;
    if (dom.firefliesLayer) dom.firefliesLayer.classList.toggle('off', !state.effectsEnabled);
  }

  function handleAvatarUpload(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please pick a valid image file');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Resize cleanly to a crisp 160x160 square avatar for fast localStorage persistence
        const size = 160;
        const off = document.createElement('canvas');
        off.width = size;
        off.height = size;
        const octx = off.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        octx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        state.avatarData = off.toDataURL('image/jpeg', 0.85);
        try { localStorage.setItem(STORAGE_AVATAR, state.avatarData); } catch (_) {}
        applyProfileUI();
        SFX.playSelect();
        showToast('Profile photo updated!');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function applyTheme(themeId, withToast) {
    const theme = THEMES[themeId] || THEMES.midnight;
    state.themeId = theme.id;
    dom.html.setAttribute('data-theme', theme.id);
    if (dom.homeThemeLabel) dom.homeThemeLabel.textContent = THEME_SHORT[theme.id] || theme.label;

    if (dom.settingsThemeBtns) {
      dom.settingsThemeBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.setTheme === theme.id);
      });
    }

    try { localStorage.setItem(STORAGE_THEME, theme.id); } catch (_) {}
    if (withToast) {
      SFX.playSelect();
      showToast(`Theme: ${theme.label}`);
    }
  }

  function cycleTheme() {
    const idx = THEME_ORDER.indexOf(state.themeId);
    const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    applyTheme(next, true);
  }

  function updateMuteUI(muted) {
    dom.muteBtns.forEach((btn) => {
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(muted));
      const onIco = btn.querySelector('.ico-sound-on');
      const offIco = btn.querySelector('.ico-sound-off');
      if (onIco) onIco.classList.toggle('hidden', muted);
      if (offIco) offIco.classList.toggle('hidden', !muted);
    });
  }

  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.remove('show'), 1800);
  }

  // =========================================================================
  // Level Lifecycle & Adaptive Responsive Layout
  // =========================================================================
  function cloneBottles(arr) {
    return arr.map((b) => b.slice());
  }

  function loadLevel(lvl) {
    state.level = lvl;
    if (lvl > state.bestLevel) {
      state.bestLevel = lvl;
      try { localStorage.setItem(STORAGE_BEST, String(state.bestLevel)); } catch (_) {}
    }
    try { localStorage.setItem(STORAGE_LEVEL, String(state.level)); } catch (_) {}

    state.initialBottles = Levels.generateLevel(lvl);
    state.bottles = cloneBottles(state.initialBottles);
    state.history = [];
    state.moves = 0;
    state.extraLeft = 1;
    state.selectedIdx = -1;
    state.hintPair = null;
    state.hintTimer = 0;
    state.pour = null;
    state.won = false;
    state.particles = [];
    state.confetti = [];

    syncAnimArray();
    computeLayout();
    updateHUD();
  }

  function syncAnimArray() {
    while (state.anim.length < state.bottles.length) {
      state.anim.push({ lift: 0, shake: 0, completeGlow: 0, ripple: 0, corkPop: 0 });
    }
    state.anim.length = state.bottles.length;
  }

  function resizeCanvas() {
    const rect = dom.stageWrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = Math.floor(rect.width);
    state.height = Math.floor(rect.height);

    dom.canvas.width = Math.floor(state.width * state.dpr);
    dom.canvas.height = Math.floor(state.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

    computeLayout();
  }

  function computeLayout() {
    const n = state.bottles.length;
    if (n === 0) return;

    // Support 1 row (<=4), 2 rows (5-10), and 3 rows (11-13) cleanly on mobile!
    let rowCounts;
    if (n <= 4) {
      rowCounts = [n];
    } else if (n <= 10) {
      const top = Math.ceil(n / 2);
      rowCounts = [top, n - top];
    } else {
      const r1 = Math.ceil(n / 3);
      const r2 = Math.ceil((n - r1) / 2);
      const r3 = n - r1 - r2;
      rowCounts = [r1, r2, r3];
    }

    const rows = rowCounts.length;
    const maxCols = Math.max(...rowCounts);

    const padX = state.width < 360 ? 10 : 16;
    const padTop = rows === 3 ? 42 : 52;
    const padBottom = rows === 3 ? 18 : 28;
    const availW = state.width - padX * 2;
    const availH = state.height - padTop - padBottom;

    const gapX = maxCols >= 5 ? 11 : 18;
    const gapY = rows === 3 ? 18 : (state.height < 420 ? 22 : 30);

    const maxBottleW = (availW - gapX * (maxCols - 1)) / maxCols;
    const maxBottleH = (availH - gapY * (rows - 1)) / rows;

    let w = Math.min(maxBottleW, maxBottleH / 2.55, rows === 3 ? 52 : 66);
    w = Math.max(32, w);
    const h = w * 2.55;

    state.bottleW = w;
    state.bottleH = h;
    state.slots = [];

    const totalGridH = rows * h + (rows - 1) * gapY;
    const startY = padTop + Math.max(0, (availH - totalGridH) / 2);

    for (let r = 0; r < rows; r++) {
      const count = rowCounts[r];
      const rowW = count * w + (count - 1) * gapX;
      const rowStartX = (state.width - rowW) / 2;
      const rowY = startY + r * (h + gapY) + h / 2;
      for (let c = 0; c < count; c++) {
        state.slots.push({
          x: rowStartX + c * (w + gapX) + w / 2,
          y: rowY,
          w,
          h
        });
      }
    }
  }

  function updateHUD() {
    dom.levelTitle.textContent = `LEVEL ${state.level}`;
    dom.movesVal.textContent = String(state.moves);

    const totalColors = Levels.getColorCountForLevel(state.level);
    const completed = state.bottles.filter((b) => Levels.isBottleComplete(b)).length;
    dom.sortedVal.textContent = `${completed}/${totalColors}`;

    if (state.level <= 1) {
      dom.rewardHint.textContent = 'Clear Level 1 to unlock 10% OFF';
    } else if (state.level <= 3) {
      dom.rewardHint.textContent = 'Clear Level 3 to unlock 25% OFF';
    } else if (state.level <= 5) {
      dom.rewardHint.textContent = 'Clear Level 5 to unlock 50% OFF VIP';
    } else {
      dom.rewardHint.textContent = `Best Level: ${state.bestLevel}`;
    }

    const histLen = state.history.length;
    dom.undoBtn.disabled = histLen === 0 || Boolean(state.pour) || state.won;
    dom.undoCount.textContent = String(histLen);
    dom.undoCount.classList.toggle('hidden', histLen === 0);

    dom.addBottleBtn.disabled = state.extraLeft <= 0 || Boolean(state.pour) || state.won;
    dom.extraBadge.textContent = String(state.extraLeft);
    dom.extraBadge.classList.toggle('hidden', state.extraLeft <= 0);
    dom.tapGuide.classList.toggle('fade-out', state.moves > 0 || state.selectedIdx !== -1);
  }

  // =========================================================================
  // Player Interactions
  // =========================================================================
  function getBottleAt(px, py) {
    const pad = 10;
    for (let i = 0; i < state.slots.length; i++) {
      const s = state.slots[i];
      if (
        px >= s.x - s.w / 2 - pad &&
        px <= s.x + s.w / 2 + pad &&
        py >= s.y - s.h / 2 - 22 &&
        py <= s.y + s.h / 2 + pad
      ) {
        return i;
      }
    }
    return -1;
  }

  function handleCanvasTap(e) {
    if (dom.winModal.open || state.won || state.pour) return;
    SFX.unlock();

    const rect = dom.canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const idx = getBottleAt(px, py);

    if (idx === -1) {
      if (state.selectedIdx !== -1) {
        state.selectedIdx = -1;
        SFX.playDeselect();
        updateHUD();
      }
      return;
    }

    state.hintPair = null;

    if (state.selectedIdx === -1) {
      if (state.bottles[idx].length === 0) {
        state.anim[idx].shake = 0.25;
        SFX.playInvalid();
        return;
      }
      state.selectedIdx = idx;
      SFX.playSelect();
      updateHUD();
      return;
    }

    if (state.selectedIdx === idx) {
      state.selectedIdx = -1;
      SFX.playDeselect();
      updateHUD();
      return;
    }

    const srcIdx = state.selectedIdx;
    const dstIdx = idx;
    const count = Levels.getPourCount(state.bottles[srcIdx], state.bottles[dstIdx]);

    if (count > 0) {
      startPour(srcIdx, dstIdx, count);
    } else {
      state.anim[dstIdx].shake = 0.28;
      SFX.playInvalid();
      state.selectedIdx = -1;
      updateHUD();
    }
  }

  function startPour(fromIdx, toIdx, count) {
    state.history.push(cloneBottles(state.bottles));
    if (state.history.length > 30) state.history.shift();

    const srcSlot = state.slots[fromIdx];
    const dstSlot = state.slots[toIdx];
    const colorId = state.bottles[fromIdx][state.bottles[fromIdx].length - 1];

    const tiltDir = srcSlot.x <= dstSlot.x ? 1 : -1;
    const mouthOffset = dstSlot.w * 0.74;

    state.selectedIdx = -1;
    state.pour = {
      from: fromIdx,
      to: toIdx,
      colorId,
      count,
      phase: 'move_in',
      t: 0,
      moveDur: 0.21,
      pourDur: 0.28 + count * 0.11,
      returnDur: 0.21,
      tiltDir,
      startX: srcSlot.x,
      startY: srcSlot.y - 18,
      targetX: dstSlot.x - tiltDir * mouthOffset,
      targetY: dstSlot.y - dstSlot.h * 0.62,
      srcInitialLen: state.bottles[fromIdx].length,
      dstInitialLen: state.bottles[toIdx].length,
      committed: false
    };

    updateHUD();
  }

  function finishPour() {
    const p = state.pour;
    if (!p) return;

    if (!p.committed) {
      for (let i = 0; i < p.count; i++) {
        state.bottles[p.to].push(state.bottles[p.from].pop());
      }
      p.committed = true;
      state.moves += 1;
    }

    if (Levels.isBottleComplete(state.bottles[p.to])) {
      state.anim[p.to].completeGlow = 1.0;
      state.anim[p.to].corkPop = 1.0;
      const slot = state.slots[p.to];
      emitBottleSparkles(slot.x, slot.y - slot.h * 0.35, COLORS[p.colorId].main);
      SFX.playBottleComplete();
    }

    state.pour = null;
    updateHUD();

    if (Levels.isLevelSolved(state.bottles)) {
      triggerWin();
    }
  }

  function triggerWin() {
    state.won = true;
    const earnedStars = Levels.getStarRating(state.level, state.moves);
    const prevStars = Number(state.starsMap[state.level] || 0);
    if (earnedStars > prevStars) {
      state.starsMap[state.level] = earnedStars;
      try { localStorage.setItem(STORAGE_STARS, JSON.stringify(state.starsMap)); } catch (_) {}
    }

    if (state.level > state.clearedMax) {
      state.clearedMax = state.level;
      try { localStorage.setItem(STORAGE_CLEARED, String(state.clearedMax)); } catch (_) {}
    }
    if (state.level + 1 > state.bestLevel) {
      state.bestLevel = state.level + 1;
      try { localStorage.setItem(STORAGE_BEST, String(state.bestLevel)); } catch (_) {}
    }

    SFX.playWin();
    emitWinConfetti();

    const reward = REWARDS[state.level] || null;
    setTimeout(() => {
      dom.modalIcon.textContent = reward ? '🏆' : '✨';
      dom.modalEyebrow.textContent = reward ? 'MILESTONE REWARD UNLOCKED' : `LEVEL ${state.level} COMPLETE`;
      dom.modalTitle.textContent = reward ? `Level ${state.level} Cleared!` : 'Perfectly Sorted!';
      dom.modalDesc.textContent = reward
        ? 'Amazing sorting! Claim your Vouchermatic reward code below.'
        : earnedStars === 3
          ? 'Flawless 3-star efficiency! Ready for the next challenge?'
          : 'Every bottle is crystal pure. Ready for the next challenge?';

      // Render animated 1–3 star rating in modal
      if (dom.modalStars) {
        const starEls = dom.modalStars.querySelectorAll('.star-item');
        starEls.forEach((el, idx) => {
          el.classList.toggle('earned', idx < earnedStars);
        });
      }

      if (reward) {
        dom.voucherTicket.classList.remove('hidden');
        dom.voucherTier.textContent = reward.tier;
        dom.voucherOffer.textContent = reward.offer;
        dom.voucherCode.textContent = reward.code;
        dom.copyCodeBtn.textContent = 'Copy';
      } else {
        dom.voucherTicket.classList.add('hidden');
      }

      dom.modalLevel.textContent = String(state.level);
      dom.modalMoves.textContent = String(state.moves);
      dom.modalBest.textContent = String(state.bestLevel);

      if (!dom.winModal.open) dom.winModal.showModal();
    }, 520);
  }

  // Assist Controls
  function doUndo() {
    if (state.history.length === 0 || state.pour || state.won) return;
    state.bottles = state.history.pop();
    state.moves = Math.max(0, state.moves - 1);
    state.selectedIdx = -1;
    state.hintPair = null;
    syncAnimArray();
    computeLayout();
    SFX.playDeselect();
    updateHUD();
  }

  function doHint() {
    if (state.pour || state.won) return;
    const move = Levels.findBestMove(state.bottles);
    if (move) {
      state.hintPair = move;
      state.hintTimer = 2.8;
      state.selectedIdx = move.from;
      SFX.playSelect();
      showToast('Suggested move highlighted!');
    } else {
      SFX.playInvalid();
      showToast('No direct move — try Undo or + Bottle!');
    }
  }

  function doAddBottle() {
    if (state.extraLeft <= 0 || state.pour || state.won) return;
    state.history.push(cloneBottles(state.bottles));
    state.bottles.push([]);
    state.extraLeft -= 1;
    state.selectedIdx = -1;
    state.hintPair = null;
    syncAnimArray();
    computeLayout();
    SFX.playBottleComplete();
    showToast('Added +1 extra empty bottle!');
    updateHUD();
  }

  function doRestart() {
    if (state.pour) return;
    state.bottles = cloneBottles(state.initialBottles);
    state.history = [];
    state.moves = 0;
    state.extraLeft = 1;
    state.selectedIdx = -1;
    state.hintPair = null;
    state.won = false;
    syncAnimArray();
    computeLayout();
    SFX.playDeselect();
    showToast(`Level ${state.level} restarted`);
    updateHUD();
  }

  function copyText(code, onCopied) {
    const done = () => {
      SFX.playSelect();
      if (onCopied) onCopied();
      showToast(`Code ${code} copied!`);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(done).catch(() => fallbackCopy(code, done));
    } else {
      fallbackCopy(code, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); cb(); } catch (_) {}
    document.body.removeChild(ta);
  }

  // =========================================================================
  // Particles & Confetti
  // =========================================================================
  function emitSplash(x, y, color) {
    for (let i = 0; i < 2; i++) {
      state.particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y,
        vx: (Math.random() - 0.5) * 65,
        vy: -38 - Math.random() * 55,
        gravity: 220,
        size: 2.2 + Math.random() * 2,
        life: 1,
        decay: 2.2,
        color
      });
    }
  }

  function emitBottleSparkles(x, y, color) {
    for (let i = 0; i < 26; i++) {
      const a = (Math.PI * 2 * i) / 26 + (Math.random() - 0.5) * 0.3;
      const sp = 55 + Math.random() * 115;
      state.particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 28,
        gravity: 120,
        size: 2.6 + Math.random() * 2.5,
        life: 1,
        decay: 1.25 + Math.random() * 0.7,
        color: i % 2 === 0 ? '#ffffff' : color
      });
    }
  }

  function emitWinConfetti() {
    const palette = COLORS.map((c) => c.main);
    for (let i = 0; i < 80; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const sp = 180 + Math.random() * 280;
      state.confetti.push({
        x: state.width / 2 + (Math.random() - 0.5) * 80,
        y: state.height * 0.45,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 50,
        gravity: 420 + Math.random() * 160,
        w: 6 + Math.random() * 5,
        h: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 12,
        life: 1,
        decay: 0.38 + Math.random() * 0.3,
        color: palette[i % palette.length]
      });
    }
  }

  // =========================================================================
  // Update Loop
  // =========================================================================
  function update(dt) {
    state.time += dt;

    if (state.hintTimer > 0) {
      state.hintTimer = Math.max(0, state.hintTimer - dt);
      if (state.hintTimer === 0) state.hintPair = null;
    }

    for (let i = 0; i < state.anim.length; i++) {
      const a = state.anim[i];
      const targetLift = state.selectedIdx === i ? 1 : 0;
      a.lift += (targetLift - a.lift) * Math.min(1, 15 * dt);
      if (a.shake > 0) a.shake = Math.max(0, a.shake - dt);
      if (a.ripple > 0) a.ripple = Math.max(0, a.ripple - 2.2 * dt);
      if (a.completeGlow > 0) a.completeGlow = Math.max(0, a.completeGlow - 0.85 * dt);
      if (a.corkPop > 0) a.corkPop = Math.max(0, a.corkPop - 2.8 * dt);
    }

    if (state.pour) {
      const p = state.pour;
      p.t += dt;

      if (p.phase === 'move_in') {
        if (p.t >= p.moveDur) {
          p.phase = 'pour';
          p.t = 0;
          SFX.playPour(p.count);
        }
      } else if (p.phase === 'pour') {
        const dstSlot = state.slots[p.to];
        const frac = Math.min(1, p.t / p.pourDur);
        state.anim[p.to].ripple = 1;

        if (Math.random() < 0.48) {
          const fillUnits = p.dstInitialLen + p.count * frac;
          const surfY = getLiquidSurfaceY(dstSlot.y, dstSlot.h, fillUnits);
          emitSplash(dstSlot.x, surfY, COLORS[p.colorId].light);
        }

        if (p.t >= p.pourDur) {
          for (let i = 0; i < p.count; i++) {
            state.bottles[p.to].push(state.bottles[p.from].pop());
          }
          p.committed = true;
          state.moves += 1;
          p.phase = 'move_out';
          p.t = 0;
          updateHUD();
        }
      } else if (p.phase === 'move_out') {
        if (p.t >= p.returnDur) {
          finishPour();
        }
      }
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.vy += pt.gravity * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= pt.decay * dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }

    for (let i = state.confetti.length - 1; i >= 0; i--) {
      const c = state.confetti[i];
      c.vy += c.gravity * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.rot += c.vRot * dt;
      c.life -= c.decay * dt;
      if (c.life <= 0) state.confetti.splice(i, 1);
    }
  }

  // =========================================================================
  // HiDPI Glass Bottle & Liquid Renderer
  // =========================================================================
  function getLiquidSurfaceY(cy, h, units) {
    const bottomY = cy + h / 2 - 4;
    const liquidZoneH = h * 0.68;
    return bottomY - (units / CAPACITY) * liquidZoneH;
  }

  function traceBottlePath(w, h) {
    const hw = w / 2;
    const hh = h / 2;
    const neckHW = w * 0.22;
    const rimH = h * 0.045;
    const neckBottomY = -hh + h * 0.16;
    const shoulderBottomY = -hh + h * 0.30;
    const bottomR = w * 0.24;

    ctx.beginPath();
    ctx.moveTo(-neckHW, -hh + rimH);
    ctx.lineTo(-neckHW, neckBottomY);
    ctx.bezierCurveTo(-neckHW, shoulderBottomY - 8, -hw, neckBottomY + 8, -hw, shoulderBottomY);
    ctx.lineTo(-hw, hh - bottomR);
    ctx.quadraticCurveTo(-hw, hh, -hw + bottomR, hh);
    ctx.lineTo(hw - bottomR, hh);
    ctx.quadraticCurveTo(hw, hh, hw, hh - bottomR);
    ctx.lineTo(hw, shoulderBottomY);
    ctx.bezierCurveTo(hw, neckBottomY + 8, neckHW, shoulderBottomY - 8, neckHW, neckBottomY);
    ctx.lineTo(neckHW, -hh + rimH);
    ctx.closePath();
  }

  function drawBottle(idx, x, y, w, h, angle, overrideLayers, partialTopFrac, isPouringOut) {
    const theme = THEMES[state.themeId];
    const anim = state.anim[idx] || { lift: 0, shake: 0, completeGlow: 0, ripple: 0, corkPop: 0 };
    const isSelected = state.selectedIdx === idx;
    const isHintSrc = state.hintPair && state.hintPair.from === idx;
    const isHintDst = state.hintPair && state.hintPair.to === idx;
    const isComplete = Levels.isBottleComplete(state.bottles[idx]) && !(state.pour && state.pour.from === idx);

    ctx.save();
    ctx.translate(x, y);
    if (angle) ctx.rotate(angle);
    if (anim.corkPop > 0) {
      const bump = 1 + Math.sin(anim.corkPop * Math.PI) * 0.08;
      ctx.scale(bump, bump);
    }

    if (isSelected || isHintSrc || isHintDst || anim.completeGlow > 0 || isComplete) {
      ctx.save();
      if (isHintSrc || isHintDst) {
        const pulse = 0.65 + 0.35 * Math.sin(state.time * 8);
        ctx.shadowColor = theme.hintGlow;
        ctx.shadowBlur = 24 * pulse;
      } else if (isSelected) {
        ctx.shadowColor = theme.selectGlow;
        ctx.shadowBlur = 24;
      } else if (isComplete) {
        ctx.shadowColor = theme.completeGlow;
        ctx.shadowBlur = 14 + anim.completeGlow * 16;
      }
      traceBottlePath(w, h);
      ctx.fillStyle = theme.glassFill;
      ctx.fill();
      ctx.restore();
    }

    traceBottlePath(w, h);
    ctx.fillStyle = theme.glassFill;
    ctx.fill();

    // Clipped Liquid Layers
    ctx.save();
    traceBottlePath(w, h);
    ctx.clip();

    const layers = overrideLayers || state.bottles[idx];
    const liquidZoneH = h * 0.68;
    const unitH = liquidZoneH / CAPACITY;
    const bottomY = h / 2 - 2;

    if (layers.length > 0) {
      for (let i = 0; i < layers.length; i++) {
        const col = COLORS[layers[i]];
        const isTop = i === layers.length - 1;
        const unitFraction = isTop && partialTopFrac !== undefined ? partialTopFrac : 1;
        const layerH = unitH * unitFraction;
        const yBottom = bottomY - i * unitH;
        const yTop = yBottom - layerH;

        const grad = ctx.createLinearGradient(-w / 2, yTop, w / 2, yBottom);
        grad.addColorStop(0, col.main);
        grad.addColorStop(0.75, col.main);
        grad.addColorStop(1, col.dark);
        ctx.fillStyle = grad;

        if (isTop) {
          const waveAmp = (anim.ripple > 0 || isPouringOut) ? 4.0 : 1.9;
          const waveFreq = 0.12;
          const phase = state.time * ((anim.ripple > 0 || isPouringOut) ? 10.5 : 3.2) + idx * 1.4;

          ctx.beginPath();
          ctx.moveTo(-w * 0.7, yBottom + 2);
          ctx.lineTo(-w * 0.7, yTop);
          for (let lx = -w * 0.65; lx <= w * 0.65; lx += 4) {
            ctx.lineTo(lx, yTop + Math.sin(lx * waveFreq + phase) * waveAmp);
          }
          ctx.lineTo(w * 0.7, yBottom + 2);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = col.light;
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.78;
          ctx.beginPath();
          for (let lx = -w * 0.55; lx <= w * 0.55; lx += 4) {
            const wy = yTop + Math.sin(lx * waveFreq + phase) * waveAmp;
            if (lx === -w * 0.55) ctx.moveTo(lx, wy);
            else ctx.lineTo(lx, wy);
          }
          ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          ctx.fillRect(-w * 0.7, yTop - 0.8, w * 1.4, layerH + 1.8);
        }
      }

      const totalFill = (layers.length - 1) + (partialTopFrac !== undefined ? partialTopFrac : 1);
      const topSurfY = bottomY - totalFill * unitH;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
      for (let b = 0; b < 3; b++) {
        const prog = ((state.time * (0.28 + b * 0.08) + idx * 0.37 + b * 0.41) % 1);
        const by = bottomY - prog * (bottomY - topSurfY - 6);
        const bx = Math.sin(state.time * 2 + b * 2.1 + idx) * (w * 0.24);
        ctx.beginPath();
        ctx.arc(bx, by, 1.5 + (b % 2), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Bottle outline + rim + sheen
    traceBottlePath(w, h);
    ctx.strokeStyle = isSelected ? '#fef08a' : isComplete ? '#6ee7b7' : theme.glassStroke;
    ctx.lineWidth = isSelected ? 2.6 : 2;
    ctx.stroke();

    const rimW = w * 0.54;
    const rimH = h * 0.05;
    ctx.fillStyle = theme.glassFill;
    ctx.strokeStyle = isSelected ? '#fef08a' : theme.glassStroke;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-rimW / 2, -h / 2, rimW, rimH, rimH / 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = theme.glassHighlight;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.33, -h * 0.14);
    ctx.lineTo(-w * 0.33, h * 0.33);
    ctx.stroke();

    // Golden cork seal when bottle is 100% completed!
    if (isComplete) {
      const corkW = w * 0.34;
      const corkH = h * 0.085;
      const corkY = -h / 2 - corkH * 0.55 - anim.corkPop * 10;
      const corkGrad = ctx.createLinearGradient(-corkW / 2, corkY, corkW / 2, corkY + corkH);
      corkGrad.addColorStop(0, '#fde047');
      corkGrad.addColorStop(1, '#d97706');
      ctx.fillStyle = corkGrad;
      ctx.beginPath();
      ctx.roundRect(-corkW / 2, corkY, corkW, corkH, 4);
      ctx.fill();
    }

    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, state.width, state.height);
    const p = state.pour;

    for (let i = 0; i < state.bottles.length; i++) {
      if (p && p.from === i) continue;

      const s = state.slots[i];
      const a = state.anim[i] || { lift: 0, shake: 0 };
      const shakeX = a.shake > 0 ? Math.sin(a.shake * 55) * 6 * (a.shake / 0.28) : 0;
      const liftY = -a.lift * 20;

      if (p && p.to === i && p.phase === 'pour') {
        const frac = Math.min(1, p.t / p.pourDur);
        const totalAdded = p.count * frac;
        const fullExtra = Math.floor(totalAdded);
        const partial = totalAdded - fullExtra;

        const displayLayers = state.bottles[i].slice();
        for (let k = 0; k < fullExtra; k++) displayLayers.push(p.colorId);
        if (partial > 0.01) {
          displayLayers.push(p.colorId);
          drawBottle(i, s.x + shakeX, s.y + liftY, s.w, s.h, 0, displayLayers, partial, false);
        } else {
          drawBottle(i, s.x + shakeX, s.y + liftY, s.w, s.h, 0, displayLayers, 1, false);
        }
      } else {
        drawBottle(i, s.x + shakeX, s.y + liftY, s.w, s.h, 0);
      }
    }

    if (p) {
      const srcSlot = state.slots[p.from];
      const dstSlot = state.slots[p.to];
      let bx = p.startX;
      let by = p.startY;
      let rot = 0;
      let displayLayers = state.bottles[p.from];
      let partialTop = 1;
      const maxTilt = p.tiltDir * 1.24;

      if (p.phase === 'move_in') {
        const k = easeOutCubic(Math.min(1, p.t / p.moveDur));
        bx = p.startX + (p.targetX - p.startX) * k;
        by = p.startY + (p.targetY - p.startY) * k - Math.sin(k * Math.PI) * 26;
        rot = maxTilt * k;
      } else if (p.phase === 'pour') {
        const frac = Math.min(1, p.t / p.pourDur);
        bx = p.targetX;
        by = p.targetY;
        rot = maxTilt + p.tiltDir * frac * 0.14;

        const mouthLocalY = -srcSlot.h / 2;
        const mouthX = bx - Math.sin(rot) * mouthLocalY;
        const mouthY = by + Math.cos(rot) * mouthLocalY;
        const fillUnits = p.dstInitialLen + p.count * frac;
        const surfY = getLiquidSurfaceY(dstSlot.y, dstSlot.h, fillUnits);
        const col = COLORS[p.colorId];

        ctx.save();
        ctx.strokeStyle = col.main;
        ctx.shadowColor = col.main;
        ctx.shadowBlur = 11;
        ctx.lineWidth = Math.max(4.5, srcSlot.w * 0.11);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(mouthX, mouthY);
        ctx.quadraticCurveTo(dstSlot.x, (mouthY + surfY) * 0.42, dstSlot.x, surfY + 4);
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = col.light;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(mouthX, mouthY);
        ctx.quadraticCurveTo(dstSlot.x, (mouthY + surfY) * 0.42, dstSlot.x, surfY + 2);
        ctx.stroke();
        ctx.restore();

        const remainingUnits = p.srcInitialLen - p.count * frac;
        const fullRemain = Math.floor(remainingUnits);
        const remPart = remainingUnits - fullRemain;
        displayLayers = state.bottles[p.from].slice(0, fullRemain + (remPart > 0.01 ? 1 : 0));
        partialTop = remPart > 0.01 ? remPart : 1;
      } else if (p.phase === 'move_out') {
        const k = easeInOutCubic(Math.min(1, p.t / p.returnDur));
        bx = p.targetX + (srcSlot.x - p.targetX) * k;
        by = p.targetY + (srcSlot.y - p.targetY) * k - Math.sin(k * Math.PI) * 18;
        rot = maxTilt * (1 - k);
      }

      drawBottle(p.from, bx, by, srcSlot.w, srcSlot.h, rot, displayLayers, partialTop, p.phase === 'pour');
    }

    for (let i = 0; i < state.particles.length; i++) {
      const pt = state.particles[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.max(0.6, pt.size * pt.life), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = 0; i < state.confetti.length; i++) {
      const c = state.confetti[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, c.life * 1.4));
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }
  }

  // =========================================================================
  // Event Bindings
  // =========================================================================
  function bindEvents() {
    window.addEventListener('resize', () => {
      if (state.activeScreen === 'game') resizeCanvas();
    });
    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        if (state.activeScreen === 'game') resizeCanvas();
      }, 140);
    });

    // Native Phone / Browser Back Button Handler
    window.addEventListener('popstate', (e) => {
      if (dom.winModal.open) {
        dom.winModal.close();
        return;
      }
      if (dom.howToModal.open) {
        dom.howToModal.close();
        return;
      }
      const targetScreen = (e.state && e.state.screen) || 'home';
      navigateTo(targetScreen, false);
    });

    // Home Screen Navigation
    dom.homePlayBtn.addEventListener('click', () => {
      SFX.playSelect();
      navigateTo('game', true);
    });
    dom.openLevelsBtn.addEventListener('click', () => {
      SFX.playSelect();
      navigateTo('levels', true);
    });
    dom.openRewardsBtn.addEventListener('click', () => {
      SFX.playSelect();
      navigateTo('rewards', true);
    });
    dom.openSettingsBtn.addEventListener('click', () => {
      SFX.playSelect();
      navigateTo('settings', true);
    });
    if (dom.homeProfileChip) {
      dom.homeProfileChip.addEventListener('click', () => {
        SFX.playSelect();
        navigateTo('settings', true);
      });
    }
    dom.openHowToBtn.addEventListener('click', () => {
      SFX.playSelect();
      if (!dom.howToModal.open) dom.howToModal.showModal();
    });
    dom.closeHowToBtn.addEventListener('click', () => {
      SFX.playSelect();
      if (dom.howToModal.open) dom.howToModal.close();
    });

    // Settings screen controls
    if (dom.avatarFileInput) {
      dom.avatarFileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) handleAvatarUpload(file);
        e.target.value = '';
      });
    }
    if (dom.saveNameBtn) {
      const saveName = () => {
        const clean = (dom.playerNameInput.value || '').trim().slice(0, 20) || 'Player';
        state.playerName = clean;
        try { localStorage.setItem(STORAGE_NAME, clean); } catch (_) {}
        applyProfileUI();
        SFX.playSelect();
        showToast(`Welcome, ${clean}!`);
      };
      dom.saveNameBtn.addEventListener('click', saveName);
      dom.playerNameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') saveName();
      });
    }
    if (dom.resetAvatarBtn) {
      dom.resetAvatarBtn.addEventListener('click', () => {
        state.avatarData = '';
        try { localStorage.removeItem(STORAGE_AVATAR); } catch (_) {}
        applyProfileUI();
        SFX.playDeselect();
        showToast('Restored default app icon');
      });
    }
    if (dom.toggleSound) {
      dom.toggleSound.addEventListener('change', () => {
        const muted = !dom.toggleSound.checked;
        SFX.setMuted(muted);
        updateMuteUI(muted);
        try { localStorage.setItem(STORAGE_MUTE, String(muted)); } catch (_) {}
        if (!muted) SFX.playSelect();
      });
    }
    if (dom.toggleHaptics) {
      dom.toggleHaptics.addEventListener('change', () => {
        state.hapticsEnabled = dom.toggleHaptics.checked;
        SFX.setHapticsEnabled(state.hapticsEnabled);
        try { localStorage.setItem(STORAGE_HAPTICS, String(state.hapticsEnabled)); } catch (_) {}
        if (state.hapticsEnabled) SFX.vibrate(18);
      });
    }
    if (dom.toggleEffects) {
      dom.toggleEffects.addEventListener('change', () => {
        state.effectsEnabled = dom.toggleEffects.checked;
        try { localStorage.setItem(STORAGE_EFFECTS, String(state.effectsEnabled)); } catch (_) {}
        applyPreferencesUI();
        SFX.playSelect();
      });
    }
    if (dom.settingsThemeBtns) {
      dom.settingsThemeBtns.forEach((btn) => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme, true));
      });
    }
    if (dom.resetProgressBtn) {
      dom.resetProgressBtn.addEventListener('click', () => {
        if (!state.resetConfirmArmed) {
          state.resetConfirmArmed = true;
          dom.resetProgressBtn.textContent = 'Tap Again to Confirm Reset';
          SFX.playInvalid();
          return;
        }
        state.resetConfirmArmed = false;
        dom.resetProgressBtn.textContent = 'Reset Game Progress';
        state.level = 1;
        state.bestLevel = 1;
        state.clearedMax = 0;
        state.starsMap = {};
        try {
          localStorage.removeItem(STORAGE_LEVEL);
          localStorage.removeItem(STORAGE_BEST);
          localStorage.removeItem(STORAGE_CLEARED);
          localStorage.removeItem(STORAGE_STARS);
        } catch (_) {}
        loadLevel(1);
        updateHomeSummary();
        SFX.playDeselect();
        showToast('Game progress reset to Level 1');
      });
    }

    // Header Back Buttons + Level badge shortcut to Level Select
    dom.backBtns.forEach((btn) => {
      btn.addEventListener('click', handleBackAction);
    });
    if (dom.levelBadge) {
      dom.levelBadge.addEventListener('click', () => {
        if (state.pour) return;
        SFX.playSelect();
        navigateTo('levels', true);
      });
    }

    // Theme toggle buttons (top-right next to Sound on Home & Game)
    dom.cycleThemeBtns.forEach((btn) => {
      btn.addEventListener('click', cycleTheme);
    });

    // Sound Mute toggles (synced on Home, Game & Settings)
    dom.muteBtns.forEach((btn) => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        const next = !SFX.muted;
        SFX.setMuted(next);
        updateMuteUI(next);
        if (dom.toggleSound) dom.toggleSound.checked = !next;
        try { localStorage.setItem(STORAGE_MUTE, String(next)); } catch (_) {}
        if (!next) SFX.playSelect();
      });
    });

    // Canvas & Game Dock controls
    dom.canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      handleCanvasTap(e);
    });
    dom.undoBtn.addEventListener('click', doUndo);
    dom.hintBtn.addEventListener('click', doHint);
    dom.addBottleBtn.addEventListener('click', doAddBottle);
    dom.restartBtn.addEventListener('click', doRestart);

    // Win modal controls
    dom.copyCodeBtn.addEventListener('click', () => {
      copyText(dom.voucherCode.textContent.trim(), () => {
        dom.copyCodeBtn.textContent = 'Copied ✓';
      });
    });
    dom.nextLevelBtn.addEventListener('click', () => {
      if (dom.winModal.open) dom.winModal.close();
      SFX.playSelect();
      loadLevel(state.level + 1);
    });
    dom.modalHomeBtn.addEventListener('click', () => {
      if (dom.winModal.open) dom.winModal.close();
      SFX.playDeselect();
      loadLevel(state.level + 1);
      navigateTo('home', true);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
