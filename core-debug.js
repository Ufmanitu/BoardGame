// core-debug.js – i18n, hibák képernyőn, FPS
const TEXTS = {
  hu: {
    'ui.copy': 'Másolás',
    'ui.copied': 'Másolva',
    'debug.error': 'Hiba',
    'debug.report': 'Jelentés',
    'debug.ok': 'OK',
    'debug.fail': 'Hiba',
  },
  en: {
    'ui.copy': 'Copy',
    'ui.copied': 'Copied',
    'debug.error': 'Error',
    'debug.report': 'Report',
    'debug.ok': 'OK',
    'debug.fail': 'Fail',
  },
};

let lang = 'hu';

export function t(key) {
  return (TEXTS[lang] && TEXTS[lang][key]) || (TEXTS.en && TEXTS.en[key]) || key;
}

export function getLang() { return lang; }

export function setLang(l) {
  if (l === 'hu' || l === 'en') lang = l;
  else lang = 'en';
}

export function logError(msg) {
  console.error(msg);
  showReport(t('debug.error'), [String(msg)], false);
}

export function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => {});
  }
  return Promise.resolve();
}

/**
 * Egyszerű overlay jelentés (teszt / hiba).
 * @param {string} title
 * @param {string[]} lines
 * @param {boolean} ok
 */
export function showReport(title, lines, ok) {
  let el = document.getElementById('debug-report');
  if (!el) {
    el = document.createElement('div');
    el.id = 'debug-report';
    el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.85);color:#eee;font:14px monospace;padding:24px;overflow:auto;z-index:9999;';
    document.body.appendChild(el);
  }
  const color = ok ? '#6f6' : '#f66';
  el.innerHTML = `<h2 style="color:${color}">${title}</h2><pre>${lines.join('\n')}</pre>
    <button id="debug-copy">${t('ui.copy')}</button>
    <button id="debug-close">×</button>`;
  document.getElementById('debug-copy').onclick = () => {
    copyText(lines.join('\n'));
  };
  document.getElementById('debug-close').onclick = () => el.remove();
}

export function initDebug() {
  window.addEventListener('error', (e) => logError(e.message || e));
  window.addEventListener('unhandledrejection', (e) => logError(e.reason));
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyL') {
      setLang(lang === 'hu' ? 'en' : 'hu');
    }
  });
}

export function createFps() {
  let value = 0;
  let acc = 0;
  let n = 0;
  return {
    get value() { return value; },
    sample(dt) {
      if (dt <= 0) return;
      acc += dt;
      n++;
      if (acc >= 0.499) {
        value = Math.round(n / acc);
        acc = 0;
        n = 0;
      }
    },
  };
}
