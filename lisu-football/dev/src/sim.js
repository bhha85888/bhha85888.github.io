// ตัวจำลองการแข่งขัน (ไม่ยุ่งกับหน้าจอ) เครื่องเจ้าของห้องเป็นคนคำนวณ แล้วส่ง snapshot ให้เครื่องอื่น
import { FORMATS, FORMATIONS, SQUAD } from './data.js';

export const DT = 1 / 60;
export const ANIM = { RUN: 0, KICK: 1, SLIDE: 2, FALL: 3, DIVE: 4, CHEER: 5, JOCKEY: 6, HOLD: 7, STAND: 8 };
const DUR = { 1: .32, 2: .75, 3: 1.0, 4: .95, 8: .35 };
const G = 9.8, R = .11;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const len = Math.hypot;
const rnd = Math.random;
const gauss = () => (rnd() + rnd() + rnd() - 1.5) * 1.15;
const r2 = (v) => Math.round(v * 100) / 100;
const newStats = () => ({ poss: 0, shots: 0, on: 0, off: 0, passes: 0, passOk: 0, tackles: 0, fouls: 0, corners: 0, saves: 0 });

export class Sim {
  constructor(cfg) {
    this.cfg = cfg;
    this.f = FORMATS[cfg.format];
    this.teams = cfg.teams;
    this.halfLen = cfg.halfLen;
    this.wet = cfg.weather === 'rain';
    this.fatigue = cfg.weather === 'hot' ? 1.6 : 1;
    this.fric = this.wet ? 3.3 : 4.6;
    this.skill = { easy: .78, normal: 1, hard: 1.2 }[cfg.difficulty] || 1;
    this.humans = new Map();
    this.ready = new Set();
    this.t = 0; this.phaseT = 0; this.clock = 0; this.half = 1;
    this.score = [0, 0]; this.events = []; this.seq = 1;
    this.stats = [newStats(), newStats()];
    this.used = [new Set(), new Set()]; this.subsDone = [0, 0]; this.pending = [];
    this.ball = { x: 0, y: R, z: 0, vx: 0, vy: 0, vz: 0, owner: -1 };
    this.lastTouch = 0; this.passTarget = -1; this.passFrom = null; this.shot = null; this.set = null; this.so = null;
    this.players = [];
    const n = this.f.n;
    for (let side = 0; side < 2; side++) {
      const team = this.teams[side];
      const form = FORMATIONS[cfg.format][team.formation[cfg.format]];
      for (let slot = 0; slot < n; slot++) {
        const [bx, bz, role] = form[slot];
        this.players.push({ i: this.players.length, side, slot, pid: team.lineup[slot], role, bx, bz, x: 0, z: 0, vx: 0, vz: 0, wx: 0, wz: 0, dir: 0, stam: 1, cap: 1, anim: 0, at: 0, cd: 0, stun: 0, think: rnd() * .4, hold: 0, react: null, run: null, dashing: false, slid: false });
      }
    }
    for (const h of cfg.humans || []) this.addHuman(h.id, h.side);
    if (cfg.mode === 'shootout') this.startShootout(); else this.kickoff(0);
  }

  // ---------- ผู้เล่นจริง ----------
  addHuman(id, side) {
    const c = { id, side, pi: -1, mx: 0, mz: 0, dash: false, press: false, mu: false, last: 0, buffer: null };
    this.humans.set(id, c);
    c.pi = this.freeMate(side);
  }
  removeHuman(id) { this.humans.delete(id); this.ready.delete(id); }
  hasHuman(side) { for (const c of this.humans.values()) if (c.side === side) return true; return false; }
  aiSkill(side) { return this.hasHuman(side) ? 1 : this.skill; }
  ctrlOf(pi) { for (const c of this.humans.values()) if (c.pi === pi) return c; return null; }
  freeMate(side) {
    const b = this.ball;
    const list = this.players.filter((p) => p.side === side && !this.ctrlOf(p.i)).sort((a, z) => (a.slot === 0) - (z.slot === 0) || len(a.x - b.x, a.z - b.z) - len(z.x - b.x, z.z - b.z) || z.slot - a.slot);
    return list.length ? list[0].i : this.players.find((p) => p.side === side).i;
  }
  setInput(id, inp) {
    const c = this.humans.get(id);
    if (!c || !inp) return;
    let mx = +inp.mx || 0, mz = +inp.mz || 0;
    const m = len(mx, mz); if (m > 1) { mx /= m; mz /= m; }
    c.mx = mx; c.mz = mz; c.dash = !!inp.d; c.press = !!inp.p; c.mu = !!inp.mu;
    for (const a of inp.acts || []) if (a && a.n > c.last) { c.last = a.n; this.act(c, a); }
  }
  markReady(id) { this.ready.add(id); }
  allReady() { for (const id of this.humans.keys()) if (!this.ready.has(id)) return false; return true; }

  emit(k, data = {}) { this.events.push({ id: this.seq++, t: r2(this.t), k, ...data }); }
  dirX(side) { return (side === 0 ? 1 : -1) * (this.half === 1 ? 1 : -1); }
  setPhase(ph) { this.ph = ph; this.phaseT = 0; if (ph !== 'play') this.applySubs(); }

  // ---------- วนหลัก ----------
  step() {
    this.t += DT; this.phaseT += DT;
    if (this.events.length && this.events[0].t < this.t - 3) this.events.shift();
    const ph = this.ph;
    if (ph === 'play') { this.clock += DT; this.world(); if (this.ph === 'play') this.checkClock(); }
    else if (ph === 'kickoff' || ph === 'set') this.stepSet();
    else if (ph === 'goal') {
      this.ballPhysics();
      for (const p of this.players) {
        const d = this.dirX(p.side);
        if (p.side === this.scorerSide && p.slot) { const s = this.players[this.scorer]; this.moveTo(p, s.x + Math.sin(p.i * 2) * 2, s.z + Math.cos(p.i * 2) * 2, this.f.speed * .8); p.anim = ANIM.CHEER; }
        else this.moveTo(p, p.x - d * 3, p.z, 1.5);
        this.move(p);
      }
      if (this.phaseT > 2.8) { this.ready.clear(); this.setPhase('replay'); }
    } else if (ph === 'replay') {
      if (this.phaseT > 9 || (this.phaseT > .5 && this.humans.size && this.allReady())) { this.ready.clear(); this.kickoff(this.koSide); }
    } else if (ph === 'halftime') {
      if (this.phaseT > 150 || (this.phaseT > 1 && this.allReady() && (this.humans.size || this.phaseT > 6))) { this.ready.clear(); this.half = 2; this.clock = 0; this.kickoff(1); }
    } else if (ph === 'so_aim' || ph === 'so_fly') this.stepShootout();
    if (ph !== 'play') for (const p of this.players) if (p.anim && DUR[p.anim]) { p.at += ph === 'so_aim' || ph === 'so_fly' || ph === 'goal' ? 0 : DT; if (p.at > DUR[p.anim]) p.anim = 0; }
  }

  checkClock() {
    if (this.clock < this.halfLen) return;
    const b = this.ball, danger = Math.abs(b.x) > this.f.L / 2 - this.f.areaD && b.owner < 0;
    if (danger && this.clock < this.halfLen + 3) return;
    this.emit('whistle', { n: this.half === 1 ? 2 : 3 });
    this.ready.clear();
    if (this.half === 1) this.setPhase('halftime');
    else if (this.cfg.cup && this.score[0] === this.score[1]) this.startShootout();
    else this.setPhase('full');
  }

