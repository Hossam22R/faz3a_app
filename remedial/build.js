// برنامج «أتقِنُ» العلاجيّ: كرّاسة PDF (دليل، تشخيص، سجلّ، ٣٦ ورقة أسبوعيّة، ملحق) + ١٢ بطاقة للكروب
// التشغيل: node remedial/build.js → remedial/out/
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const RK = path.join(__dirname, '../arabic-reading-levels/src/');
const { CSS } = require(RK + 'common');
const { NK, cw } = require(RK + 'rkit');
const { LEVELS, TRACKS, R, S, W, DIAG } = require('./data');

const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];
const C = (t, pt = 20) => NK(cw(t), pt);
const P = 'برنامجُ «أتقِنُ» العلاجيّ';
const SCHOOL = 'ابتدائيّة براعم كربلاء الأهليّة';

const head = (title, sub, c, tag) => `<div class="hd" style="--c:${c}"><div><div class="ht">${title}</div><div class="hs">${sub}</div></div>${tag ? `<div class="tg">${tag}</div>` : ''}</div>`;
const who = '<div class="who"><span>الاسم: ......................................</span><span>الصفّ: ..........</span><span>التاريخ: ..........</span></div>';
const day = (i, t, body, c) => `<div class="dy" style="--c:${c}"><div class="dh"><b>${DAYS[i]}</b><span>${t}</span><i class="ok">☐ أنجزتُ</i></div><div class="db">${body}</div></div>`;
const lines = (n, w = '100%') => Array.from({ length: n }, () => `<div class="ln" style="width:${w}"></div>`).join('');
const rule = (n = 1) => Array.from({ length: n }, () => '<div class="rl"></div>').join('');
const chips = (a, pt = 20, cls = 'cp') => `<div class="wr">${a.map(w => `<span class="${cls}">${C(w, pt)}</span>`).join('')}</div>`;
const gapW = (x, pt, bx = '<span class="gx"></span>') => { const [a, b] = x.split('_'); return `<span class="cp gp">${a ? C(a, pt) : ''}${bx}${b ? C(b, pt) : ''}</span>`; };
const page = (body, foot = '') => `<div class="pg">${body}<div class="ft">${foot || `${P} · ${SCHOOL}`}</div></div>`;

// ── دليل المعلّم (صفحتان)
const guide1 = page(`${head(P, `خطّةُ علاجٍ في أربعةِ أسابيع للقراءةِ والإملاءِ والخطّ · ${SCHOOL}`, '#1E3A8A', 'دليلُ المعلّم')}
<div class="gl"><b>الفكرة:</b> لا نعالجُ الصفَّ كلَّه بورقةٍ واحدة. نشخّصُ كلَّ تلميذ، ثمّ يأخذُ <b>مسارَه</b> (قراءة، أو إملاء، أو خطّ) <b>بمستواه</b> لا بصفّه، عشرَ دقائقَ إلى ربعِ ساعةٍ كلَّ يوم، ثمّ نقيسُ التقدّمَ في نهاية الأسبوع الرابع.</div>
<div class="g2">
<div class="bx"><div class="bh">١. التوزيعُ المتوقَّع للعشرين تلميذاً</div><div class="bb"><ul>
<li>نحو <b>١٠ تلاميذ</b> في القراءة والإملاء (يجتمعُ الضعفانِ عادةً).</li>
<li>نحو <b>١٠ تلاميذ</b> في الخطّ والكتابة.</li>
<li>التلميذُ الضعيفُ في القراءةِ والإملاءِ معاً يبدأُ بالقراءة، فالإملاءُ يُبنى عليها، ويُضافُ مسارُ الإملاءِ من الأسبوعِ الثالث.</li>
<li>هذا افتراضٌ أوّليّ؛ <b>التشخيصُ هو الذي يقرّر</b>.</li></ul></div></div>
<div class="bx"><div class="bh">٢. المستوياتُ الثلاثة</div><div class="bb"><table class="tb"><tr><th>المستوى</th><th>يبدأُ به عادةً</th></tr>
${LEVELS.map(l => `<tr><td><b style="color:${l.c}">${l.name}</b></td><td>${l.hint}</td></tr>`).join('')}</table>
<p>تلميذُ السادسِ الضعيفُ جدّاً قد يبدأُ من المستوى الثاني أو الأوّل، ولا عيبَ في ذلك.</p></div></div>
</div>
<div class="bx"><div class="bh">٣. التشخيصُ والتسكين (الأسبوعُ صفر: يومٌ واحد)</div><div class="bb">
<p>يأخذُ كلُّ تلميذٍ ورقةَ التشخيصِ الخاصّةَ بمستوى صفّه (الصفحات ٣–٥). القراءةُ فرديّةٌ مع المعلّم (٣ دقائق)، والإملاءُ والخطُّ جماعيّان.</p>
<table class="tb"><tr><th>المهارة</th><th>كيف نصحّح (من ١٠)</th></tr>
<tr><td>القراءة</td><td>درجةٌ لكلِّ كلمةٍ صحيحة، ونسجّلُ عددَ كلماتِ الفقرةِ المقروءةِ صحيحةً في دقيقة (للمقارنةِ لاحقاً).</td></tr>
<tr><td>الإملاء</td><td>درجةٌ لكلِّ كلمةٍ صحيحةٍ كاملة.</td></tr>
<tr><td>الخطّ</td><td>وضوحُ الحروف ٤ · الاستقامةُ على السطر ٣ · المسافاتُ بين الكلمات ٣.</td></tr></table>
<table class="tb" style="margin-top:2mm"><tr><th>الدرجة</th><th>القرار</th></tr>
<tr><td>٨–١٠</td><td>لا يحتاجُ هذا المسار.</td></tr>
<tr><td>٤–٧</td><td>يدخلُ المسارَ بمستوى صفّه.</td></tr>
<tr><td>٠–٣</td><td>يدخلُ المسارَ بالمستوى الأدنى.</td></tr></table></div></div>`, `${P} · ١`);

