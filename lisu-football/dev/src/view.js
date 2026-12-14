// วาดภาพการแข่งขันจาก snapshot
import * as THREE from 'three';
import { FORMATS } from './data.js';
import { ANIM } from './sim.js';
import { buildPlayer, disposePlayer, animatePlayer } from './players.js';
import { buildStadium } from './stadium.js';
import { drawCrest } from './crest.js';

const PF = 7; // จำนวนค่าต่อนักเตะใน snapshot
const lerp = (a, b, k) => a + (b - a) * k;
const lerpAng = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

export function mixSnap(a, b, k) {
  if (!a || a === b) return b;
  const p = b.p.slice();
  for (let i = 0; i < p.length; i += PF) {
    if (Math.hypot(b.p[i] - a.p[i], b.p[i + 1] - a.p[i + 1]) > 3) continue;
    p[i] = lerp(a.p[i], b.p[i], k); p[i + 1] = lerp(a.p[i + 1], b.p[i + 1], k); p[i + 2] = lerpAng(a.p[i + 2], b.p[i + 2], k);
    if (a.p[i + 3] === b.p[i + 3] && b.p[i + 4] >= a.p[i + 4]) p[i + 4] = lerp(a.p[i + 4], b.p[i + 4], k);
  }
  const jump = Math.hypot(b.b[0] - a.b[0], b.b[2] - a.b[2]) > 6;
  return { ...b, p, b: jump ? b.b : [lerp(a.b[0], b.b[0], k), lerp(a.b[1], b.b[1], k), lerp(a.b[2], b.b[2], k)] };
}

function radialTex() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 64;
  const g = cv.getContext('2d'), r = g.createRadialGradient(32, 32, 4, 32, 32, 31);
  r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(cv);
}
function ballTex() {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128;
  const g = cv.getContext('2d'); g.fillStyle = '#fbfbfb'; g.fillRect(0, 0, 256, 128);
  g.fillStyle = '#16181d';
  const pent = (x, y, r) => { for (const ox of [-256, 0, 256]) { g.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * .4; g.lineTo(x + ox + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } };
  for (let i = 0; i < 5; i++) { pent(i * 51.2 + 10, 44, 13); pent(i * 51.2 + 36, 88, 13); }
  g.fillRect(0, 0, 256, 9); g.fillRect(0, 119, 256, 9);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function labelSprite(text) {
  const cv = document.createElement('canvas'); cv.width = 384; cv.height = 72;
  const g = cv.getContext('2d');
  g.font = '800 40px "Kanit", system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 9; g.strokeStyle = 'rgba(0,0,0,.85)'; g.lineJoin = 'round';
  g.strokeText(text, 192, 38, 370); g.fillStyle = '#fff'; g.fillText(text, 192, 38, 370);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, sizeAttenuation: false }));
  s.scale.set(.19, .0356, 1); s.renderOrder = 10;
  return s;
}

export function pickKits(t0, t1) {
  const dist = (a, b) => { const x = new THREE.Color(a), y = new THREE.Color(b); return Math.hypot(x.r - y.r, x.g - y.g, x.b - y.b); };
  const a = t0.kit;
  const opts = [t1.kit, t1.away, { ...t1.away, shirt: '#f8fafc', alt: '#111827', number: '#111827' }, { ...t1.away, shirt: '#111827', alt: '#f8fafc', number: '#f8fafc' }];
  const b = opts.find((k) => dist(a.shirt, k.shirt) > .42) || opts[0];
  const gk = [t0.gk, t1.gk].map((k, i) => {
    const clash = [a, b].some((o) => dist(o.shirt, k.shirt) < .35);
    return clash ? { ...k, shirt: i ? '#f472b6' : '#22d3ee', socks: i ? '#f472b6' : '#22d3ee' } : k;
  });
  return { field: [a, b], gk };
}

