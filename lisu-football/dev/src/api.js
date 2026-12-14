// บัญชีผู้เล่น (ใช้ร่วมกับ Turbo Rush) และข้อมูลออนไลน์
import { sb } from './net.js';

const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* บันทึกไม่ได้ */ } };

let token = get('fbl_token') || (get('fbl_out') ? null : get('trgh_token'));
export let user = null;

export async function rpc(name, args = {}) {
  const r = await sb.rpc(name, args);
  if (r.error) throw r.error;
  return r.data;
}
export const call = (name, args = {}) => rpc(name, { p_token: token, ...args });

export async function restore() {
  if (!token) return null;
  try {
    const d = await rpc('tr_me', { p_token: token });
    if (d?.id) user = { id: d.id, username: d.username };
    else { token = null; set('fbl_token', null); }
  } catch { /* ออฟไลน์ ลองใหม่รอบหน้า */ }
  return user;
}
export async function signIn(kind, username, password) {
  const d = await rpc(kind === 'register' ? 'tr_register' : 'tr_login', { p_username: username, p_password: password });
  token = d.token; user = { id: d.id, username: d.username };
  set('fbl_token', token); set('fbl_out', null);
  return user;
}
export async function signOut() {
  try { if (token && token !== get('trgh_token')) await rpc('tr_logout', { p_token: token }); } catch { /* ออกในเครื่องก็พอ */ }
  token = null; user = null; set('fbl_token', null); set('fbl_out', '1');
}
export function errText(e) {
  const m = String(e?.message || e || '');
  const map = {
    username_taken: 'ชื่อนี้มีคนใช้แล้ว ลองชื่ออื่น', bad_username: 'ชื่อผู้ใช้ต้องมี 3–20 ตัว ใช้ไทย อังกฤษ ตัวเลข และ _',
    bad_password: 'รหัสผ่านต้องมีอย่างน้อย 4 ตัว', bad_login: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', not_logged_in: 'กรุณาเข้าสู่ระบบก่อน',
    not_found: 'ไม่พบรหัสนี้', already_started: 'รายการนี้เริ่มแข่งแล้ว เข้าเพิ่มไม่ได้', full: 'รายการนี้เต็มแล้ว', not_allowed: 'ไม่มีสิทธิ์ทำรายการนี้',
    need_players: 'ต้องมีอย่างน้อย 2 ทีม', already_played: 'คู่นี้บันทึกผลไปแล้ว',
  };
  for (const k in map) if (m.includes(k)) return map[k];
  return 'ติดต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง';
}
