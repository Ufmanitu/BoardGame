// core-screen.js – virtuális 1280×720, egész skála, pixelated
export const VIRTUAL_W = 1280;
export const VIRTUAL_H = 720;

/**
 * Egész skála ≥1. Kis ablakban CSS-sel törik, buffer nem nő.
 * @param {number} w
 * @param {number} h
 */
export function computeScale(w, h) {
  const sx = Math.floor(w / VIRTUAL_W);
  const sy = Math.floor(h / VIRTUAL_H);
  return Math.max(1, Math.min(sx, sy));
}

/**
 * @param {HTMLCanvasElement} canvas
 * @returns {{canvas, ctx, scale, width, height, resize: () => void}}
 */
export function createScreen(canvas) {
  const ctx = canvas.getContext('2d');
  let scale = 1;
  const screen = {
    canvas,
    ctx,
    scale: 1,
    width: VIRTUAL_W,
    height: VIRTUAL_H,
    resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      scale = computeScale(w, h);
      screen.scale = scale;
      // buffer mindig virtuális
      canvas.width = VIRTUAL_W;
      canvas.height = VIRTUAL_H;
      // CSS méret: skálázott vagy törtszámú ha kisebb
      const cssW = scale * VIRTUAL_W;
      const cssH = scale * VIRTUAL_H;
      if (w < VIRTUAL_W || h < VIRTUAL_H) {
        const fit = Math.min(w / VIRTUAL_W, h / VIRTUAL_H);
        canvas.style.width = Math.floor(VIRTUAL_W * fit) + 'px';
        canvas.style.height = Math.floor(VIRTUAL_H * fit) + 'px';
      } else {
        canvas.style.width = cssW + 'px';
        canvas.style.height = cssH + 'px';
      }
      ctx.imageSmoothingEnabled = false;
    },
  };
  screen.resize();
  window.addEventListener('resize', () => screen.resize());
  return screen;
}
