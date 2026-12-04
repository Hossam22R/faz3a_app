// عُدّة سلسلة «أكتب بجمال»: مسارات التتبّع (تبدأ دائماً من اليمين)، صفوف التدريب، الطرق الكبيرة، والمشاهد
// نقطة البداية الخضراء وسهم الاتجاه يُحسبان آلياً من المسار نفسه عند العرض (ARROW_JS)، فلا يخطئ الاتجاه أبداً.
const { makeKit, MT, hd, pic } = require('../../math-levels/src/mcore');

const SERIES = 'سلسلة أكتب بجمال';
const f = v => (+v).toFixed(2);
const path = pts => 'M' + pts.map(p => `${f(p[0])} ${f(p[1])}`).join(' L');
const bez = (a, b, c, d, n = 40) => Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n, u = 1 - t;
  return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]);
});
const quad = (a, b, c, n = 40) => Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n, u = 1 - t;
  return [0, 1].map(k => u * u * a[k] + 2 * u * t * b[k] + t * t * c[k]);
});

// ===== الأشكال المفردة: (x = الحافّة اليمنى للخانة، w = عرضها، t = الأعلى، b = السطر) ← مصفوفة مقاطع، كلّ مقطع قائمة نقاط
const SHAPES = {
  h: (x, w, t, b) => [[[x, (t + b) / 2], [x - w, (t + b) / 2]]],
  v: (x, w, t, b) => [[[x - w / 2, t], [x - w / 2, b]]],
  dl: (x, w, t, b) => [[[x, t], [x - w, b]]], // من أعلى اليمين إلى أسفل اليسار
  dr: (x, w, t, b) => [[[x - w, t], [x, b]]], // من أعلى اليسار إلى أسفل اليمين
  cup: (x, w, t, b) => [bez([x, t], [x, t + (b - t) * 4 / 3], [x - w, t + (b - t) * 4 / 3], [x - w, t])],
  hump: (x, w, t, b) => [bez([x, b], [x, b - (b - t) * 4 / 3], [x - w, b - (b - t) * 4 / 3], [x - w, b])],
  ra: (x, w, t, b) => [quad([x - w * 0.2, t], [x - w * 0.25, b], [x - w, b])],
  circle: (x, w, t, b) => {
    const r = Math.min(w, b - t) / 2, cx = x - w / 2, cy = (t + b) / 2;
    return [Array.from({ length: 61 }, (_, i) => { const s = (i / 60) * 2 * Math.PI; return [cx - r * Math.sin(s), cy - r * Math.cos(s)]; })];
  },
  spiral: (x, w, t, b) => {
    const R = Math.min(w, b - t) / 2, cx = x - w / 2, cy = (t + b) / 2, turns = 2.6;
    return [Array.from({ length: 121 }, (_, i) => { const s = (i / 120) * turns * 2 * Math.PI, r = R * (i / 120); return [cx - r * Math.sin(s), cy - r * Math.cos(s)]; })];
  },
  dot: (x, w, t, b) => SHAPES.circle(x - w / 2 + 2.2, 4.4, b - 4.4, b),
  dot2: (x, w, t, b) => [...SHAPES.circle(x - w / 2 + 6, 4.4, b - 4.4, b), ...SHAPES.circle(x - w / 2 - 1.6, 4.4, b - 4.4, b)],
  dot3: (x, w, t, b) => [...SHAPES.circle(x - w / 2 + 2.2, 4.4, b - 10, b - 5.6), ...SHAPES.circle(x - w / 2 + 6, 4.4, b - 4.4, b), ...SHAPES.circle(x - w / 2 - 1.6, 4.4, b - 4.4, b)],
  // أشكال من أكثر من حركة (لكلّ حركة نقطة بداية ورقم): العموديّ أوّلاً ثمّ الأفقيّ، ومن اليمين دائماً
  cross: (x, w, t, b) => { const c = x - w / 2, m = (t + b) / 2; return [[[c, t], [c, b]], [[x, m], [x - w, m]]]; },
  x: (x, w, t, b) => [[[x, t], [x - w, b]], [[x - w, t], [x, b]]],
  // أشكال بحركة واحدة عكس عقارب الساعة (مثل الدائرة): من الزاوية العليا اليمنى
  square: (x, w, t, b) => { const d = Math.min(w, b - t), r = x - (w - d) / 2, l = r - d, tt = (t + b) / 2 - d / 2, bb = tt + d; return [[[r, tt], [l, tt], [l, bb], [r, bb], [r, tt]]]; },
  tri: (x, w, t, b) => { const c = x - w / 2; return [[[c, t], [x - w, b], [x, b], [c, t]]]; },
  // أشكال تمهيديّة تشبه الحروف (حجم الخانة كاملاً، السطر b)
  alif: (x, w, t, b) => [[[x - w / 2, t], [x - w / 2, b]]],
  ba: (x, w, t, b) => { const h = b - t; return [[...bez([x - w * 0.14, b - h * 0.42], [x - w * 0.1, b - h * 0.02], [x - w * 0.22, b], [x - w * 0.36, b], 16), ...bez([x - w * 0.36, b], [x - w * 0.6, b], [x - w * 0.84, b + h * 0.02], [x - w * 0.86, b - h * 0.34], 24).slice(1)], ...SHAPES.circle(x - w / 2 + h * 0.07, h * 0.14, b + h * 0.12, b + h * 0.26)]; },
  ra2: (x, w, t, b) => { const h = b - t; return [quad([x - w * 0.42, b - h * 0.42], [x - w * 0.42, b + h * 0.14], [x - w * 0.78, b + h * 0.26])]; },
  dal: (x, w, t, b) => { const h = b - t; return [[...quad([x - w * 0.46, b - h * 0.64], [x - w * 0.34, b - h * 0.42], [x - w * 0.31, b - h * 0.1], 16), ...quad([x - w * 0.31, b - h * 0.1], [x - w * 0.3, b], [x - w * 0.42, b], 8).slice(1), [x - w * 0.66, b - h * 0.01], [x - w * 0.69, b - h * 0.07]]]; },
  nun: (x, w, t, b) => { const h = b - t; return [bez([x - w * 0.2, b - h * 0.52], [x - w * 0.12, b + h * 0.32], [x - w * 0.8, b + h * 0.32], [x - w * 0.8, b - h * 0.24]), ...SHAPES.circle(x - w / 2 + h * 0.07, h * 0.14, b - h * 0.7, b - h * 0.56)]; },
  waw: (x, w, t, b) => {
    const h = b - t, r = h * 0.15, cx = x - w * 0.5, cy = b - h * 0.24, a0 = Math.PI * 0.25;
    // الرأس: يبدأ أسفل يمين الرأس، يصعد ويدور فوقه، ثمّ الذيل نازلاً إلى اليسار
    const head = Array.from({ length: 49 }, (_, i) => { const s = a0 + (i / 48) * 2 * Math.PI; return [cx + r * Math.sin(s), cy + r * Math.cos(s)]; });
    const e = head.at(-1);
    return [[...head, ...quad(e, [x - w * 0.36, b + h * 0.36], [x - w * 0.84, b + h * 0.3], 20).slice(1)]];
  },
};

