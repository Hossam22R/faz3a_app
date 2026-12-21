// ورقة مكثّفة بالأسود والأبيض (صفحتان) + ورقة إجابات · الرياضيّات · الرابع والخامس والسادس · امتحان الشهر الثاني
// أسئلة منوّعة بأعداد جديدة مختلفة عن النموذجين والبطاقات. الرابع يشمل الفصل الخامس (الضرب).
// التشغيل: node exams/baraem-math456-month2/intensive/build.js
const path = require('path'); const fs = require('fs'); const { execSync } = require('child_process'); const { chromium } = require('playwright');
const OUT = __dirname;
const f = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const m = (w, a, b) => `<span class="mx">${w}${f(a, b)}</span>`;
const NAME = { 4: 'الرابع', 5: 'الخامس', 6: 'السادس' };

// أنواع الأسئلة: ch اختيار [نصّ، خيارات] · tf صح وخطأ · fill أكمل · ops عمليّات بمساحة حلّ · pr مسائل بمساحة حلّ
const D = {
  4: [
    ['ch', 'اختر الإجابة الصحيحة:', [['العدد الأكبر هو:', ['456789', '456987', '456897']], ['تقريب 73648 لأقرب ألف هو:', ['73000', '74000', '70000']], ['9 × 400 =', ['360', '3600', '36000']], ['58 × 1 =', ['0', '1', '58']], ['تقدير 39 × 8 بالتقريب لأقرب عشرة هو:', ['240', '320', '400']], ['قيمة الرقم 7 في العدد 3725416 هي:', ['700000', '70000', '7000']]]],
    ['tf', 'ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام الخاطئة:', ['6050400 &gt; 6005400', '25 × 40 = 100', 'تقريب 815000 لأقرب مئة ألف هو 800000', '0 × 975 = 975', '300000 − 1 = 299999']],
    ['fill', 'أكمل الفراغات:', ['4 + 9 = 13 ، 40 + 90 = ……… ، 400 + 900 = ………', '5 × 8 = 40 ، 5 × 80 = ……… ، 5 × 800 = ………', '62019 = 60000 + ……… + 0 + 10 + 9', '□ + 45200 = 90000 ، □ = ………', '63000 = 7 × ………']],
    ['ops', 'جد الناتج عموديّاً:', ['3476925 + 2589386', '800500 − 563728', '7000000 − 4285613', '76 × 8', '49 × 36', '67 × 50'], 3, '27mm'],
    ['ops', 'قدّر الناتج:', ['58623 + 27415 (لأقرب ألف)', '482756 − 215390 (لأقرب عشرة آلاف)', '72 × 6 (لأقرب عشرة)'], 3, '15mm'],
    ['pr', 'حلّ المسائل الآتية:', ['في مكتبة 36845 كتاباً عربيّاً و28760 كتاباً إنكليزيّاً. كم كتاباً في المكتبة؟', 'كان مع تاجر 950000 دينار، اشترى بضاعة بـ 486250 ديناراً. كم ديناراً بقي معه؟', 'اشترت المدرسة 24 علبة أقلام، في كلّ علبة 18 قلماً. كم قلماً اشترت؟', 'يوفّر زيد 250 ديناراً كلّ يوم. أنشئ جدولاً لتعرف كم يوفّر في 6 أيّام.'], '17mm'],
  ],
  5: [
    ['ch', 'اختر الإجابة الصحيحة:', [['40 × 500 =', ['2000', '20000', '200000']], ['العدد الذي يقبل القسمة على 2 وعلى 5 هو:', ['345', '348', '340']], ['8100 ÷ 90 =', ['9', '90', '900']], ['تقريب 7548300 لأقرب مليون هو:', ['7000000', '8000000', '7500000']], ['الباقي في 47 ÷ 6 هو:', ['5', '7', '6']], ['125 × 8 =', ['100', '1000', '10000']]]],
    ['tf', 'ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام الخاطئة:', ['6 × 7000 = 42000', 'العدد 795 يقبل القسمة على 2', 'يمكن أن يكون الباقي أكبر من المقسوم عليه', '3600 ÷ 400 = 9', '52 × 30 = 1560']],
    ['fill', 'أكمل الفراغات:', ['8 × 9 = 72 ، 80 × 9 = ……… ، 800 × 90 = ………', '64 ÷ 8 = 8 ، 640 ÷ 80 = ……… ، 6400 ÷ 800 = ………', '□ × 50 = 4500 ، □ = ………', '□ − 4500000 = 3500000 ، □ = ………', '63000000 − □ = 27450000 ، □ = ………']],
    ['ops', 'جد الناتج (وتحقّق من القسمة):', ['857 × 9', '618 × 47', '709 × 36', '9378 ÷ 6', '5843 ÷ 8', '2856 ÷ 56', '52738164 + 36485947', '70000000 − 28463519', '1000 ÷ 32'], 3, '25mm'],
    ['ops', 'قدّر الناتج بالتقريب لأقرب مليون:', ['4837000 + 3291000', '9615000 − 2738000'], 2, '12mm'],
    ['pr', 'حلّ المسائل الآتية:', ['مصنع ينتج 845 علبة كلّ يوم. كم علبة ينتج في 26 يوماً؟', 'وُزّع 2340 قلماً على 18 صفّاً بالتساوي. كم قلماً نصيب كلّ صفّ؟', 'مجموع عمرَي أخوين 21 سنة، وعمر الأكبر ضعف عمر الأصغر. كم عمر كلٍّ منهما؟ (التخمين والتحقّق)', 'قال عليّ: ناتج 48 × 21 يساوي 1000 تقريباً. هل إجابته معقولة؟ وضّح.'], '15mm'],
  ],
  6: [
    ['ch', 'اختر الإجابة الصحيحة:', [['20 − 12 ÷ 4 =', ['2', '17', '8']], ['العبارة الجبريّة «أقلّ من س بثمانية» هي:', ['8 − س', 'س − 8', '8س']], ['قيمة 5ك + 3 عندما ك = 4 هي:', ['23', '32', '20']], ['حلّ المعادلة م ÷ 7 = 9 هو م =', ['63', '16', '2']], [`${f(2, 3)} × ${f(3, 4)} =`, [f(5, 7), f(1, 2), f(6, 7)]], [`مقلوب الكسر ${f(4, 9)} هو:`, [f(9, 4), f(4, 9), f(1, 9)]]]],
    ['tf', 'ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام الخاطئة:', ['18 + 6 × 2 = 48', 'حلّ المعادلة س + 25 = 60 هو س = 35', 'العبارة الجبريّة تحتوي على إشارة مساواة', `${m(1, 1, 2)} = ${f(3, 2)}`, 'حلّ المعادلة 12ص = 84 هو ص = 7']],
    ['fill', 'أكمل الفراغات:', ['……… رمز يمثّل عدداً مجهولاً.', 'ثلاثة أمثال (م − 4) تُكتب: ………', '45 مطروحاً من ن تُكتب: ………', `${f(7, 8)} ÷ ${f(7, 16)} = ………`, 'إذا كانت ل = 9 فإنّ 4ل − 6 = ………']],
    ['ops', 'جد الناتج مستعملاً ترتيب العمليّات:', ['48 ÷ 6 × 4', '100 − (9 × 8) + 5', '(56 + 14) ÷ 7 − 3', `${f(3, 5)} + ${f(1, 5)} × 2`], 4, '17mm'],
    ['ops', 'حلّ المعادلات وتحقّق من الحلّ:', ['ب + 87 = 215', 'ك − 49 = 51', '150 − ح = 64', '16ن = 208', 'ص ÷ 12 = 8', '540 ÷ م = 45'], 3, '17mm'],
    ['ops', 'جد الناتج واكتبه في أبسط صورة:', [`${f(5, 6)} × ${f(9, 10)}`, `${m(3, 1, 3)} × ${m(1, 1, 5)}`, `${m(4, 1, 2)} ÷ ${f(3, 8)}`], 3, '19mm'],
    ['pr', 'حلّ المسائل الآتية:', ['صرف سعد 2750 ديناراً فبقي معه 4250 ديناراً. كم كان معه؟ اكتب معادلة وحلّها.', 'ثمن 9 دفاتر 6750 ديناراً. ما ثمن الدفتر الواحد؟ اكتب معادلة وحلّها.', 'في حديقة 36 شجرة من النخيل والبرتقال، وعدد النخيل ضعف عدد البرتقال. كم شجرة من كلّ نوع؟ (التخمين والتحقّق)', `صندوق أبعاده ${f(1, 2)} م و ${f(2, 3)} م و ${f(3, 4)} م. جد حجمه.`], '15mm'],
  ],
};

