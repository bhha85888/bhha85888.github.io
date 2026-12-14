// เมนูหลัก ห้องแข่ง และการเริ่มแมตช์
import { FORMATS, STADIUMS, WEATHERS, PITCHES, CAMERAS, DIFFICULTY, starterTeam, rivalTeam, cleanTeam, store, esc } from './data.js';
import { crestURL } from './crest.js';
import { Match } from './match.js';
import { Room, myPeer } from './net.js';
import * as api from './api.js';
import * as audio from './audio.js';
import { teamEditor } from './team.js';
import { compList, compPage } from './comps.js';

const app = document.getElementById('app'), stage = document.getElementById('match');
if (!store.get('team', null)) store.set('team', { team: starterTeam(), at: 0 });
let team = cleanTeam(store.get('team', null)?.team);
let closeScreen = null, match = null, room = null, lobby = null;

const DEFAULT_SETUP = { format: 'eleven', halfLen: 180, difficulty: 'normal', stadium: 'metro', weather: 'sunny', pattern: 'vertical', mode: 'match' };
const setup = () => ({ ...DEFAULT_SETUP, ...store.get('setup', {}) });
const saveSetup = (s) => store.set('setup', s);

function screen(html) {
  closeScreen?.(); closeScreen = null;
  app.innerHTML = html; app.hidden = false; app.scrollTop = 0;
  return (s) => app.querySelector(s);
}
function leaveRoom() { room?.close(); room = null; lobby = null; }
const myName = () => api.user?.username || store.get('nick', '') || '';

// ---------- บัญชีและทีม ----------
async function syncTeam() {
  if (!api.user) return;
  try {
    const remote = await api.call('fb_get_team'), local = store.get('team', null);
    if (remote?.team && (!local || remote.at > local.at || local.owner !== api.user.id)) {
      team = cleanTeam(remote.team);
      store.set('team', { team, at: remote.at, owner: api.user.id });
    } else if (local) await api.call('fb_save_team', { p_team: team });
  } catch { /* ใช้ทีมในเครื่องไปก่อน */ }
}
function saveTeam(t) {
  team = t;
  store.set('team', { team, at: Date.now(), owner: api.user?.id });
  if (api.user) api.call('fb_save_team', { p_team: team }).catch(() => {});
}

// ---------- หน้าแรก ----------
function home(note = '') {
  leaveRoom();
  history.replaceState(null, '', location.pathname + (location.search.includes('mock') ? '?mock' : ''));
  const u = api.user;
  const $ = screen(`<div class="page home">
    <div class="hero"><img src="${crestURL(team.crest, 192)}" alt=""><h1>ลีซอ <em>ฟุตบอลลีก</em></h1><p>${esc(team.name)}</p></div>
    ${note ? `<p class="note">${esc(note)}</p>` : ''}
    <div class="menu">
      <button class="big" data-go="quick"><b>⚽ เล่นกับคอมพิวเตอร์</b><small>ฝึกมือ หรือเล่นคนเดียว</small></button>
      <button class="big" data-go="create"><b>👥 สร้างห้องแข่ง</b><small>ส่งลิงก์ชวนเพื่อน</small></button>
      <button class="big" data-go="join"><b>🔑 เข้าห้องด้วยรหัส</b><small>มีรหัสจากเพื่อนแล้ว</small></button>
      <button class="big" data-go="comps"><b>🏆 ลีก / บอลถ้วย</b><small>ตารางคะแนนและวันแข่ง</small></button>
      <button class="big" data-go="pens"><b>🥅 ยิงจุดโทษ</b><small>ดวล 5 ลูก</small></button>
      <button class="big" data-go="team"><b>👕 จัดทีมของฉัน</b><small>นักเตะ ชุด ตรา</small></button>
    </div>
    <div class="card account">${u ? `<div class="row between"><span>ผู้เล่น <b>${esc(u.username)}</b></span><button class="btn small" data-out>ออกจากระบบ</button></div>` : `
      <h3>สมัคร / เข้าสู่ระบบ</h3><p class="muted">ใช้บัญชีเดียวกับ Turbo Rush ได้ จำเป็นสำหรับลีกและบอลถ้วย</p>
      <input type="text" data-u placeholder="ชื่อผู้ใช้" autocomplete="username" maxlength="20"><input type="password" data-p placeholder="รหัสผ่าน (4 ตัวขึ้นไป)" autocomplete="current-password">
      <div class="row"><button class="btn main" data-auth="login">เข้าสู่ระบบ</button><button class="btn" data-auth="register">สมัครใหม่</button></div><p class="err" data-err></p>`}</div>
    <button class="btn ghost" data-sound>เสียง: ${audio.soundOn() ? 'เปิด' : 'ปิด'}</button>
  </div>`);
  app.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => {
    audio.unlock();
    ({ quick: () => quick('match'), pens: () => quick('shootout'), create: createRoom, join: joinForm, team: editTeam, comps })[b.dataset.go]();
  }));
  $('[data-sound]').onclick = () => { audio.setSound(!audio.soundOn()); home(note); };
  if (u) $('[data-out]').onclick = async () => { await api.signOut(); home(); };
  else app.querySelectorAll('[data-auth]').forEach((b) => (b.onclick = async () => {
    b.disabled = true;
    try { await api.signIn(b.dataset.auth, $('[data-u]').value.trim(), $('[data-p]').value); await syncTeam(); home(); }
    catch (e) { $('[data-err]').textContent = api.errText(e); b.disabled = false; }
  }));
}
function editTeam() {
  screen('');
  closeScreen = teamEditor(app, team, { onSave: saveTeam, onBack: () => home() });
}
function comps() {
  if (!api.user) return home('สมัครหรือเข้าสู่ระบบก่อน จึงจะใช้ลีกและบอลถ้วยได้ (อยู่ด้านล่าง)');
  leaveRoom();
  screen('');
  compList(app, { onBack: () => home(), onOpen: openComp });
}
function openComp(code) {
  leaveRoom();
  screen('');
  compPage(app, code, { onBack: comps, onPlay: fixtureRoom });
}

