// วาดตราสโมสรลง canvas
function path(ctx, shape, s) {
  const p = (x, y) => [x * s, y * s];
  ctx.beginPath();
  if (shape === 'round') ctx.arc(s / 2, s / 2, s * 0.46, 0, Math.PI * 2);
  else if (shape === 'diamond') { ctx.moveTo(...p(.5, .03)); ctx.lineTo(...p(.95, .5)); ctx.lineTo(...p(.5, .97)); ctx.lineTo(...p(.05, .5)); }
  else if (shape === 'hex') { ctx.moveTo(...p(.5, .03)); ctx.lineTo(...p(.91, .26)); ctx.lineTo(...p(.91, .74)); ctx.lineTo(...p(.5, .97)); ctx.lineTo(...p(.09, .74)); ctx.lineTo(...p(.09, .26)); }
  else if (shape === 'banner') { ctx.moveTo(...p(.1, .06)); ctx.lineTo(...p(.9, .06)); ctx.lineTo(...p(.9, .95)); ctx.lineTo(...p(.5, .78)); ctx.lineTo(...p(.1, .95)); }
  else { ctx.moveTo(...p(.08, .08)); ctx.quadraticCurveTo(...p(.5, -.02), ...p(.92, .08)); ctx.lineTo(...p(.9, .55)); ctx.quadraticCurveTo(...p(.84, .84), ...p(.5, .98)); ctx.quadraticCurveTo(...p(.16, .84), ...p(.1, .55)); }
  ctx.closePath();
}

function icon(ctx, kind, cx, cy, r, color, back) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color; ctx.strokeStyle = back; ctx.lineWidth = r * 0.12; ctx.lineJoin = 'round';
  const poly = (pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x * r, y * r)); ctx.closePath(); ctx.stroke(); ctx.fill(); };
  if (kind === 'ball') {
    ctx.beginPath(); ctx.arc(0, 0, r * .9, 0, 7); ctx.fillStyle = '#fff'; ctx.stroke(); ctx.fill();
    ctx.fillStyle = '#111';
    const pent = (x, y, s) => { ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * .4; ctx.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); } ctx.fill(); };
    pent(0, 0, r * .32);
    for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + i * Math.PI * .4; pent(Math.cos(a) * r * .66, Math.sin(a) * r * .66, r * .18); }
  } else if (kind === 'star') {
    poly(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? .42 : 1; return [Math.cos(a) * q, Math.sin(a) * q]; }));
  } else if (kind === 'crown') poly([[-.95, .6], [-.95, -.55], [-.42, -.05], [0, -.85], [.42, -.05], [.95, -.55], [.95, .6]]);
  else if (kind === 'bolt') poly([[.2, -1], [-.6, .12], [-.08, .12], [-.25, 1], [.62, -.18], [.08, -.18], [.5, -1]]);
  else if (kind === 'flame') {
    ctx.beginPath(); ctx.moveTo(0, -r); ctx.bezierCurveTo(r * .1, -r * .4, r * .9, -r * .2, r * .7, r * .45);
    ctx.bezierCurveTo(r * .5, r * 1.1, -r * .5, r * 1.1, -r * .7, r * .45); ctx.bezierCurveTo(-r * .85, -r * .1, -r * .3, -r * .1, -r * .35, -r * .5);
    ctx.bezierCurveTo(-r * .1, -r * .3, -r * .15, -r * .7, 0, -r); ctx.stroke(); ctx.fill();
  } else if (kind === 'mountain') poly([[-1, .7], [-.4, -.35], [-.12, .1], [.25, -.75], [1, .7]]);
  else if (kind === 'wing') { for (let i = 0; i < 4; i++) poly([[-.95 + i * .15, -.7 + i * .38], [.95 - i * .2, -.55 + i * .32], [-.55 + i * .2, -.32 + i * .34]]); }
  else if (kind === 'tower') poly([[-.7, .85], [-.6, -.3], [-.85, -.3], [-.85, -.85], [-.5, -.85], [-.5, -.6], [-.18, -.6], [-.18, -.85], [.18, -.85], [.18, -.6], [.5, -.6], [.5, -.85], [.85, -.85], [.85, -.3], [.6, -.3], [.7, .85]]);
  ctx.restore();
}

export function drawCrest(ctx, c, s) {
  ctx.save();
  ctx.clearRect(0, 0, s, s);
  path(ctx, c.shape, s);
  ctx.save(); ctx.clip();
  ctx.fillStyle = c.c1; ctx.fillRect(0, 0, s, s);
  ctx.fillStyle = c.c2;
  if (c.pattern === 'stripes') for (let i = 1; i < 7; i += 2) ctx.fillRect((i * s) / 7, 0, s / 7, s);
  else if (c.pattern === 'halves') ctx.fillRect(s / 2, 0, s / 2, s);
  else if (c.pattern === 'band') ctx.fillRect(0, s * .36, s, s * .28);
  else if (c.pattern === 'cross') { ctx.fillRect(s * .4, 0, s * .2, s); ctx.fillRect(0, s * .36, s, s * .2); }
  else if (c.pattern === 'quarters') { ctx.fillRect(s / 2, 0, s / 2, s / 2); ctx.fillRect(0, s / 2, s / 2, s / 2); }
  ctx.restore();
  path(ctx, c.shape, s);
  ctx.lineWidth = s * .055; ctx.strokeStyle = '#fff'; ctx.stroke();
  ctx.lineWidth = s * .018; ctx.strokeStyle = '#111827'; ctx.stroke();
  const hasText = !!c.text;
  if (c.icon !== 'none') icon(ctx, c.icon, s / 2, s * (hasText ? .42 : .48), s * .21, '#fff', '#111827');
  if (hasText) {
    ctx.font = `900 ${s * (c.icon === 'none' ? .28 : .17)}px system-ui, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = s * .045; ctx.strokeStyle = '#111827'; ctx.fillStyle = '#fff';
    const y = s * (c.icon === 'none' ? .48 : .71);
    ctx.strokeText(c.text, s / 2, y, s * .7); ctx.fillText(c.text, s / 2, y, s * .7);
  }
  ctx.restore();
}

const cache = new Map();
export function crestURL(c, s = 96) {
  const key = JSON.stringify(c) + s;
  if (!cache.has(key)) {
    const cv = document.createElement('canvas'); cv.width = cv.height = s;
    drawCrest(cv.getContext('2d'), c, s);
    cache.set(key, cv.toDataURL());
  }
  return cache.get(key);
}
