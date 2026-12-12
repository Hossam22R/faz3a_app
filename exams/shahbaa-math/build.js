// أسئلة الرياضيّات (الرابع العلمي) — المدرّسة مروة الشمري، إعداديّة الشهباء للبنات (الإجابة على ورقة الأسئلة)
// التشغيل: node exams/shahbaa-math/build.js → exams/shahbaa-math/shahbaa-math-bw.pdf + معاينات PNG
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const lines = (n, h = 11) => `<div class="lines" style="height:${n * h}mm;--h:${h}mm"></div>`;
const m = t => `<span class="m" data-tex="${t}"></span>`;
const Q = (no, title, body, cls = '') => `<section class="q ${cls}"><div class="qh"><span class="qn">س${no}</span><span class="qt">${title}</span><span class="dg">الدرجة: ……</span></div><div class="qb">${body}</div></section>`;
// معطيات السؤال في سطر مستقلّ: العنوان عربيّ خالص، والقيم رياضيّة منفصلة (لا خلط للاتجاهين في سطر واحد)
const given = rows => `<div class="gv">${rows.map(([l, t]) => `<span class="gc">${l ? `<span class="gl">${l}</span>` : ''}${m(t)}</span>`).join('')}</div>`;
const fn = (k, tex, n = 2) => `<div class="fn"><div class="ft"><span class="k">${k}</span>${m(tex)}</div>${lines(n, 9)}</div>`;

const p1 = `
<header>
  <div class="hr"><div class="sc">إعداديّة الشهباء للبنات</div><span>اسم الطالبة: <i style="width:70mm"></i></span><span>الشعبة: <i style="width:22mm"></i></span></div>
</header>
${Q('١', 'أجيبي عمّا يأتي:', `<div class="cols">
  <div class="col"><div class="sub">أ) اذكري التحويلات الهندسيّة لكلّ دالّة:</div>${fn('١', 'y = -x^2 - 5')}${fn('٢', 'y = |x - 7|')}</div>
  <div class="col"><div class="sub">ب) جدي المجال والمدى لكلّ دالّة:</div>${fn('١', 'y = |x| - 5')}${fn('٢', 'y = (x + 2)^2')}</div>
</div>`)}
${Q('٢', 'أجيبي عمّا يأتي:', `<div class="cols">
  <div class="col"><div class="sub">أ) جدي النسب المثلّثيّة:</div>
    ${[['١', '\\cos\\frac{\\pi}{6}'], ['٢', '\\sin\\frac{\\pi}{3}'], ['٣', '\\cos\\frac{\\pi}{4}'], ['٤', '\\tan\\frac{\\pi}{3}']].map(([k, t]) => `<div class="tr"><span class="k">${k}</span><span class="ltr">${m(t + ' =')}</span><i></i></div>`).join('')}
  </div>
  <div class="col"><div class="sub">ب) حوّلي الزاوية إلى القياس الدائري:</div><div class="ft"><span class="k">١</span>${m('10^\\circ')}</div>${lines(4, 9)}</div>
</div>`)}
${Q('٣', 'سُلّمٌ كهربائيٌّ في أحد المراكز التجاريّة يصنع زاويةً مع الأرض (خطّ أفقيّ). جدي ارتفاع السلّم عن الأرض إذا علمتِ أنّ:', given([['طول السلّم', '20\\,\\text{m}'], ['زاويته مع الأرض', '30^\\circ']]) + lines(4), 'grow')}

`;

const p2 = `
${Q('٤', 'زاويةٌ مركزيّة في دائرة، جدي قياسها الستّيني إذا علمتِ أنّ:', given([['طول قوسها', '12\\,\\text{cm}'], ['نصف قطر الدائرة', '16\\,\\text{cm}']]) + lines(6), 'grow')}
${Q('٥', 'حُلّي المثلّث القائم الزاوية الآتي:', given([['المثلّث', '\\triangle ABC'], ['القائمة في', 'B'], ['', 'AB = 8\\,\\text{cm}'], ['', 'AC = 16\\,\\text{cm}']]) + lines(11), 'grow2')}
<div class="end">مع تمنيّاتي لكنّ بالنجاح والتوفيق · المدرّسة مروة الشمري</div>
`;

