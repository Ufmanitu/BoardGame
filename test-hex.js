// test-hex.js – board-hex pure logic tests
import { test, assert, eq, near } from './test-index.js';
import {
  HEX_SIZE,
  axialToCube,
  cubeToAxial,
  cubeDistance,
  axialDistance,
  AXIAL_DIRS,
  neighbors,
  neighbor,
  cubeRound,
  hexToPixel,
  pixelToHex,
  hexCorners,
  hexKey,
  hexRing,
  hexSpiral,
} from './board-hex.js';

test('hex: axialToCube / cubeToAxial round-trip', () => {
  const a = axialToCube(2, -1);
  eq(a.x + a.y + a.z, 0);
  const back = cubeToAxial(a.x, a.y, a.z);
  eq(back.q, 2);
  eq(back.r, -1);
});

test('hex: cubeDistance és axialDistance', () => {
  eq(cubeDistance({ x: 0, y: 0, z: 0 }, { x: 1, y: -1, z: 0 }), 1);
  eq(axialDistance({ q: 0, r: 0 }, { q: 2, r: -1 }), 2);
  eq(axialDistance({ q: 0, r: 0 }, { q: 0, r: 0 }), 0);
  eq(axialDistance({ q: 1, r: -1 }, { q: -1, r: 1 }), 2);
});

test('hex: 6 szomszéd, mind távolság 1', () => {
  const n = neighbors(0, 0);
  eq(n.length, 6);
  for (const p of n) eq(axialDistance({ q: 0, r: 0 }, p), 1);
  // irányok egyediek
  const keys = new Set(n.map((p) => hexKey(p.q, p.r)));
  eq(keys.size, 6);
});

test('hex: neighbor(dir) ciklus', () => {
  const p0 = { q: 3, r: -2 };
  for (let d = 0; d < 6; d++) {
    const n = neighbor(p0.q, p0.r, d);
    eq(axialDistance(p0, n), 1);
  }
  // 6 lépés ugyanabba az irányba → távolság 6
  let q = 0, r = 0;
  for (let i = 0; i < 6; i++) {
    const n = neighbor(q, r, 0);
    q = n.q; r = n.r;
  }
  eq(axialDistance({ q: 0, r: 0 }, { q, r }), 6);
});

test('hex: cubeRound stabil', () => {
  const c = cubeRound(0.4, -0.3, -0.1);
  eq(c.x + c.y + c.z, 0);
  const c2 = cubeRound(1.6, -0.9, -0.7);
  eq(c2.x + c2.y + c2.z, 0);
});

test('hex: hexToPixel ↔ pixelToHex round-trip (egész axial)', () => {
  const samples = [
    [0, 0], [1, 0], [0, 1], [-1, 1], [2, -1], [-3, 2], [5, -3],
  ];
  for (const [q, r] of samples) {
    const p = hexToPixel(q, r);
    const h = pixelToHex(p.x, p.y);
    eq(h.q, q, 'q ' + q + ',' + r);
    eq(h.r, r, 'r ' + q + ',' + r);
  }
});

test('hex: pixelToHex közelítő pontból is helyes', () => {
  const p = hexToPixel(1, -1);
  const h = pixelToHex(p.x + 3, p.y - 2);
  eq(h.q, 1);
  eq(h.r, -1);
});

test('hex: hexCorners 6 pont, távolság ≈ size', () => {
  const pts = hexCorners(100, 200, HEX_SIZE);
  eq(pts.length, 6);
  for (const pt of pts) {
    const dx = pt.x - 100;
    const dy = pt.y - 200;
    near(Math.hypot(dx, dy), HEX_SIZE, 1e-9);
  }
  // első csúcs (pointy) y kisebb (felül)
  assert(pts[0].y < 200);
});

test('hex: hexKey egyedi', () => {
  eq(hexKey(0, 0), '0,0');
  eq(hexKey(-2, 3), '-2,3');
  assert(hexKey(1, 0) !== hexKey(0, 1));
});

test('hex: hexRing radius 1 = 6 elem', () => {
  const ring = hexRing(0, 0, 1);
  eq(ring.length, 6);
  for (const p of ring) eq(axialDistance({ q: 0, r: 0 }, p), 1);
});

test('hex: hexSpiral radius 2 = 1+6+12 = 19', () => {
  const s = hexSpiral(0, 0, 2);
  eq(s.length, 19);
  const keys = new Set(s.map((p) => hexKey(p.q, p.r)));
  eq(keys.size, 19);
});

test('hex: HEX_SIZE = 48', () => {
  eq(HEX_SIZE, 48);
});
