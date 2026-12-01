/**
 * test-map.js – unit tests for board-map.js (S005)
 * Run via: node --experimental-vm-modules test-map.js   (or import from test-index)
 */

import { createMap, validateMap, hexesInRadius2, terrainCounts } from './board-map.js';
import { TERRAIN_IDS, validateTerrainTable } from './data-terrain.js';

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
  assert(validateTerrainTable(), 'terrain table valid');

  // radius-2 layout
  const coords = hexesInRadius2();
  assert(coords.length === 19, '19 hexes in radius 2');
  const hasCenter = coords.some(c => c.q === 0 && c.r === 0);
  assert(hasCenter, 'center (0,0) present');

  // createMap
  const map = createMap(42);
  assert(validateMap(map), 'validateMap(createMap(42))');
  assert(map.seed === 42, 'seed stored');
  assert(map.radius === 2, 'radius 2');
  assert(map.list.length === 19, 'list length 19');
  assert(map.cells.size === 19, 'cells size 19');

  // all cells start uncontested
  let anyContested = false;
  for (const c of map.list) {
    if (c.contested) anyContested = true;
  }
  assert(!anyContested, 'all contested=false initially');

  // terrain assignment covers all types
  const counts = terrainCounts(map);
  let total = 0;
  for (const id of TERRAIN_IDS) {
    assert(counts[id] >= 1, `at least one ${id}`);
    total += counts[id];
  }
  assert(total === 19, 'terrain counts sum to 19');
  assert(counts.forest === 4 && counts.flower === 4 && counts.river === 4 &&
         counts.marsh === 4 && counts.open === 3, 'expected bag counts');

  // get / key
  const center = map.get(0, 0);
  assert(!!center, 'get(0,0) exists');
  assert(center.key === '0,0', 'center key');
  assert(map.key(1, -1) === '1,-1', 'key helper');

  // neighbors of center = 6
  const n0 = map.neighbors(0, 0);
  assert(n0.length === 6, 'center has 6 neighbors');
  for (const n of n0) {
    assert(map.cells.has(n.key), 'neighbor is on map');
  }

  // edge cell has fewer neighbors
  const edge = map.get(2, 0);
  assert(!!edge, 'edge (2,0) exists');
  const nEdge = map.neighbors(2, 0);
  assert(nEdge.length === 3, 'edge (2,0) has 3 neighbors');

  // setContested / isContested
  map.setContested(0, 0, true);
  assert(map.isContested(0, 0) === true, 'setContested true');
  assert(center.contested === true, 'cell.contested mutated');
  map.setContested(0, 0, false);
  assert(map.isContested(0, 0) === false, 'setContested false');

  // deterministic: same seed → same terrains
  const map2 = createMap(42);
  let same = true;
  for (let i = 0; i < map.list.length; i++) {
    if (map.list[i].terrain !== map2.list[i].terrain ||
        map.list[i].q !== map2.list[i].q ||
        map.list[i].r !== map2.list[i].r) {
      same = false;
      break;
    }
  }
  assert(same, 'same seed → identical layout & terrain');

  // different seed → different (with high probability)
  const map3 = createMap(99);
  let diff = false;
  for (let i = 0; i < map.list.length; i++) {
    if (map.list[i].terrain !== map3.list[i].terrain) {
      diff = true;
      break;
    }
  }
  assert(diff, 'different seed yields different terrain assignment');

  // out-of-range get
  assert(map.get(3, 0) === undefined, 'get outside radius → undefined');
  assert(map.isContested(3, 0) === false, 'isContested outside → false');

  console.log(`test-map: ${passed} passed, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

run();
