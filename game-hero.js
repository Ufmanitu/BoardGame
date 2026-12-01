/**
 * game-hero.js – Hero entity (one per player)
 * S007 · Fight for Survival
 * Pure logic, no DOM. No abilities yet.
 */

/**
 * @typedef {{q:number, r:number}} Axial
 * @typedef {{
 *   id: number,
 *   playerId: number,
 *   health: number,
 *   maxHealth: number,
 *   baseAttack: number,
 *   q: number,
 *   r: number
 * }} Hero
 */

let nextHeroId = 1;

/**
 * Default stats used when omitted.
 */
export const DEFAULT_HERO_STATS = Object.freeze({
  health: 10,
  baseAttack: 2
});

/**
 * Create a hero for a player.
 * Position is axial; defaults to {q:0, r:0} if omitted.
 * Health is clamped to ≥ 0; maxHealth starts equal to initial health.
 *
 * @param {number} playerId
 * @param {{health?: number, baseAttack?: number}} [stats]
 * @param {Axial} [position]
 * @returns {Hero}
 */
export function createHero(playerId, stats = {}, position = { q: 0, r: 0 }) {
  if (typeof playerId !== 'number' || !Number.isFinite(playerId)) {
    throw new Error('game-hero: playerId must be a finite number');
  }
  if (!position || typeof position.q !== 'number' || typeof position.r !== 'number') {
    throw new Error('game-hero: position {q,r} required');
  }

  const health = Math.max(0, Number(stats.health ?? DEFAULT_HERO_STATS.health) || 0);
  const baseAttack = Math.max(0, Number(stats.baseAttack ?? DEFAULT_HERO_STATS.baseAttack) || 0);

  return Object.seal({
    id: nextHeroId++,
    playerId: playerId | 0,
    health,
    maxHealth: health,
    baseAttack,
    q: position.q | 0,
    r: position.r | 0
  });
}

/**
 * Move hero to a new axial position. Mutates in place.
 * @param {Hero} hero
 * @param {Axial} to
 * @returns {boolean} true if moved
 */
export function moveHero(hero, to) {
  if (!hero || typeof hero.q !== 'number') return false;
  if (!to || typeof to.q !== 'number' || typeof to.r !== 'number') return false;
  hero.q = to.q | 0;
  hero.r = to.r | 0;
  return true;
}

/**
 * Apply damage (simple; full health system arrives in S017).
 * @param {Hero} hero
 * @param {number} amount
 * @returns {number} remaining health
 */
export function applyDamage(hero, amount) {
  if (!hero) return 0;
  const dmg = Math.max(0, Number(amount) || 0);
  hero.health = Math.max(0, hero.health - dmg);
  return hero.health;
}

/**
 * Heal up to maxHealth.
 * @param {Hero} hero
 * @param {number} amount
 * @returns {number} remaining health
 */
export function heal(hero, amount) {
  if (!hero) return 0;
  const h = Math.max(0, Number(amount) || 0);
  hero.health = Math.min(hero.maxHealth, hero.health + h);
  return hero.health;
}

/**
 * @param {Hero} hero
 * @returns {boolean}
 */
export function isDead(hero) {
  return !hero || hero.health <= 0;
}

/**
 * Reset id counter (for deterministic tests only).
 */
export function _resetHeroIds() {
  nextHeroId = 1;
}
