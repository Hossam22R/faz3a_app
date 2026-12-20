// الرياضيّات – ملخّص مادّة امتحان الشهر الثاني للثاني والثالث (براعم كربلاء)
// الموضوعات مأخوذة من جولات واجب الرياضيّات اليوميّة للصفّين (daily-cards/math2..8.js)، لا من نسخ أسئلة.
// كلّ معادلة بسيطة تُفحص آليّاً. التشغيل: node exams/baraem-math23-month2/build.js
const path = require('path'); const { execSync } = require('child_process'); const { chromium } = require('playwright');
const OUT = __dirname;
const NAME = { 2: 'الثاني', 3: 'الثالث' };
const C = { 2: '#EA580C', 3: '#16A34A' };
const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const box = (t, items, side = '') => `<section class="bx"><h2>${t}</h2>${side ? `<div class="flex"><div style="flex:1">${li(items)}</div>${side}</div>` : li(items)}</section>`;
const eg = t => `<span class="eg">${t}</span>`;
const tip = t => `<span class="tip">انتبه:</span> ${t}`;
const vt = rows => `<table class="vt" dir="ltr">${rows.map(r => r === '-' ? '<tr class="ln"><td colspan="2"></td></tr>' : `<tr><td class="op">${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
const vts = (...a) => `<div class="vts">${a.join('')}</div>`;
const V = (a, op, b) => { const r = { '+': a + b, '−': a - b, '×': a * b }[op]; return vt([['', a], [op, b], '-', ['', r]]); };
// تمارين: [نصّ يظهر، الناتج]
const prac = (items) => `<section class="bx pr"><h2>تدرّب وحدك</h2><div class="its">${items.map(([q], j) => `<span><i>${j + 1})</i>${q} = ……</span>`).join('')}</div></section>`;
const OPF = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b };
const P = list => list.map(([a, o, b]) => [`${a} ${o} ${b}`, OPF[o](a, b)]);

const PR = {
  2: P([[47, '+', 25], [36, '+', 48], [58, '+', 33], [29, '+', 64], [82, '−', 47], [70, '−', 36], [64, '−', 28], [91, '−', 55]]),
  3: P([[457, '+', 386], [609, '+', 275], [724, '−', 368], [800, '−', 437], [32, '×', 3], [41, '×', 2], [8, '×', 6], [7, '×', 9]]),
};
const WP = {
  2: ['في الصفِّ 26 كتاباً للقصص و37 كتاباً للرسم. كم كتاباً في الصفّ؟', '26 + 37 = 63 كتاباً'],
  3: ['في البستانِ 6 صفوفٍ من النخيل، في كلِّ صفٍّ 8 نخلات. كم نخلةً في البستان؟', '6 × 8 = 48 نخلة'],
};