const guide2 = page(`${head('سيرُ العمل اليوميّ والأسبوعيّ', 'عشرُ دقائقَ إلى ربعِ ساعة · خمسةُ أيّام · أربعةُ أسابيع', '#1E3A8A', 'دليلُ المعلّم')}
<div class="bx"><div class="bh">٤. الأسبوعُ الواحد (ورقةٌ واحدةٌ لكلِّ تلميذ)</div><div class="bb"><table class="tb"><tr><th></th><th>📖 القراءة</th><th>✏️ الإملاء</th><th>🖋️ الخطّ</th></tr>
<tr><td><b>الأحد</b></td><td>مقاطعُ أو كلماتٌ مفتاحيّة</td><td>القاعدةُ بأمثلتها</td><td>تتبّعُ الحروف</td></tr>
<tr><td><b>الاثنين</b></td><td>كلماتُ الأسبوع</td><td>التصنيف</td><td>تتبّعُ الكلمات</td></tr>
<tr><td><b>الثلاثاء</b></td><td>الجمل</td><td>الإكمال</td><td>نسخُ الكلمات</td></tr>
<tr><td><b>الأربعاء</b></td><td>الفقرةُ بقراءةٍ موقّتة</td><td>اكتشافُ الخطأ</td><td>نسخُ الجملة</td></tr>
<tr><td><b>الخميس</b></td><td>الفهمُ والإجابة</td><td>إملاءٌ يمليه المعلّم</td><td>أجملُ سطر</td></tr></table></div></div>
<div class="g2">
<div class="bx"><div class="bh">٥. الجلسةُ العلاجيّةُ القصيرة</div><div class="bb"><ul>
<li><b>نموذج:</b> يقرأُ المعلّمُ أو يكتبُ أوّلاً والتلاميذُ يتابعون.</li>
<li><b>معاً:</b> ينفّذُ التلاميذُ مع المعلّم.</li>
<li><b>وحدي:</b> ينفّذُ التلميذُ وحدَه، والمعلّمُ يمرّ.</li>
<li><b>تصحيحٌ فوريٌّ لطيف:</b> نصحّحُ الخطأَ لحظتَه بهدوء، ونطلبُ إعادةَ الكلمةِ صحيحةً مرّة.</li>
<li>لا نقارنُ تلميذاً بتلميذ؛ نقارنُه بنفسِه أمس.</li></ul></div></div>
<div class="bx"><div class="bh">٦. قراءةٌ موقّتة (الأربعاء)</div><div class="bb"><ul>
<li>يقرأُ التلميذُ الفقرةَ دقيقةً واحدة.</li>
<li>نعدُّ الكلماتِ الصحيحة، ونكتبُ العددَ في ورقته.</li>
<li>يعيدُ القراءةَ مرّتين ويحاولُ أن يتجاوزَ رقمَه.</li>
<li>هذا الرقمُ أوضحُ دليلٍ على التقدّم.</li></ul></div></div>
</div>
<div class="g2">
<div class="bx"><div class="bh">٧. الكروب (نجوم البراعم)</div><div class="bb"><ul>
<li>بطاقةٌ أسبوعيّةٌ لكلِّ مستوى، فيها صندوقٌ لكلِّ مسار.</li>
<li>كلُّ تلميذٍ ينفّذُ صندوقَ مسارِه فقط ويرسلُ: بصمةً صوتيّةً للقراءة، أو صورةً للإملاءِ والخطّ.</li>
<li>نردُّ على كلِّ تلميذٍ بكلمةٍ واحدةٍ محدّدة، لا «أحسنتَ» فقط.</li></ul></div></div>
<div class="bx"><div class="bh">٨. القياسُ في نهاية الأسبوع الرابع</div><div class="bb"><ul>
<li>نعيدُ ورقةَ التشخيصِ نفسَها يومَ الخميس.</li>
<li>نسجّلُ الدرجةَ البعديّةَ في سجلّ المتابعة.</li>
<li>من بلغَ ٨ فما فوق يخرجُ من المسار، ومن تحسّنَ ولم يبلغْها يكملُ أربعةَ أسابيعَ أخرى بالمستوى التالي.</li></ul></div></div>
</div>
<div class="gl"><b>محتوى الكرّاسة:</b> الدليل (١–٢) · التشخيص (٣–٥) · سجلّ المتابعة (٦) · أوراقُ الأسابيع، لكلّ مسار ١٢ ورقة: القراءة (٧–١٨)، الإملاء (١٩–٣٠)، الخطّ (٣١–٤٢) · ملحقُ الإجابات وكلماتِ الإملاء (٤٣–٤٤).</div>`, `${P} · ٢`);