// ===== الأنماط المتّصلة على عرض الصفّ كاملاً (من اليمين إلى اليسار)
const FLOWS = {
  zig: (R, L, t, b, s) => { const o = []; let x = R, up = false; o.push([x, b]); while (x - s >= L - 0.01) { x -= s; up = !up; o.push([x, up ? t : b]); } return [o]; },
  wave: (R, L, t, b, s) => { const o = [], m = (t + b) / 2, A = (b - t) / 2; for (let x = R; x >= L - 0.01; x -= 0.6) o.push([x, m - A * Math.sin(((R - x) / s) * Math.PI)]); return [o]; },
  teeth: (R, L, t, b, s) => { const o = []; for (let x = R; x >= L - 0.01; x -= 0.5) o.push([x, b - (b - t) * Math.abs(Math.sin(((R - x) / s) * Math.PI))]); return [o]; },
  garland: (R, L, t, b, s) => { const o = []; for (let x = R; x >= L - 0.01; x -= 0.5) o.push([x, t + (b - t) * Math.abs(Math.sin(((R - x) / s) * Math.PI))]); return [o]; },
  loops: (R, L, t, b, s) => {
    const r = (b - t) / 2, a = s / (2 * Math.PI), cy = (t + b) / 2, o = [];
    for (let k = 0; ; k += 0.05) { const x = R - r * 0.25 - a * k - r * 0.75 * Math.sin(k), y = cy + r * Math.cos(k); if (x < L) break; o.push([x, y]); }
    return [o];
  },
  line: (R, L, t, b) => [[[R, (t + b) / 2], [L, (t + b) / 2]]],
};

