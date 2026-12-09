// «البطل الحقيقي» — المستوى ١: اقرأ الخريطة (السلامة في ألعاب الإنترنت) لكروب نجوم البراعم
// التشغيل: node daily-cards/game.js → daily-cards/out/game1-grade{2..6}.png و game1-ans-grade{2..6}.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const SH = [ // [عبارة، آمن؟]
  ['أُخبرُ أبي أو أمّي إذا أزعجني أحدٌ في اللعبة.', 1],
  ['أُعطي كلمةَ سرّي لصديقٍ تعرّفتُ عليه في اللعبة.', 0],
  ['أُرسلُ صورتي لمن يطلبُها منّي.', 0],
  ['ألعبُ في الوقتِ الذي اتّفقتُ عليه مع أهلي.', 1],
  ['أضغطُ على رابطٍ يَعِدُني بهدايا مجّانيّة.', 0],
  ['أحظرُ الشخصَ المزعجَ وأُبلِغُ عنه.', 1],
];

const G = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316',
    story: 'كانَ سامي يلعبُ على الحاسوب. كتبَ لهُ لاعبٌ غريب: «أعطِني كلمةَ سرِّكَ وأُعطيكَ هديّة!». <mark>لم يُعطِهِ سامي كلمةَ السرّ</mark>، وأخبرَ أباه.',
    qs: [['مَن كتبَ لسامي؟', 'لاعبٌ غريب.'], ['ماذا فعلَ سامي؟', 'لم يُعطِهِ كلمةَ السرّ، وأخبرَ أباه.']],
    qhint: 'أقرأُ السؤالَ، وأضعُ خطّاً تحتَ كلمةِ السؤال، ثمّ أُجيب.',
    sh: [0, 1, 3, 4],
    chat: 'مرحباً! أنا <u>صديقُك</u>. أعطِني <u>كلمةَ سرِّك</u> وأُعطيكَ <u>سيفاً ذهبيّاً مجّاناً</u>!',
    chatTask: 'أضعُ دائرةً حولَ كلمتينِ تدلّانِ على الخدعة.',
    clues: 'أنا صديقُك (وهو غريب) · كلمةَ سرِّك · سيفاً ذهبيّاً مجّاناً',
    reply: { type: 'fill', t: 'لا، لن ____ كلمةَ سرّي، وسأُخبرُ ____.', a: 'لا، لن أُعطيَكَ كلمةَ سرّي، وسأُخبرُ أبي (أو أمّي).' } },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A',
    story: 'كانَ سامي يبني بيتاً في لعبةِ المكعّبات. فجأةً كتبَ لهُ لاعبٌ اسمُه «ملكُ الذهب»: «أعطِني كلمةَ سرِّكَ، وسأُعطيكَ ألفَ قطعةٍ ذهبيّة!». فكّرَ سامي قليلاً، ثمّ قال: <mark>لا أُعطي كلمةَ سرّي لأحد</mark>. وأغلقَ الدردشةَ وأخبرَ أباه.',
    qs: [['ماذا كانَ سامي يبني في اللعبة؟', 'كانَ يبني بيتاً.'], ['لماذا طلبَ الغريبُ كلمةَ السرّ في رأيك؟', 'ليسرقَ حسابَ سامي وما فيه.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    sh: [0, 1, 2, 3, 4],
    chat: 'هيّا <u>بسرعة</u>! أعطِني <u>كلمةَ سرِّك</u>، وسأُعطيكَ ١٠٠٠ قطعةٍ <u>مجّاناً</u>. <u>لا تُخبرْ أحداً</u>!',
    chatTask: 'أضعُ دائرةً حولَ ثلاثِ علاماتٍ للخدعة.',
    clues: 'بسرعة · كلمةَ سرِّك · مجّاناً · لا تُخبرْ أحداً (أيُّ ثلاثٍ منها)',
    reply: { type: 'fill', t: 'لا، شكراً. أنا لا ____ كلمةَ سرّي لأحد، وسأُخبرُ ____ بما حدث.', a: 'لا، شكراً. أنا لا أُعطي كلمةَ سرّي لأحد، وسأُخبرُ أهلي بما حدث.' } },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB',
    story: 'كانت زينبُ تلعبُ لعبتَها المفضّلة، فوصلتها رسالةٌ من لاعبٍ لا تعرفُه: «مبروك! ربحتِ ٥٠٠٠ قطعةٍ ذهبيّة. اضغطي على هذا الرابط واكتبي كلمةَ سرِّكِ لتستلميها». سألت زينبُ نفسَها: لماذا يُعطيني غريبٌ جائزةً لم أشاركْ في مسابقتها؟ <mark>لم تضغطْ على الرابط</mark>، وحظرتِ اللاعبَ وأبلغتْ عنه.',
    qs: [['ماذا طلبَ الغريبُ من زينب؟', 'أن تضغطَ على الرابطِ وتكتبَ كلمةَ سرِّها.'], ['ما السؤالُ الذي كشفَ لزينبَ الخدعة؟', 'لماذا يُعطيني غريبٌ جائزةً لم أشاركْ في مسابقتها؟']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    sh: [0, 1, 2, 3, 4, 5],
    chat: '<u>مبروك</u>! ربحتَ <u>جائزةً كبيرة</u>! اضغطْ على <u>الرابط</u> واكتبْ <u>كلمةَ سرِّك</u> خلالَ <u>دقيقةٍ واحدة</u>!',
    chatTask: 'أضعُ دائرةً حولَ أربعِ علاماتٍ للخدعة.',
    clues: 'مبروك/جائزة لم أشاركْ فيها · الرابط · كلمةَ سرِّك · خلالَ دقيقةٍ واحدة (الاستعجال)',
    reply: { type: 'lines', t: 'أكتبُ ردّاً ذكيّاً على الغريب في جملتين.', a: 'مثال: لا، لن أضغطَ على الرابط ولن أُعطيكَ كلمةَ سرّي. سأحظرُك وأُخبرُ أهلي.' } },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA',
    story: 'في عالمِ المكعّبات، تعرّفَ حسنٌ على لاعبٍ ماهرٍ ساعدَه في بناءِ قلعته. بعدَ أيّامٍ كتبَ له اللاعب: «نحنُ أصدقاءُ الآن، أرسلْ لي صورتَك واسمَ مدرستِك، ولا تُخبرْ أهلَك فهذا سرٌّ بيننا». شعرَ حسنٌ بالقلق؛ فالصديقُ الحقيقيُّ لا يطلبُ منه أن يُخفيَ شيئاً عن أهله. <mark>الأسرارُ التي تُخيفُنا يجبُ أن نُخبرَ بها الكبار</mark>.',
    qs: [['ماذا طلبَ اللاعبُ من حسن؟', 'صورتَه واسمَ مدرستِه، وألّا يُخبرَ أهلَه.'], ['لماذا ساعدَ اللاعبُ حسناً في البداية برأيك؟', 'ليكسبَ ثقتَه، ثمّ يطلبَ منه ما يريد.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    sh: [0, 1, 2, 3, 4, 5],
    chat: 'أنتَ <u>أفضلُ صديقٍ</u> لي! أرسلْ <u>صورتَك</u> و<u>اسمَ مدرستِك</u>، وسأُهديكَ <u>سِكناً نادراً</u>… لكنْ <u>هذا سرٌّ بيننا</u>!',
    chatTask: 'أضعُ دائرةً حولَ خمسِ علاماتٍ للخدعة.',
    clues: 'أفضلُ صديق (من غريب) · صورتَك · اسمَ مدرستِك · سِكناً نادراً (إغراء) · هذا سرٌّ بيننا',
    reply: { type: 'lines', t: 'أكتبُ ما سأفعلُه لو كنتُ مكانَ حسن، في ثلاثِ خطوات.', a: 'مثال: لا أُرسلُ صورتي ولا اسمَ مدرستي، أحظرُ اللاعبَ وأُبلغُ عنه، ثمّ أُخبرُ أهلي فوراً.' } },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777',
    story: 'يقضي عليٌّ ساعاتٍ في ألعابِ الإنترنت، وقد تعلّمَ أنّ المحتالَ لا يبدأُ بالطلب، بل يبدأُ بالمديح والهدايا حتّى يكسبَ الثقة، ثمّ يستعجلُ ضحيّتَه كي لا تفكّر، ويطلبُ منها الكتمانَ كي لا تستشيرَ أحداً. لذلك وضعَ عليٌّ لنفسِه قاعدةً ذهبيّة: <mark>كلُّ طلبٍ مستعجلٍ وسرّيٍّ من غريبٍ هو خطرٌ حتّى يثبتَ العكس</mark>.',
    qs: [['اذكرْ ثلاثَ خطواتٍ يتّبعُها المحتالُ بحسبِ النصّ.', 'يمدحُ ويُهدي ليكسبَ الثقة، ثمّ يستعجل، ثمّ يطلبُ الكتمان.'], ['لماذا يطلبُ المحتالُ الكتمانَ برأيك؟', 'كي لا تستشيرَ الضحيّةُ أحداً فيكشفَ الخدعة.']],
    qhint: 'أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ عنه بجملةٍ تامّة.',
    sh: [0, 1, 2, 3, 4, 5],
    chat: 'أنتَ <u>أمهرُ لاعبٍ</u> رأيتُه! سأُعطيكَ <u>هديّةً</u> لم يأخذْها أحد. فقط <u>بسرعة</u> أرسلْ <u>رقمَ هاتفِ أبيك</u> و<u>الرمزَ</u> الذي يصلُه… <u>ولا تُخبرْه</u>!',
    chatTask: 'أُطابقُ الرسالةَ بخطواتِ المحتالِ الثلاث، وأضعُ دائرةً حولَ كلِّ علامة.',
    clues: 'المديح: أمهرُ لاعب · الهديّة · الاستعجال: بسرعة · الطلب: رقمُ الهاتف والرمز · الكتمان: لا تُخبرْه',
    reply: { type: 'lines', t: 'أكتبُ رسالةً قصيرةً لأخي الصغير أُحذّرُه فيها من هذه الخدعة.', a: 'مثال: يا أخي، إذا مدحَك غريبٌ ووعدَك بهديّة وطلبَ منك شيئاً بسرعةٍ وسرّاً، فلا تُجبْه، وأخبرْني أو أخبرْ أبي فوراً.' } },
];

