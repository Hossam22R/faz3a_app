// غلاف «سجلّ الواجبات اليومي» · هوية براعم كربلاء · A4 عمودي
const path = require('path'); const { chromium } = require('playwright');
const star = (cx, cy, r, op) => { const p = []; for (let i = 0; i < 16; i++) { const a = Math.PI * i / 8, rr = i % 2 ? r * .62 : r; p.push(`${(cx + rr * Math.sin(a)).toFixed(1)},${(cy - rr * Math.cos(a)).toFixed(1)}`); } return `<polygon points="${p.join(' ')}" fill="none" stroke="#C9A45C" stroke-opacity="${op}" stroke-width="1.2"/>`; };
let pat = ''; for (let y = 0; y < 1200; y += 90) for (let x = (y / 90) % 2 ? 45 : 0; x < 900; x += 90) pat += star(x, y, 30, .13);
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
@page{size:A4;margin:0}body{margin:0;font-family:Cairo}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;background:#1F3B2D;color:#1A1511}
.pat{position:absolute;inset:0}
.fr{position:absolute;inset:8mm;border:1.2mm solid #C9A45C;border-radius:6mm}
.fr2{position:absolute;inset:11mm;border:.35mm solid #C9A45C;border-radius:4mm;opacity:.7}
.top{position:absolute;top:20mm;left:0;right:0;text-align:center;color:#F6E3A1}
.top b{display:block;font-size:22pt;font-weight:900;letter-spacing:.5px}
.top span{display:inline-block;margin-top:2mm;font-size:11pt;font-weight:700;color:#1F3B2D;background:#C9A45C;border-radius:4mm;padding:0 6mm}
.card{position:absolute;top:58mm;left:22mm;right:22mm;height:150mm;background:#FBF5E6;border-radius:8mm;box-shadow:0 3mm 0 #C9A45C,0 6mm 0 #14271E}
.card::before{content:"";position:absolute;inset:4mm;border:.4mm dashed #C9A45C;border-radius:5mm}
.ic{position:absolute;top:10mm;left:0;right:0;display:flex;justify-content:center}
.t1{position:absolute;top:66mm;left:0;right:0;text-align:center}
.t1 small{display:block;font-size:15pt;font-weight:800;color:#7A1212;letter-spacing:1px}
.t1 h1{margin:0;font-size:40pt;font-weight:900;line-height:1.25;color:#1F3B2D}
.t1 p{margin:2mm auto 0;width:120mm;font-size:11.5pt;font-weight:700;color:#4A3A28;line-height:1.7}
.yr{position:absolute;bottom:12mm;left:0;right:0;display:flex;justify-content:center}
.yr div{display:flex;gap:2.5mm;direction:rtl;background:#1F3B2D;color:#F6E3A1;border-radius:4mm;padding:1mm 8mm;font-size:13pt;font-weight:800}
.info{position:absolute;top:226mm;left:22mm;right:22mm;display:grid;grid-template-columns:1fr 1fr;gap:6mm 8mm;color:#F6E3A1;font-size:12pt;font-weight:800}
.info div{display:flex;gap:2mm;align-items:flex-end}.info i{flex:1;border-bottom:.4mm dotted #C9A45C;height:6mm}
.info .w{grid-column:1/-1}
.q{position:absolute;bottom:20mm;left:0;right:0;text-align:center;color:#C9A45C;font-size:12.5pt;font-weight:800}
</style></head><body><div class="pg">
<svg class="pat" viewBox="0 0 900 1273" preserveAspectRatio="xMidYMid slice">${pat}</svg>
<div class="fr"></div><div class="fr2"></div>
<div class="top"><b>ابتدائية براعم كربلاء الأهلية</b><span>الإدارة · متابعة الواجبات</span></div>
<div class="card">
 <div class="ic"><svg width="230" height="200" viewBox="0 0 230 200">
  <ellipse cx="115" cy="186" rx="90" ry="8" fill="#E8D5AE"/>
  <path d="M115 40 C85 28 45 28 18 36 V170 C45 162 85 162 115 174 Z" fill="#fff" stroke="#1F3B2D" stroke-width="4" stroke-linejoin="round"/>
  <path d="M115 40 C145 28 185 28 212 36 V170 C185 162 145 162 115 174 Z" fill="#fff" stroke="#1F3B2D" stroke-width="4" stroke-linejoin="round"/>
  <line x1="115" y1="40" x2="115" y2="174" stroke="#1F3B2D" stroke-width="4"/>
  ${[62, 88, 114, 140].map((y, i) => `<rect x="${i < 3 ? 34 : 34}" y="${y - 7}" width="13" height="13" rx="3" fill="${i < 3 ? '#1F3B2D' : '#fff'}" stroke="#1F3B2D" stroke-width="2.5"/>${i < 3 ? `<path d="M${37} ${y} l3 3 l6 -7" fill="none" stroke="#F6E3A1" stroke-width="2.5" stroke-linecap="round"/>` : ''}<line x1="54" y1="${y}" x2="100" y2="${y}" stroke="#C9A45C" stroke-width="4" stroke-linecap="round"/>`).join('')}
  ${[62, 82, 102, 122, 142].map(y => `<line x1="130" y1="${y}" x2="${y === 142 ? 170 : 196}" y2="${y}" stroke="#E8D5AE" stroke-width="4" stroke-linecap="round"/>`).join('')}
  <g transform="rotate(35 170 110)"><rect x="160" y="40" width="20" height="100" rx="3" fill="#7A1212"/><rect x="160" y="40" width="20" height="14" fill="#C9A45C"/><path d="M160 140 L170 162 L180 140 Z" fill="#F6E3A1" stroke="#7A1212" stroke-width="2"/><path d="M166.5 154 L170 162 L173.5 154 Z" fill="#1A1511"/></g>
  <circle cx="200" cy="22" r="13" fill="#C9A45C"/><path d="M200 13 l2.6 5.5 6 .8 -4.4 4.1 1.1 5.9 -5.3 -2.9 -5.3 2.9 1.1 -5.9 -4.4 -4.1 6 -.8z" fill="#fff"/>
 </svg></div>
 <div class="t1"><small>سجلّ</small><h1>الواجبات اليومي</h1><p>لمتابعة الواجبات البيتية للصفوف من الأول إلى السادس وإرسالها إلى التلاميذ في نهاية كل يوم دراسي</p></div>
 <div class="yr"><div><span>العام الدراسي</span><span>2026</span><span>–</span><span>2027</span></div></div>
</div>
<div class="info"><div>الفصل الدراسي: <i></i></div><div>من: <i></i> إلى: <i></i></div><div class="w">المسؤول عن السجل: <i></i></div></div>
<div class="q">«واجبُ اليوم… نجاحُ الغد»</div>
</div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const ov = await p.evaluate(() => { const c = document.querySelector('.card').getBoundingClientRect(), i = document.querySelector('.info').getBoundingClientRect(), q = document.querySelector('.q').getBoundingClientRect(), t = document.querySelector('.t1 p').getBoundingClientRect(), y = document.querySelector('.yr').getBoundingClientRect(); return { cardToInfo: Math.round(i.top - c.bottom), infoToQuote: Math.round(q.top - i.bottom), textToYear: Math.round(y.top - t.bottom) }; });
  console.log(ov); if (Object.values(ov).some(v => v < 4)) throw new Error('overlap');
  await p.pdf({ path: path.join(__dirname, 'homework-log-cover.pdf'), format: 'A4', printBackground: true });
  await p.screenshot({ path: path.join(__dirname, 'homework-log-cover.png') });
  await b.close();
})();
