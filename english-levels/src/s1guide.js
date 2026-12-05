// دليل المعلّم — المحطّة الأولى: صفحات تمهيديّة + صفحة لكلّ حصّة (٨٠) بخطوات زمنيّة وما يقوله المعلّم حرفيّاً
// مكتوب لمعلّم غير متخصّص: كلّ جملة إنكليزيّة يقولها مكتوبة له، مع معناها وتنبيهات اللفظ والأخطاء الشائعة والإجابات
const path = require('path');
const K = require('./s1kit');
const { hd, D, spic } = K;
const { shuffle, page } = require('../../arabic-reading-levels/src/common');
const X = require('./s1extra');
const { firstSound } = require('./s1');
const { U, NAMES, META: M } = D;
const ST = K.ST;
const ROOT = path.resolve(__dirname, '..');

let n = 0;
const GP = (inner, col = '#1E3A8A') => page(`<div class="s-side">${K.AUTHOR}</div>${inner}`, { n: ++n, series: `دليل المعلّم · ${K.SERIES} · المحطّة ${hd(ST)}` })
  .replace('<section class="page">', `<section class="page gd" style="--uc:${col};--ul:${col}1A">`);
const E = (t, sz = 11.5) => `<span dir="ltr" style="font-family:Fredoka;font-weight:600;font-size:${sz}pt;unicode-bidi:isolate;color:#0f172a">${t}</span>`;
const CSS = K.CSS + `
.gd{font-family:Cairo}
.gh{display:flex;align-items:stretch;border:.6mm solid var(--uc);border-radius:5mm;overflow:hidden;flex:none;min-height:19mm}
.gh .u{background:var(--uc);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 4mm;min-width:24mm;line-height:1.15;font-weight:800}
.gh .u b{font-size:20pt;font-weight:900}
.gh .t{flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 4mm}
.gh .t h1{margin:0;font-size:17pt;font-weight:900;line-height:1.3}
.gh .t span{font-size:10.5pt;color:#475569;font-weight:700}
.gh .p{display:flex;flex-direction:column;justify-content:center;align-items:center;padding:0 4mm;background:var(--ul);font-size:9.5pt;font-weight:700;color:#334155;text-align:center;line-height:1.3}
.gh .p b{font-size:15pt;color:var(--uc)}
.gb{border:.5mm solid #CBD5E1;border-radius:3.5mm;padding:1.4mm 2.6mm;font-size:9.7pt;line-height:1.5;min-height:0}
.gb>h4{margin:0 0 .6mm;font-size:11pt;font-weight:900;color:var(--uc);display:flex;align-items:center;gap:1.6mm}
.gb>h4::before{content:'';width:2.6mm;height:2.6mm;border-radius:50%;background:var(--uc)}
.gt{width:100%;border-collapse:separate;border-spacing:0;font-size:9.6pt;line-height:1.45}
.gt td{border:none;border-bottom:.35mm solid #E2E8F0;text-align:right;vertical-align:top;padding:.9mm 1.5mm}
.gt tr:last-child td{border-bottom:none}
.gt .tm{width:13mm;text-align:center;font-weight:900;color:#fff;background:var(--uc);border-bottom-color:#fff}
.gt .st{width:27mm;font-weight:800;color:#0f172a}
.gt .sy{width:66mm;background:#F8FAFC}
.sy div{direction:ltr;text-align:left;font-family:Fredoka;font-weight:600;font-size:9.6pt;line-height:1.38;color:#1E3A8A}
.sy div::before{content:'▸ ';color:#94A3B8}
.gt2 td,.gt2 th{border:.35mm solid #CBD5E1;padding:1mm 2mm;text-align:right;font-size:10pt;line-height:1.5}
.gt2 th{background:var(--ul);font-weight:900}
.tight td,.tight th{padding:.2mm 1.4mm!important;font-size:8.2pt!important;line-height:1.2!important}
`;

// ---------- رأس الحصّة ----------
const lessonNo = (u, d) => (u - 1) * 5 + d;
const bookPage = (u, d) => 5 + lessonNo(u, d);
function GH(u, d, sub) {
  const Uu = U[u - 1], Dd = D.DAYS[d - 1];
  return `<div class="gh"><div class="u"><span style="font-size:9pt">الحصّة</span><b>${hd(lessonNo(u, d))}</b></div>
    <div class="t"><h1>الوحدة ${hd(u)}: ${E(Uu.t, 15)} · اليوم ${hd(d)}: ${E(Dd.en, 13)}</h1><span>${Uu.ar} · ${sub || Dd.ar}</span></div>
    <div class="p"><span>صفحة الكتاب</span><b>${hd(bookPage(u, d))}</b></div></div>`;
}
const steps = rows => `<div class="gb" style="padding:0;overflow:hidden;flex:none"><table class="gt"><tr style="background:#F1F5F9;font-weight:900"><td class="tm" style="background:#475569">الوقت</td><td class="st">الخطوة</td><td>ماذا أفعل</td><td class="sy">ماذا أقول (بالإنكليزيّة)</td></tr>
  ${rows.map(([t, s, a, say]) => `<tr><td class="tm">${hd(t)}<br><span style="font-size:8pt;font-weight:700">د</span></td><td class="st">${s}</td><td>${a}</td><td class="sy">${say.map(x => `<div>${x}</div>`).join('')}</td></tr>`).join('')}</table></div>`;
const gb = (t, body, extra = '') => `<div class="gb" style="${extra}"><h4>${t}</h4>${body}</div>`;
const lis = a => a.map(x => `• ${x}`).join('<br>');

// الأصوات المتعلّمة حتّى الوحدة u
const learned = u => U.slice(0, u).flatMap(x => x.sounds.map(s => s.l));
const ord = u => shuffle(U[u - 1].words, u * 31);

// خطوة البداية الثابتة
const warm = (u, d) => [5, 'التحيّة والأنشودة', `حيِّ التلاميذ وانتظر ردّهم جماعيّاً${d === 1 && u === 1 ? '، وعلّمهم الردّ: Good morning, Miss/Mister!' : ''}. اعرض الأنشودة على التلفاز وأنشدوها مع حركات اليدين مرّتين${d === 1 ? ' (اليوم: قلها سطراً سطراً وهم يردّدون)' : ''}.`,
  ['Good morning, class!', 'How are you today?', "Let's sing! Stand up, please.", U[u - 1].chant[0]]];
const soundRev = (u, min = 7) => {
  const L = learned(u - 1); const show = L.length ? L.slice(-8) : ['s', 'a'];
  if (ST >= 2 && !L.length) return [min, 'مراجعة الأصوات', 'راجع أصوات الحروف الـ ٢٦ من المحطّة الأولى بسرعة: تشير إلى الحرف فيقولون <b>صوته</b>، ثمّ اقرؤوا ٤ كلمات قصيرة بالدمج على السبّورة (cat, bed, pig, sun).', ['What sound is this?', 'Read it with me: c – a – t… cat!']];
  return [min, 'مراجعة الأصوات', L.length ? `اعرض بطاقات الحروف التي تعلّموها (${show.map(x => E(x, 10)).join(' ')}) بسرعة: تشير إلى الحرف فيقولون <b>صوته لا اسمه</b>. ثمّ لعبة «الصوت الأوّل»: تقول كلمة ويقولون صوتها الأوّل.` : 'عرّفهم أنّ لكلّ حرف <b>اسماً</b> و<b>صوتاً</b>، وأنّنا نتعلّم الصوت أوّلاً لأنّه ما نقرأ به. أرهم حرفَي s و a وقل صوتيهما.',
    ['What sound is this?', 'Say it with me!', L.length ? `${show.slice(-1)[0]}… ${show.slice(-1)[0]}… Good!` : 'This is s. /s/ /s/ /s/']];
};