// شخصيّة مكعّبة أصليّة
const hero = (c, s = 150) => `<svg viewBox="0 0 60 80" width="${s}" height="${s * 4 / 3}"><rect x="15" y="2" width="30" height="26" rx="4" fill="#FDE68A" stroke="#0f172a" stroke-width="2.5"/><rect x="22" y="12" width="5" height="6" fill="#0f172a"/><rect x="33" y="12" width="5" height="6" fill="#0f172a"/><path d="M24 22 h12" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/><rect x="12" y="30" width="36" height="28" rx="3" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="2" y="30" width="10" height="24" rx="3" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="48" y="30" width="10" height="24" rx="3" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="14" y="58" width="15" height="20" rx="2" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="31" y="58" width="15" height="20" rx="2" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><path d="M24 38 l6 6 l10 -10" fill="none" stroke="#fff" stroke-width="3"/></svg>`;
const quest = (no, icon, t, body) => `<div class="q"><div class="qh"><span class="qi">${icon}</span><span class="qt">المهمّة ${no}: ${t}</span><span class="xp">+٢٥ XP</span></div><div class="qb">${body}</div></div>`;
const line = () => '<div class="ln"></div>';

function card(g) {
  const qs = g.qs.map(([q], i) => `<div class="cq"><b>${['١', '٢'][i]}.</b> ${q}</div>${line()}${g.n >= 4 ? line() : ''}`).join('');
  const sh = g.sh.map(i => `<div class="sr"><span class="st">${SH[i][0]}</span><span class="bx">✅</span><span class="bx">⛔</span></div>`).join('');
  const reply = g.reply.type === 'fill' ? `<div class="rf">${g.reply.t.replace(/____/g, '<span class="bl"></span>')}</div>` : `<div class="rt">${g.reply.t}</div>${line()}${line()}${g.n >= 5 ? line() : ''}`;
  return `<div class="card" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c, 92)}</div><div class="hm"><div class="gt">البطلُ الحقيقي</div><div class="lv">المستوى ١ · اقرأ الخريطة 🗺️</div><div class="bar"><div></div><span>٠ / ١٠٠ XP</span></div></div><div class="gr">${g.name}</div></div>
  ${quest('١', '📜', 'اقرأ القصّة بصوتٍ عالٍ', `<div class="story">${g.story}</div><div class="hint">🎯 ${g.qhint}</div>${qs}`)}
  ${quest('٢', '🛡️', 'درعُ الأمان: آمنٌ ✅ أم خطرٌ ⛔؟', `<div class="hint">أضعُ علامةً في المربّعِ الصحيح.</div>${sh}`)}
  ${quest('٣', '🕵️', 'كاشفُ الخدع', `<div class="chat"><div class="nm">GoldKing99 👑</div><div class="msg">${g.chat.replace(/<\/?u>/g, '')}</div></div><div class="hint">${g.chatTask}</div>`)}
  ${quest('٤', '✍️', 'ردُّ البطل', reply)}
  <div class="ft">🏆 أنهيتَ المهمّاتِ الأربع؟ <b>ارتقيتَ إلى المستوى ٢!</b> · البطلُ الحقيقيُّ يحمي نفسَه وأصدقاءَه</div>
</div>`;
}

