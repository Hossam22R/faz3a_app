// «كاشفُ المستوى» الإصدار ٢ — بطاقة تشخيص ممتعة لكلّ الصفوف (الثاني–السادس)
// التصميم: ٥ مستويات متدرّجة (المستوى ن ≈ ما يُتقَن في نهاية الصفّ ن)، في كلّ مستوى سؤالان عربيّ وسؤالان رياضيّات،
// فيخرج للتلميذ مستويان منفصلان (عربيّ ورياضيّات) + مستوى قراءة من البصمة.
// التشغيل: node daily-cards/level-check2.js → out/level-check2.png و out/level-check2-ans.png
const path = require('path');
const { chromium } = require('playwright');

// تحقّق الحسابات
const ok = [45 + 23 === 68, 72 - 38 === 34, 6 * 7 === 42, 84 / 4 === 21, 5000 - 3 * 750 === 2750,
  30 / 2 + 20 / 4 === 20, 7 * 6 + 8 === 50, 24 / 4 * 3 === 18, 54 * 3 === 162];
if (ok.includes(false)) throw new Error('math check');

const T = (...a) => `<div class="row">${a.map(x => `<span class="tl">${x}</span>`).join('')}</div>`;
// [رمز، نصّ، إضافة، جواب]
const LV = [
  { n: 1, c: '#22C55E', g: 'الثاني', ar: [
      ['🔤', 'أرتّبُ الحروفَ لأكوّنَ كلمة:', T('م', 'ل', 'ق'), 'قلم'],
      ['🔍', 'أيُّ كلمةٍ فيها مدٌّ بالألف؟', T('قَلَم', 'كِتاب', 'شَجَر'), 'كِتاب']],
    ma: [
      ['➕', '٤٥ + ٢٣ = ؟', '', '٦٨'],
      ['🔢', 'أُكملُ:', T('١٠', '٢٠', '٣٠', '؟'), '٤٠']] },
  { n: 2, c: '#06B6D4', g: 'الثالث', ar: [
      ['✍️', 'أختارُ الكتابةَ الصحيحة:', T('شجره', 'شجرة'), 'شجرة'],
      ['🧩', 'أرتّبُ الكلماتِ لأكوّنَ جملة:', T('المدرسةِ', 'إلى', 'ذهبَ', 'عليٌّ'), 'ذهبَ عليٌّ إلى المدرسةِ.']],
    ma: [
      ['➖', '٧٢ − ٣٨ = ؟', '', '٣٤'],
      ['✖️', '٦ × ٧ = ؟', '', '٤٢']] },
  { n: 3, c: '#3B82F6', g: 'الرابع', ar: [
      ['🔁', 'ما جمعُ «كتاب»؟ وما ضدُّ «الشجاع»؟', '', 'كُتُب · الجبان'],
      ['✍️', 'أختارُ الكتابةَ الصحيحة:', T('مستشفا', 'مستشفى'), 'مستشفى']],
    ma: [
      ['➗', '٨٤ ÷ ٤ = ؟', '', '٢١'],
      ['🛒', 'معي ٥٠٠٠ دينار، اشتريتُ ٣ دفاتر، سعرُ الدفترِ ٧٥٠ ديناراً. كم بقيَ معي؟', '', '٢٧٥٠ ديناراً<br>(٣ × ٧٥٠ = ٢٢٥٠)']] },
  { n: 4, c: '#A855F7', g: 'الخامس', ar: [
      ['🔍', 'في الجملةِ خطآنِ إملائيّان، أكتبُها صحيحة:<br><span class="bad">ذهبَ الولدُ إلى الحديقه ولاكنّه نسيَ كرتَه.</span>', '', 'الحديقة · لكنّه'],
      ['🅰️', 'أيُّ كلمةٍ همزتُها همزةُ وصل؟', T('أكلَ', 'استيقظَ', 'إبراهيم'), 'استيقظَ']],
    ma: [
      ['🍰', 'نصفُ ٣٠ + ربعُ ٢٠ = ؟', '', '١٥ + ٥ = ٢٠'],
      ['🧠', 'عددٌ إذا ضربتُه في ٦ ثمّ أضفتُ ٨ صار ٥٠. ما العدد؟', '', 'العدد ٧<br>٧ × ٦ = ٤٢<br>٤٢ + ٨ = ٥٠']] },
  { n: 5, c: '#EF4444', g: 'السادس', ar: [
      ['📝', 'ما الفاعلُ في جملة: «قرأَ الطالبُ الدرسَ»؟', '', 'الطالبُ'],
      ['👥', 'أحوّلُ الجملةَ إلى المثنّى: «الطالبُ مجتهدٌ»', '', 'الطالبانِ مجتهدانِ']],
    ma: [
      ['🥧', 'ثلاثةُ أرباعِ العددِ ٢٤ = ؟', '', '١٨<br>(ربعُ ٢٤ = ٦، و٦ × ٣ = ١٨)'],
      ['🔢', 'أُكملُ النمط:', T('٢', '٦', '١٨', '٥٤', '؟'), '١٦٢<br>(كلُّ عددٍ يُضرَبُ في ٣)']] },
];
const VOICE = [
  ['١', 'هَذَا بَيْتٌ كَبِيرٌ، وَفِيهِ حَدِيقَةٌ جَمِيلَةٌ.'],
  ['٢', 'فِي الصَّبَاحِ، حَمَلَ سَلِيمٌ الكِيسَ الصَّغِيرَ، وَمَشَى مَعَ أَبِيهِ إِلَى السُّوقِ.'],
  ['٣', 'وَفِي الطَّرِيقِ رَأَى رَجُلًا مُسِنًّا يَحْمِلُ أَكْيَاسًا ثَقِيلَةً، فَأَسْرَعَ إِلَيْهِ وَسَاعَدَهُ، فَابْتَسَمَ الرَّجُلُ وَشَكَرَهُ.'],
];
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
let k = 0;
const item = (ans, sub) => ([ic, q, extra, a]) => { k++; return `<div class="it ${sub}"><div class="qh"><span class="no">${ar(k)}</span><span class="sj">${sub === 'a' ? 'عربي' : 'رياضيّات'}</span></div><p><em>${ic}</em>${q}</p>${extra}${ans ? `<div class="an">${a}</div>` : ''}</div>`; };

