// หน้าจอแข่งขัน: วนเกม ส่ง/รับข้อมูลออนไลน์ สกอร์ ไฮไลท์ สถิติ
import { Sim, DT } from './sim.js';
import { View, mixSnap } from './view.js';
import { Controls } from './input.js';
import * as audio from './audio.js';
import { FORMATS, CAMERAS, store, esc } from './data.js';
import { crestURL } from './crest.js';

const PF = 7;
const SET_TEXT = { kickoff: 'เขี่ยลูก', throwin: 'ลูกทุ่ม', corner: 'เตะมุม', goalkick: 'ตั้งเตะจากประตู', freekick: 'ฟรีคิก', penalty: 'จุดโทษ' };

export class Match {
  // o: { root, role: 'local'|'host'|'guest', cfg, room, me, hostPeer, onExit, onResult }
  constructor(o) {
    Object.assign(this, o);
    this.f = FORMATS[this.cfg.format];
    this.mySide = this.cfg.humans.find((h) => h.id === this.me)?.side ?? 0;
    this.camera = store.get('camera', { mode: 'tv', zoom: 1, tall: 1 });
    this.seen = 0; this.ring = []; this.clips = []; this.pend = null; this.play = null;
    this.buffer = []; this.acc = 0; this.lastSend = 0; this.lastRecv = performance.now();
    this.excite = .1; this.paused = false; this.done = false; this.phase = ''; this.panel = '';
    this.build();
  }
  build() {
    this.root.innerHTML = `
      <canvas class="gl"></canvas>
      <div class="hud">
        <div class="score"></div>
        <div class="me"><b></b><i><s></s></i></div>
        <button class="pausebtn" aria-label="เมนูระหว่างแข่ง">❚❚</button>
        <div class="banner"></div><div class="hint"></div><div class="net"></div>
        <canvas class="mini" width="264" height="160"></canvas>
        <div class="power"><i></i></div>
        <button class="skip">ข้าม ▶▶</button><div class="replaytag">● รีเพลย์</div>
      </div>
      <div class="ctl"></div>
      <div class="panel"></div>
      <div class="rotate"><div>📱↻</div>หมุนมือถือเป็นแนวนอน</div>`;
    const q = (s) => this.root.querySelector(s);
    this.el = { canvas: q('.gl'), score: q('.score'), me: q('.me'), banner: q('.banner'), hint: q('.hint'), net: q('.net'), mini: q('.mini'), power: q('.power'), skip: q('.skip'), tag: q('.replaytag'), panel: q('.panel'), ctl: q('.ctl') };
    this.view = new View(this.el.canvas, { ...this.cfg, quality: store.get('quality', 'mid') });
    this.controls = new Controls(this.el.ctl);
    q('.pausebtn').onclick = () => this.openMenu();
    this.el.skip.onclick = () => this.skip();
    this.onResize = () => this.view.resize();
    window.addEventListener('resize', this.onResize);
    audio.unlock(); audio.crowdStart();
    const t = this.cfg.teams, k = this.view.kits.field;
    this.el.score.innerHTML = `
      <span class="side" style="--c:${k[0].shirt}"><img src="${crestURL(t[0].crest)}" alt=""><b>${esc(t[0].code)}</b></span>
      <span class="num" data-s0>0</span><span class="num" data-s1>0</span>
      <span class="side r" style="--c:${k[1].shirt}"><b>${esc(t[1].code)}</b><img src="${crestURL(t[1].crest)}" alt=""></span>
      <span class="time">00:00</span><span class="pens"></span>`;
    if (this.role !== 'guest') {
      this.sim = new Sim(this.cfg);
    }
    if (this.room) this.wireRoom();
    this.last = performance.now();
    const loop = (now) => { if (this.done) return; this.raf = requestAnimationFrame(loop); this.tick(now); };
    this.raf = requestAnimationFrame(loop);
    // เครื่องเจ้าของห้องยังต้องคำนวณต่อแม้สลับแอปไปแป๊บหนึ่ง
    // เจ้าของห้องต้องเดินเกมต่อ แม้เบราว์เซอร์หยุดวาดภาพชั่วคราว
    this.bg = setInterval(() => { if (this.role === 'host' && (document.hidden || performance.now() - this.last > 240)) this.tick(performance.now(), true); }, 250);
    this.banner(this.cfg.mode === 'shootout' ? 'ดวลจุดโทษ' : `${esc(t[0].name)} <small>พบ</small> ${esc(t[1].name)}`, 2200);
  }

