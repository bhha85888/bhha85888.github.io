// ลีกและบอลถ้วย: จัดคู่แข่งขัน ตารางคะแนน วันแข่ง
import { call, errText, user } from './api.js';
import { FORMATS, cleanTeam, defaultTeam, esc } from './data.js';
import { crestURL } from './crest.js';

const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ลีกพบกันหมด (เลือกได้ 1 หรือ 2 เลก)
export function leagueFixtures(ids, legs = 1) {
  const list = [...ids];
  if (list.length % 2) list.push(null);
  const n = list.length, out = [];
  for (let leg = 0; leg < legs; leg++) {
    const ring = [...list];
    for (let r = 0; r < n - 1; r++) {
      for (let i = 0; i < n / 2; i++) {
        let h = ring[i], a = ring[n - 1 - i];
        if (!h || !a) continue;
        if ((r + leg + (i === 0 ? r : 0)) % 2) [h, a] = [a, h];
        out.push({ slot: out.length, round: leg * (n - 1) + r + 1, home: h, away: a, next_slot: null, next_side: null });
      }
      ring.splice(1, 0, ring.pop());
    }
  }
  return out;
}

// บอลถ้วยแพ้คัดออก ทีมที่เกินได้ผ่านเข้ารอบสองเลย
export function cupFixtures(ids) {
  const players = shuffle([...ids]);
  let size = 2;
  while (size < players.length) size *= 2;
  const byes = size - players.length;
  const pairs = [];
  let k = 0;
  for (let i = 0; i < size / 2; i++) pairs.push(i < byes ? [players[k++], null] : [players[k++], players[k++]]);
  const rounds = [];
  for (let n = size / 2; n >= 1; n /= 2) rounds.push(Array.from({ length: n }, () => ({ home: null, away: null })));
  pairs.forEach(([h, a], i) => {
    if (a) { rounds[0][i].home = h; rounds[0][i].away = a; }
    else { rounds[0][i].skip = true; rounds[1][Math.floor(i / 2)][i % 2 ? 'away' : 'home'] = h; }
  });
  const out = [];
  let slot = 0;
  rounds.forEach((r) => r.forEach((m) => (m.slot = slot++)));
  rounds.forEach((r, ri) => r.forEach((m, i) => {
    if (m.skip) return;
    const next = rounds[ri + 1]?.[Math.floor(i / 2)];
    out.push({ slot: m.slot, round: ri + 1, home: m.home, away: m.away, next_slot: next ? next.slot : null, next_side: next ? i % 2 : null });
  }));
  return out;
}

export function standings(members, fixtures) {
  const row = new Map(members.map((m) => [m.id, { m, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }]));
  for (const f of fixtures) {
    if (!f.played) continue;
    const h = row.get(f.home), a = row.get(f.away);
    if (!h || !a) continue;
    h.p++; a.p++; h.gf += f.hs; h.ga += f.as; a.gf += f.as; a.ga += f.hs;
    if (f.hs > f.as) { h.w++; a.l++; h.pts += 3; } else if (f.hs < f.as) { a.w++; h.l++; a.pts += 3; } else { h.d++; a.d++; h.pts++; a.pts++; }
  }
  return [...row.values()].sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || x.m.username.localeCompare(y.m.username, 'th'));
}

const crestOf = (m) => crestURL(cleanTeam({ ...defaultTeam(), crest: m?.crest || { shape: 'round', c1: '#64748b', c2: '#94a3b8', pattern: 'halves', icon: 'ball', text: '' } }).crest, 64);
const localTime = (iso) => { if (!iso) return ''; const d = new Date(iso); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };
const niceTime = (iso) => (iso ? new Date(iso).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }) : 'ยังไม่นัดวัน');

