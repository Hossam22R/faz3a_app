// بطاقات مراجعة القراءة العربيّة قبل امتحان الشهر الثاني للثاني والثالث (كروب نجوم البراعم) · 1080×1350
// المحتوى من ملخّصات exams/baraem-arabic23-month2، وأسئلة «اختبر نفسك» مختلفة عن أسئلة الامتحان.
// التشغيل: node daily-cards/arabic23-review.js → daily-cards/out/arabic23-review/g2-1.png …
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out', 'arabic23-review'); fs.mkdirSync(OUT, { recursive: true });

const G = {
  2: { name: 'الثاني', c: '#9A3412', cards: [
    ['دروس القراءة', 'أفكارها المهمّة', [
      ['h', 'الذهاب إلى المدرسة'],
      ['p', ['نستيقظ باكراً، ونلبس ملابسنا النظيفة.', 'نذهب إلى المدرسة بنشاط، ونحترم المعلّم ونحبّ أصدقاءنا.']],
      ['h', 'الغراب العطشان'],
      ['p', ['غراب عطشان وجد ماءً قليلاً في جرّة، فلم يصل إليه.', 'وضع الحصى في الجرّة حتّى ارتفع الماء فشرب.', '<b>نتعلّم:</b> التفكير والصبر يحلّان المشكلات.']],
      ['h', 'حكايات جدّتي'],
      ['p', ['نستمع إلى الكبار باحترام، ونتعلّم من حكاياتهم الأخلاق الحسنة.']]]],
    ['المحفوظات', 'احفظها من كتاب القراءة', [
      ['t', [['باسم الله', 'ص١٧'], ['مدرستي', 'ص٢٤']]],
      ['p', ['أحفظ المحفوظة كاملة من كتابي.', 'أكتب أربعة أسطر منها بخطّ واضح، وأنتبه للنقاط والحركات.', 'أقرؤها بصوت مسموع أمام أهلي.']],
      ['h', 'أحزر'],
      ['p', ['أقرأ اللغز بتمهّل، وأبحث عن الصفات المذكورة فيه، ثمّ أختار الجواب.']]]],
    ['هذا وهذه', 'والتاء المربوطة والمفتوحة', [
      ['t', [['هذا', 'للمذكّر: هذا قلمٌ · هذا غرابٌ'], ['هذه', 'للمؤنّث: هذه مدرسةٌ · هذه جرّةٌ']]],
      ['h', 'التاء'],
      ['t', [['ة مربوطة', 'تُلفظ هاءً عند الوقوف: مدرسة، شجرة، سمكة'], ['ت مفتوحة', 'تُلفظ تاءً دائماً: بيت، بنت، صوت']]],
      ['h', 'ترتيب الجملة'],
      ['p', ['أرتّب الكلمات حتّى يكتمل المعنى: ذهبَ عليٌّ إلى المدرسةِ.']]]],
    ['التعبير', 'مدرستي · أفكار مساعدة', [
      ['p', ['أُحِبُّ مدرستي.', 'مدرستي نظيفةٌ وجميلةٌ.', 'فيها صفوفٌ وساحةٌ واسعةٌ.', 'أحترمُ معلّمي وأسمعُ كلامَه.', 'ألعبُ مع أصدقائي في الساحة.', 'أحافظُ على نظافةِ صفّي.']]]],
    ['اختبر نفسك ✍️', 'أجب في دفترك ثمّ قارن بالحلول', [
      ['q', ['ضع (هذا) أو (هذه): ____ بابٌ.', 'ضع (هذا) أو (هذه): ____ وردةٌ.', 'أكمل بـ (ة) أو (ت): زيـ__ · حقيبـ__', 'رتّب: (الحصى – الغرابُ – جمعَ)', 'ماذا فعل الغراب ليشرب الماء؟', 'اكتب جملة عن معلّمك.']]]],
  ], ans: [['هذا بابٌ', 'لأنّ الباب مذكّر'], ['هذه وردةٌ', 'لأنّ الوردة مؤنّثة'], ['التاء', 'زيت · حقيبة'], ['الترتيب', 'جمعَ الغرابُ الحصى'], ['الغراب', 'وضع الحصى في الجرّة فارتفع الماء'], ['جملة', 'مثل: أحترمُ معلّمي']]},
  3: { name: 'الثالث', c: '#155E75', cards: [
    ['دروس القراءة', 'أفكارها المهمّة', [
      ['h', 'عامل النظافة'],
      ['p', ['يستيقظ باكراً وينظّف الشوارع لنعيش في مدينة نظيفة.', 'نحترمه ونساعده فلا نرمي النفايات في الشارع.']],
      ['h', 'الرفق بالحيوان'],
      ['p', ['نُطعم الحيوان ونسقيه، ولا نضربه ولا نؤذيه.']],
      ['h', 'كن مثل الساعة والقلب'],
      ['p', ['<b>الساعة</b> تعلّمنا النظام والدقّة في المواعيد.', '<b>القلب</b> يعلّمنا العمل الدائم بلا كسل.']]]],
    ['المحفوظات', 'احفظها من كتاب القراءة', [
      ['t', [['أبي وأمّي', 'ص٢٢'], ['مَن أنا', 'من كتاب القراءة']]],
      ['p', ['أحفظ المحفوظتين كاملتين من كتابي.', 'في الامتحان أكتب أربعة أسطر من إحداهما.', 'أكتب بخطّ واضح، وأنتبه للهمزات والنقاط.']]]],
    ['المفرد والمثنّى والجمع', 'والضمائر', [
      ['t', [['عاملٌ', 'عاملانِ · عمّالٌ'], ['حيوانٌ', 'حيوانانِ · حيواناتٌ'], ['ساعةٌ', 'ساعتانِ · ساعاتٌ'], ['قلبٌ', 'قلبانِ · قلوبٌ']]],
      ['p', ['المثنّى: نزيد على المفرد (انِ) أو (ينِ).']],
      ['h', 'الضمائر'],
      ['t', [['هو', 'للمذكّر الغائب: هو يكنسُ'], ['هي', 'للمؤنّثة الغائبة: هي ترسمُ'], ['هم', 'لجماعة الغائبين: هم يلعبونَ'], ['نحن', 'للمتكلّمين: نحن نقرأُ'], ['أنتَ / أنتِ', 'للمخاطَب والمخاطَبة']]]]],
    ['(ال) الشمسيّة والقمريّة', 'والتعبير', [
      ['t', [['الشمسيّة', 'لا تُلفظ اللام ويُشدَّد ما بعدها: الشّمس، النّظافة، الرّبيع'], ['القمريّة', 'تُلفظ اللام: القمر، القلب، الحيوان']]],
      ['h', 'أفكار للتعبير'],
      ['p', ['<b>النظافة:</b> أرتّب غرفتي، وأغسل يديّ، وأرمي النفايات في السلّة.', '<b>الشتاء:</b> يشتدّ البرد وينزل المطر، ونلبس الملابس الصوفيّة.', '<b>الربيع:</b> تتفتّح الأزهار وتخضرّ الأشجار ويعتدل الجوّ.', '<b>العُطَل والأعياد:</b> نزور الأقارب ونلبس الجديد ونفرح.']]]],
    ['اختبر نفسك ✍️', 'أجب في دفترك ثمّ قارن بالحلول', [
      ['q', ['هات المثنّى والجمع: كتابٌ.', 'هات المفرد: أزهارٌ.', 'ضع الضمير المناسب: ____ تطبخُ الطعامَ.', 'ضع الضمير المناسب: ____ يكتبونَ الدرسَ.', 'صنّف (ال): الشّتاء، الكتاب.', 'كيف نرفق بالحيوان؟']]]],
  ], ans: [['كتابٌ', 'كتابانِ · كتبٌ'], ['أزهارٌ', 'زهرةٌ'], ['تطبخُ', 'هي'], ['يكتبونَ', 'هم'], ['(ال)', 'الشّتاء: شمسيّة · الكتاب: قمريّة'], ['الرفق', 'نُطعمه ونسقيه ولا نؤذيه']]},
};

