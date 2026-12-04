// الغلاف الرسميّ للمستويات الأربعة: خلفيّة Canva (ذهبيّ) يُعاد تلوينها لكلّ مستوى + نصوص Cairo
// ١ كحليّ · ٢ زمرّديّ · ٣ عنّابيّ · ٤ بنفسجيّ
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { chromium } = require('playwright');
const { CSS, hd, ROOT } = require('./common');
const LV = require('./cover').LEVELS;
// لون المستوى: hue لإعادة التلوين + لون داكن للطبقات الشفّافة
const TH = {
  1: { dark: '1,19,43' },
  2: { hue: 162, sat: 1.0, dark: '1,38,26' },
  3: { hue: 345, sat: 1.05, dark: '43,3,9' },
  4: { hue: 278, sat: 1.0, dark: '26,7,48' },
};
const FEATS = {
  1: ['الوعي الصوتيّ', 'الحركات الملوّنة', 'عدّاد القراءة', 'الفصحى والتعبير'],
  2: ['المدود والسكون', 'التنوين والشدّة', 'عدّاد القراءة', 'الفصحى والتعبير'],
  3: ['الجملة والترقيم', 'عشرون نصّاً', 'عدّاد الطلاقة', 'أسئلة الفهم'],
  4: ['الهمزات', 'التاء والألف الليّنة', 'الإملاء المنظّم', 'القراءة الطليقة'],
};
let L, D;

