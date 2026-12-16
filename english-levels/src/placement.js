// اختبار تحديد المستوى لمحطّات الإنكليزيّة — نسخة لكلّ صفّ (الأوّل–السادس) + ورقة المعلّم + سجلّ الصفّ
// الجزء n يقيس محتوى المحطّة n. ينجح التلميذ في الجزء بـ 7/10 فأكثر. المحطّة = أوّل جزء لم ينجح فيه (ومن نجح في الكلّ → المحطّة ٦).
// التشغيل: node english-levels/src/placement.js → english-levels/output/placement/
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, '../output/placement');
const ART = path.join(__dirname, '../art/s1');
const img = n => `<img src="data:image/webp;base64,${fs.readFileSync(path.join(ART, n + '.webp')).toString('base64')}">`;
const COL = ['#C62828', '#1E4FA8', '#1F7A3A', '#0E8A8C', '#E8740C', '#6D4C2F'];
const SNAME = ['Hello, English!', 'My World', 'Our World', 'Big World', 'Explorers', 'Ready for the World'];
const ORD = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة'];
const GR = ['الأوّل', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'];
const PARTS_FOR = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 6 }; // عدد الأجزاء لكلّ صفّ
const sw = c => `<span class="sw" style="background:${c}"></span>`;
const dg = d => `<span class="dg">${d}</span>`;

// الجزء ١: استماع (٥) + صورة وكلمة (٥)
const LISTEN = [['cat', [img('dog'), img('cat'), img('fish')], 1], ['banana', [img('apple'), img('grapes'), img('banana')], 2],
  ['red', [sw('#2E9E4F'), sw('#D62828'), sw('#2563EB')], 1], ['six', [dg(9), dg(3), dg(6)], 2], ['tree', [img('house'), img('tree'), img('car')], 1]];
