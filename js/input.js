// ============================================================
// KNIGHTFALL: THE IRON KINGDOM - input.js
// Turns keyboard + mouse events into simple game "actions"
// ('left', 'right', 'jump', 'shoot', ...).
// ============================================================

const Input = {
  _down: {},    // action -> currently held?
  _pressed: {}, // action -> went down this frame? (cleared each frame)

  // Physical keys (KeyboardEvent.code) -> action names
  KEYMAP: {
    KeyA: 'left',  ArrowLeft: 'left',
    KeyD: 'right', ArrowRight: 'right',
    Space: 'jump', KeyW: 'jump', ArrowUp: 'jump',
    KeyJ: 'shoot',
    Enter: 'confirm',
    KeyR: 'restart',
    KeyM: 'menu',
    KeyP: 'music',
  },

  init(canvas) {
    window.addEventListener('keydown', (e) => {
      const action = this.KEYMAP[e.code];
      if (!action) return;
      // stop Space / arrow keys from scrolling the page
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
      if (!this._down[action]) this._pressed[action] = true; // ignore auto-repeat
      this._down[action] = true;
    });

    window.addEventListener('keyup', (e) => {
      const action = this.KEYMAP[e.code];
      if (action) this._down[action] = false;
    });

    // Left mouse button shoots (only when clicking the canvas itself)
    canvas.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      if (!this._down.shoot) this._pressed.shoot = true;
      this._down.shoot = true;
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this._down.shoot = false;
    });

    // Avoid "stuck keys" when the window loses focus
    window.addEventListener('blur', () => this.clear());
  },

  isDown(action) { return !!this._down[action]; },
  justPressed(action) { return !!this._pressed[action]; },

  // Called at the end of every frame by the game loop
  endFrame() { this._pressed = {}; },
  clear() { this._down = {}; this._pressed = {}; },
};
