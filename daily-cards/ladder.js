// ورقةُ «سلّم التحدّي» للمتعة: خمسُ درجاتٍ من السهلِ إلى الصعب، لكلِّ الصفوف في ورقةٍ واحدة
// التشغيل: node daily-cards/ladder.js → out/ladder.png و out/ladder-ans.png
const path = require('path');
const { chromium } = require('playwright');

// الحساباتُ تُتحقَّقُ هنا
const legs = 3 * 2, change = 10000 - 3 * 1250, me = 24 / 3, end = 8 * 60 + 40 * 3 + 20;
if (legs !== 6 || change !== 6250 || me !== 8 || end !== 10 * 60 + 20) throw new Error('check');

const L = [
  { st: 'الدرجةُ ١', lv: 'سهلة', c: '#22C55E', items: [
    ['🔤', 'أُرتّبُ الحروفَ لأكوّنَ كلمة:', '<span class="tl">ب</span><span class="tl">ا</span><span class="tl">ت</span><span class="tl">ك</span>', 'كتاب'],
    ['🐔', 'في القنّ ٣ دجاجات، ولكلِّ دجاجةٍ رِجلان. كم رِجلاً في القنّ؟', '', '٣ × ٢ = ٦ أرجل']] },
  { st: 'الدرجةُ ٢', lv: 'متوسّطة', c: '#06B6D4', items: [
    ['🔍', 'كلمةٌ مختبئة: أجدُ في كلمةِ «مدرسة» كلمةً تعني ما نفعلُه فيها.', '', 'درس'],
    ['🔢', 'أُكملُ النمط:', '<span class="tl">٥</span><span class="tl">١٠</span><span class="tl">١٥</span><span class="tl e">؟</span><span class="tl e">؟</span>', '٢٠، ٢٥']] },
  { st: 'الدرجةُ ٣', lv: 'ذكيّة', c: '#3B82F6', items: [
    ['🔁', 'أُبدلُ الحرفَ الأوّلَ من «قمر» فتصيرُ فاكهةً نأكلُها.', '', 'تمر'],
    ['🛒', 'معي ١٠٬٠٠٠ دينار، اشتريتُ ٣ أقلامٍ سعرُ الواحدِ ١٢٥٠ ديناراً. كم بقيَ معي؟', '', 'بقيَ معي ٦٢٥٠ ديناراً<br>(الأقلامُ ٣ × ١٢٥٠ = ٣٧٥٠)']] },
  { st: 'الدرجةُ ٤', lv: 'صعبة', c: '#A855F7', items: [
    ['💬', 'أُكملُ المثلين: «مَن جدَّ …» و«في التأنّي السلامة، وفي العجلةِ …»', '', 'وجد · الندامة'],
    ['👦', 'عمرُ أخي ضعفُ عمري، ومجموعُ عمرَينا ٢٤ سنة. كم عمري؟', '', 'عمري ٨ سنوات، وعمرُ أخي ١٦']] },
  { st: 'الدرجةُ ٥', lv: 'للأبطال', c: '#EF4444', items: [
    ['🪞', 'أكتبُ ثلاثَ كلماتٍ تُقرأُ من اليمينِ واليسارِ بالشكلِ نفسِه، مثل: «باب».', '', 'أمثلة: توت، كعك، سلس'],
    ['⏰', 'يبدأُ الدوامُ الساعةَ ٨:٠٠، والدرسُ ٤٠ دقيقة، وبعدَ الدرسِ الثاني استراحةُ ٢٠ دقيقة. متى ينتهي الدرسُ الثالث؟', '', 'ينتهي الساعةَ ١٠:٢٠<br>(٨:٤٠ ← ٩:٢٠ ← ٩:٤٠ ← ١٠:٢٠)']] },
];

