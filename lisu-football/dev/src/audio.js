// เสียงสังเคราะห์ในเครื่อง ไม่ต้องโหลดไฟล์
import { store } from './data.js';

let ctx = null, master = null, crowd = null, noise = null;
let on = store.get('sound', true);

export const soundOn = () => on;
export function setSound(v) { on = v; store.set('sound', v); if (master) master.gain.value = v ? 1 : 0; }

export function unlock() {
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = on ? 1 : 0; master.connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noise.getChannelData(0);
      let last = 0;
      for (let i = 0; i < d.length; i++) { last = (last + (Math.random() * 2 - 1) * .12) * .96; d[i] = last + (Math.random() * 2 - 1) * .08; }
    }
    if (ctx.state === 'suspended') ctx.resume();
  } catch { ctx = null; }
}

function loop(freq, q, vol) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol;
  s.connect(f).connect(g).connect(master); s.start();
  return { s, g };
}
export function crowdStart() { if (ctx && !crowd) crowd = loop(520, .6, .16); }
export function crowdStop() { if (crowd) { crowd.s.stop(); crowd = null; } }
export function crowdLevel(v) { if (crowd) crowd.g.gain.setTargetAtTime(.12 + v * .6, ctx.currentTime, .4); }

export function cheer(big = true) {
  if (!ctx) return;
  const t = ctx.currentTime, c = loop(big ? 900 : 700, .4, 0);
  c.g.gain.setValueAtTime(0, t);
  c.g.gain.linearRampToValueAtTime(big ? .9 : .35, t + .15);
  c.g.gain.exponentialRampToValueAtTime(.001, t + (big ? 4 : 1.6));
  c.s.stop(t + 4.2);
}
function tone(type, f0, f1, dur, vol, delay = 0) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + delay;
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(master); o.start(t); o.stop(t + dur);
}
export function whistle(n = 1) { for (let i = 0; i < n; i++) { const long = i === n - 1 && n > 1; tone('square', 2350, 2320, long ? .7 : .28, .07, i * .34); tone('square', 2410, 2380, long ? .7 : .28, .06, i * .34); } }
export function kick(v = 15) { tone('sine', 170, 55, .12, Math.min(.5, .12 + v / 70)); tone('triangle', 420, 120, .05, .16); }
export function post() { tone('triangle', 920, 880, .5, .3); tone('sine', 1400, 1380, .35, .15); }