export function compList(root, { onBack, onOpen }) {
  root.innerHTML = `<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button><h1>ลีก / บอลถ้วย</h1></header>
    <div class="card"><h3>รายการของฉัน</h3><div data-list class="muted">กำลังโหลด…</div></div>
    <div class="card"><h3>เข้าร่วมด้วยรหัส</h3><div class="row"><input type="text" data-code maxlength="6" placeholder="รหัส 6 ตัว" autocapitalize="characters"><button class="btn main" data-join>เข้าร่วม</button></div></div>
    <div class="card"><h3>สร้างรายการใหม่</h3><label>ชื่อรายการ<input type="text" maxlength="40" data-name value="ถ้วยเพื่อนซี้"></label>
      <label>ประเภท<select data-kind><option value="league">ลีกเก็บคะแนน (พบกันหมด)</option><option value="cup">บอลถ้วยแพ้คัดออก (เสมอตัดสินจุดโทษ)</option></select></label>
      <label>รูปแบบสนาม<select data-format>${Object.entries(FORMATS).map(([k, f]) => `<option value="${k}">${f.name}</option>`).join('')}</select></label>
      <button class="btn main" data-create>สร้าง</button></div>
    <p class="err" data-err></p></div>`;
  const $ = (s) => root.querySelector(s);
  const fail = (e) => ($('[data-err]').textContent = errText(e));
  $('[data-back]').onclick = onBack;
  call('fb_comp_list').then((list) => {
    const box = $('[data-list]');
    if (!box) return;
    box.className = 'list';
    box.innerHTML = list.length ? list.map((c) => `<button data-open="${c.code}"><b>${esc(c.name)}</b><small>${c.kind === 'cup' ? 'บอลถ้วย' : 'ลีก'} · ${FORMATS[c.format].name} · ${c.members} ทีม${c.started ? '' : ' · รอเริ่ม'}</small></button>`).join('') : '<p class="muted">ยังไม่มีรายการ</p>';
    box.querySelectorAll('[data-open]').forEach((b) => (b.onclick = () => onOpen(b.dataset.open)));
  }).catch(fail);
  $('[data-join]').onclick = () => call('fb_comp_join', { p_code: $('[data-code]').value }).then(onOpen).catch(fail);
  $('[data-create]').onclick = () => call('fb_comp_create', { p_name: $('[data-name]').value, p_kind: $('[data-kind]').value, p_format: $('[data-format]').value }).then(onOpen).catch(fail);
}

