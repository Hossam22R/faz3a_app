// «رياضيّاتٌ غريبةٌ جدّاً!» — بطاقة عطلة لكلّ الصفوف (يعيدُ استعمالَ تنسيقِ weird.js)
// التشغيل: node daily-cards/weird-math.js → daily-cards/out/weird-math-1.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
// تحقّقات
const magic = n => (n * 2 + 10) / 2 - n;
for (let n = 1; n <= 100; n++) if (magic(n) !== 5) throw new Error('magic');
const SQ = [[2, 7, 6], [9, 5, 1], [4, 3, 8]];
const sums = [...SQ.map(r => r[0] + r[1] + r[2]), ...[0, 1, 2].map(c => SQ[0][c] + SQ[1][c] + SQ[2][c]), SQ[0][0] + SQ[1][1] + SQ[2][2], SQ[0][2] + SQ[1][1] + SQ[2][0]];
if (sums.some(s => s !== 15)) throw new Error('square');
const GIVEN = [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]];
const t1089 = n => { const rv = x => +String(x).padStart(3, '0').split('').reverse().join(''); const d = Math.abs(n - rv(n)); return d + rv(d); };
for (let n = 100; n <= 999; n++) { const s = String(n); if (s[0] !== s[2] && t1089(n) !== 1089) throw new Error('1089 ' + n); }

const css = fs.readFileSync(path.join(__dirname, 'weird.js'), 'utf8').split('<style>')[1].split('</style>')[0] + `
.steps{display:flex;flex-direction:column;gap:8px}
.st{display:flex;align-items:center;gap:12px;font-size:27px;font-weight:800}
.st .n{width:44px;height:44px;border-radius:50%;background:#F97316;color:#fff;display:flex;align-items:center;justify-content:center;flex:none;font-size:24px}
.st .tx{flex:1}
.st .bxx{display:flex;gap:10px}.st .bxx span{width:110px;height:52px;border:4px dashed #F97316;border-radius:10px;background:#FFF7ED}
.hd{display:flex;justify-content:flex-end;gap:10px;font-size:22px;font-weight:800;color:#9A3412;padding-left:2px}
.hd span{width:110px;text-align:center}
.sqw{display:flex;align-items:center;gap:30px;justify-content:center}
.sq{display:grid;grid-template-columns:repeat(3,110px);grid-template-rows:repeat(3,110px);gap:8px;direction:ltr}
.sq div{border:5px solid #0f172a;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:54px;font-weight:900;background:#fff}
.sq div.g{background:#DBEAFE;color:#1D4ED8}
.sq div.e{border-style:dashed;border-color:#2563EB}
.rules{font-size:26px;font-weight:800;line-height:1.8}
.rules b{color:#2563EB}
.hands{display:flex;justify-content:center;gap:6px;direction:ltr}
.f{width:46px;border:4px solid #0f172a;border-radius:24px 24px 8px 8px;background:#FDE68A;display:flex;align-items:flex-end;justify-content:center;font-size:20px;font-weight:900;padding-bottom:4px}
.f.dn{background:#F43F5E;color:#fff;height:70px !important}
.gap{width:30px}
.mul{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.mul div{display:flex;align-items:center;justify-content:center;gap:10px;font-size:38px;font-weight:900;background:#FFF1F2;border:3px solid #F43F5E;border-radius:14px;padding:6px}
.mul span{width:90px;height:56px;border:4px dashed #F43F5E;border-radius:10px;background:#fff}
`;
const fh = [100, 120, 130, 120, 90, 90, 120, 130, 120, 100];
const hands = `<div class="hands">${fh.map((h, i) => `${i === 5 ? '<div class="gap"></div>' : ''}<div class="f${i === 3 ? ' dn' : ''}" style="height:${h}px">${ar(i + 1)}</div>`).join('')}</div>`;

const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body><div class="card">
<div class="top"><div class="sch">نجومُ براعم كربلاء ⭐ واجبُ العطلة</div>
<div class="t">رياضيّاتٌ <span>غريبةٌ</span> <span class="mir">جدّاً</span>!</div>
<div class="sub">خدعٌ سحريّة… لكنّها رياضيّاتٌ حقيقيّة 🎩✨</div></div>