  world() {
    this.computeRoles();
    for (const p of this.players) {
      const c = this.ctrlOf(p.i);
      p.cd = Math.max(0, p.cd - DT);
      if (p.stun > 0 || p.anim === ANIM.SLIDE || p.anim === ANIM.DIVE) continue;
      if (c) this.humanPlayer(p, c); else this.aiPlayer(p);
    }
    for (const p of this.players) this.move(p);
    this.separate();
    const b = this.ball, px = b.x, py = b.y, pz = b.z;
    this.ballPhysics();
    if (this.checkLines(px, py, pz)) return;
    if (b.owner < 0) this.possession(px, pz); else this.contest();
    const side = b.owner >= 0 ? this.players[b.owner].side : this.players[this.lastTouch].side;
    this.stats[side].poss += DT;
  }

  // ---------- การเคลื่อนที่ ----------
  speedOf(p, dash) {
    const base = dash && p.stam > .06 ? this.f.sprint : this.f.speed;
    const pl = this.teams[p.side].players[p.pid];
    const sk = this.hasHuman(p.side) ? 1 : .9 + this.skill * .1;
    return base * (.72 + .28 * p.stam) * (this.ball.owner === p.i ? .9 : 1) * (1.08 - pl.build * .08) * sk;
  }
  moveTo(p, x, z, max) {
    const dx = x - p.x, dz = z - p.z, d = len(dx, dz);
    if (d < .35) { p.wx = p.wz = 0; return; }
    const s = Math.min(max, d * 3);
    p.wx = (dx / d) * s; p.wz = (dz / d) * s;
  }
  move(p) {
    if (p.anim && DUR[p.anim]) { p.at += DT; if (p.at > DUR[p.anim]) { if (p.anim === ANIM.SLIDE || p.anim === ANIM.DIVE) p.stun = .25; p.anim = 0; } }
    else p.at += DT;
    if (p.anim === ANIM.SLIDE) { p.vx *= 1 - DT * 1.9; p.vz *= 1 - DT * 1.9; this.slideContact(p); }
    else if (p.anim === ANIM.DIVE) { p.vx *= 1 - DT * 1.2; p.vz *= 1 - DT * 1.2; }
    else if (p.stun > 0) { p.stun -= DT; p.vx *= 1 - DT * 6; p.vz *= 1 - DT * 6; }
    else {
      const k = Math.min(1, DT * 8);
      p.vx += (p.wx - p.vx) * k; p.vz += (p.wz - p.vz) * k;
      if (len(p.vx, p.vz) > .6 && p.anim !== ANIM.JOCKEY && p.anim !== ANIM.KICK) p.dir = Math.atan2(p.vx, p.vz);
    }
    p.x = clamp(p.x + p.vx * DT, -this.f.L / 2 - 1.5, this.f.L / 2 + 1.5);
    p.z = clamp(p.z + p.vz * DT, -this.f.W / 2 - 1.5, this.f.W / 2 + 1.5);
    const sp = len(p.vx, p.vz), sprint = p.dashing && sp > this.f.speed * .8 && this.ph === 'play';
    if (this.ph === 'play') {
      p.stam += DT * (sprint ? -.045 * this.fatigue : sp > 2 ? -.002 * this.fatigue : .03);
      p.cap = Math.max(.42, p.cap - (DT * (sprint ? .9 : sp > 2 ? .32 : .05) * this.fatigue) / (this.halfLen * 2));
    }
    p.stam = clamp(p.stam, 0, p.cap);
  }
  separate() {
    const ps = this.players;
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      const a = ps[i], b = ps[j], dx = b.x - a.x, dz = b.z - a.z, d2 = dx * dx + dz * dz;
      if (d2 > .36 || d2 < 1e-6 || a.anim === ANIM.DIVE || b.anim === ANIM.DIVE) continue;
      const d = Math.sqrt(d2), push = (.6 - d) / 2;
      a.x -= (dx / d) * push; a.z -= (dz / d) * push; b.x += (dx / d) * push; b.z += (dz / d) * push;
    }
  }

  // ---------- ลูกบอล ----------
  ballPhysics() {
    const b = this.ball, L2 = this.f.L / 2, gw = this.f.goalW / 2;
    if (b.owner >= 0) {
      const p = this.players[b.owner], fx = Math.sin(p.dir), fz = Math.cos(p.dir), held = p.anim === ANIM.HOLD;
      const sp = len(p.vx, p.vz);
      const lead = held ? .28 : .5 + sp * .035 + (p.dashing && sp > 3 ? Math.abs(Math.sin(this.t * 6)) * .45 : 0);
      const k = Math.min(1, DT * 20);
      b.x += (p.x + fx * lead - b.x) * k; b.z += (p.z + fz * lead - b.z) * k;
      b.y = held ? (this.set?.type === 'throwin' && this.ph === 'set' ? 1.95 : 1.05) : R;
      if (held && this.ph === 'play') b.x = clamp(b.x, -L2 + .05, L2 - .05);
      b.vx = p.vx; b.vz = p.vz; b.vy = 0;
      return;
    }
    const px = b.x;
    b.vy -= G * DT;
    b.x += b.vx * DT; b.y += b.vy * DT; b.z += b.vz * DT;
    if (b.y < R) { b.y = R; if (b.vy < -1.4) { b.vy = -b.vy * (this.wet ? .48 : .56); b.vx *= .86; b.vz *= .86; } else b.vy = 0; }
    if (b.y < R + .02) {
      const s = len(b.vx, b.vz), ns = Math.max(0, s - this.fric * DT);
      if (s > 0) { b.vx *= ns / s; b.vz *= ns / s; }
    } else { const drag = 1 - DT * .12; b.vx *= drag; b.vz *= drag; }
    // เสาและคาน
    if (Math.abs(px) < L2 && Math.abs(b.x) >= L2) {
      const az = Math.abs(b.z), H = this.f.goalH, s = Math.sign(b.x);
      if (Math.abs(az - gw) < .17 && b.y < H + .1) { b.x = s * (L2 - .05); b.vx *= -.55; b.vz += Math.sign(az - gw || 1) * Math.sign(b.z) * 3; this.emit('post'); }
      else if (az < gw && Math.abs(b.y - H) < .15) { b.x = s * (L2 - .05); b.vx *= -.5; b.vy = b.y > H ? 3 : -3; this.emit('post'); }
    }
    // ตาข่าย
    if (this.ph === 'goal' || this.ph === 'so_fly') {
      if (Math.abs(b.x) > L2 + 1.5 && Math.abs(b.z) < gw + .3) { b.x = Math.sign(b.x) * (L2 + 1.5); b.vx *= -.1; b.vz *= .3; }
      if (Math.abs(b.x) > L2 + .2 && Math.abs(px) > L2 && Math.abs(b.z) > gw - .1 && Math.abs(b.z) < gw + .4) { b.z = Math.sign(b.z) * (gw - .1); b.vz *= -.2; }
    }
  }

  checkLines(px, py, pz) {
    const b = this.ball, L2 = this.f.L / 2, W2 = this.f.W / 2, gw = this.f.goalW / 2;
    if (Math.abs(b.x) > L2 + R) {
      const s = Math.sign(b.x);
      const k = b.x !== px && Math.abs(px) < L2 + R ? (s * (L2 + R) - px) / (b.x - px) : 1;
      const z = pz + (b.z - pz) * k, y = py + (b.y - py) * k;
      const att = this.dirX(0) === s ? 0 : 1;
      if (Math.abs(z) < gw && y < this.f.goalH) { this.goal(att); return true; }
      const touch = this.players[this.lastTouch].side;
      this.shot = null;
      if (touch === att) this.setPiece('goalkick', 1 - att, s * (L2 - this.f.areaD * .35), Math.sign(z || 1) * this.f.areaW * .16);
      else { this.stats[att].corners++; this.setPiece('corner', att, s * (L2 - .15), Math.sign(z || 1) * (W2 - .15)); }
      return true;
    }
    if (Math.abs(b.z) > W2 + R) {
      const side = 1 - this.players[this.lastTouch].side;
      this.setPiece('throwin', side, clamp(b.x, -L2 + 1, L2 - 1), Math.sign(b.z) * W2);
      return true;
    }
    return false;
  }

  goal(side) {
    this.score[side]++;
    let s = this.players[this.lastTouch];
    const own = s.side !== side;
    if (!own) this.scorer = s.i; else this.scorer = this.players.find((p) => p.side === side && p.slot === this.f.n - 1).i;
    this.scorerSide = side; this.koSide = 1 - side;
    if (!this.shot || this.shot.side !== side) { this.stats[side].shots++; this.stats[side].on++; }
    else if (!this.shot.on) { this.stats[side].off--; this.stats[side].on++; }
    this.shot = null;
    const pl = this.teams[s.side].players[s.pid];
    this.emit('goal', { side, name: pl.name, num: pl.num, own, min: this.minute() });
    this.ball.owner = -1;
    this.setPhase('goal');
  }
  minute() { return Math.min(this.f.clockMin * this.half, Math.floor((this.half - 1 + this.clock / this.halfLen) * this.f.clockMin) + 1); }

  // ---------- การครองบอล ----------
  inOwnArea(p, x = p.x, z = p.z) {
    const d = this.dirX(p.side);
    return x * d < -this.f.L / 2 + this.f.areaD && Math.abs(z) < this.f.areaW / 2;
  }
  possession(px, pz) {
    const b = this.ball;
    let best = null, bd = 9;
    const sx = b.x - px, sz = b.z - pz, sl = sx * sx + sz * sz;
    for (const p of this.players) {
      if (p.cd > 0 || (p.stun > 0 && p.anim !== ANIM.DIVE) || p.anim === ANIM.FALL || p.anim === ANIM.SLIDE) continue;
      const gk = p.slot === 0 && this.inOwnArea(p);
      let reach = gk ? (p.anim === ANIM.DIVE ? 1.3 : .9) : .68;
      if (this.passTarget === p.i) reach = 1.05;
      if (b.y > (gk ? this.f.goalH + .35 : 1.5)) continue;
      const t = sl > 1e-6 ? clamp(((p.x - px) * sx + (p.z - pz) * sz) / sl, 0, 1) : 1;
      const d = len(px + sx * t - p.x, pz + sz * t - p.z);
      if (d < reach && d < bd) { best = p; bd = d; }
    }
    if (!best) return;
    const rel = len(b.vx - best.vx, b.vz - best.vz);
    if (best.slot === 0 && this.inOwnArea(best)) {
      if (rel > 8 && this.shot && this.shot.side !== best.side) {
        this.stats[best.side].saves++; this.emit('save', { side: best.side });
        this.shot = null;
        if (rel > 15 && rnd() < .55) { this.deflect(best, .3, 8); return; }
      }
      this.gain(best);
      return;
    }
    if (rel > 17 && rnd() < .6 && this.passTarget !== best.i) { this.deflect(best, .35, 3); return; }
    this.gain(best);
  }
  deflect(p, keep, side) {
    const b = this.ball;
    b.vx = -b.vx * keep; b.vz = b.vz * keep + (Math.sign(b.z - p.z) || 1) * side * (.5 + rnd()); b.vy = 1.5 + rnd() * 3;
    p.cd = .35; this.lastTouch = p.i; this.passTarget = -1; this.passFrom = null;
    this.emit('kick', { v: 10 });
  }
  gain(p) {
    const b = this.ball;
    b.owner = p.i; this.lastTouch = p.i; this.passTarget = -1; this.shot = null;
    if (this.passFrom) {
      if (this.passFrom.side === p.side && this.passFrom.pi !== p.i) this.stats[p.side].passOk++;
    }
    p.think = .35 + rnd() * .35;
    if (p.slot === 0 && this.inOwnArea(p)) { p.anim = ANIM.HOLD; p.hold = 0; p.dir = Math.atan2(this.dirX(p.side), 0); p.vx = p.vz = 0; }
    this.giveControl(p);
    this.passFrom = null;
  }
  giveControl(p) {
    if (this.ctrlOf(p.i)) return;
    const mine = [...this.humans.values()].filter((c) => c.side === p.side);
    if (!mine.length) return;
    let c = this.passFrom && mine.find((m) => m.id === this.passFrom.by);
    if (!c) {
      mine.sort((a, z) => len(this.players[a.pi].x - p.x, this.players[a.pi].z - p.z) - len(this.players[z.pi].x - p.x, this.players[z.pi].z - p.z));
      c = mine[0];
    }
    c.pi = p.i;
  }
  contest() {
    const b = this.ball, o = this.players[b.owner];
    if (o.anim === ANIM.HOLD) return;
    for (const d of this.players) {
      if (d.side === o.side || d.cd > 0 || d.stun > 0 || d.anim === ANIM.SLIDE || d.anim === ANIM.FALL) continue;
      if (len(d.x - b.x, d.z - b.z) > .95) continue;
      const c = this.ctrlOf(d.i);
      let rate = .8;
      if (d.anim === ANIM.JOCKEY) rate *= 2.3; else if (c?.press) rate *= 1.35;
      if (o.dashing) rate *= 1.5;
      if (Math.sin(o.dir) * (d.x - o.x) + Math.cos(o.dir) * (d.z - o.z) < -.15) rate *= .35;
      rate *= this.aiSkill(d.side) * (1 + (1 - o.stam) * .5);
      if (rnd() < rate * DT) {
        o.cd = .55; o.stun = .14; d.cd = .1;
        this.stats[d.side].tackles++;
        this.gain(d);
        return;
      }
    }
  }
  slideContact(p) {
    if (p.slid) return;
    const b = this.ball, fx = Math.sin(p.dir), fz = Math.cos(p.dir);
    if (b.y < .8 && len(p.x + fx * .5 - b.x, p.z + fz * .5 - b.z) < .9) {
      const o = b.owner >= 0 ? this.players[b.owner] : null;
      if (o && o.side === p.side) return;
      if (o) { if (o.anim === ANIM.HOLD) return; o.cd = .8; o.stun = .45; this.stats[p.side].tackles++; }
      b.owner = -1; b.vx = fx * 8 + gauss() * 2; b.vz = fz * 8 + gauss() * 2; b.vy = 1;
      p.slid = true; p.cd = .35; this.lastTouch = p.i; this.passTarget = -1; this.passFrom = null;
      this.emit('kick', { v: 12 });
      return;
    }
    for (const q of this.players) {
      if (q.side === p.side || q.anim === ANIM.FALL || len(q.x - p.x, q.z - p.z) > .8) continue;
      p.slid = true;
      const behind = Math.sin(q.dir) * (p.x - q.x) + Math.cos(q.dir) * (p.z - q.z) < 0;
      if (b.owner === q.i || behind) this.foul(p, q);
      return;
    }
  }
  foul(p, q) {
    this.stats[p.side].fouls++;
    q.anim = ANIM.FALL; q.at = 0; q.stun = .9;
    this.emit('foul', { side: p.side });
    const L2 = this.f.L / 2;
    if (this.inOwnArea(p, q.x, q.z)) this.setPiece('penalty', q.side, this.dirX(q.side) * (L2 - this.f.spot), 0);
    else this.setPiece('freekick', q.side, clamp(q.x, -L2 + 1, L2 - 1), clamp(q.z, -this.f.W / 2 + 1, this.f.W / 2 - 1));
  }

  // ---------- คำสั่งปุ่ม ----------
  act(c, a) {
    if (this.ph === 'kickoff' || this.ph === 'set') {
      if (c.pi === this.set.taker && this.phaseT > .4 && a.k !== 'switch' && a.k !== 'tackle') this.takeSet(c, a);
      return;
    }
    if (this.ph === 'so_aim') { this.soAct(c, a); return; }
    if (this.ph !== 'play') return;
    const p = this.players[c.pi], b = this.ball;
    if (a.k === 'switch') { if (b.owner !== p.i) this.switchPlayer(c); return; }
    if (a.k === 'tackle') { this.tackle(p, c); return; }
    if (p.stun > 0) return;
    if (b.owner === p.i) this.kickAct(p, c, a);
    else if (b.owner < 0 && b.y < 1.3 && p.cd <= 0 && len(b.x - p.x, b.z - p.z) < 1.1) { this.gain(p); this.kickAct(p, c, a); }
    else c.buffer = { a, until: this.t + .7 };
  }
  switchPlayer(c) {
    const b = this.ball, px = b.x + b.vx * .4, pz = b.z + b.vz * .4;
    const list = this.players.filter((p) => p.side === c.side && !this.ctrlOf(p.i) && (p.slot > 0 || this.inOwnArea(p, b.x, b.z)))
      .sort((m, n) => len(m.x - px, m.z - pz) - len(n.x - px, n.z - pz));
    if (list.length) c.pi = list[0].i;
  }
  tackle(p, c) {
    if (p.stun > 0 || p.anim === ANIM.SLIDE || p.anim === ANIM.STAND || p.cd > 0) return;
    const b = this.ball, d = len(b.x - p.x, b.z - p.z);
    if (d < 5) p.dir = Math.atan2(b.x + b.vx * .12 - p.x, b.z + b.vz * .12 - p.z);
    else if (len(c.mx, c.mz) > .2) p.dir = Math.atan2(c.mx, c.mz);
    const fx = Math.sin(p.dir), fz = Math.cos(p.dir);
    if (d < 1.5 && !c.dash) {
      p.anim = ANIM.STAND; p.at = 0; p.vx = fx * 3; p.vz = fz * 3;
      const o = b.owner >= 0 ? this.players[b.owner] : null;
      if (o && o.side !== p.side && o.anim !== ANIM.HOLD && rnd() < .55) { o.cd = .6; o.stun = .2; this.stats[p.side].tackles++; this.gain(p); }
      else p.cd = .45;
    } else { p.anim = ANIM.SLIDE; p.at = 0; p.slid = false; p.vx = fx * this.f.sprint * 1.15; p.vz = fz * this.f.sprint * 1.15; }
  }
  kickAct(p, c, a) {
    c.buffer = null;
    const pw = clamp(+a.pw || 0, 0, 1);
    if (a.k === 'shoot') this.shoot(p, c, pw, !!a.sw);
    else this.pass(p, c, { through: a.k === 'through', lob: !!a.sw, power: pw });
  }

  aimOf(p, c) {
    if (c && len(c.mx, c.mz) > .2) { const m = len(c.mx, c.mz); return [c.mx / m, c.mz / m]; }
    return [Math.sin(p.dir), Math.cos(p.dir)];
  }
  laneBlock(p, q) {
    let n = 0;
    const sx = q.x - p.x, sz = q.z - p.z, sl = sx * sx + sz * sz || 1;
    for (const o of this.players) {
      if (o.side === p.side) continue;
      const t = ((o.x - p.x) * sx + (o.z - p.z) * sz) / sl;
      if (t > .1 && t < 1 && len(p.x + sx * t - o.x, p.z + sz * t - o.z) < 1.5) n++;
    }
    return n;
  }
  pickMate(p, ax, az, through) {
    let best = null, bs = -1e9;
    const d0 = this.dirX(p.side), ideal = this.f.L * .16;
    for (const q of this.players) {
      if (q.side !== p.side || q === p) continue;
      const dx = q.x - p.x, dz = q.z - p.z, d = len(dx, dz);
      if (d < 2) continue;
      const cos = (dx * ax + dz * az) / d;
      let s = cos * 3.2 - Math.abs(d - ideal) / (ideal * 2.2) - this.laneBlock(p, q) * .7 + ((dx * d0) / this.f.L) * (through ? 2 : .5);
      if (cos < .2) s -= 2;
      if (q.slot === 0) s -= 1.2;
      if (s > bs) { bs = s; best = q; }
    }
    return best;
  }
  pass(p, c, { through = false, lob = false, power = 0, aim = null } = {}) {
    const [ax, az] = aim || this.aimOf(p, c);
    const q = this.pickMate(p, ax, az, through);
    const d0 = this.dirX(p.side), L2 = this.f.L / 2, W2 = this.f.W / 2;
    let tx = p.x + ax * 12, tz = p.z + az * 12;
    if (q) {
      const d = len(q.x - p.x, q.z - p.z), tt = d / 15;
      tx = q.x + q.vx * tt * .8; tz = q.z + q.vz * tt * .8;
      if (through) {
        const lead = this.f.L * .075 + power * 5;
        tx = clamp(tx + d0 * lead, -L2 + 2, L2 - 2);
        q.run = { x: tx, z: tz, until: this.t + 2.2 };
      }
      this.passTarget = q.i;
    }
    tx = clamp(tx, -L2 + .5, L2 - .5); tz = clamp(tz, -W2 + .5, W2 - .5);
    this.stats[p.side].passes++;
    this.passFrom = { side: p.side, pi: p.i, by: c?.id };
    this.sendBall(p, tx, tz, lob, power);
    if (q) { const mine = c && !this.ctrlOf(q.i); if (mine) c.pi = q.i; }
  }
  sendBall(p, tx, tz, lob, power) {
    const b = this.ball;
    let dx = tx - b.x, dz = tz - b.z;
    const d = len(dx, dz) || 1;
    const err = (.02 + (1 - p.stam) * .06 + (this.wet ? .02 : 0) + (p.dashing ? .02 : 0)) / this.aiSkill(p.side);
    const a = gauss() * err, ca = Math.cos(a), sa = Math.sin(a);
    [dx, dz] = [dx * ca - dz * sa, dx * sa + dz * ca];
    let vx, vy = 0, vz;
    if (lob) {
      const T = .55 + d / 34;
      vx = (dx / T) * .94; vz = (dz / T) * .94; vy = (G * T) / 2;
    } else {
      const v = clamp(Math.sqrt(30 + 2 * this.fric * d) * (1 + power * .3), 7, 32);
      vx = (dx / d) * v; vz = (dz / d) * v;
    }
    this.kick(p, vx, vy, vz);
  }
  kick(p, vx, vy, vz) {
    const b = this.ball;
    b.owner = -1;
    if (b.y > .5) b.y = Math.min(b.y, 1.8); else b.y = R + .01;
    b.vx = vx; b.vy = vy; b.vz = vz;
    p.cd = .4; p.anim = ANIM.KICK; p.at = 0; p.dir = Math.atan2(vx, vz);
    const hs = len(vx, vz) || 1;
    for (const o of this.players) {
      if (o.side === p.side || o.slot === 0) continue;
      const dx = o.x - b.x, dz = o.z - b.z, d = len(dx, dz);
      if (d < 1.8 && (dx * vx + dz * vz) / (hs * (d || 1)) < .88) o.cd = Math.max(o.cd, .32);
    }
    this.lastTouch = p.i;
    this.emit('kick', { v: Math.round(len(vx, vy, vz)) });
  }
  shoot(p, c, power, chip) {
    const b = this.ball, d0 = this.dirX(p.side), gx = (d0 * this.f.L) / 2, gw = this.f.goalW / 2, H = this.f.goalH;
    let z;
    if (c && Math.abs(c.mz) > .15) z = clamp(c.mz * gw * 1.25, -gw + .3, gw - .3);
    else {
      const gk = this.players[(1 - p.side) * this.f.n];
      z = (gk.z > 0 ? -1 : 1) * gw * (.45 + rnd() * .4);
    }
    const dist = len(gx - b.x, z - b.z) || 1;
    let press = 0;
    for (const o of this.players) if (o.side !== p.side && o.slot) press = Math.max(press, 1 - len(o.x - p.x, o.z - p.z) / 2.2);
    const scale = gw / 3.66 * .4 + .75;
    const err = ((.28 + dist * .045 + press * .8 + (1 - p.stam) * .5 + (power > .9 ? .8 : 0) + (this.wet ? .12 : 0)) * scale) / this.aiSkill(p.side);
    const tz = z + gauss() * err;
    const ty = Math.max(.12, chip ? H * .78 + gauss() * err * .3 : .25 + power * power * H * .72 + gauss() * err * .6);
    const V = chip ? 11 + power * 7 : (15 + power * 16) * (this.f.n === 5 ? .85 : 1);
    const T = dist / V;
    const on = Math.abs(tz) < gw && ty < H;
    this.stats[p.side].shots++; this.stats[p.side][on ? 'on' : 'off']++;
    this.emit('shot', { side: p.side, on });
    this.passTarget = -1; this.passFrom = null;
    this.kick(p, (gx - b.x) / T, (ty - b.y) / T + (G * T) / 2, (tz - b.z) / T);
    this.shot = { side: p.side, on };
  }

  // ---------- คอมพิวเตอร์ ----------
  intercept(p) {
    const b = this.ball;
    let x = b.x, z = b.z, vx = b.vx, vz = b.vz;
    const sp = this.speedOf(p, true);
    for (let t = 0; t < 3; t += .1) {
      if (len(x - p.x, z - p.z) / sp <= t + .05) break;
      x += vx * .1; z += vz * .1;
      const s = len(vx, vz), ns = Math.max(0, s - this.fric * .1);
      if (s > 0) { vx *= ns / s; vz *= ns / s; }
    }
    return [clamp(x, -this.f.L / 2, this.f.L / 2), clamp(z, -this.f.W / 2, this.f.W / 2)];
  }
  computeRoles() {
    const b = this.ball, o = b.owner >= 0 ? this.players[b.owner] : null;
    this.roles = [{}, {}];
    for (let side = 0; side < 2; side++) {
      const x = o ? o.x : b.x + b.vx * .35, z = o ? o.z : b.z + b.vz * .35;
      const list = this.players.filter((p) => p.side === side && p.slot && p.stun <= 0)
        .sort((a, c) => len(a.x - x, a.z - z) - len(c.x - x, c.z - z));
      this.roles[side] = { first: list[0]?.i, second: list[1]?.i, press: [...this.humans.values()].some((c) => c.side === side && c.press) };
    }
  }
  formationPos(p, attacking) {
    const d = this.dirX(p.side), L2 = this.f.L / 2, W2 = this.f.W / 2, bx = this.ball.x * d;
    let fx = p.bx * L2 * .6 + bx * .52 + (attacking ? L2 * .24 : -L2 * .06);
    if (p.role === 'DF') fx = Math.min(fx, L2 * (attacking ? .3 : .05));
    if (p.role === 'FW') fx = Math.max(fx, -L2 * .42);
    fx = clamp(fx, -L2 + 2.5, L2 - 5);
    const fz = p.bz * d * W2 * (attacking ? .86 : .64) + this.ball.z * (attacking ? .14 : .36);
    return [fx * d, clamp(fz, -W2 + 1, W2 - 1)];
  }
  aiPlayer(p) {
    const b = this.ball;
    p.dashing = false;
    if (b.owner === p.i) return this.aiCarrier(p);
    if (p.slot === 0) return this.aiKeeper(p);
    const o = b.owner >= 0 ? this.players[b.owner] : null;
    const role = this.roles[p.side];
    const attacking = (o ? o.side : this.players[this.lastTouch].side) === p.side;
    let [x, z] = this.formationPos(p, attacking);
    let sp = this.f.speed * .72, urgent = false;
    if (p.anim === ANIM.JOCKEY) p.anim = 0;
    if (!o) {
      if (this.passTarget === p.i || (role.first === p.i && this.passTarget < 0) || (role.first === p.i && this.players[this.passTarget]?.side !== p.side)) { [x, z] = this.intercept(p); urgent = true; }
    } else if (o.side !== p.side) {
      const humanFirst = this.ctrlOf(role.first);
      const press = (role.first === p.i) || (role.second === p.i && (role.press || humanFirst));
      if (press) {
        const gx = (-this.dirX(p.side) * this.f.L) / 2;
        const gd = len(gx - o.x, o.z) || 1, off = len(o.x - p.x, o.z - p.z) < 2 ? .25 : 1.1;
        x = o.x + ((gx - o.x) / gd) * off; z = o.z - (o.z / gd) * off;
        urgent = len(o.x - p.x, o.z - p.z) > 4 && !attacking;
        sp = this.f.speed * (.86 + this.aiSkill(p.side) * .08);
        const td = len(o.x - p.x, o.z - p.z);
        if (role.first === p.i && td > .9 && td < 2.4 && o.anim !== ANIM.HOLD && rnd() < .22 * this.aiSkill(p.side) * DT) this.tackle(p, { mx: 0, mz: 0, dash: rnd() < .5 });
      } else if (p.role === 'DF' || p.role === 'MF') {
        let near = null, nd = this.f.L * .14;
        for (const q of this.players) if (q.side !== p.side && q.slot && q !== o) { const d = len(q.x - x, q.z - z); if (d < nd) { nd = d; near = q; } }
        if (near) { x = near.x - this.dirX(p.side) * 1.4; z = near.z * .93; sp = this.f.speed * .88; }
      }
    } else if (p.run && this.t < p.run.until) { x = p.run.x; z = p.run.z; urgent = true; }
    if (urgent) { p.dashing = p.stam > .25; sp = this.speedOf(p, p.dashing); }
    else sp = Math.min(sp, this.speedOf(p, false)) * (len(x - p.x, z - p.z) > 8 ? 1.25 : 1);
    this.moveTo(p, x, z, sp);
    if (len(p.vx, p.vz) < .6) p.dir = Math.atan2(b.x - p.x, b.z - p.z);
  }
  aiCarrier(p) {
    const b = this.ball, d0 = this.dirX(p.side), gx = (d0 * this.f.L) / 2, skill = this.aiSkill(p.side);
    if (p.anim === ANIM.HOLD) {
      p.hold += DT; p.wx = p.wz = 0;
      if (p.hold > 1.5) { p.anim = 0; this.pass(p, null, { aim: [d0, (rnd() - .5) * 1.4], lob: rnd() < .5 }); }
      return;
    }
    let near = null, nd = 99;
    for (const o of this.players) if (o.side !== p.side) { const d = len(o.x - p.x, o.z - p.z); if (d < nd) { nd = d; near = o; } }
    const dg = len(gx - p.x, p.z);
    let ax = gx - p.x, az = -p.z * .8;
    const al = len(ax, az) || 1; ax /= al; az /= al;
    if (near && nd < 5 && (near.x - p.x) * ax + (near.z - p.z) * az > 0) {
      const side = (near.x - p.x) * -az + (near.z - p.z) * ax > 0 ? -1 : 1;
      const k = (5 - nd) / 4;
      [ax, az] = [ax - az * side * k, az + ax * side * k];
    }
    if (Math.abs(p.z + az * 3) > this.f.W / 2 - 1) az = -az;
    const l2 = len(ax, az) || 1;
    p.dashing = nd > 6 && p.stam > .4 && dg > this.f.range;
    const sp = this.speedOf(p, p.dashing);
    p.wx = (ax / l2) * sp; p.wz = (az / l2) * sp;
    p.think -= DT;
    if (p.think > 0) return;
    p.think = (.22 + rnd() * .28) / skill;
    const inFront = p.x * d0 > this.f.L * .08;
    if (inFront && dg < this.f.range && Math.abs(p.z) < this.f.areaW * .6 && (dg < this.f.range * (this.f.n === 5 ? .5 : .62) || rnd() < (this.f.n === 5 ? .16 : .45))) return this.shoot(p, null, .4 + rnd() * .42, false);
    const own = p.x * d0 < -this.f.L * .15;
    const aim = [d0 * .8, (rnd() - .5) * 1.6], mate = this.pickMate(p, aim[0], aim[1], false);
    const clear = mate && !this.laneBlock(p, mate);
    if ((nd < 2.6 && rnd() < (clear ? .65 : .15)) || (own && clear && rnd() < .4) || p.slot === 0) return this.pass(p, null, { aim });
    if (rnd() < .08) this.pass(p, null, { aim: [d0, (rnd() - .5) * .8], through: true });
  }
  aiKeeper(p) {
    const b = this.ball, d = this.dirX(p.side), gx = (-d * this.f.L) / 2, gw = this.f.goalW / 2;
    if (p.anim === ANIM.JOCKEY) p.anim = 0;
    if (b.owner < 0 && b.vx * -d > 7) {
      let t = (p.x - b.x) / b.vx;
      if (t < 0) t = (gx - b.x) / b.vx;
      if (t > 0 && t < 1.5) {
        const zc = b.z + b.vz * t;
        if (Math.abs(zc) < gw + 1.3) {
          if (p.react == null) p.react = this.t + (.17 + rnd() * .16) / this.aiSkill(p.side);
          p.wx = p.wz = 0;
          if (this.t >= p.react) {
            const dz = zc - p.z;
            if (Math.abs(dz) > .7 && t < .55) {
              p.anim = ANIM.DIVE; p.at = 0; p.vz = Math.sign(dz) * Math.min(this.f.n === 5 ? 4.5 : 7, Math.abs(dz) / Math.max(t, .18)); p.vx = 0;
              p.dir = Math.atan2(d, 0);
            } else this.moveTo(p, p.x, zc, this.f.speed);
          }
          return;
        }
      }
    } else p.react = null;
    const bd = len(b.x - gx, b.z);
    let x, z;
    const o = b.owner >= 0 ? this.players[b.owner] : null;
    if (((!o && len(b.vx, b.vz) < 9 && this.inOwnArea(p, b.x, b.z)) || (o && o.side !== p.side && bd < this.f.areaD * .5))) { x = b.x; z = b.z; p.dashing = true; }
    else {
      const out = clamp(bd * .13, .7, this.f.areaD * .42);
      x = gx + ((b.x - gx) / (bd || 1)) * out; z = clamp((b.z / (bd || 1)) * out * 1.6, -gw * .8, gw * .8);
    }
    this.moveTo(p, x, z, this.speedOf(p, p.dashing));
    if (len(p.vx, p.vz) < 1.5) p.dir = Math.atan2(b.x - p.x, b.z - p.z);
  }

  // ---------- ผู้เล่นที่คนบังคับ ----------
  humanPlayer(p, c) {
    const b = this.ball, o = b.owner >= 0 ? this.players[b.owner] : null;
    const stick = len(c.mx, c.mz);
    p.dashing = c.dash;
    if (c.buffer && this.t > c.buffer.until) c.buffer = null;
    if (c.buffer && b.owner === p.i) { this.kickAct(p, c, c.buffer.a); return; }
    if (p.anim === ANIM.HOLD && b.owner === p.i) {
      p.hold += DT;
      if (p.hold > 7) { p.anim = 0; this.pass(p, c, { lob: true }); return; }
      if (!this.inOwnArea(p)) p.anim = 0;
    }
    const enemy = o && o.side !== p.side;
    if (c.mu && enemy) {
      const gx = (-this.dirX(p.side) * this.f.L) / 2, gd = len(gx - o.x, o.z) || 1;
      this.moveTo(p, o.x + ((gx - o.x) / gd) * 1.05 + c.mx, o.z - (o.z / gd) * 1.05 + c.mz, this.speedOf(p, c.dash) * .97);
      if (p.anim === 0 || p.anim === ANIM.JOCKEY) { p.anim = ANIM.JOCKEY; p.dir = Math.atan2(o.x - p.x, o.z - p.z); }
      return;
    }
    if (p.anim === ANIM.JOCKEY) p.anim = 0;
    if (stick < .15) {
      if (enemy && c.press) return this.moveTo(p, o.x + o.vx * .2, o.z + o.vz * .2, this.speedOf(p, c.dash));
      if (!o && (this.passTarget === p.i || c.press || len(b.x - p.x, b.z - p.z) < 2.2)) { const [x, z] = this.intercept(p); return this.moveTo(p, x, z, this.speedOf(p, c.dash)); }
      p.wx = p.wz = 0; return;
    }
    const sp = this.speedOf(p, c.dash) * Math.min(1, stick * 1.15);
    p.wx = (c.mx / stick) * sp; p.wz = (c.mz / stick) * sp;
  }

  // ---------- ลูกตั้งเตะ ----------
  kickoff(side) {
    const L2 = this.f.L / 2, W2 = this.f.W / 2;
    for (const p of this.players) {
      const d = this.dirX(p.side);
      let x = -L2 * .5 + p.bx * L2 * .47;
      let z = p.bz * d * W2 * .84;
      x = Math.min(x, -1.2);
      if (p.side !== side && len(x, z) < this.f.circle) x = -this.f.circle - .5;
      Object.assign(p, { x: x * d, z, vx: 0, vz: 0, wx: 0, wz: 0, dir: Math.atan2(d, 0), anim: 0, stun: 0, cd: 0, run: null });
      p.stam = Math.min(p.cap, p.stam + .12);
    }
    const mine = this.players.filter((p) => p.side === side && p.slot);
    const taker = mine[mine.length - 1], mate = mine[mine.length - 2];
    const d = this.dirX(side);
    taker.x = -d * .5; taker.z = 0;
    if (mate) { mate.x = -d * 1.6; mate.z = this.f.W * .09; }
    this.beginSet('kickoff', side, 0, 0, taker);
  }
  setPiece(type, side, x, z) {
    const n = this.f.n, mine = this.players.filter((p) => p.side === side), d = this.dirX(side), L2 = this.f.L / 2;
    let taker;
    if (type === 'goalkick') taker = mine[0];
    else if (type === 'penalty') taker = mine[n - 1];
    else taker = mine.filter((p) => p.slot).sort((a, b) => len(a.x - x, a.z - z) - len(b.x - x, b.z - z))[0];
    for (const p of this.players) { p.vx = p.vz = p.wx = p.wz = 0; p.stun = 0; p.run = null; if (p.anim !== ANIM.FALL) p.anim = 0; }
    if (type === 'corner') {
      const gx = d * L2, attackers = mine.filter((p) => p.slot && p !== taker).sort((a, b) => b.bx - a.bx);
      const defs = this.players.filter((p) => p.side !== side && p.slot);
      attackers.slice(0, Math.ceil(n * .45)).forEach((p, i) => {
        p.x = gx - d * (2 + (i % 3) * this.f.areaD * .24 + rnd()); p.z = (i - 2) * this.f.goalW * .45 + gauss();
        const m = defs[i]; if (m) { m.x = p.x + d * .9; m.z = p.z + gauss() * .5; }
      });
      const gk = this.players[(1 - side) * n]; gk.x = gx - d * .6; gk.z = 0;
    } else if (type === 'penalty') {
      for (const p of this.players) if (p !== taker) {
        if (p.side !== side && p.slot === 0) { p.x = d * (L2 - .2); p.z = 0; p.dir = Math.atan2(-d, 0); }
        else { p.x = d * (L2 - this.f.areaD - 1.2 - (p.slot % 3)); p.z = (p.slot - n / 2) * 2.4 + (p.side ? 1 : 0); }
      }
    } else if (type === 'goalkick') {
      for (const p of this.players) if (p !== taker) {
        const [fx, fz] = this.formationPos(p, p.side === side);
        p.x = clamp(fx + (p.side === side ? 0 : d * 4), -L2 + this.f.areaD + 1, L2 - this.f.areaD - 1); p.z = fz;
      }
    } else {
      const rad = type === 'throwin' ? 2.5 : this.f.circle;
      for (const p of this.players) if (p !== taker && p.slot) {
        const dx = p.x - x, dz = p.z - z, dd = len(dx, dz) || 1;
        if (p.side !== side && dd < rad) { p.x = x + (dx / dd) * rad; p.z = z + (dz / dd) * rad; }
      }
      if (type === 'throwin') {
        const near = mine.filter((p) => p.slot && p !== taker).sort((a, b) => len(a.x - x, a.z - z) - len(b.x - x, b.z - z))[0];
        if (near) { near.x = clamp(x + d * 3, -L2 + 1, L2 - 1); near.z = z - Math.sign(z) * 4.5; }
      }
    }
    let fx = d, fz = 0;
    if (type === 'throwin') { fx = 0; fz = -Math.sign(z); }
    else if (type === 'corner') { fx = -d * .2; fz = -Math.sign(z); }
    else if (type === 'freekick') { fx = d * L2 - x; fz = -z; }
    const fl = len(fx, fz) || 1;
    const back = type === 'throwin' ? .15 : .55;
    taker.x = x - (fx / fl) * back; taker.z = z - (fz / fl) * back; taker.dir = Math.atan2(fx, fz);
    this.emit('whistle', { n: 1 });
    this.beginSet(type, side, x, z, taker);
  }
  beginSet(type, side, x, z, taker) {
    this.set = { type, side, x, z, taker: taker.i };
    this.passTarget = -1; this.passFrom = null; this.shot = null;
    Object.assign(this.ball, { x, z, y: R, vx: 0, vy: 0, vz: 0, owner: taker.i });
    if (type === 'throwin') { taker.anim = ANIM.HOLD; this.ball.y = 1.95; }
    this.lastTouch = taker.i;
    const mine = [...this.humans.values()].filter((c) => c.side === side);
    if (mine.length && !mine.some((c) => c.pi === taker.i)) mine[0].pi = taker.i;
    for (const c of this.humans.values()) { c.buffer = null; if (c.side !== side && c.pi >= 0 && this.players[c.pi].side !== c.side) c.pi = this.freeMate(c.side); }
    this.setPhase(type === 'kickoff' ? 'kickoff' : 'set');
  }
  stepSet() {
    const s = this.set, p = this.players[s.taker], c = this.ctrlOf(s.taker);
    if (c && len(c.mx, c.mz) > .25 && s.type !== 'kickoff') p.dir = Math.atan2(c.mx, c.mz);
    for (const q of this.players) { q.wx = q.wz = 0; q.dashing = false; q.cd = 0; }
    if ((!c && this.phaseT > 1.3) || this.phaseT > 9) {
      const d = this.dirX(s.side);
      let k = 'pass', sw = false, pw = .5;
      if (s.type === 'penalty') k = 'shoot';
      else if (s.type === 'freekick' && len((d * this.f.L) / 2 - s.x, s.z) < this.f.range * 1.1) { k = 'shoot'; pw = .65; }
      else if (s.type === 'corner') sw = true;
      else if (s.type === 'goalkick') sw = rnd() < .5;
      this.takeSet(null, { k, sw, pw, ai: true });
    }
  }
  takeSet(c, a) {
    const s = this.set, p = this.players[s.taker], d = this.dirX(s.side), L2 = this.f.L / 2;
    this.ph = 'play'; this.phaseT = 0; p.anim = 0;
    const pw = clamp(+a.pw || 0, 0, 1);
    if (s.type === 'penalty') { this.shoot(p, c, a.k === 'shoot' ? pw : .45, false); return; }
    if (s.type === 'freekick' && a.k === 'shoot') { this.shoot(p, c, pw, !!a.sw || pw < .4); return; }
    if (s.type === 'corner' && (a.sw || a.k !== 'pass')) {
      const steer = c ? c.mz : gauss() * .6;
      const tx = d * (L2 - this.f.areaD * .55), tz = clamp(steer * this.f.areaW * .25, -this.f.areaW / 3, this.f.areaW / 3);
      this.stats[s.side].passes++; this.passFrom = { side: s.side, pi: p.i, by: c?.id };
      this.sendBall(p, tx, tz, true, 0);
      return;
    }
    let aim = null;
    if (!c || len(c.mx, c.mz) < .2) aim = s.type === 'throwin' ? [d * .7, -Math.sign(s.z) * .7] : s.type === 'kickoff' ? [-d * .7, .7] : s.type === 'corner' ? [-d * .7, -Math.sign(s.z) * .7] : [d, (rnd() - .5) * .8];
    this.pass(p, c, { aim, lob: !!a.sw || a.k === 'shoot', through: a.k === 'through', power: a.k === 'shoot' ? pw : 0 });
  }

  // ---------- ยิงจุดโทษตัดสิน ----------
  startShootout() {
    this.so = { turn: 0, r: [[], []], winner: -1, done: 0, result: null, taken: [0, 0], dive: null };
    this.half = 1;
    this.emit('banner', { text: 'ดวลจุดโทษ' });
    this.soSetup();
  }
  soSetup() {
    const so = this.so, side = so.turn, n = this.f.n, L2 = this.f.L / 2;
    const order = this.players.filter((p) => p.side === side).sort((a, b) => (a.slot === 0) - (b.slot === 0) || b.slot - a.slot);
    const kicker = order[so.r[side].length % order.length], keeper = this.players[(1 - side) * n];
    for (const p of this.players) {
      Object.assign(p, { vx: 0, vz: 0, wx: 0, wz: 0, anim: 0, stun: 0, cd: 0, dashing: false });
      p.x = -p.side * 1.6 + .8 - this.f.circle * .2; p.z = (p.slot - (n - 1) / 2) * Math.min(1.6, this.f.W / n / 1.4); p.dir = Math.PI / 2;
    }
    kicker.x = L2 - this.f.spot - 1.6; kicker.z = -.5; kicker.dir = Math.PI / 2;
    keeper.x = L2 - .25; keeper.z = 0; keeper.dir = -Math.PI / 2;
    Object.assign(this.ball, { x: L2 - this.f.spot, y: R, z: 0, vx: 0, vy: 0, vz: 0, owner: -1 });
    so.kicker = kicker.i; so.keeper = keeper.i; so.dive = null; so.result = null; so.done = 0;
    for (const s of [side, 1 - side]) {
      const mine = [...this.humans.values()].filter((c) => c.side === s);
      if (mine.length) {
        const c = mine[so.r[side].length % mine.length];
        for (const m of mine) m.pi = -1;
        c.pi = s === side ? kicker.i : keeper.i;
      }
    }
    this.setPhase('so_aim');
  }
  soAct(c, a) {
    const so = this.so;
    if (c.pi === so.kicker && this.phaseT > .6) this.soKick(c, a.k === 'shoot' ? clamp(+a.pw || 0, 0, 1) : .4);
    else if (c.pi === so.keeper) so.dive = { z: Math.abs(c.mz) > .3 ? Math.sign(c.mz) : 0, high: c.mx > .4 };
  }
  stepShootout() {
    const so = this.so, b = this.ball, L2 = this.f.L / 2, gw = this.f.goalW / 2, H = this.f.goalH;
    const k = this.players[so.kicker], g = this.players[so.keeper];
    if (this.ph === 'so_aim') {
      const c = this.ctrlOf(so.kicker);
      if ((!c && this.phaseT > 2) || this.phaseT > 12) this.soKick(c, .45 + rnd() * .3);
      return;
    }
    if (k.x < b.x - .5 && this.phaseT < .25) k.x += DT * 4;
    g.x += 0; g.z += g.vz * DT;
    if (g.anim === ANIM.DIVE) g.at = Math.min(.8, g.at + DT);
    const px = b.x;
    this.ballPhysics();
    if (so.result === null) {
      if (px < g.x - .15 && b.x >= g.x - .15) {
        const reach = gw * (g.anim === ANIM.DIVE ? .42 : .36);
        const maxY = H * (g.anim === ANIM.DIVE && !so.dive?.high ? .66 : .96);
        if (Math.abs(b.z - g.z) < reach && b.y < maxY) {
          so.result = false; b.vx *= -.28; b.vz += (Math.sign(b.z - g.z) || 1) * 4; b.vy = 2;
          this.stats[g.side].saves++; this.emit('save', { side: g.side });
        }
      }
      if (so.result === null && b.x > L2 + R) {
        so.result = Math.abs(b.z) < gw && b.y < H;
        if (so.result) this.emit('pen_goal', { side: k.side });
      }
      if (so.result === null && this.phaseT > 2.5) so.result = false;
      if (so.result !== null) { so.done = this.phaseT; so.r[k.side].push(so.result ? 1 : 0); }
    } else if (this.phaseT > so.done + 1.9) {
      const [a, c] = so.r, sa = a.reduce((x, y) => x + y, 0), sb = c.reduce((x, y) => x + y, 0);
      let w = -1;
      if (a.length <= 5 && c.length <= 5) {
        if (sa > sb + (5 - c.length)) w = 0; else if (sb > sa + (5 - a.length)) w = 1;
      } else if (a.length === c.length && sa !== sb) w = sa > sb ? 0 : 1;
      if (w >= 0) { so.winner = w; this.emit('whistle', { n: 3 }); this.ready.clear(); this.setPhase('full'); }
      else { so.turn = 1 - so.turn; this.soSetup(); }
    }
  }
  soKick(c, power) {
    const so = this.so, b = this.ball, L2 = this.f.L / 2, gw = this.f.goalW / 2, H = this.f.goalH;
    const k = this.players[so.kicker], g = this.players[so.keeper];
    const skill = this.aiSkill(k.side);
    const aimZ = c ? clamp(c.mz * 1.15, -1, 1) : (rnd() < .5 ? -1 : 1) * (.3 + rnd() * .62);
    const high = c ? Math.max(0, c.mx) : rnd() * .7;
    const err = ((.18 + (1 - k.stam) * .3 + (power > .88 ? .9 : 0)) * (gw / 3.66 * .5 + .5)) / skill;
    const tz = aimZ * (gw - .3) + gauss() * err;
    const ty = Math.max(.12, .2 + high * H * .72 + power * .3 * H * .4 + gauss() * err * .45);
    const T = (L2 - b.x) / (15 + power * 11);
    let dive = so.dive;
    const kc = this.ctrlOf(so.keeper);
    if (kc && !dive) dive = { z: Math.abs(kc.mz) > .3 ? Math.sign(kc.mz) : 0, high: kc.mx > .4 };
    if (!kc) {
      const read = { .78: .12, 1: .24, 1.2: .4 }[this.aiSkill(g.side)] ?? .24;
      const z = rnd() < read ? (Math.abs(tz) < gw * .3 ? 0 : Math.sign(tz)) : [-1, 0, 1][Math.floor(rnd() * 3)];
      dive = { z, high: rnd() < .4 };
    }
    so.dive = dive;
    if (dive.z) { g.anim = ANIM.DIVE; g.at = 0; g.vz = (dive.z * gw * .62) / Math.max(T * .9, .3); }
    const gv = g.vz;
    this.kick(k, (L2 - b.x) / T, (ty - b.y) / T + (G * T) / 2, tz / T);
    g.vz = gv;
    this.setPhase('so_fly');
    // หยุดพุ่งเมื่อถึงมุม
    so.stopZ = dive.z * gw * .6;
  }

  // ---------- เปลี่ยนตัว ----------
  subLimit() { return this.f.subs; }
  canSub(side, slot, pid) {
    if (!(slot >= 0 && slot < this.f.n && pid >= 0 && pid < SQUAD)) return false;
    if (this.players.some((p) => p.side === side && p.pid === pid)) return false;
    if (this.f.n > 5 && this.used[side].has(pid)) return false;
    const queued = this.pending.filter((q) => q.side === side);
    if (queued.some((q) => q.pid === pid || q.slot === slot)) return false;
    return this.subsDone[side] + queued.length < this.f.subs;
  }
  requestSub(side, slot, pid) {
    if (!this.canSub(side, slot, pid)) return false;
    this.pending.push({ side, slot, pid });
    if (this.f.n === 5 || this.ph !== 'play') this.applySubs();
    return true;
  }
  applySubs() {
    if (!this.players) return;
    if (this.ph === 'halftime' || this.ph === 'set') for (let side = 0; side < 2; side++) if (!this.hasHuman(side)) this.aiSubs(side);
    for (const { side, slot, pid } of this.pending) {
      const p = this.players[side * this.f.n + slot];
      const out = this.teams[side].players[p.pid];
      this.used[side].add(p.pid);
      p.pid = pid; p.stam = p.cap = 1;
      this.subsDone[side]++;
      this.emit('sub', { side, out: out.name, in: this.teams[side].players[pid].name });
    }
    this.pending = [];
  }
  aiSubs(side) {
    const n = this.f.n;
    for (let slot = 1; slot < n; slot++) {
      const p = this.players[side * n + slot];
      if (p.cap > .6) continue;
      const pid = this.teams[side].lineup.slice(n).find((i) => this.canSub(side, slot, i));
      if (pid !== undefined) this.pending.push({ side, slot, pid });
      break;
    }
  }

  snapshot() {
    const p = [];
    for (const q of this.players) p.push(r2(q.x), r2(q.z), r2(q.dir), q.anim, r2(q.at % 100), r2(q.stam), r2(q.cap));
    const c = {};
    for (const h of this.humans.values()) c[h.id] = h.pi;
    const b = this.ball;
    return {
      t: r2(this.t), ph: this.ph, pt: r2(this.phaseT), ck: r2(this.clock), hf: this.half, sc: [...this.score],
      b: [r2(b.x), r2(b.y), r2(b.z)], o: b.owner, p, ids: this.players.map((q) => q.pid), c,
      st: this.stats.map((s) => ({ ...s, poss: Math.round(s.poss) })),
      set: this.set ? { type: this.set.type, side: this.set.side, taker: this.set.taker } : null,
      so: this.so ? { r: this.so.r.map((x) => [...x]), turn: this.so.turn, kicker: this.so.kicker, keeper: this.so.keeper, winner: this.so.winner, result: this.so.result } : null,
      ev: this.events.slice(), rd: [...this.ready], subs: [...this.subsDone], used: this.used.map((u) => [...u]),
    };
  }
}