  wireRoom() {
    const r = this.room;
    if (this.role === 'host') {
      r.on('i', (d, from) => { this.sim.setInput(from, d); this.lastSeen = { ...this.lastSeen, [from]: performance.now() }; });
      r.on('ready', (d, from) => { if (this.sim.ph === d.ph) this.sim.markReady(from); });
      r.on('sub', (d, from) => { const h = this.sim.humans.get(from); if (h) this.sim.requestSub(h.side, d.slot, d.pid); });
      r.on('bye', (d, from) => { this.sim.removeHuman(from); this.toast('เพื่อนออกจากเกม คอมพิวเตอร์เล่นแทน'); });
    } else {
      r.on('s', (d) => {
        if (this.buffer.length && d.t <= this.buffer[this.buffer.length - 1].s.t) return;
        this.lastRecv = performance.now();
        this.buffer.push({ at: this.lastRecv, s: d });
        if (this.buffer.length > 40) this.buffer.shift();
      });
      r.on('end', () => { if (this.phase !== 'full') { this.destroy(); this.onExit('ended'); } });
    }
  }

  tick(now, hidden = false) {
    const dt = Math.max(0, Math.min(hidden ? .3 : .1, (now - this.last) / 1000));
    this.last = now;
    const [jx, jy] = this.controls.stick();
    const [mx, mz] = this.view.toWorld(jx, jy);
    const blocked = !!this.panel || !!this.play;
    const input = { mx: blocked ? 0 : mx, mz: blocked ? 0 : mz, d: !blocked && this.controls.has('dash'), p: !blocked && this.controls.has('press'), mu: !blocked && this.controls.mu, acts: blocked ? [] : this.controls.recent() };
    let snap;
    if (this.sim) {
      this.sim.setInput(this.me, input);
      if (!(this.paused && this.role === 'local')) this.acc = Math.min(.3, this.acc + dt);
      while (this.acc >= DT) { this.sim.step(); this.acc -= DT; }
      snap = this.sim.snapshot();
      if (this.role === 'host') this.broadcast(now, snap);
    } else {
      this.sendInput(now, input);
      snap = this.interpolated(now);
      const quiet = now - this.lastRecv;
      this.el.net.textContent = this.hostLeft || quiet > 9000 ? 'เจ้าของห้องออกจากเกมหรือเน็ตหลุด กดปุ่ม ❚❚ เพื่อออก' : quiet > 1800 ? 'กำลังรอสัญญาณจากเจ้าของห้อง…' : this.room.direct(this.hostPeer) ? '' : 'ต่อผ่านเซิร์ฟเวอร์';
      if (!snap) return;
    }
    this.handle(snap, hidden);
    if (!hidden) this.render(snap, dt);
  }
  broadcast(now, snap) {
    const guests = this.cfg.humans.filter((h) => h.id !== this.me && this.sim.humans.has(h.id));
    if (!guests.length) return;
    const direct = guests.filter((g) => this.room.direct(g.id)), relay = guests.filter((g) => !this.room.direct(g.id));
    if (direct.length && now - this.lastSend >= 33) { this.lastSend = now; for (const g of direct) this.room.sendDirect(g.id, 's', snap); }
    if (relay.length && now - (this.lastRelay || 0) >= 90) { this.lastRelay = now; this.room.send('s', snap, relay.length === 1 ? relay[0].id : undefined); }
  }
  sendInput(now, input) {
    const direct = this.room.direct(this.hostPeer);
    const key = `${input.mx.toFixed(1)}|${input.mz.toFixed(1)}|${input.d}|${input.p}|${input.mu}|${input.acts.length && input.acts[input.acts.length - 1].n}`;
    const changed = key !== this.lastKey;
    // ผ่านเซิร์ฟเวอร์ส่งเฉพาะตอนเปลี่ยน เพื่อประหยัดโควตา
    if (now - (this.lastIn || 0) < (direct ? 33 : changed ? 70 : 220)) return;
    this.lastIn = now; this.lastKey = key;
    if (direct) this.room.sendDirect(this.hostPeer, 'i', input); else this.room.send('i', input, this.hostPeer);
  }
  interpolated(now) {
    const b = this.buffer;
    if (!b.length) return null;
    const delay = this.room.direct(this.hostPeer) ? 80 : 160;
    // เวลาในเกมที่ควรแสดง โดยอิงเวลารับของชุดล่าสุด
    const last = b[b.length - 1];
    const want = last.s.t + (now - last.at - delay) / 1000;
    for (let i = b.length - 1; i > 0; i--) {
      const a = b[i - 1].s, c = b[i].s;
      if (want >= a.t) return mixSnap(a, c, Math.max(0, Math.min(1, (want - a.t) / (c.t - a.t || 1))));
    }
    return b[0].s;
  }

