/* ==========================================================================
   Color Pour — Themes, Vibrant Liquid Palette & Milestone Vouchers
   ========================================================================== */

window.ColorPour = window.ColorPour || {};

window.ColorPour.THEMES = {
  midnight: {
    id: 'midnight',
    label: 'MIDNIGHT FOREST',
    glassStroke: 'rgba(190, 212, 255, 0.58)',
    glassFill: 'rgba(25, 48, 102, 0.36)',
    glassHighlight: 'rgba(255, 255, 255, 0.24)',
    selectGlow: 'rgba(250, 204, 21, 0.72)',
    hintGlow: 'rgba(56, 189, 248, 0.85)',
    completeGlow: 'rgba(52, 211, 153, 0.75)'
  },
  aurora: {
    id: 'aurora',
    label: 'AURORA DUSK',
    glassStroke: 'rgba(167, 243, 208, 0.58)',
    glassFill: 'rgba(18, 46, 68, 0.38)',
    glassHighlight: 'rgba(255, 255, 255, 0.24)',
    selectGlow: 'rgba(52, 211, 153, 0.78)',
    hintGlow: 'rgba(192, 132, 252, 0.85)',
    completeGlow: 'rgba(250, 204, 21, 0.75)'
  },
  sunset: {
    id: 'sunset',
    label: 'GOLDEN OASIS',
    glassStroke: 'rgba(254, 215, 170, 0.58)',
    glassFill: 'rgba(60, 24, 56, 0.38)',
    glassHighlight: 'rgba(255, 255, 255, 0.24)',
    selectGlow: 'rgba(251, 146, 60, 0.8)',
    hintGlow: 'rgba(244, 114, 182, 0.85)',
    completeGlow: 'rgba(250, 204, 21, 0.8)'
  }
};

// 10 high-contrast, luminous liquid colors for progressive difficulty (up to 10+ colors)
window.ColorPour.COLORS = [
  { id: 0, name: 'Yellow',  main: '#facc15', light: '#fef08a', dark: '#ca8a04' },
  { id: 1, name: 'Pink',    main: '#ff2e93', light: '#ff85c0', dark: '#be185d' },
  { id: 2, name: 'Purple',  main: '#9b26d9', light: '#d8b4fe', dark: '#6b21a8' },
  { id: 3, name: 'Green',   main: '#34d369', light: '#86efac', dark: '#15803d' },
  { id: 4, name: 'Cyan',    main: '#14d4f4', light: '#a5f3fc', dark: '#0e7490' },
  { id: 5, name: 'Orange',  main: '#fb923c', light: '#fed7aa', dark: '#c2410c' },
  { id: 6, name: 'Blue',    main: '#3b82f6', light: '#93c5fd', dark: '#1d4ed8' },
  { id: 7, name: 'Crimson', main: '#ef4444', light: '#fca5a5', dark: '#b91c1c' },
  { id: 8, name: 'Lime',    main: '#a3e635', light: '#d9f99d', dark: '#4d7c0f' },
  { id: 9, name: 'Teal',    main: '#14b8a6', light: '#99f6e4', dark: '#0f766e' }
];

// Milestone Vouchermatic reward vouchers
window.ColorPour.REWARDS = {
  1: { tier: 'LEVEL 1 MILESTONE', offer: '10% OFF', code: 'POUR10', nextHint: 'Clear Level 3 to unlock 25% OFF' },
  3: { tier: 'LEVEL 3 MILESTONE', offer: '25% OFF', code: 'POUR25', nextHint: 'Clear Level 5 to unlock 50% OFF VIP' },
  5: { tier: 'GRAND VIP REWARD',  offer: '50% OFF VIP', code: 'POUR50', nextHint: 'All VIP vouchers unlocked — keep playing!' }
};
