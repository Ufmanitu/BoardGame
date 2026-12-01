// Bemenet: billentyűzet + Gamepad API, két játékos, konfigurálható kiosztás.
// Tengely: x− = bal (A), x+ = jobb (D), y− = fel (W), y+ = le (S).

export const ACTIONS = ['up', 'down', 'left', 'right', 'interact', 'ability1', 'ability2', 'menu'];

export const DEFAULT_KEYS = [
  { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD', interact: 'KeyF', ability1: 'KeyG', ability2: 'KeyH', menu: 'KeyQ' },
  { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', interact: 'Comma', ability1: 'Period', ability2: 'Slash', menu: 'Semicolon' },
];

// Standard gamepad mapping. interact = A, ability1 = X, ability2 = B, menu = Start.
export const DEFAULT_PAD = { interact: 0, ability1: 2, ability2: 1, menu: 9 };
export const DEADZONE = 0.3;

export class Input {
  constructor(target, gamepads = null) {
    this.keys = JSON.parse(JSON.stringify(DEFAULT_KEYS));
    this.pad = { ...DEFAULT_PAD };
    this.down = new Set();
    this.players = [this._blank(), this._blank()];
    this.prev = [this._blank(), this._blank()];
    this.gamepads = gamepads;
    this._rebuildBlock();
    const tgt = target !== undefined ? target : (typeof window !== 'undefined' ? window : null);
    if (!tgt || !tgt.addEventListener) return;
    tgt.addEventListener('keydown', (e) => {
      if (this.block.has(e.code) && e.preventDefault) e.preventDefault();
      this.down.add(e.code);
    });
    tgt.addEventListener('keyup', (e) => this.down.delete(e.code));
    tgt.addEventListener('blur', () => this.down.clear());
  }

  _blank() {
    return {
      x: 0, y: 0, interact: false, ability1: false, ability2: false, menu: false,
      interactPressed: false, ability1Pressed: false, ability2Pressed: false, menuPressed: false,
    };
  }

  _rebuildBlock() {
    this.block = new Set();
    this.keys.forEach((k) => Object.values(k).forEach((c) => this.block.add(c)));
  }

  setKeys(player, map) {
    Object.assign(this.keys[player], map);
    this._rebuildBlock();
  }

  setPadButtons(map) {
    Object.assign(this.pad, map);
  }

  _pads() {
    if (typeof this.gamepads === 'function') return this.gamepads() || [];
    if (this.gamepads) return this.gamepads;
    if (typeof navigator !== 'undefined' && navigator.getGamepads) return navigator.getGamepads() || [];
    return [];
  }

  update() {
    const pads = this._pads();
    for (let p = 0; p < 2; p++) {
      const st = this.players[p];
      this.prev[p] = { ...st };
      const k = this.keys[p];
      let x = (this.down.has(k.right) ? 1 : 0) - (this.down.has(k.left) ? 1 : 0);
      let y = (this.down.has(k.down) ? 1 : 0) - (this.down.has(k.up) ? 1 : 0);
      const btn = {
        interact: this.down.has(k.interact),
        ability1: this.down.has(k.ability1),
        ability2: this.down.has(k.ability2),
        menu: this.down.has(k.menu),
      };
      const gp = pads[p];
      if (gp) {
        let ax = gp.axes && gp.axes[0] ? gp.axes[0] : 0;
        let ay = gp.axes && gp.axes[1] ? gp.axes[1] : 0;
        if (Math.abs(ax) < DEADZONE) ax = 0;
        if (Math.abs(ay) < DEADZONE) ay = 0;
        const b = (i) => !!(gp.buttons && gp.buttons[i] && gp.buttons[i].pressed);
        if (b(14)) ax = -1;
        if (b(15)) ax = 1;
        if (b(12)) ay = -1;
        if (b(13)) ay = 1;
        if (ax !== 0) x = ax;
        if (ay !== 0) y = ay;
        for (const a of ['interact', 'ability1', 'ability2', 'menu']) btn[a] = btn[a] || b(this.pad[a]);
      }
      const len = Math.hypot(x, y);
      if (len > 1) { x /= len; y /= len; }
      st.x = x;
      st.y = y;
      for (const a of ['interact', 'ability1', 'ability2', 'menu']) {
        st[a] = btn[a];
        st[a + 'Pressed'] = btn[a] && !this.prev[p][a];
      }
    }
  }

  get(player) {
    return this.players[player];
  }
}