/* ======================= الملخّصات ======================= */
const SUM = {
  2: [
    box('الآحاد والعشرات', [
      'العدد المكوّن من رقمين فيه مرتبتان: <b>الآحاد</b> على اليمين و<b>العشرات</b> على اليسار.',
      `${eg('47')} = 4 عشرات و7 آحاد = ${eg('40 + 7')} &nbsp;&nbsp; ${eg('90')} = 9 عشرات و0 آحاد`,
      '<b>للمقارنة:</b> نقارن العشرات أوّلاً، وإذا تساوت نقارن الآحاد.',
      `${eg('63 &gt; 58')} (6 عشرات أكثر من 5) &nbsp;&nbsp; ${eg('74 &lt; 79')} (العشرات متساوية و4 أقلّ من 9)`,
    ]),
    box('الجمع بدون حمل', [
      'نكتب الآحاد تحت الآحاد والعشرات تحت العشرات، ونبدأ الجمع من <b>الآحاد</b> ثمّ العشرات.',
      `${eg('53 + 36 = 89')} : الآحاد ${eg('3 + 6 = 9')} والعشرات ${eg('5 + 3 = 8')}`,
    ], vts(V(53, '+', 36))),
    box('الجمع مع الحمل (إعادة التجميع)', [
      'إذا كان مجموع الآحاد 10 أو أكثر نكتب <b>الآحاد</b> تحت الخطّ، ونحمل <b>1</b> (عشرة واحدة) إلى العشرات.',
      `${eg('36 + 27')} : الآحاد ${eg('6 + 7 = 13')} نكتب 3 ونحمل 1، والعشرات ${eg('1 + 3 + 2 = 6')} ، فالناتج ${eg('63')}`,
      `أمثلة: ${eg('45 + 38 = 83')} &nbsp; ${eg('58 + 24 = 82')} &nbsp; ${eg('19 + 66 = 85')}`,
      tip('لا تنسَ إضافة الـ 1 المحمول إلى العشرات.'),
    ], vts(V(36, '+', 27), V(45, '+', 38))),
    box('الطرح بدون استلاف', [
      'نبدأ من الآحاد: الرقم العلويّ أكبر، فنطرح مباشرةً، ثمّ العشرات.',
      `${eg('79 − 42 = 37')} : الآحاد ${eg('9 − 2 = 7')} والعشرات ${eg('7 − 4 = 3')}`,
    ], vts(V(79, '−', 42))),
    box('الطرح مع الاستلاف', [
      'إذا كان رقم الآحاد في الأعلى <b>أصغر</b> نستلف عشرة واحدة من العشرات، فيزيد الآحاد 10 وتنقص العشرات 1.',
      `${eg('64 − 37')} : 4 أصغر من 7 فنستلف ← ${eg('14 − 7 = 7')} ، والعشرات ${eg('5 − 3 = 2')} ، فالناتج ${eg('27')}`,
      `الطرح من الصفر: ${eg('80 − 26')} ← ${eg('10 − 6 = 4')} و ${eg('7 − 2 = 5')} ، فالناتج ${eg('54')}`,
      `<b>التحقّق:</b> نجمع الناتج مع المطروح: ${eg('27 + 37 = 64')} ✓`,
    ], vts(V(64, '−', 37), V(80, '−', 26))),
    box('المسائل الكلاميّة', [
      '<b>نجمع</b> عندما نضع شيئين معاً: (كم المجموع؟ كم صار؟ أعطاه أكثر، صعد، وجد).',
      '<b>نطرح</b> عندما ينقص الشيء: (كم بقي؟ أعطى، أكل، نزل، كم الفرق؟).',
      `في الحافلة 38 تلميذاً، ثمّ صعد 17 تلميذاً. كم صاروا؟ ← ${eg('38 + 17 = 55')} تلميذاً`,
      `مع سارة 52 قلماً، أعطت أختها 27 قلماً. كم بقي معها؟ ← ${eg('52 − 27 = 25')} قلماً`,
      tip('نكتب الجواب مع اسم الشيء (قلماً، تلميذاً، وردة).'),
    ]),
  ],
  3: [
    box('الآحاد والعشرات والمئات', [
      'العدد المكوّن من ثلاثة أرقام فيه: <b>آحاد</b> و<b>عشرات</b> و<b>مئات</b> (من اليمين).',
      `${eg('586')} = 5 مئات و8 عشرات و6 آحاد = ${eg('500 + 80 + 6')} &nbsp; ${eg('407 = 400 + 7')}`,
      `<b>المقارنة:</b> نبدأ بالمئات، ثمّ العشرات، ثمّ الآحاد: ${eg('832 &gt; 823')} &nbsp; ${eg('609 &lt; 690')}`,
    ]),
    box('جمع الأعداد المكوّنة من ثلاثة أرقام', [
      'نرتّب المراتب تحت بعضها، ونجمع من <b>الآحاد</b> ثمّ العشرات ثمّ المئات، وإذا زاد مجموع مرتبة على 9 نحمل 1 إلى المرتبة التالية.',
      `${eg('386 + 245')} : الآحاد ${eg('6 + 5 = 11')} نكتب 1 ونحمل 1، العشرات ${eg('1 + 8 + 4 = 13')} نكتب 3 ونحمل 1، المئات ${eg('1 + 3 + 2 = 6')} ← ${eg('631')}`,
      `أمثلة: ${eg('507 + 278 = 785')} &nbsp; ${eg('458 + 367 = 825')}`,
    ], vts(V(386, '+', 245), V(507, '+', 278))),
    box('طرح الأعداد المكوّنة من ثلاثة أرقام', [
      'نبدأ من الآحاد، وإذا كان الرقم العلويّ أصغر نستلف 1 من المرتبة التي على يساره.',
      `${eg('832 − 465 = 367')} &nbsp; التحقّق: ${eg('367 + 465 = 832')} ✓`,
      `<b>الطرح من الأصفار:</b> ${eg('700 − 362')} : نستلف من المئات، فتصير 7 ← 6، والعشرات 0 ← 9، والآحاد 0 ← 10 ← الناتج ${eg('338')}`,
      tip('عند الاستلاف من صفر نذهب إلى المئات، فيصير صفر العشرات 9.'),
    ], vts(V(832, '−', 465), V(700, '−', 362))),
    box('معنى الضرب', [
      '<b>الضرب جمع متكرّر</b> لأعداد متساوية: 4 مجموعات في كلّ منها 3 ← ' + `${eg('3 + 3 + 3 + 3 = 12')} أي ${eg('4 × 3 = 12')}`,
      `<b>الترتيب لا يغيّر الناتج:</b> ${eg('6 × 7 = 42')} و ${eg('7 × 6 = 42')}`,
      `الضرب في 1 يعطي العدد نفسه: ${eg('9 × 1 = 9')} ، والضرب في 0 يعطي صفراً: ${eg('8 × 0 = 0')}`,
      `<b>المصفوفة:</b> 5 صفوف في كلّ صفّ 6 مقاعد ← ${eg('5 × 6 = 30')} مقعداً`,
    ]),
    `<section class="bx"><h2>جدول الضرب (احفظه)</h2>${(() => {
      let h = '<table class="mt" dir="ltr"><tr><th>×</th>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => `<th>${x}</th>`).join('') + '</tr>';
      for (let r = 1; r <= 10; r++) h += `<tr><th>${r}</th>` + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(c => `<td>${r * c}</td>`).join('') + '</tr>';
      return h + '</table>';
    })()}<div class="note">الأصعب للحفظ: ${eg('6 × 7 = 42')} ، ${eg('7 × 8 = 56')} ، ${eg('8 × 9 = 72')} ، ${eg('9 × 6 = 54')} ، ${eg('6 × 8 = 48')} ، ${eg('7 × 9 = 63')}</div></section>`,
    box('ضرب عدد من رقمين في عدد من رقم واحد', [
      'نضرب <b>الآحاد</b> أوّلاً، ثمّ <b>العشرات</b>، ونكتب كلّ ناتج في مرتبته.',
      `${eg('43 × 2')} : الآحاد ${eg('3 × 2 = 6')} والعشرات ${eg('4 × 2 = 8')} ← ${eg('86')}`,
      `${eg('32 × 3')} : ${eg('2 × 3 = 6')} و ${eg('3 × 3 = 9')} ← ${eg('96')} &nbsp; أمثلة: ${eg('21 × 4 = 84')} &nbsp; ${eg('34 × 2 = 68')}`,
    ], vts(V(43, '×', 2), V(32, '×', 3))),
    box('المسائل الكلاميّة', [
      '<b>نجمع</b>: (مجموع، صار، أضاف) — <b>نطرح</b>: (بقي، أعطى، الفرق) — <b>نضرب</b>: عندما توجد مجموعات متساوية (في كلّ …).',
      `في المكتبة 4 رفوف، على كلّ رفّ 9 قصص ← ${eg('4 × 9 = 36')} قصّة`,
      `في مدرسة 386 تلميذاً و245 تلميذة ← ${eg('386 + 245 = 631')} &nbsp; معه 600 دينار صرف 238 ← ${eg('600 − 238 = 362')} ديناراً`,
    ]),
  ],
};

