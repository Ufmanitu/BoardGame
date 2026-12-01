// render-hex.js – hex rács rajzolás (greybox). Kamera pan, egész pixel.
import {
  HEX_SIZE,
  hexToPixel,
  hexCorners,
  hexSpiral,
  hexKey,
} from './board-hex.js';

/** @typedef {{x: number, y: number}} Camera */

/** Placeholder terep színek (greybox) – később data-terrain */
export const TERRAIN_COLORS = {
  open:   '#3a5a40',
  forest: '#1e3a2f',
  flower: '#4a6741',
  river:  '#2c4a6e',
  marsh:  '#3d4a2e',
  default:'#2f4f3a',
};

/**
 * Egész pixelre kerekített világ→képernyő.
 * @param {number} wx
 * @param {number} wy
 * @param {Camera} cam
 * @param {number} scale  (screen scale, de itt 1 a virtuálisban)
 */
export function worldToScreen(wx, wy, cam) {
  return {
    x: Math.floor(wx - cam.x),
    y: Math.floor(wy - cam.y),
  };
}

/**
 * Egy hex kitöltése + körvonal.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} q
 * @param {number} r
 * @param {string} fill
 * @param {Camera} cam
 * @param {number} [size]
 * @param {string} [stroke]
 */
export function drawHex(ctx, q, r, fill, cam, size = HEX_SIZE, stroke = '#1a2a1f') {
  const { x: cx, y: cy } = hexToPixel(q, r, size);
  const s = worldToScreen(cx, cy, cam);
  const pts = hexCorners(s.x, s.y, size);
  ctx.beginPath();
  ctx.moveTo(Math.floor(pts[0].x), Math.floor(pts[0].y));
  for (let i = 1; i < 6; i++) {
    ctx.lineTo(Math.floor(pts[i].x), Math.floor(pts[i].y));
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1;
  ctx.stroke();
}

/**
 * Greybox rács: spiral a közép körül, placeholder színekkel.
 * @param {CanvasRenderingContext2D} ctx
 * @param {Camera} cam
 * @param {number} [radius=2]
 * @param {Map<string,string>|null} [terrainMap]  hexKey → színkulcs
 */
export function drawHexGrid(ctx, cam, radius = 2, terrainMap = null) {
  const cells = hexSpiral(0, 0, radius);
  const keys = Object.keys(TERRAIN_COLORS);
  for (let i = 0; i < cells.length; i++) {
    const { q, r } = cells[i];
    let fill = TERRAIN_COLORS.default;
    if (terrainMap) {
      const k = hexKey(q, r);
      const t = terrainMap.get(k);
      if (t && TERRAIN_COLORS[t]) fill = TERRAIN_COLORS[t];
    } else {
      // placeholder: index alapján váltogat
      fill = TERRAIN_COLORS[keys[i % keys.length]];
    }
    drawHex(ctx, q, r, fill, cam);
  }
}

/**
 * Kamera létrehozása (világ középpont a képernyő közepén).
 * @param {number} viewW
 * @param {number} viewH
 * @returns {Camera}
 */
export function createCamera(viewW = 1280, viewH = 720) {
  // 0,0 hex középpontja a view közepén
  return { x: -viewW / 2, y: -viewH / 2 };
}

/**
 * Kamera pan (világ egységben).
 * @param {Camera} cam
 * @param {number} dx
 * @param {number} dy
 */
export function panCamera(cam, dx, dy) {
  cam.x += dx;
  cam.y += dy;
}
