/**
 * game-marker.js – Unit markers on hexes (presence, production, contested)
 * S006 · Fight for Survival
 * Pure logic, no DOM. Depends on map API (get / setContested / isContested).
 */

/**
 * @typedef {{q:number, r:number}} Axial
 * @typedef {{id:number, playerId:number, q:number, r:number}} Marker
 * @typedef {ReturnType<typeof createMap>} MapLike
 */

/**
 * Create a marker manager bound to a map.
 * Contested is derived: a hex is contested when markers of ≥2 different players are on it.
 * The manager writes map.setContested whenever markers change.
 *
 * @param {MapLike} map
 * @returns {{
 *   createMarker: (playerId:number, hex:Axial) => Marker,
 *   moveMarker: (marker:Marker, to:Axial) => boolean,
 *   removeMarker: (marker:Marker) => boolean,
 *   listOnHex: (q:number, r:number) => Marker[],
 *   listByPlayer: (playerId:number) => Marker[],
 *   contestedHexes: () => Axial[],
 *   all: () => Marker[],
 *   syncContested: () => void
 * }}
 */
export function createMarkerSystem(map) {
  if (!map || typeof map.get !== 'function' || typeof map.setContested !== 'function') {
    throw new Error('game-marker: valid map required');
  }

  /** @type {Marker[]} */
  const markers = [];
  let nextId = 1;

  /**
   * Recompute contested flags from current markers and write to map.
   */
  function syncContested() {
    /** @type {Map<string, Set<number>>} */
    const byHex = new Map();
    for (const m of markers) {
      const k = `${m.q},${m.r}`;
      if (!byHex.has(k)) byHex.set(k, new Set());
      byHex.get(k).add(m.playerId);
    }
    for (const cell of map.list) {
      const set = byHex.get(cell.key);
      const contested = !!(set && set.size >= 2);
      if (cell.contested !== contested) {
        map.setContested(cell.q, cell.r, contested);
      }
    }
  }

  /**
   * Create a marker for playerId on hex. Hex must exist on map.
   * @param {number} playerId
   * @param {Axial} hex
   * @returns {Marker}
   */
  function createMarker(playerId, hex) {
    if (typeof playerId !== 'number' || !Number.isFinite(playerId)) {
      throw new Error('game-marker: playerId must be a finite number');
    }
    if (!hex || typeof hex.q !== 'number' || typeof hex.r !== 'number') {
      throw new Error('game-marker: hex {q,r} required');
    }
    const cell = map.get(hex.q, hex.r);
    if (!cell) {
      throw new Error(`game-marker: hex ${hex.q},${hex.r} not on map`);
    }
    const m = Object.seal({
      id: nextId++,
      playerId: playerId | 0,
      q: hex.q | 0,
      r: hex.r | 0
    });
    markers.push(m);
    syncContested();
    return m;
  }

  /**
   * Move an existing marker to a new hex. Returns false if marker unknown or target invalid.
   * @param {Marker} marker
   * @param {Axial} to
   * @returns {boolean}
   */
  function moveMarker(marker, to) {
    if (!marker || markers.indexOf(marker) < 0) return false;
    if (!to || typeof to.q !== 'number' || typeof to.r !== 'number') return false;
    const cell = map.get(to.q, to.r);
    if (!cell) return false;
    marker.q = to.q | 0;
    marker.r = to.r | 0;
    syncContested();
    return true;
  }

  /**
   * Remove a marker. Returns false if not found.
   * @param {Marker} marker
   * @returns {boolean}
   */
  function removeMarker(marker) {
    const i = markers.indexOf(marker);
    if (i < 0) return false;
    markers.splice(i, 1);
    syncContested();
    return true;
  }

  /**
   * List all markers on a given hex (any player).
   * @param {number} q
   * @param {number} r
   * @returns {Marker[]}
   */
  function listOnHex(q, r) {
    return markers.filter(m => m.q === q && m.r === r);
  }

  /**
   * List markers belonging to one player.
   * @param {number} playerId
   * @returns {Marker[]}
   */
  function listByPlayer(playerId) {
    return markers.filter(m => m.playerId === playerId);
  }

  /**
   * Axial coords of every currently contested hex.
   * @returns {Axial[]}
   */
  function contestedHexes() {
    const out = [];
    for (const cell of map.list) {
      if (cell.contested) out.push({ q: cell.q, r: cell.r });
    }
    return out;
  }

  /**
   * Snapshot of all markers (read-only view of the array).
   * @returns {Marker[]}
   */
  function all() {
    return markers.slice();
  }

  return {
    createMarker,
    moveMarker,
    removeMarker,
    listOnHex,
    listByPlayer,
    contestedHexes,
    all,
    syncContested
  };
}

/**
 * Convenience re-exports of the factory for callers that only need the API shape.
 */
export { createMarkerSystem as createMarkers };
