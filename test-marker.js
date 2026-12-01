/**
 * test-marker.js – unit tests for game-marker.js (S006)
 */

import { createMap, validateMap } from './board-map.js';
import { createMarkerSystem } from './game-marker.js';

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
  const map = createMap(42);
  assert(validateMap(map), 'map valid');

  const sys = createMarkerSystem(map);

  // empty
  assert(sys.all().length === 0, 'starts empty');
  assert(sys.contestedHexes().length === 0, 'no contested initially');
  assert(sys.listOnHex(0, 0).length === 0, 'listOnHex empty');

  // create
  const m0 = sys.createMarker(0, { q: 0, r: 0 });
  assert(m0.playerId === 0 && m0.q === 0 && m0.r === 0, 'marker0 fields');
  assert(typeof m0.id === 'number' && m0.id > 0, 'marker has id');
  assert(sys.all().length === 1, 'one marker');
  assert(sys.listOnHex(0, 0).length === 1, 'listOnHex after create');
  assert(sys.listByPlayer(0).length === 1, 'listByPlayer');
  assert(sys.listByPlayer(1).length === 0, 'other player empty');
  assert(!map.isContested(0, 0), 'single marker → not contested');

  // second player same hex → contested
  const m1 = sys.createMarker(1, { q: 0, r: 0 });
  assert(sys.listOnHex(0, 0).length === 2, 'two markers on center');
  assert(map.isContested(0, 0) === true, 'two players → contested');
  const cont = sys.contestedHexes();
  assert(cont.length === 1 && cont[0].q === 0 && cont[0].r === 0, 'contestedHexes lists center');

  // move one away → uncontested
  const ok = sys.moveMarker(m1, { q: 1, r: 0 });
  assert(ok === true, 'move succeeds');
  assert(m1.q === 1 && m1.r === 0, 'marker coords updated');
  assert(sys.listOnHex(0, 0).length === 1, 'center has one again');
  assert(sys.listOnHex(1, 0).length === 1, 'target has the moved');
  assert(map.isContested(0, 0) === false, 'center uncontested after move');
  assert(map.isContested(1, 0) === false, 'target single → not contested');
  assert(sys.contestedHexes().length === 0, 'no contested after move');

  // move back → contested again
  sys.moveMarker(m1, { q: 0, r: 0 });
  assert(map.isContested(0, 0) === true, 'contested again');

  // same player two markers → still not contested
  const m0b = sys.createMarker(0, { q: 1, r: -1 });
  assert(map.isContested(1, -1) === false, 'same-player stack not contested');
  sys.createMarker(0, { q: 1, r: -1 });
  assert(map.isContested(1, -1) === false, 'two same player still not contested');

  // invalid create
  let threw = false;
  try {
    sys.createMarker(0, { q: 99, r: 99 });
  } catch (e) {
    threw = true;
  }
  assert(threw, 'create on invalid hex throws');

  // move invalid
  assert(sys.moveMarker(m0, { q: 99, r: 0 }) === false, 'move to invalid returns false');
  assert(sys.moveMarker({ id: -1, playerId: 0, q: 0, r: 0 }, { q: 0, r: 0 }) === false, 'unknown marker move false');

  // remove
  const before = sys.all().length;
  assert(sys.removeMarker(m1) === true, 'remove true');
  assert(sys.all().length === before - 1, 'count decreased');
  assert(map.isContested(0, 0) === false, 'after remove of other player → uncontested');
  assert(sys.removeMarker(m1) === false, 'second remove false');

  // deterministic ids increase
  const a = sys.createMarker(0, { q: 2, r: 0 });
  const b = sys.createMarker(1, { q: 2, r: -1 });
  assert(b.id > a.id, 'ids increase');

  console.log(`test-marker: ${passed} passed, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

run();