// ---------- ตัวเลือกการแข่ง ----------
function optionsHTML(s, { format = true, ai = true, mode = false } = {}) {
  const chips = (list, cur, key) => `<div class="chips">${list.map(([k, n]) => `<button class="chip ${String(cur) === String(k) ? 'on' : ''}" data-opt="${key}" data-val="${k}">${n}</button>`).join('')}</div>`;
  const cam = store.get('camera', { mode: 'tv', zoom: 1, tall: 1 });
  return `${mode ? `<h3>ประเภท</h3>${chips([['match', 'แข่งเต็มเกม'], ['shootout', 'ยิงจุดโทษ']], s.mode, 'mode')}` : ''}
    ${format ? `<h3>รูปแบบ</h3>${chips(Object.entries(FORMATS).map(([k, f]) => [k, f.name]), s.format, 'format')}` : ''}
    ${s.mode === 'shootout' ? '' : `<h3>เวลาครึ่งละ (เวลาจริง)</h3>${chips([[120, '2 นาที'], [180, '3 นาที'], [300, '5 นาที'], [420, '7 นาที']], s.halfLen, 'halfLen')}`}
    ${ai ? `<h3>ฝีมือคอมพิวเตอร์</h3>${chips(DIFFICULTY, s.difficulty, 'difficulty')}` : ''}
    <h3>สนามแข่ง</h3><div class="stadiums">${STADIUMS.map((t) => `<button class="${s.stadium === t.id ? 'on' : ''}" data-opt="stadium" data-val="${t.id}" style="--sky:${t.sky};--seat:${t.seats}"><i></i><b>${t.name}</b><small>${t.desc}</small></button>`).join('')}</div>
    <h3>สภาพอากาศ</h3>${chips(WEATHERS, s.weather, 'weather')}
    <h3>ลายพื้นสนาม</h3>${chips(PITCHES, s.pattern, 'pattern')}
    <h3>มุมกล้อง</h3>${chips(CAMERAS, cam.mode, 'camera')}`;
}
function bindOptions(s, redraw) {
  app.querySelectorAll('[data-opt]').forEach((b) => (b.onclick = () => {
    const k = b.dataset.opt, v = b.dataset.val;
    if (k === 'camera') store.set('camera', { ...store.get('camera', { zoom: 1, tall: 1 }), mode: v });
    else s[k] = k === 'halfLen' ? +v : v;
    saveSetup(s);
    const top = app.scrollTop;
    redraw();
    app.scrollTop = top;
  }));
}

// ---------- เล่นกับคอมพิวเตอร์ ----------
function quick(mode) {
  const s = { ...setup(), mode };
  const rival = rivalTeam();
  const draw = () => {
    const $ = screen(`<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button><h1>${mode === 'shootout' ? 'ยิงจุดโทษ' : 'เล่นกับคอมพิวเตอร์'}</h1></header>
      <div class="card matchup"><div><img src="${crestURL(team.crest)}" alt=""><b>${esc(team.name)}</b></div><strong>VS</strong><div><img src="${crestURL(rival.crest)}" alt=""><b>${esc(rival.name)}</b></div></div>
      <div class="card">${optionsHTML(s)}</div><button class="btn main xl sticky" data-start>ลงสนาม</button></div>`);
    $('[data-back]').onclick = () => home();
    bindOptions(s, draw);
    $('[data-start]').onclick = () => startMatch('local', { ...s, mode, teams: [team, rival], humans: [{ id: myPeer, side: 0 }], cup: mode === 'shootout' }, { onExit: () => quick(mode) });
  };
  draw();
}

