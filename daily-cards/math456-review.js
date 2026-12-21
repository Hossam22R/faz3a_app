// بطاقات مراجعة الرياضيّات للرابع والخامس والسادس · ليلة امتحان الشهر الثاني (الثلاثاء ٢٢/١٢) · 1080×1350
// المحتوى من ملخّصات exams/baraem-math456-month2، والتمارين بأعداد جديدة مختلفة عن النموذجين.
// التشغيل: node daily-cards/math456-review.js → daily-cards/out/math456-review/g4-1.png …
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out', 'math456-review'); fs.mkdirSync(OUT, { recursive: true });
const f = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const m = (w, a, b) => `<span class="mx" dir="ltr">${w}${f(a, b)}</span>`;
const e = t => `<span class="eg" dir="ltr">${t}</span>`;

// كلّ صفّ: بطاقة قواعد [عنوان، بنود]، وبطاقتا تمارين [عنوان، أسئلة]، والحلول بالترتيب نفسه.
const G = {
  4: { name: 'الرابع', c: '#166534',
    rules: ['<b>المقارنة:</b> الأكثر أرقاماً أكبر، وإذا تساوت نقارن من اليسار رقماً رقماً.',
      '<b>التقريب:</b> ننظر إلى الرقم على يمين المرتبة: ٥ فأكثر نزيد ١، وأقلّ من ٥ تبقى، وما بعدها أصفار.',
      `<b>الصورة التحليليّة:</b> ${e('35746 = 30000 + 5000 + 700 + 40 + 6')} ونجمع كلّ مرتبة مع مثيلتها.`,
      '<b>الطرح من الأصفار:</b> نستلف من أوّل رقم غير صفريّ، وكلّ صفر في الطريق يصير ٩.',
      '<b>التقدير:</b> نقرّب العددين أوّلاً ثمّ نجمع أو نطرح، ونكتب ≈.',
      '<b>الجملة المفتوحة:</b> الجمع عكس الطرح، والطرح عكس الجمع.',
      '<b>المسألة:</b> أفهم ← أخطّط ← أحلّ ← أتحقّق.'],
    p1: ['قارن بـ (&gt; ، &lt; ، =): ' + e('703512 ○ 730512') + ' &nbsp;،&nbsp; ' + e('4999999 ○ 5000000'),
      'رتّب تنازليّاً: ' + e('2604710 ، 2640710 ، 2604170'),
      'قرّب: ' + e('48731') + ' لأقرب ألف ، ' + e('263950') + ' لأقرب عشرة آلاف ، ' + e('6450300') + ' لأقرب مئة ألف',
      'أكمل النمط: ' + e('9 + 4 ، 90 + 40 ، 900 + 400 ، 9000 + 4000'),
      'اجمع بالصورة التحليليّة: ' + e('23415 + 54362')],
    p2: ['اجمع عموديّاً: ' + e('4528697 + 3684358'),
      'اطرح عموديّاً: ' + e('900000 − 386427'),
      'قدّر لأقرب ألف: ' + e('27486 + 51702'),
      'جد □ : ' + e('□ + 36250 = 81000') + ' &nbsp;،&nbsp; ' + e('700000 − □ = 512340'),
      'جمع فلاح 74500 دينار وصرف منها 28750 ديناراً. كم ديناراً بقي معه؟'],
    a1: ['&lt; &nbsp;،&nbsp; &lt;', e('2640710 ، 2604710 ، 2604170'), e('49000 ، 260000 ، 6500000'), e('13 ، 130 ، 1300 ، 13000'),
      e('70000 + 7000 + 700 + 70 + 7 = 77777')],
    a2: [e('4528697 + 3684358 = 8213055'), e('900000 − 386427 = 513573'), e('27000 + 52000 = 79000'),
      e('□ = 81000 − 36250 = 44750') + ' &nbsp;،&nbsp; ' + e('□ = 700000 − 512340 = 187660'), e('74500 − 28750 = 45750') + ' ديناراً'],
    // الفصل الخامس: الضرب (أُضيف إلى مادّة الامتحان)
    rules2: ['<b>الضرب في الصفر والواحد:</b> أيّ عدد × ٠ = ٠ ، وأيّ عدد × ١ = العدد نفسه.',
      `<b>أنماط الضرب:</b> ${e('6 × 3 = 18')} ، ${e('6 × 30 = 180')} ، ${e('6 × 300 = 1800')} ، ${e('6 × 3000 = 18000')}`,
      `<b>مضاعفات ١٠:</b> نضرب الأرقام الأساسيّة ثمّ نضيف الأصفار: ${e('7 × 9 = 63')} إذن ${e('7 × 9000 = 63000')}`,
      `<b>مرتبتان × مرتبة:</b> نضرب الآحاد ثمّ العشرات مع الحمل: ${e('34 × 6 = 204')}`,
      `<b>تقدير ناتج الضرب:</b> نقرّب لأقرب عشرة ثمّ نضرب: ${e('47 × 6')} ≈ ${e('50 × 6 = 300')}`,
      `<b>مرتبتان × مرتبتين:</b> ${e('36 × 4 = 144')} و ${e('36 × 20 = 720')} ثمّ ${e('144 + 720 = 864')}`,
      '<b>خطّة أنشئ جدولاً:</b> نرتّب المعطيات في جدول ونكمل النمط حتّى نصل إلى المطلوب.'],
    p3: ['أكمل النمط: ' + e('8 × 7 ، 8 × 70 ، 8 × 700 ، 8 × 7000'),
      'جد الناتج: ' + e('7 × 9000') + ' ، ' + e('6 × 0') + ' ، ' + e('245 × 1'),
      'اضرب: ' + e('47 × 6') + ' &nbsp;،&nbsp; ' + e('83 × 4'),
      'قدّر الناتج بالتقريب لأقرب عشرة: ' + e('68 × 5') + ' &nbsp;،&nbsp; ' + e('43 × 7'),
      'اضرب: ' + e('32 × 30') + ' &nbsp;،&nbsp; ' + e('25 × 40'),
      'اضرب: ' + e('46 × 23') + ' &nbsp;،&nbsp; ' + e('54 × 17'),
      'في الصفّ 28 تلميذاً، مع كلّ تلميذ 12 قلماً. كم قلماً معهم جميعاً؟',
      'يقرأ سالم 6 صفحات كلّ يوم. أنشئ جدولاً لتعرف كم صفحة يقرأ في 5 أيّام.'],
    a3: [e('56 ، 560 ، 5600 ، 56000'), e('7 × 9000 = 63000') + ' ، ' + e('6 × 0 = 0') + ' ، ' + e('245 × 1 = 245'),
      e('47 × 6 = 282') + ' &nbsp;،&nbsp; ' + e('83 × 4 = 332'), e('70 × 5 = 350') + ' &nbsp;،&nbsp; ' + e('40 × 7 = 280'),
      e('32 × 30 = 960') + ' &nbsp;،&nbsp; ' + e('25 × 40 = 1000'), e('46 × 23 = 1058') + ' &nbsp;،&nbsp; ' + e('54 × 17 = 918'),
      e('28 × 12 = 336') + ' قلماً', 'الأيّام ١ ، ٢ ، ٣ ، ٤ ، ٥ ← الصفحات ٦ ، ١٢ ، ١٨ ، ٢٤ ، ٣٠ ، إذن <b>٣٠ صفحة</b>'] },
  5: { name: 'الخامس', c: '#1E3A8A',
    rules: [`<b>الضرب بالأنماط:</b> نضرب الأرقام غير الصفريّة ثمّ نضيف الأصفار: ${e('5 × 700 = 3500')}`,
      `انتبه: ${e('60 × 500 = 30000')} لأنّ ${e('6 × 5 = 30')} ثمّ نضيف ثلاثة أصفار.`,
      '<b>الضرب في مرتبتين:</b> نضرب في الآحاد، ثمّ في العشرات (نضع صفراً)، ثمّ نجمع الناتجين.',
      '<b>القسمة:</b> نقسم ← نضرب ← نطرح ← ننزل، والباقي أصغر من المقسوم عليه.',
      '<b>التحقّق:</b> المقسوم عليه × الناتج + الباقي = المقسوم.',
      '<b>القسمة على ٢:</b> آحاده ٠ أو ٢ أو ٤ أو ٦ أو ٨ · <b>على ٥:</b> آحاده ٠ أو ٥.',
      '<b>التقريب لأقرب مليون:</b> ننظر إلى رقم مئات الألوف.'],
    p1: ['أكمل النمط: ' + e('9 × 6 ، 9 × 60 ، 9 × 600 ، 9 × 6000'),
      'جد الناتج: ' + e('70 × 300') + ' &nbsp;،&nbsp; ' + e('50 × 400'),
      'اضرب: ' + e('738 × 6') + ' &nbsp;،&nbsp; ' + e('327 × 45'),
      'اجمع: ' + e('45306720 + 28794180'),
      'قدّر لأقرب مليون: ' + e('6482000 + 3519000'),
      'في مخزن 24 صندوقاً، في كلّ صندوق 135 قلماً. كم قلماً في المخزن؟'],
    p2: ['اقسم: ' + e('8536 ÷ 4') + ' &nbsp;،&nbsp; ' + e('1512 ÷ 36'),
      'اقسم وتحقّق: ' + e('4219 ÷ 7') + ' &nbsp;،&nbsp; ' + e('925 ÷ 23'),
      'أيّها يقبل القسمة على ٢ وأيّها على ٥: ' + e('4270 ، 635 ، 918'),
      'جد □ : ' + e('7 × □ = 4900') + ' &nbsp;،&nbsp; ' + e('6300 ÷ □ = 90'),
      'أكمل النمط: ' + e('42 ÷ 6 ، 420 ÷ 60 ، 4200 ÷ 600')],
    a1: [e('54 ، 540 ، 5400 ، 54000'), e('70 × 300 = 21000') + ' &nbsp;،&nbsp; ' + e('50 × 400 = 20000'), e('738 × 6 = 4428') + ' &nbsp;،&nbsp; ' + e('327 × 45 = 14715'),
      e('45306720 + 28794180 = 74100900'), e('6000000 + 4000000 = 10000000'), e('135 × 24 = 3240') + ' قلماً'],
    a2: [e('8536 ÷ 4 = 2134') + ' &nbsp;،&nbsp; ' + e('1512 ÷ 36 = 42'),
      e('602') + ' والباقي ٥ (' + e('7 × 602 = 4214') + ' ثمّ ' + e('4214 + 5 = 4219') + ') ، ' + e('40') + ' والباقي ٥ (' + e('23 × 40 = 920') + ')',
      e('4270') + ' على ٢ و٥ ، ' + e('635') + ' على ٥ فقط ، ' + e('918') + ' على ٢ فقط',
      e('□ = 700') + ' &nbsp;،&nbsp; ' + e('□ = 70'), e('7 ، 7 ، 7')] },
  6: { name: 'السادس', c: '#5B21B6',
    rules: ['<b>ترتيب العمليّات:</b> الأقواس ← الضرب والقسمة حسب ورودهما ← الجمع والطرح حسب ورودهما.',
      `<b>العبارة الجبريّة:</b> أكثر من ل بعشرة ${e('ل + 10')} · أقلّ من ك بعشرين ${e('ك − 20')} · 31 مطروحاً من س ${e('س − 31')}`,
      '<b>قيمة العبارة:</b> نعوّض قيمة المتغيّر ثمّ نحسب بترتيب العمليّات.',
      '<b>المعادلة:</b> الجمع عكس الطرح، والضرب عكس القسمة، ثمّ نتحقّق بالتعويض.',
      `<b>الكسور:</b> الضرب بسط × بسط ومقام × مقام، والقسمة نضرب في المقلوب: ${f('a', 'b')} ÷ ${f('c', 'd')} = ${f('a', 'b')} × ${f('d', 'c')}`,
      '<b>العدد الكسريّ:</b> نحوّله إلى كسر غير فعليّ قبل الضرب أو القسمة.',
      '<b>التخمين والتحقّق:</b> نخمّن، نتحقّق من الشرط، ونعدّل.'],
    p1: ['جد الناتج: ' + e('96 ÷ 8 × 3') + ' ، ' + e('75 − 45 + 18') + ' ، ' + e('(81 − 9) ÷ 8 + 6'),
      'اكتب عبارة جبريّة: أقلّ من م بتسعة ، ص مضروباً في 7 ، 15 مطروحاً من ك ، خمسة أمثال (ن + 1)',
      'جد القيمة: ' + e('7س − 8') + ' ، س = 6 &nbsp;·&nbsp; ' + e('(ب + 18) ÷ 4') + ' ، ب = 22 &nbsp;·&nbsp; ' + e('3 (ح ÷ 5)') + ' ، ح = 35',
      'حلّ: ' + e('64 + س = 200') + ' ، ' + e('م − 75 = 25') + ' ، ' + e('90 − ك = 38')],
    p2: ['حلّ: ' + e('14ص = 168') + ' ، ' + e('ن ÷ 9 = 11') + ' ، ' + e('480 ÷ ل = 60'),
      `جد الناتج في أبسط صورة: ${f('4', '9')} × ${f('3', '8')} &nbsp;،&nbsp; ${m('2', '1', '4')} ÷ ${m('1', '1', '2')}`,
      'أعطت سارة 18 قصّة لأختها فبقي معها 27 قصّة. كم قصّة كانت معها؟ اكتب معادلة وحلّها.',
      'مجموع عددين 40، والأوّل ثلاثة أمثال الثاني. ما العددان؟ (التخمين والتحقّق)'],
    a1: [e('96 ÷ 8 × 3 = 36') + ' ، ' + e('75 − 45 + 18 = 48') + ' ، ' + e('72 ÷ 8 + 6 = 15'),
      e('م − 9') + ' ، ' + e('7ص') + ' ، ' + e('ك − 15') + ' ، ' + e('5 (ن + 1)'),
      e('42 − 8 = 34') + ' &nbsp;·&nbsp; ' + e('40 ÷ 4 = 10') + ' &nbsp;·&nbsp; ' + e('3 × 7 = 21'),
      'س = ' + e('200 − 64 = 136') + ' ، م = ' + e('25 + 75 = 100') + ' ، ك = ' + e('90 − 38 = 52')],
    a2: ['ص = ' + e('168 ÷ 14 = 12') + ' ، ن = ' + e('11 × 9 = 99') + ' ، ل = ' + e('480 ÷ 60 = 8'),
      `${f('12', '72')} = ${f('1', '6')} &nbsp;،&nbsp; ${f('9', '4')} × ${f('2', '3')} = ${f('18', '12')} = ${m('1', '1', '2')}`,
      e('س − 18 = 27') + ' ← س = ' + e('27 + 18 = 45') + ' قصّة',
      'نخمّن الثاني 8: الأوّل 24 والمجموع 32 ✗ ← الثاني 10: الأوّل 30 والمجموع 40 ✓'] },
};

