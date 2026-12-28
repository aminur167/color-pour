# Color Pour

A mobile-first **HTML5 Water Sort Puzzle** built with pure HTML5 Canvas, CSS3, and Vanilla JavaScript.

> **Author:** Md. Aminur Islam ([Portfolio](https://aminur167.netlify.app/) · [GitHub](https://github.com/aminur167) · [LinkedIn](https://www.linkedin.com/in/aminur167/))

## What It Is

**Color Pour** is a liquid sorting puzzle designed for smooth one-hand play on Android, iOS, and desktop browsers. Tap a bottle to lift it, tap another bottle to pour matching colors, and sort every bottle into a single pure color to clear the stage and unlock milestone reward vouchers.

## Highlights

- **Pure HTML5, CSS3 & Vanilla JS:** Zero external frameworks or build steps for fast mobile loading.
- **Fluid Pouring Animation:** Curved glass bottles with parabolic lift/tilt movement, continuous liquid pouring stream, animated surface waves, rising micro-bubbles, splash droplets, and golden cork seals on completed bottles.
- **50+ Infinite Progressive Levels:** Starts with 3 colors on Level 1 and scales gradually up to 10 distinct colors with higher shuffle entropy and adaptive 1/2/3-row mobile layouts.
- **3-Star Rating & Assist Tools:** Move-efficiency star ratings saved per level, plus **Undo**, **Smart Hint**, **+1 Extra Bottle**, and **Restart**.
- **Mobile App Navigation:** Dedicated Home, Levels Map, Rewards Vault, and Gameplay screens with browser/phone **Back button** support (`History API`), custom SVG favicon/app icon, and PWA manifest.
- **Procedural Web Audio & Haptics:** Synthesized flowing-water and bubble pour sounds, glass clinks, completion chimes, mute toggle, and Android haptic feedback (no external audio files).
- **Scene Themes & Milestone Rewards:** 3 switchable atmospheric themes (*Midnight Forest*, *Aurora Dusk*, *Golden Oasis*) and copyable milestone voucher cards at Levels 1, 3, and 5.

## Structure

```text
color-pour/
├── index.html
├── style.css
├── favicon.svg
├── manifest.webmanifest
├── js/
│   ├── themes.js       # Scene themes, 10-color palette & milestone rewards
│   ├── audio.js        # Web Audio API liquid synth & haptics
│   ├── levels.js       # Progressive level generator, par stars & hint solver
│   └── game.js         # Multi-screen router, canvas renderer & pouring engine
└── README.md
```

## Run Locally

Open `index.html` directly in a browser, or run any local static server:

```bash
npx serve .
```