const LOOK = [['ball', ['bag', 'ball', 'bed'], 1], ['sun', ['sun', 'six', 'sock'], 0], ['egg', ['ear', 'eat', 'egg'], 2], ['pen', ['pin', 'pen', 'ten'], 1], ['bird', ['bird', 'book', 'bed'], 0]];
// الأجزاء ٢–٦: [الجملة، الخيارات، رقم الصحيح]
const P = [null,
  [["Is this the library? Yes, it ___ .", ['is', 'are', 'am'], 0], ["The day after Monday is ___ .", ['Sunday', 'Tuesday', 'Thursday'], 1],
    ['15 = ___', ['fifty', 'five', 'fifteen'], 2], ["I ___ breakfast at seven o'clock.", ['have', 'has', 'am'], 0],
    ["I like apples, but I don't ___ fish.", ['likes', 'like', 'liking'], 1], ['A doctor works in a ___ .', ['farm', 'school', 'hospital'], 2],
    ['A fish can ___ .', ['swim', 'fly', 'run'], 0], ["Where is my pen? It's ___ the bag.", ['at', 'in', 'of'], 1],
    ["It's cold. Put on your ___ .", ['shorts', 'sandals', 'coat'], 2], ['What time is it? It\'s ___ .', ["seven o'clock", 'seven years', 'seven apples'], 0]],
  [['Look! Noor ___ a book now.', ['reads', 'is reading', 'read'], 1], ['Yesterday, we ___ at home.', ['were', 'was', 'are'], 0],
    ['Last weekend, I ___ football.', ['play', 'playing', 'played'], 2], ['An elephant is ___ than a cat.', ['bigger', 'big', 'biggest'], 0],
    ['There ___ two books on the desk.', ['is', 'are', 'am'], 1], ['Is there ___ milk in the fridge?', ['a', 'many', 'any'], 2],
    ['Tomorrow, I am going ___ visit my grandma.', ['to', 'at', 'for'], 0], ['February is the ___ month of the year.', ['two', 'second', 'twice'], 1],
    ['Yesterday, Adam ___ to the park.', ['goed', 'go', 'went'], 2], ['Can you swim? Yes, I ___ .', ['can', 'do', 'am'], 0]],
  [['I ___ brush my teeth before bed.', ['yesterday', 'always', 'tomorrow'], 1], ["You ___ eat a lot of sweets. It's bad for you.", ['should', 'can', "shouldn't"], 2],
    ['The blue whale is the ___ animal in the world.', ['biggest', 'bigger', 'big'], 0], ['How ___ water do you drink every day?', ['many', 'much', 'old'], 1],
    ['I ___ TV when the phone rang.', ['am watching', 'watch', 'was watching'], 2], ['___ you go to school yesterday?', ['Did', 'Do', 'Were'], 0],
    ['Have you ever ___ a camel?', ['ride', 'ridden', 'rode'], 1], ['I love ___ football.', ['play', 'played', 'playing'], 2],
    ["I can't reach the shelf. I'm not tall ___ .", ['enough', 'too', 'very'], 0], ['When I grow up, I want ___ a doctor.', ['be', 'to be', 'being'], 1]],
  [['My grandpa ___ use an oil lamp. Now he has electric lights.', ['uses to', 'using', 'used to'], 2], ['I have ___ finished my homework.', ['just', 'yet', 'ago'], 0],
    ['Have you done your homework ___ ?', ['already', 'yet', 'just'], 1], ['The man ___ helped us was very kind.', ['which', 'where', 'who'], 2],
    ['This bread ___ made in Karbala yesterday.', ['was', 'were', 'did'], 0], ['If it rains tomorrow, we ___ stay at home.', ['would', 'will', 'are'], 1],
    ['Adam is as tall ___ Noor.', ['than', 'like', 'as'], 2], ['I was tired, ___ I went to bed early.', ['so', 'because', 'but'], 0],
    ['She sings ___ .', ['beautiful', 'beautifully', 'beauty'], 1], ['Children ___ not allowed to play here.', ['is', 'do', 'are'], 2]],
  [['There are only ___ apples left.', ['a few', 'a little', 'much'], 0], ['If you heat ice, it ___ .', ['melting', 'melts', 'will melted'], 1],
    ['This is the school ___ my father studied.', ['which', 'who', 'where'], 2], ['The pyramids ___ built thousands of years ago.', ['were', 'are', 'have'], 0],
    ["I'm good at ___ stories.", ['write', 'writing', 'to write'], 1], ['Look at those dark clouds! It ___ rain.', ['will to', 'goes to', 'is going to'], 2],
    ["You ___ cross the road at a red light.", ["mustn't", 'must', 'have'], 0], ["Please turn ___ the light. It's dark.", ['in', 'on', 'at'], 1],
    ["You're Iraqi, ___ ?", ['are you', "don't you", "aren't you"], 2], ['I have lived in Karbala ___ 2015.', ['since', 'for', 'ago'], 0]],
];
const L = 'abc';

const part1 = () => `<div class="sub">A. Listen and circle. <i dir="rtl">استمع وضع دائرة حول الصورة</i></div>
<div class="lg">${LISTEN.map(([, o], i) => `<div class="li"><b>${i + 1}</b>${o.map((x, k) => `<div class="pc"><span class="lt">${L[k]}</span>${x}</div>`).join('')}</div>`).join('')}</div>
<div class="sub">B. Look and circle the word. <i dir="rtl">انظر وضع دائرة حول الكلمة</i></div>
<div class="lw">${LOOK.map(([p, o], i) => `<div class="wi"><b>${i + 6}</b>${img(p)}<div class="ws">${o.map(w => `<span>${w}</span>`).join('')}</div></div>`).join('')}</div>`;
const partN = n => `<div class="sub">Circle the correct answer. <i dir="rtl">ضع دائرة حول الإجابة الصحيحة</i></div>
<ol class="it">${P[n - 1].map(([s, o], i) => `<li><b>${i + 1}.</b><span class="s">${s}</span><span class="o">${o.map((x, k) => `<span>${L[k]}) ${x}</span>`).join('')}</span></li>`).join('')}</ol>`;
const part = n => `<section class="pt" style="--c:${COL[n - 1]}"><div class="ph"><span class="pn">Part ${n}</span><span class="pd">${n === 1 ? 'Words and pictures' : ['', '', 'Everyday English', 'Sentences', 'Grammar', 'More grammar', 'Advanced grammar'][n]}</span><span class="sc">Score: ____ / 10</span></div>${n === 1 ? part1() : partN(n)}</section>`;

