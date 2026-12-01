// main.js – fix 60 Hz + rAF render. S003: hex greybox + pan
import { VERSION, VERSION_DATE } from './version.js';
import { createScreen, VIRTUAL_W, VIRTUAL_H } from './core-screen.js';
import { Input } from './core-input.js';
import { initDebug, createFps, t } from './core-debug.js';
import { createCamera, drawHexGrid, panCamera } from './render-hex.js';

const STEP = 1 / 60;
const MAX_FRAME = 0.25;
const MAX_STEPS = 8;

const canvas = document.getElementById('game');
const screen = createScreen(canvas);
const input = new Input();
const fps = createFps();
const cam = createCamera(VIRTUAL_W, VIRTUAL_H);

initDebug();

let acc = 0;
let last = performance.now() / 1000;

function update(dt) {
  // pan: P1 WASD mozgatja a kamerát (greybox teszt)
  const p = input.get(0);
  const speed = 200 * dt;
  if (p.x || p.y) panCamera(cam, p.x * speed, p.y * speed);
}

function render() {
  const ctx = screen.ctx;
  ctx.fillStyle = '#0a120e';
  ctx.fillRect(0, 0, VIRTUAL_W, VIRTUAL_H);

  drawHexGrid(ctx, cam, 2);

  // verzió + FPS
  ctx.fillStyle = '#8f8';
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(VERSION + ' ' + VERSION_DATE, 8, 18);
  ctx.textAlign = 'right';
  ctx.fillText(fps.value + ' fps', VIRTUAL_W - 8, 18);
}

function frame(nowMs) {
  const now = nowMs / 1000;
  let dt = now - last;
  last = now;
  if (dt > MAX_FRAME) dt = MAX_FRAME;
  acc += dt;
  let steps = 0;
  while (acc >= STEP && steps < MAX_STEPS) {
    input.update();
    update(STEP);
    acc -= STEP;
    steps++;
  }
  fps.sample(dt);
  render();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