// ===== الرسم
const COL = { model: '#2563EB', trace: '#94A3B8' };
const pathEl = (segs, cls, color, strokes) => segs.map((s, i) => `<path class="${cls}${i && !strokes ? ' sub' : ''}"${strokes && segs.length > 1 ? ` data-n="${i + 1}"` : ''} d="${path(s)}" ${cls === 'md fd' ? `stroke="${color}" stroke-width="1.5" stroke-opacity=".3"` : cls === 'md' ? `stroke="${color}" stroke-width="1.5"` : cls === 'tr' ? `stroke="${COL.trace}" stroke-width="1.15" stroke-dasharray="0.05 2.1"` : 'stroke="none"'} fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

// صفّ واحد على سطر: kind (شكل مفرد يتكرّر) أو flow (نمط متّصل)
// mode: model | trace | alone (أوّل خانة منقّطة والباقي نقاط بداية فقط) | dots (نقاط بداية فقط)
//       fade (نموذج باهت ← منقّط ← نقاط بداية) | copy (نموذج واحد في اليمين ومساحة فارغة للنسخ)
function row(kind, { W = 172, H = 20, uw = 16, gap = 6, mode = 'trace', color = '#2563EB', band = [0.18, 0.82], s = 12, count } = {}) {
  const t = H * band[0], b = H * band[1], R = W - 3, L = 3;
  let body = '';
  const cls = mode === 'model' ? 'md' : 'tr';
  if (FLOWS[kind]) {
    const segs = FLOWS[kind](R, L, t, b, s);
    body = mode === 'fade' ? pathEl(FLOWS[kind](R, R - s * 2, t, b, s), 'md fd', color) + pathEl(FLOWS[kind](R - s * 2, R - s * 4, t, b, s), 'tr', color)
      : mode === 'copy' ? pathEl(FLOWS[kind](R, R - s * 3, t, b, s), 'md', color)
      : mode === 'alone' || mode === 'dots' ? pathEl(FLOWS[kind](R, R - s * 2, t, b, s), mode === 'dots' ? 'dt' : 'tr', color) : pathEl(segs, cls, color);
  } else {
    const n = mode === 'copy' ? 1 : count || Math.max(1, Math.floor((W - 6 + gap) / (uw + gap)));
    const span = n * uw + (n - 1) * gap, x0 = mode === 'copy' ? R - 1 : R - (W - 6 - span) / 2;
    const st = ['cross', 'x'].includes(kind);
    for (let i = 0; i < n; i++) {
      const segs = SHAPES[kind](x0 - i * (uw + gap), uw, t, b);
      const c = mode === 'model' || mode === 'copy' ? 'md' : mode === 'trace' ? 'tr' : mode === 'fade' ? (i === 0 ? 'md fd' : i === 1 ? 'tr' : 'dt') : (mode === 'alone' && i === 0) ? 'tr' : 'dt';
      body += pathEl(segs, c, color, st);
    }
  }
  const sep = mode === 'copy' ? `<line x1="${f(FLOWS[kind] ? R - s * 3 - 4 : R - 1 - uw - 4)}" x2="${f(FLOWS[kind] ? R - s * 3 - 4 : R - 1 - uw - 4)}" y1="0" y2="${H}" stroke="#94A3B8" stroke-width=".4" stroke-dasharray="1 1"/>` : '';
  const guide = sep + `<line x1="1" x2="${W - 1}" y1="${f(b)}" y2="${f(b)}" stroke="#CBD5E1" stroke-width=".35"/><line x1="1" x2="${W - 1}" y1="${f(t)}" y2="${f(t)}" stroke="#E2E8F0" stroke-width=".3" stroke-dasharray="1.5 1.5"/>`;
  return `<svg class="wr" viewBox="0 0 ${W} ${H}" style="width:100%;height:${H}mm;display:block;overflow:visible" preserveAspectRatio="xMidYMid meet">${guide}${body}</svg>`;
}

// طرق كبيرة للإصبع في مربّع واحد: list = [{ pts, a, z }] + صور إضافيّة extra = [[id, x, y, size]]
function road(list, { W = 184, H = 100, color = '#F59E0B', fill = '#FEF3C7', art = 18, extra = [], width = 15, mid = true } = {}) {
  const im = (id, x, y, s = art) => id ? `<div style="position:absolute;left:${f((x - s / 2) / W * 100)}%;top:${f((y - s / 2) / H * 100)}%;width:${s}mm;height:${s}mm">${pic(id, 'pic', true)}</div>` : '';
  const u = (p, q) => { const dx = p[0] - q[0], dy = p[1] - q[1], n = Math.hypot(dx, dy) || 1; return [dx / n, dy / n]; };
  let sv = '', ims = '';
  for (const { pts, a, z } of list) {
    const d = path(pts);
    sv += `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" stroke="${fill}" stroke-width="${width - 2.6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${mid ? `<path class="md" d="${d}" stroke="${color}" stroke-width=".9" stroke-dasharray="2.4 2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<circle cx="${f(pts[0][0])}" cy="${f(pts[0][1])}" r="${f(width * 0.24)}" fill="#16A34A"/>`}`;
    const [ax, ay] = u(pts[0], pts[Math.min(3, pts.length - 1)]), [zx, zy] = u(pts.at(-1), pts[Math.max(0, pts.length - 4)]), o = art * 0.62;
    ims += im(a, pts[0][0] + ax * o, pts[0][1] + ay * o) + im(z, pts.at(-1)[0] + zx * o, pts.at(-1)[1] + zy * o);
  }
  ims += extra.map(([id, x, y, s]) => im(id, x, y, s)).join('');
  return `<div style="position:relative;width:${W}mm;height:${H}mm;flex:none">
    <svg viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">${sv}</svg>${ims}</div>`;
}

// مشهد حرّ: صور في مواضع (مم) + مسارات تتبّع
function scene(W, H, items, paths) {
  const im = ([id, x, y, s]) => `<div style="position:absolute;left:${f((x - s / 2) / W * 100)}%;top:${f((y - s / 2) / H * 100)}%;width:${s}mm;height:${s}mm">${pic(id, 'pic', true)}</div>`;
  return `<div style="position:relative;width:${W}mm;height:${H}mm;flex:none">
    <svg viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">${paths}</svg>${items.map(im).join('')}</div>`;
}
const tracePath = (segs, cls = 'tr', w = 1.5) => segs.map((s, i) => `<path class="${cls}${i ? ' sub' : ''}" d="${path(s)}" stroke="${cls === 'tr' ? '#64748B' : 'none'}" stroke-width="${w}" stroke-dasharray="0.05 2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

// نقطة البداية (خضراء) لكلّ مسار رئيسيّ، وسهم الاتجاه على مسارات النموذج
const ARROW_JS = `<script>(function(){
  const NS='http://www.w3.org/2000/svg';
  document.querySelectorAll('path.md,path.tr,path.dt').forEach(p=>{
    if(p.classList.contains('sub'))return;
    const L=p.getTotalLength(); if(!L)return;
    const s=p.getPointAtLength(0), g=p.parentNode;
    const big=p.closest('svg').viewBox.baseVal.height>60;
    const c=document.createElementNS(NS,'circle'); c.setAttribute('cx',s.x);c.setAttribute('cy',s.y);c.setAttribute('r',big?2.6:1.25);c.setAttribute('fill','#16A34A');c.setAttribute('stroke','#fff');c.setAttribute('stroke-width',big?.6:.35);g.appendChild(c);
    if(p.classList.contains('md')&&L>6){
      const at=Math.min(L*0.45,Math.max(5,L*0.3)), a=p.getPointAtLength(at), q=p.getPointAtLength(Math.max(0,at-1));
      const ang=Math.atan2(a.y-q.y,a.x-q.x)*180/Math.PI, k=big?3.4:1.9;
      const t=document.createElementNS(NS,'path'); t.setAttribute('d','M'+k+' 0 L'+(-k)+' '+(-k*0.8)+' L'+(-k*0.45)+' 0 L'+(-k)+' '+(k*0.8)+'Z');
      t.setAttribute('fill','#DC2626'); t.setAttribute('transform','translate('+a.x+' '+a.y+') rotate('+ang+')'); g.appendChild(t);
    }
    if(p.dataset.n&&p.classList.contains('md')&&!p.classList.contains('fd')){
      const n=document.createElementNS(NS,'text'); n.textContent='١٢٣'[p.dataset.n-1]; n.setAttribute('x',s.x+(p.dataset.n==='1'?1.6:0.6)); n.setAttribute('y',s.y-1.3);
      n.setAttribute('font-family','Cairo');n.setAttribute('font-weight','900');n.setAttribute('font-size',big?5:3.4);n.setAttribute('fill','#DC2626');n.setAttribute('text-anchor','start'); g.appendChild(n);
    }
  });
})();</script>`;

function makeW(LV, GOALS) {
  const K = makeKit(LV, GOALS, SERIES);
  const W = { K, P: K.P, H: K.H, row, road, scene, tracePath, SHAPES, FLOWS, ARROW_JS, pic, hd, MT, sami: MT.sami, SERIES };
  W.tag = (u, s) => `U${u}|S${s}`;
  return W;
}

module.exports = { makeW, SHAPES, FLOWS, row, road, scene, tracePath, path, bez, quad, ARROW_JS, SERIES };
