// ข้อมูลคงที่ของเกม และรูปแบบข้อมูลทีม
export const FORMATS = {
  futsal: { name: 'ฟุตซอล 5 คน', n: 5, L: 40, W: 22, goalW: 3, goalH: 2, areaD: 6, areaW: 12, circle: 3, spot: 6, subs: 99, range: 12, speed: 5.2, sprint: 7.0, clockMin: 20 },
  seven: { name: 'ฟุตบอล 7 คน', n: 7, L: 64, W: 44, goalW: 5.5, goalH: 2.2, areaD: 11, areaW: 24, circle: 6, spot: 8, subs: 7, range: 20, speed: 5.8, sprint: 7.9, clockMin: 30 },
  eleven: { name: 'ฟุตบอล 11 คน', n: 11, L: 105, W: 68, goalW: 7.32, goalH: 2.44, areaD: 16.5, areaW: 40.3, circle: 9.15, spot: 11, subs: 5, range: 25, speed: 6.4, sprint: 8.8, clockMin: 45 },
};

// [x, z, ตำแหน่ง]  x: -1 = ประตูเรา, +1 = ประตูคู่แข่ง
export const FORMATIONS = {
  futsal: {
    '1-2-1': [[-.95, 0, 'GK'], [-.6, 0, 'DF'], [-.1, -.6, 'MF'], [-.1, .6, 'MF'], [.4, 0, 'FW']],
    '2-2': [[-.95, 0, 'GK'], [-.55, -.45, 'DF'], [-.55, .45, 'DF'], [.25, -.45, 'FW'], [.25, .45, 'FW']],
  },
  seven: {
    '2-3-1': [[-.95, 0, 'GK'], [-.62, -.4, 'DF'], [-.62, .4, 'DF'], [-.18, -.68, 'MF'], [-.28, 0, 'MF'], [-.18, .68, 'MF'], [.38, 0, 'FW']],
    '3-2-1': [[-.95, 0, 'GK'], [-.6, -.55, 'DF'], [-.68, 0, 'DF'], [-.6, .55, 'DF'], [-.18, -.35, 'MF'], [-.18, .35, 'MF'], [.38, 0, 'FW']],
  },
  eleven: {
    '4-3-3': [[-.95, 0, 'GK'], [-.6, -.7, 'DF'], [-.68, -.25, 'DF'], [-.68, .25, 'DF'], [-.6, .7, 'DF'], [-.22, -.42, 'MF'], [-.32, 0, 'MF'], [-.22, .42, 'MF'], [.3, -.68, 'FW'], [.42, 0, 'FW'], [.3, .68, 'FW']],
    '4-4-2': [[-.95, 0, 'GK'], [-.6, -.7, 'DF'], [-.68, -.25, 'DF'], [-.68, .25, 'DF'], [-.6, .7, 'DF'], [-.15, -.74, 'MF'], [-.3, -.22, 'MF'], [-.3, .22, 'MF'], [-.15, .74, 'MF'], [.35, -.25, 'FW'], [.35, .25, 'FW']],
    '3-5-2': [[-.95, 0, 'GK'], [-.64, -.42, 'DF'], [-.7, 0, 'DF'], [-.64, .42, 'DF'], [-.2, -.78, 'MF'], [-.34, -.2, 'MF'], [-.12, 0, 'MF'], [-.34, .2, 'MF'], [-.2, .78, 'MF'], [.36, -.25, 'FW'], [.36, .25, 'FW']],
  },
};

export const SKINS = ['#ffe0c4', '#f3c7a0', '#d9a577', '#b98155', '#8d5a36', '#5d3a24'];
export const HAIR_COLORS = ['#151210', '#3b2416', '#7a4a22', '#c99a4a', '#e8d27a', '#b23a2e', '#d9d9d9', '#2d6cdf', '#e0489a'];
export const HAIRS = [['short', 'สั้น'], ['crop', 'เกรียน'], ['bald', 'โล้น'], ['side', 'แสกข้าง'], ['spiky', 'ตั้งแหลม'], ['mohawk', 'โมฮอว์ก'], ['curly', 'หยิก'], ['afro', 'แอฟโฟร'], ['long', 'ยาว'], ['pony', 'มัดหางม้า'], ['bun', 'มัดจุก'], ['band', 'คาดผม']];
export const POSITIONS = ['GK', 'DF', 'MF', 'FW'];
export const PATTERNS_KIT = [['plain', 'สีพื้น'], ['stripes', 'ลายตั้ง'], ['hoops', 'ลายขวาง'], ['halves', 'ครึ่งตัว'], ['sash', 'คาดเฉียง'], ['chevron', 'ตัววี'], ['sleeves', 'แขนต่างสี'], ['band', 'คาดอก']];