  // ---------- เหตุการณ์ ----------
  handle(s, hidden) {
    for (const e of s.ev) {
      if (e.id <= this.seen) continue;
      this.seen = e.id;
      if (e.k === 'kick') audio.kick(e.v);
      else if (e.k === 'whistle') audio.whistle(e.n);
      else if (e.k === 'post') { audio.post(); this.chance(s, e, 'ชนเสา/คาน'); audio.cheer(false); }
      else if (e.k === 'shot' && e.on) this.chance(s, e, 'ยิงเข้ากรอบ');
      else if (e.k === 'save') { audio.cheer(false); this.toast('เซฟ!'); }
      else if (e.k === 'foul') this.toast('ฟาวล์');
      else if (e.k === 'sub') this.toast(`เปลี่ยนตัว ▼ ${e.out}  ▲ ${e.in}`);
      else if (e.k === 'pen_goal') { audio.cheer(true); this.banner('เข้า!', 1400); }
      else if (e.k === 'goal') {
        audio.cheer(true); this.excite = 1;
        const t = this.cfg.teams[e.side];
        this.banner(`<em>ประตู!</em><span><img src="${crestURL(t.crest)}" alt="">${esc(e.name)} #${e.num}${e.own ? ' (เข้าประตูตัวเอง)' : ''} · นาที ${e.min}</span>`, 2600);
        this.pend = { kind: 'goal', half: s.hf, side: e.side, text: `ประตู ${e.name} นาที ${e.min}`, from: e.t - 4.5, to: e.t + 1.4 };
      }
    }
    // บันทึกภาพไว้ทำไฮไลท์
    const live = s.ph === 'play' || s.ph === 'goal' || s.ph === 'set' || s.ph === 'kickoff';
    if (live && (!this.ring.length || s.t - this.ring[this.ring.length - 1].t >= .032)) { this.ring.push(s); if (this.ring.length > 320) this.ring.shift(); }
    const p = this.pend;
    if (p && (s.t >= p.to || !live || s.ph === 'replay')) {
      const frames = this.ring.filter((f) => f.t >= p.from && f.t <= p.to);
      if (frames.length > 10) {
        const prev = this.clips[this.clips.length - 1];
        if (p.kind === 'goal' && prev?.kind === 'chance' && prev.end >= p.from + 2) this.clips.pop();
        this.clips.push({ ...p, frames, end: frames[frames.length - 1].t });
        if (this.clips.length > 14) this.clips.splice(this.clips.findIndex((c) => c.kind === 'chance'), 1);
      }
      this.pend = null;
    }
    if (s.ph !== this.phase) this.enter(s.ph, s);
  }
  chance(s, e, label) {
    if (this.pend?.kind === 'goal' || this.cfg.mode === 'shootout') return;
    this.pend = { kind: 'chance', half: s.hf, side: e.side ?? 0, text: `${label} · นาที ${this.minute(s)}`, from: e.t - 3, to: e.t + 1.5 };
  }
  enter(ph, s) {
    const prev = this.phase;
    this.phase = ph;
    if (ph !== 'replay' && ph !== 'halftime' && ph !== 'full') this.play = null;
    if ((ph === 'kickoff' || ph === 'set' || ph === 'play') && this.panel === 'stats') this.closePanel();
    if (ph === 'set' && s.set) this.banner(SET_TEXT[s.set.type], 1100);
    if (ph === 'kickoff' && prev === 'halftime') this.banner('เริ่มครึ่งหลัง', 1500);
    if (ph === 'replay') {
      const goal = [...this.clips].reverse().find((c) => c.kind === 'goal');
      if (goal) this.startReel([goal], () => this.sendReady('replay'));
      else this.sendReady('replay');
    }
    if (ph === 'halftime') {
      this.banner('หมดครึ่งแรก', 1800);
      this.startReel(this.clips.filter((c) => c.half === 1), () => this.showStats(s, 'half'), 1500);
    }
    if (ph === 'full') {
      this.closePanel();
      this.banner('หมดเวลา', 1800);
      if (!this.reported) { this.reported = true; this.final = s; this.onResult?.(s); }
      this.startReel(this.clips.filter((c) => c.kind === 'goal' || c.half === s.hf), () => this.showStats(this.final, 'full'), 1800);
    }
  }
  sendReady(ph) {
    if (this.sim) this.sim.markReady(this.me);
    else this.room.send('ready', { ph }, this.hostPeer);
  }
  startReel(clips, after, delay = 0) {
    const go = () => {
      if (this.done) return;
      if (!clips.length) { this.play = null; after(); return; }
      this.play = { clips: clips.slice(-6), i: 0, pos: 0, after };
    };
    clearTimeout(this.reelTimer);
    if (delay) this.reelTimer = setTimeout(go, delay); else go();
  }
  skip() {
    const p = this.play;
    if (!p) return;
    if (p.i + 1 < p.clips.length) { p.i++; p.pos = 0; }
    else { this.play = null; p.after(); }
  }

