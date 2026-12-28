/* ==========================================================================
   Color Pour — Multi-Screen Mobile Game App, History Back-Button Router,
   HiDPI Glass Bottle Renderer & Smooth Pouring Physics Engine
   ========================================================================== */

(function () {
  const { THEMES, PALETTES, BOTTLE_SHAPES, CAP_STYLES, SHOP_BOOSTERS, SHOP_THEMES, REWARDS, SPIN_PRIZES, LOGIN_CALENDAR, ACHIEVEMENTS, Audio: SFX, Levels } = window.ColorPour;
  const CAPACITY = Levels.CAPACITY;
  const MIN_MAP_LEVELS = 50;

  const STORAGE_LEVEL = 'colorPour_level_v1';
  const STORAGE_BEST = 'colorPour_bestLevel_v1';
  const STORAGE_CLEARED = 'colorPour_clearedMax_v1';
  const STORAGE_STARS = 'colorPour_stars_v1';
  const STORAGE_COINS = 'colorPour_coins_v1';
  const STORAGE_OWNED_SHAPES = 'colorPour_ownedShapes_v1';
  const STORAGE_OWNED_CAPS = 'colorPour_ownedCaps_v1';
  const STORAGE_CAP = 'colorPour_cap_v1';
  const STORAGE_OWNED_THEMES = 'colorPour_ownedThemes_v1';
  const STORAGE_OWNED_PALETTES = 'colorPour_ownedPalettes_v1';
  const STORAGE_PALETTE = 'colorPour_palette_v1';
  const STORAGE_EXTRA_INV = 'colorPour_extraInv_v1';
  const STORAGE_SHUFFLE_INV = 'colorPour_shuffleInv_v1';
  const STORAGE_GIFT_DATE = 'colorPour_giftDate_v1';
  const STORAGE_THEME = 'colorPour_theme_v1';
  const STORAGE_MUTE = 'colorPour_muted_v1';
  const STORAGE_MUSIC = 'colorPour_music_v1';
  const STORAGE_VOLUME = 'colorPour_volume_v1';
  const STORAGE_SPEED = 'colorPour_pourSpeed_v1';
  const STORAGE_SHOW_TIMER = 'colorPour_showTimer_v1';
  const STORAGE_COLORBLIND = 'colorPour_colorblind_v1';
  const STORAGE_SHAPE = 'colorPour_shape_v1';
  const STORAGE_DAILY_DATE = 'colorPour_dailyDate_v1';
  const STORAGE_DAILY_STREAK = 'colorPour_dailyStreak_v1';
  const STORAGE_BONUS_STARS = 'colorPour_bonusStars_v1';
  const STORAGE_HAPTICS = 'colorPour_haptics_v1';
  const STORAGE_EFFECTS = 'colorPour_effects_v1';
  const STORAGE_NAME = 'colorPour_playerName_v1';
  const STORAGE_AVATAR = 'colorPour_avatar_v1';
  const STORAGE_SPIN_DATE = 'colorPour_spinDate_v1';
  const STORAGE_LOGIN_DAY = 'colorPour_loginDay_v1';
  const STORAGE_LOGIN_DATE = 'colorPour_loginDate_v1';
  const STORAGE_CHEST_CLAIMED = 'colorPour_chestClaimed_v1';
  const STORAGE_QUESTS = 'colorPour_quests_v1';
  const STORAGE_BADGES = 'colorPour_badgesClaimed_v1';
  const STORAGE_SPEED_WIN = 'colorPour_speedWin_v1';

  const THEME_ORDER = ['midnight', 'aurora', 'sunset', 'sakura', 'ocean', 'forest', 'eclipse'];
  const THEME_SHORT = { midnight: 'MIDNIGHT', aurora: 'AURORA', sunset: 'OASIS', sakura: 'SAKURA', ocean: 'OCEAN', forest: 'EMERALD', eclipse: 'ECLIPSE' };

  function activeColors() {
    const pal = PALETTES[state.paletteId] || PALETTES.vibrant;
    return pal.colors;
  }

  // DOM References
  const dom = {
    html: document.documentElement,
    screens: {
      home: document.getElementById('screenHome'),
      levels: document.getElementById('screenLevels'),
      shop: document.getElementById('screenShop'),
      rewards: document.getElementById('screenRewards'),
      profile: document.getElementById('screenProfile'),
      settings: document.getElementById('screenSettings'),
      game: document.getElementById('screenGame')
    },
    homeCoinsCount: document.getElementById('homeCoinsCount'),
    openShopBtn: document.getElementById('openShopBtn'),
    shopCoinsVal: document.getElementById('shopCoinsVal'),
    claimDailyGiftBtn: document.getElementById('claimDailyGiftBtn'),
    dailyGiftSub: document.getElementById('dailyGiftSub'),
    shopCatTabs: document.querySelectorAll('[data-shop-cat]'),
    shopSections: document.querySelectorAll('[data-shop-section]'),
    shopBoostersList: document.getElementById('shopBoostersList'),
    shopBottlesGrid: document.getElementById('shopBottlesGrid'),
    shopCapsGrid: document.getElementById('shopCapsGrid'),
    shopPalettesList: document.getElementById('shopPalettesList'),
    shopThemesList: document.getElementById('shopThemesList'),
    useShuffleBtn: document.getElementById('useShuffleBtn'),
    stuckSubText: document.getElementById('stuckSubText'),
    profBestLvl: document.getElementById('profBestLvl'),
    profTotalStars: document.getElementById('profTotalStars'),
    profStreak: document.getElementById('profStreak'),
    profRewards: document.getElementById('profRewards'),
    profileNameDisplay: document.getElementById('profileNameDisplay'),
    profileNameEdit: document.getElementById('profileNameEdit'),
    profileHeroName: document.getElementById('profileHeroName'),
    editNameTrigger: document.getElementById('editNameTrigger'),
    profileRankText: document.getElementById('profileRankText'),
    profileNextGoal: document.getElementById('profileNextGoal'),
    profileGoalNums: document.getElementById('profileGoalNums'),
    profileGoalBar: document.getElementById('profileGoalBar'),
    homePlayBtn: document.getElementById('homePlayBtn'),
    homePlayText: document.getElementById('homePlayText'),
    dailyBtn: document.getElementById('dailyBtn'),
    dailyBtnLabel: document.getElementById('dailyBtnLabel'),
    dailyStreakPill: document.getElementById('dailyStreakPill'),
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
    rewardsCoinsVal: document.getElementById('rewardsCoinsVal'),
    rewardsNotifDot: document.getElementById('rewardsNotifDot'),
    rewardsCatTabs: document.querySelectorAll('[data-rew-tab]'),
    rewardsPanes: document.querySelectorAll('[data-rew-pane]'),
    spinWheelCanvas: document.getElementById('spinWheelCanvas'),
    spinWheelBtn: document.getElementById('spinWheelBtn'),
    spinStatusSub: document.getElementById('spinStatusSub'),
    spinBadgeTag: document.getElementById('spinBadgeTag'),
    loginCalendarGrid: document.getElementById('loginCalendarGrid'),
    loginStreakSub: document.getElementById('loginStreakSub'),
    loginStreakPill: document.getElementById('loginStreakPill'),
    starChestTitle: document.getElementById('starChestTitle'),
    starChestDesc: document.getElementById('starChestDesc'),
    starChestBar: document.getElementById('starChestBar'),
    starChestNums: document.getElementById('starChestNums'),
    claimStarChestBtn: document.getElementById('claimStarChestBtn'),
    dailyQuestsList: document.getElementById('dailyQuestsList'),
    achievementsList: document.getElementById('achievementsList'),
    backBtns: document.querySelectorAll('[data-back-btn]'),
    muteBtns: [document.getElementById('homeMuteBtn'), document.getElementById('gameMuteBtn')],
    cycleThemeBtns: document.querySelectorAll('[data-cycle-theme]'),
    homeThemeLabel: document.getElementById('homeThemeLabel'),
    homeRankLabel: document.getElementById('homeRankLabel'),
    firefliesLayer: document.getElementById('firefliesLayer'),

    // Settings controls
    settingsToProfileBtn: document.getElementById('settingsToProfileBtn'),
    settingsMiniAvatar: document.getElementById('settingsMiniAvatar'),
    settingsMiniName: document.getElementById('settingsMiniName'),
    settingsAvatarImg: document.getElementById('settingsAvatarImg'),
    avatarFileInput: document.getElementById('avatarFileInput'),
    playerNameInput: document.getElementById('playerNameInput'),
    saveNameBtn: document.getElementById('saveNameBtn'),
    resetAvatarBtn: document.getElementById('resetAvatarBtn'),
    toggleSound: document.getElementById('toggleSound'),
    volumeSlider: document.getElementById('volumeSlider'),
    volumeValLabel: document.getElementById('volumeValLabel'),
    toggleMusic: document.getElementById('toggleMusic'),
    pourSpeedBtns: document.querySelectorAll('[data-pour-speed]'),
    toggleTimer: document.getElementById('toggleTimer'),
    toggleColorblind: document.getElementById('toggleColorblind'),
    toggleHaptics: document.getElementById('toggleHaptics'),
    toggleEffects: document.getElementById('toggleEffects'),
    shareGameBtn: document.getElementById('shareGameBtn'),
    settingsGuideBtn: document.getElementById('settingsGuideBtn'),
    bottleShapesGrid: document.getElementById('bottleShapesGrid'),
    settingsThemeBtns: document.querySelectorAll('[data-set-theme]'),
    resetProgressBtn: document.getElementById('resetProgressBtn'),

    stageWrap: document.getElementById('stageWrap'),
    canvas: document.getElementById('gameCanvas'),
    movesVal: document.getElementById('movesVal'),
    liveStars: document.getElementById('liveStars'),
    timerVal: document.getElementById('timerVal'),
    sortedVal: document.getElementById('sortedVal'),
    levelBadge: document.getElementById('levelBadge'),
    levelTitle: document.getElementById('levelTitle'),
    rewardHint: document.getElementById('rewardHint'),
    tapGuide: document.getElementById('tapGuide'),
    stuckBanner: document.getElementById('stuckBanner'),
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
    scratchCanvas: document.getElementById('scratchCanvas'),
    revealNowBtn: document.getElementById('revealNowBtn'),
    modalLevel: document.getElementById('modalLevel'),
    modalMoves: document.getElementById('modalMoves'),
    modalTime: document.getElementById('modalTime'),
    nextLevelBtn: document.getElementById('nextLevelBtn'),
    replayLevelBtn: document.getElementById('replayLevelBtn'),
    modalHomeBtn: document.getElementById('modalHomeBtn'),

    confirmModal: document.getElementById('confirmModal'),
    confirmIcon: document.getElementById('confirmIcon'),
    confirmEyebrow: document.getElementById('confirmEyebrow'),
    confirmTitle: document.getElementById('confirmTitle'),
    confirmDesc: document.getElementById('confirmDesc'),
    confirmCancelBtn: document.getElementById('confirmCancelBtn'),
    confirmOkBtn: document.getElementById('confirmOkBtn'),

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
    bottleShape: 'classic',
    masterVolume: 0.72,
    pourSpeed: 'normal', // 'normal' | 'fast'
    showTimer: true,
    musicEnabled: false,
    colorblindMode: false,
    hapticsEnabled: true,
    effectsEnabled: true,
    resetConfirmArmed: false,
    isDailyMode: false,
    dailyDateCompleted: '',
    dailyStreak: 0,
    bonusStars: 0,
    coins: 100, // Welcome bonus so players can explore the Shop right away!
    shopCategory: 'all',
    ownedShapes: ['classic', 'tube'],
    ownedCaps: ['cork'],
    capStyle: 'cork',
    ownedThemes: ['midnight', 'aurora', 'sunset'],
    ownedPalettes: ['vibrant'],
    paletteId: 'vibrant',
    extraInventory: 0,
    shuffleInventory: 1, // 1 free starter Magic Shuffle!
    giftDateClaimed: '',
    rewardsTab: 'daily',
    spinDateClaimed: '',
    spinAngle: 0,
    isSpinning: false,
    loginDay: 0, // 0..6 completed days in current 7-day cycle
    loginDateClaimed: '',
    starChestCount: 0, // number of 10-star chests already claimed
    questsData: { date: '', wins: 0, threeStars: 0, claimed: [] },
    badgesClaimed: [],
    hasSpeedWin: false,
    elapsedSec: 0,
    isStuck: false,
    scratchRevealed: false,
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

      const savedVol = parseFloat(localStorage.getItem(STORAGE_VOLUME));
      if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) state.masterVolume = savedVol;
      SFX.setVolume(state.masterVolume);

      const savedSpeed = localStorage.getItem(STORAGE_SPEED);
      if (savedSpeed === 'fast' || savedSpeed === 'normal') state.pourSpeed = savedSpeed;

      const savedShowTimer = localStorage.getItem(STORAGE_SHOW_TIMER);
      state.showTimer = savedShowTimer === null ? true : savedShowTimer === 'true';

      state.musicEnabled = localStorage.getItem(STORAGE_MUSIC) === 'true';
      SFX.setMusicEnabled(state.musicEnabled);

      state.colorblindMode = localStorage.getItem(STORAGE_COLORBLIND) === 'true';

      const savedShape = localStorage.getItem(STORAGE_SHAPE);
      if (savedShape && BOTTLE_SHAPES.some((s) => s.id === savedShape)) state.bottleShape = savedShape;

      state.dailyDateCompleted = localStorage.getItem(STORAGE_DAILY_DATE) || '';
      state.dailyStreak = parseInt(localStorage.getItem(STORAGE_DAILY_STREAK) || '0', 10) || 0;
      state.bonusStars = parseInt(localStorage.getItem(STORAGE_BONUS_STARS) || '0', 10) || 0;

      const savedCoins = localStorage.getItem(STORAGE_COINS);
      state.coins = savedCoins === null ? 100 : (parseInt(savedCoins, 10) || 0);

      const savedOwnedShapes = JSON.parse(localStorage.getItem(STORAGE_OWNED_SHAPES) || '["classic","tube"]');
      if (Array.isArray(savedOwnedShapes)) {
        state.ownedShapes = Array.from(new Set(['classic', 'tube', ...savedOwnedShapes]));
      }

      const savedOwnedCaps = JSON.parse(localStorage.getItem(STORAGE_OWNED_CAPS) || '["cork"]');
      if (Array.isArray(savedOwnedCaps)) {
        state.ownedCaps = Array.from(new Set(['cork', ...savedOwnedCaps]));
      }
      const savedCap = localStorage.getItem(STORAGE_CAP);
      if (savedCap && CAP_STYLES.some((c) => c.id === savedCap)) state.capStyle = savedCap;

      const savedOwnedThemes = JSON.parse(localStorage.getItem(STORAGE_OWNED_THEMES) || '["midnight","aurora","sunset"]');
      if (Array.isArray(savedOwnedThemes)) state.ownedThemes = savedOwnedThemes;

      const savedOwnedPalettes = JSON.parse(localStorage.getItem(STORAGE_OWNED_PALETTES) || '["vibrant"]');
      if (Array.isArray(savedOwnedPalettes)) state.ownedPalettes = savedOwnedPalettes;

      const savedPalette = localStorage.getItem(STORAGE_PALETTE);
      if (savedPalette && PALETTES[savedPalette]) state.paletteId = savedPalette;

      state.extraInventory = parseInt(localStorage.getItem(STORAGE_EXTRA_INV) || '0', 10) || 0;
      const savedShuf = localStorage.getItem(STORAGE_SHUFFLE_INV);
      state.shuffleInventory = savedShuf === null ? 1 : (parseInt(savedShuf, 10) || 0);
      state.giftDateClaimed = localStorage.getItem(STORAGE_GIFT_DATE) || '';

      const savedHaptics = localStorage.getItem(STORAGE_HAPTICS);
      state.hapticsEnabled = savedHaptics === null ? true : savedHaptics === 'true';
      SFX.setHapticsEnabled(state.hapticsEnabled);

      const savedEffects = localStorage.getItem(STORAGE_EFFECTS);
      state.effectsEnabled = savedEffects === null ? true : savedEffects === 'true';

      const savedName = localStorage.getItem(STORAGE_NAME);
      if (savedName && savedName.trim()) state.playerName = savedName.trim();

      const savedAvatar = localStorage.getItem(STORAGE_AVATAR);
      if (savedAvatar) state.avatarData = savedAvatar;

      state.spinDateClaimed = localStorage.getItem(STORAGE_SPIN_DATE) || '';
      state.loginDay = parseInt(localStorage.getItem(STORAGE_LOGIN_DAY) || '0', 10) || 0;
      state.loginDateClaimed = localStorage.getItem(STORAGE_LOGIN_DATE) || '';
      state.starChestCount = parseInt(localStorage.getItem(STORAGE_CHEST_CLAIMED) || '0', 10) || 0;
      state.hasSpeedWin = localStorage.getItem(STORAGE_SPEED_WIN) === 'true';

      const savedQ = JSON.parse(localStorage.getItem(STORAGE_QUESTS) || 'null');
      const todayKey = getTodayKey();
      if (savedQ && savedQ.date === todayKey) {
        state.questsData = {
          date: todayKey,
          wins: Number(savedQ.wins) || 0,
          threeStars: Number(savedQ.threeStars) || 0,
          claimed: Array.isArray(savedQ.claimed) ? savedQ.claimed : []
        };
      } else {
        state.questsData = { date: todayKey, wins: 0, threeStars: 0, claimed: [] };
      }

      const savedBadges = JSON.parse(localStorage.getItem(STORAGE_BADGES) || '[]');
      if (Array.isArray(savedBadges)) state.badgesClaimed = savedBadges;
    } catch (_) {}

    applyProfileUI();
    applyPreferencesUI();
    applyTheme(state.themeId, false);
    loadLevel(state.level);
    updateHomeSummary();

    // Seed 2-level history sentinel (root -> home) WITHOUT cluttering the URL with #home!
    try {
      const cleanUrl = window.location.pathname + window.location.search;
      window.history.replaceState({ screen: 'root' }, '', cleanUrl);
      window.history.pushState({ screen: 'home' }, '', cleanUrl);
    } catch (_) {}

    // Register lightweight offline PWA service worker when served over HTTP(S)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    // Dismiss branded splash screen smoothly
    const splash = document.getElementById('splashOverlay');
    if (splash) {
      setTimeout(() => splash.classList.add('done'), 820);
      setTimeout(() => splash.remove(), 1300);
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
    } else if (screenName === 'shop') {
      renderShop();
    } else if (screenName === 'rewards') {
      renderRewardsList();
    } else if (screenName === 'profile') {
      applyProfileUI();
      renderBottleShapesPicker();
      updateProfileCardStats();
    } else if (screenName === 'settings') {
      state.resetConfirmArmed = false;
      if (dom.resetProgressBtn) dom.resetProgressBtn.textContent = 'Reset Game Progress';
      applyPreferencesUI();
    } else if (screenName === 'game') {
      requestAnimationFrame(() => resizeCanvas());
    }

    if (pushHistory !== false) {
      try {
        window.history.pushState({ screen: screenName }, '');
      } catch (_) {}
    }
  }

  let pendingConfirmCb = null;
  let pendingCancelCb = null;

  function openConfirm(cfg) {
    if (!dom.confirmModal) {
      if (cfg.onConfirm) cfg.onConfirm();
      return;
    }
    dom.confirmIcon.textContent = cfg.icon || '⚠️';
    dom.confirmEyebrow.textContent = cfg.eyebrow || 'CONFIRMATION';
    dom.confirmTitle.textContent = cfg.title || 'Are you sure?';
    dom.confirmDesc.textContent = cfg.desc || '';
    dom.confirmCancelBtn.textContent = cfg.cancelText || 'Cancel';
    dom.confirmOkBtn.textContent = cfg.okText || 'Confirm';
    pendingConfirmCb = cfg.onConfirm || null;
    pendingCancelCb = cfg.onCancel || null;
    if (!dom.confirmModal.open) dom.confirmModal.showModal();
  }

  function closeConfirm(runConfirm) {
    if (dom.confirmModal && dom.confirmModal.open) dom.confirmModal.close();
    const cb = runConfirm ? pendingConfirmCb : pendingCancelCb;
    pendingConfirmCb = null;
    pendingCancelCb = null;
    if (cb) cb();
  }

  function handleBackAction() {
    if (dom.confirmModal && dom.confirmModal.open) {
      closeConfirm(false);
      return;
    }
    if (dom.winModal.open) {
      dom.winModal.close();
      return;
    }
    if (dom.howToModal.open) {
      dom.howToModal.close();
      return;
    }
    if (state.activeScreen === 'game' && state.moves > 0 && !state.won) {
      SFX.playInvalid();
      openConfirm({
        icon: '🧪',
        eyebrow: 'PAUSE GAME',
        title: 'Leave Current Level?',
        desc: 'Your current puzzle moves will be lost if you exit.',
        cancelText: 'Stay & Play',
        okText: 'Leave Level',
        onConfirm: () => {
          SFX.playDeselect();
          try { window.history.replaceState({ screen: 'home' }, ''); } catch (_) {}
          navigateTo('home', false);
        }
      });
      return;
    }
    if (state.activeScreen !== 'home') {
      SFX.playDeselect();
      if (window.history.state && window.history.state.screen && window.history.state.screen !== 'home') {
        window.history.back();
      } else {
        navigateTo('home', false);
      }
    }
  }

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function getTotalStars() {
    const levelStars = Object.values(state.starsMap).reduce((acc, s) => acc + (Number(s) || 0), 0);
    return levelStars + (state.bonusStars || 0);
  }

  function addCoins(amount) {
    state.coins = Math.max(0, state.coins + amount);
    try { localStorage.setItem(STORAGE_COINS, String(state.coins)); } catch (_) {}
    if (dom.homeCoinsCount) dom.homeCoinsCount.textContent = String(state.coins);
    if (dom.shopCoinsVal) dom.shopCoinsVal.textContent = String(state.coins);
    if (dom.rewardsCoinsVal) dom.rewardsCoinsVal.textContent = String(state.coins);
  }

  function isShapeUnlocked(sh) {
    return state.ownedShapes.includes(sh.id) || getTotalStars() >= sh.minStars;
  }

  function updateHomeSummary() {
    dom.homePlayText.textContent = `PLAY LEVEL ${state.level}`;
    dom.homeBestLvl.textContent = String(state.bestLevel);
    if (dom.homeStarsCount) dom.homeStarsCount.textContent = String(getTotalStars());
    if (dom.homeRankLabel) dom.homeRankLabel.textContent = `LEVEL ${state.bestLevel}`;
    if (dom.homeCoinsCount) dom.homeCoinsCount.textContent = String(state.coins);

    if (dom.dailyBtn) {
      const doneToday = state.dailyDateCompleted === getTodayKey();
      dom.dailyBtn.classList.toggle('completed', doneToday);
      dom.dailyBtnLabel.textContent = doneToday ? 'Daily Completed ✓' : 'Daily Challenge';
      dom.dailyStreakPill.textContent = state.dailyStreak > 0 ? `${state.dailyStreak}d Streak` : '+3★ · +100🪙';
    }
    updateRewardsNotifDot();
  }

  function renderShop() {
    if (dom.shopCoinsVal) dom.shopCoinsVal.textContent = String(state.coins);

    // 0. Free Daily Gift Banner (+10 coins/day)
    if (dom.claimDailyGiftBtn) {
      const claimed = state.giftDateClaimed === getTodayKey();
      dom.claimDailyGiftBtn.textContent = claimed ? 'Claimed ✓' : 'Claim +10';
      dom.claimDailyGiftBtn.classList.toggle('owned', claimed);
      dom.claimDailyGiftBtn.disabled = claimed;
      if (dom.dailyGiftSub) {
        dom.dailyGiftSub.textContent = claimed ? 'Come back tomorrow for +10 🪙' : 'Claim +10 🪙 free every day';
      }
    }

    // 1. Power-up Boosters
    if (dom.shopBoostersList) {
      dom.shopBoostersList.innerHTML = '';
      SHOP_BOOSTERS.forEach((item) => {
        const ownedQty = item.type === 'shuffle' ? state.shuffleInventory : state.extraInventory;
        const row = document.createElement('div');
        row.className = 'shop-item-row';
        row.innerHTML = `
          <div class="shop-item-left">
            <span class="s-ico ${item.type === 'shuffle' ? 's-ico-purple' : 's-ico-emerald'}" aria-hidden="true">
              ${
                item.type === 'shuffle'
                  ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line></svg>'
                  : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>'
              }
            </span>
            <div class="setting-info">
              <span class="setting-name">${item.name}<span class="shop-item-tag">${item.tag}</span></span>
              <span class="setting-sub">${item.desc} · Owned: ${ownedQty}</span>
            </div>
          </div>
          <button type="button" class="btn-buy">🪙 ${item.price}</button>
        `;
        row.querySelector('.btn-buy').addEventListener('click', () => {
          if (state.coins < item.price) {
            SFX.playInvalid();
            showToast(`Need ${item.price} 🪙 — clear levels or claim daily gift!`);
            return;
          }
          addCoins(-item.price);
          if (item.type === 'shuffle') {
            state.shuffleInventory += item.amount;
            try { localStorage.setItem(STORAGE_SHUFFLE_INV, String(state.shuffleInventory)); } catch (_) {}
          } else {
            state.extraInventory += item.amount;
            try { localStorage.setItem(STORAGE_EXTRA_INV, String(state.extraInventory)); } catch (_) {}
          }
          SFX.playBottleComplete();
          showToast(`Bought ${item.name}!`);
          renderShop();
          updateHUD();
        });
        dom.shopBoostersList.appendChild(row);
      });
    }

    // 2. Bottle Skins (2 Free + 3 Premium)
    if (dom.shopBottlesGrid) {
      dom.shopBottlesGrid.innerHTML = '';
      BOTTLE_SHAPES.forEach((sh) => {
        const unlocked = isShapeUnlocked(sh);
        const active = state.bottleShape === sh.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `st-theme-btn${active ? ' active' : ''}`;
        btn.innerHTML = `
          ${BOTTLE_SVGS[sh.id] || ''}
          <span>${sh.name}</span>
          <span class="st-lock-tag">${active ? 'Equipped' : unlocked ? (sh.price === 0 ? 'Free' : 'Equip') : `🪙 ${sh.price}`}</span>
        `;
        btn.addEventListener('click', () => {
          if (unlocked) {
            state.bottleShape = sh.id;
            try { localStorage.setItem(STORAGE_SHAPE, sh.id); } catch (_) {}
            SFX.playSelect();
            showToast(`Equipped ${sh.name} bottles!`);
            renderShop();
            return;
          }
          if (state.coins < sh.price) {
            SFX.playInvalid();
            showToast(`Need ${sh.price} 🪙 (or ${sh.minStars}★)`);
            return;
          }
          addCoins(-sh.price);
          if (!state.ownedShapes.includes(sh.id)) state.ownedShapes.push(sh.id);
          state.bottleShape = sh.id;
          try {
            localStorage.setItem(STORAGE_OWNED_SHAPES, JSON.stringify(state.ownedShapes));
            localStorage.setItem(STORAGE_SHAPE, sh.id);
          } catch (_) {}
          SFX.playBottleComplete();
          showToast(`Unlocked & equipped ${sh.name}!`);
          renderShop();
        });
        dom.shopBottlesGrid.appendChild(btn);
      });
    }

    // 2B. Completion Caps & Corks
    if (dom.shopCapsGrid) {
      dom.shopCapsGrid.innerHTML = '';
      CAP_STYLES.forEach((cap) => {
        const owned = cap.price === 0 || state.ownedCaps.includes(cap.id);
        const active = state.capStyle === cap.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `st-theme-btn${active ? ' active' : ''}`;
        btn.innerHTML = `
          <span class="cap-ico-lg" aria-hidden="true">${cap.icon}</span>
          <span>${cap.name}</span>
          <span class="st-lock-tag">${active ? 'Equipped' : owned ? (cap.price === 0 ? 'Free' : 'Equip') : `🪙 ${cap.price}`}</span>
        `;
        btn.addEventListener('click', () => {
          if (owned) {
            state.capStyle = cap.id;
            try { localStorage.setItem(STORAGE_CAP, cap.id); } catch (_) {}
            SFX.playSelect();
            showToast(`Equipped ${cap.name}!`);
            renderShop();
            return;
          }
          if (state.coins < cap.price) {
            SFX.playInvalid();
            showToast(`Need ${cap.price} 🪙 for ${cap.name}`);
            return;
          }
          addCoins(-cap.price);
          state.ownedCaps.push(cap.id);
          state.capStyle = cap.id;
          try {
            localStorage.setItem(STORAGE_OWNED_CAPS, JSON.stringify(state.ownedCaps));
            localStorage.setItem(STORAGE_CAP, cap.id);
          } catch (_) {}
          SFX.playBottleComplete();
          showToast(`Unlocked & equipped ${cap.name}!`);
          renderShop();
        });
        dom.shopCapsGrid.appendChild(btn);
      });
    }

    // Apply Shop Category Filter
    applyShopCategoryFilter();

    // 3. Liquid Color Palettes
    if (dom.shopPalettesList) {
      dom.shopPalettesList.innerHTML = '';
      Object.values(PALETTES).forEach((pal) => {
        const owned = pal.price === 0 || state.ownedPalettes.includes(pal.id);
        const active = state.paletteId === pal.id;
        const dotsHtml = pal.swatches.map((hex) => `<span class="p-dot" style="background:${hex}"></span>`).join('');
        const row = document.createElement('div');
        row.className = 'shop-item-row';
        row.innerHTML = `
          <div class="shop-item-left">
            <div class="palette-dots">${dotsHtml}</div>
            <div class="setting-info">
              <span class="setting-name">${pal.name}${pal.price === 0 ? '<span class="shop-item-tag">FREE</span>' : ''}</span>
              <span class="setting-sub">10 custom liquid colors</span>
            </div>
          </div>
          <button type="button" class="btn-buy${owned ? ' owned' : ''}">${active ? 'Active ✓' : owned ? 'Equip' : `🪙 ${pal.price}`}</button>
        `;
        row.querySelector('.btn-buy').addEventListener('click', () => {
          if (owned) {
            state.paletteId = pal.id;
            try { localStorage.setItem(STORAGE_PALETTE, pal.id); } catch (_) {}
            SFX.playSelect();
            showToast(`Color Pack: ${pal.name}`);
            renderShop();
            return;
          }
          if (state.coins < pal.price) {
            SFX.playInvalid();
            showToast(`Need ${pal.price} 🪙 for ${pal.name}`);
            return;
          }
          addCoins(-pal.price);
          state.ownedPalettes.push(pal.id);
          state.paletteId = pal.id;
          try {
            localStorage.setItem(STORAGE_OWNED_PALETTES, JSON.stringify(state.ownedPalettes));
            localStorage.setItem(STORAGE_PALETTE, pal.id);
          } catch (_) {}
          SFX.playBottleComplete();
          showToast(`Unlocked ${pal.name}!`);
          renderShop();
        });
        dom.shopPalettesList.appendChild(row);
      });
    }

    // 4. Scene Themes (Free + VIP)
    if (dom.shopThemesList) {
      dom.shopThemesList.innerHTML = '';
      SHOP_THEMES.forEach((th) => {
        const owned = th.price === 0 || state.ownedThemes.includes(th.id);
        const active = state.themeId === th.id;
        const row = document.createElement('div');
        row.className = 'shop-item-row';
        row.innerHTML = `
          <div class="shop-item-left">
            <span class="st-swatch ${th.swatch}" aria-hidden="true"></span>
            <div class="setting-info">
              <span class="setting-name">${th.name}<span class="shop-item-tag">${th.tag}</span></span>
              <span class="setting-sub">${th.desc}</span>
            </div>
          </div>
          <button type="button" class="btn-buy${owned ? ' owned' : ''}">${active ? 'Active ✓' : owned ? 'Equip' : `🪙 ${th.price}`}</button>
        `;
        row.querySelector('.btn-buy').addEventListener('click', () => {
          if (owned) {
            applyTheme(th.id, true);
            renderShop();
            return;
          }
          if (state.coins < th.price) {
            SFX.playInvalid();
            showToast(`Need ${th.price} 🪙 to unlock ${th.name}!`);
            return;
          }
          addCoins(-th.price);
          state.ownedThemes.push(th.id);
          try { localStorage.setItem(STORAGE_OWNED_THEMES, JSON.stringify(state.ownedThemes)); } catch (_) {}
          applyTheme(th.id, true);
          SFX.playWin();
          renderShop();
        });
        dom.shopThemesList.appendChild(row);
      });
    }
  }

  function applyShopCategoryFilter() {
    const cat = state.shopCategory || 'all';
    if (dom.shopCatTabs) {
      dom.shopCatTabs.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.shopCat === cat);
      });
    }
    if (dom.shopSections) {
      dom.shopSections.forEach((sec) => {
        const secCat = sec.dataset.shopSection;
        const visible = cat === 'all' || secCat === cat;
        sec.classList.toggle('hidden', !visible);
      });
    }
  }

  const BOTTLE_SVGS = {
    classic: `<svg class="bottle-svg-ico" viewBox="0 0 32 42" fill="none"><rect x="11" y="2" width="10" height="3.5" rx="1.7" stroke="currentColor" stroke-width="1.7"/><path d="M12.5 5.5V10C12.5 12 7 14 7 18V34C7 37.3 9.7 39.5 13 39.5H19C22.3 39.5 25 37.3 25 34V18C25 14 19.5 12 19.5 10V5.5" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 24H23.5V34C23.5 36.4 21.5 38 19 38H13C10.5 38 8.5 36.4 8.5 34V24Z" fill="#38bdf8" fill-opacity="0.55"/></svg>`,
    tube: `<svg class="bottle-svg-ico" viewBox="0 0 32 42" fill="none"><rect x="9.5" y="2" width="13" height="3.5" rx="1.7" stroke="currentColor" stroke-width="1.7"/><path d="M11 5.5V33C11 36.6 13.2 39.5 16 39.5C18.8 39.5 21 36.6 21 33V5.5" stroke="currentColor" stroke-width="1.8"/><path d="M12.2 22H19.8V33C19.8 35.8 18.2 38 16 38C13.8 38 12.2 35.8 12.2 33V22Z" fill="#a78bfa" fill-opacity="0.6"/></svg>`,
    flask: `<svg class="bottle-svg-ico" viewBox="0 0 32 42" fill="none"><rect x="11" y="2" width="10" height="3.5" rx="1.7" stroke="currentColor" stroke-width="1.7"/><path d="M12.5 5.5V14L5.5 34C4.8 36.6 6.8 39.5 9.6 39.5H22.4C25.2 39.5 27.2 36.6 26.5 34L19.5 14V5.5" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 26H22.5L25 34.5C25.4 36.4 24 38 22 38H10C8 38 6.6 36.4 7 34.5L9.5 26Z" fill="#34d399" fill-opacity="0.55"/></svg>`,
    royal: `<svg class="bottle-svg-ico" viewBox="0 0 32 42" fill="none"><rect x="11" y="2" width="10" height="3.5" rx="1.7" stroke="currentColor" stroke-width="1.7"/><path d="M12.5 5.5V10C7 14 5.5 21 7.5 29C8.8 34.5 11.5 39.5 16 39.5C20.5 39.5 23.2 34.5 24.5 29C26.5 21 25 14 19.5 10V5.5" stroke="currentColor" stroke-width="1.8"/><path d="M7.8 25H24.2C23.4 31 20.4 38 16 38C11.6 38 8.6 31 7.8 25Z" fill="#facc15" fill-opacity="0.55"/></svg>`,
    heart: `<svg class="bottle-svg-ico" viewBox="0 0 32 42" fill="none"><rect x="11" y="2" width="10" height="3.5" rx="1.7" stroke="currentColor" stroke-width="1.7"/><path d="M12.5 5.5V11C8 11 5 15 5.5 20.5C6.2 28 11.5 35 16 39.5C20.5 35 25.8 28 26.5 20.5C27 15 24 11 19.5 11V5.5" stroke="currentColor" stroke-width="1.8"/><path d="M7.5 24H24.5C22.8 29.8 19 35 16 38C13 35 9.2 29.8 7.5 24Z" fill="#fb7185" fill-opacity="0.6"/></svg>`,
    diamond: `<svg class="bottle-svg-ico" viewBox="0 0 32 42" fill="none"><rect x="11" y="2" width="10" height="3.5" rx="1.7" stroke="currentColor" stroke-width="1.7"/><path d="M12.5 5.5V11L5.5 23L10.5 39.5H21.5L26.5 23L19.5 11V5.5" stroke="currentColor" stroke-width="1.8"/><path d="M7.5 24H24.5L20.5 38H11.5L7.5 24Z" fill="#f472b6" fill-opacity="0.6"/></svg>`,
    star: `<svg class="bottle-svg-ico" viewBox="0 0 32 42" fill="none"><rect x="11" y="2" width="10" height="3.5" rx="1.7" stroke="currentColor" stroke-width="1.7"/><path d="M12.5 5.5V11L6 17L9 27L6 39.5H26L23 27L26 17L19.5 11V5.5" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 25H23.5L24.8 38H7.2L8.5 25Z" fill="#22d3ee" fill-opacity="0.6"/></svg>`,
    amphora: `<svg class="bottle-svg-ico" viewBox="0 0 32 42" fill="none"><rect x="10.5" y="2" width="11" height="3.5" rx="1.7" stroke="currentColor" stroke-width="1.7"/><path d="M12.5 5.5V12C8 14 6.5 19 8.5 25C10.5 31 11 36 10 39.5H22C21 36 21.5 31 23.5 25C25.5 19 24 14 19.5 12V5.5" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 25H22.5C21.2 30 20.8 35 21.2 38H10.8C11.2 35 10.8 30 9.5 25Z" fill="#fb923c" fill-opacity="0.6"/></svg>`
  };

  function renderBottleShapesPicker() {
    if (!dom.bottleShapesGrid) return;
    const totalStars = getTotalStars();
    dom.bottleShapesGrid.innerHTML = '';

    BOTTLE_SHAPES.forEach((sh) => {
      const unlocked = isShapeUnlocked(sh);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'st-theme-btn';
      if (state.bottleShape === sh.id) btn.classList.add('active');
      if (!unlocked) btn.classList.add('locked-shape');

      btn.innerHTML = `
        ${BOTTLE_SVGS[sh.id] || ''}
        <span>${sh.name}</span>
        <span class="st-lock-tag">${unlocked ? (state.bottleShape === sh.id ? 'Active' : 'Ready') : `🔒 ${sh.minStars}★`}</span>
      `;

      btn.addEventListener('click', () => {
        if (!unlocked) {
          SFX.playInvalid();
          showToast(`Earn ${sh.minStars}★ to unlock ${sh.name} bottles!`);
          return;
        }
        state.bottleShape = sh.id;
        try { localStorage.setItem(STORAGE_SHAPE, sh.id); } catch (_) {}
        SFX.playSelect();
        showToast(`Bottle style: ${sh.name}`);
        renderBottleShapesPicker();
      });
      dom.bottleShapesGrid.appendChild(btn);
    });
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

  function ensureTodayQuests() {
    const today = getTodayKey();
    if (state.questsData.date !== today) {
      state.questsData = { date: today, wins: 0, threeStars: 0, claimed: [] };
      try { localStorage.setItem(STORAGE_QUESTS, JSON.stringify(state.questsData)); } catch (_) {}
    }
  }

  function getDailyQuestDefs() {
    ensureTodayQuests();
    const dailyDone = state.dailyDateCompleted === getTodayKey() ? 1 : 0;
    return [
      { id: 'q_wins', icon: '🧪', title: 'Win 2 Levels Today', desc: 'Reward: +10 🪙', cur: state.questsData.wins, goal: 2, coins: 10, shuffle: 0 },
      { id: 'q_3star', icon: '⭐', title: 'Earn a ★★★ 3-Star Win', desc: 'Reward: +10 🪙', cur: state.questsData.threeStars, goal: 1, coins: 10, shuffle: 0 },
      { id: 'q_daily', icon: '🔥', title: 'Finish Daily Challenge', desc: 'Reward: +15 🪙 + 1× Shuffle', cur: dailyDone, goal: 1, coins: 15, shuffle: 1 }
    ];
  }

  function getAchievementProgress(a) {
    if (a.metric === 'cleared') return state.clearedMax;
    if (a.metric === 'speedWin') return state.hasSpeedWin ? 1 : 0;
    if (a.metric === 'stars') return getTotalStars();
    if (a.metric === 'skins') return state.ownedShapes.length;
    return 0;
  }

  function getClaimableByTab() {
    const today = getTodayKey();
    const qs = getDailyQuestDefs();
    return {
      daily: state.spinDateClaimed !== today || state.loginDateClaimed !== today,
      quests: getTotalStars() >= (state.starChestCount + 1) * 10 ||
        qs.some((q) => q.cur >= q.goal && !state.questsData.claimed.includes(q.id)),
      vouchers: false,
      badges: ACHIEVEMENTS.some((a) => getAchievementProgress(a) >= a.goal && !state.badgesClaimed.includes(a.id))
    };
  }

  function hasClaimableReward() {
    const c = getClaimableByTab();
    return c.daily || c.quests || c.vouchers || c.badges;
  }

  function updateRewardsNotifDot() {
    if (dom.rewardsNotifDot) {
      dom.rewardsNotifDot.classList.toggle('hidden', !hasClaimableReward());
    }
    const c = getClaimableByTab();
    if (dom.rewardsCatTabs) {
      dom.rewardsCatTabs.forEach((btn) => {
        let dot = btn.querySelector('.tab-dot');
        if (!dot) {
          dot = document.createElement('span');
          dot.className = 'tab-dot';
          dot.setAttribute('aria-hidden', 'true');
          btn.appendChild(dot);
        }
        dot.classList.toggle('hidden', !c[btn.dataset.rewTab]);
      });
    }
  }

  function drawSpinWheel(angleRad) {
    const cvs = dom.spinWheelCanvas;
    if (!cvs) return;
    const wctx = cvs.getContext('2d');
    const size = cvs.width;
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 2;
    const n = SPIN_PRIZES.length;
    const arc = (Math.PI * 2) / n;

    wctx.clearRect(0, 0, size, size);
    wctx.save();
    wctx.translate(cx, cy);
    wctx.rotate(angleRad);

    SPIN_PRIZES.forEach((slice, i) => {
      const start = i * arc - Math.PI / 2;
      const end = start + arc;

      wctx.beginPath();
      wctx.moveTo(0, 0);
      wctx.arc(0, 0, r, start, end);
      wctx.closePath();
      wctx.fillStyle = slice.color;
      wctx.fill();
      wctx.strokeStyle = 'rgba(255,255,255,0.35)';
      wctx.lineWidth = 2;
      wctx.stroke();

      // Label
      wctx.save();
      wctx.rotate(start + arc / 2);
      wctx.textAlign = 'right';
      wctx.textBaseline = 'middle';
      wctx.fillStyle = '#ffffff';
      wctx.font = '800 12px "Plus Jakarta Sans", system-ui, sans-serif';
      wctx.shadowColor = 'rgba(0,0,0,0.45)';
      wctx.shadowBlur = 4;
      wctx.fillText(slice.short, r - 14, 0);
      wctx.restore();
    });

    wctx.restore();
  }

  function triggerSpinWheel() {
    const today = getTodayKey();
    if (state.isSpinning || state.spinDateClaimed === today) return;

    state.isSpinning = true;
    if (dom.spinWheelBtn) dom.spinWheelBtn.disabled = true;

    const n = SPIN_PRIZES.length;
    const arc = (Math.PI * 2) / n;
    const winIndex = Math.floor(Math.random() * n);
    // Pointer is at -Math.PI/2 (top). Slice i center is at i*arc + arc/2 - Math.PI/2.
    // We want (winIndex*arc + arc/2 + finalAngle) % 2PI == 0 (top).
    const fullSpins = (5 + Math.floor(Math.random() * 2)) * Math.PI * 2;
    const jitter = (Math.random() - 0.5) * arc * 0.45;
    const targetMod = (Math.PI * 2 - (winIndex * arc + arc / 2) + jitter + Math.PI * 4) % (Math.PI * 2);
    const startAngle = state.spinAngle % (Math.PI * 2);
    const totalDelta = fullSpins + ((targetMod - startAngle + Math.PI * 4) % (Math.PI * 2));

    const startTime = performance.now();
    const duration = 3100;
    let lastSliceTick = -1;

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      state.spinAngle = startAngle + totalDelta * eased;
      drawSpinWheel(state.spinAngle);

      const curSlice = Math.floor((((Math.PI * 2 - (state.spinAngle % (Math.PI * 2))) + Math.PI * 2) % (Math.PI * 2)) / arc);
      if (curSlice !== lastSliceTick && t < 0.96) {
        lastSliceTick = curSlice;
        SFX.playSelect();
      }

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        state.isSpinning = false;
        state.spinDateClaimed = today;
        try { localStorage.setItem(STORAGE_SPIN_DATE, today); } catch (_) {}

        const prize = SPIN_PRIZES[winIndex];
        if (prize.type === 'coins') {
          addCoins(prize.amount);
        } else if (prize.type === 'shuffle') {
          state.shuffleInventory += prize.amount;
          try { localStorage.setItem(STORAGE_SHUFFLE_INV, String(state.shuffleInventory)); } catch (_) {}
        } else if (prize.type === 'bottle') {
          state.extraInventory += prize.amount;
          try { localStorage.setItem(STORAGE_EXTRA_INV, String(state.extraInventory)); } catch (_) {}
        }

        SFX.playBottleComplete();
        showToast(`Lucky Spin Won: ${prize.label}!`);
        renderRewardsList();
        updateRewardsNotifDot();
      }
    }
    requestAnimationFrame(step);
  }

  function renderRewardsList() {
    if (dom.rewardsCoinsVal) dom.rewardsCoinsVal.textContent = String(state.coins);

    // Sync active tab & visible pane
    if (dom.rewardsCatTabs) {
      dom.rewardsCatTabs.forEach((b) => b.classList.toggle('active', b.dataset.rewTab === state.rewardsTab));
    }
    if (dom.rewardsPanes) {
      dom.rewardsPanes.forEach((p) => p.classList.toggle('hidden', p.dataset.rewPane !== state.rewardsTab));
    }

    const today = getTodayKey();

    // 1. DAILY LUCKY SPIN WHEEL
    drawSpinWheel(state.spinAngle);
    const spunToday = state.spinDateClaimed === today;
    if (dom.spinWheelBtn) {
      dom.spinWheelBtn.disabled = spunToday || state.isSpinning;
      const sp = dom.spinWheelBtn.querySelector('span');
      if (sp) sp.textContent = spunToday ? 'COME BACK TOMORROW' : 'SPIN FOR FREE';
    }
    if (dom.spinStatusSub) {
      dom.spinStatusSub.textContent = spunToday ? 'Daily spin claimed ✓ · Resets tomorrow' : '1 free spin every day · Win coins or boosters';
    }
    if (dom.spinBadgeTag) {
      dom.spinBadgeTag.textContent = spunToday ? 'CLAIMED' : 'FREE';
    }

    // 2. 7-DAY LOGIN STREAK CALENDAR
    if (dom.loginCalendarGrid) {
      const claimedToday = state.loginDateClaimed === today;
      const currentDayIdx = state.loginDay % 7; // 0..6 next day to claim if not claimedToday
      if (dom.loginStreakPill) {
        dom.loginStreakPill.textContent = `🔥 Day ${claimedToday ? Math.max(1, state.loginDay) : currentDayIdx + 1}`;
      }
      if (dom.loginStreakSub) {
        dom.loginStreakSub.textContent = claimedToday
          ? 'Today\'s check-in claimed ✓ · Come back tomorrow!'
          : `Tap Day ${currentDayIdx + 1} to claim today\'s reward`;
      }

      dom.loginCalendarGrid.innerHTML = '';
      LOGIN_CALENDAR.forEach((item, idx) => {
        const isClaimed = idx < (claimedToday ? ((state.loginDay - 1) % 7) + 1 : currentDayIdx);
        const isReady = !claimedToday && idx === currentDayIdx;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cal-day${item.day === 7 ? ' day-7' : ''}${isReady ? ' ready' : ''}${isClaimed ? ' claimed' : ''}`;
        btn.disabled = !isReady;
        btn.innerHTML = item.day === 7
          ? `
            <div>
              <div class="cal-day-num">DAY 7 · MEGA REWARD</div>
              <div class="cal-day-lbl">${item.label}</div>
            </div>
            <span class="cal-day-badge">${isClaimed ? 'Claimed ✓' : isReady ? 'CLAIM' : '🔒'}</span>
          `
          : `
            <span class="cal-day-num">DAY ${item.day}</span>
            <span class="cal-day-ico">${item.icon}</span>
            <span class="cal-day-lbl">${item.label}</span>
            <span class="cal-day-badge">${isClaimed ? '✓' : isReady ? 'CLAIM' : 'Locked'}</span>
          `;

        if (isReady) {
          btn.addEventListener('click', () => {
            if (item.type === 'coins') addCoins(item.amount);
            else if (item.type === 'shuffle') {
              state.shuffleInventory += item.amount;
              try { localStorage.setItem(STORAGE_SHUFFLE_INV, String(state.shuffleInventory)); } catch (_) {}
            } else if (item.type === 'bottle') {
              state.extraInventory += item.amount;
              try { localStorage.setItem(STORAGE_EXTRA_INV, String(state.extraInventory)); } catch (_) {}
            } else if (item.type === 'mega') {
              addCoins(item.amount);
              state.shuffleInventory += 1;
              try { localStorage.setItem(STORAGE_SHUFFLE_INV, String(state.shuffleInventory)); } catch (_) {}
            }
            state.loginDay = currentDayIdx + 1;
            state.loginDateClaimed = today;
            try {
              localStorage.setItem(STORAGE_LOGIN_DAY, String(state.loginDay));
              localStorage.setItem(STORAGE_LOGIN_DATE, today);
            } catch (_) {}
            SFX.playBottleComplete();
            showToast(`Day ${item.day} claimed: ${item.label}!`);
            renderRewardsList();
            updateRewardsNotifDot();
          });
        }
        dom.loginCalendarGrid.appendChild(btn);
      });
    }

    // 3. STAR CHEST MILESTONE (every 10 Stars)
    const totalStars = getTotalStars();
    const chestTarget = (state.starChestCount + 1) * 10;
    const chestReady = totalStars >= chestTarget;
    const chestPct = Math.min(100, Math.round((totalStars / chestTarget) * 100));
    if (dom.starChestTitle) dom.starChestTitle.textContent = `STAR CHEST · ${chestTarget} ★ MILESTONE`;
    if (dom.starChestDesc) dom.starChestDesc.textContent = `Unlock +15 🪙 & 1× Shuffle at ${chestTarget} Stars`;
    if (dom.starChestBar) dom.starChestBar.style.width = `${chestPct}%`;
    if (dom.starChestNums) dom.starChestNums.textContent = `${totalStars} / ${chestTarget} ★`;
    if (dom.claimStarChestBtn) {
      dom.claimStarChestBtn.disabled = !chestReady;
      dom.claimStarChestBtn.textContent = chestReady ? 'Open Chest' : 'Locked';
      dom.claimStarChestBtn.classList.toggle('owned', !chestReady);
    }

    // 4. DAILY QUESTS / MISSIONS
    if (dom.dailyQuestsList) {
      dom.dailyQuestsList.innerHTML = '';
      getDailyQuestDefs().forEach((q) => {
        const cur = Math.min(q.cur, q.goal);
        const isClaimed = state.questsData.claimed.includes(q.id);
        const canClaim = cur >= q.goal && !isClaimed;
        const pct = Math.min(100, Math.round((cur / q.goal) * 100));

        const row = document.createElement('div');
        row.className = `quest-row${canClaim ? ' claimable' : ''}${isClaimed ? ' done' : ''}`;
        row.innerHTML = `
          <div class="quest-left">
            <span class="quest-ico" aria-hidden="true">${q.icon}</span>
            <div class="quest-info">
              <span class="quest-title">${q.title}</span>
              <span class="quest-sub">${q.desc}</span>
              <div class="quest-bar-wrap">
                <div class="quest-bar"><div class="quest-bar-fill" style="width:${pct}%"></div></div>
                <span class="quest-count">${cur}/${q.goal}</span>
              </div>
            </div>
          </div>
          <button type="button" class="btn-buy${isClaimed ? ' owned' : ''}" ${canClaim ? '' : 'disabled'}>${isClaimed ? 'Done ✓' : canClaim ? 'Claim' : `${cur}/${q.goal}`}</button>
        `;
        if (canClaim) {
          row.querySelector('.btn-buy').addEventListener('click', () => {
            if (q.coins) addCoins(q.coins);
            if (q.shuffle) {
              state.shuffleInventory += q.shuffle;
              try { localStorage.setItem(STORAGE_SHUFFLE_INV, String(state.shuffleInventory)); } catch (_) {}
            }
            state.questsData.claimed.push(q.id);
            try { localStorage.setItem(STORAGE_QUESTS, JSON.stringify(state.questsData)); } catch (_) {}
            SFX.playBottleComplete();
            showToast(`Mission complete! ${q.desc}`);
            renderRewardsList();
            updateRewardsNotifDot();
          });
        }
        dom.dailyQuestsList.appendChild(row);
      });
    }

    // 5. UPGRADED VOUCHERMATIC BRAND VOUCHERS (6 TIERS)
    if (dom.rewardsList) {
      dom.rewardsList.innerHTML = '';
      Object.keys(REWARDS).forEach((lvlKey) => {
        const reqLvl = Number(lvlKey);
        const r = REWARDS[reqLvl];
        const unlocked = state.clearedMax >= reqLvl;
        const progPct = Math.min(100, Math.round((state.clearedMax / reqLvl) * 100));

        const card = document.createElement('div');
        card.className = `reward-card ${unlocked ? 'unlocked' : 'locked'}`;
        card.innerHTML = `
          <div class="reward-card-head">
            <span class="reward-card-tier">${r.tier}</span>
            <span class="reward-status-pill">${unlocked ? 'UNLOCKED ✓' : `LEVEL ${reqLvl}`}</span>
          </div>
          <div class="voucher-brand-tag">${r.brand || 'Vouchermatic Partner'}</div>
          <div class="reward-card-offer">${r.offer}</div>
          ${
            unlocked
              ? `<div class="voucher-code-row">
                   <code class="voucher-code">${r.code}</code>
                   <button type="button" class="copy-btn" data-copy-code="${r.code}">Copy</button>
                 </div>`
              : `<div class="voucher-prog-wrap">
                   <div class="quest-bar"><div class="quest-bar-fill" style="width:${progPct}%"></div></div>
                   <span class="quest-count">${Math.min(state.clearedMax, reqLvl)}/${reqLvl}</span>
                 </div>`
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

    // 6. CAREER ACHIEVEMENTS / BADGES
    if (dom.achievementsList) {
      dom.achievementsList.innerHTML = '';
      ACHIEVEMENTS.forEach((a) => {
        const cur = Math.min(getAchievementProgress(a), a.goal);
        const isClaimed = state.badgesClaimed.includes(a.id);
        const canClaim = cur >= a.goal && !isClaimed;
        const pct = Math.min(100, Math.round((cur / a.goal) * 100));

        const row = document.createElement('div');
        row.className = `quest-row${canClaim ? ' claimable' : ''}${isClaimed ? ' done' : ''}`;
        row.innerHTML = `
          <div class="quest-left">
            <span class="quest-ico" aria-hidden="true">${a.icon}</span>
            <div class="quest-info">
              <span class="quest-title">${a.name}</span>
              <span class="quest-sub">${a.desc} · +${a.reward} 🪙</span>
              <div class="quest-bar-wrap">
                <div class="quest-bar"><div class="quest-bar-fill" style="width:${pct}%"></div></div>
                <span class="quest-count">${cur}/${a.goal}</span>
              </div>
            </div>
          </div>
          <button type="button" class="btn-buy${isClaimed ? ' owned' : ''}" ${canClaim ? '' : 'disabled'}>${isClaimed ? 'Earned ✓' : canClaim ? `Claim +${a.reward}` : 'Locked'}</button>
        `;
        if (canClaim) {
          row.querySelector('.btn-buy').addEventListener('click', () => {
            addCoins(a.reward);
            state.badgesClaimed.push(a.id);
            try { localStorage.setItem(STORAGE_BADGES, JSON.stringify(state.badgesClaimed)); } catch (_) {}
            SFX.playBottleComplete();
            showToast(`Badge unlocked: ${a.name} (+${a.reward} 🪙)!`);
            renderRewardsList();
            updateRewardsNotifDot();
          });
        }
        dom.achievementsList.appendChild(row);
      });
    }
    updateRewardsNotifDot();
  }

  // =========================================================================
  // Theme, Audio & Toast
  // =========================================================================
  function updateProfileCardStats() {
    const stars = getTotalStars();
    if (dom.profBestLvl) dom.profBestLvl.textContent = String(state.bestLevel);
    if (dom.profTotalStars) dom.profTotalStars.textContent = String(stars);
    if (dom.profStreak) dom.profStreak.textContent = String(state.dailyStreak);
    if (dom.profRewards) {
      const unlockedCount = Object.keys(REWARDS).filter((lvl) => state.clearedMax >= Number(lvl)).length;
      dom.profRewards.textContent = `${unlockedCount}/${Object.keys(REWARDS).length}`;
    }

    // Dynamic Alchemist Rank & Next Unlock Goal
    let rank = 'APPRENTICE ALCHEMIST';
    if (stars >= 18) rank = 'GRAND ALCHEMIST';
    else if (stars >= 9) rank = 'MASTER BREWER';
    else if (stars >= 3) rank = 'ELIXIR MIXER';
    if (dom.profileRankText) dom.profileRankText.textContent = rank;

    let goalText = 'All Bottle Styles Unlocked!';
    let targetStars = 6;
    if (stars < 3) {
      goalText = 'Next unlock: Crystal Bottle';
      targetStars = 3;
    } else if (stars < 6) {
      goalText = 'Next unlock: Royal Bottle';
      targetStars = 6;
    } else {
      targetStars = Math.max(18, Math.ceil((stars + 1) / 6) * 6);
      goalText = 'Next rank milestone';
    }
    const pct = Math.min(100, Math.round((stars / targetStars) * 100));
    if (dom.profileNextGoal) dom.profileNextGoal.textContent = goalText;
    if (dom.profileGoalNums) dom.profileGoalNums.textContent = `${stars} / ${targetStars} ★`;
    if (dom.profileGoalBar) dom.profileGoalBar.style.width = `${pct}%`;

    // Hide inline edit box when opening profile
    if (dom.profileNameDisplay) dom.profileNameDisplay.classList.remove('hidden');
    if (dom.profileNameEdit) dom.profileNameEdit.classList.add('hidden');
  }

  function applyProfileUI() {
    const avatarSrc = state.avatarData || 'favicon.svg';
    const nameStr = state.playerName || 'Player';
    if (dom.homeAvatarImg) dom.homeAvatarImg.src = avatarSrc;
    if (dom.settingsAvatarImg) dom.settingsAvatarImg.src = avatarSrc;
    if (dom.settingsMiniAvatar) dom.settingsMiniAvatar.src = avatarSrc;
    if (dom.homePlayerName) dom.homePlayerName.textContent = nameStr;
    if (dom.settingsMiniName) dom.settingsMiniName.textContent = nameStr;
    if (dom.profileHeroName) dom.profileHeroName.textContent = nameStr;
    if (dom.resetAvatarBtn) dom.resetAvatarBtn.classList.toggle('hidden', !state.avatarData);
    if (dom.playerNameInput && document.activeElement !== dom.playerNameInput) {
      dom.playerNameInput.value = nameStr;
    }
  }

  function applyPreferencesUI() {
    if (dom.toggleSound) dom.toggleSound.checked = !SFX.muted;
    if (dom.volumeSlider) {
      const pct = Math.round(state.masterVolume * 100);
      dom.volumeSlider.value = String(pct);
      dom.volumeSlider.style.background = `linear-gradient(90deg, var(--accent) ${pct}%, rgba(255,255,255,0.14) ${pct}%)`;
    }
    if (dom.volumeValLabel) dom.volumeValLabel.textContent = `${Math.round(state.masterVolume * 100)}%`;
    if (dom.toggleMusic) dom.toggleMusic.checked = state.musicEnabled;
    if (dom.toggleTimer) dom.toggleTimer.checked = state.showTimer;
    if (dom.toggleColorblind) dom.toggleColorblind.checked = state.colorblindMode;
    if (dom.toggleHaptics) dom.toggleHaptics.checked = state.hapticsEnabled;
    if (dom.toggleEffects) dom.toggleEffects.checked = state.effectsEnabled;
    if (dom.firefliesLayer) dom.firefliesLayer.classList.toggle('off', !state.effectsEnabled);
    if (dom.pourSpeedBtns) {
      dom.pourSpeedBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.pourSpeed === state.pourSpeed);
      });
    }
    if (dom.timerVal && dom.timerVal.parentElement) {
      dom.timerVal.parentElement.classList.toggle('hidden', !state.showTimer);
      const bar = dom.timerVal.parentElement.parentElement;
      if (bar) bar.style.gridTemplateColumns = state.showTimer ? 'repeat(3, 1fr)' : 'repeat(2, 1fr)';
    }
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
    const available = THEME_ORDER.filter((id) => state.ownedThemes.includes(id));
    const idx = available.indexOf(state.themeId);
    const next = available[(idx + 1) % available.length];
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
    state.isDailyMode = false;
    state.level = lvl;
    if (lvl > state.bestLevel) {
      state.bestLevel = lvl;
      try { localStorage.setItem(STORAGE_BEST, String(state.bestLevel)); } catch (_) {}
    }
    try { localStorage.setItem(STORAGE_LEVEL, String(state.level)); } catch (_) {}

    state.initialBottles = Levels.generateLevel(lvl);
    _resetPlayState();
  }

  function loadDailyChallenge() {
    state.isDailyMode = true;
    state.initialBottles = Levels.generateDailyLevel(getTodayKey());
    _resetPlayState();
  }

  function _resetPlayState() {
    state.bottles = cloneBottles(state.initialBottles);
    state.history = [];
    state.moves = 0;
    state.elapsedSec = 0;
    state.isStuck = false;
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
    dom.levelTitle.textContent = state.isDailyMode ? 'DAILY PUZZLE' : `LEVEL ${state.level}`;
    dom.movesVal.textContent = String(state.moves);
    if (dom.timerVal) dom.timerVal.textContent = formatTime(state.elapsedSec);

    // Live 3-star move & time efficiency preview
    if (dom.liveStars) {
      const liveCount = Levels.getStarRating(state.level, state.moves, state.elapsedSec, state.isDailyMode);
      dom.liveStars.textContent = '★'.repeat(liveCount) + '☆'.repeat(3 - liveCount);
    }

    const totalColors = state.isDailyMode ? 5 : Levels.getColorCountForLevel(state.level);
    const completed = state.bottles.filter((b) => Levels.isBottleComplete(b)).length;
    dom.sortedVal.textContent = `${completed}/${totalColors}`;

    if (state.isDailyMode) {
      dom.rewardHint.textContent = `Daily Challenge (${getTodayKey()}) · +3★ Bonus`;
    } else if (state.level <= 1) {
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

    const totalExtraAvail = state.extraLeft + state.extraInventory;
    dom.addBottleBtn.disabled = totalExtraAvail <= 0 || Boolean(state.pour) || state.won;
    dom.extraBadge.textContent = String(totalExtraAvail);
    dom.extraBadge.classList.toggle('hidden', totalExtraAvail <= 0);
    dom.tapGuide.classList.toggle('fade-out', state.moves > 0 || state.selectedIdx !== -1 || state.isStuck);

    // Smart Stuck Detector UI (offers Magic Shuffle if owned!)
    const stuckNow = !state.won && !state.pour && !Levels.hasAnyValidMove(state.bottles);
    state.isStuck = stuckNow;
    if (dom.stuckBanner) dom.stuckBanner.classList.toggle('hidden', !stuckNow);
    if (dom.useShuffleBtn) {
      const canShuffle = stuckNow && state.shuffleInventory > 0;
      dom.useShuffleBtn.classList.toggle('hidden', !canShuffle);
      dom.useShuffleBtn.textContent = `Magic Shuffle (${state.shuffleInventory})`;
      if (dom.stuckSubText) dom.stuckSubText.classList.toggle('hidden', canShuffle);
    }
    dom.undoBtn.classList.toggle('suggest-glow', stuckNow && !dom.undoBtn.disabled);
    dom.addBottleBtn.classList.toggle('suggest-glow', stuckNow && !dom.addBottleBtn.disabled);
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

    const speedFactor = state.pourSpeed === 'fast' ? 0.58 : 1;
    state.selectedIdx = -1;
    state.pour = {
      from: fromIdx,
      to: toIdx,
      colorId,
      count,
      phase: 'move_in',
      t: 0,
      moveDur: 0.21 * speedFactor,
      pourDur: (0.28 + count * 0.11) * speedFactor,
      returnDur: 0.21 * speedFactor,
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
      emitBottleSparkles(slot.x, slot.y - slot.h * 0.35, activeColors()[p.colorId].main);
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
    const earnedStars = Levels.getStarRating(state.level, state.moves, state.elapsedSec, state.isDailyMode);

    if (state.isDailyMode) {
      const today = getTodayKey();
      if (state.dailyDateCompleted !== today) {
        state.dailyDateCompleted = today;
        state.dailyStreak += 1;
        state.bonusStars += 3;
        addCoins(100);
        try {
          localStorage.setItem(STORAGE_DAILY_DATE, today);
          localStorage.setItem(STORAGE_DAILY_STREAK, String(state.dailyStreak));
          localStorage.setItem(STORAGE_BONUS_STARS, String(state.bonusStars));
        } catch (_) {}
      }
    } else {
      addCoins(50 + earnedStars * 20);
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
    }

    // Track Daily Quests & Speed Alchemist Achievement
    ensureTodayQuests();
    state.questsData.wins += 1;
    if (earnedStars >= 3) state.questsData.threeStars += 1;
    try { localStorage.setItem(STORAGE_QUESTS, JSON.stringify(state.questsData)); } catch (_) {}
    if (state.elapsedSec <= 30 && !state.hasSpeedWin) {
      state.hasSpeedWin = true;
      try { localStorage.setItem(STORAGE_SPEED_WIN, 'true'); } catch (_) {}
    }
    updateRewardsNotifDot();

    SFX.playWin();
    emitWinConfetti();

    const reward = !state.isDailyMode ? (REWARDS[state.level] || null) : null;
    setTimeout(() => {
      dom.modalIcon.textContent = state.isDailyMode ? '🔥' : (reward ? '🏆' : '✨');
      dom.modalEyebrow.textContent = state.isDailyMode
        ? `DAILY STREAK: ${state.dailyStreak} DAY${state.dailyStreak > 1 ? 'S' : ''}`
        : (reward ? 'MILESTONE REWARD UNLOCKED' : `LEVEL ${state.level} COMPLETE`);
      dom.modalTitle.textContent = state.isDailyMode
        ? 'Daily Puzzle Cleared!'
        : (reward ? `Level ${state.level} Cleared!` : 'Perfectly Sorted!');
      dom.modalDesc.textContent = state.isDailyMode
        ? 'Awesome job! You earned +3 bonus stars toward bottle unlocks.'
        : (reward
          ? 'Scratch the gold foil below to reveal your Vouchermatic code!'
          : earnedStars === 3
            ? 'Flawless 3-star efficiency! Ready for the next challenge?'
            : 'Every bottle is crystal pure. Ready for the next challenge?');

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

      dom.modalLevel.textContent = state.isDailyMode ? 'DAILY' : String(state.level);
      dom.modalMoves.textContent = String(state.moves);
      if (dom.modalTime) dom.modalTime.textContent = formatTime(state.elapsedSec);

      const nextSpan = dom.nextLevelBtn.querySelector('span');
      if (nextSpan) nextSpan.textContent = state.isDailyMode ? `PLAY LEVEL ${state.level}` : 'NEXT LEVEL';

      if (!dom.winModal.open) dom.winModal.showModal();
      if (reward) {
        requestAnimationFrame(() => initScratchCard());
      }
    }, 520);
  }

  // Interactive Scratch-to-Reveal Foil on Voucher Code
  function initScratchCard() {
    const cvs = dom.scratchCanvas;
    if (!cvs) return;
    state.scratchRevealed = false;
    cvs.classList.remove('revealed');
    if (dom.revealNowBtn) dom.revealNowBtn.classList.remove('hidden');

    const rect = cvs.getBoundingClientRect();
    const w = Math.max(180, Math.floor(rect.width));
    const h = Math.max(40, Math.floor(rect.height));
    cvs.width = w;
    cvs.height = h;
    const sctx = cvs.getContext('2d');

    // Metallic champagne-gold foil layer
    const grad = sctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#d97706');
    grad.addColorStop(0.35, '#fde047');
    grad.addColorStop(0.65, '#f59e0b');
    grad.addColorStop(1, '#fef08a');
    sctx.globalCompositeOperation = 'source-over';
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, w, h);

    // Subtle shimmer stripes
    sctx.strokeStyle = 'rgba(255,255,255,0.28)';
    sctx.lineWidth = 4;
    for (let x = -h; x < w + h; x += 18) {
      sctx.beginPath();
      sctx.moveTo(x, h);
      sctx.lineTo(x + h, 0);
      sctx.stroke();
    }

    sctx.fillStyle = '#070d21';
    sctx.font = '900 12px Outfit, sans-serif';
    sctx.textAlign = 'center';
    sctx.textBaseline = 'middle';
    sctx.fillText('✦ SCRATCH TO REVEAL CODE ✦', w / 2, h / 2);
  }

  function revealScratchCard() {
    if (state.scratchRevealed || !dom.scratchCanvas) return;
    state.scratchRevealed = true;
    dom.scratchCanvas.classList.add('revealed');
    if (dom.revealNowBtn) dom.revealNowBtn.classList.add('hidden');
    SFX.playBottleComplete();
  }

  function bindScratchEvents() {
    const cvs = dom.scratchCanvas;
    if (!cvs) return;
    let scratching = false;
    let strokes = 0;

    const scratchAt = (e) => {
      if (state.scratchRevealed) return;
      const rect = cvs.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * cvs.width;
      const y = ((e.clientY - rect.top) / rect.height) * cvs.height;
      const sctx = cvs.getContext('2d');
      sctx.globalCompositeOperation = 'destination-out';
      sctx.beginPath();
      sctx.arc(x, y, 16, 0, Math.PI * 2);
      sctx.fill();

      strokes++;
      if (strokes % 4 === 0) SFX.playScratch();
      if (strokes >= 14) {
        // Sample alpha coverage
        try {
          const data = sctx.getImageData(0, 0, cvs.width, cvs.height).data;
          let cleared = 0;
          const total = data.length / 16; // sample every 4th pixel
          for (let i = 3; i < data.length; i += 16) {
            if (data[i] < 128) cleared++;
          }
          if (cleared / total >= 0.36) revealScratchCard();
        } catch (_) {
          if (strokes >= 28) revealScratchCard();
        }
      }
    };

    cvs.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      scratching = true;
      strokes = 0;
      cvs.setPointerCapture && cvs.setPointerCapture(e.pointerId);
      scratchAt(e);
    });
    cvs.addEventListener('pointermove', (e) => {
      if (!scratching) return;
      e.preventDefault();
      scratchAt(e);
    });
    const endScratch = () => { scratching = false; };
    cvs.addEventListener('pointerup', endScratch);
    cvs.addEventListener('pointercancel', endScratch);

    if (dom.revealNowBtn) {
      dom.revealNowBtn.addEventListener('click', revealScratchCard);
    }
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
    const totalExtraAvail = state.extraLeft + state.extraInventory;
    if (totalExtraAvail <= 0 || state.pour || state.won) return;
    state.history.push(cloneBottles(state.bottles));
    state.bottles.push([]);
    if (state.extraLeft > 0) {
      state.extraLeft -= 1;
    } else {
      state.extraInventory = Math.max(0, state.extraInventory - 1);
      try { localStorage.setItem(STORAGE_EXTRA_INV, String(state.extraInventory)); } catch (_) {}
    }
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
    const runRestart = () => {
      state.bottles = cloneBottles(state.initialBottles);
      state.history = [];
      state.moves = 0;
      state.elapsedSec = 0;
      state.isStuck = false;
      state.extraLeft = 1;
      state.selectedIdx = -1;
      state.hintPair = null;
      state.won = false;
      syncAnimArray();
      computeLayout();
      SFX.playDeselect();
      showToast(state.isDailyMode ? 'Daily Puzzle restarted' : `Level ${state.level} restarted`);
      updateHUD();
    };

    if (state.moves > 0 && !state.won) {
      SFX.playInvalid();
      openConfirm({
        icon: '↻',
        eyebrow: 'RESTART PUZZLE',
        title: 'Restart This Level?',
        desc: 'All moves on this puzzle will be reset to the beginning.',
        cancelText: 'Keep Playing',
        okText: 'Restart',
        onConfirm: runRestart
      });
    } else {
      runRestart();
    }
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
    const palette = activeColors().map((c) => c.main);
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

    // Live level timer + live star par update while actively playing
    if (!state.won && !dom.winModal.open && !(dom.confirmModal && dom.confirmModal.open) && state.activeScreen === 'game') {
      const prevSec = Math.floor(state.elapsedSec);
      state.elapsedSec += dt;
      if (Math.floor(state.elapsedSec) !== prevSec) {
        if (dom.timerVal) dom.timerVal.textContent = formatTime(state.elapsedSec);
        if (dom.liveStars) {
          const liveCount = Levels.getStarRating(state.level, state.moves, state.elapsedSec, state.isDailyMode);
          dom.liveStars.textContent = '★'.repeat(liveCount) + '☆'.repeat(3 - liveCount);
        }
      }
    }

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
          emitSplash(dstSlot.x, surfY, activeColors()[p.colorId].light);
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

    ctx.beginPath();
    if (state.bottleShape === 'tube') {
      // Modern Lab Test Tube: sleek straight glass cylinder with rounded bottom
      const tw = w * 0.34;
      ctx.moveTo(-tw, -hh + rimH);
      ctx.lineTo(-tw, hh - tw);
      ctx.arc(0, hh - tw, tw, Math.PI, 0, true);
      ctx.lineTo(tw, -hh + rimH);
    } else if (state.bottleShape === 'flask') {
      // Crystal Lab Flask: sleek conical silhouette
      const bottomR = w * 0.2;
      ctx.moveTo(-neckHW, -hh + rimH);
      ctx.lineTo(-neckHW, -hh + h * 0.28);
      ctx.lineTo(-hw, hh - bottomR);
      ctx.quadraticCurveTo(-hw, hh, -hw + bottomR, hh);
      ctx.lineTo(hw - bottomR, hh);
      ctx.quadraticCurveTo(hw, hh, hw, hh - bottomR);
      ctx.lineTo(neckHW, -hh + h * 0.28);
      ctx.lineTo(neckHW, -hh + rimH);
    } else if (state.bottleShape === 'royal') {
      // Royal Potion Vessel: sculpted hourglass-rounded decanter
      const shoulderY = -hh + h * 0.34;
      const bottomR = w * 0.36;
      ctx.moveTo(-neckHW * 0.95, -hh + rimH);
      ctx.lineTo(-neckHW * 0.95, neckBottomY);
      ctx.bezierCurveTo(-hw * 1.15, shoulderY - 4, -hw * 1.12, hh - bottomR, -hw + bottomR, hh);
      ctx.lineTo(hw - bottomR, hh);
      ctx.bezierCurveTo(hw * 1.12, hh - bottomR, hw * 1.15, shoulderY - 4, neckHW * 0.95, neckBottomY);
      ctx.lineTo(neckHW * 0.95, -hh + rimH);
    } else if (state.bottleShape === 'heart') {
      // Heart-Curved Potion Bottle
      ctx.moveTo(-neckHW, -hh + rimH);
      ctx.lineTo(-neckHW, -hh + h * 0.22);
      ctx.bezierCurveTo(-hw * 1.18, -hh + h * 0.24, -hw * 1.1, hh - h * 0.24, 0, hh);
      ctx.bezierCurveTo(hw * 1.1, hh - h * 0.24, hw * 1.18, -hh + h * 0.24, neckHW, -hh + h * 0.22);
      ctx.lineTo(neckHW, -hh + rimH);
    } else if (state.bottleShape === 'diamond') {
      // Luxury Faceted Diamond Jar
      const midY = -hh + h * 0.54;
      const baseHW = hw * 0.62;
      ctx.moveTo(-neckHW, -hh + rimH);
      ctx.lineTo(-neckHW, -hh + h * 0.22);
      ctx.lineTo(-hw, midY);
      ctx.lineTo(-baseHW, hh);
      ctx.lineTo(baseHW, hh);
      ctx.lineTo(hw, midY);
      ctx.lineTo(neckHW, -hh + h * 0.22);
      ctx.lineTo(neckHW, -hh + rimH);
    } else if (state.bottleShape === 'star') {
      // Geometric Prism / Star Decanter
      ctx.moveTo(-neckHW, -hh + rimH);
      ctx.lineTo(-neckHW, -hh + h * 0.22);
      ctx.lineTo(-hw, -hh + h * 0.40);
      ctx.lineTo(-hw * 0.78, -hh + h * 0.66);
      ctx.lineTo(-hw * 0.94, hh);
      ctx.lineTo(hw * 0.94, hh);
      ctx.lineTo(hw * 0.78, -hh + h * 0.66);
      ctx.lineTo(hw, -hh + h * 0.40);
      ctx.lineTo(neckHW, -hh + h * 0.22);
      ctx.lineTo(neckHW, -hh + rimH);
    } else if (state.bottleShape === 'amphora') {
      // Ancient Royal Amphora Vase
      ctx.moveTo(-neckHW, -hh + rimH);
      ctx.lineTo(-neckHW, -hh + h * 0.24);
      ctx.bezierCurveTo(-hw * 1.1, -hh + h * 0.34, -hw * 0.95, -hh + h * 0.64, -hw * 0.64, hh);
      ctx.lineTo(hw * 0.64, hh);
      ctx.bezierCurveTo(hw * 0.95, -hh + h * 0.64, hw * 1.1, -hh + h * 0.34, neckHW, -hh + h * 0.24);
      ctx.lineTo(neckHW, -hh + rimH);
    } else {
      // Classic Milk/Potion Bottle
      const shoulderBottomY = -hh + h * 0.30;
      const bottomR = w * 0.24;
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
    }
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

    // Realistic grounded glass drop shadow beneath stationary bottle
    if (!angle) {
      const shadowScale = Math.max(0.65, 1 - anim.lift * 0.25);
      ctx.save();
      ctx.fillStyle = 'rgba(2, 6, 18, 0.42)';
      ctx.beginPath();
      ctx.ellipse(0, h / 2 + 10 + anim.lift * 16, (w * 0.42) * shadowScale, 5.5 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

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
      const paletteColors = activeColors();
      for (let i = 0; i < layers.length; i++) {
        const col = paletteColors[layers[i]];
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

        // Colorblind / Accessibility crisp center symbol per color
        if (state.colorblindMode && layerH > 12) {
          ctx.save();
          ctx.font = `800 ${Math.max(10, Math.round(w * 0.22))}px Outfit, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = 'rgba(7, 13, 33, 0.78)';
          ctx.fillText(col.symbol, 0, yBottom - layerH * 0.48);
          ctx.restore();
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

    // Subtle inner glass reflection clipped strictly inside the bottle silhouette
    ctx.save();
    traceBottlePath(w, h);
    ctx.clip();
    const sheenGrad = ctx.createLinearGradient(-w * 0.5, 0, -w * 0.12, 0);
    sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
    sheenGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.05)');
    sheenGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(-w * 0.55, -h * 0.45, w * 0.45, h * 0.92);
    ctx.restore();

    // Custom Equipped Cap / Cork Seal when bottle is 100% completed!
    if (isComplete) {
      const capCfg = CAP_STYLES.find((c) => c.id === state.capStyle) || CAP_STYLES[0];
      const corkW = w * 0.36;
      const corkH = h * 0.09;
      const corkY = -h / 2 - corkH * 0.58 - anim.corkPop * 10;
      const corkGrad = ctx.createLinearGradient(-corkW / 2, corkY, corkW / 2, corkY + corkH);
      corkGrad.addColorStop(0, capCfg.color1);
      corkGrad.addColorStop(1, capCfg.color2);
      ctx.fillStyle = corkGrad;

      if (capCfg.id === 'orb') {
        ctx.beginPath();
        ctx.arc(0, corkY + corkH * 0.35, corkW * 0.44, 0, Math.PI * 2);
        ctx.fill();
      } else if (capCfg.id === 'crystal' || capCfg.id === 'ruby') {
        ctx.beginPath();
        ctx.moveTo(0, corkY - corkH * 0.45);
        ctx.lineTo(corkW * 0.55, corkY + corkH * 0.3);
        ctx.lineTo(0, corkY + corkH);
        ctx.lineTo(-corkW * 0.55, corkY + corkH * 0.3);
        ctx.closePath();
        ctx.fill();
      } else if (capCfg.id === 'crown') {
        ctx.beginPath();
        ctx.moveTo(-corkW * 0.55, corkY + corkH);
        ctx.lineTo(-corkW * 0.62, corkY - corkH * 0.1);
        ctx.lineTo(-corkW * 0.22, corkY + corkH * 0.35);
        ctx.lineTo(0, corkY - corkH * 0.3);
        ctx.lineTo(corkW * 0.22, corkY + corkH * 0.35);
        ctx.lineTo(corkW * 0.62, corkY - corkH * 0.1);
        ctx.lineTo(corkW * 0.55, corkY + corkH);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.roundRect(-corkW / 2, corkY, corkW, corkH, 4);
        ctx.fill();
      }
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
        const col = activeColors()[p.colorId];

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

    // Zero-text first-move visual onboarding pulse on Level 1 (before first move)
    if (!state.isDailyMode && state.level === 1 && state.moves === 0 && !p && state.slots.length >= 4) {
      const cueIdx = state.selectedIdx === -1 ? 0 : 3;
      const cueSlot = state.slots[cueIdx];
      if (cueSlot) {
        const pulse = 0.5 + 0.5 * Math.sin(state.time * 6);
        ctx.save();
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cueSlot.x, cueSlot.y + cueSlot.h * 0.1, 14 + pulse * 8, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.font = '800 10px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(state.selectedIdx === -1 ? 'TAP' : 'POUR HERE', cueSlot.x, cueSlot.y - cueSlot.h * 0.62);
        ctx.restore();
      }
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

    // Native Phone / Browser Back Button Handler with 2-Step Confirmations
    window.addEventListener('popstate', (e) => {
      if (dom.confirmModal && dom.confirmModal.open) {
        closeConfirm(false);
        return;
      }
      if (dom.winModal.open) {
        dom.winModal.close();
        try { window.history.pushState({ screen: state.activeScreen }, ''); } catch (_) {}
        return;
      }
      if (dom.howToModal.open) {
        dom.howToModal.close();
        try { window.history.pushState({ screen: state.activeScreen }, ''); } catch (_) {}
        return;
      }

      const targetScreen = (e.state && e.state.screen) || 'root';

      // Guard 1: Pressing phone Back during active Gameplay with moves made
      if (state.activeScreen === 'game' && state.moves > 0 && !state.won) {
        try { window.history.pushState({ screen: 'game' }, ''); } catch (_) {}
        SFX.playInvalid();
        openConfirm({
          icon: '🧪',
          eyebrow: 'PAUSE GAME',
          title: 'Leave Current Level?',
          desc: 'Your current puzzle moves will be lost if you exit.',
          cancelText: 'Stay & Play',
          okText: 'Leave Level',
          onConfirm: () => {
            SFX.playDeselect();
            navigateTo('home', false);
          }
        });
        return;
      }

      // Guard 2: Pressing phone Back on Home Screen (2-step Exit App confirmation)
      if (targetScreen === 'root') {
        try { window.history.pushState({ screen: 'home' }, ''); } catch (_) {}
        SFX.playDeselect();
        openConfirm({
          icon: '🌙',
          eyebrow: 'EXIT APP',
          title: 'Exit Color Pour?',
          desc: 'Your progress, stars and coins are saved automatically.',
          cancelText: 'Stay',
          okText: 'Exit App',
          onConfirm: () => {
            window.history.go(-2);
          }
        });
        return;
      }

      navigateTo(targetScreen, false);
    });

    // Home Screen Navigation
    dom.homePlayBtn.addEventListener('click', () => {
      SFX.playSelect();
      if (state.isDailyMode) loadLevel(state.level);
      navigateTo('game', true);
    });
    if (dom.dailyBtn) {
      dom.dailyBtn.addEventListener('click', () => {
        SFX.playSelect();
        loadDailyChallenge();
        navigateTo('game', true);
      });
    }
    dom.openLevelsBtn.addEventListener('click', () => {
      SFX.playSelect();
      navigateTo('levels', true);
    });
    if (dom.claimDailyGiftBtn) {
      dom.claimDailyGiftBtn.addEventListener('click', () => {
        const today = getTodayKey();
        if (state.giftDateClaimed === today) return;
        state.giftDateClaimed = today;
        try { localStorage.setItem(STORAGE_GIFT_DATE, today); } catch (_) {}
        addCoins(10);
        SFX.playWin();
        showToast('Claimed +10 🪙 Daily Gift!');
        renderShop();
      });
    }
    if (dom.useShuffleBtn) {
      dom.useShuffleBtn.addEventListener('click', () => {
        if (state.shuffleInventory <= 0 || state.pour || state.won) return;
        // Collect and reshuffle all non-completed, non-empty liquid units
        const indices = [];
        const pool = [];
        state.bottles.forEach((b, i) => {
          if (b.length > 0 && !Levels.isBottleComplete(b)) {
            indices.push({ idx: i, len: b.length });
            b.forEach((c) => pool.push(c));
          }
        });
        if (pool.length === 0) return;
        state.history.push(cloneBottles(state.bottles));
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = pool[i];
          pool[i] = pool[j];
          pool[j] = tmp;
        }
        let cursor = 0;
        indices.forEach(({ idx, len }) => {
          state.bottles[idx] = pool.slice(cursor, cursor + len);
          cursor += len;
        });
        state.shuffleInventory -= 1;
        try { localStorage.setItem(STORAGE_SHUFFLE_INV, String(state.shuffleInventory)); } catch (_) {}
        state.selectedIdx = -1;
        SFX.playBottleComplete();
        showToast('Magic Shuffle used!');
        updateHUD();
      });
    }
    if (dom.shopCatTabs) {
      dom.shopCatTabs.forEach((btn) => {
        btn.addEventListener('click', () => {
          state.shopCategory = btn.dataset.shopCat || 'all';
          SFX.playSelect();
          applyShopCategoryFilter();
        });
      });
    }
    if (dom.openShopBtn) {
      dom.openShopBtn.addEventListener('click', () => {
        SFX.playSelect();
        navigateTo('shop', true);
      });
    }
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
        navigateTo('profile', true);
      });
    }
    if (dom.openHowToBtn) {
      dom.openHowToBtn.addEventListener('click', () => {
        SFX.playSelect();
        if (!dom.howToModal.open) dom.howToModal.showModal();
      });
    }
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
    if (dom.editNameTrigger) {
      dom.editNameTrigger.addEventListener('click', () => {
        if (dom.profileNameDisplay) dom.profileNameDisplay.classList.add('hidden');
        if (dom.profileNameEdit) dom.profileNameEdit.classList.remove('hidden');
        if (dom.playerNameInput) {
          dom.playerNameInput.value = state.playerName || 'Player';
          dom.playerNameInput.focus();
          dom.playerNameInput.select();
        }
      });
    }
    if (dom.saveNameBtn) {
      const saveName = () => {
        const clean = (dom.playerNameInput.value || '').trim().slice(0, 20) || 'Player';
        state.playerName = clean;
        try { localStorage.setItem(STORAGE_NAME, clean); } catch (_) {}
        if (dom.profileNameEdit) dom.profileNameEdit.classList.add('hidden');
        if (dom.profileNameDisplay) dom.profileNameDisplay.classList.remove('hidden');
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
    if (dom.settingsToProfileBtn) {
      dom.settingsToProfileBtn.addEventListener('click', () => {
        SFX.playSelect();
        navigateTo('profile', true);
      });
    }
    if (dom.volumeSlider) {
      dom.volumeSlider.addEventListener('input', () => {
        const pct = Number(dom.volumeSlider.value);
        state.masterVolume = pct / 100;
        SFX.setVolume(state.masterVolume);
        if (dom.volumeValLabel) dom.volumeValLabel.textContent = `${pct}%`;
        dom.volumeSlider.style.background = `linear-gradient(90deg, var(--accent) ${pct}%, rgba(255,255,255,0.14) ${pct}%)`;
        try { localStorage.setItem(STORAGE_VOLUME, String(state.masterVolume)); } catch (_) {}
      });
    }
    if (dom.pourSpeedBtns) {
      dom.pourSpeedBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          state.pourSpeed = btn.dataset.pourSpeed;
          try { localStorage.setItem(STORAGE_SPEED, state.pourSpeed); } catch (_) {}
          applyPreferencesUI();
          SFX.playSelect();
          showToast(`Pour Speed: ${state.pourSpeed === 'fast' ? 'Fast' : 'Normal'}`);
        });
      });
    }
    if (dom.toggleTimer) {
      dom.toggleTimer.addEventListener('change', () => {
        state.showTimer = dom.toggleTimer.checked;
        try { localStorage.setItem(STORAGE_SHOW_TIMER, String(state.showTimer)); } catch (_) {}
        applyPreferencesUI();
        SFX.playSelect();
      });
    }
    if (dom.shareGameBtn) {
      dom.shareGameBtn.addEventListener('click', () => {
        const shareUrl = 'https://aminur167.github.io/color-pour/';
        if (navigator.share) {
          navigator.share({
            title: 'Color Pour — HTML5 Liquid Sort Puzzle',
            text: 'Play Color Pour — a smooth HTML5 Water Sort Puzzle!',
            url: shareUrl
          }).catch(() => {});
        } else {
          copyText(shareUrl, () => showToast('Game link copied to share!'));
        }
      });
    }
    if (dom.settingsGuideBtn) {
      dom.settingsGuideBtn.addEventListener('click', () => {
        SFX.playSelect();
        if (!dom.howToModal.open) dom.howToModal.showModal();
      });
    }
    if (dom.toggleMusic) {
      dom.toggleMusic.addEventListener('change', () => {
        state.musicEnabled = dom.toggleMusic.checked;
        SFX.setMusicEnabled(state.musicEnabled);
        try { localStorage.setItem(STORAGE_MUSIC, String(state.musicEnabled)); } catch (_) {}
        showToast(state.musicEnabled ? 'Ambient Night Music On' : 'Ambient Night Music Off');
      });
    }
    if (dom.toggleColorblind) {
      dom.toggleColorblind.addEventListener('change', () => {
        state.colorblindMode = dom.toggleColorblind.checked;
        try { localStorage.setItem(STORAGE_COLORBLIND, String(state.colorblindMode)); } catch (_) {}
        SFX.playSelect();
        showToast(state.colorblindMode ? 'Colorblind Symbols Enabled' : 'Colorblind Symbols Off');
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
        SFX.playInvalid();
        openConfirm({
          icon: '🗑️',
          eyebrow: 'RESET DATA',
          title: 'Reset All Progress?',
          desc: 'Levels, stars, coins and unlocked items will be reset to defaults.',
          cancelText: 'Cancel',
          okText: 'Reset All',
          onConfirm: () => {
            state.level = 1;
            state.bestLevel = 1;
            state.clearedMax = 0;
            state.starsMap = {};
            state.coins = 100;
            state.bonusStars = 0;
            state.dailyStreak = 0;
            state.dailyDateCompleted = '';
            state.ownedShapes = ['classic', 'tube'];
            state.ownedThemes = ['midnight', 'aurora', 'sunset'];
            state.ownedPalettes = ['vibrant'];
            state.bottleShape = 'classic';
            state.paletteId = 'vibrant';
            state.extraInventory = 0;
            state.shuffleInventory = 1;
            state.spinDateClaimed = '';
            state.loginDay = 0;
            state.loginDateClaimed = '';
            state.starChestCount = 0;
            state.questsData = { date: getTodayKey(), wins: 0, threeStars: 0, claimed: [] };
            state.badgesClaimed = [];
            state.hasSpeedWin = false;
            try {
              [
                STORAGE_LEVEL, STORAGE_BEST, STORAGE_CLEARED, STORAGE_STARS,
                STORAGE_COINS, STORAGE_OWNED_SHAPES, STORAGE_OWNED_THEMES,
                STORAGE_OWNED_PALETTES, STORAGE_PALETTE, STORAGE_EXTRA_INV,
                STORAGE_SHUFFLE_INV, STORAGE_DAILY_DATE, STORAGE_DAILY_STREAK,
                STORAGE_BONUS_STARS, STORAGE_GIFT_DATE, STORAGE_SPIN_DATE,
                STORAGE_LOGIN_DAY, STORAGE_LOGIN_DATE, STORAGE_CHEST_CLAIMED,
                STORAGE_QUESTS, STORAGE_BADGES, STORAGE_SPEED_WIN
              ].forEach((k) => localStorage.removeItem(k));
            } catch (_) {}
            loadLevel(1);
            updateHomeSummary();
            SFX.playDeselect();
            showToast('All progress reset to Level 1');
          }
        });
      });
    }

    if (dom.confirmCancelBtn) {
      dom.confirmCancelBtn.addEventListener('click', () => {
        SFX.playSelect();
        closeConfirm(false);
      });
    }
    if (dom.confirmOkBtn) {
      dom.confirmOkBtn.addEventListener('click', () => closeConfirm(true));
    }
    if (dom.confirmModal) {
      dom.confirmModal.addEventListener('cancel', (e) => {
        e.preventDefault();
        closeConfirm(false);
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
      if (state.isDailyMode) {
        loadLevel(state.level);
      } else {
        loadLevel(state.level + 1);
      }
    });
    if (dom.replayLevelBtn) {
      dom.replayLevelBtn.addEventListener('click', () => {
        if (dom.winModal.open) dom.winModal.close();
        SFX.playSelect();
        if (state.isDailyMode) {
          loadDailyChallenge();
        } else {
          loadLevel(state.level);
        }
      });
    }
    dom.modalHomeBtn.addEventListener('click', () => {
      if (dom.winModal.open) dom.winModal.close();
      SFX.playDeselect();
      if (!state.isDailyMode) loadLevel(state.level + 1);
      try { window.history.replaceState({ screen: 'home' }, ''); } catch (_) {}
      navigateTo('home', false);
    });

    bindScratchEvents();

    // Rewards Hub controls (Tabs, Lucky Spin Wheel, Star Chest)
    if (dom.rewardsCatTabs) {
      dom.rewardsCatTabs.forEach((btn) => {
        btn.addEventListener('click', () => {
          state.rewardsTab = btn.dataset.rewTab || 'daily';
          SFX.playSelect();
          renderRewardsList();
        });
      });
    }
    if (dom.spinWheelBtn) {
      dom.spinWheelBtn.addEventListener('click', triggerSpinWheel);
    }
    if (dom.claimStarChestBtn) {
      dom.claimStarChestBtn.addEventListener('click', () => {
        const target = (state.starChestCount + 1) * 10;
        if (getTotalStars() < target) return;
        state.starChestCount += 1;
        addCoins(15);
        state.shuffleInventory += 1;
        try {
          localStorage.setItem(STORAGE_CHEST_CLAIMED, String(state.starChestCount));
          localStorage.setItem(STORAGE_SHUFFLE_INV, String(state.shuffleInventory));
        } catch (_) {}
        SFX.playWin();
        showToast('Star Chest opened: +15 🪙 & 1× Shuffle!');
        renderRewardsList();
        updateRewardsNotifDot();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
