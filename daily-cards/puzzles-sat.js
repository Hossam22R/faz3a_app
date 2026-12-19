// واجب السبت لكروب نجوم البراعم: «متاهة الكنز» للثاني والثالث (القراءة العربيّة) و«المحقّق» للإنكليزي (الرابع–السادس)
// كلّ بطاقة 1080×1350 ومعها بطاقة حلول تُنشر مساءً. المحتوى من مادّة امتحانات الشهر الثاني.
// التشغيل: node daily-cards/puzzles-sat.js → daily-cards/out/puzzles-sat/
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out', 'puzzles-sat'); fs.mkdirSync(OUT, { recursive: true });
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

// المتاهة: [سؤال، [الخيار الصحيح، حرفه]، [الخيار الخطأ، حرفه]، الصحيح على اليمين؟]
const MAZE = {
  2: { name: 'الثاني', c: '#C2410C', l: '#FFEDD5', word: 'مدرستي', steps: [
    ['أيُّهما يناسبُ: (... مدرسةٌ)؟', ['هذه', 'م'], ['هذا', 'ك'], 1],
    ['ماذا وضعَ الغرابُ في الجرّة؟', ['الحصى', 'د'], ['الحليب', 'ل'], 0],
    ['أكمِلْ الكلمة: شجر...', ['ة', 'ر'], ['ت', 'ب'], 1],
    ['أكمِلْ الكلمة: بيـ...', ['ت', 'س'], ['ة', 'ع'], 0],
    ['أيُّهما يناسبُ: (... قلمٌ)؟', ['هذا', 'ت'], ['هذه', 'ن'], 0],
    ['كيفَ نستمعُ إلى حكاياتِ جدّتي؟', ['باحترام', 'ي'], ['بصراخ', 'ق'], 1]] },
  3: { name: 'الثالث', c: '#0E7490', l: '#CFFAFE', word: 'الربيع', steps: [
    ['ما مثنّى (عامل)؟', ['عاملان', 'ا'], ['عمّال', 'ه'], 0],
    ['ما جمع (ساعة)؟', ['ساعات', 'ل'], ['ساعتان', 'ك'], 1],
    ['أيُّهما يناسبُ: (... ترسمُ وردةً)؟', ['هي', 'ر'], ['هو', 'م'], 1],
    ['أيُّهما يناسبُ: (... يلعبونَ)؟', ['هم', 'ب'], ['نحن', 'ث'], 0],
    ['(ال) في كلمة «الشّمس»:', ['شمسيّة', 'ي'], ['قمريّة', 'خ'], 0],
    ['كيفَ نرفقُ بالحيوان؟', ['نُطعمُه ونسقيه', 'ع'], ['نضربُه', 'ص'], 1]] },
};

// المحقّق: الجمل بأخطائها، ثمّ التصحيح [الخطأ، الصواب]
const DET = {
  4: { name: 'الرابع', c: '#15803D', l: '#DCFCE7', lines: ['My name is Huda. I am from iraq.', 'I go to school by bus.', 'Baghdad are the capital of Iraq.', 'In summer, Iraq is hoter than England.', 'Pedro and Alex is from brazil.'],
    fix: [[0, 'iraq', 'Iraq', 'الدول بحرف كبير'], [2, 'are', 'is', 'is للمفرد'], [3, 'hoter', 'hotter', 'نضاعف t'], [4, 'is', 'are', 'are للاثنين'], [4, 'brazil', 'Brazil', 'الدول بحرف كبير']] },
  5: { name: 'الخامس', c: '#1D4ED8', l: '#DBEAFE', lines: ['Mr Hadi work at the zoo.', 'He get up at six thirty.', 'He has breakfast on 7 o\'clock.', 'Bees has six legs.', 'Dolphins can swimming.'],
    fix: [[0, 'work', 'works', 'مع He نضيف s'], [1, 'get', 'gets', 'مع He نضيف s'], [2, 'on', 'at', 'at مع الساعة'], [3, 'has', 'have', 'have للجمع'], [4, 'swimming', 'swim', 'بعد can بلا ing']] },
  6: { name: 'السادس', c: '#6D28D9', l: '#EDE9FE', lines: ['Today I am shop at the mall with my mum.', 'This shoes are too small for me.', 'Mum wants a leather black big sofa.', 'This computer is to expensive.', 'Wool come from sheep.'],
    fix: [[0, 'shop', 'shopping', 'am + ing'], [1, 'This', 'These', 'These للجمع'], [2, 'leather black big', 'big black leather', 'الحجم فاللون فالمادّة'], [3, 'to', 'too', 'too + صفة'], [4, 'come', 'comes', 'المفرد: comes']] },
};