// ── التشخيص
const diag = (d, L, pn) => page(`${head(`ورقةُ التشخيص · ${L.name}`, `${L.hint} · تُعادُ نفسُها في نهاية الأسبوع الرابع`, L.c, 'قبليّ ☐ بعديّ ☐')}${who}
<div class="bx"><div class="bh" style="background:${TRACKS.R.c}">أوّلاً: القراءة (فرديّاً مع المعلّم)</div><div class="bb">
<p class="ins">أ. يقرأُ التلميذُ الكلمات، ويضعُ المعلّمُ ✓ تحتَ كلِّ كلمةٍ صحيحة:</p>
<div class="dg">${d.words.map(w => `<div><span>${L.n === 3 ? NK(w, 19) : C(w, 19)}</span><i>☐</i></div>`).join('')}</div>
<p class="ins">ب. يقرأُ الفقرةَ دقيقةً واحدة:</p><div class="pa">${L.n === 3 ? NK(d.para, 19) : C(d.para, 19)}</div>
<p class="ins">عددُ الكلماتِ الصحيحةِ في دقيقة: ............ &nbsp; ملاحظات: ...............................................</p></div></div>
<div class="bx"><div class="bh" style="background:${TRACKS.S.c}">ثانياً: الإملاء (يُملي المعلّمُ الكلماتِ من الملحق)</div><div class="bb"><div class="dl">${Array.from({ length: 10 }, (_, i) => `<div><b>${AR(i + 1)}</b><span></span></div>`).join('')}</div></div></div>
<div class="bx"><div class="bh" style="background:${TRACKS.W.c}">ثالثاً: الخطّ (أنسخُ الجملةَ بأجملِ خطّ)</div><div class="bb"><div class="md">${d.copy}</div>${rule(2)}</div></div>
<div class="sc"><div>القراءة <b>/١٠</b></div><div>الإملاء <b>/١٠</b></div><div>الخطّ <b>/١٠</b></div><div>المسار: ...............</div><div>المستوى: ......</div></div>`, `${P} · ${AR(pn)}`);