// ---------- الأيّام ----------
function g1(u) {
  const Uu = U[u - 1], ws = Uu.words.map(w => w[0]), o = ord(u);
  return GP(`${GH(u, 1)}
    <div style="display:flex;gap:2.5mm;flex:none">${gb('هدف الحصّة', `أن يفهم التلميذ ${ST >= 2 ? 'ثماني كلمات وعبارات جديدة' : Uu.words.length > 6 ? 'الأعداد ١–١٠' : 'ستّ كلمات جديدة'} ويقولها بلفظ صحيح ويشير إلى صورها.`, 'flex:1')}${gb('المواد', 'التلفاز (صفحة الكتاب)، بطاقات الصور أو الأشياء الحقيقيّة، كرة صغيرة.', 'flex:1')}${gb('كلمات الحصّة', `<div dir="ltr" style="text-align:left">${ws.map(w => E(w, 11)).join(' · ')}</div>`, 'flex:1.3')}</div>
    ${steps([
      warm(u, 1), soundRev(u, 6),
      [12, 'تقديم الكلمات', `اعرض الصور واحدة واحدة. قل الكلمة ٣ مرّات بوضوح وبطء، والتلاميذ يردّدون: <b>جماعيّاً ← صفّاً صفّاً ← أفراداً</b>. استعمل أشياء حقيقيّة إن وُجدت. ثمّ العب «ما الناقص؟»: أخفِ صورة واسألهم.`, [`Look! ${ws[0]}. Listen: ${ws[0]}, ${ws[0]}.`, 'Repeat after me!', 'Boys… Girls… Now you, Ali!', "What's missing?"]],
      [7, 'أشِر وقُل (أزواج)', 'قل الكلمة فيشيرون إلى صورتها في الكتاب، ثمّ يعمل التلاميذ أزواجاً: واحد يقول والآخر يشير، ثمّ يتبادلان. تجوّل وصحّح اللفظ بإعادة الكلمة صحيحة.', [`Point to the ${ws[2]}!`, 'Work in pairs.', 'Now change!']],
      [8, 'الكتاب: أستمع وأرقّم', `اقرأ الكلمات بهذا الترتيب، وبعد كلّ كلمة انتظر حتّى يكتبوا الرقم في الدائرة. ثمّ الأنشودة من الكتاب، ثمّ «Point and say».`, o.map((w, i) => `Number ${i + 1}: ${w[0]}.`).slice(0, 6)],
      [2, 'بطاقة الخروج', 'عند الباب يقول كلّ تلميذ كلمة جديدة واحدة قبل أن يخرج.', ['Tell me one new word.', 'Well done! Bye-bye!']],
    ])}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;flex:1;min-height:0">
      ${gb('انتبه للّفظ', lis(Uu.pron))}${gb('أخطاء شائعة وكيف أصحّحها', lis(Uu.err))}
      ${gb('مفتاح «أستمع وأرقّم»', `<div dir="ltr" style="text-align:left">${o.map((w, i) => E(`${i + 1}. ${w[0]}`, 10.5)).join(' · ')}</div>`)}${gb('تمايز', `<b>للمتعثّر:</b> يكفيه أن يشير إلى الصورة الصحيحة، ثمّ يردّد بعدك.<br><b>للمتقدّم:</b> يقول جملة: ${E(Uu.pat.ex[1], 10.5)}`)}</div>`, Uu.col);
}
function g2(u) {
  const Uu = U[u - 1];
  return GP(`${GH(u, 2)}
    <div style="display:flex;gap:2.5mm;flex:none">${gb('هدف الحصّة', `أن يمثّل التلميذ حواراً قصيراً، ويسأل ويجيب بالنمط: ${E(Uu.pat.q, 10.5)} ← ${E(Uu.pat.a, 10.5)}`, 'flex:1.4')}${gb('المواد', 'التلفاز، دمية أو قناع بسيط للشخصيّة، بطاقات صور الوحدة.', 'flex:1')}</div>
    ${steps([
      warm(u, 2), soundRev(u, 5),
      [12, 'تقديم الحوار', 'اعرض الحوار على التلفاز. مثّله مع تلميذ متطوّع (أو بدميتين). ردّد كلّ جملة ٣ مرّات والتلاميذ بعدك. <b>الجملة الطويلة تُبنى من آخرها</b>: name? ← your name? ← What\'s your name?', Uu.talk.map(([s, l]) => `${NAMES[s] || s}: ${l}`)],
      [8, 'تدريب الأدوار', 'قسّم الصفّ نصفين: النصف الأيمن يقول جمل الشخصيّة الأولى والأيسر جمل الثانية، ثمّ تبادل الأدوار. بعدها يمثّل ٣ أزواج أمام الصفّ ونصفّق لهم.', ['This side: you are Adam.', 'This side: you are Noor.', 'Change!', 'Come here, please. Act it out!']],
      [8, 'الكتاب: دوري!', `يسأل التلميذ صديقه بالنمط مستعملاً الصور الأربع، ثمّ يكتب اسم صديقه ويلوّن الوجه. مثّل مثالاً أوّلاً.`, [Uu.pat.ex[0], Uu.pat.ex[1], 'Ask your friend.', 'Write your friend\'s name.']],
      [2, 'بطاقة الخروج', 'تسأل كلّ تلميذ سؤال النمط فيجيب قبل الخروج.', [Uu.pat.ex[0]]],
    ])}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;flex:1;min-height:0">
      ${gb('انتبه للّفظ والتنغيم', lis([...Uu.pron.slice(0, 2), 'السؤال الذي يبدأ بـ What/Where/How ينخفض في آخره، والسؤال الذي يجاب بنعم/لا يرتفع في آخره ↗.']))}
      ${gb('أخطاء شائعة', lis(Uu.err))}
      ${gb('نصيحة للمعلّم', 'لا تترجم الحوار جملةً جملة. المعنى يصل بالصورة والتمثيل والإشارة. إن سألك تلميذ عن معنى، مثّله أوّلاً، ثمّ قل الكلمة العربيّة مرّة واحدة فقط.')}
      ${gb('تمايز', `<b>للمتعثّر:</b> يقول الجواب فقط وأنت تسأل.<br><b>للمتقدّم:</b> يغيّر الكلمات ويؤلّف حواراً جديداً مع صديقه.`)}</div>`, Uu.col);
}
function g3(u) {
  const Uu = U[u - 1], S = Uu.sounds, fs = firstSound(u);
  const hunt = S.flatMap(s => s.pics.slice(0, 2));
  const dist = ['dog', 'moon', 'cat', 'fish', 'hat', 'bed'].filter(w => !S.some(s => w.startsWith(s.l))).slice(0, 3);
  return GP(`${GH(u, 3)}
    <div style="display:flex;gap:2.5mm;flex:none">${gb('هدف الحصّة', `أن يربط التلميذ ${S.length > 1 ? 'الأصوات' : 'الصوت'} ${S.map(s => E(s.l, 11)).join(' و')} بشكل الحرف${Uu.blend.length ? '، ويدمج الأصوات ليقرأ كلمات قصيرة' : ''}.`, 'flex:1.4')}${gb('المواد', 'بطاقات الحروف، التلفاز، مرآة صغيرة (للّفظ).', 'flex:1')}</div>
    ${steps([
      warm(u, 3),
      [10, 'الصوت الجديد', `اكتب الحرف كبيراً. قل <b>صوته</b> (لا اسمه) وأرهم فمك. ${S.map(s => `${E(s.l, 10.5)}: ${s.tip}.`).join(' ')} ثمّ قل كلمات الصور وشدّد على الصوت الأوّل.`, S.flatMap(s => [`This is ${s.l}. It says /${s.l === 'qu' ? 'kw' : s.l === 'x' ? 'ks' : s.l}/.`, `${s.pics[0] === 'n3' ? 'three' : s.pics[0]}… /${s.l}/ /${s.l}/ ${s.pics[0] === 'n3' ? 'three' : s.pics[0]}!`]).slice(0, 5)],
      Uu.blend.length
        ? [10, 'الدمج والقراءة', 'اكتب الكلمة بأزرار (نقطة تحت كل صوت، وشرطة تحت الحرفين اللذين يمثّلان صوتاً واحداً). أشر إلى كلّ نقطة وقل صوتها، ثمّ مرّر إصبعك تحت الكلمة بسرعة: <b>نقول الأصوات ثمّ نسرع</b>. ابدأ بالجماعة ثمّ الأفراد.', [`Sound it out: ${K.graphemes(Uu.blend[1]).join(' – ')}.`, `Faster… ${Uu.blend[1]}!`, `Your turn: ${Uu.blend[3]}.`]]
        : [10, 'أين الحرف؟', 'العبوا «I spy»: تقول صوتاً فيبحثون في الصفّ والكتاب عن شيء يبدأ به. ثمّ اكتب على السبّورة حروفاً مختلطة ويأتي تلاميذ ليحيطوا s و a.', ['I spy with my little eye something that starts with /s/!', 'Come and circle the letter s.']],
      [7, 'صيد الأصوات (حركة)', 'قل كلمات: إن بدأت بصوت اليوم يقفون، وإن لم تبدأ يجلسون.', [...hunt.map(h => (h === 'n3' ? 'three' : h)), ...dist].slice(0, 7).map(w => `${w}!`)],
      [6, 'الكتاب', `أنجزوا الصفحة معاً: البطاقات ثمّ ${S.length > 1 ? 'إحاطة الحرف الصحيح' : 'وضع ✓ أو ✗'}${Uu.blend.length ? ' ثمّ قراءة الكلمات بالأزرار' : ' ثمّ البحث عن الحرفين'}.`, ['Look at your books.', 'Say the first sound.', 'Circle the letter.']],
      [2, 'بطاقة الخروج', 'تريهم حرفاً فيقول كلّ تلميذ صوته قبل الخروج.', ['What sound is this?']],
    ])}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;flex:1;min-height:0">
      ${gb('مفتاح الإجابة', S.length > 1 ? fs.map(([id, l], i) => `${hd(i + 1)}. ${id} ← ${E(l, 10.5)}`).join(' · ') : fs.map(([id, ok]) => `${id === 'n3' ? 'three' : id}: ${ok ? '✓' : '✗'}`).join(' · '))}
      ${gb('انتبه', lis(['قل الصوت قصيراً بلا حركة بعده: /s/ وليس «سَه»، و /t/ وليس «تَه». الحركة الزائدة تفسد الدمج.', ...S.filter(s => /p|v|th|ch|sh/.test(s.l)).map(s => `${s.l}: ${s.tip}`)]))}
      ${gb('لماذا الأصوات؟', 'التعليم المنهجيّ للأصوات من أنجع طرق تعليم القراءة للمبتدئين؛ فالتلميذ الذي يعرف صوت كلّ حرف ويدمجه يقرأ كلمات لم يرها قبل ذلك.')}
      ${gb('تمايز', '<b>للمتعثّر:</b> صوت واحد فقط مع صورته، وتكرار يوميّ في التحيّة.<br><b>للمتقدّم:</b> يقرأ الكلمات بلا أزرار، ويؤلّف كلمة جديدة.')}</div>`, Uu.col);
}
// تشكيل الحروف الصغيرة: نقطة البداية والاتّجاه
const FORM = {
  s: 'ابدأ تحت خطّ الوسط يميناً، التفّ إلى اليسار ثمّ إلى اليمين كالأفعى', a: 'دائرة صغيرة عكس عقارب الساعة ثمّ خطّ نازل ملتصق بيمينها', t: 'خطّ نازل من فوق الوسط، ثمّ عارضة قصيرة على خطّ الوسط', p: 'خطّ نازل تحت السطر، ثمّ ارجع وارسم دائرة يمينه',
  i: 'خطّ نازل من الوسط إلى السطر، ثمّ النقطة', n: 'خطّ نازل، ثمّ ارجع وارسم قوساً ينزل يميناً', m: 'خطّ نازل، ثمّ قوسان (جبلان)', d: 'دائرة كالـ a ثمّ خطّ طويل من الأعلى إلى السطر',
  g: 'دائرة ثمّ خطّ نازل تحت السطر بذيل إلى اليسار', o: 'دائرة تبدأ من الأعلى عكس عقارب الساعة', c: 'نصف دائرة مفتوحة يميناً تبدأ من الأعلى', k: 'خطّ طويل، ثمّ ذراع مائلة للداخل ورجل مائلة للخارج',
  e: 'خطّ أفقيّ في الوسط ثمّ التفّ كالـ c', u: 'انزل والتفّ للأعلى ثمّ خطّ نازل', r: 'خطّ نازل ثمّ قوس صغير للأعلى يميناً', h: 'خطّ طويل ثمّ قوس كالـ n',
  b: 'خطّ طويل من الأعلى ثمّ دائرة يمينه على السطر (الخطّ أوّلاً ثمّ البطن)', f: 'ابدأ بعصا معقوفة من الأعلى ثمّ عارضة على الوسط', l: 'خطّ طويل واحد من الأعلى إلى السطر', j: 'خطّ نازل تحت السطر بذيل إلى اليسار ثمّ النقطة',
  v: 'خطّان مائلان يلتقيان على السطر', w: 'أربعة خطوط مائلة: نازل صاعد نازل صاعد', x: 'خطّ مائل ثمّ خطّ مائل يقطعه', y: 'خطّ مائل قصير ثمّ خطّ طويل يتجاوز السطر للأسفل', z: 'خطّ أفقيّ، ثمّ مائل، ثمّ أفقيّ',
  qu: 'q دائرة ثمّ خطّ نازل تحت السطر بذيل يميناً، ثمّ u', sh: 'اكتب s ثمّ h ملتصقين', ch: 'اكتب c ثمّ h', th: 'اكتب t ثمّ h', ng: 'اكتب n ثمّ g',
};
function g4(u) {
  const Uu = U[u - 1], S = Uu.sounds;
  return GP(`${GH(u, 4)}
    <div style="display:flex;gap:2.5mm;flex:none">${gb('هدف الحصّة', `أن يكتب التلميذ ${S.map(s => E(s.l, 11)).join(' و')} بتشكيل صحيح، وينسخ كلمات الوحدة، ويكمل جملة النمط.`, 'flex:1.4')}${gb('المواد', 'السبّورة بأسطر أربعة (ارسمها بالطباشير الملوّن)، أقلام رصاص.', 'flex:1')}</div>
    ${steps([
      warm(u, 4), soundRev(u, 5),
      [10, 'تشكيل الحرف', `ارسم الأسطر الأربعة على السبّورة. اكتب الحرف ببطء وأنت تصف الحركة. ${S.map(s => `<b>${E(s.l, 10.5)}</b>: ${FORM[s.l] || ''}.`).join(' ')} يكتبه التلاميذ في الهواء، ثمّ بإصبعهم على الطاولة، ثمّ على ظهر يد صديقهم.`, ['Watch me.', 'Start here… down… round.', 'Write it in the air!', 'Now on your friend\'s hand.']],
      [15, 'الكتاب', 'تتبّع الحروف ثمّ إكمال السطر وحده، ثمّ تتبّع الكلمات، ثمّ «Look and write»، ثمّ الرسم مع الجملة. تجوّل وتابع: <b>نقطة البداية، والاتّجاه من اليسار إلى اليمين، والجلوس على السطر</b>.', ['Trace the letters.', 'Start at the dot.', 'Sit on the line!', 'Now write the sentence.']],
      [3, 'عرض الأعمال', 'يعرض ثلاثة تلاميذ رسوماتهم ويقرؤون جملهم.', ['Show us your picture!', 'Read your sentence.', 'Great job!']],
      [2, 'بطاقة الخروج', 'يكتب كلّ تلميذ حرف اليوم في الهواء أمامك قبل الخروج.', ['Write it in the air. Bye!']],
    ])}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;flex:1;min-height:0">
      ${gb('مفتاح «Look and write»', u === 16 ? 'لا يوجد في هذه الصفحة.' : `${E(Uu.words[1][0], 11)} · ${E(Uu.words[3][0], 11)}`)}
      ${gb('أخطاء شائعة في الكتابة', lis(['الكتابة من اليمين إلى اليسار أو بدء الكلمة من آخرها: ضع نقطة خضراء في بداية السطر يساراً.', 'الخلط بين b و d: «b الخطّ أوّلاً ثمّ البطن»، و d «الدائرة أوّلاً ثمّ الخطّ».', 'الحروف الكبيرة في وسط الكلمة: الكبير في أوّل الجملة والأسماء فقط.']))}
      ${gb('قاعدة الجملة', `كلّ جملة تبدأ بحرف كبير وتنتهي بنقطة: ${E(Uu.pat.ex[1], 10.5)}`)}
      ${gb('تمايز', '<b>للمتعثّر:</b> يتتبّع فقط، وتمسك يده في أوّل حرف.<br><b>للمتقدّم:</b> يكتب جملتين عن رسمه.')}</div>`, Uu.col);
}
const GAMEHOW = {
  board: ['لعبة اللوحة', 'يلعب كلّ اثنين على كتاب واحد بقطعة نقود وقطعتي حجر/ممحاة. الوجه خطوة والظهر خطوتان. يقول اسم الصورة التي يقف عليها، وعند النجمة يقول جملة كاملة. من يصل أوّلاً يفوز.', ['Play in pairs.', 'Toss the coin.', 'What is it?', 'Say a sentence!', 'You win!']],
  ball: null,
  whats: ['ما الناقص؟', 'ينظر التلاميذ إلى الصفّ الأوّل، ثمّ إلى الثاني ويكتشفون الصورة الناقصة ويرسمونها في المربّع ويقولون: It\'s a ... العبوها قبل ذلك على التلفاز بإخفاء بطاقة.', ["What's missing?", "It's a…", 'Draw it!']],
  colour: ['أقرأ وألوّن', 'يقرأ التلميذ كلمة اللون ويلوّن الصورة بها. ثمّ يسأل صديقه عن لون صوره.', ['Read and colour.', 'What colour is it?', "It's red!"]],
  bingo: ['البنغو', 'يختار كلّ تلميذ ٨ كلمات من البنك ويكتبها في المربّعات (النجمة في الوسط مجّانيّة). تقرأ كلمات البنك بترتيب عشوائيّ، ويشطب من يجد الكلمة. من يكمل صفّاً أو عموداً يقول BINGO!', ['Write eight words.', 'Listen and cross.', 'Who has BINGO?']],
  simon: ['سايمن يقول', 'يكتبون أسماء أجزاء الجسم من البنك. ثمّ لعبة «Simon says»: ينفّذون الأمر فقط إذا بدأ بـ Simon says، ومن يتحرّك بدونها يجلس.', ['Simon says: touch your nose!', 'Touch your ears!', "Oh! You're out!"]],
  match: ['أقرأ وأصل', 'يصل التلميذ الكلمة بصورتها بخطّ مستقيم، ثمّ يقرأ لصديقه كلمة فيشير الصديق إلى صورتها.', ['Read and match.', 'Read the word to your friend.']],
  mime: ['أمثّل وأخمّن', 'يختار التلميذ صورة سرّاً ويمثّلها بلا كلام، وصديقه يخمّن بالسؤال. عند التخمين الصحيح يضع ✓ في مربّع الصورة.', [U[10].pat.q, 'Are you happy?', 'Yes, I am!', 'Your turn!']],
  hide: ['أين هو؟', 'يقرأ السؤال وينظر إلى الصورة ويحيط in أو on أو under. قبلها خبّئ أشياء حقيقيّة في الصفّ واسألهم. ثمّ يرسمون كرة تحت الكرسيّ وقطّة على الأريكة.', ["Where's the ball?", "It's under the table.", 'In, on or under?']],
};
GAMEHOW.ball = GAMEHOW.board;
function g5(u) {
  const Uu = U[u - 1];
  if (D.CHECK.includes(u)) return gCheck(u);
  const G = GAMEHOW[Uu.game];
  const key = Uu.game === 'whats' ? [[0, 3], [1, 5]].map(([seed, miss]) => shuffle(Uu.words.slice(0, 6), seed + u)[miss][0]).map((w, i) => `الجولة ${hd(i + 1)}: ${E(w, 10.5)}`).join(' · ')
    : Uu.game === 'hide' ? `${E('on', 10.5)} · ${E('under', 10.5)} · ${E('in', 10.5)}`
    : Uu.game === 'match' ? 'كلّ كلمة مع صورتها (تأكّد بالقراءة الجهريّة).' : 'لا توجد إجابة واحدة؛ تابع اللفظ والجملة الكاملة.';
  return GP(`${GH(u, 5)}
    <div style="display:flex;gap:2.5mm;flex:none">${gb('هدف الحصّة', `مراجعة كلمات الوحدة ونمطها باللعب، وتقييم ذاتيّ: ${Uu.can.map(c => E('I can ' + c[0], 10)).join(' · ')}`, 'flex:1.6')}${gb('المواد', 'قطع نقود وأحجار صغيرة أو أقلام تلوين حسب اللعبة، ختم أو ملصقات نجوم.', 'flex:1')}</div>
    ${steps([
      warm(u, 5),
      [7, 'مراجعة سريعة', 'اعرض صور الوحدة بسرعة فيقولون الكلمة، ثمّ اسأل خمسة تلاميذ سؤال النمط.', [Uu.pat.ex[0], Uu.pat.ex[1], 'Faster!']],
      [15, `اللعبة: ${G[0]}`, G[1], Uu.game === 'mime' ? [Uu.pat.ex[0], Uu.pat.ex[1], 'Your turn!'] : G[2]],
      [8, 'أقيّم نفسي', `اقرأ عبارات «I can» واحدة واحدة واشرحها بالإشارة. يلوّن التلميذ الوجه المناسب بصدق. في الأثناء نادِ ٣–٤ تلاميذ ليقولوا لك جملة النمط، وسجّل في «سجلّ الصفّ».`, Uu.can.map(c => `I can ${c[0]}.`)],
      [3, 'الختم والاحتفال', 'اختم صفحة كلّ تلميذ أو ضع نجمة، واطلب منهم تلوين محطّة الوحدة في خريطة المحطّات (صفحة ٥). اقرأ لهم «ركن الأهل» ليخبروا أهلهم.', ["Well done, everyone!", 'Colour your station on the map!']],
      [2, 'بطاقة الخروج', 'يقول كلّ تلميذ جملة من الوحدة.', ['Tell me a sentence. Bye!']],
    ])}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;flex:1;min-height:0">
      ${gb('مفتاح الإجابة', key)}
      ${gb('معنى الوجوه الثلاثة', '<span style="color:#16A34A;font-weight:800">الأخضر</span>: أستطيع وحدي · <span style="color:#D97706;font-weight:800">البرتقاليّ</span>: أحتاج تدريباً · <span style="color:#DC2626;font-weight:800">الأحمر</span>: أحتاج مساعدة. من لوّن الأحمر يعمل معك دقيقتين في التحيّة يوم الغد.')}
      ${gb('إدارة اللعب', 'اللعب بالإنكليزيّة فقط قدر الإمكان: علّمهم عبارات My turn / Your turn / You win / Good game. أعطِ إشارة توقّف ثابتة (تصفيق ٣ مرّات ويردّون بتصفيقتين).')}
      ${gb('أخطاء تُراجع اليوم', lis(Uu.err.slice(0, 2)))}</div>`, Uu.col);
}
function gCheck(u) {
  const Uu = U[u - 1], c = X.checkData(u), title = u === 16 ? 'الاختبار النهائيّ للمحطّة' : `اختبار التقدّم ${hd(u / 4)}`;
  return GP(`${GH(u, 5, title)}
    <div style="display:flex;gap:2.5mm;flex:none">${gb('هدف الحصّة', `قياس ما تعلّمه التلميذ في ${u === 16 ? 'المحطّة كلّها' : `الوحدات ${hd(u - 3)}–${hd(u)}`} في الاستماع والقراءة والكتابة والمحادثة (٢٠ درجة).`, 'flex:1.6')}${gb('المواد', 'قلم رصاص لكلّ تلميذ، سجلّ الصفّ لتسجيل الدرجات.', 'flex:1')}</div>
    ${steps([
      [3, 'التهيئة', 'طمئن التلاميذ: هذا ليس امتحاناً مخيفاً بل «نرى كم تعلّمنا». اشرح كلّ قسم قبل البدء به.', ["Let's see what we know!", 'Look at number 1.']],
      [6, 'أ. الاستماع', 'اقرأ لكلّ صفّ كلمته مرّتين بهدوء، وانتظر حتّى يضعوا ✓.', c.listen.map((L, i) => `Number ${i + 1}: ${L.ans}. ${L.ans}.`)],
      [14, 'ب–د. القراءة والكتابة', 'يعمل التلاميذ وحدهم على أقسام: أقرأ وأصل، أنظر وأكتب، أقرأ وأضع ✓ أو ✗. لا تقرأ الكلمات عنهم.', ['Read and match.', 'Look and write.', 'Tick or cross.']],
      [14, 'هـ. المحادثة', 'نادِ التلاميذ واحداً واحداً إلى طاولتك (أقلّ من دقيقة لكلّ تلميذ) واسأله الأسئلة الأربعة، وضع ✓ لكلّ جواب مفهوم. من لم يأتِ دوره يُكمل في تحيّة الحصّة التالية.', c.speak],
      [3, 'الختام', 'اجمع الكتب لتصحيحها، وامدح الجميع.', ['Pencils down, please.', 'Well done, everyone!']],
    ])}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;flex:1;min-height:0">
      ${gb('مفتاح الإجابة', `<b>أ.</b> ${c.listen.map((L, i) => `${hd(i + 1)}: ${E(L.ans, 10)}`).join('، ')}<br><b>ب.</b> كلّ كلمة مع صورتها: ${c.match.map(w => E(w[0], 10)).join('، ')}<br><b>ج.</b> ${c.write.map(w => E(w[0], 10)).join('، ')}<br><b>د.</b> ${c.yesno.map((y, i) => `${hd(i + 1)}: ${y.ok ? '✓' : '✗'}`).join('، ')}`)}
      ${gb('التصحيح والدرجات', 'درجة لكلّ إجابة صحيحة (٤ لكلّ قسم). في المحادثة: الجواب المفهوم يُقبل حتّى مع خطأ صغير. <b>١٧–٢٠</b> ممتاز · <b>١٢–١٦</b> جيّد · <b>أقلّ من ١٢</b> يحتاج دعماً: يُعاد معه ما أخطأ فيه في الأسبوع التالي.')}
      ${gb(u === 16 ? 'قرار الانتقال' : 'بعد الاختبار', u === 16 ? `${M.last ? 'يُعدّ مُتمّاً للبرنامج كلّه' : `ينتقل إلى المحطّة ${M.next}`} من حصل على ١٢ فأكثر وأجاب عن سؤالين على الأقلّ في المحادثة. من لم يبلغ ذلك يراجع وحدات ضعفه (انظر سجلّ الصفّ) قبل الانتقال، ولا يُعاد المحطّة كلّها. امنح الشهادة (صفحة ٨٨).` : 'سجّل الدرجات في سجلّ الصفّ. الأقسام التي أخفق فيها أكثر من ثلث الصفّ تُراجع في التحيّة والأصوات خلال الأسبوع القادم.')}
      ${gb('ملاحظة', 'اقرأ كلمات الاستماع بلفظك الطبيعيّ، ولا تشدّد على حرف يكشف الإجابة.')}</div>`, Uu.col);
}