/* ======================= الفحص والتحويل ======================= */
const OPS = { '−': (a, b) => a - b, '+': (a, b) => a + b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
function check(tag, html) {
  const txt = html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
  const re = /(?<![\d,]|[−+×÷]\s*)(\d+)\s*([−+×÷])\s*(\d+)\s*=\s*(\d+)(?!\d)(?!\s*[−+×÷])/g; let mm, n = 0;
  while ((mm = re.exec(txt))) {
    if (OPS[mm[2]](+mm[1], +mm[3]) !== +mm[4]) throw `خطأ حسابي (${tag}): ${mm[0]}`;
    n++; re.lastIndex = mm.index + mm[1].length + 1;
  }
  // الجمع المتكرّر 3 + 3 + 3 + 3 = 12
  for (const r of txt.matchAll(/((?:\d+\s*\+\s*){2,}\d+)\s*=\s*(\d+)/g)) {
    const s = r[1].split('+').reduce((a, b) => a + +b, 0); if (s !== +r[2]) throw `خطأ (${tag}): ${r[0]}`; n++;
  }
  return n;
}
const AR = s => s.replace(/>([^<]*)</g, (x, t) => '>' + t.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) + '<');

const css = g => `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
@page{size:A4;margin:8mm 0 8mm}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Cairo;color:#1f2937;padding:0 11mm;--c:${C[g]}}
.top{display:flex;justify-content:space-between;align-items:center;background:var(--c);color:#fff;border-radius:4mm;padding:3mm 6mm}
.top h1{font-size:20pt;font-weight:900;line-height:1.3}.top .s{font-size:11pt;font-weight:700;line-height:1.6;text-align:left}
.top small{display:block;font-size:11.5pt;font-weight:700}
.bx{border:.5mm solid var(--c);border-radius:3mm;padding:1.8mm 4.5mm 2.2mm;margin-top:2.6mm;break-inside:avoid}
.bx h2{display:inline-block;background:var(--c);color:#fff;font-size:13pt;font-weight:800;border-radius:2mm;padding:0 3.5mm;margin-bottom:.8mm}
ul{list-style:none}ul li{position:relative;padding-right:5mm;font-size:12.5pt;font-weight:600;line-height:1.9}
ul li:before{content:'';position:absolute;right:0;top:3.6mm;width:2.2mm;height:2.2mm;border-radius:50%;background:var(--c)}
li b{color:var(--c);font-weight:900}
.eg{color:#b45309;font-weight:800;white-space:nowrap}.tip{color:#dc2626;font-weight:900}
.flex{display:flex;gap:5mm;align-items:center}.vts{display:flex;gap:3mm;flex:none}
.vt{border-collapse:collapse;font-size:16pt;font-weight:800;color:#b45309;background:#fffbeb;border:.3mm solid #fcd34d}
.vt td{text-align:right;padding:0 1.8mm;line-height:1.35;letter-spacing:.8mm}.vt td.op{color:var(--c);text-align:center}
.vt tr.ln td{border-top:.5mm solid #334155;height:0;line-height:0;padding:0}
.mt{border-collapse:collapse;margin:1mm auto 0;font-size:12pt;font-weight:800}
.mt th,.mt td{border:.3mm solid #cbd5e1;width:14mm;text-align:center;line-height:1.3}
.mt th{background:var(--c);color:#fff}.mt tr:nth-child(odd) td{background:#f8fafc}
.note{font-size:12pt;font-weight:700;margin-top:1.2mm;text-align:center}
.its{display:flex;flex-wrap:wrap;gap:1mm 6mm;padding:1mm 3mm 0;font-size:14pt;font-weight:800;line-height:2}.its>span{min-width:22%}
.its i{font-style:normal;color:var(--c);font-weight:900;margin-left:1.5mm}
.wp{font-size:13pt;font-weight:700;line-height:2;padding:0 3mm}
.ans{font-size:10.5pt;font-weight:700;color:#475569;margin-top:2mm;border-top:.3mm dashed #94a3b8;padding-top:1mm}
.foot{text-align:center;font-size:10.5pt;font-weight:700;color:#64748b;margin-top:3mm}
.by{text-align:center;font-size:6.5pt;font-weight:600;color:#9ca3af;margin-top:1mm}`;