// ── سجلّ المتابعة
const reg = page(`${head('سجلُّ المتابعة', 'لعشرين تلميذاً · يُملأُ بعد التشخيص وكلَّ خميس', '#1E3A8A', 'للمعلّم')}
<table class="rg"><tr><th rowspan="2">ت</th><th rowspan="2">الاسم</th><th rowspan="2">الصفّ</th><th rowspan="2">المسار</th><th rowspan="2">المستوى</th><th colspan="3">قبليّ</th><th colspan="4">الأسابيع</th><th colspan="3">بعديّ</th></tr>
<tr><th>ق</th><th>إ</th><th>خ</th><th>١</th><th>٢</th><th>٣</th><th>٤</th><th>ق</th><th>إ</th><th>خ</th></tr>
${Array.from({ length: 20 }, (_, i) => `<tr><td>${AR(i + 1)}</td>${'<td></td>'.repeat(14)}</tr>`).join('')}</table>
<p class="ins">ق: قراءة · إ: إملاء · خ: خطّ · في خانات الأسابيع: ★ أنجزَ الأيّامَ الخمسة، ☆ أنجزَ بعضَها، ○ لم يُنجز · للقراءة يُكتبُ أيضاً عددُ الكلماتِ في الدقيقة.</p>`, `${P} · ٦`);

// ── الأوراق الأسبوعيّة
function readSheet(d, L, w) {
  const c = TRACKS.R.c, f = d.plain ? NK : C;
  const d1 = d.syl ? `<p class="ins">أقرأُ المقاطعَ أفقيّاً ثمّ عموديّاً ٣ مرّات:</p><div class="sy">${d.syl.map(s => `<span>${cw(s)}</span>`).join('')}</div>`
    : `<p class="ins">أقرأُ كلَّ كلمةٍ مقطعاً مقطعاً وأصفّقُ مع كلِّ مقطع، ثمّ أقرؤُها كاملة:</p>${chips(d.words.slice(0, 3), 22)}`;
  return day(0, 'أقرأُ المقاطع', d1, c)
    + day(1, 'أقرأُ الكلمات', `<p class="ins">أقرؤُها مع المعلّم، ثمّ وحدي، وأضعُ ✓ تحتَ ما أتقنتُ:</p><div class="wr">${d.words.map(x => `<span class="cp">${f(x, 21)}<i>☐</i></span>`).join('')}</div>`, c)
    + day(2, 'أقرأُ الجمل', `<div class="sn">${d.sents.map(s => `<div>${f(s, 21)}</div>`).join('')}</div>`, c)
    + day(3, 'قراءةٌ موقّتة', `<div class="pa">${f(d.para, 20)}</div><div class="tm">كلماتي في دقيقة: المحاولة ١ ........ &nbsp; المحاولة ٢ ........ &nbsp; المحاولة ٣ ........</div>`, c)
    + day(4, 'أقرأُ وأفهم', `<p class="ins">أقرأُ فقرةَ الأربعاءِ مرّةً أخرى، ثمّ أجيب:</p>${d.q.map((q, i) => `<div class="qq"><b>${AR(i + 1)}.</b> ${f(q, 19)}</div>${lines(1)}`).join('')}`, c);
}
function spellSheet(d, L, w) {
  const c = TRACKS.S.c;
  const fill = d.fill.map(x => Array.isArray(x) ? `<span class="pair">${x.map(o => `<span class="op">${C(o, 20)}</span>`).join('')}</span>` : gapW(x, 21)).join('');
  const fillQ = Array.isArray(d.fill[0]) ? 'أضعُ دائرةً حولَ الكتابةِ الصحيحة:' : (L.n === 2 && w === 0 ? 'أكتبُ في المربّعِ الكلمةَ مع ( ال ):' : 'أكتبُ الحرفَ المناسبَ في المربّع:');
  return day(0, 'أفهمُ القاعدة', `<div class="ru">${d.rule}</div>${chips(d.sort.slice(0, 4), 20)}`, c)
    + day(1, 'أصنّف', `<p class="ins">أكتبُ كلَّ كلمةٍ في عمودِها:</p>${chips(d.sort, 19)}<div class="cl" style="grid-template-columns:repeat(${d.cols.length},1fr)">${d.cols.map(k => `<div><b>${k}</b></div>`).join('')}</div>`, c)
    + day(2, 'أُكمل', `<p class="ins">${fillQ}</p><div class="wr">${fill}</div>`, c)
    + day(3, 'أكتشفُ الخطأ', `<p class="ins">في الجملةِ خطآن: أضعُ تحتَهما خطّاً، وأكتبُ الجملةَ صحيحة:</p><div class="fx">${C(d.fix, 21)}</div>${lines(1)}`, c)
    + day(4, 'إملاءُ الأسبوع', `<p class="ins">يُملي المعلّمُ عشرَ كلمات (من الملحق):</p><div class="dl">${Array.from({ length: 10 }, (_, i) => `<div><b>${AR(i + 1)}</b><span></span></div>`).join('')}</div>`, c);
}
function writeSheet(d, L, w) {
  const c = TRACKS.W.c;
  const tr = (t, n, pt) => `<div class="trc"><span class="mdl" style="font-size:${pt}pt">${t}</span>${Array.from({ length: n }, () => `<span class="gh" style="font-size:${pt}pt">${t}</span>`).join('')}</div>`;
  return day(0, 'أتتبّعُ الحروف', `<p class="ins">أبدأُ من النقطةِ الصحيحة، وأتتبّعُ الحرفَ الرماديّ بقلمِ الرصاص:</p>${d.letters.map(l => tr(l, 7, 16)).join('')}`, c)
    + day(1, 'أتتبّعُ الكلمات', d.words.map(x => tr(x, 3, 19)).join(''), c)
    + day(2, 'أنسخُ الكلمات', `<div class="md">${d.words.join('&emsp;&emsp;')}</div>${rule(2)}`, c)
    + day(3, 'أنسخُ الجملة', `<div class="trc" style="justify-content:flex-start;padding-top:3mm"><span class="gh" style="font-size:20pt">${d.sent}</span></div>${rule(2)}`, c)
    + day(4, 'أجملُ سطر', `<p class="ins">أكتبُ الجملةَ من ذاكرتي بأجملِ خطّ، ثمّ أقيّمُ نفسي:</p>${rule(1)}<div class="me"><span>☐ حروفي واضحة</span><span>☐ على السطر</span><span>☐ مسافاتٌ بين الكلمات</span></div>`, c);
}
const sheet = (k, fn, data, L, w, pn) => page(`${head(`${TRACKS[k].icon} ${TRACKS[k].name} · الأسبوع ${AR(w + 1)}`, `${data.t} · ${L.name} (${L.hint})`, L.c, `${L.name}`)}${who}
<div class="days">${fn(data, L, w)}</div><div class="sg"><span>نجومُ الأسبوع: ☆ ☆ ☆ ☆ ☆</span><span>توقيعُ المعلّم: ..........</span><span>توقيعُ وليّ الأمر: ..........</span></div>`, `${P} · ${AR(pn)}`);