export class View {
  constructor(canvas, cfg) {
    this.cfg = cfg;
    this.f = FORMATS[cfg.format];
    const low = cfg.quality === 'low';
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !low, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, low ? 1 : cfg.quality === 'high' ? 2 : 1.6));
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, 2, .5, 900);
    this.stadium = buildStadium(this.scene, { ...cfg, low });
    if (cfg.quality === 'high') {
      this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      const s = this.stadium.sun; s.castShadow = true; s.shadow.mapSize.set(2048, 2048);
      Object.assign(s.shadow.camera, { left: -this.f.L * .65, right: this.f.L * .65, top: this.f.W * .8, bottom: -this.f.W * .8, near: 1, far: this.f.L * 2 });
    }
    this.kits = pickKits(cfg.teams[0], cfg.teams[1]);
    this.crests = cfg.teams.map((t) => { const c = document.createElement('canvas'); c.width = c.height = 96; drawCrest(c.getContext('2d'), t.crest, 96); return c; });
    this.models = []; this.pids = []; this.labels = new Map();
    const shadowTex = radialTex();
    this.blobGeo = new THREE.PlaneGeometry(1.15, 1.15).rotateX(-Math.PI / 2);
    this.blobMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
    this.blobs = [];
    this.ball = new THREE.Mesh(new THREE.SphereGeometry(.17, 18, 14), new THREE.MeshLambertMaterial({ map: ballTex(), emissive: '#222222' }));
    this.ball.castShadow = true;
    this.ballShadow = new THREE.Mesh(this.blobGeo, this.blobMat); this.ballShadow.scale.setScalar(.55);
    this.scene.add(this.ball, this.ballShadow);
    this.marks = [];
    this.aim = new THREE.Mesh(new THREE.RingGeometry(.22, .34, 24).rotateY(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffe600', depthTest: false, side: THREE.DoubleSide }));
    this.aim.renderOrder = 9; this.aim.visible = false; this.scene.add(this.aim);
    this.focus = new THREE.Vector3(); this.pos = new THREE.Vector3(0, 20, 30); this.look = new THREE.Vector3();
    this.fwd = [0, -1];
    this.t = 0; this.last = null; this.snapCam = true;
    this.resize();
  }
  resize() {
    const c = this.renderer.domElement, w = c.clientWidth || window.innerWidth, h = c.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1.5 ? 46 : 36;
    this.camera.updateProjectionMatrix();
  }
  model(i, side, slot, pid) {
    if (this.pids[i] === pid) return this.models[i];
    if (this.models[i]) { this.scene.remove(this.models[i].root); disposePlayer(this.models[i]); }
    const pl = this.cfg.teams[side].players[pid];
    const m = buildPlayer(pl, slot === 0 ? this.kits.gk[side] : this.kits.field[side], { gk: slot === 0, crest: this.crests[side] });
    this.scene.add(m.root);
    if (!this.blobs[i]) { this.blobs[i] = new THREE.Mesh(this.blobGeo, this.blobMat); this.scene.add(this.blobs[i]); }
    this.models[i] = m; this.pids[i] = pid;
    return m;
  }
  mark(i) {
    if (!this.marks[i]) {
      const g = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: .95, side: THREE.DoubleSide, depthWrite: false });
      const ring = new THREE.Mesh(new THREE.RingGeometry(.66, .8, 36).rotateX(-Math.PI / 2), mat);
      const fill = new THREE.Mesh(new THREE.CircleGeometry(.66, 36).rotateX(-Math.PI / 2), mat.clone());
      fill.material.opacity = .34;
      const tri = new THREE.Shape(); tri.moveTo(.3, 0); tri.lineTo(-.06, .25); tri.lineTo(-.06, -.25);
      const arrows = new THREE.Group();
      for (const x of [1.02, 1.36]) { const a = new THREE.Mesh(new THREE.ShapeGeometry(tri).rotateX(-Math.PI / 2), mat); a.position.x = x; arrows.add(a); }
      const head = new THREE.Mesh(new THREE.ConeGeometry(.24, .34, 3).rotateX(Math.PI), new THREE.MeshBasicMaterial({ depthTest: false }));
      head.renderOrder = 9;
      g.add(ring, fill, arrows, head);
      this.scene.add(g);
      this.marks[i] = { g, mat, fill, arrows, head };
    }
    return this.marks[i];
  }
  label(side, pid) {
    const key = side + ':' + pid;
    if (!this.labels.has(key)) { const s = labelSprite(this.cfg.teams[side].players[pid].name); this.scene.add(s); this.labels.set(key, s); }
    return this.labels.get(key);
  }
  // แปลงจอยสติ๊ก (ขวา, ขึ้น) เป็นทิศในสนามตามมุมกล้อง
  toWorld(jx, jy) {
    const [fx, fz] = this.fwd;
    return [-fz * jx + fx * jy, fx * jx + fz * jy];
  }
  draw(snap, dt, o = {}) {
    this.t += dt;
    const n = this.f.n, s = snap;
    const ball = this.ball, [bx, by, bz] = s.b;
    const prev = this.last;
    const vis = Math.max(.17, by + .06);
    ball.position.set(bx, vis, bz);
    if (prev) {
      const dx = bx - prev.b[0], dz = bz - prev.b[2], d = Math.hypot(dx, dz);
      if (d > .001 && d < 4) ball.rotateOnWorldAxis(new THREE.Vector3(dz / d, 0, -dx / d), d / .17);
    }
    this.ballShadow.position.set(bx, .02, bz);
    this.ballShadow.scale.setScalar(.62 / (1 + by * .25));

    for (let i = 0; i < n * 2; i++) {
      const k = i * PF, side = i < n ? 0 : 1, slot = i % n;
      const m = this.model(i, side, slot, s.ids[i]);
      const x = s.p[k], z = s.p[k + 1], dir = s.p[k + 2], anim = s.p[k + 3], at = s.p[k + 4];
      let sp = 0, vx = 0, vz = 0;
      if (prev && dt > 0) { vx = (x - prev.p[k]) / dt; vz = (z - prev.p[k + 1]) / dt; sp = Math.hypot(vx, vz); if (sp > 15) sp = vx = vz = 0; }
      m.root.position.set(x, 0, z);
      m.root.rotation.y = dir;
      let lat = vx * Math.cos(dir) - vz * Math.sin(dir);
      if (anim === ANIM.DIVE) { if (Math.abs(lat) > .5) m.lat = lat; lat = m.lat || 1; }
      animatePlayer(m, anim, at, sp, dt, { lat, high: anim === ANIM.HOLD ? by > 1.6 : by > 1.2, t: this.t });
      this.blobs[i].position.set(x, .015, z);
    }

    // วงแหวน ชื่อ และลูกศรบนนักเตะที่คนบังคับ
    for (const mk of this.marks) if (mk) mk.g.visible = false;
    for (const l of this.labels.values()) l.visible = false;
    const named = new Set();
    const showName = (i, lift = 2.35) => {
      if (i < 0 || named.has(i)) return; named.add(i);
      const l = this.label(i < n ? 0 : 1, s.ids[i]);
      l.visible = true; l.position.set(s.p[i * PF], lift + .45, s.p[i * PF + 1]);
    };
    if (!o.replay && !o.clean) {
      let mi = 0;
      for (const [id, pi] of Object.entries(s.c || {})) {
        if (pi < 0) continue;
        const mk = this.mark(mi++), mine = id === o.me, side = pi < n ? 0 : 1;
        const color = mine ? '#19e6ff' : o.mySide === side ? '#ffe600' : '#ff5a5a';
        const k = pi * PF, x = s.p[k], z = s.p[k + 1];
        mk.g.visible = true; mk.g.position.set(x, .04, z);
        mk.mat.color.set(color); mk.fill.material.color.set(color); mk.head.material.color.set(color);
        mk.fill.visible = s.p[k + 3] === ANIM.JOCKEY;
        const dir = s.p[k + 2];
        mk.arrows.rotation.y = dir - Math.PI / 2;
        mk.head.position.y = 2.32; mk.head.visible = true;
        showName(pi);
      }
      if (s.o >= 0) showName(s.o);
    }
    for (let i = this.marks.length - 1; i >= 0; i--) if (this.marks[i] && !this.marks[i].g.visible) this.marks[i].head.visible = false;

    this.aim.visible = !!o.aim;
    if (o.aim) this.aim.position.set(this.f.L / 2, o.aim[1], o.aim[0]);

    this.placeCamera(s, dt, o);
    this.stadium.update(this.t, dt, o.excite || 0, this.focus);
    this.last = s;
    this.renderer.render(this.scene, this.camera);
  }
  placeCamera(s, dt, o) {
    const f = this.f, L2 = f.L / 2;
    const base = { 5: 14.5, 7: 18, 11: 21 }[f.n] * (o.zoom || 1);
    const tall = o.tall || 1;
    const [bx, by, bz] = s.b;
    const fx = Math.max(-L2 + base * .34, Math.min(L2 - base * .34, bx));
    this.focus.x += (fx - this.focus.x) * Math.min(1, dt * 5);
    this.focus.z += (bz - this.focus.z) * Math.min(1, dt * 4);
    if (this.snapCam) { this.focus.set(fx, 0, bz); }
    const { x, z } = this.focus;
    let mode = o.cam || 'tv';
    const pos = new THREE.Vector3(), look = new THREE.Vector3();
    if (o.shootout) { pos.set(L2 - f.spot - f.goalW * 1.15 - 2.5, 2.7 + f.goalH * .4, f.goalW * .12); look.set(L2, f.goalH * .35, 0); mode = 'so'; }
    else if (o.replay) {
      const gs = Math.sign(o.replay.x) || 1, a = o.replay.angle;
      if (a === 0) { pos.set(gs * (L2 - f.areaD - 4), 2.6, f.areaW * .42); look.set(bx, .8, bz); }
      else if (a === 1) { pos.set(gs * (L2 + 6), 4.5, -bz * .3 + 3); look.set(bx, .6, bz); }
      else { pos.set(bx - gs * 9, 3.2, bz + 10); look.set(bx + gs * 1.5, .7, bz); }
    } else if (mode === 'end') {
      const d = o.attack || 1;
      pos.set(x - d * base * .92, base * .52 * tall, z * .75); look.set(x + d * base * .18, 0, z * .85);
    } else if (mode === 'top') { pos.set(x * .97, base * 1.55 * tall, z * .8 + base * .42); look.set(x, 0, z * .8 - .5); }
    else {
      const k = mode === 'wide' ? 1.42 : mode === 'close' ? .7 : 1;
      const h = (mode === 'close' ? .4 : mode === 'wide' ? .62 : .52) * tall;
      pos.set(x * .86, base * k * h, z * .42 + base * k * .93);
      look.set(x, 0, z * .72 - base * .24);
    }
    const jumpCut = this.snapCam || this.mode !== mode || (o.replay && this.angle !== o.replay.angle);
    this.mode = mode; this.angle = o.replay?.angle;
    if (jumpCut) { this.pos.copy(pos); this.look.copy(look); this.snapCam = false; }
    else { const k = Math.min(1, dt * 7); this.pos.lerp(pos, k); this.look.lerp(look, k); }
    this.camera.position.copy(this.pos);
    this.camera.lookAt(this.look);
    const dx = this.look.x - this.pos.x, dz = this.look.z - this.pos.z, d = Math.hypot(dx, dz) || 1;
    this.fwd = mode === 'end' || mode === 'so' ? [o.shootout ? 1 : o.attack || 1, 0] : mode === 'top' || mode === 'tv' || mode === 'wide' || mode === 'close' ? [0, -1] : [dx / d, dz / d];
  }
  dispose() {
    this.stadium.dispose();
    this.models.forEach((m) => m && disposePlayer(m));
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
