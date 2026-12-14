// สนาม อัฒจันทร์ แฟนบอล สภาพอากาศ
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { FORMATS, STADIUMS, SKINS } from './data.js';

const rnd = Math.random;
function canvasTex(w, h, draw) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function pitchTexture(format, pattern, wet, maxW = 2048) {
  const f = FORMATS[format], M = 4, W = f.L + M * 2, D = f.W + M * 2;
  const k = maxW / W;
  return canvasTex(maxW, Math.round(D * k), (g, cw, ch) => {
    const colors = pattern === 'wood' ? ['#c58a4b', '#b97e40'] : pattern === 'court' ? ['#2463b8', '#2463b8'] : wet ? ['#3f7d2b', '#356d24'] : ['#5c9e2f', '#4c8a27'];
    const [a, b] = colors;
    g.fillStyle = a; g.fillRect(0, 0, cw, ch);
    g.fillStyle = b;
    const X = (x) => (x + W / 2) * k, Z = (z) => (z + D / 2) * k;
    const stripe = f.L / (f.n === 5 ? 8 : 14);
    if (pattern === 'vertical') for (let x = -f.L / 2, i = 0; x < f.L / 2 + M; x += stripe, i++) { if (i % 2) g.fillRect(X(x), 0, stripe * k, ch); }
    else if (pattern === 'horizontal') for (let z = -D / 2, i = 0; z < D / 2; z += stripe * .8, i++) { if (i % 2) g.fillRect(0, Z(z), cw, stripe * .8 * k); }
    else if (pattern === 'checker') for (let x = -f.L / 2, i = 0; x < f.L / 2; x += stripe, i++) for (let z = -f.W / 2, j = 0; z < f.W / 2; z += stripe, j++) { if ((i + j) % 2) g.fillRect(X(x), Z(z), stripe * k, stripe * k); }
    else if (pattern === 'diagonal') { g.save(); g.translate(cw / 2, ch / 2); g.rotate(Math.PI / 4); for (let i = -20; i < 20; i += 2) g.fillRect(i * stripe * .8 * k, -cw, stripe * .8 * k, cw * 2); g.restore(); }
    else if (pattern === 'circles') { g.strokeStyle = b; g.lineWidth = stripe * .7 * k; for (let r = stripe; r < W; r += stripe * 1.4) { g.beginPath(); g.arc(cw / 2, ch / 2, r * k, 0, 7); g.stroke(); } }
    if (pattern === 'wood') {
      for (let i = 0; i < 2600; i++) { g.fillStyle = rnd() < .5 ? 'rgba(70,40,15,.16)' : 'rgba(255,225,180,.12)'; g.fillRect(Math.floor(rnd() * 40) * (cw / 40), Math.floor(rnd() * (ch / 14)) * 14, cw / 40 - 2, 12); }
    } else if (pattern !== 'court') {
      for (let i = 0; i < 26000; i++) { g.fillStyle = rnd() < .5 ? 'rgba(0,0,0,.09)' : 'rgba(235,255,170,.09)'; g.fillRect(rnd() * cw, rnd() * ch, 2, 4 + rnd() * 4); }
    }
    // เส้นสนาม
    const lw = Math.max(2.6, .12 * k);
    g.strokeStyle = 'rgba(255,255,255,.93)'; g.fillStyle = '#fff'; g.lineWidth = lw;
    const L2 = f.L / 2, W2 = f.W / 2;
    const line = (x1, z1, x2, z2) => { g.beginPath(); g.moveTo(X(x1), Z(z1)); g.lineTo(X(x2), Z(z2)); g.stroke(); };
    const arc = (x, z, r, a0, a1) => { g.beginPath(); g.arc(X(x), Z(z), r * k, a0, a1); g.stroke(); };
    const dot = (x, z) => { g.beginPath(); g.arc(X(x), Z(z), Math.max(3, .16 * k), 0, 7); g.fill(); };
    g.strokeRect(X(-L2), Z(-W2), f.L * k, f.W * k);
    line(0, -W2, 0, W2); arc(0, 0, f.circle, 0, Math.PI * 2); dot(0, 0);
    for (const s of [-1, 1]) {
      const gx = s * L2;
      if (f.n === 5) {
        const gw = f.goalW / 2, r = f.areaD;
        arc(gx, -gw, r, s < 0 ? -Math.PI / 2 : Math.PI, s < 0 ? 0 : Math.PI * 1.5);
        arc(gx, gw, r, s < 0 ? 0 : Math.PI / 2, s < 0 ? Math.PI / 2 : Math.PI);
        line(gx - s * r, -gw, gx - s * r, gw);
        dot(gx - s * f.spot, 0);
      } else {
        g.strokeRect(X(Math.min(gx, gx - s * f.areaD)), Z(-f.areaW / 2), f.areaD * k, f.areaW * k);
        const gd = f.areaD / 3, gw2 = f.areaW * .23;
        g.strokeRect(X(Math.min(gx, gx - s * gd)), Z(-gw2), gd * k, gw2 * 2 * k);
        dot(gx - s * f.spot, 0);
        const edge = f.areaD - f.spot;
        if (edge < f.circle) { const a = Math.acos(edge / f.circle); arc(gx - s * f.spot, 0, f.circle, s < 0 ? -a : Math.PI - a, s < 0 ? a : Math.PI + a); }
      }
      for (const t of [-1, 1]) arc(gx, t * W2, 1, Math.atan2(-t, -s) - Math.PI / 4, Math.atan2(-t, -s) + Math.PI / 4);
    }
  });
}

