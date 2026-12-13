// غلاف «سجلّ الواجبات اليومي» · أبيض وأسود مزخرف · هوية براعم كربلاء · A4 عمودي
const path = require('path'); const { chromium } = require('playwright');
// نجمة ثمانية
const star = (cx, cy, r, st) => { const p = []; for (let i = 0; i < 16; i++) { const a = Math.PI * i / 8, rr = i % 2 ? r * .62 : r; p.push(`${(cx + rr * Math.sin(a)).toFixed(2)},${(cy - rr * Math.cos(a)).toFixed(2)}`); } return `<polygon points="${p.join(' ')}" ${st}/>`; };
// خلفية: شبكة نجوم رمادية خفيفة
let bg = ''; for (let y = 0; y <= 297; y += 18) for (let x = (y / 18) % 2 ? 9 : 0; x <= 210; x += 18) bg += star(x, y, 6, 'fill="none" stroke="#000" stroke-opacity=".07" stroke-width=".3"');
// شريط زخرفي بين الإطارين
const W = 210, H = 297, o = 10, band = 6.5; let bd = '';
const along = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), n = Math.round(L / 8); for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; bd += star(x, y, 2.6, 'fill="none" stroke="#000" stroke-width=".35"') + `<circle cx="${x}" cy="${y}" r=".7" fill="#000"/>`; if (i < n) bd += `<circle cx="${x + (x2 - x1) / n / 2}" cy="${y + (y2 - y1) / n / 2}" r=".9" fill="none" stroke="#000" stroke-width=".3"/>`; } };
const m = o + band / 2; along(m + 10, m, W - m - 10, m); along(m + 10, H - m, W - m - 10, H - m); along(m, m + 10, m, H - m - 10); along(W - m, m + 10, W - m, H - m - 10);
const rose = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="7" fill="#000"/><circle cx="${cx}" cy="${cy}" r="5.9" fill="none" stroke="#fff" stroke-width=".35"/>${star(cx, cy, 4.7, 'fill="#fff"')}${star(cx, cy, 2.5, 'fill="#000"')}<circle cx="${cx}" cy="${cy}" r="1" fill="#fff"/>`;
const corners = [[m, m], [W - m, m], [m, H - m], [W - m, H - m]].map(([x, y]) => rose(x, y)).join('');
// قوس المحراب حول البطاقة
const ax = 26, aw = W - 2 * ax, ay = 60, ah = 158, top = 34;
const arch = (d) => `M${ax + d} ${ay + ah - d} V${ay + top} Q${ax + d} ${ay + 6 + d} ${W / 2} ${ay - 8 + d * 1.6} Q${W - ax - d} ${ay + 6 + d} ${W - ax - d} ${ay + top} V${ay + ah - d} Z`;
const svg = `<svg class="ov" viewBox="0 0 ${W} ${H}" width="210mm" height="297mm">
${bg}
<rect x="${o}" y="${o}" width="${W - 2 * o}" height="${H - 2 * o}" fill="none" stroke="#000" stroke-width="1"/>
<rect x="${o + band}" y="${o + band}" width="${W - 2 * (o + band)}" height="${H - 2 * (o + band)}" fill="#fff" stroke="#000" stroke-width=".5"/>
<rect x="${o + band + 1.6}" y="${o + band + 1.6}" width="${W - 2 * (o + band + 1.6)}" height="${H - 2 * (o + band + 1.6)}" fill="none" stroke="#000" stroke-width=".2"/>
${(() => { let s = ''; for (let y = o + band + 6; y <= H - o - band - 6; y += 18) for (let x = (Math.round((y - o - band - 6) / 18)) % 2 ? o + band + 15 : o + band + 6; x <= W - o - band - 6; x += 18) s += star(x, y, 5.5, 'fill="none" stroke="#000" stroke-opacity=".08" stroke-width=".3"'); return s; })()}
${bd}${corners}
<path d="${arch(0)}" fill="#000"/>
<path d="${arch(1.6)}" fill="#fff"/>
<path d="${arch(3.2)}" fill="none" stroke="#000" stroke-width=".3" stroke-dasharray="1.2 1"/>
${star(W / 2, ay - 8, 5.5, 'fill="#000" stroke="#fff" stroke-width=".6"')}${star(W / 2, ay - 8, 2.4, 'fill="#fff"')}
</svg>`;
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
@page{size:A4;margin:0}body{margin:0;font-family:Cairo}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;background:#fff;color:#000}
.ov{position:absolute;inset:0}
.top{position:absolute;top:22mm;left:0;right:0;text-align:center}
.top b{display:block;font-size:21pt;font-weight:900}
.top span{display:inline-block;margin-top:1mm;font-size:10.5pt;font-weight:800;color:#fff;background:#000;border-radius:4mm;padding:0 6mm}
.ic{position:absolute;top:80mm;left:0;right:0;display:flex;justify-content:center}
.t1{position:absolute;top:132mm;left:0;right:0;text-align:center}
.t1 small{display:block;font-size:15pt;font-weight:800;letter-spacing:1px}
.t1 h1{margin:0;font-size:40pt;font-weight:900;line-height:1.2}
.orn{display:flex;align-items:center;justify-content:center;gap:3mm;margin:1.5mm 0}
.orn i{width:30mm;height:.5mm;background:#000}.orn b{width:3mm;height:3mm;background:#000;transform:rotate(45deg)}
.t1 p{margin:0 auto;width:118mm;font-size:11pt;font-weight:700;line-height:1.7}
.yr{position:absolute;top:196mm;left:0;right:0;display:flex;justify-content:center}
.yr div{display:flex;gap:2.5mm;direction:rtl;border:.5mm solid #000;outline:.3mm solid #000;outline-offset:.8mm;border-radius:3mm;padding:.5mm 8mm;font-size:13pt;font-weight:900}
.info{position:absolute;top:230mm;left:26mm;right:26mm;display:grid;grid-template-columns:1fr 1fr;gap:6mm 8mm;font-size:12pt;font-weight:800}
.info div{display:flex;gap:2mm;align-items:flex-end}.info i{flex:1;border-bottom:.35mm dotted #000;height:6mm}
.info .w{grid-column:1/-1}
.q{position:absolute;bottom:23mm;left:0;right:0;text-align:center;font-size:12pt;font-weight:800}
</style></head><body><div class="pg">${svg}
<div class="top"><b>ابتدائية براعم كربلاء الأهلية</b><span>الإدارة · متابعة الواجبات</span></div>
<div class="ic"><svg width="200" height="168" viewBox="0 10 230 190">
  <path d="M115 40 C85 28 45 28 18 36 V170 C45 162 85 162 115 174 Z" fill="#fff" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
  <path d="M115 40 C145 28 185 28 212 36 V170 C185 162 145 162 115 174 Z" fill="#fff" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
  <line x1="115" y1="40" x2="115" y2="174" stroke="#000" stroke-width="4"/>
  ${[62, 88, 114, 140].map((y, i) => `<rect x="34" y="${y - 7}" width="13" height="13" rx="3" fill="${i < 3 ? '#000' : '#fff'}" stroke="#000" stroke-width="2.5"/>${i < 3 ? `<path d="M37 ${y} l3 3 l6 -7" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>` : ''}<line x1="54" y1="${y}" x2="100" y2="${y}" stroke="#000" stroke-width="3" stroke-linecap="round"/>`).join('')}
  ${[62, 82, 102, 122, 142].map(y => `<line x1="130" y1="${y}" x2="${y === 142 ? 170 : 196}" y2="${y}" stroke="#999" stroke-width="3" stroke-linecap="round" stroke-dasharray="${y === 142 ? '0' : '0'}"/>`).join('')}
  <g transform="rotate(35 170 110)"><rect x="160" y="40" width="20" height="100" rx="3" fill="#000"/><rect x="163" y="44" width="4" height="92" fill="#fff" opacity=".35"/><rect x="160" y="40" width="20" height="12" fill="#fff" stroke="#000" stroke-width="2.5"/><path d="M160 140 L170 162 L180 140 Z" fill="#fff" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/><path d="M166.5 154 L170 162 L173.5 154 Z" fill="#000"/></g>
 </svg></div>
<div class="t1"><small>سجلّ</small><h1>الواجبات اليومي</h1><div class="orn"><i></i><b></b><i></i></div><p>لمتابعة الواجبات البيتية للصفوف من الأول إلى السادس وإرسالها إلى التلاميذ في نهاية كل يوم دراسي</p></div>
<div class="yr"><div><span>العام الدراسي</span><span>2026</span><span>–</span><span>2027</span></div></div>
<div class="info"><div>الفصل الدراسي: <i></i></div><div>من: <i></i> إلى: <i></i></div><div class="w">المسؤول عن السجل: <i></i></div></div>
<div class="q">«واجبُ اليوم… نجاحُ الغد»</div>
</div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(() => { const g = s => document.querySelector(s).getBoundingClientRect(); const mm = v => Math.round(v / 3.7795); return { iconBottom: mm(g('.ic svg').bottom), titleTop: mm(g('.t1').top), textBottom: mm(g('.t1 p').bottom), yearTop: mm(g('.yr div').top), yearBottom: mm(g('.yr div').bottom), archBottom: 218, infoTop: mm(g('.info').top) }; });
  console.log(r); if (r.iconBottom > r.titleTop || r.textBottom > r.yearTop - 2 || r.yearBottom > 216 || r.infoTop < 222) throw new Error('layout');
  await p.pdf({ path: path.join(__dirname, 'homework-log-cover.pdf'), format: 'A4', printBackground: true });
  await p.screenshot({ path: path.join(__dirname, 'homework-log-cover.png') });
  await b.close();
})();