function ansCard(g) {
  const sh = g.sh.map(i => `${SH[i][0]} ← <b>${SH[i][1] ? 'آمن ✅' : 'خطر ⛔'}</b>`).join('<br>');
  const row = (t, b, f = 1) => `<div class="ar" style="flex:${f}"><div class="at">${t}</div><div class="ab"><div>${b}</div></div></div>`;
  return `<div class="card ans" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c, 92)}</div><div class="hm"><div class="gt">حلولُ المستوى ١</div><div class="lv">قارنْ إجاباتِك يا بطل</div></div><div class="gr">${g.name}</div></div>
  ${row('📜 أسئلةُ القصّة', g.qs.map(([q, a]) => `${q}<br><b>${a}</b>`).join('<br>'), 1.3)}
  ${row('🛡️ درعُ الأمان', sh, 1.6)}
  ${row('🕵️ علاماتُ الخدعة', `<b>${g.clues}</b>`)}
  ${row('✍️ ردُّ البطل', `<b>${g.reply.a}</b>`)}
  <div class="ft">القاعدةُ الذهبيّة: <b>لا أُعطي كلمةَ سرّي ولا صورتي ولا معلوماتي لغريب… وأُخبرُ أهلي دائماً</b></div>
</div>`;
}

(async () => {
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');
  body{margin:0;font-family:Cairo}
  .card{width:1080px;height:auto;box-sizing:border-box;padding:28px 34px;display:flex;flex-direction:column;gap:16px;position:relative;overflow:hidden;
    background-color:#0b1530;background-image:linear-gradient(rgba(255,255,255,.04) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.04) 2px,transparent 2px);background-size:54px 54px}
  .hud{display:flex;align-items:center;gap:18px;background:linear-gradient(120deg,#111c3d,#1e2b5a);border:4px solid var(--c);border-radius:26px;padding:10px 22px;box-shadow:0 0 0 4px #0b1530,0 0 30px color-mix(in srgb,var(--c) 60%,transparent)}
  .av{background:#fff;border-radius:20px;padding:6px 10px;border:4px solid #0f172a}
  .hm{flex:1;color:#fff}
  .gt{font-size:58px;font-weight:900;line-height:1.1;text-shadow:4px 4px 0 var(--c)}
  .lv{font-size:28px;font-weight:800;color:#FDE68A}
  .bar{position:relative;height:30px;background:#0b1530;border:3px solid #fff;border-radius:16px;margin-top:6px;overflow:hidden}
  .bar div{position:absolute;inset:0 auto 0 0;width:8%;background:linear-gradient(90deg,#22C55E,#86EFAC)}
  .bar span{position:relative;display:block;text-align:center;font-size:20px;font-weight:900;line-height:24px}
  .gr{background:var(--c);color:#fff;font-weight:900;font-size:30px;border-radius:18px;padding:4px 20px;white-space:nowrap;border:3px solid #fff}
  .q{background:#fff;border-radius:24px;overflow:hidden;border:4px solid var(--c);box-shadow:6px 6px 0 #000;display:flex;flex-direction:column}
  .qh{display:flex;align-items:center;gap:12px;background:#0f172a;color:#fff;padding:4px 18px}
  .qi{font-size:34px}
  .qt{flex:1;font-size:30px;font-weight:900}
  .xp{background:#22C55E;color:#052e16;font-weight:900;font-size:22px;border-radius:12px;padding:0 12px;direction:ltr}
  .qb{padding:8px 22px 12px;display:flex;flex-direction:column;gap:6px;flex:1;justify-content:center}
  .story{font-size:29px;font-weight:700;line-height:1.85;color:#0f172a;text-align:justify}
  .story mark{background:#FEF08A;border-radius:8px;padding:0 4px}
  .hint{font-size:23px;font-weight:800;color:#B45309}
  .cq{font-size:27px;font-weight:800;color:#0f172a}
  .cq b{color:var(--c)}
  .ln{height:46px;border-bottom:3px dashed #94A3B8}
  .sr{display:flex;align-items:center;gap:12px;font-size:26px;font-weight:700;color:#0f172a;border-bottom:2px dotted #E2E8F0;padding:2px 0}
  .st{flex:1}
  .bx{width:74px;height:46px;border:3px solid #94A3B8;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;opacity:.75}
  .chat{background:#1e293b;border-radius:20px;padding:10px 18px;border-right:10px solid #EF4444}
  .nm{font-size:22px;font-weight:900;color:#FCA5A5;direction:ltr;text-align:right}
  .msg{font-size:31px;font-weight:800;color:#fff;line-height:1.7}
  .rf{font-size:31px;font-weight:800;color:#0f172a;line-height:2.1}
  .rt{font-size:26px;font-weight:800;color:#0f172a}
  .bl{display:inline-block;width:190px;height:42px;border-bottom:4px dashed var(--c);vertical-align:middle;margin:0 6px}
  .ft{background:var(--c);color:#fff;border-radius:20px;padding:10px 22px;font-size:26px;text-align:center;font-weight:700;border:3px solid #fff;line-height:1.6}
  .ft b{color:#FEF08A}
  .ar{min-height:200px}
  .ar{background:#fff;border:4px solid var(--c);border-radius:24px;overflow:hidden;display:flex;flex-direction:column;min-height:0;box-shadow:6px 6px 0 #000}
  .at{background:#0f172a;color:#fff;font-size:28px;font-weight:900;padding:4px 20px}
  .ab{flex:1;display:flex;flex-direction:column;justify-content:center;padding:6px 22px;font-size:26px;font-weight:700;color:#0f172a;line-height:1.65}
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