// ---------- الصفحات التمهيديّة ----------
const H2 = (t, sub, col = '#1E3A8A') => `<div class="gh" style="--uc:${col}"><div class="u"><b>★</b></div><div class="t"><h1>${t}</h1><span>${sub}</span></div></div>`;
function intro() {
  const pg = [];
  pg.push(GP(`<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6mm;text-align:center">
    <div style="font-weight:900;font-size:16pt;color:#B45309;border:.6mm solid #B45309;border-radius:6mm;padding:.5mm 8mm">مدارس براعم كربلاء الأهليّة</div>
    <div style="font-weight:900;font-size:44pt;color:#1E3A8A;line-height:1.2">دليل المعلّم</div>
    ${E(`English Stations · Station ${M.n}`, 26)}
    <div style="width:140mm;height:56mm">${X.train()}</div>
    <div style="background:${M.col};color:#fff;border-radius:5mm;padding:1mm 12mm;font-weight:900;font-size:20pt">المحطّة ${M.ord} · ${E(M.title, 18).replace('color:#0f172a', 'color:#fff')}</div>
    <div style="font-size:14pt;font-weight:700;color:#475569;line-height:1.9">دورة الانغماس في اللغة الإنكليزيّة · ٨٠ حصّة × ٤٠ دقيقة<br>خطّة كاملة لكلّ حصّة بالدقيقة، وما يقوله المعلّم حرفيّاً، مع تنبيهات اللفظ والإجابات</div>
    <div style="font-size:15pt;font-weight:900;color:#92400E;margin-top:6mm">إعداد: حسام الجنابي</div></div>`));
  pg.push(GP(`${H2('كلمة إلى المعلّم', 'قبل أن تبدأ', '#B45309')}
    <div class="gb" style="flex:1;font-size:13pt;line-height:2.1;padding:6mm 9mm;border-color:#B45309;background:linear-gradient(180deg,#FFFBEB,#fff)">
      <p style="margin:0 0 3mm;font-weight:800;color:#92400E">زميلي المعلّم، زميلتي المعلّمة…</p>
      <p style="margin:0 0 3mm">بين يديك برنامج «المحطّات»، وهو رحلة يوميّة مع تلاميذنا في اللغة الإنكليزيّة: أربعون دقيقة كلّ يوم نتكلّم فيها ونسمع ونقرأ ونكتب، حتّى تصبح اللغة جزءاً من يوم الطفل لا مادّة يحفظها للامتحان.</p>
      <p style="margin:0 0 3mm">لا يُشترط أن تكون متخصّصاً في الإنكليزيّة لتنجح في هذا البرنامج. كتبنا لك كلّ حصّة خطوةً خطوة: ماذا تفعل، وكم دقيقة، وما الجمل التي تقولها بالضبط، وأين يخطئ التلميذ العراقيّ في اللفظ وكيف تصحّحه. ما عليك إلّا أن تحضّر الحصّة قبل يوم، وتتدرّب على جملها بصوت مسموع.</p>
      <p style="margin:0 0 3mm">تذكّر دائماً: الطفل يتعلّم اللغة بالسماع والتقليد واللعب والفرح، لا بالترجمة والتلقين. اجعل صفّك مكاناً آمناً للخطأ، وامدح المحاولة قبل الإجابة الصحيحة.</p>
      <p style="margin:0">أشكر لك جهدك وصبرك، وأنا واثق أنّنا معاً سنصنع جيلاً يتحدّث الإنكليزيّة بثقة، ويُضرب بمدرستنا المثل في محافظتنا.</p>
      <div style="margin-top:6mm;text-align:left;font-size:12pt;color:#475569;font-weight:700">مع التقدير،</div>
      <div style="text-align:left;font-size:16pt;font-weight:900;color:#92400E">حسام الجنابي .. مدير المدرسة</div></div>`, '#B45309'));
  pg.push(GP(`${H2('فلسفة البرنامج: ثمانية مبادئ', 'لماذا صُمّم الكتاب هكذا؟', '#0D9488')}
    <div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:3mm;flex:1;min-height:0">${[
      ['الإنكليزيّة لغة الحصّة', 'نستعمل الإنكليزيّة في معظم الحصّة مع الإشارة والصورة والتمثيل. العربيّة للضرورة فقط: لشرح لعبة أو قاعدة، ثمّ نعود.'],
      ['السماع قبل الكلام، والكلام قبل الكتابة', 'يسمع التلميذ الكلمة مرّات كثيرة قبل أن يُطلب منه قولها، ويقولها قبل أن يكتبها.'],
      ['الروتين يبني الثقة', 'الحصّة ثابتة الخطوات كلّ يوم، فيعرف الطفل ما ينتظره، ويتعلّم المعلّم الحصّة بسرعة.'],
      ['كلّ تلميذ يتكلّم كلّ يوم', 'العمل في أزواج يجعل الصفّ كلّه يتكلّم في الوقت نفسه بدل تلميذ واحد.'],
      ['الأصوات مفتاح القراءة', 'نعلّم صوت الحرف قبل اسمه، وندمج الأصوات لنقرأ، وهذا من أنجع ما ثبت في تعليم القراءة للمبتدئين.'],
      ['لا كتابة عربيّة للّفظ', 'لا نكتب «هيلو» تحت Hello؛ فهي تثبّت لفظاً خاطئاً وتؤخّر قراءة الحرف الإنكليزيّ. نعتمد على السماع والتقليد.'],
      ['التصحيح بلطف', 'لا نقول «خطأ!». نعيد الجملة صحيحة بطبيعيّة («My name is Ali? Yes! My name is Ali.»)، فيسمع التلميذ الصواب ويكرّره.'],
      ['نقيس ونحتفل', 'تقييم ذاتيّ أسبوعيّ، واختبار تقدّم كلّ أربعة أسابيع، وشهادة في نهاية المحطّة، وعرض للأهالي.'],
    ].map(([t, b], i) => `<div class="gb" style="--uc:#0D9488"><h4>${hd(i + 1)}. ${t}</h4>${b}</div>`).join('')}</div>`, '#0D9488'));
  // الحصّة الثابتة والأسبوع
  const R = [['٥', 'التحيّة والأنشودة', '#E74C3C'], ['٥–٧', 'مراجعة الأصوات', '#F39C12'], ['١٠–١٢', 'الجديد (كلمات/حوار/صوت/كتابة)', '#27AE60'], ['٧–٨', 'التدريب في أزواج أو لعبة', '#2E86C1'], ['٦–١٥', 'صفحة الكتاب', '#8E44AD'], ['٢', 'بطاقة الخروج', '#475569']];
  pg.push(GP(`${H2('الحصّة الثابتة: ٤٠ دقيقة', 'الخطوات نفسها كلّ يوم، ويتغيّر محتوى «الجديد» حسب اليوم', '#2563EB')}
    <div style="display:flex;gap:1.5mm;flex:none;height:30mm">${R.map(([t, s, c]) => `<div style="flex:1;background:${c};color:#fff;border-radius:3mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:1mm;line-height:1.3"><b style="font-size:16pt">${t}</b><span style="font-size:9pt;font-weight:600">دقيقة</span><span style="font-size:10pt;font-weight:800">${s}</span></div>`).join('')}</div>
    <div class="gb" style="flex:none"><h4>إيقاع الأسبوع (من الأحد إلى الخميس): وحدة كلّ أسبوع</h4><table class="gt2" style="width:100%;border-collapse:collapse"><tr><th>اليوم</th><th>المحور</th><th>صفحة الكتاب</th><th>ما يخرج به التلميذ</th></tr>
      ${(ST >= 2 ? [['الأحد', 'Let\'s Learn: الكلمات', 'صور الكلمات + أستمع وأرقّم + الأنشودة', 'يفهم ٨ كلمات وعبارات ويقولها'], ['الاثنين', 'Let\'s Talk: الحوار', 'قصّة مصوّرة + دوري!', 'يسأل ويجيب بنمط الوحدة'], ['الثلاثاء', 'Let\'s Read: أصوات وقراءة', 'النمط + الدمج + التصنيف + نصّ وأسئلة', 'يقرأ كلمات النمط ونصّاً قصيراً ويفهمه'], ['الأربعاء', 'Let\'s Write: الكتابة', 'كلمات + إكمال جمل + ترتيب + أكتب عن نفسي', 'يكتب جملاً صحيحة عن نفسه'], ['الخميس', 'Let\'s Play: اللعب والتقييم', 'لعبة + «I can» (أو اختبار التقدّم)', 'يراجع ويقيّم نفسه']] : [['الأحد', 'Let\'s Learn: الكلمات', 'صور الكلمات + أستمع وأرقّم + الأنشودة', 'يفهم ٦ كلمات ويقولها'], ['الاثنين', 'Let\'s Talk: الحوار', 'قصّة مصوّرة + دوري!', 'يسأل ويجيب بنمط الوحدة'], ['الثلاثاء', 'Let\'s Sound: الأصوات', 'الحرف وصوته + الصوت الأوّل + الدمج', 'يربط الصوت بالحرف ويقرأ كلمات قصيرة'], ['الأربعاء', 'Let\'s Write: الكتابة', 'تتبّع الحروف والكلمات + جملة + رسم', 'يكتب الحروف والكلمات وجملة النمط'], ['الخميس', 'Let\'s Play: اللعب والتقييم', 'لعبة + «I can» (أو اختبار التقدّم)', 'يراجع ويقيّم نفسه']]).map(r => `<tr>${r.map((x, i) => `<td${i === 0 ? ' style="font-weight:800"' : ''}>${x.replace(/Let's \w+/, m => E(m, 10))}</td>`).join('')}</tr>`).join('')}</table></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm;flex:1;min-height:0">
      ${gb('كيف أستعمل التلفاز؟', lis(['اعرض صفحة الكتاب (ملفّ PDF) على التلفاز: يرى الصفّ كلّه الصورة نفسها التي تشير إليها.', 'اعرض الأنشودة والحوار وأنت تشير إلى الكلمات.', 'للتأكّد من لفظ كلمة قبل الحصّة استمع إليها في قاموس إلكترونيّ ناطق (مثل قاموس كامبردج) وردّدها حتّى تتقنها.', 'لا تجعل التلفاز بديلاً عن صوتك وحركتك؛ فهو وسيلة عرض فقط.']))}
      ${gb('قواعد ذهبيّة للمعلّم غير المتخصّص', lis(['حضّر الحصّة قبل يوم وقل جمل العمود الأزرق بصوت مسموع ٣ مرّات.', 'تكلّم ببطء ووضوح، وكرّر كثيراً. التكرار ليس مملّاً للطفل.', 'قل «Good!» و«Well done!» كثيراً.', 'إن لم تعرف كلمة فقل بصدق: Let me check! وابحث عنها بعد الحصّة.', 'التزم بالوقت: إذا أطلت في خطوة اختصر التالية ولا تحذف المحادثة.']))}</div>`, '#2563EB'));
  pg.push(GP(`${H2('قبل الحصّة الأولى', 'قائمة تجهيز يُنجزها المعلّم في الأسبوع السابق للبدء', '#0F766E')}
    <div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:3mm;flex:1;min-height:0">${[
      ['الصفّ', ['رتّب الجلوس أزواجاً ثابتة (تلميذ أقوى بجانب أضعف).', 'خصّص «ركن الإنكليزيّة» على الجدار لكلمات الوحدة وصورها.', 'ثبّت لوحة «My Station Map» كبيرة يلوّن الصفّ محطّاتها.']],
      ['المواد', ['بطاقات الحروف الـ ٢٦ (ورق مقوّى، حرف كبير وصغير).', 'بطاقات صور الوحدة (اطبعها من صفحات «Let\'s Learn» أو اعرضها على التلفاز).', 'كرة صغيرة، قطع نقود للّعب، ختم أو ملصقات نجوم.']],
      ['التلفاز', ['اختبر عرض ملفّ كتاب التلميذ على التلفاز قبل الحصّة.', 'جهّز الصفحة على رقمها قبل دخول التلاميذ حتّى لا يضيع الوقت.']],
      ['أنت', ['اقرأ صفحات الدليل التمهيديّة كلّها، ولا سيّما دليل اللفظ.', 'حضّر كلّ حصّة قبل يوم، وتدرّب على جملها بصوت مسموع.', 'تعلّم أسماء التلاميذ؛ فالنداء بالاسم يفتح باب الكلام.']],
      ['قواعد الصفّ (علّمها في الحصّة الأولى)', ['Listen. · Raise your hand. · Speak English. · Be kind. · Try your best!', 'علّقها بالصور، وارجع إليها بالإشارة.']],
      ['إشارات ثابتة', ['يد مرفوعة = صمت واستماع.', 'تصفيق ثلاث مرّات ← يردّون بتصفيقتين ويسكتون.', 'إصبع على الأذن = Listen، وعلى الفم = Say.']],
    ].map(([t, a]) => `<div class="gb" style="--uc:#0F766E"><h4>${t}</h4>${lis(a)}</div>`).join('')}</div>`, '#0F766E'));
  // لغة الصفّ
  const CL = [['Good morning, class!', 'صباح الخير يا تلاميذ'], ['Sit down, please.', 'اجلسوا من فضلكم'], ['Stand up, please.', 'قفوا من فضلكم'], ['Listen!', 'استمعوا'], ['Look!', 'انظروا'], ['Repeat after me.', 'ردّدوا بعدي'], ['Again, please.', 'مرّة أخرى'], ['Louder, please!', 'بصوت أعلى'], ['Open your books at page ...', 'افتحوا كتبكم على صفحة ...'], ['Close your books.', 'أغلقوا كتبكم'], ['Work in pairs.', 'اعملوا اثنين اثنين'], ['Your turn!', 'دورك'], ['Come here, please.', 'تعال من فضلك'], ['Point to the ...', 'أشر إلى ...'], ['Be quiet, please.', 'اهدؤوا من فضلكم'], ['Hands up!', 'ارفعوا أيديكم'], ['Who can tell me?', 'من يستطيع أن يخبرني؟'], ['Well done! / Great job!', 'أحسنت! / عمل رائع'], ['Good try!', 'محاولة جيّدة'], ['Are you ready?', 'هل أنتم مستعدّون؟'], ['Line up, please.', 'اصطفّوا من فضلكم'], ['Time to go. Goodbye!', 'حان وقت الخروج. مع السلامة'], ['Pencils down.', 'ضعوا الأقلام'], ['Let me check!', 'دعني أتأكّد']];
  pg.push(GP(`${H2('لغة الصفّ', `عبارات يقولها المعلّم كلّ يوم. استعملها دائماً بدل العربيّة؛ في الصفحة ٤ من كتاب التلميذ نسخة مصوّرة منها`, '#16A34A')}
    <div class="gb" style="flex:1;padding:0;overflow:hidden;--uc:#16A34A;--ul:#16A34A1A"><table class="gt2" style="width:100%;border-collapse:collapse;height:100%"><tr><th style="width:29%">بالإنكليزيّة</th><th style="width:21%">المعنى</th><th style="width:29%">بالإنكليزيّة</th><th style="width:21%">المعنى</th></tr>
      ${[...Array(12)].map((_, i) => `<tr>${[CL[i], CL[i + 12]].map(([e, a]) => `<td style="text-align:left;direction:ltr">${E(e, 12)}</td><td>${a}</td>`).join('')}</tr>`).join('')}</table></div>
    ${gb('ردود يتعلّمها التلاميذ ويستعملونها', `<div dir="ltr" style="text-align:left">${['Good morning, Miss/Mister!', 'Yes, please.', 'No, thank you.', 'Thank you!', 'Sorry!', 'Can I go out, please?', "I don't understand.", 'Again, please.', "I'm finished!", 'My turn!'].map(t => E(t, 11.5)).join(' · ')}</div>`, '--uc:#16A34A;flex:none')}`, '#16A34A'));
  // دليل اللفظ ١
  const PR = [
    ['p و b', 'pen / ben', 'العربيّة ليس فيها p. ضع ورقة رقيقة أمام الفم: مع p تتحرّك الورقة (نفخة هواء)، ومع b لا تتحرّك والحنجرة تهتزّ.'],
    ['v و f', 'van / fan', 'العربيّة ليس فيها v. الأسنان العلويّة على الشفة السفلى في الحالتين؛ مع v تهتزّ الحنجرة (ضع يدك عليها).'],
    ['th', 'three / this', 'طرف اللسان يخرج قليلاً بين الأسنان: thin «ث» بلا اهتزاز، و this «ذ» مع اهتزاز. ليست س ولا ز ولا ت ولا د.'],
    ['ch و sh', 'chip / ship', 'ch تبدأ بلمسة «ت» ثمّ «ش» (تش)، و sh «ش» صافية.'],
    ['الحركات القصيرة', 'pin / pen / pan', 'i قصيرة جدّاً، e أوسع، a مفتوحة. نقول الكلمات الثلاث متتالية ونرى الفم ينفتح تدريجيّاً.'],
    ['همزة قبل الحرفين المتتاليين', 'green / street', 'يقول التلميذ «إگرين» و«إسترِيت». نبدأ بالحرف الثاني ثمّ نضيف الأوّل: reen ← green.'],
    ['حركة داخل الحرفين المتتاليين', 'black / plate', 'يقول «بِلاك». نسرّع الحرفين معاً كأنّهما حرف واحد.'],
    ['r', 'red / car', 'الـ r الإنكليزيّة لا تُرعَد باللسان؛ اللسان يتراجع ولا يضرب سقف الفم.'],
    ['w', 'window / web', 'شفتان مدوّرتان كالـ «و» ولا تلمس الأسنانُ الشفة (حتّى لا تصير v).'],
    ['حروف لا تُلفظ', 'eight / Wednesday', 'الإنكليزيّة لا تُقرأ دائماً كما تُكتب. نتعلّم الكلمة بالسماع أوّلاً.'],
    ['الضغط (النبر)', 'TEA-cher / ba-NA-na', 'في كلّ كلمة مقطع أقوى. نصفّق على المقطع القويّ. في الدليل نكتبه بحروف كبيرة.'],
    ['is / am / are', 'My name is ... / I\'m ...', 'ليست أخطاء لفظ، لكنّها أكثر ما يسقط من كلام العراقيّ: العربيّة تقول «أنا سعيد» بلا فعل.'],
  ];
  pg.push(GP(`${H2('دليل اللفظ (١): أين يخطئ التلميذ العراقيّ؟', 'اقرأ هذه الصفحة جيّداً؛ فهي تعالج أكثر ما يفسد لفظ تلاميذنا', '#DC2626')}
    <div class="gb" style="flex:1;padding:0;overflow:hidden;--uc:#DC2626;--ul:#DC26261A"><table class="gt2" style="width:100%;border-collapse:collapse;height:100%"><tr><th style="width:30mm">الصعوبة</th><th style="width:34mm">مثال</th><th>كيف أعالجها؟</th></tr>
      ${PR.map(([a, b, c]) => `<tr><td style="font-weight:800">${a}</td><td style="text-align:left;direction:ltr">${E(b, 11)}</td><td>${c}</td></tr>`).join('')}</table></div>`, '#DC2626'));
  // دليل اللفظ ٢: الأصوات والتشكيل
  if (ST >= 2) pg.push(patternsPage()); else {
  const order = U.flatMap(x => x.sounds);
  pg.push(GP(`${H2('دليل اللفظ (٢): أصوات الحروف وتشكيلها', 'بترتيب تعليمها في المحطّة. نقول الصوت قصيراً بلا حركة بعده', '#7C3AED')}
    <div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:1.6mm;flex:1;min-height:0">${order.map(s => `<div class="gb" style="--uc:#7C3AED;padding:.6mm 2mm;font-size:8.3pt;line-height:1.3;display:flex;gap:2mm;align-items:center"><div style="flex:0 0 19mm;text-align:center;direction:ltr">${E(s.l.length > 1 ? s.l : s.l.toUpperCase() + ' ' + s.l, 13)}<br>${E(s.pics[0] === 'n3' ? 'three' : s.pics[0], 8.5)}</div><div><b>الصوت:</b> ${s.tip}<br><span style="color:#475569"><b>الكتابة:</b> ${FORM[s.l] || ''}</span></div></div>`).join('')}</div>`, '#7C3AED')); }
  // مخطّط المحطّة
  pg.push(GP(`${H2(`مخطّط المحطّة ${M.ord}`, '١٦ وحدة · ٨٠ حصّة · اختبار تقدّم بعد كلّ ٤ وحدات', '#0891B2')}
    <div class="gb" style="flex:1;padding:0;overflow:hidden;--uc:#0891B2;--ul:#0891B21A"><table class="gt2" style="width:100%;border-collapse:collapse;height:100%;font-size:9.5pt"><tr><th>الوحدة</th><th>الموضوع</th><th>الكلمات</th><th>النمط اللغويّ</th><th>الأصوات</th><th>الحصص</th></tr>
      ${U.map((x, i) => `<tr><td style="text-align:center;font-weight:900;color:${x.col}">${hd(i + 1)}</td><td>${E(x.t, 10)}<br><span style="font-size:8.5pt;color:#64748B">${x.ar}</span></td><td style="direction:ltr;text-align:left;font-size:8.8pt;font-family:Fredoka">${x.words.map(w => w[0]).join(', ')}</td><td style="direction:ltr;text-align:left;font-size:8.8pt;font-family:Fredoka">${x.pat.q}<br>${x.pat.a}</td><td style="text-align:center">${E(x.sounds.map(s => s.l).join(' '), 10)}</td><td style="text-align:center;font-size:9pt">${hd(i * 5 + 1)}–${hd(i * 5 + 5)}${D.CHECK.includes(i + 1) ? '<br><b style="color:#DC2626">+ اختبار</b>' : ''}</td></tr>`).join('')}</table></div>`, '#0891B2'));
  // بنك الألعاب
  const GB = [['What\'s missing? (ما الناقص؟)', 'اعرض ٦ بطاقات، يغمضون أعينهم، تخفي واحدة، يقولون الناقصة.'], ['Simon says (سايمن يقول)', 'ينفّذون الأمر فقط إذا بدأ بـ Simon says.'], ['Flashcard race (سباق البطاقات)', 'فريقان؛ تقول كلمة فيركض واحد من كلّ فريق ليلمس صورتها على السبّورة.'], ['Whisper chain (الهمس)', 'تهمس جملة لأوّل الصفّ فيهمسها كلّ تلميذ لمن بعده، والأخير يقولها بصوت عالٍ.'], ['Hot seat (الكرسيّ الساخن)', 'تلميذ أمام الصفّ يجيب عن أسئلة زملائه بالنمط.'], ['Mime (التمثيل)', 'يمثّل تلميذ كلمة بلا كلام ويخمّن الصفّ.'], ['Sound hunt (صيد الأصوات)', 'يقفون إن بدأت الكلمة بصوت اليوم ويجلسون إن لم تبدأ.'], ['Board slap (اضرب الكلمة)', 'تكتب كلمات على السبّورة؛ تقولها فيضربها أسرع تلميذين بكفّه.'], ['Pass the ball (مرّر الكرة)', 'تمرّ الكرة مع الأنشودة؛ عندما تتوقّف يقول حاملها كلمة أو جملة.'], ['I spy (أرى بعيني)', 'I spy something red / something that starts with /b/!']];
  pg.push(GP(`${H2('بنك الألعاب', 'ألعاب سريعة لا تحتاج أدوات؛ استعملها في التحيّة أو المراجعة أو عند الملل', '#D97706')}
    <div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:3mm;flex:1;min-height:0">${GB.map(([t, d]) => `<div class="gb" style="--uc:#D97706"><h4>${E(t.split(' (')[0], 11.5)} <span style="font-size:10pt;color:#475569">(${t.split(' (')[1]}</span></h4>${d}</div>`).join('')}</div>
    ${gb('قاعدة اللعب', 'كلّ لعبة تبدأ بمثال يقوم به المعلّم أمام الصفّ، وتنتهي قبل أن يملّ التلاميذ. اللعب وسيلة للكلام، فمن يلعب بلا كلام لا يربح.', '--uc:#D97706;flex:none')}`, '#D97706'));
  // التقييم وسجلّ الصفّ
  pg.push(GP(`${H2('التقييم وسجلّ الصفّ', 'انسخ هذه الصفحة لكلّ شعبة، وضع ✓ أو الدرجة', '#475569')}
    <div style="display:flex;gap:3mm;flex:none">${gb('أدوات التقييم', lis(['<b>بطاقة الخروج</b> يوميّاً: ملاحظة سريعة.', '<b>«I can»</b> أسبوعيّاً: تقييم ذاتيّ يلوّنه التلميذ.', '<b>اختبار التقدّم</b> في الحصص ٢٠ و٤٠ و٦٠ (٢٠ درجة).', '<b>الاختبار النهائيّ</b> في الحصّة ٨٠، ثمّ الشهادة.']), 'flex:1;--uc:#475569')}${gb('اقتراح لإظهار النتائج', lis(['سجّل لكلّ تلميذ مقطعاً قصيراً (٢٠ ثانية) يعرّف فيه بنفسه في الأسبوع الأوّل والأخير، واعرضهما للأهل.', 'نظّم «يوم المحطّة» في نهايتها: يمثّل التلاميذ حوارات الوحدات أمام الأهالي.']), 'flex:1;--uc:#475569')}</div>
    <div class="gb" style="flex:1;padding:0;overflow:hidden;--ul:#47556914"><table class="gt2" style="width:100%;border-collapse:collapse;height:100%;font-size:9pt"><tr><th style="width:40mm">اسم التلميذ</th>${['اختبار ١', 'اختبار ٢', 'اختبار ٣', 'النهائيّ', 'محادثة: الأسبوع ١', 'محادثة: الأسبوع ١٦', 'ملاحظات'].map(t => `<th style="text-align:center">${t}</th>`).join('')}</tr>
      ${[...Array(20)].map((_, i) => `<tr><td>${hd(i + 1)}.</td>${'<td></td>'.repeat(7)}</tr>`).join('')}</table></div>`, '#475569'));
  return pg;
}
function outro() {
  if (ST >= 2) return outro2();
  return [GP(`${H2('نهاية المحطّة الأولى', 'ماذا يستطيع التلميذ الآن؟ ومتى ينتقل؟', '#CB4335')}
    ${gb('ما يستطيعه التلميذ في نهاية المحطّة', lis(['يحيّي ويعرّف بنفسه: الاسم والعمر وما يحبّ وما يستطيع.', 'يفهم أوامر الصفّ وينفّذها.', 'يسمّي نحو ١٠٠ كلمة من محيطه (الصفّ، الأسرة، الجسم، الحيوانات، الطعام، الألعاب، الملابس، البيت، الطقس) ويعدّ إلى ١٠.', 'يسأل ويجيب بـ ١٦ نمطاً قصيراً.', 'يعرف أصوات الحروف الـ ٢٦ و sh و ch و th و ng، ويقرأ كلمات قصيرة بالدمج.', 'يكتب الحروف الصغيرة والكبيرة وكلمات قصيرة وجملة نمطيّة.']), '--uc:#CB4335;flex:none')}
    ${gb('معيار الانتقال إلى المحطّة الثانية', 'درجة ١٢ من ٢٠ فأكثر في الاختبار النهائيّ، مع الإجابة عن سؤالين على الأقلّ من أسئلة المحادثة. من لم يبلغها يراجع وحدات ضعفه أسبوعاً أو اثنين ثمّ يُعاد اختباره، ولا يُعيد المحطّة كاملة.', '--uc:#CB4335;flex:none')}
    ${gb('التلميذ القادم من صفّ أعلى', 'تلاميذ الصفّين الخامس والسادس الموجودون في هذه المحطّة يتقدّمون عادةً أسرع: كلّفهم بأدوار «المساعد الصغير» في الأزواج، وبالمهامّ «للمتقدّم» في كلّ حصّة، ولا تُشعرهم أنّهم أُعيدوا إلى الوراء.', '--uc:#CB4335;flex:none')}
    ${gb('ملاحظات المعلّم على المحطّة', '<div style="height:100%;background:repeating-linear-gradient(to bottom,transparent 0,transparent 9mm,#CBD5E1 9mm,#CBD5E1 9.3mm)"></div>', '--uc:#CB4335;flex:1;display:flex;flex-direction:column')}`, '#CB4335')];
}

// ---------- المحطّة الثانية ----------
const S2D = ST >= 2 ? require('./s2days') : null;
function g3b(u) {
  const Uu = U[u - 1], ph = Uu.ph, S = S2D.sortCols(Uu), R = Uu.read;
  const keySort = S.cols.map((c, i) => `<b>${c}</b>: ${ph.sort.filter(w => S.of(w) === i).map(w => E(w, 10)).join('، ')}`).join(' · ');
  return GP(`${GH(u, 3)}
    <div style="display:flex;gap:2.5mm;flex:none">${gb('هدف الحصّة', `أن يقرأ التلميذ كلمات النمط ${ph.l.map(l => E(l, 11)).join(' و')} بالدمج، ويصنّفها، ويقرأ نصّاً قصيراً (٥ جمل) ويجيب عن أسئلة الفهم.`, 'flex:1.5')}${gb('المواد', 'بطاقات الأنماط، التلفاز (صفحة الكتاب)، السبّورة.', 'flex:1')}</div>
    ${steps([
      warm(u, 3),
      [7, 'النمط الجديد', `اكتب النمط كبيراً وقل صوته. ${ph.tip}. ثمّ اقرأ الكلمات المفتاحيّة بالأزرار: أشر إلى كلّ صوت ثمّ اسحب إصبعك تحت الكلمة.`, [`Look: ${ph.l[0]}. It says…`, `${ph.key[0]}. Sound it out!`, `${K.graphemes(ph.key[0]).join(' – ')}… ${ph.key[0]}!`]],
      [7, 'الدمج والقراءة', 'يقرأ الصفّ الكلمات الثماني جماعيّاً، ثمّ صفّاً صفّاً، ثمّ أفراداً. امسح كلمة وقلها ليكتبها تلميذ على السبّورة (إملاء سريع لكلمتين).', [`Read with me: ${ph.blend.slice(0, 3).join(', ')}.`, 'Who can read this word?', `Write "${ph.blend[5]}" on the board.`]],
      [6, 'أقرأ وأصنّف', 'يقرأ التلميذ كلّ كلمة في البنك ويكتبها في العمود المناسب. أنجزوا أوّل كلمتين معاً.', ['Read the word.', 'Which column?', 'Write it here.']],
      [13, 'نصّ القراءة', `<b>١.</b> اقرأ النصّ مرّتين وهم يتابعون بإصبعهم. <b>٢.</b> اشرح الكلمات الجديدة بالصورة والإشارة لا بالترجمة. <b>٣.</b> يقرأ الصفّ جماعيّاً، ثمّ في أزواج (كلّ واحد جملة). <b>٤.</b> يضعون ✓ أو ✗ وحدهم ثمّ تصحّحون معاً.`, [R.text[0], 'Follow with your finger.', 'Read with your friend.', `Is it true? "${R.q[0][0]}"`]],
      [2, 'بطاقة الخروج', 'يقرأ كلّ تلميذ كلمة من كلمات النمط على بطاقة قبل الخروج.', ['Read this word, please.']],
    ])}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;flex:1;min-height:0">
      ${gb('مفتاح التصنيف', keySort)}
      ${gb('مفتاح الصواب والخطأ', R.q.map(([s, ok], i) => `${hd(i + 1)}. ${ok ? '✓' : '✗'}`).join(' · ') + `<br><b>الكلمات البصريّة:</b> ${Uu.sight.map(w => E(w, 10)).join('، ')} — تُحفظ شكلاً ولا تُدمج.`)}
      ${gb('انتبه', lis([ph.tip, 'لا تترجم النصّ جملةً جملة؛ اسأل أسئلة سهلة بالإنكليزيّة: Who? Where? What?']))}
      ${gb('تمايز', '<b>للمتعثّر:</b> يقرأ الكلمات بالأزرار فقط، وجملة واحدة من النصّ مع صديقه.<br><b>للمتقدّم:</b> يكتب جملة جديدة فيها كلمتان من النمط.')}</div>`, Uu.col);
}
function g4b(u) {
  const Uu = U[u - 1], R = Uu.read;
  const picks = [0, 2, 4, 6].map(k => Uu.words[k][0]);
  return GP(`${GH(u, 4)}
    <div style="display:flex;gap:2.5mm;flex:none">${gb('هدف الحصّة', `أن يكتب التلميذ كلمات الوحدة، ويكمل جملاً، ويرتّب جملة مبعثرة، ويكتب ٣ جمل عن نفسه بالنمط: ${E(Uu.write[0], 10.5)}`, 'flex:1.6')}${gb('المواد', 'السبّورة بأسطر، أقلام رصاص، بطاقات كلمات مبعثرة.', 'flex:1')}</div>
    ${steps([
      warm(u, 4),
      [6, 'إملاء الكلمات البصريّة', `قل الكلمة واستعملها في جملة، ثمّ يكتبونها على دفتر جانبيّ: ${Uu.sight.map(w => E(w, 10)).join(' ')}. صحّحوا معاً فوراً.`, Uu.sight.map(w => `Write: ${w}.`)],
      [7, 'بناء الجملة', 'اكتب على السبّورة كلمات جملة مبعثرة على بطاقات، وادعُ تلاميذ لترتيبها. ذكّرهم: <b>حرف كبير في البداية، ونقطة في النهاية، ومسافة بين الكلمات</b>.', [`Put the words in order.`, 'Capital letter at the start.', 'Full stop at the end!']],
      [17, 'الكتاب', 'تتبّع الكلمات ثمّ كتابتها، ثمّ إكمال الجمل من البنك، ثمّ ترتيب الجملتين، ثمّ «Write about you». تجوّل وصحّح بالقلم الأخضر لا الأحمر.', ['Trace the words.', 'Look and complete.', 'Write about you.']],
      [3, 'عرض الأعمال', 'يقرأ ثلاثة تلاميذ جملهم عن أنفسهم، ويصفّق الصفّ.', ['Read your sentences, please.', 'Great writing!']],
      [2, 'بطاقة الخروج', 'يقول كلّ تلميذ جملة واحدة عن نفسه بنمط الوحدة.', [Uu.pat.ex[1]]],
    ])}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;flex:1;min-height:0">
      ${gb('مفتاح «Look and complete»', picks.map((w, k) => `${hd(k + 1)}. ${E(Uu.write[k % 2].replace('____', w), 10)}`).join('<br>'))}
      ${gb('مفتاح الترتيب', `${E(R.text[1], 10)}<br>${E(R.text[3], 10)}`)}
      ${gb('أخطاء شائعة في كتابة الجمل', lis(['نسيان الحرف الكبير في أوّل الجملة وفي الأسماء (Adam, Karbala, Sunday).', 'نسيان النقطة أو المسافة بين الكلمات.', ...Uu.err.slice(0, 1)]))}
      ${gb('تمايز', '<b>للمتعثّر:</b> ينسخ الجملة النموذجيّة ثمّ يغيّر كلمة واحدة.<br><b>للمتقدّم:</b> يكتب ٥ جمل ويضيف and أو but.')}</div>`, Uu.col);
}
function patternsPage() {
  return GP(`${H2(`دليل الأصوات (٢): أنماط المحطّة ${M.ord}`, M.phSub || 'حروف متجاورة وحروف علّة طويلة، بترتيب تعليمها', '#7C3AED')}
    <div class="gb" style="flex:1;padding:0;overflow:hidden;--uc:#7C3AED;--ul:#7C3AED1A"><table class="gt2" style="width:100%;border-collapse:collapse;height:100%"><tr><th style="width:10mm">الوحدة</th><th style="width:34mm">النمط</th><th>كيف يُلفظ؟</th><th style="width:44mm">كلمات مفتاحيّة</th></tr>
      ${U.map((x, i) => `<tr><td style="text-align:center;font-weight:900;color:${x.col}">${hd(i + 1)}</td><td style="direction:ltr;text-align:left">${E(x.ph.l.join(' '), 11)}</td><td style="font-size:9pt;line-height:1.35">${x.ph.tip}</td><td style="direction:ltr;text-align:left">${E(x.ph.key.join(', '), 9.5)}</td></tr>`).join('')}</table></div>
    ${gb('قاعدة ذهبيّة', 'نقرأ بالأصوات لا بالحروف: الحرفان المتجاوران (bl, st) يُقرآن متّصلين بلا حركة بينهما، والحرفان اللذان يمثّلان صوتاً واحداً (ee, ai, oa) نقرؤهما صوتاً واحداً.', '--uc:#7C3AED;flex:none')}`, '#7C3AED');
}
function outro2() {
  return [GP(`${H2(`نهاية المحطّة ${M.ord}`, 'ماذا يستطيع التلميذ الآن؟ ومتى ينتقل؟', '#CB4335')}
    ${gb('ما يستطيعه التلميذ في نهاية المحطّة', lis(M.outro || ['يتحدّث عن مدرسته ويومه ومدينته وعائلته وهواياته بجمل كاملة.', 'يسأل ويجيب بـ ١٦ نمطاً: Is this…? / How many…? / Do you like…? / Can a…? / Where is…? / What time is it? …', 'يعرف نحو ١٣٠ كلمة جديدة، ويقول الأيّام والأعداد إلى ٢٠ والساعة.', 'يقرأ كلمات فيها حروف متجاورة وحروف علّة طويلة (a_e, ee, ai, oa, oo, ar…)، ونصّاً قصيراً من خمس جمل ويجيب عن أسئلته.', 'يكتب جملاً صحيحة بحرف كبير ونقطة، وفقرة من ٣–٥ جمل عن نفسه.']), '--uc:#CB4335;flex:none')}
    ${gb(M.last ? 'معيار إتمام البرنامج' : `معيار الانتقال إلى المحطّة ${M.next}`, 'درجة ١٢ من ٢٠ فأكثر في الاختبار النهائيّ، مع الإجابة عن سؤالين على الأقلّ من أسئلة المحادثة، وقراءة نصّ الوحدة ١٦ بأخطاء قليلة. من لم يبلغها يراجع وحدات ضعفه أسبوعاً أو اثنين ثمّ يُعاد اختباره.', '--uc:#CB4335;flex:none')}
    ${gb('التلميذ القادم من صفّ أعلى', 'كلّف التلاميذ الأسرع بقراءة النصّ لزملائهم، وكتابة جمل إضافيّة، وقيادة الحوار في الأزواج.', '--uc:#CB4335;flex:none')}
    ${gb('ملاحظات المعلّم على المحطّة', '<div style="height:100%;background:repeating-linear-gradient(to bottom,transparent 0,transparent 9mm,#CBD5E1 9mm,#CBD5E1 9.3mm)"></div>', '--uc:#CB4335;flex:1;display:flex;flex-direction:column')}`, '#CB4335')];
}

const pages = [...intro()];
for (let u = 1; u <= 16; u++) pages.push(g1(u), g2(u), ST >= 2 ? g3b(u) : g3(u), ST >= 2 ? g4b(u) : g4(u), g5(u));
pages.push(...outro());
console.log('guide pages', pages.length);
require('../../arabic-reading-levels/src/common').renderPDF(pages, path.join(ROOT, `output/station${ST}-teacher-guide.pdf`), { css: CSS });
