// โมเดลนักเตะ 3 มิติและท่าทาง
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SKINS, HAIR_COLORS } from './data.js';
import { ANIM } from './sim.js';

const vmat = new THREE.MeshLambertMaterial({ vertexColors: true });
const geoCache = new Map();

function paint(g, hex) {
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
const cyl = (rt, rb, h, color, y = 0, seg = 8) => paint(new THREE.CylinderGeometry(rt, rb, h, seg).translate(0, y, 0), color);
const sph = (r, color, x = 0, y = 0, z = 0, w = 12, h = 9) => paint(new THREE.SphereGeometry(r, w, h).translate(x, y, z), color);
const box = (w, h, d, color, x = 0, y = 0, z = 0) => paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), color);
const cap = (r, theta, color, tilt = -.32) => paint(new THREE.SphereGeometry(r, 14, 9, 0, Math.PI * 2, 0, theta).rotateX(tilt), color);
function cached(key, make) {
  if (!geoCache.has(key)) { const g = mergeGeometries(make(), false); geoCache.set(key, g); }
  return geoCache.get(key);
}

function hairParts(style, c) {
  const R = .132;
  const base = () => cap(R + .008, Math.PI * .5, c);
  if (style === 'bald') return [];
  if (style === 'crop') return [cap(R + .003, Math.PI * .46, c)];
  if (style === 'short') return [base()];
  if (style === 'side') return [base(), box(.17, .045, .08, c, .035, .11, .07)];
  if (style === 'spiky') return [base(), ...[-.07, 0, .07].flatMap((x) => [-.05, .04].map((z) => paint(new THREE.ConeGeometry(.033, .1, 6).translate(x, .16, z), c)))];
  if (style === 'mohawk') return [cap(R + .002, Math.PI * .44, c), ...[-.09, -.045, 0, .045, .085].map((z) => paint(new THREE.ConeGeometry(.028, .11, 5).translate(0, .155 - Math.abs(z) * .35, z), c))];
  if (style === 'curly') return [base(), ...Array.from({ length: 16 }, (_, i) => { const a = i * 2.4, t = .25 + (i % 4) * .26; return sph(.042, c, Math.sin(t) * Math.cos(a) * R, Math.cos(t) * R + .02, Math.sin(t) * Math.sin(a) * R - .02, 6, 5); })];
  if (style === 'afro') return [sph(.175, c, 0, .075, -.045)];
  if (style === 'long') return [base(), box(.23, .22, .08, c, 0, -.05, -.095), box(.05, .18, .13, c, .12, -.03, -.035), box(.05, .18, .13, c, -.12, -.03, -.035)];
  if (style === 'pony') return [base(), paint(new THREE.CylinderGeometry(.04, .012, .2, 7).rotateX(.55).translate(0, -.02, -.19), c)];
  if (style === 'bun') return [base(), sph(.058, c, 0, .12, -.1)];
  if (style === 'band') return [base(), paint(new THREE.TorusGeometry(.129, .016, 5, 18).rotateX(Math.PI / 2 - .18).translate(0, .055, 0), '#f8fafc')];
  return [base()];
}

