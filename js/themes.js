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
  },
  sakura: {
    id: 'sakura',
    label: 'SAKURA NIGHT',
    glassStroke: 'rgba(251, 207, 232, 0.62)',
    glassFill: 'rgba(54, 22, 58, 0.38)',
    glassHighlight: 'rgba(255, 255, 255, 0.26)',
    selectGlow: 'rgba(244, 114, 182, 0.82)',
    hintGlow: 'rgba(192, 132, 252, 0.85)',
    completeGlow: 'rgba(253, 224, 71, 0.8)'
  },
  ocean: {
    id: 'ocean',
    label: 'DEEP OCEAN',
    glassStroke: 'rgba(125, 211, 252, 0.62)',
    glassFill: 'rgba(8, 42, 68, 0.42)',
    glassHighlight: 'rgba(255, 255, 255, 0.26)',
    selectGlow: 'rgba(56, 189, 248, 0.85)',
    hintGlow: 'rgba(45, 212, 191, 0.85)',
    completeGlow: 'rgba(167, 243, 208, 0.82)'
  },
  forest: {
    id: 'forest',
    label: 'EMERALD WOODS',
    glassStroke: 'rgba(167, 243, 208, 0.62)',
    glassFill: 'rgba(6, 44, 34, 0.42)',
    glassHighlight: 'rgba(255, 255, 255, 0.25)',
    selectGlow: 'rgba(52, 211, 153, 0.85)',
    hintGlow: 'rgba(250, 204, 21, 0.82)',
    completeGlow: 'rgba(110, 231, 183, 0.85)'
  },
  eclipse: {
    id: 'eclipse',
    label: 'CRIMSON ECLIPSE',
    glassStroke: 'rgba(253, 164, 175, 0.62)',
    glassFill: 'rgba(56, 12, 26, 0.44)',
    glassHighlight: 'rgba(255, 255, 255, 0.25)',
    selectGlow: 'rgba(244, 63, 94, 0.85)',
    hintGlow: 'rgba(251, 191, 36, 0.85)',
    completeGlow: 'rgba(253, 224, 71, 0.85)'
  }
};