const head = g => `<div class="top"><div><h1>ملخّص الرياضيّات</h1><small>مادّة امتحان الشهر الثاني · الصفّ ${NAME[g]} الابتدائي</small></div>
<div class="s">ابتدائيّة براعم كربلاء الأهليّة<br>العام الدراسي 2026 – 2027</div></div>`;

const summary = g => {
  const pr = `<section class="bx pr"><h2>تدرّب وحدك</h2><div class="its">${PR[g].map(([q], j) => `<span><i>${j + 1})</i>${q} = ……</span>`).join('')}</div><div class="wp"><i style="font-style:normal;color:var(--c);font-weight:900">مسألة:</i> ${WP[g][0]}</div>
<div class="ans">الإجابات: ${PR[g].map(([q, r], j) => `<span style="white-space:nowrap">(${j + 1}) ${q} = ${r}</span>`).join(' ، ')} &nbsp;|&nbsp; المسألة: ${WP[g][1]}</div></section>`;
  const raw = SUM[g].join('') + pr;
  console.log(`summary ${g}: ${check('ملخّص ' + g, raw)} equations`);
  return `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${css(g)}</style></head><body>${AR(head(g) + raw)}
<div class="foot">${AR('>امتحان الرياضيّات يوم الخميس 24/12 · راجِعِ الملخّصَ مع كتابك<').slice(1,-1)}</div><div class="by">إعداد: حسام الجنابي – مدير المدرسة</div></body></html>`;
};