<div class="q" style="--c:#F97316"><div class="qh"><b>🎩</b><h2>التحدّي ١: العددُ السحريّ</h2><i>+٣٠ XP</i></div><div class="qb">
<div class="p">أطلبُ من أحدِ أهلي أن يفكّرَ في عددٍ <em>سرّاً</em>، ثمّ أتّبعُ الخطوات… وسأعرفُ الجوابَ قبلَه! 😎</div>
<div class="hd"><span>المحاولة ١</span><span>المحاولة ٢</span></div>
<div class="steps">${['فكّرْ في عدد (من ١ إلى ٢٠)', 'اضربْه في ٢', 'أضِفْ ١٠', 'اقسمِ الناتجَ على ٢', 'اطرحِ العددَ الذي فكّرتَ فيه'].map((t, i) => `<div class="st"><span class="n">${ar(i + 1)}</span><span class="tx">${t}</span><div class="bxx"><span></span><span></span></div></div>`).join('')}</div>
<div class="p">😲 ما الجوابُ في كلِّ مرّة؟ ……………… هل يتغيّرُ إذا غيّرتُ العدد؟ ………………</div>
</div></div>

<div class="q" style="--c:#2563EB"><div class="qh"><b>🔢</b><h2>التحدّي ٢: المربّعُ السحريّ</h2><i>+٣٠ XP</i></div><div class="qb">
<div class="sqw"><div class="sq">${SQ.flat().map((v, k) => GIVEN.some(([r, c]) => r * 3 + c === k) ? `<div class="g">${ar(v)}</div>` : '<div class="e"></div>').join('')}</div>
<div class="rules">أكملُ المربّعَ بالأعداد<br><b>١ و ٣ و ٧ و ٩</b><br>حتّى يكونَ مجموعُ كلِّ<br>صفٍّ وعمودٍ وقُطرٍ = <b>١٥</b> ✨</div></div>
</div></div>

<div class="q" style="--c:#F43F5E"><div class="qh"><b>🖐️</b><h2>التحدّي ٣: جدولُ ٩ في أصابعي</h2><i>+٣٠ XP</i></div><div class="qb">
<div class="p">أفتحُ أصابعي العشرة. لأحسبَ <em>٩ × ٤</em> أُنزلُ الإصبعَ الرابع: الأصابعُ قبلَه = <b>عشرات</b> (٣)، والأصابعُ بعدَه = <b>آحاد</b> (٦)… إذن ٩ × ٤ = <em>٣٦</em> 🤯</div>
${hands}
<div class="p">الآن دوري! أحسبُ بأصابعي:</div>
<div class="mul">${[3, 7, 8].map(n => `<div>٩ × ${ar(n)} =<span></span></div>`).join('')}</div>
</div></div>

<div class="q" style="--c:#7C3AED"><div class="qh"><b>🔮</b><h2>لغزُ الكبار (٥ و ٦): العددُ ١٠٨٩</h2><i>+٤٠ XP</i></div><div class="qb">
<div class="steps" style="font-size:26px">${['أكتبُ عدداً من ٣ أرقام، رقمُ مئاتِه غيرُ رقمِ آحادِه (مثلاً ٥٣٢)', 'أعكسُه (٢٣٥)، وأطرحُ الأصغرَ من الأكبر', 'أعكسُ الناتجَ وأجمعُه معه (إذا كانَ الناتجُ رقمين أكتبُه بثلاثة: ٩٩ ← ٠٩٩)'].map((t, i) => `<div class="st"><span class="n" style="background:#7C3AED">${ar(i + 1)}</span><span class="tx">${t}</span></div>`).join('')}</div>
<div class="p">🔮 أجرّبُ بعددين مختلفين في دفتري… ماذا يحدثُ في كلِّ مرّة؟ ………………………</div>
</div></div>

<div class="ft">📸 أصوّرُ ورقتي وأرسلُها للمشرف، وأجرّبُ الخدعةَ الأولى على أهلي 🎩<br><b>مَن يكتشفُ سرَّ العددِ السحريّ يُذكَرُ بالاسم يومَ الأحد 🏆</b></div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 2000 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.q,.top,.ft')].filter(e => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const q = x.getBoundingClientRect(); return q.height && (q.right > r.right + 1 || q.left < r.left - 1 || q.bottom > r.bottom + 1); }); }).map(e => e.className));
  if (over.length) console.log('OVERFLOW', over);
  await (await p.$('.card')).screenshot({ path: path.join(__dirname, 'out', 'weird-math-1.png') });
  await b.close();
  console.log('ok');
})();