const K = (shirt, alt, pattern, shorts, socks, number) => ({ shirt, alt, pattern, shorts, socks, number });
export const KIT_PRESETS = [
  ['แดงเพลิง', K('#d81f26', '#ffffff', 'plain', '#ffffff', '#111111', '#ffffff')],
  ['เหลืองกรมท่า', K('#f7e017', '#12245c', 'sleeves', '#12245c', '#f7e017', '#12245c')],
  ['น้ำเงินคลาสสิก', K('#1546c2', '#ffffff', 'plain', '#ffffff', '#1546c2', '#ffffff')],
  ['ฟ้าขาวลายตั้ง', K('#7cc4f4', '#ffffff', 'stripes', '#111827', '#ffffff', '#111827')],
  ['ขาวล้วน', K('#f8fafc', '#c9a227', 'band', '#f8fafc', '#f8fafc', '#1f2937')],
  ['เขียวขาวขวาง', K('#0f8a47', '#ffffff', 'hoops', '#ffffff', '#0f8a47', '#111111')],
  ['ดำทอง', K('#141414', '#d4af37', 'sash', '#141414', '#d4af37', '#d4af37')],
  ['ม่วงครึ่งตัว', K('#6d28d9', '#f472b6', 'halves', '#2e1065', '#6d28d9', '#ffffff')],
  ['ส้มสายฟ้า', K('#f97316', '#111111', 'chevron', '#111111', '#f97316', '#ffffff')],
  ['แดงดำลายตั้ง', K('#c1121f', '#111111', 'stripes', '#111111', '#111111', '#ffffff')],
  ['ชมพูหวาน', K('#f472b6', '#1f2937', 'plain', '#1f2937', '#f472b6', '#ffffff')],
  ['เทอร์ควอยซ์', K('#06b6d4', '#0f172a', 'sash', '#0f172a', '#06b6d4', '#ffffff')],
];
export const GK_PRESET = K('#22c55e', '#064e3b', 'chevron', '#064e3b', '#22c55e', '#ffffff');

export const CREST_SHAPES = [['shield', 'โล่'], ['round', 'วงกลม'], ['diamond', 'ข้าวหลามตัด'], ['hex', 'หกเหลี่ยม'], ['banner', 'ธง']];
export const CREST_PATTERNS = [['plain', 'พื้น'], ['stripes', 'แถบตั้ง'], ['halves', 'ครึ่ง'], ['band', 'คาดขวาง'], ['cross', 'กากบาท'], ['quarters', 'สี่ส่วน']];
export const CREST_ICONS = [['ball', 'ลูกบอล'], ['star', 'ดาว'], ['crown', 'มงกุฎ'], ['bolt', 'สายฟ้า'], ['flame', 'เปลวไฟ'], ['mountain', 'ภูเขา'], ['wing', 'ปีก'], ['tower', 'ป้อมปราการ'], ['none', 'ไม่มี']];

