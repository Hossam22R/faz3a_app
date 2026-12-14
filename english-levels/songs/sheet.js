// ورقة المعلّم للأنشودة: نغمات ملوّنة بعرضٍ يتناسب مع المدّة + المقاطع + التصفيق
// node sheet.js s1u1.json → s1u1-sheet.png و s1u1-sheet.pdf
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const song = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const SOL = { C: ['دو', '#E53935'], D: ['ري', '#FB8C00'], E: ['مي', '#FDD835'], F: ['فا', '#43A047'], G: ['صول', '#1E88E5'], A: ['لا', '#8E24AA'], B: ['سي', '#EC407A'] };
const U = 118; // بكسل لكلّ نبضة
const ar = x => String(x).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const DUR = { 0.5: 'قصيرة', 1: 'نبضة', 2: 'طويلة' };
const ev = ([syl, p, d, bar, cl]) => {
  const w = d * U - 6;
  if (!p) return `<div class="ev" style="width:${w}px"><div class="nt cl">👏</div><div class="sy">clap</div></div>`;
  const [s, c] = SOL[p[0]];
  const hi = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 }[p[0]];
  return `<div class="ev${bar ? ' bar' : ''}" style="width:${w}px"><div class="lane"><div class="nt" style="background:${c};bottom:${hi * 8}px${p[0] === 'E' ? ';color:#333' : ''}">${s}<small>${p[0]}</small></div></div><div class="sy">${syl}${cl ? ' 👏' : ''}</div></div>`;
};
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap" rel="stylesheet">
<style>
@page{size:A4 landscape;margin:0}
*{box-sizing:border-box;margin:0}
body{font-family:Cairo;background:#fff;width:297mm;height:210mm;padding:9mm 11mm;color:#1e293b}
h1{font-size:26px;font-weight:900;color:#1e3a8a;display:flex;justify-content:space-between;align-items:center}
h1 span{font-size:15px;background:#1e3a8a;color:#fff;border-radius:20px;padding:2px 14px}
.en{direction:ltr;font-size:22px;font-weight:700;color:#334155;margin:2px 0 8px;text-align:left}
.ln{direction:ltr;display:flex;align-items:flex-end;gap:6px;margin:5px 0;padding:4px 10px;border:2px solid #e2e8f0;border-radius:12px;position:relative}
.ln b{position:absolute;right:-1px;top:-1px;background:#e2e8f0;border-radius:0 10px 0 10px;font-size:13px;padding:0 8px;direction:rtl}
.ev{display:flex;flex-direction:column;align-items:center}
.ev.bar{border-left:3px solid #94a3b8;padding-left:4px;margin-left:-1px}
.lane{height:82px;width:100%;position:relative}
.nt{position:absolute;left:0;right:0;height:32px;border-radius:9px;color:#fff;font-weight:900;font-size:17px;display:flex;align-items:center;justify-content:center;gap:5px;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.nt small{font-size:11px;opacity:.85;font-family:Arial}
.nt.cl{position:static;height:30px;background:#f1f5f9;color:#000;box-shadow:none;border:2px dashed #94a3b8;margin-top:52px}
.sy{font-size:19px;font-weight:700;font-family:Arial;margin-top:4px;white-space:nowrap}
.tips{display:grid;grid-template-columns:1.25fr 1fr;gap:10px;margin-top:6px;font-size:13px;line-height:1.65}
.tips div{background:#f8fafc;border-radius:10px;padding:6px 12px;border:1.5px solid #e2e8f0}
.tips h3{font-size:15px;color:#1e3a8a}
.key span{display:inline-block;border-radius:6px;color:#fff;padding:0 8px;margin:2px;font-weight:700}
</style></head><body>
<h1>أنشودة الوحدة ${ar(song.unit)} — المحطّة ${ar(song.station)}<span>السرعة ${ar(song.bpm)} نبضة/دقيقة · المقام: دو الكبير</span></h1>
<div class="en">${song.title}</div>
${song.lines.map((l, i) => `<div class="ln"><b>البيت ${ar(i + 1)}</b>${l.map(ev).join('')}</div>`).join('')}
<div class="tips">
<div><h3>طريقة التحفيظ (حصّة واحدة)</h3>
١. يسمعُ التلاميذُ التسجيلَ البطيءَ مرّتين وهم يصفّقون في أماكنِ 👏.<br>
٢. يردّدونَ الكلماتِ إيقاعاً بلا لحن، بيتاً بيتاً.<br>
٣. يغنّون مع التسجيلِ البطيء، ثمّ مع العاديّ.<br>
٤. حركاتُ البيتِ الثالث: يلوّحون بأيديهم ويبتسمون، ويعدّون على الأصابع في «one, two, three».</div>
<div><h3>كيف تُقرأ الورقة</h3>
ارتفاعُ المربّعِ = ارتفاعُ النغمة، وعرضُه = طولُها. الخطُّ الرماديّ = بدايةُ مقياسٍ جديد.<br>
<span class="key">${Object.entries(SOL).slice(0, 6).map(([k, [s, c]]) => `<span style="background:${c}${k === 'E' ? ';color:#333' : ''}">${s} ${k}</span>`).join('')}</span><br>
الكلماتُ كما في الكتابِ المطبوعِ بلا تغيير.</div>
</div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1123, height: 794 }, deviceScaleFactor: 2 });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => document.body.scrollHeight > 794 || document.body.scrollWidth > 1123 || [...document.querySelectorAll('.ln')].some(l => l.scrollWidth > l.clientWidth + 1));
  console.log('overflow', over);
  await p.screenshot({ path: `${song.id}-sheet.png` });
  await p.pdf({ path: `${song.id}-sheet.pdf`, width: '297mm', height: '210mm', printBackground: true });
  await b.close();
})();
