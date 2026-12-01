/**
 * board-map.js – Fixed-seed Catan-like map (center + 2 rings = 19 hexes)
 * S005 · Fight for Survival
 * Depends: data-terrain.js (no board-hex yet; minimal axial inline)
 */

import { TERRAIN_IDS, isValidTerrainId, getTerrain } from './data-terrain.js';

/** @typedef {{q:number, r:number}} Axial */
/** @typedef {import('./data-terrain.js').TerrainId} TerrainId */

/**
 * @typedef {Object} HexCell
 * @property {number} q
 * @property {number} r
 * @property {TerrainId} terrain
 * @property {boolean} contested
 * @property {string} key   // "q,r"
 */

/** Axial directions (pointy-top) */
const DIRS = Object.freeze([
  { q: +1, r:  0 },
  { q:  0, r: +1 },
  { q: -1, r: +1 },
  { q: -1, r:  0 },
  { q:  0, r: -1 },
  { q: +1, r: -1 }
]);

/**
 * All axial coords for radius 0..2 (19 cells).
 * @returns {Axial[]}
 */
export function hexesInRadius2() {
  const out = [];
  for (let q = -2; q <= 2; q++) {
    for (let r = -2; r <= 2; r++) {
      const s = -q - r;
      if (Math.abs(s) <= 2) out.push({ q, r });
    }
  }
  return out;
}

/**
 * Deterministic mulberry32 PRNG from integer seed.
 * @param {number} seed
 * @returns {() => number}  [0,1)
 */
function mulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Fisher-Yates shuffle with PRNG.
 * @template T
 * @param {T[]} arr
 * @param {() => number} rnd
 */
function shuffle(arr, rnd) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
}

/**
 * Balanced terrain bag for 19 hexes (roughly even, slight bias to open/forest).
 * Counts: forest 4, flower 4, river 4, marsh 4, open 3
 * @returns {TerrainId[]}
 */
function makeTerrainBag() {
  /** @type {TerrainId[]} */
  const bag = [];
  const counts = { forest: 4, flower: 4, river: 4, marsh: 4, open: 3 };
  for (const id of TERRAIN_IDS) {
    for (let i = 0; i < counts[id]; i++) bag.push(id);
  }
  return bag;
}

/**
 * Create a map with fixed layout and seeded terrain assignment.
 * Contested starts false on every cell.
 * @param {number} [seed=42]
 * @returns {{
 *   seed: number,
 *   cells: Map<string, HexCell>,
 *   list: HexCell[],
 *   get: (q:number, r:number) => HexCell|undefined,
 *   key: (q:number, r:number) => string,
 *   neighbors: (q:number, r:number) => HexCell[],
 *   setContested: (q:number, r:number, value:boolean) => void,
 *   isContested: (q:number, r:number) => boolean,
 *   radius: number
 * }}
 */
export function createMap(seed = 42) {
  const rnd = mulberry32(seed | 0);
  const coords = hexesInRadius2();
  const bag = makeTerrainBag();
  shuffle(bag, rnd);

  /** @type {Map<string, HexCell>} */
  const cells = new Map();
  /** @type {HexCell[]} */
  const list = [];

  for (let i = 0; i < coords.length; i++) {
    const { q, r } = coords[i];
    const terrain = bag[i];
    if (!isValidTerrainId(terrain)) {
      throw new Error(`board-map: invalid terrain ${terrain}`);
    }
    const key = `${q},${r}`;
    const cell = Object.seal({
      q,
      r,
      terrain,
      contested: false,
      key
    });
    cells.set(key, cell);
    list.push(cell);
  }

  function key(q, r) {
    return `${q},${r}`;
  }

  function get(q, r) {
    return cells.get(key(q, r));
  }

  function neighbors(q, r) {
    const out = [];
    for (const d of DIRS) {
      const c = get(q + d.q, r + d.r);
      if (c) out.push(c);
    }
    return out;
  }

  function setContested(q, r, value) {
    const c = get(q, r);
    if (c) c.contested = !!value;
  }

  function isContested(q, r) {
    const c = get(q, r);
    return c ? c.contested : false;
  }

  return {
    seed: seed | 0,
    cells,
    list,
    get,
    key,
    neighbors,
    setContested,
    isContested,
    radius: 2
  };
}

/**
 * Validate a map instance (for tests / load safety).
 * @param {ReturnType<typeof createMap>} map
 * @returns {boolean}
 */
export function validateMap(map) {
  if (!map || map.radius !== 2) return false;
  if (map.list.length !== 19) return false;
  if (map.cells.size !== 19) return false;
  const seen = new Set();
  for (const c of map.list) {
    if (!isValidTerrainId(c.terrain)) return false;
    if (typeof c.contested !== 'boolean') return false;
    if (c.key !== `${c.q},${c.r}`) return false;
    if (map.cells.get(c.key) !== c) return false;
    seen.add(c.key);
  }
  if (seen.size !== 19) return false;
  // center must exist
  if (!map.get(0, 0)) return false;
  return true;
}

/**
 * Count terrain distribution (debug / balance check).
 * @param {ReturnType<typeof createMap>} map
 * @returns {Record<string, number>}
 */
export function terrainCounts(map) {
  /** @type {Record<string, number>} */
  const counts = {};
  for (const id of TERRAIN_IDS) counts[id] = 0;
  for (const c of map.list) counts[c.terrain]++;
  return counts;
}