// فحص تلقائي لكلّ عمليّة بسيطة في الحلول
const OPS = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
let bad = 0, n = 0;
for (const g of Object.values(G)) for (const s of [...g.a1, ...g.a2, ...(g.a3 || [])]) {
  const t = s.replace(/<[^>]+>/g, ' ');
  for (const x of t.matchAll(/(?<!\d)(?<![\d×÷+−] )(\d+) ([+−×÷]) (\d+) = (\d+)(?! [+−×÷])/g)) { n++; if (OPS[x[2]](+x[1], +x[3]) !== +x[4]) { bad++; console.log('BAD', x[0]); } }
}
console.log('checked', n, 'bad', bad); if (bad) process.exit(1);

const AR = s => s.replace(/>([^<]*)</g, (x, t) => '>' + t.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) + '<');
const N = k => String(k).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const page = (g, i, tot, title, sub, body) => (`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
body{margin:0}
.c{width:1080px;height:1350px;box-sizing:border-box;padding:44px 48px 40px;background:${g.c};font-family:Cairo;position:relative;display:flex;flex-direction:column}
.c::before{content:"";position:absolute;inset:16px;border:3px solid #C9A45C;border-radius:30px;pointer-events:none}
.hd{display:flex;justify-content:space-between;align-items:center;color:#F6E3A1;font-weight:800;font-size:24px;padding:0 12px}
.hd .n{background:#C9A45C;color:${g.c};border-radius:30px;padding:2px 22px;font-weight:900}
.tl{text-align:center;color:#fff;margin:6px 0 18px}.tl h1{margin:0;font-size:58px;font-weight:900;line-height:1.3}.tl p{margin:0;font-size:27px;font-weight:700;color:#F6E3A1}
.bd{flex:1;background:#FBF5E6;border-radius:28px;padding:24px 34px;box-shadow:0 8px 0 #C9A45C;overflow:hidden;color:#1A1511;font-size:calc(30px * var(--s));line-height:1.75;display:flex;flex-direction:column;justify-content:space-evenly}
.it{display:flex;gap:14px;align-items:baseline;font-weight:700}
.it em{font-style:normal;flex:none;background:${g.c};color:#fff;border-radius:50%;width:1.5em;height:1.5em;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.85em}
.it.r em{width:.6em;height:.6em;background:#C9A45C;border-radius:2px;transform:rotate(45deg) translateY(-.15em)}
.it b{color:${g.c};font-weight:900}
.q{border-bottom:2px dotted #B9A57E;padding-bottom:calc(46px * var(--s))}
.eg{color:#9a3412;font-weight:800;white-space:nowrap;unicode-bidi:isolate}
.fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.05;margin:0 4px;font-weight:800;color:#9a3412;font-size:.9em}
.fr span:first-child{border-bottom:2.5px solid currentColor;padding:0 4px}
.mx{display:inline-flex;align-items:center;gap:2px;font-weight:800;color:#9a3412;unicode-bidi:isolate}
h3{margin:0;font-size:calc(32px * var(--s));font-weight:900;color:${g.c}}
.ft{text-align:center;color:#F6E3A1;font-weight:800;font-size:23px;margin-top:22px}
</style></head><body><div class="c" style="--s:1">
<div class="hd"><span>مراجعة الرياضيّات · امتحان الغد</span><span class="n">الصف ${g.name} · بطاقة ${N(i)} من ${N(tot)}</span></div>
<div class="tl"><h1>${title}</h1><p>${sub}</p></div>
<div class="bd">${AR('<x>' + body + '</x>')}</div>
<div class="ft">ابتدائية براعم كربلاء الأهلية · بالتوفيق يا أبطال 🌟</div>
</div></body></html>`);
const items = (a, cls, start = 1) => a.map((x, k) => `<div class="it ${cls}"><em>${cls === 'r' ? '' : N(start + k)}</em><span>${x}</span></div>`).join('');

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const k of [4, 5, 6]) {
    const g = G[k], L = g.p1.length;
    const L2 = L + g.p2.length;
    const cards = [
      ['أهمّ القواعد 📌', 'اقرأها قبل الحلّ', items(g.rules, 'r')],
      ...(g.rules2 ? [['قواعد الضرب 📌', 'الفصل الخامس · اقرأها قبل الحلّ', items(g.rules2, 'r')]] : []),
      ['تدرّب ✍️ (١)', 'حلّ في الدفتر', items(g.p1, 'q')],
      ['تدرّب ✍️ (٢)', 'حلّ في الدفتر', items(g.p2, 'q', L + 1)],
      ...(g.p3 ? [['تدرّب ✍️ (٣)', 'الضرب وتقدير ناتجه · حلّ في الدفتر', items(g.p3, 'q', L2 + 1)]] : []),
      ['الحلول ✅', 'قارن حلّك بعد الانتهاء', items([...g.a1, ...g.a2], '')],
      ...(g.a3 ? [['الحلول ✅ (٢)', 'حلول تدرّب (٣)', items(g.a3, '', L2 + 1)]] : []),
    ];
    for (let i = 0; i < cards.length; i++) {
      await p.setContent(page(g, i + 1, cards.length, ...cards[i]), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
      const s = await p.evaluate(() => { const c = document.querySelector('.c'), bd = document.querySelector('.bd'); let s = 1; while (bd.scrollHeight <= bd.clientHeight + 1 && s < 1.4) { s += .02; c.style.setProperty('--s', s); } while (bd.scrollHeight > bd.clientHeight + 1 && s > .6) { s -= .02; c.style.setProperty('--s', s); } return bd.scrollHeight > bd.clientHeight + 1 ? -1 : s; });
      if (s < 0) throw new Error(`overflow g${k}-${i + 1}`);
      await p.screenshot({ path: path.join(OUT, `g${k}-${i + 1}.png`) }); console.log(`g${k}-${i + 1}`, s.toFixed(2));
    }
  }
  await b.close();
})();
