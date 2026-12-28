# Color Pour

![HTML5](https://img.shields.io/badge/HTML5-Canvas%20%26%20Web%20Audio-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive%20UI-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-22c55e?style=flat-square)
![Mobile](https://img.shields.io/badge/Mobile-Android%20%26%20iOS-38bdf8?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-Offline%20Ready-a855f7?style=flat-square)

A mobile-first HTML5 liquid-sorting puzzle game built with **pure HTML5 Canvas, CSS3, and Vanilla JavaScript** — zero frameworks, zero external media assets, and smooth offline-capable play on Android, iOS, and desktop.

**Live Demo:** https://aminur167.github.io/color-pour/

---

## Highlights

- **Tactile Pouring Physics & Custom Glassware** — Parabolic bottle lift and tilt, continuous glowing pouring stream, animated liquid waves, rising bubbles, grounded shadows, **8 bottle silhouettes**, and **5 completion cap styles**.
- **Native 5-Tab App Shell** — Dedicated **Home**, **Levels**, **Shop**, **Rewards Hub**, **Player Profile**, **Settings**, and **Gameplay** screens with clean History API navigation (`popstate`) and 2-step confirmation modals for leaving an active level, restarting, resetting data, or exiting.
- **Zero-Build Procedural Audio** — Real-time Web Audio API synthesis for flowing water, bubble pops, glass taps, completion chimes, scratch foil feedback, and optional ambient night-sky music with Master Volume and haptics controls.
- **Brand Gamification & Retention Loop** — Coin economy, Daily Lucky Spin Wheel, 7-Day Check-In Streak, Star Chest milestones, Daily Missions, Career Badges, and **6 tiered Vouchermatic voucher cards** with interactive **Scratch-to-Reveal** foil and one-tap copy.

---

## Feature Breakdown

| Area | Included Features |
| :--- | :--- |
| **Core Gameplay** | One-tap lift & pour, contiguous multi-layer pours, Undo, Smart Hint solver, `+1 Bottle` helper, Magic Shuffle, Smart Stuck detection, `Normal / Fast` pour speed, Replay & Next Level flow |
| **Progression** | **50+ auto-expanding infinite levels** (3 → 10 colors, adaptive 1/2/3-row mobile layouts) + deterministic **Daily Challenge** with streak tracking |
| **Star Rating** | Dynamic **1–3 Stars (`★★★`)** scored on both **move efficiency and completion time**, persisted per level in `localStorage` |
| **Shop (29+ Items)** | Filterable across `All · Boosters · Bottles · Caps · Colors · Themes` — Free Daily Coins (`+10 🪙`), 4 booster packs, 8 bottle skins, 5 completion caps, 5 liquid color palettes, and 7 scene themes |
| **Rewards Hub** | 4 tabs (`Daily · Quests · Vouchers · Badges`) with live red notification dots on claimable tabs & cards, Canvas **Daily Lucky Spin Wheel**, **7-Day Check-In Streak** (Mega Chest on Day 7), **Star Chest** (every `10★`), 3 Daily Missions, 6 tiered Vouchermatic vouchers (`POUR10` → `CROWN50`), and 6 Career Badges |
| **Player Profile** | Home chip displaying avatar, player name, and current level; compact Profile screen with custom **photo upload** (auto-cropped/resized square), inline name edit, Alchemist Rank progress bar, 4-column career stats, and Bottle Collection |
| **Settings & Accessibility** | iOS-style grouped rows with Master Volume slider, SFX toggle, Ambient Music, Pour Speed, Show/Hide Timer, **Colorblind Symbols**, Haptic Vibration, Sky Animations, Share Game, How to Play, and 2-step Reset Progress |
| **Mobile & PWA** | `100dvh` layout with notch `env(safe-area-inset-*)` clearance, `pointerdown` zero-delay input, `devicePixelRatio` HiDPI canvas scaling, subtle screen/nav motion respecting `prefers-reduced-motion`, custom SVG icon, `manifest.webmanifest`, and Service Worker (`sw.js`) |

---

## Project Structure

```text
color-pour/
├── index.html            # Multi-screen semantic shell, splash screen, SVG backdrop & modals
├── style.css             # Responsive glassmorphism UI, 7 themes & motion system
├── favicon.svg           # Vector glass-bottle app icon & favicon
├── manifest.webmanifest  # Standalone mobile PWA manifest
├── sw.js                 # Offline-ready Service Worker (network-first cache)
├── js/
│   ├── themes.js         # Scene themes, color palettes, bottles, caps, shop & rewards config
│   ├── audio.js          # Web Audio API synth, ambient chord pad, volume & gated haptics
│   ├── levels.js         # Infinite level generator, Daily Challenge, star rating & Hint solver
│   └── game.js           # Router, confirmations, Shop, Rewards Hub, Profile & Canvas engine
└── README.md
```

---

## Quick Start

No install or build step required:

```bash
git clone https://github.com/aminur167/color-pour.git
cd color-pour
npx serve .
```

You can also open `index.html` directly in any modern browser.

---

## Technical Notes

- **Classic deferred scripts** under the `window.ColorPour` namespace so the game runs cleanly over both HTTPS and local `file://` without ES-module CORS restrictions.
- **Battery-conscious rendering loop** with clamped delta-time (`dt`), DPR capped at `2`, and canvas rendering paused automatically outside the gameplay screen.
- **Local persistence** via `localStorage` for levels, stars, coins, owned cosmetics, streak calendars, daily quests, profile photo/name, and audio preferences.
- **User-activation-safe haptics** guard `navigator.vibrate()` against browser intervention warnings before a user gesture.

---

## Author

**Md. Aminur Islam**  
- Portfolio: https://aminur167.netlify.app/  
- GitHub: https://github.com/aminur167  
- LinkedIn: https://www.linkedin.com/in/aminur167/
