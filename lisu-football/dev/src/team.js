// หน้าจัดทีม: ชื่อ ตราสโมสร ชุดแข่ง นักเตะ
import * as THREE from 'three';
import { buildPlayer, disposePlayer, animatePlayer } from './players.js';
import { drawCrest, crestURL } from './crest.js';
import { FORMATS, FORMATIONS, SKINS, HAIR_COLORS, HAIRS, POSITIONS, PATTERNS_KIT, KIT_PRESETS, CREST_SHAPES, CREST_PATTERNS, CREST_ICONS, cleanTeam, store, esc } from './data.js';

class Preview {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    this.r.setSize(canvas.clientWidth || 200, canvas.clientHeight || 260, false);
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(30, (canvas.clientWidth || 200) / (canvas.clientHeight || 260), .1, 50);
    this.cam.position.set(0, 1.25, 4.6); this.cam.lookAt(0, .98, 0);
    this.scene.add(new THREE.HemisphereLight('#ffffff', '#445566', 1.9));
    const d = new THREE.DirectionalLight('#ffffff', 1.5); d.position.set(2, 3, 4); this.scene.add(d);
    this.angle = .35; this.t = 0;
    let drag = null;
    canvas.addEventListener('pointerdown', (e) => { drag = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => { if (drag != null) { this.angle += (e.clientX - drag) * .012; drag = e.clientX; } });
    canvas.addEventListener('pointerup', () => (drag = null));
    let last = performance.now();
    const loop = (now) => {
      this.raf = requestAnimationFrame(loop);
      const dt = Math.min(.05, (now - last) / 1000); last = now; this.t += dt;
      if (this.m) { this.m.root.rotation.y = this.angle; animatePlayer(this.m, 0, 0, 0, dt, { t: this.t }); }
      this.r.render(this.scene, this.cam);
    };
    this.raf = requestAnimationFrame(loop);
  }
  show(pl, kit, crest, gk) {
    if (this.m) { this.scene.remove(this.m.root); disposePlayer(this.m); }
    const c = document.createElement('canvas'); c.width = c.height = 96; drawCrest(c.getContext('2d'), crest, 96);
    this.m = buildPlayer(pl, kit, { gk, crest: c });
    this.scene.add(this.m.root);
  }
  dispose() { cancelAnimationFrame(this.raf); if (this.m) disposePlayer(this.m); this.r.dispose(); this.r.forceContextLoss(); }
}