export const STADIUMS = [
  { id: 'metro', name: 'สนามมหานคร', desc: 'อัฒจันทร์ 3 ชั้น จุคนเต็ม', seats: '#2347a8', rows: 20, sky: '#8fc3f2', back: 'city' },
  { id: 'arena', name: 'สังเวียนแดงเดือด', desc: 'สนามปิดมีหลังคา', seats: '#a8232b', rows: 22, sky: '#9ab8d8', back: 'roof' },
  { id: 'school', name: 'สนามโรงเรียน', desc: 'อัฒจันทร์เล็ก ต้นไม้ร่มรื่น', seats: '#8a8f98', rows: 6, sky: '#a9d5f5', back: 'trees' },
  { id: 'beach', name: 'สนามริมทะเล', desc: 'ทะเลและต้นมะพร้าว', seats: '#e7a33c', rows: 7, sky: '#7fd0f7', back: 'sea' },
  { id: 'hill', name: 'สนามเชิงเขา', desc: 'ภูเขาล้อมรอบ', seats: '#2f7d55', rows: 10, sky: '#b7d8ee', back: 'hills' },
  { id: 'gym', name: 'โรงยิมในร่ม', desc: 'เหมาะกับฟุตซอล', seats: '#44506a', rows: 8, sky: '#1b2233', back: 'gym', indoor: true },
];
export const WEATHERS = [['sunny', 'แดดจ้า'], ['cloudy', 'เมฆครึ้ม'], ['rain', 'ฝนตก (พื้นลื่น)'], ['evening', 'ยามเย็น'], ['night', 'กลางคืน เปิดไฟ'], ['fog', 'หมอกลง'], ['hot', 'ร้อนจัด (เหนื่อยไว)']];
export const PITCHES = [['vertical', 'แถบตั้ง'], ['horizontal', 'แถบนอน'], ['checker', 'ตารางหมากรุก'], ['diagonal', 'แถบเฉียง'], ['circles', 'วงกลมซ้อน'], ['plain', 'หญ้าเรียบ'], ['wood', 'พื้นไม้ (ในร่ม)'], ['court', 'พื้นยางสีน้ำเงิน']];
export const CAMERAS = [['tv', 'ถ่ายทอดสด'], ['wide', 'มุมกว้าง'], ['close', 'ติดขอบสนาม'], ['end', 'หลังประตู'], ['top', 'มุมสูง']];
export const DIFFICULTY = [['easy', 'ง่าย'], ['normal', 'ปานกลาง'], ['hard', 'ยาก']];

const rnd = (n) => Math.floor(Math.random() * n);
const FIRST = ['สมชาย', 'ธนากร', 'อนุชา', 'ปิยะ', 'วีระ', 'กิตติ', 'ณัฐวุฒิ', 'ภูมิ', 'ชยุต', 'ศุภชัย', 'จักรพงษ์', 'เอกชัย', 'ธีระ', 'พงศกร', 'วุฒิ', 'อดิศร', 'มานพ', 'สุรชัย'];
const RIVAL = ['อาทิตย์', 'กล้า', 'เดชา', 'ไชยา', 'บอล', 'เก่ง', 'นัท', 'ต้น', 'โอ๊ต', 'แบงค์', 'ฟลุ๊ค', 'บาส', 'เจ', 'ต่อ', 'หนึ่ง', 'ปอนด์', 'มิกซ์', 'แม็กซ์'];
const NUMS = [1, 2, 4, 5, 3, 8, 6, 10, 7, 9, 11, 12, 13, 14, 15, 16, 17, 18];
const POS = ['GK', 'DF', 'DF', 'DF', 'DF', 'MF', 'MF', 'MF', 'FW', 'FW', 'FW', 'GK', 'DF', 'DF', 'MF', 'MF', 'FW', 'FW'];
export const SQUAD = 18;

function randomPlayer(name, i) {
  return { name, num: NUMS[i], pos: POS[i], skin: 1 + rnd(3), hair: HAIRS[rnd(HAIRS.length)][0], hairColor: rnd(3), height: 0.94 + rnd(13) / 100, build: 0.92 + rnd(20) / 100 };
}

export function defaultTeam() {
  return {
    name: 'ทีมของฉัน', en: 'MY TEAM', code: 'MYT',
    crest: { shape: 'shield', c1: '#d81f26', c2: '#f7e017', pattern: 'stripes', icon: 'ball', text: 'MYT' },
    kit: { ...KIT_PRESETS[0][1] }, away: { ...KIT_PRESETS[2][1] }, gk: { ...GK_PRESET },
    formation: { futsal: '1-2-1', seven: '2-3-1', eleven: '4-3-3' },
    players: FIRST.map(randomPlayer), lineup: FIRST.map((_, i) => i),
  };
}

// ทีมเริ่มต้นของผู้เล่นใหม่ สุ่มชุดและตราให้ต่างกัน
export function starterTeam() {
  const t = defaultTeam(), k = rnd(KIT_PRESETS.length);
  t.kit = { ...KIT_PRESETS[k][1] };
  t.away = { ...KIT_PRESETS[(k + 4) % KIT_PRESETS.length][1] };
  t.crest = { ...t.crest, shape: CREST_SHAPES[rnd(5)][0], c1: t.kit.shirt, c2: t.kit.alt, pattern: CREST_PATTERNS[rnd(6)][0], icon: CREST_ICONS[rnd(8)][0] };
  return t;
}

