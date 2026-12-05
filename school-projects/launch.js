// مواد إطلاق مشروع «مدرسةٌ تكتبُ كتاباً»: الصفحة الأولى من القصّة، متحف الأخطاء (العدد ١)، لافتة الممرّ
// التشغيل: node school-projects/launch.js → school-projects/out/{story-page1,errors-museum-01,banner}.pdf
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const N = '#1E3A8A', G = '#B7791F', R = '#DC2626';
const SAMI = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '../arabic-reading-levels/art/canva/sami.png')).toString('base64');
const head = (w, h, css) => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>@page{size:${w}mm ${h}mm;margin:0}body{margin:0;font-family:Cairo;color:#0f172a}
.pg{width:${w}mm;height:${h}mm;box-sizing:border-box;position:relative;overflow:hidden}${css}</style></head><body>`;

// ١. الصفحة الأولى من القصّة
const story = head(210, 297, `
.pg{padding:12mm 14mm;display:flex;flex-direction:column;gap:4mm;background:#FFFDF6}
.pg::before{content:'';position:absolute;inset:6mm;border:1.2mm double ${G};border-radius:5mm;pointer-events:none}
.kk{text-align:center;color:${G};font-weight:800;font-size:12pt}
h1{margin:0;text-align:center;color:${N};font-size:30pt;font-weight:900;line-height:1.3}
.sub{text-align:center;font-size:11pt;color:#475569;margin-top:-2mm}
.st{display:flex;gap:6mm;align-items:flex-start}
.st img{width:58mm;flex:none;margin-top:3mm}
.tx{font-family:Amiri;font-size:18.5pt;line-height:2.1;text-align:justify}
.tx p{margin:0 0 2mm}
.q{background:${N};color:#fff;border-radius:4mm;padding:4mm 6mm;font-size:14pt;font-weight:700;line-height:1.8;text-align:center}
.q b{color:#FCD34D}
.nx{border:.6mm dashed ${G};border-radius:4mm;padding:3mm 5mm;font-size:12pt;line-height:1.8}
.nx b{color:${N}}
.ft{margin-top:auto;text-align:center;font-size:9.5pt;color:#64748B}`) + `<div class="pg">
<div class="kk">مدرسةٌ تكتبُ كتاباً · ابتدائيّة براعم كربلاء الأهليّة</div>
<h1>سامي والدفترُ الفارغ</h1>
<div class="sub">الصفحة الأولى: البداية</div>
<div class="st"><img src="${SAMI}"><div class="tx">
<p>في مكتبةِ مدرسةِ براعمِ كربلاء، على الرَّفِّ الأعلى، كانَ هناكَ دفترٌ أزرقُ فارغ. لا كلمةَ فيه، ولا صورة.</p>
<p>وفي صباحِ يومِ الأحد، سمعَ التلاميذُ صوتاً صغيراً يخرجُ من الدفتر: «أنا سامي! أعيشُ بينَ الصفحات، لكنَّ صفحاتي بيضاء، ولا أستطيعُ أن أتحرَّكَ إلّا إذا كتبتُم لي الطريق».</p>
<p>فتحَ التلاميذُ الدفترَ، فقفزَ سامي على الطاولةِ وقالَ مبتسماً: «اكتبوا لي مغامرةً في مدينتِكم كربلاء. كلُّ سطرٍ تكتبونَه يصيرُ خطوةً أمشيها، وكلُّ رسمةٍ ترسمونَها تصيرُ مكاناً أراه».</p>
<p>ثمَّ مشى سامي إلى بابِ المدرسة، ووقفَ ينتظر…</p>
</div></div>
<div class="q">يسألُ سامي <b>الصفَّ الأوّل</b>: «عندما أخرجُ من بابِ المدرسة،<br>ماذا أرى أوّلاً؟»</div>
<div class="nx"><b>كيف نكتبُ الكتاب؟</b> كلَّ أسبوعٍ يضيفُ كلُّ صفٍّ سطراً واحداً إلى المغامرة، يبدأُ من حيثُ انتهى الصفُّ الذي قبله:
الأوّلُ يرسمُ ويكتبُ كلمة، والثاني جملةً قصيرة، والثالثُ جملتين، والرابعُ ثلاثَ جمل، والخامسُ والسادسُ فقرةً قصيرة.
وفي آخرِ السنةِ تطبعُ مطبعةُ وصال الكتابَ، وعليه أسماءُ مؤلِّفيه: <b>أنتم</b>.</div>
<div class="ft">الصفحة الأولى كتبتها إدارة المدرسة · الصفحات الباقية يكتبها التلاميذ</div>
</div></body></html>`;

// ٢. متحف الأخطاء، العدد ١: ثلاث «لوحات» وأجوبتها مقلوبة في الأسفل
const EX = [
  ['هاذا قَلَمي', 'كلمةٌ نقولُ فيها ألفاً، لكنّنا لا نكتبُها!'],
  ['ذهبتُ إلى المدرسه', 'الحرفُ الأخيرُ يُخفي نقطتين.'],
  ['التلميذُ يخطأ ثمّ يتعلّم', 'انظرْ إلى حركةِ الحرفِ الذي قبلَ الهمزة.'],
];
const ANS = ['١. «هذا»: تُكتبُ بلا ألفٍ بعدَ الهاء، ومثلُها: هذه، ذلك، لكنّ.', '٢. «المدرسة»: تنتهي بتاءٍ مربوطة (ة)، لأنّها تُلفظُ تاءً إذا وصلنا الكلام: المدرسةُ جميلة.', '٣. «يُخطِئ»: ما قبلَ الهمزةِ مكسور، فتُكتبُ على الياء.'];
const museum = head(210, 297, `
.pg{padding:11mm 12mm;display:flex;flex-direction:column;gap:5mm;background:#1C1917;color:#fff}
.hd{text-align:center}.hd .n{display:inline-block;background:${G};color:#1C1917;font-weight:900;border-radius:3mm;padding:.5mm 6mm;font-size:12pt}
h1{margin:3mm 0 0;font-size:40pt;font-weight:900;color:#FCD34D;line-height:1.25}
.hd p{margin:0;font-size:12.5pt;color:#E7E5E4}
.fr{background:linear-gradient(135deg,#D4A017,#8B6508,#E9C46A,#8B6508);padding:4mm;border-radius:2mm;box-shadow:0 2mm 5mm rgba(0,0,0,.6)}
.cv{background:#FFFBEB;color:#0f172a;padding:7mm 6mm;display:flex;align-items:center;gap:5mm}
.no{width:15mm;height:15mm;border-radius:50%;background:${N};color:#fff;display:flex;align-items:center;justify-content:center;font-size:18pt;font-weight:900;flex:none}
.cv .w{font-family:Amiri;font-size:34pt;font-weight:700;color:${R};flex:1;text-align:center;line-height:1.5}
.cv .c{font-size:11pt;color:#57534E;text-align:center;margin-top:-1mm}
.qq{text-align:center;font-size:17pt;font-weight:900;color:#FCD34D}
.qq span{display:block;font-size:11.5pt;font-weight:600;color:#E7E5E4}
.an{margin-top:auto;transform:rotate(180deg);background:#292524;border:.4mm dashed #78716C;border-radius:3mm;padding:3mm 5mm;font-size:10.5pt;line-height:1.75;color:#D6D3D1}
.an b{color:#FCD34D}`) + `<div class="pg">
<div class="hd"><span class="n">العدد ١ · الخميس ١٧ كانون الأوّل ٢٠٢٦</span><h1>متحفُ الأخطاء</h1><p>هنا نعرضُ الأخطاءَ الجميلة، لأنّ كلَّ خطأٍ يُعلّمُنا شيئاً</p></div>
${EX.map(([w, c], i) => `<div class="fr"><div class="cv"><div class="no">${['١', '٢', '٣'][i]}</div><div style="flex:1"><div class="w">${w}</div><div class="c">💡 ${c}</div></div></div></div>`).join('')}
<div class="qq">من يكتشفُ السرَّ في كلِّ لوحة؟<span>أخبرْ معلّمَك قبلَ نهايةِ الدوام · وأخطاءُ الأسبوعِ القادمِ تأتي من صفوفِكم</span></div>
<div class="an"><b>الأجوبة (اقلبِ الورقة):</b><br>${ANS.join('<br>')}</div>
</div></body></html>`;

// ٣. لافتة الممرّ A3 أفقيّة مع عدّاد السطور لكلّ صفّ
const GR = ['الأوّل', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'];
const COL = ['#F97316', '#16A34A', '#0EA5E9', '#2563EB', '#9333EA', '#DB2777'];
const banner = head(420, 297, `
.pg{background:radial-gradient(circle at 80% 20%,#2B4BA8 0,${N} 55%,#172554 100%);color:#fff;padding:16mm 20mm;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:12mm}
.top img{width:130mm;flex:none;filter:drop-shadow(0 3mm 4mm rgba(0,0,0,.4))}
.kk{font-size:22pt;font-weight:700;color:#FCD34D}
h1{margin:0;font-size:100pt;font-weight:900;line-height:1.2}
.sl{font-size:30pt;font-weight:700;color:#E0E7FF}
.sh{margin-top:auto;display:grid;grid-template-columns:repeat(6,1fr);gap:6mm;align-items:end}
.bk{background:#fff;color:#0f172a;border-radius:3mm 3mm 1.5mm 1.5mm;border-right:6mm solid var(--c);padding:4mm 4mm 3mm;text-align:center;box-shadow:0 2mm 0 rgba(0,0,0,.25)}
.bk b{display:block;font-size:20pt;font-weight:900;color:var(--c)}
.bk span{display:block;font-size:12pt;color:#475569;font-weight:700}
.bk i{display:block;margin-top:2mm;border:.6mm dashed var(--c);border-radius:2mm;height:16mm;font-style:normal;font-size:11pt;color:#94A3B8;line-height:16mm}
.ft{text-align:center;font-size:13pt;color:#C7D2FE;margin-top:6mm}`) + `<div class="pg">
<div class="top"><img src="${SAMI}"><div><div class="kk">ابتدائيّة براعم كربلاء الأهليّة · مشروع السنة</div><h1>مدرسةٌ تكتبُ كتاباً</h1><div class="sl">كلُّ سطرٍ تكتبُه خطوةٌ يمشيها سامي في كتابِنا</div></div></div>
<div class="sh">${GR.map((g, i) => `<div class="bk" style="--c:${COL[i]}"><span>فصل الصفّ</span><b>${g}</b><i>عدد سطورنا: ……</i></div>`).join('')}</div>
<div class="ft">يُكتبُ عددُ السطورِ كلَّ خميس · وفي آخرِ السنةِ تطبعُ مطبعةُ وصال كتابَنا</div>
</div></body></html>`;

(async () => {
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  for (const [name, html, w, h] of [['story-page1', story, 210, 297], ['errors-museum-01', museum, 210, 297], ['banner', banner, 420, 297]]) {
    const p = await b.newPage({ viewport: { width: Math.round(w * 3.78), height: Math.round(h * 3.78) } });
    await p.setContent(html, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => { const g = document.querySelector('.pg'); return [...g.querySelectorAll('*')].some(e => { const r = e.getBoundingClientRect(), q = g.getBoundingClientRect(); return r.height && r.bottom > q.bottom + 1; }); });
    if (over) console.log('OVERFLOW', name);
    await p.pdf({ path: path.join(out, name + '.pdf'), width: w + 'mm', height: h + 'mm', printBackground: true });
    await p.screenshot({ path: path.join(out, name + '.png') });
    await p.close();
  }
  await b.close();
  console.log('done');
})();
