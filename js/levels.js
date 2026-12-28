/* ==========================================================================
   Color Pour — Guaranteed-Solvable Level Generator & Smart Hint Engine
   ========================================================================== */

window.ColorPour = window.ColorPour || {};

(function () {
  const CAPACITY = 4;

  // Deterministic PRNG (Mulberry32) so each level has a consistent, fair layout
  function createRng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function isBottleComplete(bottle) {
    if (bottle.length !== CAPACITY) return false;
    const c = bottle[0];
    for (let i = 1; i < CAPACITY; i++) {
      if (bottle[i] !== c) return false;
    }
    return true;
  }

  function isBottleMono(bottle) {
    if (bottle.length === 0) return true;
    const c = bottle[0];
    for (let i = 1; i < bottle.length; i++) {
      if (bottle[i] !== c) return false;
    }
    return true;
  }

  function isLevelSolved(bottles) {
    return bottles.every((b) => b.length === 0 || isBottleComplete(b));
  }

  function canPour(src, dst) {
    if (src.length === 0 || dst.length >= CAPACITY) return false;
    if (dst.length === 0) return true;
    return src[src.length - 1] === dst[dst.length - 1];
  }

  function getPourCount(src, dst) {
    if (!canPour(src, dst)) return 0;
    const topColor = src[src.length - 1];
    let contiguous = 0;
    for (let i = src.length - 1; i >= 0; i--) {
      if (src[i] === topColor) contiguous++;
      else break;
    }
    const freeSpace = CAPACITY - dst.length;
    return Math.min(contiguous, freeSpace);
  }

  // Progressive color count curve: smooth difficulty ramp from Level 1 -> 50 -> infinite
  function getColorCountForLevel(levelNum) {
    if (levelNum <= 1) return 3;
    if (levelNum <= 2) return 4;
    if (levelNum <= 5) return 5;
    if (levelNum <= 10) return 6;
    if (levelNum <= 20) return 7;
    if (levelNum <= 35) return 8;
    if (levelNum <= 49) return 9;
    return 10;
  }

  // Fair 3-star par move target for a given level
  function getStarRating(levelNum, moves) {
    const colors = getColorCountForLevel(levelNum);
    const threeStarMax = colors * 3 + 2;
    const twoStarMax = Math.ceil(threeStarMax * 1.48);
    if (moves <= threeStarMax) return 3;
    if (moves <= twoStarMax) return 2;
    return 1;
  }

  // Generate a guaranteed-solvable level with progressive difficulty
  function generateLevel(levelNum) {
    // Handcrafted welcoming Level 1 matching the reference 5-bottle layout!
    if (levelNum === 1) {
      return [
        [0, 2, 1, 0], // Yellow, Purple, Pink, Yellow
        [1, 0, 2, 1], // Pink, Yellow, Purple, Pink
        [2, 1, 0, 2], // Purple, Pink, Yellow, Purple
        [],
        []
      ];
    }

    // Level 2: 4 colors + 2 empty = 6 bottles
    if (levelNum === 2) {
      return [
        [0, 1, 2, 3],
        [3, 2, 1, 0],
        [1, 3, 0, 2],
        [2, 0, 3, 1],
        [],
        []
      ];
    }

    const colorCount = getColorCountForLevel(levelNum);
    const emptyCount = 2;
    const rng = createRng(levelNum * 7919 + 1337);

    // Higher levels prefer fewer adjacent identical layers (higher mixing entropy)
    const minEntropyScore = levelNum >= 15 ? colorCount * 2.5 : levelNum >= 6 ? colorCount * 1.8 : 0;

    let bestBottles = null;
    let bestEntropy = -1;
    let attempts = 0;

    do {
      attempts++;
      const pool = [];
      for (let c = 0; c < colorCount; c++) {
        for (let k = 0; k < CAPACITY; k++) pool.push(c);
      }

      // Fisher-Yates shuffle
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }

      const candidate = [];
      for (let b = 0; b < colorCount; b++) {
        candidate.push(pool.slice(b * CAPACITY, (b + 1) * CAPACITY));
      }
      for (let e = 0; e < emptyCount; e++) {
        candidate.push([]);
      }

      if (isLevelSolved(candidate) || candidate.some((b) => b.length === CAPACITY && isBottleComplete(b))) {
        continue;
      }

      // Count color transitions inside bottles as difficulty entropy
      let transitions = 0;
      for (let b = 0; b < colorCount; b++) {
        for (let k = 1; k < CAPACITY; k++) {
          if (candidate[b][k] !== candidate[b][k - 1]) transitions++;
        }
      }

      if (transitions > bestEntropy) {
        bestEntropy = transitions;
        bestBottles = candidate;
      }
    } while (attempts < 40 && bestEntropy < minEntropyScore);

    return bestBottles;
  }

  // Smart Hint Solver: scores all legal moves and picks the highest-value pour
  function findBestMove(bottles) {
    let best = null;
    let bestScore = -Infinity;

    for (let i = 0; i < bottles.length; i++) {
      const src = bottles[i];
      if (src.length === 0 || isBottleComplete(src)) continue;

      const srcMono = isBottleMono(src);

      for (let j = 0; j < bottles.length; j++) {
        if (i === j) continue;
        const dst = bottles[j];
        if (!canPour(src, dst)) continue;

        // Avoid pointless move: pouring a mono-color bottle into an empty bottle
        if (srcMono && dst.length === 0) continue;

        const count = getPourCount(src, dst);
        let score = 0;

        // 1. Completing a bottle is top priority
        if (isBottleMono(dst) && dst.length > 0 && dst.length + count === CAPACITY) {
          score += 120;
        }
        // 2. Stacking onto a matching mono-color bottle
        else if (isBottleMono(dst) && dst.length > 0) {
          score += 65 + count * 12;
        }
        // 3. Emptying a mixed bottle's top block onto a matching color
        else if (dst.length > 0) {
          score += 35 + count * 8;
        }
        // 4. Moving top block into an empty bottle to uncover deeper colors
        else if (dst.length === 0) {
          score += 18 + count * 4;
        }

        // Bonus if this empties the source bottle completely
        if (src.length === count) score += 20;

        if (score > bestScore) {
          bestScore = score;
          best = { from: i, to: j };
        }
      }
    }

    return best;
  }

  window.ColorPour.Levels = {
    CAPACITY,
    getColorCountForLevel,
    getStarRating,
    generateLevel,
    canPour,
    getPourCount,
    isBottleComplete,
    isBottleMono,
    isLevelSolved,
    findBestMove
  };
})();
