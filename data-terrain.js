/**
 * data-terrain.js – MVP terrain types for Fight for Survival
 * S004
 */

/** @typedef {'forest'|'flower'|'river'|'marsh'|'open'} TerrainId */

/**
 * @typedef {Object} TerrainType
 * @property {TerrainId} id
 * @property {string} nameKey          // localization key
 * @property {number} biomass          // base biomass produced per turn
 * @property {boolean} underground     // supports underground layer
 * @property {string} color            // hex color for placeholder render
 * @property {string} [note]           // optional design note
 */

/** @type {Readonly<Record<TerrainId, TerrainType>>} */
export const TERRAIN = Object.freeze({
  forest: Object.freeze({
    id: 'forest',
    nameKey: 'terrain.forest',
    biomass: 3,
    underground: true,
    color: '#2d6a4f',
    note: 'Burrowing favored'
  }),
  flower: Object.freeze({
    id: 'flower',
    nameKey: 'terrain.flower',
    biomass: 2,
    underground: false,
    color: '#e9c46a',
    note: 'Flying favored (Flower Field)'
  }),
  river: Object.freeze({
    id: 'river',
    nameKey: 'terrain.river',
    biomass: 2,
    underground: false,
    color: '#457b9d',
    note: 'Network / water'
  }),
  marsh: Object.freeze({
    id: 'marsh',
    nameKey: 'terrain.marsh',
    biomass: 2,
    underground: true,
    color: '#606c38',
    note: 'Mixed'
  }),
  open: Object.freeze({
    id: 'open',
    nameKey: 'terrain.open',
    biomass: 1,
    underground: true,
    color: '#a8dadc',
    note: 'Open Land – easily contested'
  })
});

/** Ordered list of all terrain ids (stable iteration order) */
export const TERRAIN_IDS = Object.freeze(/** @type {TerrainId[]} */ ([
  'forest', 'flower', 'river', 'marsh', 'open'
]));

/**
 * Validate a terrain id.
 * @param {string} id
 * @returns {id is TerrainId}
 */
export function isValidTerrainId(id) {
  return Object.prototype.hasOwnProperty.call(TERRAIN, id);
}

/**
 * Get terrain definition or throw.
 * @param {TerrainId|string} id
 * @returns {TerrainType}
 */
export function getTerrain(id) {
  if (!isValidTerrainId(id)) {
    throw new Error(`Unknown terrain id: ${id}`);
  }
  return TERRAIN[id];
}

/**
 * Validate entire terrain table (call at load / in tests).
 * @returns {boolean}
 */
export function validateTerrainTable() {
  const required = ['id', 'nameKey', 'biomass', 'underground', 'color'];
  for (const tid of TERRAIN_IDS) {
    const t = TERRAIN[tid];
    if (t.id !== tid) return false;
    for (const k of required) {
      if (t[k] === undefined || t[k] === null) return false;
    }
    if (typeof t.biomass !== 'number' || t.biomass < 0 || !Number.isFinite(t.biomass)) return false;
    if (typeof t.underground !== 'boolean') return false;
    if (typeof t.color !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(t.color)) return false;
  }
  if (TERRAIN_IDS.length !== 5) return false;
  return true;
}

// Self-check on import (dev safety)
if (!validateTerrainTable()) {
  throw new Error('data-terrain.js: terrain table failed validation');
}