function startMatch(role, cfg, extra) {
  closeScreen?.(); closeScreen = null;
  app.hidden = true; app.innerHTML = '';
  stage.hidden = false;
  document.body.classList.add('playing');
  try { if (matchMedia('(pointer: coarse)').matches) document.documentElement.requestFullscreen?.().then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {}); } catch { /* บางเครื่องไม่รองรับ */ }
  const done = (why) => {
    match = null; stage.hidden = true; document.body.classList.remove('playing');
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    extra.onExit(why);
  };
  try {
    match = new Match({ root: stage, role, cfg, me: myPeer, room: extra.room, hostPeer: extra.hostPeer, onExit: done, onResult: extra.onResult });
  } catch (e) {
    console.error(e);
    done();
    home('เครื่องนี้เปิดกราฟิก 3 มิติไม่ได้ ลองปิดแอปอื่นแล้วเปิดหน้าใหม่');
  }
}

// ---------- ห้องออนไลน์ ----------
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from({ length: 5 }, () => ABC[Math.floor(Math.random() * ABC.length)]).join('');

function needName(then) {
  if (myName()) return then();
  const $ = screen(`<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button><h1>ตั้งชื่อผู้เล่น</h1></header>
    <div class="card"><label>ชื่อที่เพื่อนจะเห็น<input type="text" data-nick maxlength="20"></label><button class="btn main" data-ok>ต่อไป</button></div></div>`);
  $('[data-back]').onclick = () => home();
  $('[data-ok]').onclick = () => { const v = $('[data-nick]').value.trim(); if (v) { store.set('nick', v); audio.unlock(); then(); } };
}
function createRoom() { needName(() => enterRoom(newCode(), { creator: true })); }
function joinForm() {
  const $ = screen(`<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button><h1>เข้าห้อง</h1></header>
    <div class="card"><label>รหัสห้อง<input type="text" data-code maxlength="5" autocapitalize="characters" placeholder="เช่น K7M2Q"></label><button class="btn main" data-ok>เข้าห้อง</button></div></div>`);
  $('[data-back]').onclick = () => home();
  $('[data-ok]').onclick = () => { const c = $('[data-code]').value.trim().toUpperCase(); if (c.length === 5) needName(() => enterRoom(c, {})); };
}
function fixtureRoom(fixture, comp) {
  const mine = fixture.home === api.user.id ? 0 : 1;
  enterRoom('F' + fixture.id.replace(/-/g, '').slice(0, 16), { fixture, comp, side: mine });
}

