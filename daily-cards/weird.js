// «تمارينُ غريبةٌ جدّاً!» — بطاقة عطلة لكلّ الصفوف بمشاركة العائلة
// التشغيل: node daily-cards/weird.js → daily-cards/out/weird-1.png
const path = require('path');
const { chromium } = require('playwright');

const AB = 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ');
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const val = w => [...w.replace(/[أإآء]/g, 'ا')].reduce((s, ch) => s + (ch === 'ة' ? 3 : AB.indexOf(ch) + 1), 0);
const PAIRS = [['🐘 فيل', '🐜 نملة'], ['🦁 أسد', '🐱 قطة'], ['🌊 بحر', '🏞️ نهر'], ['🐋 حوت', '🐟 سمكة']];
if (val('قلم') !== 68 || val('نملة') !== 75 || val('فيل') !== 71) throw new Error('weight check');

const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
body{margin:0;font-family:Cairo}
.card{width:1080px;box-sizing:border-box;padding:30px 36px;display:flex;flex-direction:column;gap:18px;color:#0f172a;
  background:#FEF9C3;background-image:radial-gradient(#FDE047 2.5px,transparent 3px);background-size:34px 34px}
.top{position:relative;text-align:center;background:#0f172a;color:#fff;border-radius:26px;padding:18px 20px 22px;box-shadow:8px 8px 0 #F43F5E}
.sch{font-size:26px;font-weight:800;color:#FDE68A}
.t{font-size:92px;font-weight:900;line-height:1.15;transform:rotate(-1.5deg)}
.t span{display:inline-block;color:#F43F5E;transform:rotate(4deg)}
.mir{display:inline-block;transform:scaleX(-1);color:#22D3EE}
.sub{font-size:28px;font-weight:700;color:#E2E8F0}
.q{background:#fff;border:5px solid #0f172a;border-radius:22px;box-shadow:7px 7px 0 var(--c);overflow:hidden}
.qh{display:flex;align-items:center;gap:14px;background:var(--c);padding:6px 22px;border-bottom:5px solid #0f172a}
.qh b{font-size:40px}.qh h2{margin:0;flex:1;font-size:36px;font-weight:900;color:#fff;text-shadow:2px 2px 0 rgba(0,0,0,.35)}
.qh i{font-style:normal;background:#fff;border:3px solid #0f172a;border-radius:20px;padding:0 14px;font-size:22px;font-weight:900}
.qb{padding:14px 24px 18px;display:flex;flex-direction:column;gap:10px}
.p{font-size:28px;font-weight:700;line-height:1.75}
.p em{font-style:normal;background:#FEF08A;padding:0 6px;border-radius:6px;font-weight:900}
.ex{display:flex;align-items:center;justify-content:center;gap:18px;font-size:46px;font-weight:900}
.ex .l{display:flex;gap:6px}.ex .l span{width:66px;height:66px;border:4px solid #0f172a;border-radius:10px;display:flex;align-items:center;justify-content:center;background:#ECFEFF}
.ex .ar{font-size:40px;color:#0891B2}
.bx{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.bx div{height:78px;border:4px dashed var(--c);border-radius:12px;background:#F8FAFC}
.bonus{background:#0f172a;color:#fff;border-radius:14px;padding:8px 18px;font-size:25px;font-weight:700;line-height:1.7}
.bonus b{color:#FDE68A}
.abc{display:grid;grid-template-columns:repeat(14,1fr);gap:5px;direction:rtl}
.abc div{border:3px solid #0f172a;border-radius:8px;text-align:center;line-height:1.15;padding:3px 0;background:#F0FDF4}
.abc div b{display:block;font-size:30px;font-weight:900}.abc div span{font-size:21px;font-weight:800;color:#16A34A}
.nt{font-size:22px;font-weight:700;color:#64748B}
.wex{font-size:28px;font-weight:800;text-align:center;background:#F0FDF4;border-radius:12px;padding:6px}
.wex b{color:#16A34A}
.rows{display:flex;flex-direction:column;gap:10px}
.prs{display:grid;grid-template-columns:1fr;gap:10px;padding:0 60px}
.pr{display:flex;align-items:center;gap:8px;background:#F0FDF4;border:3px solid #16A34A;border-radius:14px;padding:8px 10px}
.pr .w{flex:1;font-size:28px;font-weight:900;text-align:center;white-space:nowrap}
.pr .sum{width:120px;height:58px;border:4px dashed #16A34A;border-radius:10px;background:#fff;flex:none}
.pr .vs{font-size:30px}
.r{display:flex;align-items:center;gap:12px;font-size:27px;font-weight:800}
.r .lb{width:200px;flex:none;white-space:nowrap}.r .nm{flex:1.2;height:62px;border-bottom:4px dashed #94A3B8}.r .eq{font-size:30px}.r .sum{width:150px;height:62px;border:4px dashed #16A34A;border-radius:12px}
.hand{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.hand>div{border:4px solid #0f172a;border-radius:16px;overflow:hidden}
.hand h3{margin:0;background:#EDE9FE;font-size:28px;font-weight:900;text-align:center;padding:4px;border-bottom:4px solid #0f172a}
.hand .ln{height:170px;background:repeating-linear-gradient(#fff 0 54px,#CBD5E1 54px 57px)}
.sen{text-align:center;font-size:34px;font-weight:900;background:#F5F3FF;border:3px dashed #8B5CF6;border-radius:14px;padding:4px}
.ft{background:#F43F5E;color:#fff;border:5px solid #0f172a;border-radius:20px;text-align:center;font-size:29px;font-weight:800;padding:12px;line-height:1.6;box-shadow:7px 7px 0 #0f172a}
.ft b{color:#FEF08A}
</style></head><body><div class="card">
<div class="top"><div class="sch">نجومُ براعم كربلاء ⭐ واجبُ العطلة</div>
<div class="t">تمارينُ <span>غريبةٌ</span> <span class="mir">جدّاً</span>!</div>
<div class="sub">ثلاثةُ تحدّياتٍ لم ترَها من قبل… ومعكَ أهلُك 👨‍👩‍👧</div></div>

<div class="q" style="--c:#06B6D4"><div class="qh"><b>🪞</b><h2>التحدّي ١: الكلمةُ المرآة</h2><i>+٣٠ XP</i></div><div class="qb">
<div class="p">بعضُ الكلماتِ عجيبة: <em>تُقرأُ من اليمينِ ومن اليسارِ بالحروفِ نفسِها!</em></div>
<div class="ex"><div class="l"><span>ب</span><span>ا</span><span>ب</span></div><span class="ar">⇄</span><div class="l"><span>ب</span><span>ا</span><span>ب</span></div></div>
<div class="p">أبحثُ عن كلماتٍ مِرآةٍ أخرى وأكتبُها هنا (أبحثُ في الفواكهِ والحشراتِ والأوقات 😉):</div>
<div class="bx"><div></div><div></div><div></div><div></div></div>
<div class="bonus">🏆 <b>للأبطالِ الكبار (٥ و٦):</b> هل تُصدّقُ أنّ هناك <b>جملةً</b> كاملةً تُقرأُ من الجهتين؟ «ساكب كاس» 🥤 جرّبْ قراءتَها حرفاً حرفاً من اليسار!</div>
</div></div>

<div class="q" style="--c:#16A34A"><div class="qh"><b>⚖️</b><h2>التحدّي ٢: ميزانُ الكلمات</h2><i>+٣٠ XP</i></div><div class="qb">
<div class="p">لكلِّ حرفٍ رقمُه في الترتيبِ الهجائيّ. أجمعُ أرقامَ حروفِ الكلمةِ فأعرفُ <em>وزنَها</em>!</div>
<div class="abc">${AB.map((c, i) => `<div><b>${c}</b><span>${ar(i + 1)}</span></div>`).join('')}</div>
<div class="nt">💡 الهمزةُ بكلِّ أشكالِها (أ إ آ ء) = ١ · التاءُ المربوطةُ (ة) = ٣ · الألفُ المقصورةُ (ى) = ٢٨</div>
<div class="wex">مثال: قلم = ق (${ar(21)}) + ل (${ar(23)}) + م (${ar(24)}) = <b>${ar(val('قلم'))}</b></div>
<div class="p">🤔 أُخمّنُ أوّلاً: أيُّهما <em>أثقلُ بالحروف</em>؟ ثمّ أحسبُ وأتأكّد!</div>
<div class="prs">${PAIRS.map(([a, b]) => `<div class="pr"><span class="w">${a}</span><span class="sum"></span><span class="vs">⚖️</span><span class="sum"></span><span class="w">${b}</span></div>`).join('')}</div>
<div class="p">😲 ماذا اكتشفت؟ هل الأكبرُ حجماً أثقلُ دائماً؟ ……………………………………</div>
<div class="bonus">🏆 <b>تحدٍّ إضافيّ:</b> أبحثُ عن أثقلِ كلمةٍ من ثلاثةِ حروف… مَن يجدُ الأثقلَ في الصفّ؟</div>
</div></div>

<div class="q" style="--c:#8B5CF6"><div class="qh"><b>✋</b><h2>التحدّي ٣: اليدُ الأخرى</h2><i>+٣٠ XP</i></div><div class="qb">
<div class="p">أكتبُ هذه الجملةَ مرّتين: مرّةً بيدي التي أكتبُ بها، ومرّةً <em>باليدِ الأخرى</em> 😂</div>
<div class="sen">أنا بطلٌ من براعمِ كربلاء، وأحبُّ التحدّي.</div>
<div class="hand"><div><h3>✍️ يدي المعتادة</h3><div class="ln"></div></div><div><h3>🤪 اليدُ الأخرى</h3><div class="ln"></div></div></div>
<div class="p">⏱️ تحدٍّ للعائلة: يكتبُ أبي أو أمّي الجملةَ باليدِ الأخرى أيضاً… <em>مَن خطُّه أجمل؟</em></div>
</div></div>

<div class="ft">📸 أصوّرُ ورقتي (وورقةَ أهلي إن شاركوا) وأرسلُها للمشرف<br><b>أطرفُ صورةٍ عائليّةٍ تُنشرُ في الكروب يومَ الأحد 🏆</b></div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 2000 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.q,.top,.ft')].filter(e => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const q = x.getBoundingClientRect(); return q.height && (q.right > r.right + 1 || q.left < r.left - 1 || q.bottom > r.bottom + 1); }); }).map(e => e.className));
  if (over.length) console.log('OVERFLOW', over);
  await (await p.$('.card')).screenshot({ path: path.join(__dirname, 'out', 'weird-1.png') });
  await b.close();
  console.log('ok');
})();