const GOLD = '#E9C46A', CREAM = '#F5EBD0';
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(ROOT, f)).toString('base64');
const orn = w => `<div style="display:flex;align-items:center;justify-content:center;gap:2.5mm"><span style="width:${w}mm;height:.4mm;background:linear-gradient(90deg,transparent,${GOLD})"></span><span style="color:${GOLD};font-size:11pt">✦</span><span style="width:${w}mm;height:.4mm;background:linear-gradient(270deg,transparent,${GOLD})"></span></div>`;
const head = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${CSS}@page{size:216mm 303mm;margin:0}
  .pg{width:216mm;height:303mm;position:relative;overflow:hidden;font-family:Cairo;color:${CREAM}}
  .pg>img{position:absolute;inset:0;width:100%;height:100%}
  .a{position:absolute;left:0;right:0;text-align:center}
  </style></head><body>`;

function front() {
  const feats = FEATS[L.n];
  return `${head}<div class="pg"><img src="${img(`art/covers/level${L.n}-formal-front.jpg`)}">
  <div class="a" style="top:25mm"><span style="border:.4mm solid ${GOLD};color:${GOLD};border-radius:5mm;padding:.6mm 7mm;font-weight:700;font-size:12pt;background:rgba(${D},.6)">سلسلة علاج الضعف القرائي</span></div>
  <div style="position:absolute;top:24mm;left:19mm;width:24mm;height:24mm;border-radius:50%;border:.5mm solid ${GOLD};box-shadow:inset 0 0 0 1.2mm rgba(${D},1),inset 0 0 0 1.6mm ${GOLD};display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;color:${GOLD}"><b style="font-size:17pt">${hd(L.pages)}</b><span style="font-size:8pt;font-weight:700">صفحة</span></div>
  <div class="a" style="top:166mm">${orn(30)}</div>
  <div class="a" style="top:172mm;font-weight:900;font-size:66pt;line-height:1.15;color:${GOLD};text-shadow:0 .8mm 0 #8a6a1f,0 2mm 4mm rgba(0,0,0,.5)">أقرأ بثقة</div>
  <div class="a" style="top:203mm"><span style="display:inline-block;border:.5mm solid ${GOLD};outline:.3mm solid ${GOLD};outline-offset:.8mm;color:rgb(${D});background:${GOLD};font-weight:900;font-size:19pt;padding:0 11mm;border-radius:1.5mm">${L.name}</span></div>
  <div class="a" style="top:218mm;font-weight:700;font-size:15.5pt;color:${CREAM}">${L.sub}</div>
  <div class="a" style="top:233mm;display:flex;justify-content:center;gap:2.5mm">${feats.map(f => `<span style="border:.35mm solid ${GOLD}99;border-radius:3mm;padding:.4mm 3.5mm;font-size:10.5pt;font-weight:700;color:${CREAM}">${f}</span>`).join('')}</div>
  <div class="a" style="top:244mm;font-size:10pt;color:#cbbf9f">للتلاميذ المتلكّئين في القراءة · من الصفّ الثاني إلى الرابع الابتدائي</div>
  <div class="a" style="top:252mm">${orn(22)}</div>
  <div class="a" style="top:257mm;font-weight:900;font-size:15pt;color:${GOLD}">مؤسسة وصال التعليمية</div>
  <div class="a" style="top:266mm;font-size:8.5pt;color:#b9ad8d">جميع الحقوق محفوظة · هاتف: ${hd('07744482082')}</div>
  </div></body></html>`;
}

function back(thumbs) {
  const names = ['المستوى الأول', 'المستوى الثاني', 'المستوى الثالث', 'المستوى الرابع'];
  return `${head}<div class="pg"><img src="${img(`art/covers/level${L.n}-formal-back.jpg`)}">
  <div class="a" style="top:101mm;font-weight:900;font-size:28pt;line-height:1.2;color:${GOLD}">أقرأ بثقة</div><div class="a" style="top:115.5mm"><span style="font-size:13pt;color:rgb(${D});background:${GOLD};font-weight:900;padding:0 7mm;border-radius:1.5mm">${L.name}</span></div>
  <div class="a" style="top:126mm;margin:0 22mm;border:.4mm solid ${GOLD};border-radius:4mm;background:rgba(${D},.55);padding:3mm 6mm;font-size:12pt;line-height:1.8;font-weight:600;color:${CREAM}">${L.blurb}</div>
  <div class="a" style="top:155mm;margin:0 22mm"><div style="font-weight:900;font-size:13.5pt;color:${GOLD};margin-bottom:1.6mm">ماذا في هذا الكتاب؟</div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2mm">${L.tiles.map((t, k) => `<div style="border:.35mm solid ${GOLD}aa;border-radius:2.5mm;min-height:11.5mm;display:flex;align-items:center;justify-content:center;gap:1.3mm;padding:1mm;font-size:9.8pt;font-weight:700;line-height:1.25"><span style="color:${GOLD};font-weight:900">${hd(k + 1)}</span>${t}</div>`).join('')}</div></div>
  <div class="a" style="top:193mm;display:flex;justify-content:center;gap:7mm">${thumbs.map(t => `<img src="${t}" style="height:42mm;border:.6mm solid ${GOLD};border-radius:1mm;box-shadow:0 1.5mm 4mm rgba(0,0,0,.6)">`).join('')}</div>
  <div class="a" style="top:240mm;display:flex;justify-content:center;gap:2.5mm">${names.map((n, k) => `<span style="border:.4mm solid ${GOLD}${k + 1 !== L.n ? '66' : ''};background:${k + 1 !== L.n ? 'transparent' : GOLD};color:${k + 1 !== L.n ? '#cbbf9f' : `rgb(${D})`};font-weight:800;font-size:10pt;padding:.3mm 3.5mm;border-radius:3mm">${n}</span>`).join('')}</div>
  <div class="a" style="top:250mm">${orn(22)}</div>
  <div class="a" style="top:255mm;font-weight:900;font-size:15pt;color:${GOLD}">مؤسسة وصال التعليمية</div>
  <div class="a" style="top:264mm;font-size:8.5pt;line-height:1.6;color:#b9ad8d">جميع الحقوق محفوظة · يُمنع النسخ أو التصوير أو إعادة الطبع دون إذن خطّي · هاتف: ${hd('07744482082')}</div>
  </div></body></html>`;
}

(async () => {
  const out = path.join(ROOT, 'output'), tmp = path.join(ROOT, 'build');
  fs.mkdirSync(tmp, { recursive: true });
  const want = (process.argv[2] || '1,2,3,4').split(',').map(Number);
  const b = await chromium.launch();
  for (const n of want) {
    L = LV[n - 1]; D = TH[n].dark;
    if (TH[n].hue != null) for (const side of ['front', 'back'])
      execSync(`python3 ${path.join(__dirname, 'recolor.py')} ${path.join(ROOT, `art/covers/level1-formal-${side}.jpg`)} ${path.join(ROOT, `art/covers/level${n}-formal-${side}.jpg`)} ${TH[n].hue} ${TH[n].sat}`);
    const thumbs = L.thumbs.map(pn => {
      const base = path.join(tmp, `formal${n}-th-${pn}`);
      execSync(`pdftoppm -r 70 -png -f ${pn} -l ${pn} -singlefile ${path.join(out, `level${n}-interior.pdf`)} ${base}`);
      return 'data:image/png;base64,' + fs.readFileSync(base + '.png').toString('base64');
    });
    for (const [html, name] of [[front(), `level${n}-cover-formal.pdf`], [back(thumbs), `level${n}-back-cover-formal.pdf`]]) {
      const p = await b.newPage();
      await p.setContent(html, { waitUntil: 'load' });
      await p.evaluate(() => document.fonts.ready);
      await p.pdf({ path: path.join(out, name), width: '216mm', height: '303mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, pageRanges: '1' });
      await p.close();
    }
    console.log('formal cover', n);
  }
  await b.close();
})();
