// ปุ่มควบคุมบนจอสัมผัส (วางตำแหน่งแบบเกมฟุตบอลมือถือ) และคีย์บอร์ด
const LABELS = {
  attack: { a: ['ทะลุ', 'Through'], b: ['ยิง', 'Shoot'], c: ['ส่ง', 'Pass'], d: ['เร่ง', 'Dash'] },
  defend: { a: ['บีบ', 'Pressure'], b: ['สกัด', 'Tackle'], c: ['สลับ', 'Switch'], d: ['เร่ง', 'Dash'] },
};
const KIND = { attack: { a: 'through', b: 'shoot', c: 'pass', d: 'dash' }, defend: { a: 'press', b: 'tackle', c: 'switch', d: 'dash' } };
const KEYS = { KeyL: 'a', KeyK: 'b', KeyJ: 'c', Space: 'd', ShiftLeft: 'd', ShiftRight: 'd' };

export class Controls {
  constructor(root) {
    this.root = root;
    root.innerHTML = `
      <div class="joyzone"><div class="joy"><div class="knob"></div></div></div>
      <div class="pad">${['a', 'b', 'c', 'd'].map((k) => `<div class="pbtn ${k}" data-b="${k}"><span class="up">▲</span><span class="lf">◀</span><b></b><small></small><span class="rt">▶</span><span class="dn">▼</span></div>`).join('')}</div>`;
    this.zone = root.querySelector('.joyzone');
    this.joy = root.querySelector('.joy');
    this.knob = root.querySelector('.knob');
    this.jx = 0; this.jy = 0; this.mu = false; this.seq = 0; this.acts = [];
    this.held = new Map(); this.keys = new Set(); this.mode = null; this.lastTap = 0; this.joyId = null;
    this.setMode('attack');
    this.bindJoy();
    for (const el of root.querySelectorAll('.pbtn')) {
      const b = el.dataset.b;
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.setPointerCapture?.(e.pointerId); this.down(b, e.clientY, e.clientX); });
      el.addEventListener('pointerup', (e) => { e.preventDefault(); this.up(b, e.clientY, e.clientX); });
      el.addEventListener('pointercancel', () => this.up(b, null, null, true));
    }
    this.kd = (e) => {
      if (e.target.tagName === 'INPUT') return;
      this.keys.add(e.code);
      if (KEYS[e.code]) { e.preventDefault(); if (!e.repeat) this.down(KEYS[e.code]); }
      if (e.code === 'KeyM' && this.held.has('a')) this.mu = true;
    };
    this.ku = (e) => { this.keys.delete(e.code); if (KEYS[e.code]) this.up(KEYS[e.code]); };
    this.blur = () => { this.keys.clear(); for (const b of [...this.held.keys()]) this.up(b, null, null, true); this.joyEnd(); };
    window.addEventListener('keydown', this.kd);
    window.addEventListener('keyup', this.ku);
    window.addEventListener('blur', this.blur);
  }
  setMode(mode) {
    if (mode === this.mode) return;
    this.mode = mode;
    for (const el of this.root.querySelectorAll('.pbtn')) {
      const [th, en] = LABELS[mode][el.dataset.b];
      el.querySelector('b').textContent = th; el.querySelector('small').textContent = en;
    }
  }
  bindJoy() {
    const z = this.zone;
    const move = (e) => {
      const r = this.joy.getBoundingClientRect(), R = r.width * .34;
      let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      if (d > R) { dx *= R / d; dy *= R / d; }
      this.knob.style.transform = `translate(${dx}px, ${dy}px)`;
      const m = Math.min(1, d / R);
      if (m < .16 || !d) { this.jx = this.jy = 0; } else { this.jx = dx / R; this.jy = -dy / R; }
    };
    z.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.joyId != null) return;
      this.joyId = e.pointerId; z.setPointerCapture?.(e.pointerId);
      const now = performance.now();
      if (now - this.lastTap < 380 && this.held.has('a') && this.mode === 'defend') this.mu = true;
      this.lastTap = now;
      this.joy.style.transform = '';
      const r = this.joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      if (Math.hypot(e.clientX - cx, e.clientY - cy) > r.width * .55) this.joy.style.transform = `translate(${e.clientX - cx}px, ${e.clientY - cy}px)`;
      move(e);
    });
    z.addEventListener('pointermove', (e) => { if (e.pointerId === this.joyId) move(e); });
    const end = (e) => { if (e.pointerId === this.joyId) this.joyEnd(); };
    z.addEventListener('pointerup', end);
    z.addEventListener('pointercancel', end);
  }
  joyEnd() { this.joyId = null; this.jx = this.jy = 0; this.knob.style.transform = ''; this.joy.style.transform = ''; }
  down(b, y = null, x = null) {
    if (this.held.has(b)) return;
    const kind = KIND[this.mode][b];
    this.held.set(b, { kind, t: performance.now(), y, x });
    this.root.querySelector('.pbtn.' + b).classList.add('on');
    if (kind === 'tackle' || kind === 'switch') this.push(kind, 0, false);
  }
  up(b, y = null, x = null, cancel = false) {
    const h = this.held.get(b);
    if (!h) return;
    this.held.delete(b);
    this.root.querySelector('.pbtn.' + b).classList.remove('on');
    if (h.kind === 'press') this.mu = false;
    if (!cancel && (h.kind === 'pass' || h.kind === 'shoot' || h.kind === 'through')) {
      const sw = h.y != null && y != null && h.y - y > 34;
      this.push(h.kind, Math.min(1, (performance.now() - h.t) / 850), sw);
    }
  }
  push(k, pw, sw) { this.acts.push({ n: ++this.seq, k, pw: Math.round(pw * 100) / 100, sw, at: performance.now() }); }
  has(kind) { for (const h of this.held.values()) if (h.kind === kind) return true; return false; }
  charge() {
    for (const h of this.held.values()) if (h.kind === 'pass' || h.kind === 'shoot' || h.kind === 'through') return { kind: h.kind, v: Math.min(1, (performance.now() - h.t) / 850) };
    return null;
  }
  stick() {
    let x = this.jx, y = this.jy;
    const k = this.keys;
    if (k.has('ArrowLeft') || k.has('KeyA')) x -= 1;
    if (k.has('ArrowRight') || k.has('KeyD')) x += 1;
    if (k.has('ArrowUp') || k.has('KeyW')) y += 1;
    if (k.has('ArrowDown') || k.has('KeyS')) y -= 1;
    const m = Math.hypot(x, y);
    return m > 1 ? [x / m, y / m] : [x, y];
  }
  // คำสั่งย้อนหลัง 1 วินาที ส่งซ้ำได้ ฝั่งรับจะทำครั้งเดียวตามหมายเลข
  recent() { const now = performance.now(); this.acts = this.acts.filter((a) => now - a.at < 1000); return this.acts.map(({ n, k, pw, sw }) => ({ n, k, pw, sw })); }
  destroy() {
    window.removeEventListener('keydown', this.kd);
    window.removeEventListener('keyup', this.ku);
    window.removeEventListener('blur', this.blur);
    this.root.innerHTML = '';
  }
}