// ── الملحق
const appx = (lv, pn) => page(`${head(`ملحقُ المعلّم · ${LEVELS[lv[0]].name}${lv[1] !== undefined ? ` و${LEVELS[lv[1]].name}` : ''}`, 'كلماتُ إملاءِ التشخيص والأسابيع، وإجاباتُ الإملاء', '#1E3A8A', 'للمعلّم')}
${lv.map(i => `<div class="bx"><div class="bh" style="background:${LEVELS[i].c}">${LEVELS[i].name}</div><div class="bb">
<table class="tb ax"><tr><th style="width:13%"></th><th>كلماتُ الإملاء</th><th style="width:22%">الإكمال</th><th style="width:20%">التصحيح</th></tr>
<tr><td><b>التشخيص</b></td><td>${DIAG[i].dict.join('، ')}</td><td>—</td><td>—</td></tr>
${S[i].map((d, w) => `<tr><td><b>الأسبوع ${AR(w + 1)}</b><br><small>${d.t}</small></td><td>${d.dict.join('، ')}</td><td>${d.ans.split(' · ').map((x, i) => `<b>${AR(i + 1)}</b> ${x}`).join('&ensp;')}</td><td>${d.fixAns.split(' · ').map((x, i) => `<b>${AR(i + 1)}</b> ${x}`).join('&ensp;')}</td></tr>`).join('')}</table></div></div>`).join('')}`, `${P} · ${AR(pn)}`);