// 3 Switchable Liquid Color Palettes (10 colors each + Colorblind symbols)
window.ColorPour.PALETTES = {
  vibrant: {
    id: 'vibrant',
    name: 'Vibrant Classic',
    price: 0,
    swatches: ['#facc15', '#ff2e93', '#9b26d9', '#34d369', '#14d4f4'],
    colors: [
      { id: 0, name: 'Yellow',  main: '#facc15', light: '#fef08a', dark: '#ca8a04', symbol: '★' },
      { id: 1, name: 'Pink',    main: '#ff2e93', light: '#ff85c0', dark: '#be185d', symbol: '●' },
      { id: 2, name: 'Purple',  main: '#9b26d9', light: '#d8b4fe', dark: '#6b21a8', symbol: '▲' },
      { id: 3, name: 'Green',   main: '#34d369', light: '#86efac', dark: '#15803d', symbol: '◆' },
      { id: 4, name: 'Cyan',    main: '#14d4f4', light: '#a5f3fc', dark: '#0e7490', symbol: '■' },
      { id: 5, name: 'Orange',  main: '#fb923c', light: '#fed7aa', dark: '#c2410c', symbol: '✚' },
      { id: 6, name: 'Blue',    main: '#3b82f6', light: '#93c5fd', dark: '#1d4ed8', symbol: '▼' },
      { id: 7, name: 'Crimson', main: '#ef4444', light: '#fca5a5', dark: '#b91c1c', symbol: '✦' },
      { id: 8, name: 'Lime',    main: '#a3e635', light: '#d9f99d', dark: '#4d7c0f', symbol: '◉' },
      { id: 9, name: 'Teal',    main: '#14b8a6', light: '#99f6e4', dark: '#0f766e', symbol: '❖' }
    ]
  },
  pastel: {
    id: 'pastel',
    name: 'Pastel Candy',
    price: 90,
    swatches: ['#fde68a', '#f9a8d4', '#c4b5fd', '#86efac', '#7dd3fc'],
    colors: [
      { id: 0, name: 'Butter',   main: '#fde047', light: '#fef9c3', dark: '#eab308', symbol: '★' },
      { id: 1, name: 'Blossom',  main: '#f9a8d4', light: '#fce7f3', dark: '#ec4899', symbol: '●' },
      { id: 2, name: 'Lavender', main: '#c4b5fd', light: '#ede9fe', dark: '#8b5cf6', symbol: '▲' },
      { id: 3, name: 'Mint',     main: '#86efac', light: '#dcfce7', dark: '#22c55e', symbol: '◆' },
      { id: 4, name: 'Sky',      main: '#7dd3fc', light: '#e0f2fe', dark: '#0ea5e9', symbol: '■' },
      { id: 5, name: 'Peach',    main: '#fdba74', light: '#ffedd5', dark: '#f97316', symbol: '✚' },
      { id: 6, name: 'Periwink', main: '#93c5fd', light: '#dbeafe', dark: '#3b82f6', symbol: '▼' },
      { id: 7, name: 'Rose',     main: '#fda4af', light: '#ffe4e6', dark: '#f43f5e', symbol: '✦' },
      { id: 8, name: 'Pistach',  main: '#bef264', light: '#ecfccb', dark: '#84cc16', symbol: '◉' },
      { id: 9, name: 'Aqua',     main: '#5eead4', light: '#ccfbf1', dark: '#14b8a6', symbol: '❖' }
    ]
  },
  cyber: {
    id: 'cyber',
    name: 'Cyber Glow',
    price: 130,
    swatches: ['#ffe600', '#ff007f', '#a855f7', '#00ff87', '#00f0ff'],
    colors: [
      { id: 0, name: 'Plasma',  main: '#ffe600', light: '#fff799', dark: '#ca8a04', symbol: '★' },
      { id: 1, name: 'Laser',   main: '#ff007f', light: '#ff80bf', dark: '#9d174d', symbol: '●' },
      { id: 2, name: 'Pulse',   main: '#a855f7', light: '#e9d5ff', dark: '#6b21a8', symbol: '▲' },
      { id: 3, name: 'Acid',    main: '#00ff87', light: '#a7f3d0', dark: '#059669', symbol: '◆' },
      { id: 4, name: 'Holo',    main: '#00f0ff', light: '#cffafe', dark: '#0284c7', symbol: '■' },
      { id: 5, name: 'Solar',   main: '#ff6b00', light: '#fed7aa', dark: '#c2410c', symbol: '✚' },
      { id: 6, name: 'Cobalt',  main: '#2563eb', light: '#93c5fd', dark: '#1e3a8a', symbol: '▼' },
      { id: 7, name: 'Magma',   main: '#ff1e42', light: '#fda4af', dark: '#9f1239', symbol: '✦' },
      { id: 8, name: 'Volt',    main: '#b4ff00', light: '#ecfccb', dark: '#4d7c0f', symbol: '◉' },
      { id: 9, name: 'Matrix',  main: '#00d9b8', light: '#99f6e4', dark: '#0f766e', symbol: '❖' }
    ]
  },
  tropical: {
    id: 'tropical',
    name: 'Tropical Fruit',
    price: 110,
    swatches: ['#fbbf24', '#fb7185', '#84cc16', '#06b6d4', '#f97316'],
    colors: [
      { id: 0, name: 'Mango',      main: '#fbbf24', light: '#fef08a', dark: '#b45309', symbol: '★' },
      { id: 1, name: 'Watermelon', main: '#fb7185', light: '#fecdd3', dark: '#be123c', symbol: '●' },
      { id: 2, name: 'Passion',    main: '#c026d3', light: '#f0abfc', dark: '#701a75', symbol: '▲' },
      { id: 3, name: 'Kiwi',       main: '#84cc16', light: '#d9f99d', dark: '#3f6212', symbol: '◆' },
      { id: 4, name: 'Lagoon',     main: '#06b6d4', light: '#a5f3fc', dark: '#0e7490', symbol: '■' },
      { id: 5, name: 'Papaya',     main: '#f97316', light: '#fed7aa', dark: '#9a3412', symbol: '✚' },
      { id: 6, name: 'Oceanic',    main: '#0284c7', light: '#bae6fd', dark: '#075985', symbol: '▼' },
      { id: 7, name: 'Guava',      main: '#f43f5e', light: '#fda4af', dark: '#9f1239', symbol: '✦' },
      { id: 8, name: 'Limeade',    main: '#22c55e', light: '#bbf7d0', dark: '#166534', symbol: '◉' },
      { id: 9, name: 'Coconut',    main: '#2dd4bf', light: '#ccfbf1', dark: '#115e59', symbol: '❖' }
    ]
  },
  jewel: {
    id: 'jewel',
    name: 'Royal Jewel',
    price: 160,
    swatches: ['#eab308', '#e11d48', '#7c3aed', '#10b981', '#2563eb'],
    colors: [
      { id: 0, name: 'Topaz',    main: '#eab308', light: '#fef08a', dark: '#854d0e', symbol: '★' },
      { id: 1, name: 'Ruby',     main: '#e11d48', light: '#fda4af', dark: '#881337', symbol: '●' },
      { id: 2, name: 'Amethyst', main: '#7c3aed', light: '#ddd6fe', dark: '#4c1d95', symbol: '▲' },
      { id: 3, name: 'Emerald',  main: '#10b981', light: '#a7f3d0', dark: '#065f46', symbol: '◆' },
      { id: 4, name: 'Sapphire', main: '#2563eb', light: '#bfdbfe', dark: '#1e3a8a', symbol: '■' },
      { id: 5, name: 'Amber',    main: '#d97706', light: '#fde68a', dark: '#78350f', symbol: '✚' },
      { id: 6, name: 'Aquamar',  main: '#0891b2', light: '#a5f3fc', dark: '#164e63', symbol: '▼' },
      { id: 7, name: 'Garnet',   main: '#be123c', light: '#fecdd3', dark: '#881337', symbol: '✦' },
      { id: 8, name: 'Peridot',  main: '#65a30d', light: '#d9f99d', dark: '#365314', symbol: '◉' },
      { id: 9, name: 'Jade',     main: '#0d9488', light: '#99f6e4', dark: '#134e4a', symbol: '❖' }
    ]
  }
};

