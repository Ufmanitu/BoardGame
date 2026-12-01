import { createScreen, VIRTUAL_W, VIRTUAL_H } from './core-screen.js';
import { Input } from './core-input.js';
import { VERSION, VERSION_DATE } from './version.js';
import { initDebug, createFps, t, getLang } from './core-debug.js';

initDebug();

export const STEP = 1 / 60;
const MAX_FRAME = 0.25;
const MAX_STEPS = 8;

const canvas = document.getElementById('game');
const screen = createScreen(canvas);
const input = new Input();
const fps = createFps();
const ctx = screen.ctx;

let acc = 0;
let last = 0;
let simTime = 0;
let bg = null;

function hash(n) {
  return Math.imul(n ^ (n >>> 16), 0x7feb352d) >>> 0;
}

function makeBackdrop() {
  const c = document.createElement('canvas');
  c.width = VIRTUAL_W;
  c.height = VIRTUAL_H;
  const g = c.getContext('2d');
  g.fillStyle = '#101612';
  g.fillRect(0, 0, VIRTUAL_W, VIRTUAL_H);
  const rad = g.createRadialGradient(640, 300, 40, 640, 360, 820);
  rad.addColorStop(0, 'rgba(48, 78, 58, 0.45)');
  rad.addColorStop(0.55, 'rgba(18, 32, 26, 0.15)');
  rad.addColorStop(1, 'rgba(0, 0, 0, 0.55)');
  g.fillStyle = rad;
  g.fillRect(0, 0, VIRTUAL_W, VIRTUAL_H);
  for (let i = 0; i < 2200; i++) {
    const x = hash(i + 3) % VIRTUAL_W;
    const y = hash(i * 17 + 9) % VIRTUAL_H;
    const k = hash(i * 5) % 5;
    g.fillStyle = k === 0 ? '#1c2c22' : k === 1 ? '#0c1410' : k === 2 ? '#24362c' : '#15201a';
    g.fillRect(x, y, k === 4 ? 2 : 1, k === 4 ? 2 : 1);
  }
  return c;
}

function hexPath(cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + i * (Math.PI / 3);
    const x = Math.round(cx + Math.cos(a) * r);
    const y = Math.round(cy + Math.sin(a) * r);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

const BINDS = [
  { confirm: 'F', a1: 'G', a2: 'H', menu: 'Q' },
  { confirm: ',', a1: '.', a2: '/', menu: ';' },
];

function drawFrame() {
  ctx.strokeStyle = '#cbb892';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, VIRTUAL_W - 36, VIRTUAL_H - 36);
  ctx.strokeStyle = 'rgba(203,184,146,0.35)';
  ctx.strokeRect(24, 24, VIRTUAL_W - 48, VIRTUAL_H - 48);
}

function drawMark(cx, cy, r, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  hexPath(cx, cy, r);
  ctx.stroke();
  ctx.lineWidth = 2;
  hexPath(cx, cy, Math.round(r * 0.62));
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.fillRect(cx - 3, cy - 3, 6, 6);
}

function drawStick(st, x, y) {
  ctx.strokeStyle = '#314038';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, 72, 72);
  ctx.beginPath();
  ctx.moveTo(x + 36, y + 8);
  ctx.lineTo(x + 36, y + 64);
  ctx.moveTo(x + 8, y + 36);
  ctx.lineTo(x + 64, y + 36);
  ctx.stroke();
  const px = Math.round(x + 36 + st.x * 26);
  const py = Math.round(y + 36 + st.y * 26);
  ctx.fillStyle = '#e6dcc8';
  ctx.fillRect(px - 4, py - 4, 8, 8);
}

function lamp(on, x, y, label) {
  ctx.fillStyle = on ? '#e0a045' : '#243028';
  ctx.fillRect(x, y, 10, 10);
  ctx.fillStyle = on ? '#e6dcc8' : '#8d9a86';
  ctx.font = '14px ui-monospace, monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 16, y + 5);
}

function drawPlate(p, st, x, y, accent) {
  ctx.fillStyle = 'rgba(16, 24, 20, 0.88)';
  ctx.fillRect(x, y, 520, 150);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, 520, 150);
  ctx.fillStyle = accent;
  ctx.fillRect(x, y, 8, 150);
  ctx.fillStyle = '#e6dcc8';
  ctx.font = '20px ui-monospace, monospace';
  ctx.textBaseline = 'top';
  ctx.fillText(t(p === 0 ? 'ui.p1' : 'ui.p2'), x + 24, y + 16);
  ctx.fillStyle = '#8d9a86';
  ctx.font = '14px ui-monospace, monospace';
  ctx.fillText(t('ui.hint'), x + 24, y + 46);
  drawStick(st, x + 24, y + 68);
  const b = BINDS[p];
  lamp(st.interact, x + 120, y + 74, b.confirm + '  ' + t('ui.confirm'));
  lamp(st.ability1, x + 120, y + 98, b.a1 + '  ' + t('ui.a1'));
  lamp(st.ability2, x + 300, y + 74, b.a2 + '  ' + t('ui.a2'));
  lamp(st.menu, x + 300, y + 98, b.menu + '  ' + t('ui.menu'));
}

function render() {
  if (!bg) bg = makeBackdrop();
  ctx.drawImage(bg, 0, 0);
  drawFrame();

  const pulse = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(simTime * 1.6));
  ctx.globalAlpha = pulse;
  drawMark(640, 214, 54, '#e0a045');
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#e6dcc8';
  ctx.font = '44px ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(t('ui.title'), 640, 292);
  ctx.fillStyle = '#e0a045';
  ctx.fillRect(470, 348, 340, 3);
  ctx.fillStyle = '#b7c4b4';
  ctx.font = '18px ui-monospace, monospace';
  ctx.fillText(t('ui.tagline'), 640, 364);

  ctx.textAlign = 'left';
  ctx.font = '16px ui-monospace, monospace';
  ctx.fillStyle = '#cbb892';
  ctx.fillText(VERSION + '  ·  ' + VERSION_DATE, 40, 40);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#8d9a86';
  ctx.fillText((fps.value || 0) + ' FPS', VIRTUAL_W - 40, 40);
  ctx.textAlign = 'center';
  ctx.fillText(getLang().toUpperCase() + '   ' + t('ui.lang'), 640, 40);
  ctx.textAlign = 'left';

  drawPlate(0, input.get(0), 80, 470, '#e0a045');
  drawPlate(1, input.get(1), 680, 470, '#3eafa0');
}

function step() {
  input.update();
  simTime += STEP;
}

function frame(now) {
  if (!last) last = now;
  let dt = (now - last) / 1000;
  last = now;
  if (dt > MAX_FRAME) dt = MAX_FRAME;
  acc += dt;
  let n = 0;
  while (acc >= STEP && n < MAX_STEPS) {
    step();
    acc -= STEP;
    n += 1;
  }
  if (n === MAX_STEPS) acc = 0;
  fps.sample(dt);
  render();
  requestAnimationFrame(frame);
}

render();
requestAnimationFrame(frame);