const CSS = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Fredoka:wght@500;600;700&display=swap');
body{margin:0;font-family:Cairo}
.card{width:1080px;height:1350px;box-sizing:border-box;padding:28px 40px 24px;display:flex;flex-direction:column;gap:14px;position:relative;overflow:hidden;
  background:radial-gradient(circle at 15% 8%,#fff 0,transparent 30%),linear-gradient(170deg,var(--l) 0%,#fff 55%,var(--l) 100%)}
.card::before{content:'';position:absolute;inset:12px;border:6px dotted var(--c);border-radius:40px;opacity:.35;pointer-events:none}
.top{display:flex;align-items:center;gap:18px;background:var(--c);color:#fff;border-radius:34px;padding:10px 24px;box-shadow:0 8px 0 rgba(0,0,0,.12)}
.top>div:nth-child(2){flex:1}.gt{font-size:46px;font-weight:900;line-height:1.15}.dt{font-size:24px;font-weight:700;opacity:.95}
.gr{background:#fff;color:var(--c);font-weight:900;font-size:30px;border-radius:24px;padding:4px 22px;white-space:nowrap}
.ins{background:#FFF7D6;border:4px solid #F59E0B;border-radius:26px;padding:8px 22px;font-size:27px;font-weight:700;color:#1e293b;line-height:1.55}
.ins b{color:var(--c);font-weight:900}
.ft{text-align:center;font-size:24px;font-weight:800;color:var(--c)}
/* المتاهة */
.mz{flex:1;display:flex;flex-direction:column;justify-content:space-between;position:relative;padding:0 10px}
.mz::before{content:'';position:absolute;top:10px;bottom:10px;right:50%;border-right:8px dashed var(--c);opacity:.25}
.jn{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:0 150px;align-items:center}
.q{grid-column:1/3;justify-self:center;background:var(--c);color:#fff;font-size:26px;font-weight:800;border-radius:20px;padding:0 20px;margin-bottom:6px;z-index:1}
.q em{font-style:normal;background:#fff;color:var(--c);border-radius:50%;width:36px;height:36px;display:inline-flex;align-items:center;justify-content:center;margin-left:10px;font-weight:900}
.op{display:flex;align-items:center;gap:12px;background:#fff;border:4px solid #CBD5E1;border-radius:22px;padding:3px 18px;font-size:30px;font-weight:800;color:#0f172a;z-index:1}
.op:first-of-type{justify-content:flex-start}
.op i{font-style:normal;flex:none;width:48px;height:48px;border-radius:14px;background:#FEF3C7;border:3px solid #F59E0B;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;color:#92400E}
.op span{flex:1;text-align:center}
.op.ok{border-color:#16A34A;background:#F0FDF4}.op.no{opacity:.45;text-decoration:line-through}
.op.ok::after{content:'✔';color:#16A34A;font-size:30px;font-weight:900}
.ch{display:flex;align-items:center;gap:20px;background:#fff;border:5px solid var(--c);border-radius:30px;padding:12px 22px}
.ch .t{font-size:30px;font-weight:900;color:var(--c);white-space:nowrap}
.bx{display:flex;gap:12px;flex:1;justify-content:center}
.bx span{width:78px;height:78px;border:4px dashed var(--c);border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:900;color:var(--c);background:var(--l)}
/* المحقّق */
.pp{flex:1;background:#fff;border:5px solid var(--c);border-radius:30px;padding:20px 30px;display:flex;flex-direction:column;justify-content:space-around;
  background-image:repeating-linear-gradient(transparent 0 118px,#E2E8F0 118px 121px)}
.ln{direction:ltr;display:flex;align-items:baseline;gap:18px;font-family:Fredoka;font-size:44px;font-weight:500;color:#0f172a}
.ln b{flex:none;font-family:Fredoka;color:#fff;background:var(--c);border-radius:50%;width:56px;height:56px;display:flex;align-items:center;justify-content:center;font-size:30px}
.ln s{color:#DC2626;text-decoration-thickness:3px}.ln ins{color:#16A34A;text-decoration:none;font-weight:700;margin-left:10px}
.rk{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.rk div{background:#fff;border:4px solid var(--c);border-radius:22px;text-align:center;padding:6px 8px;font-size:25px;font-weight:800;color:#1e293b;line-height:1.45}
.rk b{display:block;font-size:30px;color:var(--c);font-weight:900}
.ln{flex-wrap:wrap}.ln>span:nth-child(2){flex:1}.rl{flex-basis:100%;direction:rtl;font-family:Cairo;font-size:24px;font-weight:800;color:#475569;text-align:right;margin-top:-4px}`;

const head = (g, sub) => `<div class="top">
  <svg viewBox="-50 -50 100 100" width="86" height="86"><path d="M0-44 L12-14 44-12 19 8 27 40 0 22 -27 40 -19 8 -44-12 -12-14Z" fill="#FFD23F" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><circle cx="-9" cy="2" r="4" fill="#3b2a00"/><circle cx="9" cy="2" r="4" fill="#3b2a00"/><path d="M-8 12 Q0 19 8 12" fill="none" stroke="#3b2a00" stroke-width="3.5" stroke-linecap="round"/></svg>
  <div><div class="gt">نجومُ البراعم</div><div class="dt">${sub}</div></div><div class="gr">${g.name}</div></div>`;

const maze = (g, ans) => `<div class="card" style="--c:${g.c};--l:${g.l}">${head(g, ans ? 'حلول متاهة الكنز · قارِنْ إجاباتِك' : 'واجب السبت · متاهة الكنز 🗺️')}
<div class="ins">${ans ? '<b>الطريق الصحيح</b> باللون الأخضر، وحروفه تكوّن كلمة الكنز.' : 'في كلِّ مفترقٍ طريقان: <b>اختَرِ الجوابَ الصحيح</b>، واكتُبْ حرفَه في صندوقِ الكنز بالترتيب. إذا كانت إجاباتك صحيحة ظهرت لك <b>كلمةٌ من الدرس</b>!'}</div>
<div class="mz">${g.steps.map(([q, a, b, right], k) => {
    const A = `<div class="op${ans ? ' ok' : ''}"><i>${a[1]}</i><span>${a[0]}</span></div>`, B = `<div class="op${ans ? ' no' : ''}"><i>${b[1]}</i><span>${b[0]}</span></div>`;
    return `<div class="jn"><div class="q"><em>${AR(k + 1)}</em>${q}</div>${right ? A + B : B + A}</div>`;
  }).join('')}</div>
<div class="ch"><span class="t">💎 صندوقُ الكنز:</span><div class="bx">${[...g.word].map(ch => `<span>${ans ? ch : ''}</span>`).join('')}</div></div>
<div class="ft">${ans ? `كلمةُ الكنز: «${g.word}» · أحسنتم يا أبطال 🌟` : 'أُرسلُ كلمةَ الكنز إلى الكروب ⟵ ونجمةٌ ذهبيّةٌ لكلِّ مَن يكتشفُها 🌟'}</div></div>`;

const det = (g, ans) => {
  // كلّ تصحيح: [رقم السطر، الخطأ، الصواب، القاعدة]
  const out = g.lines.map((t, i) => {
    if (!ans) return t;
    for (const [li, w, r] of g.fix) if (li === i) t = t.replace(new RegExp(`(^|[^A-Za-z])${w}(?=[^A-Za-z]|$)`), `$1<s>${w}</s><ins>${r}</ins>`);
    return t;
  });
  const rules = i => g.fix.filter(f => f[0] === i).map(f => f[3]);
  return `<div class="card" style="--c:${g.c};--l:${g.l}">${head(g, ans ? 'حلول المحقّق · قارِنْ إجاباتِك' : 'واجب السبت · المحقّق 🔍 · English')}
<div class="ins">${ans ? 'الخطأ <b style="color:#DC2626">بالأحمر</b> والصواب <b style="color:#16A34A">بالأخضر</b>، وبجانب كلّ سطر القاعدة.' : 'كتبَ سامي هذه الجملَ مستعجلاً، وفيها <b>خمسةُ أخطاء</b>. ابحثْ عنها، ثمّ اكتُبِ الجملَ صحيحةً في دفترك.'}</div>
<div class="pp">${out.map((t, i) => `<div class="ln"><b>${i + 1}</b><span>${t}</span>${ans ? `<span class="rl">${rules(i).length ? [...new Set(rules(i))].join(' · ') : 'جملة صحيحة ✔'}</span>` : ''}</div>`).join('')}</div>
<div class="rk"><div><b>🔍 مبتدئ</b>كشفتُ خطأً أو خطأين</div><div><b>🕵️ محترف</b>كشفتُ ٣ أو ٤ أخطاء</div><div><b>🏆 خبير</b>كشفتُ الخمسةَ كلَّها</div></div>
<div class="ft">${ans ? 'أحسنتم يا محقّقين 🌟 · بالتوفيق في امتحان الغد' : 'أُرسلُ صورةَ دفتري ورتبتي إلى الكروب 🌟'}</div></div>`;
};

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const jobs = [];
  for (const k of [2, 3]) jobs.push([`maze-g${k}`, maze(MAZE[k], false)], [`maze-g${k}-ans`, maze(MAZE[k], true)]);
  for (const k of [4, 5, 6]) jobs.push([`detective-g${k}`, det(DET[k], false)], [`detective-g${k}-ans`, det(DET[k], true)]);
  for (const [n, h] of jobs) {
    await p.setContent(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${h}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => { const c = document.querySelector('.card'); return c.scrollHeight > c.clientHeight + 1 || [...document.querySelectorAll('.ln')].some(e => e.scrollWidth > e.clientWidth + 1); });
    if (over) console.log('OVERFLOW', n);
    await p.screenshot({ path: path.join(OUT, n + '.png') });
  }
  // تحقّق: حروف الخيارات الصحيحة تكوّن الكلمة
  for (const k of [2, 3]) if (MAZE[k].steps.map(s => s[1][1]).join('') !== MAZE[k].word) throw `maze word ${k}`;
  await b.close(); console.log('ok');
})();