async function enterRoom(code, opts) {
  leaveRoom();
  const { creator = false, fixture = null, comp = null } = opts;
  const side = opts.side ?? (creator ? 0 : 1);
  screen(`<div class="page"><p class="muted">กำลังเชื่อมต่อห้อง…</p></div>`);
  const r = new Room(code, { name: myName(), creator, uid: api.user?.id || null });
  room = r;
  const L = (lobby = { code, fixture, comp, side, creator, members: {}, state: null, settings: { ...setup(), ...(comp ? { format: comp.format, mode: 'match' } : {}) }, inMatch: false, error: '' });

  const hostPeer = () => (fixture ? r.peers.find((p) => p.uid === fixture.home || p.uid === fixture.away)?.peer : r.peers.find((p) => p.creator)?.peer);
  const isHost = () => hostPeer() === myPeer;
  const hello = () => r.send('hello', { side: L.side, team, name: myName(), uid: api.user?.id || null });
  const members = () => r.peers.map((p) => (p.peer === myPeer ? { peer: myPeer, name: myName(), side: L.side, team, uid: api.user?.id } : L.members[p.peer] && { peer: p.peer, ...L.members[p.peer] })).filter(Boolean);
  const publish = () => {
    if (!isHost()) return;
    L.state = { settings: L.settings, inMatch: L.inMatch, list: members().map((m) => ({ peer: m.peer, name: m.name, side: m.side, team: m.team.name, crest: m.team.crest })) };
    r.send('lobby', L.state);
    draw();
  };

  r.on('hello', (d, from) => {
    if (!d || (fixture && d.uid !== fixture.home && d.uid !== fixture.away)) return;
    const side = fixture ? (d.uid === fixture.home ? 0 : 1) : d.side ? 1 : 0;
    L.members[from] = { side, team: cleanTeam(d.team), name: String(d.name || 'เพื่อน').slice(0, 20), uid: d.uid };
    if (isHost()) { r.connect(from); publish(); }
  });
  r.on('lobby', (d, from) => {
    if (from !== hostPeer() || !d?.list) return;
    L.state = d; if (d.settings) L.settings = d.settings;
    if (!match) draw();
  });
  r.on('start', (d, from) => {
    if (from !== hostPeer() || match) return;
    const cfg = { ...d.cfg, teams: d.cfg.teams.map(cleanTeam) };
    if (!cfg.humans.some((h) => h.id === myPeer)) return;
    play('guest', cfg);
  });

  function play(role, cfg) {
    startMatch(role, cfg, {
      room: r, hostPeer: hostPeer(),
      onResult: fixture ? (s) => report(s, role) : null,
      onExit: (why) => {
        if (room !== r) return;
        if (role === 'guest' && why !== 'ended') { leaveRoom(); return fixture ? openComp(comp.code) : home(); }
        L.inMatch = false;
        if (fixture && L.reported) { leaveRoom(); return openComp(comp.code); }
        draw(); if (role === 'host') publish(); else hello();
      },
    });
  }
  function report(s, role) {
    const pens = s.so ? s.so.r.map((x) => x.reduce((a, b) => a + b, 0)) : [null, null];
    const send = () => api.call('fb_fixture_result', { p_fixture: fixture.id, p_hs: s.sc[0], p_as: s.sc[1], p_hp: pens[0], p_ap: pens[1], p_stats: { home: s.st[0], away: s.st[1] } })
      .then(() => { L.reported = true; match?.setResultMsg('บันทึกผลลงตารางแล้ว'); })
      .catch((e) => {
        if (String(e.message).includes('already_played')) { L.reported = true; match?.setResultMsg('บันทึกผลลงตารางแล้ว'); }
        else match?.setResultMsg('บันทึกผลไม่สำเร็จ: ' + api.errText(e));
      });
    // เจ้าของห้องบันทึกก่อน อีกฝ่ายเป็นตัวสำรอง
    setTimeout(send, role === 'host' ? 0 : 3500);
  }
  function start() {
    const list = members(), s = L.settings;
    const cap = [0, 1].map((i) => list.find((m) => m.side === i));
    if (fixture && !(cap[0] && cap[1])) return;
    const rival = rivalTeam();
    const teams = [cap[0]?.team || rival, cap[1]?.team || rival];
    // ชื่อย่อซ้ำกันจะดูแถบสกอร์ไม่ออก
    if (teams[0].code === teams[1].code) teams[1] = { ...teams[1], code: teams[1].code.slice(0, 3) + '2' };
    const cfg = {
      ...s, teams, code,
      cup: comp ? comp.kind === 'cup' : true, mode: s.mode || 'match',
      humans: list.map((m) => ({ id: m.peer, side: m.side })),
    };
    L.inMatch = true;
    r.send('start', { cfg });
    // ส่งซ้ำอีกครั้งเผื่อข้อความแรกหาย
    setTimeout(() => L.inMatch && r.send('start', { cfg }), 1200);
    play('host', cfg);
  }

  function draw() {
    if (match || room !== r) return;
    const host = isHost(), st = host ? { settings: L.settings, list: members().map((m) => ({ peer: m.peer, name: m.name, side: m.side, team: m.team.name, crest: m.team.crest })) } : L.state;
    const list = st?.list || [];
    const link = `${location.origin}${location.pathname}?room=${code}`;
    const s = L.settings;
    const column = (i) => `<div class="side"><h3>${fixture ? (i ? 'ทีมเยือน' : 'ทีมเหย้า') : `ฝั่งที่ ${i + 1}`}</h3>${list.filter((m) => m.side === i).map((m) => `<div class="mem"><img src="${crestURL(cleanTeam({ crest: m.crest }).crest, 64)}" alt=""><b>${esc(m.name)}${m.peer === myPeer ? ' (คุณ)' : ''}</b><small>${esc(m.team)}</small></div>`).join('') || `<p class="muted">${fixture ? 'รอคู่แข่ง…' : 'คอมพิวเตอร์'}</p>`}</div>`;
    const top = app.scrollTop;
    const $ = screen(`<div class="page"><header><button class="btn ghost" data-back>‹ ออกจากห้อง</button><h1>${fixture ? esc(comp.name) : 'ห้องแข่ง'}</h1></header>
      ${fixture ? '' : `<div class="card center"><p class="muted">รหัสห้อง</p><div class="code xl">${code}</div><button class="btn main" data-copy>คัดลอกลิงก์ชวนเพื่อน</button><p class="muted small">${esc(link)}</p></div>`}
      <div class="card"><div class="sides">${column(0)}${column(1)}</div>${fixture ? '' : '<button class="btn" data-side>ย้ายไปอีกฝั่ง</button><p class="muted">อยู่ฝั่งเดียวกันได้หลายคน ช่วยกันเล่นทีมเดียว โดยใช้ทีมของคนที่เข้าฝั่งนั้นก่อน</p>'}</div>
      ${!hostPeer() ? '<div class="card"><p class="err">ยังไม่พบเจ้าของห้อง ตรวจรหัส หรือรอให้เพื่อนเปิดห้องก่อน</p></div>' : ''}
      ${host ? `<div class="card">${optionsHTML(s, { format: !comp, mode: !comp, ai: !fixture })}</div>
        <button class="btn main xl sticky" data-start ${fixture && list.length < 2 ? 'disabled' : ''}>${fixture && list.length < 2 ? 'รอคู่แข่งเข้าห้อง…' : 'เริ่มแข่ง'}</button>`
        : st ? `<div class="card center"><p>${s.mode === 'shootout' ? 'ยิงจุดโทษ' : FORMATS[s.format]?.name} · ${esc(STADIUMS.find((x) => x.id === s.stadium)?.name)}</p><p class="muted">${st.inMatch ? 'กำลังแข่งอยู่ รอแมตช์ถัดไป' : 'รอเจ้าของห้องกดเริ่ม…'}</p></div>` : ''}
    </div>`);
    app.scrollTop = top;
    $('[data-back]').onclick = () => { leaveRoom(); if (fixture) openComp(comp.code); else home(); };
    if (!fixture) {
      $('[data-copy]').onclick = (e) => { const b = e.target; (navigator.share ? navigator.share({ title: 'ลีซอ ฟุตบอลลีก', text: `มาเตะบอลกัน! รหัสห้อง ${code}`, url: link }) : navigator.clipboard.writeText(link).then(() => (b.textContent = 'คัดลอกแล้ว'))).catch(() => {}); };
      $('[data-side]').onclick = () => { L.side = 1 - L.side; audio.unlock(); hello(); if (isHost()) publish(); else draw(); };
    }
    if (host) {
      bindOptions(L.settings, () => publish());
      $('[data-start]').onclick = () => { audio.unlock(); start(); };
    }
  }

  r.onPeers((peers) => {
    if (room !== r) return;
    const alive = new Set(peers.map((p) => p.peer));
    for (const id of Object.keys(L.members)) if (!alive.has(id)) delete L.members[id];
    if (match && match.role === 'host') for (const id of [...match.sim.humans.keys()]) if (id !== myPeer && !alive.has(id)) { match.sim.removeHuman(id); match.toast('เพื่อนหลุดจากเกม คอมพิวเตอร์เล่นแทน'); }
    if (peers.length) { hello(); if (isHost()) publish(); else draw(); }
  });
  try {
    await r.open();
    if (room !== r) return;
    hello();
    if (isHost()) publish(); else draw();
    if (!fixture && !creator) setTimeout(() => room === r && !match && !hostPeer() && draw(), 3000);
  } catch {
    if (room === r) { leaveRoom(); home('เชื่อมต่อห้องไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่'); }
  }
}

// ---------- เริ่ม ----------
async function boot() {
  const q = new URLSearchParams(location.search);
  screen('<div class="page"><p class="muted">กำลังโหลด…</p></div>');
  await Promise.race([Promise.all([api.restore().then(syncTeam), document.fonts?.load('900 40px Kanit', 'ก').catch(() => {})]), new Promise((r) => setTimeout(r, 3500))]);
  if (q.get('room')) return needName(() => enterRoom(q.get('room').toUpperCase().slice(0, 5), {}));
  if (q.get('comp')) {
    if (!api.user) return home('สมัครหรือเข้าสู่ระบบก่อน แล้วกด ลีก / บอลถ้วย ใส่รหัส ' + q.get('comp').toUpperCase().slice(0, 6));
    return api.call('fb_comp_join', { p_code: q.get('comp') }).then(openComp).catch((e) => home(api.errText(e)));
  }
  home();
}
addEventListener('pointerdown', () => audio.unlock(), { once: true });
addEventListener('contextmenu', (e) => { if (document.body.classList.contains('playing')) e.preventDefault(); });
window.__fbl = { get match() { return match; } };
boot();