// ── بطاقات الكروب
function card(L, w) {
  const r = R[L.n - 1][w], s = S[L.n - 1][w], x = W[L.n - 1][w], f = r.plain ? NK : C;
  const fill = s.fill.map(q => Array.isArray(q) ? `<span class="pair">${q.map(o => `<span class="op">${C(o, 24)}</span>`).join('')}</span>` : gapW(q, 26)).join('');
  const bx = (k, t, body) => `<div class="cb" style="--t:${TRACKS[k].c}"><div class="cbh">${TRACKS[k].icon} ${TRACKS[k].name} <span>${t}</span></div><div class="cbb">${body}</div></div>`;
  return `<div class="card" style="--c:${L.c};--l:${L.l}">
  <div class="ctop"><div><div class="cg">نجومُ البراعم · أتقِنُ</div><div class="cs">التحدّي الأسبوعيّ · الأسبوع ${AR(w + 1)}</div></div><div class="cl2">${L.name}<small>${L.hint}</small></div></div>
  <div class="cin">أنفّذُ <b>صندوقَ مساري فقط</b> وأرسلُه إلى الكروب 👇</div>
  ${bx('R', 'أقرأُ وأسجّلُ بصمةً صوتيّة', `<div class="pa">${f(r.para, 25)}</div>`)}
  ${bx('S', s.t, `<div class="ru">${s.rule}</div><div class="wr">${fill}</div>`)}
  ${bx('W', 'أنسخُ ٣ مرّاتٍ بأجملِ خطّ وأرسلُ صورة', `<div class="md" style="font-size:30pt">${x.sent}</div>`)}
  <div class="cft">🎯 أرسلُ قبلَ الخميس ⟵ وأربحُ <span>★</span> نجمةَ الإتقان</div></div>`;
}