function goalMesh(f, s) {
  const g = new THREE.Group(), gw = f.goalW / 2, H = f.goalH, x = (s * f.L) / 2, depth = 1.6;
  const white = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x333333 });
  const post = (len, px, py, pz, rx = 0) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, len, 8), white); m.position.set(px, py, pz); m.rotation.x = rx; g.add(m); };
  post(H, x, H / 2, -gw); post(H, x, H / 2, gw); post(f.goalW + .14, x, H, 0, Math.PI / 2);
  const pts = [], add = (a, b) => pts.push(...a, ...b);
  const bx = x + s * depth, tx = x + s * depth * .55, step = .26;
  for (let z = -gw; z <= gw + .01; z += step) { add([x, H, z], [tx, H, z]); add([tx, H, z], [bx, 0, z]); }
  for (let y = 0; y <= H; y += step) { const xx = bx - s * (depth * .45) * (y / H); add([xx, y, -gw], [xx, y, gw]); add([x, y, -gw], [xx, y, -gw]); add([x, y, gw], [xx, y, gw]); }
  add([x, H, -gw], [tx, H, -gw]); add([x, H, gw], [tx, H, gw]);
  for (let d = .3; d < depth; d += .3) for (const z of [-gw, gw]) add([x + s * d, 0, z], [x + s * Math.min(d, depth * .55), H, z]);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55 })));
  return g;
}

function crowdStand(group, len, rows, opts, colors, fans) {
  const steps = [];
  for (let i = 0; i < rows; i++) steps.push(new THREE.BoxGeometry(len, .5, .95).translate(0, .8 + i * .55, -i * .95));
  steps.push(new THREE.BoxGeometry(len, 1.1, .3).translate(0, .55, .6));
  const mesh = new THREE.Mesh(mergeGeometries(steps), new THREE.MeshLambertMaterial({ color: opts.seats }));
  mesh.receiveShadow = false;
  group.add(mesh);
  const spacing = opts.spacing, per = Math.floor(len / spacing), total = per * rows;
  const body = new THREE.BoxGeometry(.46, .6, .32), head = new THREE.IcosahedronGeometry(.17, 0);
  const dummy = new THREE.Object3D(), color = new THREE.Color();
  const parts = 3, chunks = [];
  for (let p = 0; p < parts; p++) {
    const b = new THREE.InstancedMesh(body, new THREE.MeshLambertMaterial(), Math.ceil(total / parts));
    const h = new THREE.InstancedMesh(head, new THREE.MeshLambertMaterial(), Math.ceil(total / parts));
    b.count = h.count = 0; chunks.push([b, h]); group.add(b, h);
  }
  for (let r = 0; r < rows; r++) for (let i = 0; i < per; i++) {
    if (rnd() > opts.fill) continue;
    const [b, h] = chunks[Math.floor(rnd() * parts)];
    const x = -len / 2 + (i + .5) * spacing + (rnd() - .5) * .2, y = 1.32 + r * .55 + rnd() * .08, z = -r * .95;
    dummy.position.set(x, y, z); dummy.rotation.y = (rnd() - .5) * .6; dummy.updateMatrix();
    b.setMatrixAt(b.count, dummy.matrix); b.setColorAt(b.count, color.set(colors[Math.floor(rnd() * colors.length)])); b.count++;
    dummy.position.y = y + .46; dummy.updateMatrix();
    h.setMatrixAt(h.count, dummy.matrix); h.setColorAt(h.count, color.set(SKINS[1 + Math.floor(rnd() * 4)])); h.count++;
  }
  fans.push(...chunks);
}

