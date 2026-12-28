# Color Pour — HTML5 Liquid Sort Puzzle

![HTML5](https://img.shields.io/badge/HTML5-Canvas%20%26%20Audio-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive%20UI-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-22c55e?style=flat-square)
![Mobile](https://img.shields.io/badge/Mobile-Android%20%26%20iOS-38bdf8?style=flat-square)

**Color Pour** is a mobile-first HTML5 Water Sort Puzzle web app built with **pure HTML5 Canvas, CSS3, and Vanilla JavaScript** — zero external frameworks, zero audio files, and instant load performance across Android, iOS, and desktop browsers.

> **Live Demo:** https://aminur167.github.io/color-pour/

---

## Overview

Tap any glass bottle to lift it, then tap another bottle to pour matching luminous liquid layers. Sort every bottle into a single pure color to clear stages, earn up to **3 stars** based on move efficiency, and unlock milestone **Vouchermatic Reward Vouchers**.

### Why It Feels Like a Native Mobile Game
- **Fluid Pouring Physics:** Curved glass bottles glide smoothly to the destination rim, tilt dynamically (`~71°`), and stream glowing liquid with live draining/filling, sinusoidal surface waves, rising micro-bubbles, splash droplets, and golden cork seals upon bottle completion.
- **Native App Navigation:** Multi-screen experience (**Home**, **50+ Infinite Levels Map**, **Rewards Vault**, **Quick Guide**, and **Gameplay**) integrated with the browser/phone **History API (`popstate`)** so pressing the phone's hardware or gesture Back button navigates cleanly inside the app.
- **Procedural Web Audio & Haptics:** Flowing water noise, ascending bubble pops, glass clinks, completion chimes, and victory fanfare are synthesized in real time via the **Web Audio API** — zero MP3 downloads, automatic iOS Safari audio unlock on first gesture, mute toggle, and Android haptic vibration.

---

## Key Features

| Category | Details |
| :--- | :--- |
| **Core Mechanics** | One-tap bottle lift & pour, multi-layer contiguous pour support, animated bottle completion seal & celebration confetti |
| **Levels & Difficulty** | **50+ auto-expanding infinite levels** with guaranteed-solvable procedural generation and gradual color & shuffle-entropy scaling |
| **Star Rating** | Move-efficiency **1–3 Star (`★★★`)** rating per level, persisted in `localStorage` and shown on both the Win modal and Level Map |
| **Assist Tools** | **Undo** (step-by-step history with counter), **Smart Hint** (move-scoring solver), **+1 Extra Bottle** (once per stage), and **Restart** |
| **Scene Themes** | 3 instant-switch atmospheric themes: **Midnight Forest**, **Aurora Dusk**, and **Golden Oasis** (accessible from the top-right header) |
| **Milestone Rewards** | Built-in Vouchermatic voucher cards unlocked at **Level 1 (`POUR10`)**, **Level 3 (`POUR25`)**, and **Level 5 (`POUR50`)** with one-tap clipboard copy |
| **Player Settings** | Dedicated Settings screen with custom **Profile Photo upload** (auto-resized), editable Display Name, Sound/Haptics/Sky Animation toggles, and 2-tap Progress Reset |
| **PWA & Offline** | Custom vector `favicon.svg` app icon, `manifest.webmanifest`, and offline-ready Service Worker (`sw.js`) |

---

## Progressive Difficulty Curve

| Levels | Liquid Colors | Bottles | Layout |
| :---: | :---: | :---: | :--- |
| **1** | 3 colors | 5 bottles | 3 top · 2 bottom |
| **2** | 4 colors | 6 bottles | 3 top · 3 bottom |
| **3 – 5** | 5 colors | 7 bottles | 4 top · 3 bottom |
| **6 – 10** | 6 colors | 8 bottles | 4 top · 4 bottom |
| **11 – 20** | 7 colors | 9 bottles | 5 top · 4 bottom |
| **21 – 35** | 8 colors | 10 bottles | 5 top · 5 bottom |
| **36 – 49** | 9 colors | 11 bottles | Adaptive 3-row mobile grid |
| **50+** | 10 colors | 12 bottles | Adaptive 3-row mobile grid (infinite) |

---

## Mobile Engineering Highlights

- **Dynamic Viewport (`100dvh`) & Safe Areas:** Uses `100dvh` and `env(safe-area-inset-*)` so iOS Safari and Android Chrome browser bars never clip the header or floating action dock.
- **Zero-Latency Touch Input:** Uses `pointerdown` with `touch-action: none` on the play surface to eliminate 300ms tap delays, double-tap zoom, and scroll interference.
- **Crisp Retina Canvas:** Scales `<canvas>` backing resolution using `window.devicePixelRatio` (capped at `2` for smooth thermal performance on mobile).
- **Frame-Rate Independent Loop:** Delta-time (`dt`) normalized `requestAnimationFrame` updates ensure identical animation timing across 60Hz, 90Hz, and 120Hz displays.

---

## Project Architecture

```text
color-pour/
├── index.html            # Multi-screen semantic shell, SVG night-forest backdrop & modals
├── style.css             # Glassmorphism UI, 3 themes, responsive grids & floating dock
├── favicon.svg           # Custom vector glass-bottle app icon & favicon
├── manifest.webmanifest  # Mobile standalone PWA manifest
├── sw.js                 # Offline-ready PWA service worker
├── js/
│   ├── themes.js         # Scene themes, 10-color liquid palette & milestone voucher configs
│   ├── audio.js          # Web Audio API water-pour synth, chimes & Android haptics
│   ├── levels.js         # Deterministic level generator, star-par calculator & Hint solver
│   └── game.js           # History API router, HiDPI bottle renderer & pouring state machine
└── README.md
```

---

## Running Locally

No build step or package installation is needed:

```bash
git clone https://github.com/aminur167/color-pour.git
cd color-pour
npx serve .
```

Or simply open `index.html` directly in any modern browser.

---

## Author

**Md. Aminur Islam**  
- Portfolio: https://aminur167.netlify.app/  
- GitHub: https://github.com/aminur167  
- LinkedIn: https://www.linkedin.com/in/aminur167/