export function teamEditor(root, initial, { onSave, onBack }) {
  let team = cleanTeam(initial), tab = 'team', kitKey = 'kit', sel = 0, swap = null, preview = null, fmt = store.get('setup', {}).format || 'eleven', dirty = false;
  const $ = (s) => root.querySelector(s);
  const chips = (list, cur, attr) => `<div class="chips">${list.map(([k, n]) => `<button class="chip ${cur === k ? 'on' : ''}" data-${attr}="${k}">${n}</button>`).join('')}</div>`;
  const color = (label, v, attr) => `<label class="color">${label}<input type="color" value="${v}" data-${attr}></label>`;
  const change = () => { dirty = true; const b = $('[data-save]'); if (b) { b.textContent = 'บันทึกทีม'; b.disabled = false; } };

  const close = () => { preview?.dispose(); preview = null; };
  function frame(body, withPreview) {
    close();
    const scroll = root.scrollTop;
    root.innerHTML = `<div class="page wide">
      <header><button class="btn ghost" data-back>‹ กลับ</button><h1>จัดทีมของฉัน</h1><button class="btn main" data-save ${dirty ? '' : 'disabled'}>${dirty ? 'บันทึกทีม' : 'บันทึกแล้ว'}</button></header>
      <nav class="tabs">${[['team', 'ทีม'], ['crest', 'ตราสโมสร'], ['kit', 'ชุดแข่ง'], ['players', 'นักเตะ']].map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-tab="${k}">${n}</button>`).join('')}</nav>
      <div class="editor ${withPreview ? 'split' : ''}">${withPreview ? '<div class="preview"><canvas></canvas><small>ลากเพื่อหมุนตัว</small></div>' : ''}<div class="fields">${body}</div></div></div>`;
    root.scrollTop = scroll;
    $('[data-back]').onclick = () => { if (dirty) save(); close(); onBack(); };
    $('[data-save]').onclick = save;
    root.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => { tab = b.dataset.tab; swap = null; root.scrollTop = 0; draw(); }));
    if (withPreview) preview = new Preview($('.preview canvas'));
  }
  function save() {
    team = cleanTeam(team); dirty = false;
    onSave(team);
    const b = $('[data-save]'); if (b) { b.textContent = 'บันทึกแล้ว'; b.disabled = true; }
  }
  const showPreview = () => {
    const pid = tab === 'players' ? sel : team.lineup[kitKey === 'gk' ? 0 : FORMATS[fmt].n - 1];
    const gk = tab === 'players' ? team.lineup[0] === sel : kitKey === 'gk';
    preview?.show(team.players[pid], tab === 'players' ? (gk ? team.gk : team.kit) : team[kitKey], team.crest, gk);
  };

  function drawTeam() {
    frame(`
      <label>ชื่อทีม (ภาษาไทยหรืออังกฤษ)<input type="text" maxlength="28" value="${esc(team.name)}" data-f="name"></label>
      <label>ชื่อภาษาอังกฤษ<input type="text" maxlength="28" value="${esc(team.en)}" data-f="en"></label>
      <label>ชื่อย่อบนแถบสกอร์ (ไม่เกิน 4 ตัว)<input type="text" maxlength="4" value="${esc(team.code)}" data-f="code"></label>
      ${Object.entries(FORMATS).map(([k, f]) => `<h3>แผนการเล่น ${f.name}</h3>${chips(Object.keys(FORMATIONS[k]).map((n) => [n, n]), team.formation[k], 'form-' + k)}`).join('')}`);
    root.querySelectorAll('[data-f]').forEach((i) => (i.oninput = () => { team[i.dataset.f] = i.value; change(); }));
    for (const k of Object.keys(FORMATS)) root.querySelectorAll(`[data-form-${k}]`).forEach((b) => (b.onclick = () => { team.formation[k] = b.getAttribute(`data-form-${k}`); change(); draw(); }));
  }
  function drawCrestTab() {
    const c = team.crest;
    frame(`<div class="crestbig"><img src="${crestURL(c, 192)}" alt="ตราสโมสร"></div>
      <h3>รูปทรง</h3>${chips(CREST_SHAPES, c.shape, 'shape')}
      <h3>ลวดลาย</h3>${chips(CREST_PATTERNS, c.pattern, 'pat')}
      <h3>สัญลักษณ์</h3>${chips(CREST_ICONS, c.icon, 'icon')}
      <div class="colors">${color('สีหลัก', c.c1, 'c1')}${color('สีรอง', c.c2, 'c2')}</div>
      <label>ตัวอักษรบนตรา (ไม่เกิน 4 ตัว)<input type="text" maxlength="4" value="${esc(c.text)}" data-text></label>`);
    const refresh = () => ($('.crestbig img').src = crestURL(team.crest, 192));
    for (const [attr, key] of [['shape', 'shape'], ['pat', 'pattern'], ['icon', 'icon']]) root.querySelectorAll(`[data-${attr}]`).forEach((b) => (b.onclick = () => { c[key] = b.getAttribute('data-' + attr); change(); draw(); }));
    for (const k of ['c1', 'c2']) $(`[data-${k}]`).oninput = (e) => { c[k] = e.target.value; change(); refresh(); };
    $('[data-text]').oninput = (e) => { c.text = e.target.value; change(); refresh(); };
  }
  function drawKit() {
    const k = team[kitKey];
    frame(`${chips([['kit', 'ชุดเหย้า'], ['away', 'ชุดเยือน'], ['gk', 'ผู้รักษาประตู']], kitKey, 'which')}
      <h3>ชุดสำเร็จรูป</h3><div class="presets">${KIT_PRESETS.map(([n, p], i) => `<button data-preset="${i}"><i style="background:linear-gradient(90deg,${p.shirt} 55%,${p.alt} 55%)"></i><u style="background:${p.shorts}"></u><span>${n}</span></button>`).join('')}</div>
      <h3>ปรับแต่งเอง</h3>${chips(PATTERNS_KIT, k.pattern, 'kp')}
      <div class="colors">${color('สีเสื้อ', k.shirt, 'kc-shirt')}${color('สีลาย', k.alt, 'kc-alt')}${color('กางเกง', k.shorts, 'kc-shorts')}${color('ถุงเท้า', k.socks, 'kc-socks')}${color('เบอร์/ชื่อ', k.number, 'kc-number')}</div>`, true);
    showPreview();
    root.querySelectorAll('[data-which]').forEach((b) => (b.onclick = () => { kitKey = b.dataset.which; draw(); }));
    root.querySelectorAll('[data-preset]').forEach((b) => (b.onclick = () => { team[kitKey] = { ...KIT_PRESETS[+b.dataset.preset][1] }; change(); draw(); }));
    root.querySelectorAll('[data-kp]').forEach((b) => (b.onclick = () => { k.pattern = b.dataset.kp; change(); draw(); }));
    let timer;
    for (const c of ['shirt', 'alt', 'shorts', 'socks', 'number']) $(`[data-kc-${c}]`).oninput = (e) => { k[c] = e.target.value; change(); clearTimeout(timer); timer = setTimeout(showPreview, 120); };
  }
  function drawPlayers() {
    const n = FORMATS[fmt].n, p = team.players[sel];
    frame(`<p class="muted">เลือกรูปแบบเพื่อดูว่าใครเป็นตัวจริง</p>${chips(Object.entries(FORMATS).map(([k, f]) => [k, f.name]), fmt, 'fmt')}
      <div class="squad">${team.lineup.map((pid, slot) => { const q = team.players[pid]; return `<button class="pl ${pid === sel ? 'sel' : ''} ${slot < n ? 'start' : ''}" data-pl="${pid}"><b>${q.num}</b><span>${esc(q.name)}</span><small>${slot < n ? FORMATIONS[fmt][team.formation[fmt]][slot][2] : 'สำรอง'}</small></button>`; }).join('')}</div>
      <div class="card sub" id="pedit">
        <div class="row between"><h3>แก้ไขนักเตะ</h3><button class="btn small ${swap != null ? 'main' : ''}" data-swap>${swap != null ? 'แตะคนที่จะสลับด้วย' : '⇅ สลับตำแหน่ง'}</button></div>
        <label>ชื่อ (ไทยหรืออังกฤษ)<input type="text" maxlength="24" value="${esc(p.name)}" data-name></label>
        <label>เบอร์เสื้อ (0–99)<input type="number" min="0" max="99" value="${p.num}" data-num></label>
        <h3>ตำแหน่งถนัด</h3>${chips(POSITIONS.map((x) => [x, x]), p.pos, 'pos')}
        <h3>สีผิว</h3><div class="sw">${SKINS.map((c, i) => `<button class="${p.skin === i ? 'on' : ''}" style="background:${c}" data-skin="${i}" aria-label="สีผิว ${i + 1}"></button>`).join('')}</div>
        <h3>ทรงผม</h3>${chips(HAIRS, p.hair, 'hair')}
        <h3>สีผม</h3><div class="sw">${HAIR_COLORS.map((c, i) => `<button class="${p.hairColor === i ? 'on' : ''}" style="background:${c}" data-hc="${i}" aria-label="สีผม ${i + 1}"></button>`).join('')}</div>
        <label class="slider">ความสูง <input type="range" min="0.88" max="1.14" step="0.01" value="${p.height}" data-height></label>
        <label class="slider">รูปร่าง (ผอม–ใหญ่) <input type="range" min="0.84" max="1.3" step="0.01" value="${p.build}" data-build></label>
      </div>`, true);
    showPreview();
    root.querySelectorAll('[data-fmt]').forEach((b) => (b.onclick = () => { fmt = b.dataset.fmt; draw(); }));
    root.querySelectorAll('[data-pl]').forEach((b) => (b.onclick = () => {
      const pid = +b.dataset.pl;
      if (swap != null && swap !== pid) {
        const i = team.lineup.indexOf(swap), j = team.lineup.indexOf(pid);
        [team.lineup[i], team.lineup[j]] = [team.lineup[j], team.lineup[i]];
        sel = swap; swap = null; change();
      } else { sel = pid; swap = null; }
      draw();
    }));
    $('[data-swap]').onclick = () => { swap = swap == null ? sel : null; draw(); };
    $('[data-name]').oninput = (e) => { p.name = e.target.value; change(); };
    $('[data-name]').onchange = () => draw();
    $('[data-num]').onchange = (e) => { p.num = Math.max(0, Math.min(99, Math.round(+e.target.value || 0))); change(); draw(); };
    const set = (attr, key, val) => root.querySelectorAll(`[data-${attr}]`).forEach((b) => (b.onclick = () => { p[key] = val(b.getAttribute('data-' + attr)); change(); draw(); }));
    set('pos', 'pos', String); set('skin', 'skin', Number); set('hair', 'hair', String); set('hc', 'hairColor', Number);
    for (const k of ['height', 'build']) $(`[data-${k}]`).onchange = (e) => { p[k] = +e.target.value; change(); showPreview(); };
  }
  function draw() { ({ team: drawTeam, crest: drawCrestTab, kit: drawKit, players: drawPlayers })[tab](); }
  draw();
  return close;
}
