// «كاشفُ المستوى» — واجب الاثنين لكلّ الصفوف: ممتعٌ ومتنوّع، يتدرّج من السهل إلى الصعب لإظهار المستوى الحقيقيّ + بصمة قراءة
// التشغيل: node daily-cards/level-check.js → out/level-check.png و out/level-check-ans.png
const path = require('path');
const { chromium } = require('playwright');

// تحقّق الحسابات
if (45 + 27 !== 72 || 30 / 2 + 20 / 4 !== 20 || 5000 - 3 * 750 !== 2750 || 7 * 6 + 8 !== 50 || 54 * 3 !== 162) throw new Error('check');

const LV = { 1: ['سهل', '#22C55E'], 2: ['متوسّط', '#06B6D4'], 3: ['صعب', '#A855F7'], 4: ['للأبطال', '#EF4444'] };
const Q = [
  [1, '🔤', 'أُرتّبُ الكلماتِ لأكوّنَ جملةً مفيدة:', '<span class="tl">المدرسةِ</span><span class="tl">إلى</span><span class="tl">ذهبَ</span><span class="tl">عليٌّ</span>', 'ذهبَ عليٌّ إلى المدرسةِ.'],
  [1, '➕', 'أجدُ الناتج:', '<span class="tl big">٤٥ + ٢٧ = ؟</span>', '٧٢'],
  [2, '✍️', 'أختارُ الكتابةَ الصحيحة:', '<span class="tl">هاذا</span><span class="tl">هذا</span><span class="tl">هأذا</span>', 'هذا'],
  [2, '🍰', 'نصفُ ٣٠ + ربعُ ٢٠ = ؟', '', '١٥ + ٥ = ٢٠'],
  [3, '🔁', 'ما ضدُّ «الشجاع»؟ وما جمعُ «كتاب»؟', '', 'الجبان · كُتُب'],
  [3, '🛒', 'معي ٥٠٠٠ دينار، اشتريتُ ٣ دفاتر، سعرُ الدفترِ ٧٥٠ ديناراً. كم بقيَ معي؟', '', 'الدفاتر: ٣ × ٧٥٠ = ٢٢٥٠<br>الباقي: ٢٧٥٠ ديناراً'],
  [4, '🔍', 'في الجملةِ خطآنِ إملائيّان، أكتبُها صحيحة:<br><span class="bad">ذهبَ الولدُ إلى الحديقه ولاكنّه نسيَ كرتَه.</span>', '', 'الحديقة · لكنّه'],
  [4, '🧠', 'عددٌ إذا ضربتُه في ٦ ثمّ أضفتُ ٨ صار ٥٠. ما العدد؟', '', 'العدد ٧<br>٧ × ٦ = ٤٢<br>٤٢ + ٨ = ٥٠'],
  [4, '🔢', 'أكملُ النمط:', '<span class="tl">٢</span><span class="tl">٦</span><span class="tl">١٨</span><span class="tl">٥٤</span><span class="tl e">؟</span>', '١٦٢ لأنّ كلَّ عددٍ يُضرَبُ في ٣'],
];
const VOICE = 'في صباحِ يومٍ مشمسٍ، خرجَ سليمٌ مع أبيه إلى السوقِ. اشترى الأبُ خبزاً وفاكهةً، وحملَ سليمٌ الكيسَ الصغيرَ فرِحاً. وفي الطريقِ رأى رجلاً كبيراً يحملُ أكياساً ثقيلةً، فأسرعَ إليه وساعدَه. ابتسمَ الرجلُ وقالَ: باركَ اللهُ فيكَ يا بُنيَّ.';
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