export function compPage(root, code, { onBack, onPlay }) {
  let data = null, msg = '';
  const $ = (s) => root.querySelector(s);
  const load = () => call('fb_comp_get', { p_code: code }).then((d) => { data = d; draw(); }).catch((e) => {
    root.innerHTML = `<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button></header><p class="err">${errText(e)}</p></div>`;
    $('[data-back]').onclick = onBack;
  });
  const fail = (e) => { msg = errText(e); draw(); };
  function fixtureHTML(f, byId) {
    const h = byId.get(f.home), a = byId.get(f.away), mine = user && (f.home === user.id || f.away === user.id), owner = user?.id === data.owner;
    const name = (m) => (m ? `<img src="${crestOf(m)}" alt=""><span>${esc(m.team || m.username)}<small>${esc(m.username)}</small></span>` : '<span class="muted">รอผู้ชนะ</span>');
    const pens = f.hp != null && f.hp + f.ap > 0 ? `<small>จุดโทษ ${f.hp}-${f.ap}</small>` : '';
    return `<div class="fx ${mine ? 'mine' : ''}"><div class="vs"><div>${name(h)}</div><strong>${f.played ? `${f.hs} - ${f.as}${pens}` : 'พบ'}</strong><div class="r">${name(a)}</div></div>
      ${f.played ? (owner && data.kind === 'league' ? `<div class="row end"><button class="btn small" data-reset="${f.id}">ล้างผล</button></div>` : '') : `<div class="row between"><span class="muted">🗓 ${niceTime(f.at)}</span>
        ${h && a && (mine || owner) ? `<input type="datetime-local" value="${localTime(f.at)}" data-at="${f.id}" aria-label="ตั้งวันแข่ง">` : ''}
        ${h && a && mine ? `<button class="btn main small" data-play="${f.id}">เข้าสนาม</button>` : ''}</div>`}</div>`;
  }
  function draw() {
    const d = data, byId = new Map(d.members.map((m) => [m.id, m])), owner = user?.id === d.owner;
    const rounds = [...new Set(d.fixtures.map((f) => f.round))].sort((x, y) => x - y);
    const total = rounds.length ? rounds[rounds.length - 1] : 0;
    const roundName = (r) => (d.kind === 'cup' ? (r === total ? 'รอบชิงชนะเลิศ' : r === total - 1 ? 'รอบรองชนะเลิศ' : `รอบที่ ${r}`) : `นัดที่ ${r}`);
    const final = d.kind === 'cup' ? d.fixtures.find((f) => f.round === total && f.played) : null;
    const champ = final ? byId.get(final.hs > final.as || (final.hs === final.as && final.hp > final.ap) ? final.home : final.away) : null;
    root.innerHTML = `<div class="page"><header><button class="btn ghost" data-back>‹ กลับ</button><h1>${esc(d.name)}</h1><button class="btn ghost" data-reload>↻</button></header>
      <div class="card"><div class="row between"><span>รหัสเข้าร่วม <b class="code">${d.code}</b></span><button class="btn small" data-copy>คัดลอกลิงก์ชวนเพื่อน</button></div>
        <p class="muted">${d.kind === 'cup' ? 'บอลถ้วย' : 'ลีกเก็บคะแนน'} · ${FORMATS[d.format].name}</p></div>
      ${champ ? `<div class="card champ">🏆 แชมป์: ${esc(champ.team || champ.username)}</div>` : ''}
      ${!d.started ? `<div class="card"><h3>ทีมที่เข้าร่วม (${d.members.length}/16)</h3><div class="list">${d.members.map((m) => `<div class="mem"><img src="${crestOf(m)}" alt=""><b>${esc(m.team || 'ยังไม่ได้บันทึกทีม')}</b><small>${esc(m.username)}</small></div>`).join('')}</div>
        ${owner ? `${d.kind === 'league' ? '<label>จำนวนเลก<select data-legs><option value="1">พบกันครั้งเดียว</option><option value="2">เหย้า-เยือน</option></select></label>' : ''}<button class="btn main" data-start ${d.members.length < 2 ? 'disabled' : ''}>ปิดรับสมัครและจัดตารางแข่ง</button>` : '<p class="muted">รอผู้สร้างรายการกดเริ่ม</p>'}</div>` : ''}
      ${d.started && d.kind === 'league' ? `<div class="card scroll"><h3>ตารางคะแนน</h3><table><tr><th>#</th><th>ทีม</th><th>แข่ง</th><th>ช</th><th>ส</th><th>พ</th><th>ได้-เสีย</th><th>แต้ม</th></tr>
        ${standings(d.members, d.fixtures).map((r, i) => `<tr class="${r.m.id === user?.id ? 'mine' : ''}"><td>${i + 1}</td><td class="tm"><img src="${crestOf(r.m)}" alt="">${esc(r.m.team || r.m.username)}</td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf}-${r.ga}</td><td><b>${r.pts}</b></td></tr>`).join('')}</table></div>` : ''}
      ${rounds.map((r) => `<div class="card"><h3>${roundName(r)}</h3>${d.fixtures.filter((f) => f.round === r).map((f) => fixtureHTML(f, byId)).join('')}</div>`).join('')}
      <p class="err">${esc(msg)}</p>
      ${owner ? '<button class="btn danger" data-del>ลบรายการนี้</button>' : ''}</div>`;
    msg = '';
    $('[data-back]').onclick = onBack;
    $('[data-reload]').onclick = load;
    $('[data-copy]').onclick = (e) => { const url = `${location.origin}${location.pathname}?comp=${d.code}`; navigator.clipboard?.writeText(url).then(() => (e.target.textContent = 'คัดลอกแล้ว'), () => prompt('คัดลอกลิงก์นี้', url)); };
    const start = $('[data-start]');
    if (start) start.onclick = () => {
      start.disabled = true;
      const ids = d.members.map((m) => m.id);
      const fx = d.kind === 'cup' ? cupFixtures(ids) : leagueFixtures(shuffle(ids), +($('[data-legs]')?.value || 1));
      call('fb_comp_start', { p_code: d.code, p_fixtures: fx }).then(load).catch(fail);
    };
    root.querySelectorAll('[data-at]').forEach((i) => (i.onchange = () => call('fb_fixture_schedule', { p_fixture: i.dataset.at, p_at: i.value ? new Date(i.value).toISOString() : null }).then(load).catch(fail)));
    root.querySelectorAll('[data-reset]').forEach((b) => (b.onclick = () => { if (confirm('ล้างผลคู่นี้เพื่อแข่งใหม่?')) call('fb_fixture_reset', { p_fixture: b.dataset.reset }).then(load).catch(fail); }));
    root.querySelectorAll('[data-play]').forEach((b) => (b.onclick = () => { const f = d.fixtures.find((x) => x.id === b.dataset.play); onPlay(f, d); }));
    const del = $('[data-del]');
    if (del) del.onclick = () => { if (confirm(`ลบ "${d.name}" และผลแข่งทั้งหมด?`)) call('fb_comp_delete', { p_code: d.code }).then(onBack).catch(fail); };
  }
  root.innerHTML = '<div class="page"><p class="muted">กำลังโหลด…</p></div>';
  load();
}
