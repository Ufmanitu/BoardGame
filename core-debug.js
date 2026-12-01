// Hibák és teszt-eredmények a képernyőn, másolás gombbal + FPS mérő.
// Felhasználói szövegek HU/EN kulccsal (még nincs külön i18n.js).

export const TEXTS = {
  hu: {
    'ui.title': 'FIGHT FOR SURVIVAL',
    'ui.tagline': 'Két faj. Egy tábla. A túlélés közös.',
    'ui.copy': 'Másolás',
    'ui.copied': 'Másolva',
    'ui.lang': 'L · nyelv',
    'ui.p1': 'P1 · BOROSTYÁN',
    'ui.p2': 'P2 · NÁD',
    'ui.hint': 'WASD / nyilak mozgatják a jelet',
    'ui.confirm': 'megerősít',
    'ui.a1': 'képesség',
    'ui.a2': 'képesség',
    'ui.menu': 'menü',
    'debug.errors': 'Hibák',
  },
  en: {
    'ui.title': 'FIGHT FOR SURVIVAL',
    'ui.tagline': 'Two species. One board. Survival is shared.',
    'ui.copy': 'Copy',
    'ui.copied': 'Copied',
    'ui.lang': 'L · language',
    'ui.p1': 'P1 · AMBER',
    'ui.p2': 'P2 · REED',
    'ui.hint': 'WASD / arrows move the mark',
    'ui.confirm': 'confirm',
    'ui.a1': 'ability',
    'ui.a2': 'ability',
    'ui.menu': 'menu',
    'debug.errors': 'Errors',
  },
};

let lang = 'hu';

export function getLang() { return lang; }

export function setLang(next) {
  if (!TEXTS[next]) return lang;
  lang = next;
  if (btn) btn.textContent = t('ui.copy');
  return lang;
}

export function t(key) {
  const pack = TEXTS[lang] || TEXTS.hu;
  return Object.prototype.hasOwnProperty.call(pack, key) ? pack[key] : key;
}

const errors = [];
let box = null;
let pre = null;
let btn = null;
let titleEl = null;

function ensureBox() {
  if (box || typeof document === 'undefined') return;
  box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:0;right:0;bottom:0;max-height:40%;overflow:auto;' +
    'background:rgba(40,18,12,.94);color:#f3ead7;font:12px ui-monospace,monospace;padding:8px 10px;z-index:9999;display:none;';
  const head = document.createElement('div');
  head.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:4px;font-weight:700;';
  titleEl = document.createElement('span');
  btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = t('ui.copy');
  btn.style.cssText = 'margin-left:auto;font:12px ui-monospace,monospace;background:#e0a045;color:#1a1208;border:0;padding:4px 8px;cursor:pointer;';
  btn.onclick = async () => {
    await copyText(pre.textContent);
    btn.textContent = t('ui.copied');
    setTimeout(() => { btn.textContent = t('ui.copy'); }, 1200);
  };
  head.appendChild(titleEl);
  head.appendChild(btn);
  pre = document.createElement('pre');
  pre.style.cssText = 'margin:0;white-space:pre-wrap;';
  box.appendChild(head);
  box.appendChild(pre);
  document.body.appendChild(box);
}

function setTitle(text) {
  ensureBox();
  if (titleEl) titleEl.textContent = text;
}

export async function copyText(text) {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) { /* fallback */ }
  if (typeof document === 'undefined') return false;
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e2) { /* nincs vágólap */ }
  ta.remove();
  return true;
}

export function logError(msg) {
  errors.push(String(msg));
  ensureBox();
  if (!box) return;
  setTitle(t('debug.errors') + ' (' + errors.length + ')');
  pre.textContent = errors.join('\n');
  box.style.display = 'block';
  box.style.background = 'rgba(60,16,12,.95)';
}

export function showReport(title, lines, ok) {
  ensureBox();
  if (!box) return;
  setTitle(title);
  pre.textContent = lines.join('\n');
  box.style.background = ok ? 'rgba(12,48,32,.96)' : 'rgba(60,16,12,.96)';
  box.style.maxHeight = '100%';
  box.style.top = '0';
  box.style.display = 'block';
}

export function createFps() {
  const m = { value: 0, _acc: 0, _n: 0 };
  m.sample = (dt) => {
    if (!(dt > 0)) return;
    m._n += 1;
    m._acc += dt;
    if (m._acc + 1e-9 >= 0.5) {
      m.value = Math.round(m._n / m._acc);
      m._n = 0;
      m._acc = 0;
    }
  };
  return m;
}

export function initDebug() {
  if (typeof window === 'undefined') return;
  window.addEventListener('error', (e) => {
    logError((e.message || 'error') + ' @ ' + String(e.filename || '').split('/').pop() + ':' + e.lineno + ':' + e.colno);
  });
  window.addEventListener('unhandledrejection', (e) => {
    const r = e.reason;
    logError('Promise: ' + (r && r.stack ? r.stack : r));
  });
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyL' && !e.repeat) setLang(getLang() === 'hu' ? 'en' : 'hu');
  });
}