const head = g => `<div class="hd"><div>ابتدائيّة براعم كربلاء الأهليّة<br>محطّات الإنكليزيّة</div><div class="c"><b>اختبار تحديد المستوى</b>Placement Test · Grade ${g}</div><div class="l">الصف: ${GR[g - 1]} الابتدائي<br>2026 – 2027</div></div>
<div class="nm"><span>Name / الاسم: ...........................................................</span><span>Class / الشعبة: ..........</span><span>Date: ....../....../2026</span></div>
<div class="ins" dir="rtl">اقرأ كلّ سؤال وضع دائرة حول إجابة واحدة. إذا لم تعرف الإجابة فاتركها وانتقل إلى التالي. هذا الاختبار ليس للدرجات، بل ليعرف معلّمك المحطّة المناسبة لك 🙂</div>`;
const test = g => `<div class="pg">${head(g)}${Array.from({ length: PARTS_FOR[g] }, (_, i) => part(i + 1)).join('')}
<div class="tot"><span>Total: ____ / ${PARTS_FOR[g] * 10}</span><span dir="rtl">المحطّة المقرّرة: ............ &nbsp; توقيع المعلّم: ..................</span></div></div>`;

// ورقة المعلّم
const key = n => n === 1 ? [...LISTEN.map((x, i) => `${i + 1}-${L[x[2]]}`), ...LOOK.map((x, i) => `${i + 6}-${L[x[2]]}`)].join('  ') : P[n - 1].map((x, i) => `${i + 1}-${L[x[2]]}`).join('  ');
const teacher = `<div class="pg tp" dir="rtl">
<div class="hd"><div>ابتدائيّة براعم كربلاء الأهليّة<br>محطّات الإنكليزيّة</div><div class="c"><b>ورقة المعلّم</b>اختبار تحديد المستوى · للصفوف كلّها</div><div class="l">2026 – 2027<br>سرّيّة: لا تُوزَّع</div></div>
<h3>فكرة الاختبار</h3>
<ul><li>الجزء <b>١</b> يقيس محتوى المحطّة الأولى، والجزء <b>٢</b> محتوى الثانية… وهكذا حتى الجزء <b>٦</b>. كلّ جزء ١٠ أسئلة بدرجة واحدة.</li>
<li>عدد الأجزاء يزيد مع الصف: الأوّل جزءان، الثاني ٣، الثالث ٤، الرابع ٥، الخامس والسادس ٦. الأسئلة نفسها في كلّ الصفوف حتى يكون المعيار واحداً.</li>
<li>الزمن: ١٥ دقيقة للأوّل والثاني، ٢٥ للثالث والرابع، ٣٥ للخامس والسادس. يُجرى في الصفّ بلا إعلان مسبق ولا مراجعة.</li></ul>
<h3>قاعدة التوزيع</h3>
<div class="rule">ينجح التلميذ في الجزء إذا حصل على <b>٧ من ١٠ فأكثر</b>. تبدأ من الجزء ١: <b>المحطّة = رقم أوّل جزء لم ينجح فيه</b>. من نجح في كلّ الأجزاء: المحطّة السادسة (وفي الصفوف ١–٤ يُعطى الجزء التالي من نسخة الصف الأعلى).</div>
<table class="rt"><tr><th>النتيجة</th><th>المحطّة</th></tr>
${[['أقلّ من ٧ في الجزء ١', 1], ['نجح في ١ ولم ينجح في ٢', 2], ['نجح في ١–٢ ولم ينجح في ٣', 3], ['نجح في ١–٣ ولم ينجح في ٤', 4], ['نجح في ١–٤ ولم ينجح في ٥', 5], ['نجح في ١–٥ (أو في الكلّ)', 6]].map(([a, s]) => `<tr><td>${a}</td><td><span class="chip" style="background:${COL[s - 1]}">المحطّة ${ORD[s - 1]} · ${SNAME[s - 1]}</span></td></tr>`).join('')}</table>
<p class="nt">مثال: تلميذ في الرابع حصل على ٩، ٨، ٥، ٦، ٢ ← نجح في ١ و٢ ولم ينجح في ٣ ← <b>المحطّة الثالثة</b>، حتى لو كانت درجته في الجزء ٤ أعلى من الجزء ٣.</p>
<h3>إجراء الجزء ١ (استماع)</h3>
<ul><li>اقرأ كلّ كلمة مرّتين بوضوح، ولا تشِر إلى الصورة ولا تترجم: <b dir="ltr">1. cat &nbsp; 2. banana &nbsp; 3. red &nbsp; 4. six &nbsp; 5. tree</b></li>
<li>للصفّين الأوّل والثاني: اقرأ جمل الجزء ٢ بصوت عالٍ مرّتين، بالإنكليزيّة فقط.</li></ul>
<h3>مفتاح الإجابة</h3>
<div class="keys" dir="ltr">${[1, 2, 3, 4, 5, 6].map(n => `<div class="k" style="--c:${COL[n - 1]}"><b>Part ${n}</b><span>${key(n)}</span></div>`).join('')}</div>
<h3>ملاحظات</h3>
<ul><li>درجة النجاح ٧/١٠ قابلة للتعديل بعد التجربة الأولى إذا تكدّس التلاميذ في محطّة واحدة.</li>
<li>التلميذ الذي يقع على الحدّ (٦ أو ٧) يُراقَب أسبوعين، ويُنقل بقرار المعلّم إن لزم.</li>
<li>الاختبار مكتوب فقط، ولا يقيس المحادثة. يُستحسن سؤال شفهيّ قصير للحالات المتردّدة: <span dir="ltr">What's your name? How old are you? What did you do yesterday?</span></li></ul>
</div>`;

