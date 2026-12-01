// board-hex.js – tiszta hex rács logika (axial / cube). Nincs DOM/canvas.
// Orientáció: pointy-top. HEX_SIZE = középpont → csúcs (px).

export const HEX_SIZE = 48;

/** @typedef {{q: number, r: number}} Axial */
/** @typedef {{x: number, y: number, z: number}} Cube */

/** Axial → cube (x+y+z = 0) */
export function axialToCube(q, r) {
  return { x: q, z: r, y: -q - r };
}

/** Cube → axial */
export function cubeToAxial(x, y, z) {
  return { q: x, r: z };
}

/** Cube távolság (egész) */
export function cubeDistance(a, b) {
  return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y), Math.abs(a.z - b.z));
}

/** Axial távolság */
export function axialDistance(a, b) {
  return cubeDistance(axialToCube(a.q, a.r), axialToCube(b.q, b.r));
}

/** 6 szomszéd irány (pointy-top axial) */
export const AXIAL_DIRS = [
  { q: +1, r:  0 },
  { q: +1, r: -1 },
  { q:  0, r: -1 },
  { q: -1, r:  0 },
  { q: -1, r: +1 },
  { q:  0, r: +1 },
];

/** Szomszédok listája */
export function neighbors(q, r) {
  return AXIAL_DIRS.map((d) => ({ q: q + d.q, r: r + d.r }));
}

/** Egy adott irányú szomszéd (0..5) */
export function neighbor(q, r, dir) {
  const d = AXIAL_DIRS[dir % 6];
  return { q: q + d.q, r: r + d.r };
}

/** Cube kerekítés (pixel→hex) */
export function cubeRound(x, y, z) {
  let rx = Math.round(x);
  let ry = Math.round(y);
  let rz = Math.round(z);
  const dx = Math.abs(rx - x);
  const dy = Math.abs(ry - y);
  const dz = Math.abs(rz - z);
  if (dx > dy && dx > dz) rx = -ry - rz;
  else if (dy > dz) ry = -rx - rz;
  else rz = -rx - ry;
  return { x: rx, y: ry, z: rz };
}

/** Axial → pixel (középpont). Pointy-top. */
export function hexToPixel(q, r, size = HEX_SIZE) {
  const x = size * Math.sqrt(3) * (q + r / 2);
  const y = size * (3 / 2) * r;
  return { x, y };
}

/** Pixel → legközelebbi axial. Pointy-top. */
export function pixelToHex(px, py, size = HEX_SIZE) {
  const q = ((Math.sqrt(3) / 3) * px - (1 / 3) * py) / size;
  const r = ((2 / 3) * py) / size;
  const c = cubeRound(q, -q - r, r);
  return cubeToAxial(c.x, c.y, c.z);
}

/**
 * Hex poligon 6 csúcsa (pixel, középpont + size).
 * Pointy-top: első csúcs felül.
 * @returns {{x:number,y:number}[]}
 */
export function hexCorners(cx, cy, size = HEX_SIZE) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30); // -30° → pointy top
    pts.push({
      x: cx + size * Math.cos(angle),
      y: cy + size * Math.sin(angle),
    });
  }
  return pts;
}

/** Stabil string kulcs map-hez */
export function hexKey(q, r) {
  return q + ',' + r;
}

/** Ring (gyűrű) a közép körül, radius ≥ 1 */
export function hexRing(cq, cr, radius) {
  if (radius <= 0) return [{ q: cq, r: cr }];
  const results = [];
  let q = cq + AXIAL_DIRS[4].q * radius;
  let r = cr + AXIAL_DIRS[4].r * radius;
  for (let side = 0; side < 6; side++) {
    for (let step = 0; step < radius; step++) {
      results.push({ q, r });
      const n = neighbor(q, r, side);
      q = n.q;
      r = n.r;
    }
  }
  return results;
}

/** Spiral / filled disk (0..radius) */
export function hexSpiral(cq, cr, radius) {
  const results = [{ q: cq, r: cr }];
  for (let k = 1; k <= radius; k++) {
    results.push(...hexRing(cq, cr, k));
  }
  return results;
}