const page = ans => { k = 0; return `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Amiri:wght@400;700&display=swap');
body{margin:0}
.p{width:1080px;box-sizing:border-box;font-family:Cairo;color:#0f172a;background:#EAF4FF;padding:36px 40px 30px}
.top{text-align:center}
.sch{font-size:26px;font-weight:800;color:#1e3a8a}
.t1{font-size:88px;font-weight:900;line-height:1.15;color:#2563EB;text-shadow:5px 5px 0 #0f172a}
.sub{display:inline-block;background:#0f172a;color:#FACC15;border-radius:12px;padding:3px 24px;font-size:28px;font-weight:900;margin-top:4px}
.rules{margin:16px 0 6px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.rules div{background:#fff;border:3px solid #0f172a;border-radius:12px;padding:6px 10px;font-size:21px;font-weight:800;line-height:1.5;text-align:center}
.rules b{display:block;font-size:30px}
.lv{margin-top:16px;border:4px solid #0f172a;border-radius:16px;background:#fff;box-shadow:5px 5px 0 #0f172a;overflow:hidden}
.lh{display:flex;align-items:center;gap:14px;background:var(--c);color:#fff;padding:5px 16px;border-bottom:4px solid #0f172a}
.lh b{font-size:30px;font-weight:900}
.lh i{font-style:normal;font-size:22px;letter-spacing:-2px}
.lh span{margin-right:auto;font-size:20px;font-weight:800;background:#0f172a55;border-radius:8px;padding:0 10px}
.gr{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px}
.it{border:3px dashed #CBD5E1;border-radius:10px;padding:6px 12px 8px;display:flex;flex-direction:column;gap:5px}
.it.a{background:#F0FDF4}.it.m{background:#FFF7ED}
.qh{display:flex;gap:8px;align-items:center}
.no{background:#0f172a;color:#FACC15;border-radius:7px;padding:0 9px;font-size:20px;font-weight:900}
.sj{font-size:17px;font-weight:800;color:#475569}
.it p{margin:0;font-size:23px;font-weight:800;line-height:1.55}
.it p em{font-style:normal;font-size:25px;margin-left:6px}
.bad{display:inline-block;margin-top:3px;background:#FEE2E2;border-radius:6px;padding:0 8px}
.row{display:flex;gap:7px;flex-wrap:wrap}
.tl{min-width:46px;height:44px;padding:0 9px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;background:#FEF3C7;border:3px solid #0f172a;border-radius:8px}
.an{background:#DCFCE7;border-radius:8px;padding:3px 10px;font-size:22px;font-weight:900;color:#166534;line-height:1.5}
.vc{margin-top:18px;background:#0f172a;color:#fff;border-radius:16px;padding:14px 20px 16px;box-shadow:5px 5px 0 #2563EB}
.vc h3{margin:0;font-size:30px;font-weight:900;color:#FACC15}
.vc h3 span{font-size:21px;color:#fff;font-weight:700;margin-right:8px}
.sn{display:flex;gap:12px;align-items:center;margin-top:8px;background:#fff;color:#0f172a;border-radius:12px;padding:6px 14px}
.sn b{flex:none;width:40px;height:40px;border-radius:50%;background:#FACC15;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900}
.sn span{font-family:Amiri;font-weight:700;font-size:30px;line-height:1.8}
.vc .st{margin-top:8px;font-size:21px;font-weight:700;line-height:1.65}
.vc .st b{color:#FACC15}
.ft{margin-top:14px;text-align:center;font-size:23px;font-weight:800;line-height:1.7}
.ft b{color:#DC2626}
</style></head><body><div class="p">
<div class="top"><div class="sch">نجومُ براعم كربلاء ⭐</div><div class="t1">كاشفُ المستوى 🔍</div><div class="sub">${ans ? 'الحلول ✅' : 'واجبُ الاثنين · من الصفّ الثاني إلى السادس'}</div></div>
${ans ? '' : `<div class="rules"><div><b>🪜</b>أبدأُ من المستوى ١ وأصعدُ مستوىً بعدَ مستوى</div><div><b>🙋</b>أحلُّ <u>وحدي</u> في دفتري: رقمُ السؤالِ والجواب</div><div><b>✋</b>إذا صعُبَ عليَّ مستوىً أتوقّفُ… ولا بأس!</div></div>`}
${LV.map(L => `<div class="lv" style="--c:${L.c}"><div class="lh"><b>المستوى ${ar(L.n)}</b><i>${'⭐'.repeat(L.n)}</i><span>مهاراتُ نهايةِ الصفّ ${L.g}</span></div><div class="gr">${L.ar.map(item(ans, 'a')).join('')}${L.ma.map(item(ans, 'm')).join('')}</div></div>`).join('')}
${ans ? '' : `<div class="vc"><h3>🎙️ بصمةُ القراءة <span>(لكلّ تلميذ)</span></h3>
${VOICE.map(([n, t]) => `<div class="sn"><b>${n}</b><span>${t}</span></div>`).join('')}
<div class="st">أقولُ اسمي وصفّي، ثمّ أقرأُ الجملَ <b>مرّةً واحدةً بلا تدريبٍ مسبق</b> وأتوقّفُ حيثُ يصعبُ عليّ، ثمّ أجيبُ بصوتي: <b>لماذا شكرَ الرجلُ سليماً؟</b></div></div>`}
<div class="ft">${ans ? 'أحسنتم يا أبطال! 🌟 أخبرونا: إلى أيّ مستوىً وصلتم؟' : '📸 صورةُ الدفتر + 🎙️ البصمة · <b>الحلولُ تُنشرُ مساءً</b>'}</div>
</div></body></html>`; };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1400 } });
  for (const [ans, f] of [[false, 'level-check2.png'], [true, 'level-check2-ans.png']]) {
    await p.setContent(page(ans), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => [...document.querySelectorAll('.it,.sn,.rules div')].filter(e => e.scrollWidth > e.clientWidth + 1).length);
    if (over) throw new Error('OVERFLOW ' + f + ' ' + over);
    const el = await p.$('.p'); const bb = await el.boundingBox();
    await el.screenshot({ path: path.join(__dirname, 'out', f) });
    console.log(f, Math.round(bb.height));
  }
  await b.close();
})();
module.exports = { LV, VOICE };