window.ColorPour.COLORS = window.ColorPour.PALETTES.vibrant.colors;

// 8 Bottle Shapes (2 Free + 6 Premium)
window.ColorPour.BOTTLE_SHAPES = [
  { id: 'classic', name: 'Classic',   minStars: 0,  price: 0 },
  { id: 'tube',    name: 'Test Tube', minStars: 0,  price: 0 },
  { id: 'flask',   name: 'Crystal',   minStars: 3,  price: 80 },
  { id: 'royal',   name: 'Royal',     minStars: 6,  price: 150 },
  { id: 'heart',   name: 'Heart',     minStars: 9,  price: 180 },
  { id: 'diamond', name: 'Diamond',   minStars: 12, price: 220 },
  { id: 'star',    name: 'Prism',     minStars: 15, price: 250 },
  { id: 'amphora', name: 'Amphora',   minStars: 20, price: 300 }
];

// 5 Bottle Cap / Cork Styles (shown on completed bottles!)
window.ColorPour.CAP_STYLES = [
  { id: 'cork',    name: 'Golden Cork', price: 0,   color1: '#fde047', color2: '#d97706', icon: '🟡' },
  { id: 'crystal', name: 'Crystal Gem', price: 75,  color1: '#67e8f9', color2: '#0284c7', icon: '💎' },
  { id: 'ruby',    name: 'Rose Ruby',   price: 110, color1: '#fb7185', color2: '#be123c', icon: '♦️' },
  { id: 'crown',   name: 'Royal Crown', price: 120, color1: '#fef08a', color2: '#eab308', icon: '👑' },
  { id: 'orb',     name: 'Neon Orb',    price: 160, color1: '#a5f3fc', color2: '#a855f7', icon: '🔮' }
];

// Shop Catalog Boosters (4 packs)
window.ColorPour.SHOP_BOOSTERS = [
  { id: 'bottle_1',  name: '+1 Extra Bottle',  desc: 'Add an empty helper bottle anytime',      price: 60,  amount: 1, type: 'bottle',  tag: 'POPULAR' },
  { id: 'bottle_3',  name: '+3 Bottle Pack',   desc: 'Best value extra bottle bundle',          price: 140, amount: 3, type: 'bottle',  tag: 'SAVE 22%' },
  { id: 'shuffle_2', name: '2× Magic Shuffle', desc: 'Reshuffle uncompleted bottles if stuck',  price: 70,  amount: 2, type: 'shuffle', tag: 'NEW' },
  { id: 'shuffle_5', name: '5× Shuffle Pack',  desc: 'Pro puzzle-saver shuffle bundle',         price: 150, amount: 5, type: 'shuffle', tag: 'BEST VALUE' }
];

// Shop Scene Themes Catalog (3 Free + 4 VIP)
window.ColorPour.SHOP_THEMES = [
  { id: 'midnight', name: 'Midnight Forest', desc: 'Classic moonlit pine sky',      price: 0,   swatch: 'sw-midnight', tag: 'FREE' },
  { id: 'aurora',   name: 'Aurora Dusk',     desc: 'Northern lights & teal glow',   price: 0,   swatch: 'sw-aurora',   tag: 'FREE' },
  { id: 'sunset',   name: 'Golden Oasis',    desc: 'Warm dusk amber & rose',        price: 0,   swatch: 'sw-sunset',   tag: 'FREE' },
  { id: 'sakura',   name: 'Sakura Night',    desc: 'Cherry-blossom midnight sky',   price: 120, swatch: 'sw-sakura',   tag: 'VIP' },
  { id: 'ocean',    name: 'Deep Ocean',      desc: 'Abyssal bioluminescent blue',   price: 140, swatch: 'sw-ocean',    tag: 'VIP' },
  { id: 'forest',   name: 'Emerald Woods',   desc: 'Enchanted emerald twilight',    price: 150, swatch: 'sw-forest',   tag: 'VIP' },
  { id: 'eclipse',  name: 'Crimson Eclipse', desc: 'Dramatic velvet blood-moon',    price: 180, swatch: 'sw-eclipse',  tag: 'EPIC' }
];

