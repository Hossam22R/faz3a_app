// «مغامرةُ المكعّبات» — المستوى ١: لغةُ الألعاب مادّةً للقراءة والإملاء (كروب نجوم البراعم)
// التشغيل: node daily-cards/game.js → daily-cards/out/game1-grade{2..6}.png و game1-ans-grade{2..6}.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const G = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316', size: 6,
    story: 'دخلَ سامي عالمَ المكعّبات. حفرَ في المنجمِ فوجدَ جوهرةً زرقاء، وأخذَ سيفاً ودرعاً، ثمّ بنى قلعةً كبيرةً ووضعَ فيها الكنز. <mark>تعبتْ عيناه</mark>، فحفظَ اللعبةَ وخرجَ يلعبُ الكرةَ مع أصدقائه.',
    qs: [['ماذا وجدَ سامي في المنجم؟', 'وجدَ جوهرةً زرقاء.'], ['ماذا فعلَ سامي عندما تعبتْ عيناه؟', 'حفظَ اللعبةَ وخرجَ يلعبُ الكرةَ مع أصدقائه.']],
    qhint: 'أقرأُ السؤالَ، وأضعُ خطّاً تحتَ كلمةِ السؤال، ثمّ أُجيب.',
    words: ['كنز', 'سيف', 'درع', 'بطل', 'قلعة'],
    craft: [['ط', 'ل', 'ب', 'بطل'], ['ع', 'ر', 'د', 'درع'], ['ف', 'س', 'ي', 'سيف']],
    sp: { title: 'ة أم ه؟', hint: 'أختارُ المكعّبَ الصحيحَ وأكتبُ الكلمة.', type: 'pick', items: [['قلعة', 'قلعه'], ['جوهره', 'جوهرة'], ['انتباه', 'انتباة'], ['خريطة', 'خريطه']], ans: ['قلعة', 'جوهرة', 'انتباه', 'خريطة'] } },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A', size: 7,
    story: 'في عالمِ المكعّبات، كوّنَ سامي فريقاً مع زينبَ وحسن. رسموا خريطة، وبنَوا جسراً فوقَ النهر، ثمّ حفروا منجماً فوجدوا كنزاً ودرعاً لامعاً. قالت زينب: <mark>نجحنا لأنّنا عملنا معاً</mark>. ولمّا صارَ شريطُ الطاقةِ أحمر، أغلقوا اللعبةَ وخرجوا إلى الحديقة.',
    qs: [['ماذا بنى الفريقُ فوقَ النهر؟', 'بنى جسراً.'], ['لماذا نجحَ الفريقُ كما قالت زينب؟', 'لأنّهم عملوا معاً.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    words: ['جسر', 'فريق', 'منجم', 'خريطة', 'درع', 'كنز'],
    craft: [['م', 'ج', 'ن', 'م', 'منجم'], ['ق', 'ر', 'ف', 'ي', 'فريق'], ['ر', 'س', 'ج', 'جسر']],
    sp: { title: 'اللامُ الشمسيّةُ والقمريّة', hint: 'أضعُ كلَّ كلمةٍ في صندوقِها: هل أنطقُ اللامَ أم لا؟', type: 'sort', items: ['الدرع', 'الكنز', 'السيف', 'القلعة', 'النهر', 'الفريق'], boxes: ['☀️ شمسيّة (لا تُنطَق)', '🌙 قمريّة (تُنطَق)'], ans: ['شمسيّة: الدرع، السيف، النهر', 'قمريّة: الكنز، القلعة، الفريق'] } },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB', size: 7,
    story: 'تلقّتْ زينبُ مهمّةً جديدة: أن تجدَ جوهرةً نادرةً مخبّأةً في قلعةٍ قديمة. فتحتِ الخريطة، وجمعتْ فريقَها، وانطلقوا. كانَ في الطريقِ نهرٌ من الحمم، فبنَوا فوقَه جسراً من المكعّبات، ووصلوا إلى الجوهرة! نظرتْ زينبُ إلى الساعة، فعرفتْ أنّ <mark>طاقتَها الحقيقيّةَ تحتاجُ إلى نومٍ وطعامٍ ولعبٍ في الهواء</mark>، فحفظتِ اللعبةَ وأغلقتْها.',
    qs: [['ما المهمّةُ التي تلقّتْها زينب؟', 'أن تجدَ جوهرةً نادرةً مخبّأةً في قلعةٍ قديمة.'], ['كيف عبرَ الفريقُ نهرَ الحمم؟', 'بنَوا فوقَه جسراً من المكعّبات.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    words: ['جوهرة', 'قلعة', 'طاقة', 'مهمة', 'فريق', 'جسر'],
    craft: [['ة', 'ل', 'ق', 'ع', 'قلعة'], ['ق', 'ا', 'ط', 'ة', 'طاقة'], ['ر', 'ج', 'ة', 'و', 'ه', 'جوهرة']],
    sp: { title: 'ة أم ه أم ت؟', hint: 'أُكملُ كلَّ كلمةٍ بالحرفِ المناسب.', type: 'fill', items: ['قلعـ_', 'انتبا_', 'بيـ_', 'جوهر_', 'ميا_', 'صو_'], ans: ['قلعة', 'انتباه', 'بيت', 'جوهرة', 'مياه', 'صوت'] } },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA', size: 8,
    story: 'انطلقَ حسنٌ في مغامرةٍ لاستكشافِ كهفٍ عميقٍ في عالمِ المكعّبات. أشعلَ المشاعلَ على الجدرانِ كي لا يضلَّ طريقَه، وأنقذَ صديقَه من فخٍّ خطير، ثمّ وجدا معاً جوهرةً تلمع، فأحرزَ الفريقُ ألفَ نقطة! لكنّ حسناً لاحظَ أنّ عينيه تؤلمانه، وأنّ الليلَ قد انتصف، فقال: <mark>البطلُ الذكيُّ يعرفُ متى يتوقّف</mark>. ونامَ ليستيقظَ نشيطاً.',
    qs: [['لماذا أشعلَ حسنٌ المشاعلَ على الجدران؟', 'كي لا يضلَّ طريقَه في الكهف.'], ['ماذا قصدَ حسنٌ بقوله: «البطلُ الذكيُّ يعرفُ متى يتوقّف»؟', 'أنّ البطلَ يتركُ اللعبَ في الوقتِ المناسب ليرتاحَ وينام.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    words: ['استكشاف', 'مغامرة', 'كهف', 'جوهرة', 'فريق', 'طاقة'],
    craft: [['ف', 'ه', 'ك', 'كهف'], ['ة', 'ر', 'م', 'غ', 'ا', 'م', 'مغامرة'], ['ش', 'ا', 'ت', 'ك', 'س', 'ف', 'ا', 'استكشاف']],
    sp: { title: 'همزةُ القطعِ أم الوصل؟', hint: 'أضعُ دائرةً حولَ الكتابةِ الصحيحة.', type: 'pick', items: [['انطلقَ', 'إنطلقَ'], ['انقذَ', 'أنقذَ'], ['إستكشفَ', 'استكشفَ'], ['أحرزَ', 'احرزَ'], ['انتصرَ', 'إنتصرَ'], ['اطلقَ', 'أطلقَ']], ans: ['انطلقَ (وصل)', 'أنقذَ (قطع)', 'استكشفَ (وصل)', 'أحرزَ (قطع)', 'انتصرَ (وصل)', 'أطلقَ (قطع)'] } },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777', size: 8,
    story: 'اختارَ الفريقُ عليّاً قائداً، فوضعَ خطّةً ذكيّة: فريقٌ يحفرُ المنجم، وفريقٌ يبني السور، وفريقٌ يحرسُ الكنز. وكانَ يسألُ كلَّ لاعبٍ عن رأيه قبلَ أن يقرّر، فنالَ الفريقُ المكافأةَ الكبرى. وفي آخرِ الجولة، نظرَ عليٌّ إلى مؤشّرِ الطاقةِ في اللعبة، ثمّ إلى الساعة، وقال: <mark>القائدُ الحقيقيُّ يقودُ وقتَه قبلَ أن يقودَ فريقَه</mark>. وأغلقَ الجهازَ وذهبَ يراجعُ دروسَه.',
    qs: [['كيف قسّمَ عليٌّ الفريق؟', 'فريقٌ يحفرُ المنجم، وفريقٌ يبني السور، وفريقٌ يحرسُ الكنز.'], ['ما معنى: «يقودُ وقتَه قبلَ أن يقودَ فريقَه»؟', 'أن يتحكّمَ في وقتِه، فلا تتحكّمُ اللعبةُ فيه.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    words: ['قائد', 'مؤشر', 'خطة', 'فريق', 'مكافأة', 'منجم'],
    craft: [['د', 'ئ', 'ق', 'ا', 'قائد'], ['ة', 'ط', 'خ', 'خطة'], ['أ', 'ك', 'ة', 'ا', 'ف', 'م', 'مكافأة']],
    sp: { title: 'الهمزةُ المتوسّطة', hint: 'أضعُ دائرةً حولَ الكتابةِ الصحيحة، وأذكرُ السبب.', type: 'pick', items: [['مئشّر', 'مؤشّر', 'مأشّر'], ['رأيس', 'رئيس', 'رؤيس'], ['سؤال', 'سئال', 'سأال'], ['المكافئة', 'المكافأة', 'المكافؤة'], ['فأة', 'فؤة', 'فئة']], ans: ['مؤشّر (ضمّة قبلها)', 'رئيس (الهمزةُ مكسورة)', 'سؤال (ضمّة قبلها)', 'المكافأة (فتحة)', 'فئة (كسرة قبلها)'] } },
];

// تحدّي اللسان: جملةٌ صعبةٌ تُقرأ وتُتهجّى كلمتُها الملوّنة، وتُرسَلُ بصمةً صوتيّة
const TW = {
  2: { s: 'ظَهَرَ ظِلُّ الضِّفْدِعِ الضَّخْمِ خَلْفَ <u>الصَّخْرَةِ</u> الذَّهَبِيَّةِ.', w: 'الصَّخْرَة',
       sp: 'ألِف، لامٌ شمسيّة (لا تُنطَق)، صادٌ مفتوحةٌ مشدّدة، خاءٌ ساكنة، راءٌ مفتوحة، تاءٌ مربوطة' },
  3: { s: 'ذَهَبَ ذِئْبٌ ذَكِيٌّ إِلى <u>ذِرْوَةِ</u> الجَبَلِ لِيَأْخُذَ ذَهَبَ الكَنْزِ.', w: 'ذِرْوَة',
       sp: 'ذالٌ مكسورة، راءٌ ساكنة، واوٌ مفتوحة، تاءٌ مربوطة' },
  4: { s: 'ثَلاثَةُ <u>ثَعالِبَ</u> ثَقيلَةٍ ثَقَبَتْ ثَلاثَةَ جُدْرانٍ في قَلْعَةِ الثَّلْجِ.', w: 'ثَعالِب',
       sp: 'ثاءٌ مفتوحة، عينٌ مفتوحة، ألِف، لامٌ مكسورة، باء' },
  5: { s: 'قَفَزَ القائِدُ فَوْقَ قُضْبانِ القِطارِ في قَلْبِ القَلْعَةِ، فَالْتَقَطَ قِطْعَةَ الياقوتِ <u>القُرْمُزِيَّةَ</u>.', w: 'القُرْمُزِيَّة',
       sp: 'ألِف، لامٌ قمريّةٌ ساكنة، قافٌ مضمومة، راءٌ ساكنة، ميمٌ مضمومة، زايٌ مكسورة، ياءٌ مفتوحةٌ مشدّدة، تاءٌ مربوطة' },
  6: { s: 'اِسْتَطاعَ المُسْتَكْشِفونَ المُتَسابِقونَ أَنْ يَسْتَخْرِجوا الجَواهِرَ <u>المُتَلَأْلِئَةَ</u> مِنْ مُسْتَوْدَعاتِ المَنْجَمِ المُظْلِمِ.', w: 'المُتَلَأْلِئَة',
       sp: 'ألِف، لامٌ قمريّةٌ ساكنة، ميمٌ مضمومة، تاءٌ مفتوحة، لامٌ مفتوحة، همزةٌ ساكنةٌ على الألف، لامٌ مكسورة، همزةٌ مفتوحةٌ على النبرة، تاءٌ مربوطة' },
};
G.forEach(g => (g.tw = TW[g.n]));

// شبكةُ المنجم: كلماتٌ أفقيّة (من اليمين) وعموديّة (من الأعلى)
function grid(words, N, seed) {
  let s = seed;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let tries = 0; tries < 500; tries++) {
    const g = Array.from({ length: N }, () => Array(N).fill(''));
    let ok = true;
    for (const w of words) {
      const L = [...w]; let placed = false;
      for (let t = 0; t < 300 && !placed; t++) {
        const dir = rnd() < 0.55 ? 'h' : 'v';
        const r = Math.floor(rnd() * (dir === 'h' ? N : N - L.length + 1)), c = Math.floor(rnd() * (dir === 'h' ? N - L.length + 1 : N));
        if (r < 0 || c < 0) continue;
        const cells = L.map((ch, i) => dir === 'h' ? [r, c + i] : [r + i, c]);
        if (cells.every(([y, x], i) => g[y][x] === '' || g[y][x] === L[i])) { cells.forEach(([y, x], i) => (g[y][x] = L[i])); placed = true; }
      }
      if (!placed) { ok = false; break; }
    }
    if (!ok) { s += 7; continue; }
    const A = 'ابتثجحخدذرزسشصضطظعغفقكلمنهويةء';
    return g.map(row => row.map(ch => ch || A[Math.floor(rnd() * A.length)]));
  }
  throw new Error('grid failed');
}

// شخصيّة مكعّبة أصليّة تحملُ معولاً
const hero = (c, s = 92) => `<svg viewBox="0 0 70 80" width="${s}" height="${s * 8 / 7}"><rect x="15" y="2" width="30" height="26" rx="3" fill="#FDE68A" stroke="#0f172a" stroke-width="2.5"/><rect x="21" y="12" width="6" height="6" fill="#0f172a"/><rect x="33" y="12" width="6" height="6" fill="#0f172a"/><rect x="25" y="21" width="10" height="3" fill="#0f172a"/><rect x="12" y="30" width="36" height="28" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="2" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="48" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="14" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="31" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><path d="M55 52 L66 22" stroke="#92400E" stroke-width="4"/><path d="M58 18 Q66 14 70 24" fill="none" stroke="#64748B" stroke-width="5" stroke-linecap="round"/></svg>`;
const quest = (no, icon, t, body, xp = '+25 XP', cls = '') => `<div class="q ${cls}"><div class="qh"><span class="qi">${icon}</span><span class="qt">${no ? `المهمّة ${no}: ` : ''}${t}</span><span class="xp">${xp}</span></div><div class="qb">${body}</div></div>`;
const line = () => '<div class="ln"></div>';
const block = ch => `<span class="bk">${ch}</span>`;

function spBody(sp) {
  if (sp.type === 'pick') return sp.items.map((o, i) => `<div class="pk"><em>${'١٢٣٤٥٦'[i]}</em>${o.map(block).join('<i>أم</i>')}</div>`).join('');
  if (sp.type === 'fill') return `<div class="fl">${sp.items.map(w => `<span class="fw">${w.replace('_', '<span class="eb"></span>')}</span>`).join('')}</div>`;
  return `<div class="pool">${sp.items.map(block).join('')}</div><div class="bxs">${sp.boxes.map(b => `<div class="sb"><b>${b}</b></div>`).join('')}</div>`;
}

function card(g) {
  const gr = grid(g.words, g.size, g.n * 101 + 17);
  const qs = g.qs.map(([q], i) => `<div class="cq"><b>${['١', '٢'][i]}.</b> ${q}</div>${line()}${g.n >= 4 ? line() : ''}`).join('');
  const mine = `<div class="mw"><div class="gd" style="grid-template-columns:repeat(${g.size},1fr)">${gr.flat().map(ch => `<span>${ch}</span>`).join('')}</div><div class="wl"><div class="hint">أبحثُ عن الكلماتِ وألوّنُها (← ↓):</div>${g.words.map(w => `<span>💎 ${w}</span>`).join('')}</div></div>`;
  const craft = g.craft.map(r => `<div class="cr"><div class="cb">${r.slice(0, -1).map(block).join('')}</div><span class="eq">⟵</span><span class="cbl"></span></div>`).join('');
  return `<div class="card" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">مغامرةُ المكعّبات</div><div class="lv">المستوى ١ · المنجمُ والقلعة ⛏️🏰</div><div class="bar"><div></div><span>0 / 100 XP</span></div></div><div class="gr">${g.name}</div></div>
  ${quest('١', '📜', 'اقرأ المغامرةَ بصوتٍ عالٍ', `<div class="story">${g.story}</div><div class="hint">🎯 ${g.qhint}</div>${qs}`)}
  ${quest('٢', '⛏️', 'منجمُ الكلمات', mine)}
  ${quest('٣', '🔨', 'طاولةُ الصناعة', `<div class="hint">أُرتّبُ المكعّباتِ لأصنعَ كلمةً من المغامرة.</div>${craft}`)}
  ${quest('٤', '✍️', `إملاءُ البطل: ${g.sp.title}`, `<div class="hint">${g.sp.hint}</div>${spBody(g.sp)}`)}
  ${quest('', '🎙️', 'تحدّي اللسان · المهمّةُ السرّيّة', `<div class="tw">${g.tw.s}</div><div class="hint">🔊 أقرأُ الجملةَ ثلاثَ مرّاتٍ بلا خطأ، ثمّ أتهجّى الكلمةَ الملوّنةَ حرفاً حرفاً مع حركاتِها، وأُرسلُها <b>بصمةً صوتيّة</b> 🎧</div>`, '+50 XP 🎁', 'bonus')}
  <div class="ft">🏆 جمعتَ 100 XP؟ <b>ارتقيتَ إلى المستوى ٢!</b> · المغامرةُ القادمة: كهفُ الألغاز 🔦</div>
</div>`;
}

function ansCard(g) {
  const row = (t, b) => `<div class="ar"><div class="at">${t}</div><div class="ab"><div>${b}</div></div></div>`;
  return `<div class="card ans" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">حلولُ المستوى ١</div><div class="lv">قارنْ إجاباتِك يا بطل</div></div><div class="gr">${g.name}</div></div>
  ${row('📜 أسئلةُ المغامرة', g.qs.map(([q, a]) => `${q}<br><b>${a}</b>`).join('<br>'))}
  ${row('⛏️ منجمُ الكلمات', `الكلماتُ: <b>${g.words.join('، ')}</b> (أفقيّاً من اليمين أو عموديّاً من الأعلى)`)}
  ${row('🔨 طاولةُ الصناعة', `<b>${g.craft.map(r => r[r.length - 1]).join('  ·  ')}</b>`)}
  ${row(`✍️ ${g.sp.title}`, `<b>${g.sp.ans.join('<br>')}</b>`)}
  ${row('🎙️ تحدّي اللسان', `تهجئةُ «<b>${g.tw.w}</b>»:<br><b>${g.tw.sp}</b>`)}
  <div class="ft">أحسنتَ يا بطل! 🌟 <b>مغامرةُ الغد: كهفُ الألغاز</b></div>
</div>`;
}

(async () => {
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');
  body{margin:0;font-family:Cairo}
  .card{width:1080px;box-sizing:border-box;padding:28px 34px;display:flex;flex-direction:column;gap:16px;position:relative;overflow:hidden;
    background-color:#14301f;background-image:linear-gradient(rgba(0,0,0,.18) 3px,transparent 3px),linear-gradient(90deg,rgba(0,0,0,.18) 3px,transparent 3px);background-size:60px 60px}
  .hud{display:flex;align-items:center;gap:18px;background:linear-gradient(120deg,#3f2a14,#6b4423);border:5px solid #0f172a;border-radius:10px;padding:10px 22px;box-shadow:inset 0 -8px 0 rgba(0,0,0,.25),6px 6px 0 #000}
  .av{background:#86EFAC;border-radius:8px;padding:6px 10px;border:4px solid #0f172a}
  .hm{flex:1;color:#fff}
  .gt{font-size:58px;font-weight:900;line-height:1.1;text-shadow:4px 4px 0 #0f172a}
  .lv{font-size:28px;font-weight:800;color:#FDE68A}
  .bar{position:relative;height:30px;background:#0f172a;border:3px solid #fff;margin-top:6px;overflow:hidden}
  .bar div{position:absolute;inset:0 auto 0 0;width:6%;background:repeating-linear-gradient(90deg,#22C55E 0 22px,#16A34A 22px 26px)}
  .bar span{position:relative;display:block;text-align:center;font-size:20px;font-weight:900;line-height:24px}
  .gr{background:var(--c);color:#fff;font-weight:900;font-size:30px;border-radius:6px;padding:4px 20px;white-space:nowrap;border:4px solid #0f172a}
  .q{background:#FFFBEB;border-radius:8px;overflow:hidden;border:5px solid #0f172a;box-shadow:6px 6px 0 #000;display:flex;flex-direction:column}
  .qh{display:flex;align-items:center;gap:12px;background:var(--c);color:#fff;padding:4px 18px;border-bottom:5px solid #0f172a}
  .qi{font-size:34px}
  .qt{flex:1;font-size:30px;font-weight:900;text-shadow:2px 2px 0 rgba(0,0,0,.3)}
  .xp{background:#22C55E;color:#052e16;font-weight:900;font-size:22px;border:3px solid #0f172a;padding:0 12px;direction:ltr}
  .qb{padding:10px 22px 14px;display:flex;flex-direction:column;gap:8px}
  .story{font-size:29px;font-weight:700;line-height:1.85;color:#0f172a;text-align:justify}
  .story mark{background:#FEF08A;border-radius:6px;padding:0 4px}
  .hint{font-size:23px;font-weight:800;color:#B45309}
  .cq{font-size:27px;font-weight:800;color:#0f172a}
  .cq b{color:var(--c)}
  .ln{height:46px;border-bottom:3px dashed #94A3B8}
  .mw{display:flex;gap:22px;align-items:center}
  .gd{display:grid;gap:4px;flex:none}
  .gd span{width:62px;height:62px;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;color:#1f2937;background:#D6D3D1;border:3px solid #57534E;box-shadow:inset -4px -4px 0 #A8A29E,inset 4px 4px 0 #F5F5F4}
  .wl{display:flex;flex-direction:column;gap:6px;flex:1}
  .wl span{font-size:29px;font-weight:900;color:#0f172a;background:#fff;border:3px solid var(--c);border-radius:8px;padding:0 14px}
  .bk{display:inline-flex;align-items:center;justify-content:center;min-width:62px;height:62px;padding:0 10px;font-size:32px;font-weight:900;color:#3f2a14;background:#FCD34D;border:4px solid #92400E;box-shadow:inset -4px -4px 0 #D97706,inset 4px 4px 0 #FEF3C7;box-sizing:border-box}
  .cr{display:flex;align-items:center;gap:16px}
  .cb{display:flex;gap:6px}
  .eq{font-size:36px;font-weight:900;color:#475569}
  .cbl{flex:1;height:58px;border:4px dashed var(--c);background:#fff;border-radius:6px}
  .pk{display:inline-flex;align-items:center;gap:8px;margin:4px 6px;background:#fff;border:3px dashed #94A3B8;border-radius:10px;padding:6px 10px}
  .pk em{font-style:normal;font-size:24px;font-weight:900;color:#fff;background:var(--c);border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center}
  .pk i{font-style:normal;font-size:22px;font-weight:800;color:#64748B}
  .qb:has(.pk){flex-direction:row;flex-wrap:wrap;justify-content:center}
  .qb:has(.pk) .hint{width:100%}
  .fl{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .fw{font-size:38px;font-weight:900;color:#0f172a;background:#fff;border:3px solid #CBD5E1;border-radius:8px;text-align:center;padding:4px}
  .eb{display:inline-block;width:52px;height:46px;border:4px dashed var(--c);vertical-align:middle;margin-right:4px;background:#FFF7ED}
  .pool{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
  .bxs{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .sb{height:150px;border:4px dashed var(--c);border-radius:8px;background:#fff;text-align:center;font-size:25px;padding-top:4px}
  .bonus{background:#1e1b4b;border-color:#FACC15}
  .bonus .qh{background:linear-gradient(90deg,#7C3AED,#DB2777)}
  .bonus .xp{background:#FACC15}
  .tw{font-size:38px;font-weight:900;line-height:2;color:#fff;text-align:center}
  .tw u{text-decoration:none;color:#0f172a;background:#FACC15;border-radius:8px;padding:0 8px}
  .bonus .hint{color:#FDE68A;text-align:center}
  .bonus .hint b{color:#fff}
  .ft{background:#0f172a;color:#fff;padding:10px 22px;font-size:26px;text-align:center;font-weight:700;border:5px solid var(--c);line-height:1.6}
  .ft b{color:#FEF08A}
  .ar{background:#FFFBEB;border:5px solid #0f172a;border-radius:8px;overflow:hidden;display:flex;flex-direction:column;box-shadow:6px 6px 0 #000}
  .at{background:var(--c);color:#fff;font-size:28px;font-weight:900;padding:4px 20px;border-bottom:4px solid #0f172a}
  .ab{padding:10px 22px;font-size:27px;font-weight:700;color:#0f172a;line-height:1.7}
  .ab b{color:#15803D;font-weight:900}
  </style></head><body>${G.map(card).join('')}${G.map(ansCard).join('')}</body></html>`;
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 2000 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.card')].flatMap((cd, ci) => [...cd.querySelectorAll('.q,.ar')].map((e, i) => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const q = x.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + 1 || q.left < r.left - 1 || q.right > r.right + 1); }) ? `${ci}:${i}` : 0; }).filter(Boolean)));
  if (over.length) console.log('OVERFLOW', over.join(' '));
  const els = await p.$$('.card');
  for (let i = 0; i < els.length; i++) {
    const g = G[i % G.length];
    await els[i].screenshot({ path: path.join(out, i < G.length ? `game1-grade${g.n}.png` : `game1-ans-grade${g.n}.png`) });
  }
  await b.close();
  console.log('cards', els.length);
})();