const page = ans => `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Amiri:wght@700&display=swap');
body{margin:0}
.p{width:1080px;box-sizing:border-box;font-family:Cairo;color:#0f172a;background:#EAF4FF;padding:38px 42px 32px}
.top{text-align:center}
.sch{font-size:27px;font-weight:800;color:#1e3a8a}
.t1{font-size:92px;font-weight:900;line-height:1.15;color:#2563EB;text-shadow:5px 5px 0 #0f172a}
.sub{display:inline-block;background:#0f172a;color:#FACC15;border-radius:12px;padding:4px 26px;font-size:29px;font-weight:900;margin-top:4px}
.rule{margin:16px auto 18px;font-size:25px;font-weight:800;text-align:center;line-height:1.6}
.rule b{color:#DC2626}
.g{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.it{position:relative;background:#fff;border:4px solid #0f172a;border-radius:14px;box-shadow:5px 5px 0 #0f172a;padding:12px 14px 12px;display:flex;flex-direction:column;gap:7px}
.it.wide{grid-column:1/-1}
.lv{align-self:flex-start;display:flex;align-items:center;gap:8px;font-size:19px;font-weight:900;color:#fff;background:var(--c);border:3px solid #0f172a;border-radius:9px;padding:0 10px}
.lv .n{background:#0f172a;color:#FACC15;border-radius:6px;padding:0 7px;margin-left:2px}
.it p{margin:0;font-size:24px;font-weight:800;line-height:1.55}
.it p em{font-style:normal;font-size:28px;margin-left:6px}
.bad{display:inline-block;margin-top:4px;background:#FEE2E2;border-radius:6px;padding:0 8px}
.row{display:flex;gap:8px;flex-wrap:wrap}
.tl{min-width:50px;height:48px;padding:0 10px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;background:#FEF3C7;border:3px solid #0f172a;border-radius:8px}
.tl.big{font-size:30px}.tl.e{background:#fff;border-style:dashed}
.ln{margin-top:auto;height:40px;border-bottom:3px dotted #94A3B8}
.an{margin-top:auto;background:#DCFCE7;border-radius:8px;padding:4px 10px;font-size:23px;font-weight:900;color:#166534;line-height:1.5}
.vc{margin-top:18px;background:#0f172a;color:#fff;border-radius:16px;padding:16px 22px;box-shadow:5px 5px 0 #2563EB}
.vc h3{margin:0;font-size:30px;font-weight:900;color:#FACC15}
.vc h3 span{font-size:22px;color:#fff;font-weight:700;margin-right:10px}
.vc .tx{margin-top:8px;background:#fff;color:#0f172a;border-radius:12px;padding:10px 18px;font-family:Amiri;font-size:31px;line-height:1.9}
.vc .st{margin-top:8px;font-size:22px;font-weight:700;line-height:1.6}
.sc{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px}
.sc div{border:3px solid #0f172a;border-radius:12px;background:#fff;text-align:center;padding:6px;font-size:22px;font-weight:800;line-height:1.45}
.sc b{display:block;font-size:24px;font-weight:900}
.ft{margin-top:14px;text-align:center;font-size:24px;font-weight:800;line-height:1.7}
.ft b{color:#DC2626}
</style></head><body><div class="p">
<div class="top"><div class="sch">نجومُ براعم كربلاء ⭐</div><div class="t1">كاشفُ المستوى 🔍</div><div class="sub">${ans ? 'الحلول ✅' : 'واجبُ الاثنين · لكلِّ الصفوف'}</div></div>
${ans ? '<div class="rule">كم سؤالاً أجبتَ صحيحاً؟ قارِن بالجدولِ في الأسفل 🏆</div>' : '<div class="rule">٩ أسئلةٍ تبدأُ سهلةً وتصعبُ شيئاً فشيئاً · أحلُّها <b>وحدي بلا مساعدة</b><br>حتى يظهرَ مستوايَ الحقيقيّ 💪</div>'}
<div class="g">${Q.map(([l, ic, q, extra, a], k) => `<div class="it${k === Q.length - 1 ? ' wide' : ''}" style="--c:${LV[l][1]}"><span class="lv"><span class="n">${ar(k + 1)}</span>${LV[l][0]} ${'⭐'.repeat(l)}</span><p><em>${ic}</em>${q}</p>${extra ? `<div class="row">${extra}</div>` : ''}${ans ? `<div class="an">${a}</div>` : '<div class="ln"></div>'}</div>`).join('')}</div>
${ans ? '' : `<div class="vc"><h3>🎙️ بصمةُ البطل <span>(إلزاميّة لكلّ تلميذ)</span></h3><div class="tx">${VOICE}</div><div class="st">أقولُ اسمي وصفّي، ثمّ أقرأُ الفقرةَ بصوتٍ واضحٍ من مكانٍ هادئ، وأرسلُها <b style="color:#FACC15">بصمةً صوتيّة</b> مع صورةِ الحلّ.</div></div>`}
<div class="sc"><div><b>٠ – ٣ ✅</b>أحتاجُ مراجعة 📚</div><div><b>٤ – ٦ ✅</b>مستوى جيّد 👍</div><div><b>٧ – ٩ ✅</b>بطلُ البراعم 🏆</div></div>
<div class="ft">${ans ? 'أحسنتم يا أبطال! 🌟' : '📸 أرسلُ صورةَ الحلّ + 🎙️ بصمةَ القراءة · <b>الحلولُ تُنشرُ مساءً</b>'}</div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1400 } });
  for (const [ans, f] of [[false, 'level-check.png'], [true, 'level-check-ans.png']]) {
    await p.setContent(page(ans), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => [...document.querySelectorAll('.it,.vc,.sc div')].filter(e => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1).length);
    if (over) throw new Error('OVERFLOW ' + f + ' ' + over);
    const el = await p.$('.p'); const bb = await el.boundingBox();
    await el.screenshot({ path: path.join(__dirname, 'out', f) });
    console.log(f, Math.round(bb.height));
  }
  await b.close();
})();