const STY = `${CSS}
@page{size:A4;margin:0}
body{margin:0;font-family:Cairo;color:#0f172a}
.nk,.md,.trc{font-family:Amiri,Naskh!important}
.nk{margin:0!important;line-height:1.75!important;vertical-align:middle}
.pg{width:210mm;height:297mm;box-sizing:border-box;padding:8mm 9mm 6mm;display:flex;flex-direction:column;gap:2.4mm;background:#fff;page-break-after:always;overflow:hidden;position:relative}
.hd{background:var(--c);color:#fff;border-radius:4mm;padding:2mm 5mm;display:flex;align-items:center;justify-content:space-between;gap:4mm}
.ht{font-size:17pt;font-weight:900;line-height:1.3}.hs{font-size:9.5pt;font-weight:600;opacity:.95}
.tg{background:#fff;color:var(--c);border-radius:3mm;padding:.5mm 3mm;font-weight:900;font-size:10pt;white-space:nowrap}
.who{display:flex;justify-content:space-between;font-size:10pt;font-weight:600;color:#334155;padding:0 2mm}
.gl{background:#FFF7E0;border:.5mm solid #B7791F;border-radius:3mm;padding:2mm 4mm;font-size:10.5pt;line-height:1.7}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:2.4mm}
.bx{border:.5mm solid #1E3A8A;border-radius:3mm;overflow:hidden}
.bh{background:#1E3A8A;color:#fff;font-weight:800;font-size:11.5pt;padding:.6mm 3mm}
.bb{padding:1.8mm 3mm;font-size:10pt;line-height:1.65}
.bb p{margin:1mm 0}ul{margin:0;padding-right:4.5mm}
.tb{width:100%;border-collapse:collapse;font-size:9.5pt;line-height:1.5}
.tb th{background:#EEF2FF;color:#1E3A8A;padding:.8mm 2mm;border:.3mm solid #CBD5E1}.tb td{padding:.8mm 2mm;border:.3mm solid #CBD5E1;vertical-align:top}
.ax td{font-size:9.5pt}
.ins{font-size:9.5pt;font-weight:700;color:#475569;margin:.5mm 0}
.dg{display:grid;grid-template-columns:repeat(5,1fr);gap:1.5mm}.dg div{border:.4mm solid #CBD5E1;border-radius:2mm;display:flex;flex-direction:column;align-items:center}.dg i{font-style:normal;color:#94A3B8}
.pa{line-height:1.9;text-align:center;padding:1mm 2mm;background:#F8FAFC;border-radius:2mm}
.dl{display:grid;grid-template-columns:1fr 1fr;gap:1mm 6mm}.dl div{display:flex;align-items:flex-end;gap:2mm;height:8mm}.dl b{color:#B91C1C}.dl span{flex:1;border-bottom:.4mm dashed #94A3B8}
.md{font-family:Naskh;font-size:22pt;text-align:center;line-height:1.6;color:#0f172a}
.rl{height:10mm;border-bottom:.5mm solid #64748B;background:linear-gradient(to bottom,transparent 49%,#E2E8F0 49%,#E2E8F0 51%,transparent 51%);margin-bottom:1mm}
.sc{display:flex;gap:2mm;justify-content:space-between;background:#F1F5F9;border-radius:3mm;padding:2mm 3mm;font-size:10.5pt;font-weight:800}.sc b{color:#B91C1C}
.rg{width:100%;border-collapse:collapse;font-size:9.5pt}.rg th{background:#1E3A8A;color:#fff;border:.3mm solid #fff;padding:.6mm}.rg td{border:.3mm solid #94A3B8;height:10.2mm;text-align:center}.rg td:nth-child(2){width:32%}
.days{flex:1;display:flex;flex-direction:column;gap:1.8mm;min-height:0}
.dy{flex:1 1 auto;border:.5mm solid var(--c);border-radius:3mm;display:flex;flex-direction:column;overflow:hidden}
.dh{background:var(--c);color:#fff;display:flex;align-items:center;gap:3mm;padding:.3mm 3mm;font-size:10.5pt}.dh b{font-weight:900}.dh span{flex:1;font-weight:700}.dh .ok{font-style:normal;font-size:9pt;background:#fff;color:var(--c);border-radius:2mm;padding:0 2mm;font-weight:800}
.db{flex:1;padding:1mm 3mm;display:flex;flex-direction:column;justify-content:center;gap:1mm}
.wr{display:flex;flex-wrap:wrap;gap:1.5mm 2.5mm;justify-content:center;align-items:center}
.cp{border:.4mm solid #CBD5E1;border-radius:2.5mm;padding:0 3mm;background:#fff;display:inline-flex;align-items:center;gap:1.5mm}.cp i{font-style:normal;color:#94A3B8;font-size:10pt}
.sy{display:grid;grid-template-columns:repeat(12,1fr);gap:1mm}.sy>span{border:.4mm solid #CBD5E1;border-radius:2mm;text-align:center;font-family:Amiri;font-size:21pt;line-height:1.6}
.sn{display:flex;flex-wrap:wrap;justify-content:center;gap:1mm 8mm;padding-top:2mm}
.tm{font-size:9.5pt;font-weight:700;color:#0F766E;text-align:center}
.qq{display:flex;align-items:center;gap:2mm;font-size:10pt}
.ln{height:8mm;border-bottom:.4mm dashed #94A3B8;margin:0 auto}
.ru{background:#FEF2F2;border-right:1.2mm solid #B91C1C;border-radius:2mm;padding:1mm 3mm;font-size:10.5pt;font-weight:700;line-height:1.6}
.cl{display:grid;gap:2mm}.cl div{border:.4mm dashed #B91C1C;border-radius:2mm;text-align:center;height:17mm}.cl b{color:#B91C1C;font-size:12pt}
.gx{display:inline-block;width:9mm;height:8mm;border:.4mm solid #B91C1C;border-radius:1.5mm;vertical-align:middle;margin:0 .5mm}
.gp{gap:0}
.pair{display:inline-flex;gap:1.5mm;border:.4mm solid #CBD5E1;border-radius:2.5mm;padding:0 2mm}.op{padding:0 2mm}
.fx{text-align:center;background:#FFFBEB;border-radius:2mm}
.trc{display:flex;align-items:flex-end;justify-content:space-around;border-bottom:.4mm solid #94A3B8;font-family:Naskh;line-height:1.25;padding:0 2mm}
.mdl{color:#0f172a}.gh{color:#B6C0CE}
.me{display:flex;justify-content:space-around;font-size:9.5pt;font-weight:700;color:#475569}
.sg{display:flex;justify-content:space-between;font-size:9.5pt;font-weight:700;color:#334155;padding:0 2mm}
.ft{text-align:center;font-size:8pt;color:#64748B;border-top:.3mm solid #CBD5E1;padding-top:1mm}
/* البطاقات */
.card{width:1080px;height:1350px;box-sizing:border-box;padding:30px 38px;display:flex;flex-direction:column;gap:16px;background:linear-gradient(170deg,var(--l) 0%,#fff 55%,var(--l) 100%);position:relative}
.card::before{content:'';position:absolute;inset:12px;border:6px dotted var(--c);border-radius:40px;opacity:.35;pointer-events:none}
.ctop{display:flex;align-items:center;justify-content:space-between;background:var(--c);color:#fff;border-radius:34px;padding:12px 28px;box-shadow:0 8px 0 rgba(0,0,0,.12)}
.cg{font-size:46px;font-weight:900;line-height:1.2}.cs{font-size:25px;font-weight:700;opacity:.95}
.cl2{background:#fff;color:var(--c);border-radius:24px;padding:4px 22px;font-size:30px;font-weight:900;text-align:center;line-height:1.3}.cl2 small{display:block;font-size:19px;color:#475569}
.cin{text-align:center;font-size:29px;font-weight:700;color:#334155}.cin b{color:var(--c)}
.cb{flex:1;background:#fff;border:5px solid var(--t);border-radius:30px;display:flex;flex-direction:column;overflow:hidden;min-height:0}
.cbh{background:var(--t);color:#fff;font-size:30px;font-weight:900;padding:4px 22px}.cbh span{font-size:23px;font-weight:700;opacity:.95;margin-right:10px}
.cbb{flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:10px 22px}
.card .pa{background:none;line-height:1.9}
.card .ru{font-size:24px;border-right-width:8px}
.card .cp{border-width:3px;border-radius:16px;padding:0 14px}.card .gx{width:48px;height:44px;border-width:3px;border-radius:10px}
.card .pair{border-width:3px;border-radius:16px}
.card .wr{gap:12px 18px}
.cft{background:#1E293B;color:#fff;border-radius:26px;padding:12px 24px;font-size:28px;text-align:center;font-weight:700}.cft span{color:#F59E0B}`;

