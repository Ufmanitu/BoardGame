// core-input.js – 2 játékos billentyű + gamepad
export const DEADZONE = 0.3;

export const ACTIONS = ['interact', 'ability1', 'ability2', 'menu'];

export const DEFAULT_KEYS = [
  { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD', interact: 'KeyF', ability1: 'KeyG', ability2: 'KeyH', menu: 'KeyQ' },
  { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', interact: 'Comma', ability1: 'Period', ability2: 'Slash', menu: 'Semicolon' },
];

export const DEFAULT_PAD = { interact: 0, ability1: 2, ability2: 1, menu: 9 };

/**
 * @param {EventTarget} [target=window]
 * @param {() => (Gamepad|null)[]} [gamepads]
 */
export function Input(target = window, gamepads = () => navigator.getGamepads ? Array.from(navigator.getGamepads()) : []) {
  this._keys = [{}, {}];
  this._prev = [{}, {}];
  this._maps = [Object.assign({}, DEFAULT_KEYS[0]), Object.assign({}, DEFAULT_KEYS[1])];
  this._padMap = Object.assign({}, DEFAULT_PAD);
  this._target = target;
  this._gamepads = gamepads;
  this._down = new Set();

  const onKey = (e, down) => {
    if (down) this._down.add(e.code);
    else this._down.delete(e.code);
    e.preventDefault?.();
  };
  target.addEventListener('keydown', (e) => onKey(e, true));
  target.addEventListener('keyup', (e) => onKey(e, false));
}

Input.prototype.setKeys = function (p, map) {
  Object.assign(this._maps[p], map);
};

Input.prototype.setPadButtons = function (map) {
  Object.assign(this._padMap, map);
};

Input.prototype.update = function () {
  for (let p = 0; p < 2; p++) {
    this._prev[p] = Object.assign({}, this._keys[p]);
    const m = this._maps[p];
    let x = 0, y = 0;
    if (this._down.has(m.left)) x -= 1;
    if (this._down.has(m.right)) x += 1;
    if (this._down.has(m.up)) y -= 1;
    if (this._down.has(m.down)) y += 1;
    // ellentétes kiolt már a fentiekkel
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }

    const gp = this._gamepads()[p];
    if (gp) {
      let gx = gp.axes[0] || 0;
      let gy = gp.axes[1] || 0;
      if (Math.abs(gx) < DEADZONE) gx = 0;
      if (Math.abs(gy) < DEADZONE) gy = 0;
      if (gx !== 0 || gy !== 0) {
        x = gx;
        y = gy;
        const l = Math.hypot(x, y);
        if (l > 1) { x /= l; y /= l; }
      }
    }

    const k = this._keys[p];
    k.x = x;
    k.y = y;
    k.interact = this._down.has(m.interact) || !!(gp && gp.buttons[this._padMap.interact]?.pressed);
    k.ability1 = this._down.has(m.ability1) || !!(gp && gp.buttons[this._padMap.ability1]?.pressed);
    k.ability2 = this._down.has(m.ability2) || !!(gp && gp.buttons[this._padMap.ability2]?.pressed);
    k.menu = this._down.has(m.menu) || !!(gp && gp.buttons[this._padMap.menu]?.pressed);
    k.interactPressed = k.interact && !this._prev[p].interact;
    k.ability1Pressed = k.ability1 && !this._prev[p].ability1;
    k.ability2Pressed = k.ability2 && !this._prev[p].ability2;
    k.menuPressed = k.menu && !this._prev[p].menu;
  }
};

Input.prototype.get = function (p) {
  return this._keys[p] || { x: 0, y: 0, interact: false, ability1: false, ability2: false, menu: false, interactPressed: false, ability1Pressed: false, ability2Pressed: false, menuPressed: false };
};