const blk = ([k, v]) => k === 'h' ? `<h3>${v}</h3>`
  : k === 'm' ? `<div class="mt">${v.map(([w, m]) => `<div class="mr"><b>${w}</b><span>${m}</span></div>`).join('')}</div>`
  : k === 't' ? `<div class="tt">${v.map(([w, m]) => `<div class="tr"><b>${w}</b><span>${m}</span></div>`).join('')}</div>`
  : k === 'p' ? `<ul>${v.map(x => `<li>${x}</li>`).join('')}</ul>`
  : k === 'v' ? `<div class="vs">${v}</div>`
  : k === 'q' ? `<ol class="qs">${v.map(x => `<li><span>${x}</span><i></i></li>`).join('')}</ol>`
  : `<div class="as">${v.map(([q, a], i) => `<div class="ar"><em>${String(i + 1).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])}</em><b>${q}</b><span>${a}</span></div>`).join('')}</div>`;
const page = (g, i, n, [title, sub, body]) => `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Amiri:wght@700&display=swap');
body{margin:0}
.c{width:1080px;height:1350px;box-sizing:border-box;padding:44px 48px 40px;background:${g.c};font-family:Cairo;position:relative;display:flex;flex-direction:column;overflow:hidden}
.c::before{content:"";position:absolute;inset:16px;border:3px solid #C9A45C;border-radius:30px;pointer-events:none}
.hd{display:flex;justify-content:space-between;align-items:center;color:#F6E3A1;font-weight:800;font-size:24px;padding:0 12px}
.hd .n{background:#C9A45C;color:${g.c};border-radius:30px;padding:2px 22px;font-weight:900}
.tl{text-align:center;color:#fff;margin:6px 0 18px}
.tl h1{margin:0;font-size:58px;font-weight:900;line-height:1.3}
.tl p{margin:0;font-size:27px;font-weight:700;color:#F6E3A1}
.bd{flex:1;background:#FBF5E6;border-radius:28px;padding:22px 34px;box-shadow:0 8px 0 #C9A45C;overflow:hidden;color:#1A1511;font-size:calc(27px * var(--s));line-height:1.6}
h3{margin:12px 0 6px;font-size:calc(30px * var(--s));font-weight:900;color:${g.c};display:flex;align-items:center;gap:10px}
h3::before{content:"";width:14px;height:14px;background:#C9A45C;transform:rotate(45deg)}
h3:first-child{margin-top:0}
ul{margin:0;padding-right:28px}li{font-weight:700;margin:2px 0}li::marker{color:#C9A45C}
.mt,.tt{display:grid;gap:6px}.mt{grid-template-columns:1fr}
.mr,.tr{display:flex;gap:12px;align-items:baseline;background:#fff;border:2px solid #E8D5AE;border-radius:14px;padding:4px 14px}
.mr b,.tr b{flex:none;color:${g.c};font-weight:900}.tr b,.mr b{width:calc(210px * var(--s))}
.mr span,.tr span{font-weight:700;font-size:.92em}
.vs{font-family:Amiri;font-weight:700;font-size:1.22em;line-height:1.75;text-align:center;background:#fff;border:3px solid #C9A45C;border-radius:18px;padding:8px 18px;margin:6px 0;color:${g.c}}
.qs{margin:0;padding-right:34px}.qs li{display:flex;flex-direction:column;margin:4px 0}.qs li::marker{font-weight:900;color:${g.c}}
.qs i{border-bottom:2px dotted #B9A57E;height:calc(30px * var(--s))}
.as{display:grid;gap:8px}.ar{display:flex;gap:12px;align-items:baseline;background:#fff;border:2px solid #E8D5AE;border-radius:14px;padding:5px 14px}
.ar em{font-style:normal;background:${g.c};color:#fff;border-radius:50%;width:38px;height:38px;flex:none;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.85em}
.ar b{flex:none;width:calc(200px * var(--s));color:${g.c};font-weight:900}.ar span{font-weight:800}
.ft{text-align:center;color:#F6E3A1;font-weight:800;font-size:23px;margin-top:22px}
</style></head><body><div class="c" style="--s:1">
<div class="hd"><span>مراجعة القراءة العربيّة · امتحان الشهر الثاني</span><span class="n">الصف ${g.name} · بطاقة ${String(i + 1).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])} من ${String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])}</span></div>
<div class="tl"><h1>${title}</h1><p>${sub}</p></div>
<div class="bd">${body.map(blk).join('')}</div>
<div class="ft">ابتدائية براعم كربلاء الأهلية · بالتوفيق يا أبطال 🌟</div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const k of [2, 3]) {
    const g = G[k]; const all = [...g.cards, ['الحلول ✅', 'حلول «اختبر نفسك»', [['a', g.ans]]]];
    for (let i = 0; i < all.length; i++) {
      await p.setContent(page(g, i, all.length, all[i]), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
      // تصغير تلقائي حتّى يتّسع المحتوى
      const s = await p.evaluate(() => { const c = document.querySelector('.c'), bd = document.querySelector('.bd'); let s = 1; while (bd.scrollHeight <= bd.clientHeight + 1 && s < 2.0) { s += .02; c.style.setProperty('--s', s); } while (bd.scrollHeight > bd.clientHeight + 1 && s > .66) { s -= .02; c.style.setProperty('--s', s); } return bd.scrollHeight > bd.clientHeight + 1 ? -1 : s; });
      if (s < 0) throw new Error(`overflow g${k}-${i + 1}`);
      await p.screenshot({ path: path.join(OUT, `g${k}-${i + 1}.png`) });
      console.log(`g${k}-${i + 1}`, s.toFixed(2));
    }
  }
  await b.close();
})();