// Milestone Vouchermatic reward vouchers (6 Tiers)
window.ColorPour.REWARDS = {
  1:  { tier: 'LEVEL 1 STARTER',    brand: 'Vouchermatic Café',     offer: '10% OFF',     code: 'POUR10',   nextHint: 'Clear Level 3 to unlock 25% OFF' },
  3:  { tier: 'LEVEL 3 MILESTONE',  brand: 'Vouchermatic Express',  offer: '25% OFF',     code: 'POUR25',   nextHint: 'Clear Level 5 to unlock 50% OFF VIP' },
  5:  { tier: 'LEVEL 5 VIP',        brand: 'Vouchermatic Flagship', offer: '50% OFF VIP', code: 'POUR50',   nextHint: 'Clear Level 10 for Free Delivery Pass' },
  10: { tier: 'LEVEL 10 MASTER',    brand: 'Vouchermatic Eats',     offer: 'FREE DELIVERY', code: 'SORTFREE', nextHint: 'Clear Level 20 for $25 Store Credit' },
  20: { tier: 'LEVEL 20 ELITE',     brand: 'Vouchermatic Rewards',  offer: '$25 CREDIT',  code: 'ALCHEMY25', nextHint: 'Clear Level 35 for $50 Grand Pass' },
  35: { tier: 'LEVEL 35 LEGEND',    brand: 'Vouchermatic Grand',    offer: '$50 VIP PASS', code: 'CROWN50', nextHint: 'All Vouchermatic VIP tiers unlocked!' }
};

// Daily Lucky Spin Wheel Slices (6 balanced prizes)
window.ColorPour.SPIN_PRIZES = [
  { id: 'c5',   label: '+5 🪙',      short: '+5',      type: 'coins',   amount: 5,  color: '#3b82f6' },
  { id: 'shuf', label: '1× Shuffle', short: 'SHUFFLE', type: 'shuffle', amount: 1,  color: '#a855f7' },
  { id: 'c10',  label: '+10 🪙',     short: '+10',     type: 'coins',   amount: 10, color: '#10b981' },
  { id: 'bot',  label: '1× +Bottle', short: '+BOTTLE', type: 'bottle',  amount: 1,  color: '#ec4899' },
  { id: 'c15',  label: '+15 🪙',     short: '+15',     type: 'coins',   amount: 15, color: '#f59e0b' },
  { id: 'c20',  label: '+20 🪙',     short: '+20',     type: 'coins',   amount: 20, color: '#06b6d4' }
];

// 7-Day Login Streak Calendar Rewards
window.ColorPour.LOGIN_CALENDAR = [
  { day: 1, icon: '🪙', label: '+5 Coins',   type: 'coins',   amount: 5 },
  { day: 2, icon: '🪙', label: '+8 Coins',   type: 'coins',   amount: 8 },
  { day: 3, icon: '🔀', label: '1× Shuffle', type: 'shuffle', amount: 1 },
  { day: 4, icon: '🪙', label: '+10 Coins',  type: 'coins',   amount: 10 },
  { day: 5, icon: '🧪', label: '1× +Bottle', type: 'bottle',  amount: 1 },
  { day: 6, icon: '🪙', label: '+10 Coins',  type: 'coins',   amount: 10 },
  { day: 7, icon: '🎁', label: 'Mega Chest: +25 🪙 & 1× Shuffle', type: 'mega', amount: 25 }
];

// Career Achievements / Badges
window.ColorPour.ACHIEVEMENTS = [
  { id: 'first_win',  icon: '🧪', name: 'First Pour',      desc: 'Clear your very first level',        reward: 5,  goal: 1,  metric: 'cleared' },
  { id: 'speed_run',  icon: '⚡', name: 'Speed Alchemist', desc: 'Win any level in under 30 seconds',  reward: 10, goal: 1,  metric: 'speedWin' },
  { id: 'stars_5',    icon: '⭐', name: 'Rising Star',     desc: 'Earn 5 total Stars across levels',   reward: 10, goal: 5,  metric: 'stars' },
  { id: 'stars_15',   icon: '🌟', name: 'Star Collector',  desc: 'Earn 15 total Stars across levels',  reward: 15, goal: 15, metric: 'stars' },
  { id: 'stylist',    icon: '💎', name: 'Bottle Stylist',  desc: 'Own 3 or more Bottle Skins',         reward: 10, goal: 3,  metric: 'skins' },
  { id: 'level_10',   icon: '👑', name: 'Grand Sorter',    desc: 'Reach Level 10 in Infinite Mode',    reward: 20, goal: 10, metric: 'cleared' }
];
