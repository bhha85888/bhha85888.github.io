// ห้องออนไลน์: Supabase Realtime สำหรับนัดพบ และ WebRTC ต่อตรงระหว่างเครื่องตอนแข่ง
import { createClient } from '@supabase/supabase-js';

export const SB_URL = 'https://oohytthbhuxvvrmjxlzl.supabase.co';
// คีย์สาธารณะ (anon) ตัวเดียวกับเกมอื่นบนเว็บนี้ ตารางของเกมเข้าได้ผ่านฟังก์ชันเท่านั้น
export const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9vaHl0dGhiaHV4dnZybWp4bHpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxNTI3OTQsImV4cCI6MjA5NTcyODc5NH0.g1tAPmBxzMulnhsVzNRFsxbntw4BXkpv6wWLuy3DnsE';
export const sb = createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false }, realtime: { params: { eventsPerSecond: 40 } } });

export const myPeer = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
// โหมดทดสอบในเครื่องเดียว ใช้ได้เฉพาะ localhost
const MOCK = location.hostname === 'localhost' && location.search.includes('mock');
const ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun.cloudflare.com:3478' }] };

export class Room {
  constructor(code, meta) {
    this.code = code; this.meta = { ...meta, at: Date.now() }; this.handlers = {}; this.peers = []; this.links = new Map(); this.peerFns = []; this.closed = false;
  }
  on(type, fn) { this.handlers[type] = fn; return this; }
  onPeers(fn) { this.peerFns.push(fn); fn(this.peers); }
  setPeers(list) {
    this.peers = list.sort((a, b) => a.at - b.at);
    for (const fn of this.peerFns) fn(this.peers);
  }
  receive(m) {
    if (!m || m.f === myPeer || (m.to && m.to !== myPeer) || this.closed) return;
    if (m.type === 'rtc') this.signal(m.f, m.data);
    else this.handlers[m.type]?.(m.data, m.f);
  }
  async open() {
    if (MOCK) return this.openMock();
    const ch = (this.ch = sb.channel('fbl-room-' + this.code, { config: { broadcast: { self: false }, presence: { key: myPeer } } }));
    ch.on('broadcast', { event: 'm' }, (e) => this.receive(e.payload));
    ch.on('presence', { event: 'sync' }, () => {
      const st = ch.presenceState();
      this.setPeers(Object.entries(st).map(([peer, metas]) => ({ ...metas[metas.length - 1], peer })));
    });
    await new Promise((res, rej) => {
      const timer = setTimeout(() => rej(new Error('timeout')), 12000);
      ch.subscribe((s) => {
        if (s === 'SUBSCRIBED') { clearTimeout(timer); ch.track(this.meta).then(res, rej); }
        else if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT') { clearTimeout(timer); rej(new Error(s)); }
      });
    });
    await new Promise((r) => setTimeout(r, 900));
  }
  async openMock() {
    const bc = (this.bc = new BroadcastChannel('fbl-' + this.code));
    const list = new Map([[myPeer, { ...this.meta, peer: myPeer }]]);
    bc.onmessage = (e) => {
      const d = e.data;
      if (d.hello || d.here) { list.set(d.peer, { ...d.meta, peer: d.peer }); if (d.hello) bc.postMessage({ here: 1, peer: myPeer, meta: this.meta }); this.setPeers([...list.values()]); }
      else if (d.bye) { list.delete(d.peer); this.setPeers([...list.values()]); }
      else this.receive(d);
    };
    bc.postMessage({ hello: 1, peer: myPeer, meta: this.meta });
    await new Promise((r) => setTimeout(r, 500));
    this.setPeers([...list.values()]);
  }
  send(type, data, to) {
    if (this.closed) return;
    const payload = { f: myPeer, to, type, data };
    if (MOCK) this.bc.postMessage(payload);
    else this.ch.send({ type: 'broadcast', event: 'm', payload }).catch(() => {});
  }
  // ---------- ต่อตรง ----------
  link(peer) {
    let l = this.links.get(peer);
    if (l) return l;
    if (typeof RTCPeerConnection === 'undefined') return null;
    const pc = new RTCPeerConnection(ICE);
    l = { pc, dc: null, queue: [] };
    pc.onicecandidate = (e) => e.candidate && this.send('rtc', { c: e.candidate.toJSON() }, peer);
    pc.ondatachannel = (e) => this.wire(peer, l, e.channel);
    this.links.set(peer, l);
    return l;
  }
  wire(peer, l, dc) {
    l.dc = dc;
    dc.onmessage = (e) => { try { const m = JSON.parse(e.data); this.handlers[m.type]?.(m.data, peer); } catch { /* ข้อความเสีย ข้ามไป */ } };
  }
  async connect(peer) {
    const l = this.link(peer);
    if (!l || l.dc) return;
    try {
      this.wire(peer, l, l.pc.createDataChannel('g', { ordered: false, maxRetransmits: 0 }));
      await l.pc.setLocalDescription(await l.pc.createOffer());
      this.send('rtc', { d: l.pc.localDescription.toJSON() }, peer);
    } catch { /* ใช้ส่งผ่านเซิร์ฟเวอร์แทน */ }
  }
  async signal(peer, data) {
    const l = this.link(peer);
    if (!l) return;
    try {
      if (data.d) {
        await l.pc.setRemoteDescription(data.d);
        for (const c of l.queue.splice(0)) await l.pc.addIceCandidate(c);
        if (data.d.type === 'offer') { await l.pc.setLocalDescription(await l.pc.createAnswer()); this.send('rtc', { d: l.pc.localDescription.toJSON() }, peer); }
      } else if (data.c) { if (l.pc.remoteDescription) await l.pc.addIceCandidate(data.c); else l.queue.push(data.c); }
    } catch { /* ใช้ส่งผ่านเซิร์ฟเวอร์แทน */ }
  }
  direct(peer) { return this.links.get(peer)?.dc?.readyState === 'open'; }
  sendDirect(peer, type, data) {
    const dc = this.links.get(peer)?.dc;
    if (dc?.readyState !== 'open' || dc.bufferedAmount > 64000) return;
    try { dc.send(JSON.stringify({ type, data })); } catch { /* ส่งไม่ได้ รอรอบหน้า */ }
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    for (const l of this.links.values()) l.pc.close();
    this.links.clear();
    if (MOCK) { this.bc.postMessage({ bye: 1, peer: myPeer }); this.bc.close(); }
    else if (this.ch) sb.removeChannel(this.ch);
  }
}
