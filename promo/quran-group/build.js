// صورة كروب «حفظة براعم كربلاء» — مربّعة، والمحتوى داخل الدائرة الوسطى لأن واتساب يقصّها دائرةً
const { chromium } = require('playwright');
const path = require('path');
const F = path.resolve(__dirname, '../../arabic-reading-levels/fonts');
// نجمة ثمانية للزخرفة
const star = (cx, cy, r, f, o = 1) => { let p = ''; for (let k = 0; k < 16; k++) { const a = Math.PI * k / 8 - Math.PI / 2, rr = k % 2 ? r * .72 : r; p += `${k ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; } return `<path d="${p}Z" fill="${f}" opacity="${o}"/>`; };
let pat = ''; for (let y = 0; y <= 1080; y += 90) for (let x = (y / 90) % 2 ? 45 : 0; x <= 1080; x += 90) pat += star(x, y, 20, '#ffffff', .05);
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@700;900&family=Amiri:wght@700&display=swap');
@font-face{font-family:Q;src:url(file://${F}/AmiriQuran-Regular.ttf)}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1080px;overflow:hidden}
body{background:radial-gradient(circle at 50% 42%,#1f7a5a,#0b3d2e 62%,#06261c);font-family:Cairo;position:relative}
svg{position:absolute;inset:0}
.t{position:absolute;left:0;right:0;text-align:center;color:#fff}
</style></head><body>
<svg width="1080" height="1080" viewBox="0 0 1080 1080">
 <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a3"/><stop offset="1" stop-color="#d9a441"/></linearGradient></defs>
 ${pat}
 <circle cx="540" cy="540" r="505" fill="none" stroke="#e8c370" stroke-width="6"/>
 <circle cx="540" cy="540" r="488" fill="none" stroke="#e8c370" stroke-width="2" stroke-dasharray="4 10"/>
 <!-- رحل وكتاب مفتوح -->
 <g transform="translate(540 360)">
  <path d="M-200,95 L0,150 L200,95 L200,120 L0,178 L-200,120Z" fill="#a8742a"/>
  <path d="M-150,40 L150,150 M150,40 L-150,150" stroke="#8a5c1c" stroke-width="22" stroke-linecap="round"/>
  <path d="M0,-70 C-60,-105 -140,-105 -205,-80 L-205,95 C-140,72 -60,72 0,110Z" fill="#fffaf0" stroke="#d9a441" stroke-width="6"/>
  <path d="M0,-70 C60,-105 140,-105 205,-80 L205,95 C140,72 60,72 0,110Z" fill="#fff4dc" stroke="#d9a441" stroke-width="6"/>
  <path d="M0,-70 L0,110" stroke="#d9a441" stroke-width="5"/>
  ${[0, 1, 2, 3, 4].map(k => `<path d="M-180,${-50 + k * 26} C-120,${-68 + k * 26} -60,${-66 + k * 26} -22,${-44 + k * 26}" stroke="#1f7a5a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/><path d="M180,${-50 + k * 26} C120,${-68 + k * 26} 60,${-66 + k * 26} 22,${-44 + k * 26}" stroke="#1f7a5a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>`).join('')}
  ${star(0, -150, 34, 'url(#g)')}
 </g>
 <path d="M300,842 L470,842 M610,842 L780,842" stroke="#e8c370" stroke-width="3"/>${star(540, 842, 14, "#e8c370")}
</svg>
<div class="t" style="top:530px;font-weight:900;font-size:150px;line-height:1.05;color:url(#g);background:linear-gradient(#fff3c9,#e3b24f);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 6px 10px #0007)">حَفَظة</div>
<div class="t" style="top:712px;font-weight:900;font-size:64px;text-shadow:0 4px 10px #0006">براعم كربلاء</div>
<div class="t" style="top:858px;font-family:Amiri;font-weight:700;font-size:48px;color:#ffe7a3">﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾</div>
<div class="t" style="top:945px;font-weight:700;font-size:26px;color:#cfe9dc">حفظ القرآن الكريم وتلاوته</div>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(__dirname, 'hafaza-group.png') });
  await b.close(); console.log('ok');
})();