export function kitTexture(kit, num, name, crest) {
  const W = 512, H = 256, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  x.fillStyle = kit.shirt; x.fillRect(0, 0, W, H);
  x.fillStyle = kit.alt;
  const p = kit.pattern;
  if (p === 'stripes') for (let i = 0; i < 12; i++) x.fillRect((i * W) / 12 + 10, 0, W / 26, H);
  else if (p === 'hoops') for (let i = 0; i < 4; i++) x.fillRect(0, 30 + i * 62, W, 30);
  else if (p === 'halves') x.fillRect(0, 0, W / 2, H);
  else if (p === 'band') x.fillRect(0, 70, W, 46);
  else if (p === 'sash' || p === 'chevron') {
    for (const cx of [0, W]) {
      x.beginPath();
      if (p === 'sash') { x.moveTo(cx - 100, 0); x.lineTo(cx - 45, 0); x.lineTo(cx + 100, H); x.lineTo(cx + 45, H); }
      else { x.moveTo(cx - 105, 30); x.lineTo(cx, 120); x.lineTo(cx + 105, 30); x.lineTo(cx + 105, 80); x.lineTo(cx, 172); x.lineTo(cx - 105, 80); }
      x.fill();
    }
  }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  const dark = new THREE.Color(kit.number).getHSL({}).l < .5;
  x.fillStyle = kit.number; x.strokeStyle = dark ? '#ffffff' : '#000000';
  const text = (s, tx, ty, size, max) => { x.font = `900 ${size}px "Kanit", system-ui, sans-serif`; x.lineWidth = size * .14; x.strokeText(s, tx, ty, max); x.fillText(s, tx, ty, max); };
  text(String(num), W / 2, 150, 118, 130);
  text(name, W / 2, 62, 36, 170);
  text(String(num), 38, 108, 46, 50);
  if (crest) x.drawImage(crest, W - 64, 62, 52, 52);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function buildPlayer(pl, kit, { gk = false, crest = null } = {}) {
  const skin = SKINS[pl.skin], hair = HAIR_COLORS[pl.hairColor];
  const sleeve = kit.pattern === 'sleeves' ? kit.alt : kit.shirt;
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body);
  const mk = (geo, parent, x = 0, y = 0, z = 0, mat = vmat) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; };
  const joint = (parent, x, y, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };

  mk(cached('pelvis' + kit.shorts, () => [cyl(.182, .172, .22, kit.shorts).scale(1, 1, .76)]), body, 0, .93);
  const legs = [], arms = [];
  for (const s of [1, -1]) {
    const hip = joint(body, .1 * s, .91);
    mk(cached('thigh' + kit.shorts + skin, () => [cyl(.112, .094, .29, kit.shorts, -.13), cyl(.084, .072, .18, skin, -.35)]), hip);
    const knee = joint(hip, 0, -.44);
    mk(cached('shin' + kit.socks + skin, () => [cyl(.078, .056, .4, kit.socks, -.2), sph(.076, skin, 0, 0, 0, 8, 6), box(.13, .095, .27, '#151515', 0, -.43, .055), box(.134, .028, .11, '#e5e7eb', 0, -.425, .125)]), knee);
    legs.push({ hip, knee });
  }
  const torso = joint(body, 0, .99);
  const tex = kitTexture(kit, pl.num, pl.name, crest);
  const tmat = new THREE.MeshLambertMaterial({ map: tex });
  const tg = mergeGeometries([
    new THREE.CylinderGeometry(.248, .178, .52, 20, 1, true).translate(0, .26, 0),
    new THREE.SphereGeometry(.248, 20, 5, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .38, 1).translate(0, .52, 0),
  ]).scale(1, 1, .7);
  mk(tg, torso, 0, 0, 0, tmat);
  const head = joint(torso, 0, .72);
  mk(cached('head' + skin + pl.hair + hair + kit.number, () => [
    cyl(.07, .082, .14, skin, -.11), sph(.13, skin, 0, .01, 0, 16, 12),
    sph(.017, '#ffffff', .045, .02, .115, 6, 5), sph(.017, '#ffffff', -.045, .02, .115, 6, 5),
    sph(.01, '#111111', .045, .02, .13, 6, 4), sph(.01, '#111111', -.045, .02, .13, 6, 4),
    box(.04, .01, .01, hair, .046, .055, .122), box(.04, .01, .01, hair, -.046, .055, .122),
    sph(.022, skin, 0, -.02, .128, 6, 5), box(.05, .012, .01, '#8a3b36', 0, -.062, .112),
    sph(.028, skin, .13, .005, 0, 6, 5), sph(.028, skin, -.13, .005, 0, 6, 5),
    ...hairParts(pl.hair, hair),
  ]), head);
  for (const s of [1, -1]) {
    const sh = joint(torso, .268 * s, .47);
    mk(cached('upper' + sleeve + skin + gk, () => [sph(.086, sleeve, 0, -.01, 0, 8, 6), cyl(.08, .064, gk ? .3 : .19, sleeve, gk ? -.15 : -.095), cyl(.06, .054, .13, gk ? sleeve : skin, -.245)]), sh);
    const el = joint(sh, 0, -.31);
    mk(cached('fore' + skin + gk + sleeve, () => [cyl(.055, .042, .25, gk ? sleeve : skin, -.125), gk ? box(.1, .13, .08, '#f8fafc', 0, -.31, 0) : sph(.052, skin, 0, -.28, 0, 8, 6)]), el);
    arms.push({ sh, el, s });
  }
  const scale = pl.height * 1.1;
  root.scale.set(scale * pl.build, scale, scale * pl.build);
  return { root, body, torso, head, legs, arms, tex, tmat, scale, dist: Math.random() * 5, speed: 0 };
}