export function buildStadium(scene, { format, stadium, weather, pattern, teams, low }) {
  const f = FORMATS[format], st = STADIUMS.find((s) => s.id === stadium) || STADIUMS[0];
  const group = new THREE.Group(); scene.add(group);
  const night = weather === 'night', wet = weather === 'rain', indoor = !!st.indoor;
  const L2 = f.L / 2, W2 = f.W / 2;

  // แสงและท้องฟ้า
  const sky = { sunny: st.sky, hot: '#f3dfae', cloudy: '#a9b4bf', rain: '#707c88', evening: '#e89a6c', night: '#0b1430', fog: '#c5ced4' }[weather] || st.sky;
  scene.background = new THREE.Color(indoor ? '#1b2233' : sky);
  const size = f.L * 1.6;
  scene.fog = weather === 'fog' ? new THREE.Fog(sky, f.L * .28, f.L * 1.1) : new THREE.Fog(scene.background, size * 1.4, size * 3.4);
  const L = { sunny: [1.5, 2.1, '#fff4df'], hot: [1.55, 2.4, '#ffe9b8'], cloudy: [2.0, .8, '#e8eefc'], rain: [1.7, .65, '#cdd8ee'], evening: [1.2, 2.0, '#ff9a52'], night: [1.25, 1.55, '#e6eeff'], fog: [2.0, .7, '#ffffff'] }[weather] || [1.5, 2, '#ffffff'];
  group.add(new THREE.HemisphereLight(indoor ? '#ffffff' : night ? '#8fa5e0' : '#ffffff', '#3f5a2c', indoor ? 1.8 : L[0]));
  const sun = new THREE.DirectionalLight(indoor ? '#fff7e8' : L[2], indoor ? 1.2 : L[1]);
  sun.position.set(weather === 'evening' ? -f.L * .6 : -f.L * .2, weather === 'evening' ? f.L * .22 : f.L * .6, f.W * .45);
  group.add(sun, sun.target);
  if (night) { const s2 = new THREE.DirectionalLight('#dfe8ff', .7); s2.position.set(f.L * .5, f.L * .4, -f.W * .2); group.add(s2); }

  // พื้น
  const tex = pitchTexture(format, pattern, wet, low ? 1024 : 2048);
  tex.anisotropy = 8;
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(f.L + 8, f.W + 8).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: tex }));
  pitch.receiveShadow = true;
  group.add(pitch);
  if (wet) { const gloss = new THREE.Mesh(new THREE.PlaneGeometry(f.L, f.W).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#b9d4ff', transparent: true, opacity: .07, depthWrite: false })); gloss.position.y = .01; group.add(gloss); }
  const outer = st.back === 'sea' ? '#d9c58e' : st.back === 'gym' ? '#59606e' : st.back === 'trees' || st.back === 'hills' ? '#4d7d33' : '#56606a';
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(f.L * 8, f.L * 8).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: outer }));
  ground.position.y = -.06; group.add(ground);
  group.add(goalMesh(f, -1), goalMesh(f, 1));
  for (const x of [-L2, L2]) for (const z of [-W2, W2]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.2, 6), new THREE.MeshLambertMaterial({ color: '#e5e7eb' })); pole.position.set(x, .6, z);
    const flag = new THREE.Mesh(new THREE.BoxGeometry(.42, .28, .02), new THREE.MeshLambertMaterial({ color: '#facc15', emissive: '#554400' })); flag.position.set(x + .22, 1.06, z);
    group.add(pole, flag);
  }

  // ป้ายโฆษณา
  const adText = ['ลีซอ ฟุตบอลลีก', teams[0].name, 'LISU FOOTBALL', teams[1].name, 'เล่นกับเพื่อน'];
  const adColors = [['#0b1a5c', '#ffe600'], [teams[0].kit.shirt, teams[0].kit.number], ['#ffe600', '#0b1a5c'], [teams[1].kit.shirt, teams[1].kit.number], ['#b91c1c', '#ffffff']];
  const adTex = canvasTex(2048, 96, (g) => adText.forEach((t, i) => {
    g.fillStyle = adColors[i][0]; g.fillRect((i * 2048) / 5, 0, 2048 / 5, 96);
    g.fillStyle = adColors[i][1]; g.font = '900 52px "Kanit", system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(t, ((i + .5) * 2048) / 5, 50, 2048 / 5 - 30);
  }));
  adTex.wrapS = THREE.RepeatWrapping;
  const board = (len, x, z, ry) => {
    const t = adTex.clone(); t.repeat.set(len / 32, 1); t.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, .95), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, color: night ? '#ffffff' : '#dddddd' }));
    m.position.set(x, .5, z); m.rotation.y = ry; group.add(m);
  };
  board(f.L + 6, 0, -W2 - 3.2, 0);
  for (const s of [-1, 1]) { board(W2 - f.goalW, s * (L2 + 3.4), -(W2 + f.goalW) / 2, -s * Math.PI / 2); board(W2 - f.goalW, s * (L2 + 3.4), (W2 + f.goalW) / 2, -s * Math.PI / 2); }

  // อัฒจันทร์และแฟนบอล
  const fans = [];
  const rows = Math.min(low ? 8 : 15, st.rows), opts = { seats: st.seats, spacing: low ? 1.15 : .82, fill: .93 };
  const neutral = ['#e5e7eb', '#1f2937', '#f59e0b', '#2563eb', '#dc2626'];
  const home = [teams[0].kit.shirt, teams[0].kit.shirt, teams[0].kit.alt], away = [teams[1].kit.shirt, teams[1].kit.shirt, teams[1].kit.alt];
  const stand = (len, x, z, ry, colors) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; group.add(g); crowdStand(g, len, rows, opts, colors, fans); };
  stand(f.L + 4, 0, -W2 - 6, 0, [...home, ...away, ...neutral]);
  stand(f.W + 4, -L2 - 7.5, -1, Math.PI / 2, [...home, ...home, '#f8fafc']);
  stand(f.W + 4, L2 + 7.5, -1, -Math.PI / 2, [...away, ...away, '#f8fafc']);

  const depth = rows * .95, top = .8 + rows * .55;
  const roofMat = new THREE.MeshLambertMaterial({ color: st.back === 'roof' ? '#5b1620' : '#cbd5e1', side: THREE.DoubleSide });
  const mesh = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); group.add(m); return m; };
  if (st.back === 'roof' || st.back === 'city') {
    mesh(new THREE.BoxGeometry(f.L + 10, .35, depth * .75), roofMat, 0, top + 3.4, -W2 - 6 - depth * .72).rotation.x = .09;
    for (let x = -L2 - 4; x <= L2 + 4; x += (f.L + 8) / 8) mesh(new THREE.CylinderGeometry(.18, .18, top + 3.4, 6), roofMat, x, (top + 3.4) / 2, -W2 - 6 - depth - .6);
  }
  if (!indoor) for (const s of [-1, 1]) {
    const x = s * (L2 + 8 + depth * .6), z = -W2 - 6 - depth * .6, h = top + 9;
    mesh(new THREE.CylinderGeometry(.25, .45, h, 6), new THREE.MeshLambertMaterial({ color: '#94a3b8' }), x, h / 2, z);
    const lamp = mesh(new THREE.BoxGeometry(3.6, 2, .4), new THREE.MeshBasicMaterial({ color: night || weather === 'evening' ? '#ffffff' : '#9aa6b5', fog: false }), x, h + .6, z);
    lamp.lookAt(0, 0, 0);
    if (night) {
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(1, 'rgba(200,220,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
      glow.position.set(x, h + .6, z); glow.scale.set(11, 11, 1); group.add(glow);
    }
  }

  // ฉากหลัง
  const behind = -W2 - 6 - depth - 6;
  const lam = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
  if (st.back === 'city') {
    const win = canvasTex(64, 128, (g) => { g.fillStyle = night ? '#141c30' : '#8393a8'; g.fillRect(0, 0, 64, 128); for (let y = 6; y < 124; y += 12) for (let x = 6; x < 58; x += 12) { g.fillStyle = night && rnd() < .5 ? '#ffd86b' : '#546179'; g.fillRect(x, y, 7, 7); } });
    for (let i = 0; i < 34; i++) { const w = 5 + rnd() * 8, h = 12 + rnd() * 26; mesh(new THREE.BoxGeometry(w, h, 6), night ? new THREE.MeshBasicMaterial({ map: win }) : lam('#ffffff', { map: win }), -f.L + (i * f.L * 2) / 34 + rnd() * 4, h / 2 - 1, behind - 12 - rnd() * 24); }
  } else if (st.back === 'trees') {
    for (let i = 0; i < 70; i++) {
      const x = -f.L + rnd() * f.L * 2, z = behind - rnd() * 18 + 4, h = 2 + rnd() * 2.5;
      mesh(new THREE.CylinderGeometry(.22, .3, h, 5), lam('#6b4a2b'), x, h / 2, z);
      mesh(new THREE.IcosahedronGeometry(1.4 + rnd(), 1), lam(rnd() < .5 ? '#2f7d32' : '#3f9b3a', { flatShading: true }), x, h + 1, z);
    }
    mesh(new THREE.BoxGeometry(f.L * .7, 7, 5), lam('#f1e3c4'), 0, 3.5, behind - 24);
    mesh(new THREE.BoxGeometry(f.L * .72, 1.2, 6), lam('#b4432f'), 0, 7.6, behind - 24);
  } else if (st.back === 'sea') {
    mesh(new THREE.PlaneGeometry(f.L * 8, f.L * 3).rotateX(-Math.PI / 2), lam(night ? '#0a2c4e' : '#1f93c4'), 0, -.02, behind - 10 - f.L * 1.5);
    for (let i = 0; i < 22; i++) {
      const x = -f.L * .8 + rnd() * f.L * 1.6, z = behind + 3 - rnd() * 8, h = 5 + rnd() * 3;
      mesh(new THREE.CylinderGeometry(.18, .32, h, 6), lam('#8a6a3f'), x, h / 2, z).rotation.z = (rnd() - .5) * .25;
      for (let j = 0; j < 6; j++) { const leaf = mesh(new THREE.ConeGeometry(.45, 3, 4).rotateZ(-Math.PI / 2).translate(1.4, 0, 0).scale(1, .25, 1), lam('#2e8b3d'), x, h, z); leaf.rotation.set(0, (j * Math.PI) / 3, -.35); }
    }
  } else if (st.back === 'hills') {
    for (let i = 0; i < 14; i++) { const r = 18 + rnd() * 26, h = 12 + rnd() * 20; mesh(new THREE.ConeGeometry(r, h, 7), lam(i % 3 ? '#3f6b46' : '#56825b', { flatShading: true }), -f.L * 1.3 + (i * f.L * 2.6) / 13, h / 2 - 1, behind - 30 - rnd() * 20); }
  } else if (st.back === 'gym') {
    const wall = lam('#3a4560');
    mesh(new THREE.BoxGeometry(f.L + 40, 16, .5), wall, 0, 8, behind + 2);
    for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(.5, 16, f.W + 30), wall, s * (L2 + 8 + depth + 3), 8, -6);
    for (let x = -L2; x <= L2; x += f.L / 6) {
      mesh(new THREE.BoxGeometry(3.5, 2.2, .2), new THREE.MeshBasicMaterial({ color: night ? '#24314f' : '#bfe3ff' }), x, 10.5, behind + 2.4);
      mesh(new THREE.BoxGeometry(2.4, .2, .8), new THREE.MeshBasicMaterial({ color: '#fffbe8' }), x, 13, -W2 - 2);
    }
  }
  if (night && !indoor) {
    const pts = []; for (let i = 0; i < 500; i++) pts.push((rnd() - .5) * f.L * 6, 30 + rnd() * f.L, -f.L * 2 - rnd() * f.L);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    group.add(new THREE.Points(g, new THREE.PointsMaterial({ color: '#ffffff', size: 1.5, sizeAttenuation: false, fog: false })));
  }

  // ฝน
  let rain = null;
  if (wet && !indoor) {
    const N = low ? 500 : 1300, pos = new Float32Array(N * 6);
    for (let i = 0; i < N; i++) { const x = (rnd() - .5) * 50, y = rnd() * 18, z = (rnd() - .5) * 40; pos.set([x, y, z, x + .08, y + .75, z], i * 6); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#cfe0ff', transparent: true, opacity: .45 }));
    rain.frustumCulled = false; group.add(rain);
  }

  return {
    sun,
    update(t, dt, excite, focus) {
      fans.forEach(([b, h], i) => {
        const y = Math.max(0, Math.sin(t * (excite > .5 ? 9 : 2.4) + i * 2.1)) * (excite > .5 ? .35 : .05);
        b.position.y = h.position.y = y;
      });
      if (rain) {
        const a = rain.geometry.attributes.position.array;
        for (let i = 0; i < a.length; i += 6) { let y = a[i + 1] - dt * 24; if (y < 0) y += 18; a[i + 1] = y; a[i + 4] = y + .75; }
        rain.geometry.attributes.position.needsUpdate = true;
        rain.position.set(focus.x, 0, focus.z);
      }
    },
    dispose() {
      scene.remove(group);
      group.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
    },
  };
}
