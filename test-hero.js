/**
 * test-hero.js – unit tests for game-hero.js (S007)
 */

import {
  createHero,
  moveHero,
  applyDamage,
  heal,
  isDead,
  DEFAULT_HERO_STATS,
  _resetHeroIds
} from './game-hero.js';

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error('FAIL:', msg);
  }
}

function run() {
  _resetHeroIds();

  // defaults
  const h0 = createHero(0);
  assert(h0.playerId === 0, 'playerId 0');
  assert(h0.health === DEFAULT_HERO_STATS.health, 'default health');
  assert(h0.maxHealth === DEFAULT_HERO_STATS.health, 'maxHealth == health');
  assert(h0.baseAttack === DEFAULT_HERO_STATS.baseAttack, 'default attack');
  assert(h0.q === 0 && h0.r === 0, 'default position center');
  assert(typeof h0.id === 'number' && h0.id > 0, 'has id');

  // custom stats + position
  const h1 = createHero(1, { health: 15, baseAttack: 4 }, { q: 1, r: -1 });
  assert(h1.playerId === 1, 'playerId 1');
  assert(h1.health === 15 && h1.maxHealth === 15, 'custom health');
  assert(h1.baseAttack === 4, 'custom attack');
  assert(h1.q === 1 && h1.r === -1, 'custom position');
  assert(h1.id > h0.id, 'ids increase');

  // move
  assert(moveHero(h1, { q: 2, r: 0 }) === true, 'move ok');
  assert(h1.q === 2 && h1.r === 0, 'position updated');
  assert(moveHero(h1, null) === false, 'move null fails');
  assert(moveHero(h1, { q: 0 }) === false, 'move incomplete fails');

  // damage / heal / dead
  assert(applyDamage(h1, 3) === 12, 'damage reduces');
  assert(h1.health === 12, 'health after damage');
  assert(heal(h1, 10) === 15, 'heal to max');
  assert(h1.health === 15, 'full again');
  assert(applyDamage(h1, 100) === 0, 'overkill to 0');
  assert(isDead(h1) === true, 'isDead true');
  assert(isDead(h0) === false, 'alive not dead');
  assert(heal(h1, 5) === 5, 'heal from 0');
  assert(isDead(h1) === false, 'revived');

  // invalid playerId
  let threw = false;
  try {
    createHero(NaN);
  } catch (e) {
    threw = true;
  }
  assert(threw, 'NaN playerId throws');

  threw = false;
  try {
    createHero(0, {}, { q: 1 });
  } catch (e) {
    threw = true;
  }
  assert(threw, 'incomplete position throws');

  // negative / zero clamped
  const h2 = createHero(2, { health: -5, baseAttack: -1 });
  assert(h2.health === 0 && h2.maxHealth === 0, 'negative health → 0');
  assert(h2.baseAttack === 0, 'negative attack → 0');

  console.log(`test-hero: ${passed} passed, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

run();