export function rivalTeam() {
  const names = [['เสือเมืองย่า', 'KORAT TIGERS', 'KRT'], ['อินทรีอันดามัน', 'ANDAMAN EAGLES', 'ADM'], ['ช้างศึกเหนือ', 'NORTH WARRIORS', 'NTH'], ['ฉลามบางกอก', 'BANGKOK SHARKS', 'BKS'], ['พยัคฆ์อีสาน', 'ISAN PANTHERS', 'ISN']];
  const t = defaultTeam(), n = names[rnd(names.length)];
  [t.name, t.en, t.code] = n;
  const k = 1 + rnd(KIT_PRESETS.length - 1);
  t.kit = { ...KIT_PRESETS[k][1] };
  t.away = { ...KIT_PRESETS[(k + 4) % KIT_PRESETS.length][1] };
  t.gk = { ...GK_PRESET, shirt: '#a21caf', socks: '#a21caf' };
  t.crest = { shape: CREST_SHAPES[rnd(5)][0], c1: t.kit.shirt, c2: t.kit.alt, pattern: CREST_PATTERNS[rnd(6)][0], icon: CREST_ICONS[rnd(8)][0], text: t.code };
  t.players = RIVAL.map(randomPlayer);
  return t;
}

const hex = (v, d) => (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v) ? v : d);
const str = (v, d, n) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : d);
const num = (v, d, a, b) => (Number.isFinite(+v) ? Math.min(b, Math.max(a, +v)) : d);
const pick = (v, list, d) => (list.some((x) => (Array.isArray(x) ? x[0] : x) === v) ? v : d);

// ตรวจข้อมูลทีมที่รับมาจากเครื่องอื่นหรือจากที่บันทึกไว้
export function cleanTeam(t) {
  const d = defaultTeam();
  if (!t || typeof t !== 'object') return d;
  const kit = (k, dk) => ({
    shirt: hex(k?.shirt, dk.shirt), alt: hex(k?.alt, dk.alt), pattern: pick(k?.pattern, PATTERNS_KIT, dk.pattern),
    shorts: hex(k?.shorts, dk.shorts), socks: hex(k?.socks, dk.socks), number: hex(k?.number, dk.number),
  });
  const players = d.players.map((dp, i) => {
    const p = t.players?.[i] || {};
    return {
      name: str(p.name, dp.name, 24), num: Math.round(num(p.num, dp.num, 0, 99)), pos: pick(p.pos, POSITIONS, dp.pos),
      skin: Math.round(num(p.skin, dp.skin, 0, SKINS.length - 1)), hair: pick(p.hair, HAIRS, dp.hair),
      hairColor: Math.round(num(p.hairColor, dp.hairColor, 0, HAIR_COLORS.length - 1)),
      height: num(p.height, dp.height, 0.88, 1.14), build: num(p.build, dp.build, 0.84, 1.3),
    };
  });
  const lu = Array.isArray(t.lineup) && t.lineup.length === SQUAD && new Set(t.lineup).size === SQUAD && t.lineup.every((i) => Number.isInteger(i) && i >= 0 && i < SQUAD) ? [...t.lineup] : d.lineup;
  const form = {};
  for (const f in FORMATIONS) form[f] = FORMATIONS[f][t.formation?.[f]] ? t.formation[f] : d.formation[f];
  return {
    name: str(t.name, d.name, 28), en: str(t.en, d.en, 28), code: str(t.code, d.code, 4).toUpperCase(),
    crest: {
      shape: pick(t.crest?.shape, CREST_SHAPES, 'shield'), c1: hex(t.crest?.c1, d.crest.c1), c2: hex(t.crest?.c2, d.crest.c2),
      pattern: pick(t.crest?.pattern, CREST_PATTERNS, 'plain'), icon: pick(t.crest?.icon, CREST_ICONS, 'ball'),
      text: typeof t.crest?.text === 'string' ? t.crest.text.slice(0, 4) : d.crest.text,
    },
    kit: kit(t.kit, d.kit), away: kit(t.away, d.away), gk: kit(t.gk, d.gk), formation: form, players, lineup: lu,
  };
}

export const store = {
  get(k, d) { try { const v = localStorage.getItem('fbl_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { if (v == null) localStorage.removeItem('fbl_' + k); else localStorage.setItem('fbl_' + k, JSON.stringify(v)); } catch { /* เครื่องไม่ให้บันทึก */ } },
};

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