const record = `<div class="pg tp" dir="rtl">
<div class="hd"><div>ابتدائيّة براعم كربلاء الأهليّة<br>محطّات الإنكليزيّة</div><div class="c"><b>سجلّ نتائج تحديد المستوى</b>الصف: .............. الشعبة: ........</div><div class="l">المعلّم: ..................<br>التاريخ: ....../....../2026</div></div>
<table class="rec"><tr><th>ت</th><th>اسم التلميذ</th>${[1, 2, 3, 4, 5, 6].map(n => `<th style="background:${COL[n - 1]}">ج${n}</th>`).join('')}<th>المجموع</th><th>المحطّة</th><th>ملاحظات</th></tr>
${Array.from({ length: 30 }, (_, i) => `<tr><td>${i + 1}</td><td></td>${'<td></td>'.repeat(9)}</tr>`).join('')}</table>
<div class="sum">${[1, 2, 3, 4, 5, 6].map(n => `<span style="border-color:${COL[n - 1]}">المحطّة ${ORD[n - 1]}: ......</span>`).join('')}</div></div>`;

const CSS = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Fredoka:wght@500;600;700&display=swap');
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Fredoka,Cairo;color:#1f2937}
.pg{width:210mm;padding:9mm 11mm 8mm;break-after:page}.pg:last-child{break-after:auto}
.hd{direction:rtl;font-family:Cairo;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border:.6mm solid #1B2A4A;border-radius:3mm;padding:2mm 5mm;font-size:10pt;font-weight:700;line-height:1.55;color:#1B2A4A}
.hd .c{text-align:center}.hd .c b{display:block;font-size:16pt;font-weight:900;line-height:1.3}.hd .l{text-align:left}
.nm{display:flex;justify-content:space-between;font-size:11pt;font-weight:600;margin-top:2.5mm}
.ins{font-family:Cairo;font-size:10pt;font-weight:700;background:#FFF7E0;border:.3mm solid #C9A227;border-radius:2mm;padding:1mm 3mm;margin-top:2mm;text-align:center}
.pt{border:.5mm solid var(--c);border-radius:3mm;margin-top:2.4mm;padding:0 4mm 2mm;break-inside:avoid}
.ph{display:flex;align-items:center;gap:3mm;margin:0 -4mm;padding:1.2mm 4mm;background:var(--c);color:#fff;border-radius:2.4mm 2.4mm 0 0}
.pn{font-size:13pt;font-weight:700}.pd{flex:1;font-size:11pt;font-weight:500;opacity:.9}.sc{background:#fff;color:var(--c);border-radius:1.5mm;padding:0 2.5mm;font-size:10.5pt;font-weight:700}
.sub{font-size:11.5pt;font-weight:600;margin-top:1.6mm}.sub i{font-family:Cairo;font-style:normal;font-size:9.5pt;color:#64748b;margin-left:2mm}
.lg{display:grid;grid-template-columns:1fr;gap:1.2mm;margin-top:1mm}
.li{display:flex;align-items:center;gap:6mm}.li>b{width:6mm;font-size:12pt}
.pc{display:flex;align-items:center;gap:1.5mm;width:38mm}.pc img{height:12mm;width:20mm;object-fit:contain}.lt{font-weight:700;color:#64748b}
.sw{display:inline-block;width:14mm;height:10mm;border-radius:2mm;border:.4mm solid #333}.dg{display:inline-flex;width:14mm;height:12mm;align-items:center;justify-content:center;font-size:22pt;font-weight:700}
.lw{display:grid;grid-template-columns:repeat(5,1fr);gap:2mm;margin-top:1mm}
.wi{border:.3mm dashed #cbd5e1;border-radius:2mm;padding:1mm;text-align:center;position:relative}.wi b{position:absolute;left:1.5mm;top:.5mm;font-size:10.5pt}
.wi img{height:14mm;width:100%;object-fit:contain}.ws{display:flex;justify-content:space-around;font-size:12pt;font-weight:600}
.it{margin:1mm 0 0 6mm;font-size:11.5pt;line-height:1.75}.it li{font-weight:600}
.it{list-style:none;margin-left:1mm;font-size:11pt;line-height:1.65}.it li{display:flex;gap:1.5mm}.it li b{width:6mm}.it .s{flex:1}.it .o{display:grid;grid-template-columns:repeat(3,auto);gap:4mm;font-weight:500}.it .o span{white-space:nowrap}
.tot{display:flex;justify-content:space-between;align-items:center;margin-top:3mm;border-top:.4mm solid #1B2A4A;padding-top:2mm;font-size:12pt;font-weight:700}.tot span[dir]{font-family:Cairo;font-size:10.5pt}
.tp{font-family:Cairo}.tp h3{font-size:12pt;font-weight:800;color:#1B2A4A;margin:2mm 0 .6mm;border-right:1.5mm solid #C9A227;padding-right:2mm}
.tp ul{margin-right:6mm;font-size:10pt;font-weight:600;line-height:1.6}.rule{background:#EEF2FF;border-radius:2mm;padding:2mm 4mm;font-size:11pt;font-weight:700;line-height:1.75}
.rt{width:100%;border-collapse:collapse;margin-top:1.5mm;font-size:10.5pt}.rt th,.rt td{border:.3mm solid #cbd5e1;padding:.6mm 3mm;font-weight:700}.rt th{background:#1B2A4A;color:#fff}
.chip{color:#fff;border-radius:1.5mm;padding:0 2.5mm;font-size:10pt}
.nt{font-size:10.5pt;font-weight:600;margin-top:1.5mm;line-height:1.7}
.keys{display:grid;grid-template-columns:1fr 1fr;gap:1.5mm;font-family:Fredoka}.k{border:.4mm solid var(--c);border-radius:2mm;padding:1mm 3mm;font-size:10.5pt;line-height:1.6}.k b{color:var(--c);display:block}
.rec{width:100%;border-collapse:collapse;margin-top:3mm;font-size:10pt}.rec th{background:#1B2A4A;color:#fff;font-weight:700;padding:1mm}.rec td,.rec th{border:.3mm solid #94a3b8;height:7.4mm;text-align:center}
.rec td:nth-child(2){width:55mm}.rec td:last-child{width:30mm}
.sum{display:flex;flex-wrap:wrap;gap:2mm;margin-top:3mm;font-size:10pt;font-weight:700}.sum span{border:.5mm solid;border-radius:2mm;padding:.5mm 3mm}`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  const render = async (name, body) => {
    await p.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const of = await p.evaluate(() => [...document.querySelectorAll('.it li, .ws, .li')].filter(e => e.scrollWidth > e.clientWidth + 2).length);
    if (of) console.log(name, 'overflow', of);
    await p.pdf({ path: path.join(OUT, name + '.pdf'), width: '210mm', height: '297mm', printBackground: true });
  };
  const files = [];
  for (let g = 1; g <= 6; g++) { await render(`placement-grade${g}`, test(g)); files.push(`placement-grade${g}.pdf`); }
  await render('placement-teacher', teacher); await render('placement-record', record);
  execSync(`pdfunite ${files.join(' ')} placement-teacher.pdf placement-record.pdf placement-all.pdf`, { cwd: OUT });
  await b.close(); console.log('ok');
})();