const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8">
<link rel="stylesheet" href="katex/katex.min.css">
<script src="katex/katex.min.js"></script>
<style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
@page{size:A4;margin:0}
body{margin:0;font-family:Cairo;color:#222}
.page{width:210mm;height:297mm;box-sizing:border-box;padding:11mm 12mm;display:flex;flex-direction:column;gap:4.5mm;page-break-after:always;overflow:hidden}
.page:last-child{page-break-after:auto}
header{flex:none;border:.5mm solid #333;border-radius:3mm;overflow:hidden}
.hr{display:flex;align-items:flex-end;justify-content:space-between;padding:2.5mm 5mm;font-size:12pt;font-weight:700}
.hr i{display:inline-block;border-bottom:.35mm dotted #555;vertical-align:bottom;height:5mm}
.sc{font-size:16pt;font-weight:900;white-space:nowrap}.sb{font-size:14pt;font-weight:800;background:#fff;color:#222;border-radius:2mm;padding:0 5mm}.tc{font-size:12.5pt;font-weight:700}
.fields{display:flex;justify-content:space-between;padding:3mm 6mm 1.5mm;font-size:11.5pt;font-weight:700}
.fields i{display:inline-block;border-bottom:.35mm dotted #555;vertical-align:bottom;height:5mm}
.note{padding:0 6mm 2.5mm;font-size:10.5pt;font-weight:600;color:#555}
.q{border:.45mm solid #888;border-radius:3mm;overflow:hidden;display:flex;flex-direction:column}
.q.grow{flex:1}.q.g9{flex:.8}.q.grow2{flex:1.5}
.qb:has(.draw){flex-direction:row;align-items:stretch;gap:4mm}
.qb:has(.draw) .lines{flex:1;height:auto !important}
.qb .draw{align-self:flex-start;margin-top:2mm}
.qh{display:flex;align-items:flex-start;gap:3mm;background:#fff;border-bottom:.45mm solid #333;padding:1.8mm 4mm}
.qn{flex:none;background:#fff;color:#000;border:.45mm solid #000;font-weight:900;font-size:13pt;border-radius:1.5mm;padding:0 3mm;line-height:1.6}
.qt{flex:1;font-size:12.5pt;font-weight:700;line-height:1.75}
.qt b{font-weight:800}
.dg{flex:none;font-size:10pt;font-weight:700;color:#666;line-height:2.2}
.qb{padding:2.5mm 5mm 3mm;display:flex;flex-direction:column;gap:2mm;flex:1}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:0}
.col{padding:0 3mm;display:flex;flex-direction:column;gap:1.5mm}
.col+.col{border-right:.35mm solid #bbb}
.sub{font-size:12pt;font-weight:800}
.fn{display:flex;flex-direction:column}
.ft{display:flex;align-items:center;gap:3mm;font-size:13pt;direction:ltr}
.k{display:inline-flex;align-items:center;justify-content:center;width:6mm;height:6mm;border:.35mm solid #444;border-radius:50%;font-size:9.5pt;font-weight:800;flex:none}
.m{direction:ltr;unicode-bidi:isolate;display:inline-block}
.gv{display:flex;flex-wrap:wrap;gap:3mm 5mm;padding:1.5mm 5mm 0}
.gc{display:inline-flex;align-items:center;gap:2mm;border:.35mm solid #000;border-radius:2mm;padding:.6mm 3mm;font-size:12pt;font-weight:700}
.gl:after{content:':'}
.gc .m{direction:ltr;unicode-bidi:isolate}
.ltr{direction:ltr;unicode-bidi:isolate;display:inline-block}
.tr{display:flex;align-items:center;gap:3mm;font-size:13pt;height:12mm;direction:ltr}
.tr i{flex:1;border-bottom:.35mm dotted #555;height:7mm}
.lines{background:repeating-linear-gradient(to bottom,transparent 0,transparent calc(var(--h) - .3mm),#c4c4c4 calc(var(--h) - .3mm),#c4c4c4 var(--h));flex:none}
.q.grow .lines:last-child,.q.grow2 .lines:last-child{flex:1;height:auto !important}
.draw{border:.35mm dashed #aaa;border-radius:2mm;height:38mm;width:70mm;align-self:flex-end;color:#aaa;font-size:9.5pt;font-weight:700;padding:1mm 2mm;box-sizing:border-box;flex:none}
.draw.tall{height:50mm;width:80mm}
.end{text-align:center;font-size:12pt;font-weight:800;color:#444;border-top:.35mm solid #999;padding-top:2mm}
</style></head><body>
<div class="page">${p1}</div><div class="page">${p2}</div>
<script>document.querySelectorAll('.m').forEach(e=>katex.render(e.dataset.tex,e,{throwOnError:true}))</script>
</body></html>`;

(async () => {
  const dir = __dirname;
  const f = path.join(dir, 'questions.html');
  fs.writeFileSync(f, html);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await p.goto('file://' + f, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => [...document.querySelectorAll('.page')].flatMap((pg, i) => { const r = pg.getBoundingClientRect(); return [...pg.querySelectorAll('.q,.end,header')].filter(e => e.getBoundingClientRect().bottom > r.bottom - 30).map(e => i + ':' + e.className); }));
  if (bad.length) console.log('OVERFLOW', bad);
  await p.pdf({ path: path.join(dir, 'shahbaa-math-bw.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  const pages = await p.$$('.page');
  for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: path.join(dir, `preview-${i + 1}.png`) });
  await b.close();
  fs.unlinkSync(f);
  console.log('ok');
})();
