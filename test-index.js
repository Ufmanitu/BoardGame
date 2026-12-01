// Minimális tesztfutó (böngésző és Node).
import { computeScale, VIRTUAL_W, VIRTUAL_H } from './core-screen.js';
import { Input, DEADZONE } from './core-input.js';
import { t, setLang, getLang, createFps } from './core-debug.js';

const FILES = ['./test-hex.js'];
const tests = [];

export function test(name, fn) { tests.push({ name, fn }); }

export function assert(cond, msg = 'assert') {
  if (!cond) throw new Error(msg);
}
export function eq(a, b, msg = '') {
  if (a !== b) throw new Error((msg ? msg + ' ' : '') + 'várt: ' + b + ', kapott: ' + a);
}
export function near(a, b, eps = 1e-6, msg = '') {
  if (!(Math.abs(a - b) <= eps)) throw new Error((msg ? msg + ' ' : '') + 'várt: ' + b + '±' + eps + ', kapott: ' + a);
}

function mockTarget() {
  const ls = {};
  return {
    addEventListener(type, fn) { (ls[type] ||= []).push(fn); },
    emit(type, e) { (ls[type] || []).forEach((fn) => fn(e)); },
  };
}

test('screen: virtuális felbontás 1280x720', () => {
  eq(VIRTUAL_W, 1280);
  eq(VIRTUAL_H, 720);
});

test('screen: egész számú skála, minimum 1', () => {
  eq(computeScale(2560, 1440), 2);
  eq(computeScale(3840, 2160), 3);
  eq(computeScale(1280, 720), 1);
  eq(computeScale(1920, 1080), 1);
  eq(computeScale(100, 80), 1);
});

test('input: A balra, D jobbra, W fel, S le', () => {
  const tgt = mockTarget();
  const input = new Input(tgt);
  tgt.emit('keydown', { code: 'KeyA', preventDefault() {} });
  input.update();
  eq(input.get(0).x, -1);
  eq(input.get(0).y, 0);
  tgt.emit('keyup', { code: 'KeyA' });
  tgt.emit('keydown', { code: 'KeyD', preventDefault() {} });
  input.update();
  eq(input.get(0).x, 1);
  tgt.emit('keyup', { code: 'KeyD' });
  tgt.emit('keydown', { code: 'KeyW', preventDefault() {} });
  input.update();
  eq(input.get(0).y, -1);
  tgt.emit('keyup', { code: 'KeyW' });
  tgt.emit('keydown', { code: 'KeyS', preventDefault() {} });
  input.update();
  eq(input.get(0).y, 1);
});

test('input: ellentétes tengely kiolt, átló normalizált', () => {
  const tgt = mockTarget();
  const input = new Input(tgt);
  tgt.emit('keydown', { code: 'KeyA', preventDefault() {} });
  tgt.emit('keydown', { code: 'KeyD', preventDefault() {} });
  input.update();
  eq(input.get(0).x, 0);
  tgt.emit('keyup', { code: 'KeyA' });
  tgt.emit('keydown', { code: 'KeyW', preventDefault() {} });
  input.update();
  near(input.get(0).x, Math.SQRT1_2, 1e-9);
  near(input.get(0).y, -Math.SQRT1_2, 1e-9);
  eq(input.get(1).x, 0);
});

test('input: él (Pressed) csak a lenyomás képkockáján', () => {
  const tgt = mockTarget();
  const input = new Input(tgt);
  tgt.emit('keydown', { code: 'KeyF', preventDefault() {} });
  input.update();
  eq(input.get(0).interact, true);
  eq(input.get(0).interactPressed, true);
  input.update();
  eq(input.get(0).interact, true);
  eq(input.get(0).interactPressed, false);
});

test('input: P2 nyilak és setKeys', () => {
  const tgt = mockTarget();
  const input = new Input(tgt);
  tgt.emit('keydown', { code: 'ArrowLeft', preventDefault() {} });
  input.update();
  eq(input.get(1).x, -1);
  eq(input.get(0).x, 0);
  input.setKeys(0, { up: 'KeyU' });
  tgt.emit('keydown', { code: 'KeyU', preventDefault() {} });
  input.update();
  eq(input.get(0).y, -1);
});

test('input: gamepad deadzone és gomb', () => {
  const gp = {
    axes: [0.1, -0.95],
    buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
  };
  gp.buttons[0] = { pressed: true };
  const input = new Input(mockTarget(), () => [gp, null]);
  input.update();
  eq(input.get(0).x, 0);
  assert(input.get(0).y < -0.9);
  eq(input.get(0).interact, true);
  eq(DEADZONE, 0.3);
});

test('i18n: hu/en kulcs, ismeretlen kulcs visszaesik', () => {
  setLang('hu');
  eq(t('ui.copy'), 'Másolás');
  setLang('en');
  eq(getLang(), 'en');
  eq(t('ui.copy'), 'Copy');
  eq(t('nincs.ilyen'), 'nincs.ilyen');
  setLang('nope');
  eq(getLang(), 'en');
  setLang('hu');
});

test('fps: 30 minta 1/60-dal ~60', () => {
  const f = createFps();
  eq(f.value, 0);
  for (let i = 0; i < 30; i++) f.sample(1 / 60);
  eq(f.value, 60);
  f.sample(0);
  eq(f.value, 60);
});

export async function runAll() {
  for (const f of FILES) await import(f);
  const results = [];
  for (const item of tests) {
    try {
      await item.fn();
      results.push({ name: item.name, ok: true });
    } catch (e) {
      results.push({ name: item.name, ok: false, err: e && e.message ? e.message : String(e) });
    }
  }
  return results;
}

export function formatResults(results) {
  const fail = results.filter((r) => !r.ok).length;
  const lines = results.map((r) => (r.ok ? 'OK   ' : 'FAIL ') + r.name + (r.ok ? '' : ' -> ' + r.err));
  return { ok: fail === 0, title: (results.length - fail) + '/' + results.length, lines };
}

if (typeof process !== 'undefined' && process.argv && /test-index\.js$/.test(process.argv[1] || '')) {
  runAll().then((r) => {
    const f = formatResults(r);
    console.log(f.lines.join('\n'));
    console.log(f.title);
    process.exit(f.ok ? 0 : 1);
  });
}