const A = {
  4: [
    ['اختر', '456987 · 74000 · 3600 · 58 · 320 (40 × 8 = 320) · 700000'],
    ['صح أو خطأ', '✓ · ✗ (25 × 40 = 1000) · ✓ · ✗ (0 × 975 = 0) · ✓'],
    ['أكمل', '130 ، 1300 · 400 ، 4000 · 2000 · 44800 · 9000'],
    ['عموديّاً', '3476925 + 2589386 = 6066311 · 800500 − 563728 = 236772 · 7000000 − 4285613 = 2714387 · 76 × 8 = 608 · 49 × 36 = 1764 · 67 × 50 = 3350'],
    ['قدّر', '59000 + 27000 = 86000 · 480000 − 220000 = 260000 · 70 × 6 = 420'],
    ['المسائل', '36845 + 28760 = 65605 كتاباً · 950000 − 486250 = 463750 ديناراً · 24 × 18 = 432 قلماً · 250 ، 500 ، 750 ، 1000 ، 1250 ، 1500 ← 1500 دينار'],
  ],
  5: [
    ['اختر', '20000 · 340 · 90 · 8000000 · 5 (6 × 7 = 42) · 1000'],
    ['صح أو خطأ', '✓ · ✗ (آحاده 5) · ✗ · ✓ · ✓'],
    ['أكمل', '720 ، 72000 · 8 ، 8 · 90 · 8000000 · 35550000'],
    ['جد الناتج', '857 × 9 = 7713 · 618 × 47 = 29046 · 709 × 36 = 25524 · 9378 ÷ 6 = 1563 · 730 والباقي 3 (8 × 730 = 5840) · 2856 ÷ 56 = 51 · 52738164 + 36485947 = 89224111 · 70000000 − 28463519 = 41536481 · 31 والباقي 8 (32 × 31 = 992)'],
    ['قدّر', '5000000 + 3000000 = 8000000 · 10000000 − 3000000 = 7000000'],
    ['المسائل', '845 × 26 = 21970 علبة · 2340 ÷ 18 = 130 قلماً · الأصغر 7 والأكبر 14 (7 + 14 = 21) · معقولة: 50 × 20 = 1000 والناتج الفعلي 1008'],
  ],
  6: [
    ['اختر', `17 · س − 8 · 23 · 63 · ${f(1, 2)} · ${f(9, 4)}`],
    ['صح أو خطأ', '✗ (الناتج 30) · ✓ · ✗ · ✓ · ✓'],
    ['أكمل', `المتغيّر · 3 (م − 4) · ن − 45 · 2 · 30`],
    ['ترتيب العمليّات', `48 ÷ 6 = 8 ثمّ 8 × 4 = 32 · 9 × 8 = 72 ثمّ 100 − 72 = 28 ثمّ 28 + 5 = 33 · 56 + 14 = 70 ثمّ 70 ÷ 7 = 10 ثمّ 10 − 3 = 7 · ${f(3, 5)} + ${f(2, 5)} = 1`],
    ['المعادلات', 'ب = 215 − 87 = 128 · ك = 51 + 49 = 100 · ح = 150 − 64 = 86 · ن = 208 ÷ 16 = 13 · ص = 8 × 12 = 96 · م = 540 ÷ 45 = 12'],
    ['الكسور', `${f(45, 60)} = ${f(3, 4)} · ${f(10, 3)} × ${f(6, 5)} = ${f(60, 15)} = 4 · ${f(9, 2)} × ${f(8, 3)} = ${f(72, 6)} = 12`],
    ['المسائل', `س − 2750 = 4250 ← س = 4250 + 2750 = 7000 دينار · 9س = 6750 ← س = 6750 ÷ 9 = 750 ديناراً · البرتقال 12 والنخيل 24 (12 + 24 = 36) · ${f(1, 2)} × ${f(2, 3)} × ${f(3, 4)} = ${f(6, 24)} = ${f(1, 4)} م³`],
  ],
};