const page = ans => `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
body{margin:0}
.p{width:1080px;box-sizing:border-box;font-family:Cairo;color:#0f172a;background:#FFF7E0;padding:40px 44px 34px;position:relative}
.top{text-align:center}
.sch{font-size:28px;font-weight:800;color:#1e3a8a}
.t1{font-size:96px;font-weight:900;line-height:1.15;color:#F97316;text-shadow:5px 5px 0 #0f172a}
.sub{display:inline-block;background:#0f172a;color:#FACC15;border-radius:12px;padding:4px 26px;font-size:30px;font-weight:900;margin-top:4px}
.rule{margin:18px auto 22px;font-size:27px;font-weight:800;text-align:center;line-height:1.6}
.st{display:flex;gap:16px;margin-bottom:18px;align-items:stretch}
.tag{flex:none;width:150px;background:var(--c);border:5px solid #0f172a;border-radius:14px;box-shadow:6px 6px 0 #0f172a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.tag b{font-size:30px;font-weight:900;line-height:1.3}
.tag i{font-style:normal;font-size:24px;font-weight:800;background:rgba(0,0,0,.25);border-radius:8px;padding:0 10px;margin-top:4px}
.tag s{text-decoration:none;font-size:21px;letter-spacing:-2px;margin-top:4px}
.bx{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:12px;background:#fff;border:5px solid #0f172a;border-radius:14px;box-shadow:6px 6px 0 #0f172a;padding:12px}
.it{border:3px dashed #CBD5E1;border-radius:10px;padding:8px 12px;display:flex;flex-direction:column;gap:6px}
.it p{margin:0;font-size:25px;font-weight:800;line-height:1.55}
.it p em{font-style:normal;font-size:30px;margin-left:6px}
.row{display:flex;gap:8px;flex-wrap:wrap}
.tl{min-width:52px;height:52px;padding:0 6px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;background:#FEF3C7;border:3px solid #0f172a;border-radius:8px}
.tl.e{background:#fff;border-style:dashed}
.ln{margin-top:auto;height:44px;border-bottom:3px dotted #94A3B8}
.an{margin-top:auto;background:#DCFCE7;border-radius:8px;padding:4px 10px;font-size:25px;font-weight:900;color:#166534;line-height:1.5}
.ft{margin-top:8px;text-align:center;font-size:27px;font-weight:800;line-height:1.7}
.ft b{color:#DC2626}
</style></head><body><div class="p">
<div class="top"><div class="sch">نجومُ براعم كربلاء ⭐</div><div class="t1">سلّمُ التحدّي 🪜</div><div class="sub">${ans ? 'الحلول ✅' : 'لكلِّ الصفوف · للمتعة'}</div></div>
${ans ? '<div class="rule">كم درجةً صعدتَ يا بطل؟ 🏆</div>' : '<div class="rule">أبدأُ من الدرجةِ الأولى، وأصعدُ قدرَ ما أستطيع!<br>كلُّ درجةٍ أصعدُها = نجمة ⭐ · مَن يصلُ إلى الخامسةِ بطلُ السبت 🏆</div>'}
${L.slice().reverse().map(s => `<div class="st" style="--c:${s.c}"><div class="tag"><b>${s.st}</b><i>${s.lv}</i><s>${'⭐'.repeat(+s.st.match(/[١-٥]/)[0].charCodeAt(0) - 1632)}</s></div><div class="bx">${s.items.map(([ic, q, extra, a]) => `<div class="it"><p><em>${ic}</em>${q}</p>${extra ? `<div class="row">${extra}</div>` : ''}${ans ? `<div class="an">${a}</div>` : '<div class="ln"></div>'}</div>`).join('')}</div></div>`).join('')}
<div class="ft">${ans ? 'أحسنتم يا أبطال! 🌟' : '📸 أرسلُ صورةَ حلّي للمشرف، وأكتبُ: وصلتُ إلى الدرجة … · <b>الحلولُ تُنشرُ مساءً</b>'}</div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1400 } });
  for (const [ans, f] of [[false, 'ladder.png'], [true, 'ladder-ans.png']]) {
    await p.setContent(page(ans), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => [...document.querySelectorAll('.it,.tag')].filter(e => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1).length);
    if (over) console.log('OVERFLOW', f, over);
    await (await p.$('.p')).screenshot({ path: path.join(__dirname, 'out', f) });
  }
  await b.close();
  console.log('ok');
})();