(async () => {
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  let pn = 7;
  const pages = [guide1, guide2, ...DIAG.map((d, i) => diag(d, LEVELS[i], 3 + i)), reg];
  for (const [k, fn, D] of [['R', readSheet, R], ['S', spellSheet, S], ['W', writeSheet, W]])
    LEVELS.forEach((L, i) => D[i].forEach((d, w) => pages.push(sheet(k, fn, d, L, w, pn++))));
  pages.push(appx([0, 1], pn++), appx([2], pn++));
  const html = b => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap" rel="stylesheet"><style>${STY}</style></head><body>${b}</body></html>`;
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(html(pages.join('')), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.pg')].map((g, i) => {
    const r = g.getBoundingClientRect();
    const bad = g.scrollHeight > g.clientHeight + 1 || [...g.querySelectorAll('.dy,.bx')].some(e => { const q = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const z = x.getBoundingClientRect(); return z.height && z.bottom > q.bottom + 1; }); });
    return bad ? i + 1 : 0; }).filter(Boolean));
  if (over.length) console.log('OVERFLOW pages', over.join(' '));
  await p.pdf({ path: path.join(out, 'remedial-plan.pdf'), width: '210mm', height: '297mm', printBackground: true });
  // صور معاينة لبعض الصفحات
  const pgs = await p.$$('.pg');
  for (const i of (process.env.PREVIEW || '').split(',').filter(Boolean).map(Number)) await pgs[i - 1].screenshot({ path: path.join(out, `page-${i}.png`) });
  console.log('pages', pages.length);

  const cp = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const cards = LEVELS.flatMap(L => [0, 1, 2, 3].map(w => card(L, w)));
  await cp.setContent(html(cards.join('')), { waitUntil: 'networkidle' });
  await cp.evaluate(() => document.fonts.ready);
  const co = await cp.evaluate(() => [...document.querySelectorAll('.card')].map((cd, i) => [...cd.querySelectorAll('.cb')].some(e => { const q = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const z = x.getBoundingClientRect(); return z.height && (z.bottom > q.bottom + 1 || z.left < q.left - 1); }); }) ? i + 1 : 0).filter(Boolean));
  if (co.length) console.log('OVERFLOW cards', co.join(' '));
  const els = await cp.$$('.card');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(out, `card-L${Math.floor(i / 4) + 1}-W${i % 4 + 1}.png`) });
  await b.close();
  console.log('cards', els.length);
})();