export function disposePlayer(m) { m.tex.dispose(); m.tmat.dispose(); m.root.traverse((o) => { if (o.isMesh && o.material === m.tmat) o.geometry.dispose(); }); }

export function animatePlayer(m, anim, at, speed, dt, { lat = 0, high = false, t = 0 } = {}) {
  const { body, torso, head, legs, arms } = m;
  m.speed += (speed - m.speed) * Math.min(1, dt * 10);
  m.dist += m.speed * dt;
  body.position.set(0, 0, 0); body.rotation.set(0, 0, 0); torso.rotation.set(0, 0, 0); head.rotation.set(0, 0, 0);
  const amp = Math.min(1, m.speed / 6.5), ph = m.dist * 2.7;
  const s = Math.sin(ph), c = Math.cos(ph);
  legs.forEach((l, i) => {
    const k = i ? -1 : 1;
    l.hip.rotation.set(k * s * amp * 1.05 - amp * .15, 0, 0);
    l.knee.rotation.set(Math.max(0, k * c) * amp * 1.5 + amp * .2 + .05, 0, 0);
  });
  arms.forEach((a, i) => {
    const k = i ? 1 : -1;
    a.sh.rotation.set(k * s * amp * .9, 0, a.s * .1);
    a.el.rotation.set(-.25 - amp * .9, 0, 0);
  });
  torso.rotation.x = amp * .2 + Math.sin(t * 2.2 + m.dist) * .012;
  torso.rotation.y = s * amp * .12;
  body.position.y = Math.abs(c) * amp * .05;

  const leg = (i, hip, knee) => { legs[i].hip.rotation.x = hip; legs[i].knee.rotation.x = knee; };
  const arm = (rx, rz, el) => arms.forEach((a) => { a.sh.rotation.set(rx, 0, a.s * rz); a.el.rotation.x = el; });
  if (anim === ANIM.KICK) {
    const k = Math.min(1, at / .3);
    const swing = k < .18 ? .9 : k < .6 ? .9 - ((k - .18) / .42) * 2.3 : -1.4 + ((k - .6) / .4) * 1.2;
    leg(1, swing, k < .3 ? 1.3 : .2); leg(0, .12, .25);
    arm(-.3, .9, -.4); torso.rotation.x = -.12;
  } else if (anim === ANIM.STAND) { leg(1, -1.0, .15); leg(0, .5, .8); torso.rotation.x = .25; arm(.2, .7, -.5); }
  else if (anim === ANIM.SLIDE) {
    body.rotation.x = -1.18; body.position.set(0, -.55, .35);
    leg(1, -.35, .05); leg(0, -.1, 1.5); arm(.6, 1.0, -.3); head.rotation.x = .7;
  } else if (anim === ANIM.FALL) {
    const k = Math.min(1, at / .28), up = Math.max(0, (at - .7) / .3);
    const q = k * (1 - up);
    body.rotation.x = 1.45 * q; body.position.set(0, -.72 * q, 0); arm(-2.4 * q, .5, -.3); leg(0, .3 * q, .9 * q); leg(1, -.2 * q, .4 * q); head.rotation.x = -.6 * q;
  } else if (anim === ANIM.DIVE) {
    const k = Math.min(1, at / .3), dir = Math.sign(lat) || 1;
    body.rotation.z = -dir * 1.38 * k;
    body.position.set(dir * .7 * k, (high ? .75 : .2) * Math.sin(Math.min(1, at / .8) * Math.PI) - .35 * k, 0);
    arm(-.1, 2.9, -.1); leg(0, .05, .2); leg(1, -.25, .5);
  } else if (anim === ANIM.CHEER) {
    arm(-.2, 2.55 + Math.sin(t * 9 + m.dist) * .2, -.3);
    body.position.y += Math.abs(Math.sin(t * 7 + m.dist)) * .28;
  } else if (anim === ANIM.JOCKEY) {
    body.position.y = -.1;
    leg(0, -.55 + s * amp * .4, .95); leg(1, -.3 - s * amp * .4, .8);
    torso.rotation.x = .38; arm(.15, .75, -.6); head.rotation.x = -.3;
  } else if (anim === ANIM.HOLD) {
    if (high) { arm(-2.9, .25, -.5); torso.rotation.x = -.1; } else arm(-.95, .02, -1.0);
  }
}