/* ======================= ورقة التدريبات ======================= */
const PX = {
  2: { ops: [[47, '+', 25], [36, '+', 48], [58, '+', 33], [29, '+', 64], [53, '+', 46], [82, '−', 47], [70, '−', 36], [64, '−', 28], [91, '−', 55], [87, '−', 43]],
    cmp: [[63, 58], [47, 74], [80, 80], [39, 93]],
    wp: [['في الحديقةِ 45 وردةً حمراء و28 وردةً صفراء. كم وردةً في الحديقة؟', [45, '+', 28], 'وردةً'],
         ['معَ عليٍّ 72 ديناراً، اشترى قلماً بـ 35 ديناراً. كم ديناراً بقيَ معه؟', [72, '−', 35], 'ديناراً']] },
  3: { ops: [[457, '+', 386], [609, '+', 275], [348, '+', 497], [724, '−', 368], [800, '−', 437], [905, '−', 268], [32, '×', 3], [41, '×', 2], [23, '×', 3], [12, '×', 4]],
    cmp: [[832, 823], [609, 690], [7 * 8, 54], [6 * 7, 42]], cmpTxt: { 2: '7 × 8 ○ 54', 3: '6 × 7 ○ 42' },
    facts: [[7, 8], [9, 6], [6, 7], [8, 9], [4, 9], [5, 6], [8, 4], [9, 3]],
    wp: [['في المكتبةِ 5 رفوف، على كلِّ رفٍّ 8 قصص. كم قصّةً في المكتبة؟', [5, '×', 8], 'قصّةً'],
         ['في المدرسةِ 625 تلميذاً، غابَ منهم 148 تلميذاً. كم تلميذاً حضر؟', [625, '−', 148], 'تلميذاً']] },
};
const sign = (a, b) => a > b ? '&gt;' : a < b ? '&lt;' : '=';
const blank = (a, op, b) => vt([['', a], [op, b], '-', ['', '&nbsp;']]);
const practice = g => {
  const d = PX[g]; const R = ([a, o, b]) => OPF[o](a, b);
  const q1 = `<section class="bx"><h2>س1: أوجد الناتج</h2><div class="grid">${d.ops.map(o => blank(...o)).join('')}</div></section>`;
  const cmpT = (c, i) => (d.cmpTxt && d.cmpTxt[i]) || `${c[0]} ○ ${c[1]}`;
  const q2 = `<section class="bx"><h2>س2: ضع الإشارة المناسبة (&gt; ، &lt; ، =)</h2><div class="its">${d.cmp.map((c, i) => `<span><i>${i + 1})</i>${cmpT(c, i)}</span>`).join('')}</div></section>`;
  const q3 = d.facts ? `<section class="bx"><h2>س3: أكمل من جدول الضرب</h2><div class="its">${d.facts.map(([a, b], i) => `<span><i>${i + 1})</i>${a} × ${b} = ……</span>`).join('')}</div></section>` : '';
  const q4 = `<section class="bx"><h2>س${d.facts ? 4 : 3}: حلّ المسألتين</h2>${d.wp.map(([t], i) => `<div class="wp"><i class="n">${i + 1})</i> ${t}</div><div class="sp"></div>`).join('')}</section>`;
  const ans = `<section class="bx"><h2>إجابات التدريبات</h2><div class="wp">
<b>س1:</b> ${d.ops.map(o => `<span class="nw">${o[0]} ${o[1]} ${o[2]} = ${R(o)}</span>`).join(' ، ')}<br>
<b>س2:</b> ${d.cmp.map((c, i) => `<span class="nw">${cmpT(c, i).replace('○', sign(...c))}</span>`).join(' ، ')}<br>
${d.facts ? `<b>س3:</b> ${d.facts.map(([a, b]) => `<span class="nw">${a} × ${b} = ${a * b}</span>`).join(' ، ')}<br>` : ''}
<b>س${d.facts ? 4 : 3}:</b> ${d.wp.map(([, o, u]) => `<span class="nw">${o[0]} ${o[1]} ${o[2]} = ${R(o)} ${u}</span>`).join(' ، ')}</div></section>`;
  console.log(`practice ${g}: ${check('تدريب ' + g, ans)} equations`);
  const doc = body => `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>${css(g)}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4mm 3mm;justify-items:center;padding:2mm 0}.grid .vt{font-size:18pt;min-width:27mm}.grid .vt td{line-height:1.5}
.its>span{min-width:22%}.sp{height:16mm}.n{font-style:normal;color:var(--c);font-weight:900}.nw{white-space:nowrap}.wp b{color:var(--c)}</style></head><body>${AR(body)}<div class="by">إعداد: حسام الجنابي – مدير المدرسة</div></body></html>`;
  const hd = t => `<div class="top"><div><h1>${t}</h1><small>مادّة امتحان الشهر الثاني · الصفّ ${NAME[g]} الابتدائي</small></div><div class="s">ابتدائيّة براعم كربلاء الأهليّة<br>العام الدراسي 2026 – 2027</div></div>`;
  return { q: doc(`${hd('تدريبات الرياضيّات')}<div class="nm" style="display:flex;justify-content:space-between;font-size:12.5pt;font-weight:700;margin-top:3mm;padding:0 2mm"><span>اسم التلميذ: ………………………………</span><span>الشعبة: ……</span></div>${q1}${q2}${q3}${q4}`), a: doc(`${hd('إجابات تدريبات الرياضيّات')}${ans}`) };
};

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  for (const g of [2, 3]) {
    await p.setContent(summary(g), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    if (await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) throw 'overflow ' + g;
    console.log('height', g, await p.evaluate(() => document.body.scrollHeight));
    const file = `math${g}-summary.pdf`;
    await p.pdf({ path: path.join(OUT, file), format: 'A4', printBackground: true, preferCSSPageSize: true });
    execSync(`mkdir -p png && pdftoppm -r 150 -png ${file} png/math${g}-summary`, { cwd: OUT });
    const pr = practice(g);
    for (const [k, html] of [['practice', pr.q], ['practice-ans', pr.a]]) {
      await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
      console.log(k, g, await p.evaluate(() => document.body.scrollHeight));
      await p.pdf({ path: path.join(OUT, `math${g}-${k}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
      execSync(`pdftoppm -r 150 -png math${g}-${k}.pdf png/math${g}-${k}`, { cwd: OUT });
    }
  }
  await b.close(); console.log('ok');
})();