// فحص العمليّات في الحلول
const OPS = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
let n = 0, bad = 0;
for (const g of [4, 5, 6]) for (const [, s] of A[g]) for (const x of s.replace(/<[^>]+>/g, ' ').matchAll(/(?<!\d)(?<![\d×÷+−] )(\d+) ([+−×÷]) (\d+) = (\d+)(?! [+−×÷])/g)) { n++; if (OPS[x[2]](+x[1], +x[3]) !== +x[4]) { bad++; console.log('BAD', g, x[0]); } }
console.log('checked', n, 'bad', bad); if (bad) process.exit(1);

const AR = s => s.replace(/>([^<]*)</g, (x, t) => '>' + t.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) + '<');
const QN = ['الأوّل', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع'];
const L = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح', 'ط'];
const q = (i, [t, title, items, cols, h]) => {
  let body;
  if (t === 'ch') body = `<ol class="ch">${items.map(([s, o]) => `<li>${s} &nbsp;( ${o.join(' &nbsp;،&nbsp; ')} )</li>`).join('')}</ol>`;
  else if (t === 'tf') body = `<ol class="tf">${items.map(s => `<li><span class="bx">(&nbsp;&nbsp;&nbsp;&nbsp;)</span>${s}</li>`).join('')}</ol>`;
  else if (t === 'fill') body = `<ol class="fl">${items.map(s => `<li>${s}</li>`).join('')}</ol>`;
  else if (t === 'ops') body = `<div class="ops" style="grid-template-columns:repeat(${cols},1fr)">${items.map((s, k) => `<div><b>${L[k]})</b> <span class="ex">${s}</span><div class="sp" style="height:calc(${h} * var(--k))"></div></div>`).join('')}</div>`;
  else body = items.map((s, k) => `<div class="pr"><b>${k + 1})</b> ${s}<div class="sp" style="height:calc(${cols} * var(--k))"></div></div>`).join('');
  return `<section class="q"><h3><span>السؤال ${QN[i]}</span>${title}</h3>${body}</section>`;
};
const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
@page{size:A4;margin:9mm 10mm 9mm}*{box-sizing:border-box;margin:0;padding:0}
body{--k:1;font-family:Cairo;color:#000;font-size:12pt;line-height:1.75}
.top{display:flex;justify-content:space-between;align-items:center;border:.7mm solid #000;border-radius:3mm;padding:2mm 5mm}
.top h1{font-size:17pt;font-weight:900;line-height:1.3}.top small{display:block;font-size:10.5pt;font-weight:700}
.top .s{text-align:left;font-size:11pt;font-weight:800;line-height:1.6}
.nm{display:flex;justify-content:space-between;font-weight:700;margin:2mm 2mm 0}
.q{border:.4mm solid #000;border-radius:2.5mm;padding:1.5mm 4mm 2mm;margin-top:2.4mm;break-inside:avoid}
.q h3{font-size:12.5pt;font-weight:800;margin-bottom:.5mm}.q h3 span{background:#000;color:#fff;border-radius:1.5mm;padding:0 3mm;margin-left:3mm;font-weight:900}
ol{padding-right:7mm}li{font-weight:600}
.ch li{margin:.3mm 0}ol{list-style-type:arabic-indic}
.tf .bx{font-weight:800;margin-left:3mm}
.ops{display:grid;gap:1mm 6mm}.ops b,.pr b{font-weight:900}
.ex{font-weight:800;white-space:nowrap}
.sp{border-bottom:.3mm dashed #888}
.pr{font-weight:600;margin-top:.8mm}
.fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.1;margin:0 .6mm;font-size:10.5pt;font-weight:800}
.fr span:first-child{border-bottom:.35mm solid #000;padding:0 .8mm}
.mx{display:inline-flex;align-items:center;gap:.4mm;font-weight:800;unicode-bidi:isolate}
.ak p{margin-top:2.5mm;font-weight:600;border-top:.3mm solid #999;padding-top:1mm}.an{display:grid;grid-template-columns:1fr 1fr;gap:0 8mm;font-weight:700}.ak p b{font-weight:900;margin-left:2mm}
.gl{text-align:center;font-weight:900;margin-top:2mm}`;
const head = (g, t) => `<div class="top"><div><h1>${t}</h1><small>الرياضيّات · الصفّ ${NAME[g]} الابتدائي · امتحان الشهر الثاني</small></div><div class="s">ابتدائيّة براعم كربلاء الأهليّة</div></div>`;
const html = body => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${css}</style></head><body>${AR('<x>' + body + '</x>')}</body></html>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  const pdf = async (h, file, want) => {
    await p.setContent(h, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(OUT, file), format: 'A4', printBackground: true, preferCSSPageSize: true });
    const pg = +execSync(`pdfinfo "${file}" | grep Pages | awk '{print $2}'`, { cwd: OUT }).toString();
    console.log(file, pg, pg === want ? '' : '<<< WANT ' + want);
  };
  const pages = async h => { await p.setContent(h, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); const buf = await p.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true }); return (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length; };
  for (const g of [4, 5, 6]) {
    const sheet = html(head(g, 'ورقة مكثّفة · أسئلة منوّعة') + `<div class="nm"><span>الاسم: ………………………………</span><span>الصفّ والشعبة: ………</span></div>` + D[g].map((x, i) => q(i, x)).join('') + '<div class="gl">بالتوفيق يا أبطال</div>');
    let best = 1;
    for (let k = 1.1; k < 2.6; k += .1) { if (await pages(sheet.replace('--k:1;', `--k:${k.toFixed(1)};`)) > 2) break; best = k; }
    await pdf(sheet.replace('--k:1;', `--k:${best.toFixed(1)};`), `g${g}-sheet.pdf`, 2); console.log('k', best.toFixed(1));
    await pdf(html(head(g, 'إجابات الورقة المكثّفة') + `<div class="ak">${A[g].map(([t, s], i) => `<p><b>السؤال ${QN[i]} (${t}):</b></p><ol class="an">${s.split(' · ').map(x => `<li>${x}</li>`).join('')}</ol>`).join('')}</div>`), `g${g}-answers.pdf`, 1);
    execSync(`cp g${g}-sheet.pdf "مكثف الرياضيات - ${NAME[g]}.pdf" && cp g${g}-answers.pdf "إجابات مكثف الرياضيات - ${NAME[g]}.pdf" && pdftoppm -r 110 -png g${g}-sheet.pdf png-g${g}-sheet && pdftoppm -r 110 -png g${g}-answers.pdf png-g${g}-answers`, { cwd: OUT });
  }
  await b.close();
})();