  // ---------- วาด ----------
  minute(s) { return Math.min(this.f.clockMin * s.hf, Math.floor((s.hf - 1 + s.ck / this.cfg.halfLen) * this.f.clockMin) + 1); }
  render(s, dt) {
    let frame = s, replay = null;
    if (this.play) {
      const p = this.play, clip = p.clips[p.i], fr = clip.frames;
      const left = fr.length - p.pos;
      p.pos += dt * 30 * (left < 70 && left > 20 ? .45 : .85);
      if (p.pos >= fr.length - 1) { this.skip(); if (!this.play) frame = s; }
      if (this.play) {
        const c = this.play.clips[this.play.i], i = Math.floor(this.play.pos);
        frame = mixSnap(c.frames[i], c.frames[Math.min(c.frames.length - 1, i + 1)], this.play.pos - i);
        replay = { x: c.frames[c.frames.length - 1].b[0], angle: (this.play.i + (c.kind === 'goal' ? 0 : 1)) % 3 };
      }
    }
    this.excite = Math.max(.1, this.excite - dt * .22);
    const near = Math.max(0, (Math.abs(s.b[0]) / (this.f.L / 2) - .55) * 1.4);
    audio.crowdLevel(Math.max(this.excite, near * .6));

    const myPi = s.c[this.me] ?? -1;
    const shoot = s.ph === 'so_aim' || s.ph === 'so_fly';
    let aim = null;
    if (s.ph === 'so_aim' && s.so && myPi === s.so.kicker) {
      const [jx, jy] = this.controls.stick();
      aim = [Math.max(-1, Math.min(1, jx * 1.15)) * (this.f.goalW / 2 - .3), .2 + Math.max(0, jy) * this.f.goalH * .72];
    }
    this.view.draw(frame, dt, {
      me: this.me, mySide: this.mySide, replay, aim, shootout: shoot, excite: this.excite,
      cam: this.camera.mode, zoom: this.camera.zoom, tall: this.camera.tall,
      attack: (this.mySide === 0 ? 1 : -1) * (s.hf === 1 ? 1 : -1),
    });
    this.updateHud(s, myPi, shoot);
  }
  updateHud(s, myPi, shoot) {
    const el = this.el;
    // โหมดยิงจุดโทษล้วน ให้ช่องสกอร์แสดงจำนวนลูกที่เข้า
    const tally = this.cfg.mode === 'shootout' && s.so ? s.so.r.map((r) => r.reduce((a, b) => a + b, 0)) : s.sc;
    el.score.querySelector('[data-s0]').textContent = tally[0];
    el.score.querySelector('[data-s1]').textContent = tally[1];
    el.ctl.classList.toggle('so', !!s.so);
    const total = (s.hf - 1 + Math.min(s.ck, this.cfg.halfLen + 3) / this.cfg.halfLen) * this.f.clockMin;
    const mm = Math.floor(total), ss = Math.floor((total - mm) * 60);
    el.score.querySelector('.time').textContent = s.so ? 'จุดโทษ' : `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
    const pens = el.score.querySelector('.pens');
    const html = s.so ? [0, 1].map((i) => `<span><b>${esc(this.cfg.teams[i].code)}</b>${Array.from({ length: Math.max(5, s.so.r[i].length) }, (_, k) => `<i class="${s.so.r[i][k] === 1 ? 'g' : s.so.r[i][k] === 0 ? 'm' : ''}"></i>`).join('')}</span>`).join('') : '';
    if (pens.innerHTML !== html) pens.innerHTML = html;

    const attacking = shoot ? s.so && myPi === s.so.kicker : (s.o >= 0 ? (s.o < this.f.n ? 0 : 1) === this.mySide : s.set && s.ph === 'set' ? s.set.side === this.mySide : this.lastMode !== 'defend');
    this.lastMode = attacking ? 'attack' : 'defend';
    this.controls.setMode(this.lastMode);

    const hide = !!this.play || !!this.panel || s.ph === 'full' || s.ph === 'halftime';
    el.ctl.style.display = hide ? 'none' : '';
    el.mini.style.display = hide || s.so ? 'none' : '';
    el.skip.style.display = this.play ? 'block' : 'none';
    el.tag.style.display = this.play ? 'block' : 'none';
    el.tag.textContent = this.play ? `● ${this.play.clips[this.play.i].text}` : '';

    if (myPi >= 0 && !hide && !s.so) {
      const k = myPi * PF, pid = s.ids[myPi], pl = this.cfg.teams[myPi < this.f.n ? 0 : 1].players[pid];
      el.me.style.display = '';
      el.me.querySelector('b').textContent = `${pl.num} · ${pl.name}`;
      const bar = el.me.querySelector('s');
      bar.style.width = s.p[k + 5] * 100 + '%';
      bar.style.background = s.p[k + 5] > .55 ? '#4ade80' : s.p[k + 5] > .28 ? '#facc15' : '#f87171';
      el.me.querySelector('i').style.setProperty('--cap', s.p[k + 6] * 100 + '%');
    } else el.me.style.display = 'none';

    const ch = !hide && this.controls.charge();
    el.power.style.display = ch ? 'block' : 'none';
    if (ch) el.power.firstChild.style.width = ch.v * 100 + '%';

    let hint = '';
    if (s.ph === 'kickoff' || s.ph === 'set') hint = s.set && myPi === s.set.taker ? 'กดปุ่ม ส่ง หรือ ยิง เพื่อเริ่มเล่น (ใช้จอยเลือกทิศ)' : '';
    else if (s.ph === 'so_aim' && s.so) hint = myPi === s.so.kicker ? 'ดันจอยเล็งมุม แล้วกดค้างปุ่ม ยิง เพื่อกะแรง' : myPi === s.so.keeper ? 'ดันจอยซ้าย/ขวา แล้วกดปุ่ม เพื่อเลือกทางพุ่ง' : '';
    el.hint.textContent = hint;
    this.drawMini(s);
  }
  drawMini(s) {
    const c = this.el.mini, g = c.getContext('2d'), W = c.width, H = c.height, n = this.f.n;
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(10,40,10,.45)'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2;
    g.strokeRect(1, 1, W - 2, H - 2); g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke(); g.beginPath(); g.arc(W / 2, H / 2, H * .15, 0, 7); g.stroke();
    const X = (x) => (x / this.f.L + .5) * (W - 10) + 5, Y = (z) => (z / this.f.W + .5) * (H - 10) + 5;
    const col = this.view.kits.field, mine = s.c[this.me];
    for (let i = 0; i < n * 2; i++) {
      g.beginPath(); g.arc(X(s.p[i * PF]), Y(s.p[i * PF + 1]), i === mine ? 7 : 5.5, 0, 7);
      g.fillStyle = col[i < n ? 0 : 1].shirt; g.fill();
      g.lineWidth = i === mine ? 3.5 : 1.5; g.strokeStyle = i === mine ? '#19e6ff' : col[i < n ? 0 : 1].alt; g.stroke();
    }
    g.beginPath(); g.arc(X(s.b[0]), Y(s.b[2]), 4, 0, 7); g.fillStyle = '#ffef5a'; g.fill();
  }
  banner(html, ms) {
    const b = this.el.banner;
    b.innerHTML = html; b.classList.add('show');
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => b.classList.remove('show'), ms);
  }
  toast(text) {
    const d = document.createElement('div');
    d.className = 'toast'; d.textContent = text;
    this.root.querySelector('.hud').appendChild(d);
    setTimeout(() => d.remove(), 2000);
  }

  // ---------- แผงสถิติ / เมนู ----------
  closePanel() { this.panel = ''; this.paused = false; this.el.panel.className = 'panel'; this.el.panel.innerHTML = ''; }
  openPanel(kind, html) { this.panel = kind; this.el.panel.className = 'panel open'; this.el.panel.innerHTML = `<div class="card">${html}</div>`; }
  statsHTML(s) {
    const [a, b] = s.st, poss = a.poss + b.poss || 1, pa = Math.round((a.poss / poss) * 100);
    const rate = (x) => (x.passes ? Math.round((x.passOk / x.passes) * 100) : 0);
    const rows = [['ครองบอล %', pa, 100 - pa], ['ยิงทั้งหมด', a.shots, b.shots], ['ยิงตรงกรอบ', a.on, b.on], ['ยิงนอกกรอบ', a.off, b.off], ['ส่งบอล', a.passes, b.passes], ['ส่งสำเร็จ %', rate(a), rate(b)], ['แย่งบอลได้', a.tackles, b.tackles], ['ฟาวล์', a.fouls, b.fouls], ['เตะมุม', a.corners, b.corners], ['เซฟ', a.saves, b.saves]];
    const k = this.view.kits.field;
    return `<div class="stats">${rows.map(([n, x, y]) => { const m = x + y || 1; return `<div><b>${x}</b><span>${n}</span><b>${y}</b><i><u style="width:${(x / m) * 100}%;background:${k[0].shirt}"></u><u style="width:${(y / m) * 100}%;background:${k[1].shirt}"></u></i></div>`; }).join('')}</div>`;
  }
  resultHead(s) {
    const t = this.cfg.teams;
    const pens = s.so ? `<small>จุดโทษ ${s.so.r[0].reduce((x, y) => x + y, 0)} - ${s.so.r[1].reduce((x, y) => x + y, 0)}</small>` : '';
    return `<div class="rhead"><div><img src="${crestURL(t[0].crest)}" alt=""><span>${esc(t[0].name)}</span></div><strong>${s.sc[0]} - ${s.sc[1]}${pens}</strong><div><img src="${crestURL(t[1].crest)}" alt=""><span>${esc(t[1].name)}</span></div></div>`;
  }
  showStats(s, when) {
    if (when === 'half' && this.phase !== 'halftime') return;
    const clips = this.clips.filter((c) => when === 'full' || c.half === 1);
    this.openPanel('stats', `<h2>${when === 'half' ? 'พักครึ่ง' : 'จบการแข่งขัน'}</h2>${this.resultHead(s)}${this.statsHTML(s)}
      ${when === 'half' ? '<p class="muted">เปลี่ยนตัวได้ก่อนเริ่มครึ่งหลัง</p>' : '<p class="muted" data-msg></p>'}
      <div class="row">${clips.length ? '<button class="btn" data-a="hl">ดูไฮไลท์อีกครั้ง</button>' : ''}
      ${when === 'half' ? '<button class="btn" data-a="subs">เปลี่ยนตัว</button><button class="btn main" data-a="go">พร้อมเล่นครึ่งหลัง</button>' : '<button class="btn main" data-a="exit">กลับเมนู</button>'}</div>`);
    this.bindPanel(s, when);
    if (this.resultMsg) this.setResultMsg(this.resultMsg);
  }
  setResultMsg(text) { this.resultMsg = text; const m = this.el.panel.querySelector('[data-msg]'); if (m) m.textContent = text; }
  bindPanel(s, when) {
    this.el.panel.querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => {
      const a = b.dataset.a;
      if (a === 'exit') return this.exit();
      if (a === 'go') { this.sendReady('halftime'); b.textContent = 'รออีกฝ่าย…'; b.disabled = true; }
      if (a === 'subs') this.showSubs(() => this.showStats(s, when));
      if (a === 'hl') { const list = this.clips.filter((c) => when === 'full' || c.half === 1); this.closePanel(); this.startReel(list, () => this.showStats(s, when)); }
    }));
  }
  latest() { return this.sim ? this.sim.snapshot() : this.buffer[this.buffer.length - 1]?.s; }
  showSubs(back) {
    const s = this.latest(), n = this.f.n, side = this.mySide, team = this.cfg.teams[side];
    const limit = this.f.subs, done = s.subs[side];
    let out = null;
    const draw = () => {
      const now = this.latest();
      const on = now.ids.slice(side * n, side * n + n);
      this.queued = (this.queued || []).filter((q) => !on.includes(q.pid));
      const waiting = new Set(this.queued.map((q) => q.pid));
      const bench = team.lineup.filter((i) => !on.includes(i) && !waiting.has(i) && (n === 5 || !now.used[side].includes(i)));
      const next = (slot) => { const q = this.queued.find((x) => x.slot === slot); return q ? ` <small>⇄ ${esc(team.players[q.pid].name)} รอเข้า</small>` : ''; };
      this.openPanel('subs', `<h2>เปลี่ยนตัว</h2><p class="muted">${limit > 20 ? 'ฟุตซอลเปลี่ยนได้ไม่จำกัด' : `เปลี่ยนแล้ว ${done}/${limit} คน`} · แตะคนที่จะออก แล้วแตะคนที่จะเข้า${n === 5 ? '' : ' (มีผลตอนบอลตาย)'}</p>
        <div class="subs"><div><h3>ในสนาม</h3>${on.map((pid, slot) => { const p = team.players[pid], k = (side * n + slot) * PF; return `<button class="pl ${out === slot ? 'sel' : ''}" data-out="${slot}"><b>${p.num}</b><span>${esc(p.name)}${next(slot)}</span><i><u style="width:${now.p[k + 5] * 100}%"></u></i></button>`; }).join('')}</div>
        <div><h3>ตัวสำรอง</h3>${bench.map((pid) => { const p = team.players[pid]; return `<button class="pl" data-in="${pid}"><b>${p.num}</b><span>${esc(p.name)}</span><small>${p.pos}</small></button>`; }).join('') || '<p class="muted">ไม่มีตัวสำรองเหลือ</p>'}</div></div>
        <div class="row"><button class="btn main" data-back>เสร็จแล้ว</button></div>`);
      this.el.panel.querySelectorAll('[data-out]').forEach((b) => (b.onclick = () => { out = +b.dataset.out; draw(); }));
      this.el.panel.querySelectorAll('[data-in]').forEach((b) => (b.onclick = () => {
        if (out == null) return this.toast('แตะคนที่จะเปลี่ยนออกก่อน');
        const pid = +b.dataset.in;
        if (this.queued.some((q) => q.slot === out)) return this.toast('ตำแหน่งนี้มีคนรอเข้าอยู่แล้ว');
        if (this.sim) { if (!this.sim.requestSub(side, out, pid)) return this.toast('เปลี่ยนคนนี้ไม่ได้'); }
        else this.room.send('sub', { slot: out, pid }, this.hostPeer);
        this.queued.push({ slot: out, pid });
        this.toast('ส่งคำสั่งเปลี่ยนตัวแล้ว');
        out = null; setTimeout(() => this.panel === 'subs' && draw(), 400);
      }));
      this.el.panel.querySelector('[data-back]').onclick = () => { this.closePanel(); back?.(); };
    };
    draw();
  }
  openMenu() {
    if (this.panel) return;
    if (this.role === 'local') this.paused = true;
    const draw = () => {
      const c = this.camera, q = store.get('quality', 'mid');
      this.openPanel('menu', `<h2>${this.role === 'local' ? 'หยุดพัก' : 'เมนู (เกมออนไลน์ยังเดินต่อ)'}</h2>
        <h3>มุมกล้องถ่ายทอดสด</h3><div class="chips">${CAMERAS.map(([k, n]) => `<button class="chip ${c.mode === k ? 'on' : ''}" data-cam="${k}">${n}</button>`).join('')}</div>
        <label class="slider">ระยะกล้อง <input type="range" min="0.65" max="1.5" step="0.05" value="${c.zoom}" data-zoom></label>
        <label class="slider">ความสูงกล้อง <input type="range" min="0.6" max="1.6" step="0.05" value="${c.tall}" data-tall></label>
        <div class="row"><button class="btn" data-m="sound">เสียง: ${audio.soundOn() ? 'เปิด' : 'ปิด'}</button>${this.sim && this.cfg.mode === 'shootout' ? '' : '<button class="btn" data-m="subs">เปลี่ยนตัว</button>'}<button class="btn" data-m="stats">สถิติ</button></div>
        <p class="muted">กราฟิก (มีผลแมตช์ถัดไป)</p><div class="chips">${[['low', 'ประหยัด'], ['mid', 'ปกติ'], ['high', 'สวยสุด']].map(([k, n]) => `<button class="chip ${q === k ? 'on' : ''}" data-q="${k}">${n}</button>`).join('')}</div>
        <p class="muted">ท่าประกบ: ตอนไม่มีบอล กดปุ่ม <b>บีบ</b> ค้างไว้ แล้วแตะจอย 2 ครั้ง</p>
        <div class="row"><button class="btn danger" data-m="quit">ออกจากแมตช์</button><button class="btn main" data-m="resume">เล่นต่อ</button></div>`);
      const p = this.el.panel;
      p.querySelectorAll('[data-cam]').forEach((b) => (b.onclick = () => { c.mode = b.dataset.cam; store.set('camera', c); draw(); }));
      p.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => { store.set('quality', b.dataset.q); draw(); }));
      p.querySelector('[data-zoom]').oninput = (e) => { c.zoom = +e.target.value; store.set('camera', c); };
      p.querySelector('[data-tall]').oninput = (e) => { c.tall = +e.target.value; store.set('camera', c); };
      p.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => {
        const m = b.dataset.m;
        if (m === 'resume') this.closePanel();
        else if (m === 'sound') { audio.setSound(!audio.soundOn()); draw(); }
        else if (m === 'subs') this.showSubs(() => { this.paused = false; });
        else if (m === 'stats') { const s = this.latest(); this.openPanel('menu', `<h2>สถิติ</h2>${this.resultHead(s)}${this.statsHTML(s)}<div class="row"><button class="btn main" data-back>กลับ</button></div>`); this.el.panel.querySelector('[data-back]').onclick = draw; }
        else if (m === 'quit') this.exit();
      }));
    };
    draw();
  }
  destroy() {
    if (this.done) return;
    this.done = true;
    cancelAnimationFrame(this.raf); clearInterval(this.bg); clearTimeout(this.reelTimer); clearTimeout(this.bannerTimer);
    window.removeEventListener('resize', this.onResize);
    this.controls.destroy(); this.view.dispose(); audio.crowdStop();
    this.root.innerHTML = '';
  }
  exit() {
    if (this.room) { this.room.send(this.role === 'host' ? 'end' : 'bye', {}); }
    this.destroy();
    this.onExit();
  }
}
