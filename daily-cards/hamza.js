// تمرين طويل: كتابة الهمزة في آخر الكلمة (الصفّ السادس، كروب نجوم البراعم) ١٠٨٠×١٩٢٠
// التشغيل: node daily-cards/hamza.js → daily-cards/out/hamza-end-grade6.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const RK = path.join(__dirname, '../arabic-reading-levels/src/');
const { CSS } = require(RK + 'common');
const { NK, cw } = require(RK + 'rkit');

const C = (t, pt = 30) => NK(cw(t), pt);
const c = '#DB2777', l = '#FFEDF5';
const bx = (w = 70) => `<span class="bx" style="width:${w}px"></span>`;
const ln = w => `<span class="ln" style="width:${w}px"></span>`;

// القاعدة: الهمزة المتطرّفة تُكتب على ما يناسب حركة الحرف الذي قبلها
const RULE = [
  ['فتحة ( ـَ )', 'على الألف', 'أ', 'قَرَأَ'],
  ['ضمّة ( ـُ )', 'على الواو', 'ؤ', 'لُؤْلُؤ'],
  ['كسرة ( ـِ )', 'على الياء', 'ئ', 'شَاطِئ'],
  ['سكون أو مدّ', 'على السطر', 'ء', 'سَمَاء'],
];
const SORT = ['دِفْء', 'مَلْجَأ', 'هَادِئ', 'تَبَاطُؤ', 'جُزْء', 'يَبْدَأُ', 'قَارِئ', 'تَكَافُؤ', 'ضَوْء', 'خَطَأ', 'لَاجِئ', 'شَيْء'];
const FILL = ['قَرَـ', 'شَاطِـ', 'سَمَا', 'تَكَافُـ', 'بُطْـ', 'مُبْتَدَـ', 'هَادِ', 'ضَوْ'];
const FIX = [['سَمَاأ', 'السَّمَاأُ صَافِيَةٌ.'], ['شَاطِء', 'جَلَسْنَا عَلَى الشَّاطِء.'], ['قَرَئَ', 'قَرَئَ عَلِيٌّ الْقِصَّةَ.'], ['لُؤْلُأ', 'فِي الْبَحْرِ لُؤْلُأٌ.']];
const MAKE = ['السَّمَاء', 'الشَّاطِئ', 'يَقْرَأُ'];

const sec = (n, t, body, col = c, fl = 1) => `<div class="tk" style="border-color:${col};flex:${fl}"><div class="th" style="background:${col}"><b>${n}. ${t}</b></div><div class="bd">${body}</div></div>`;

const card = `<div class="card">
  <div class="top"><div><div class="gt">نجومُ البراعم</div><div class="dt">تمرينٌ طويل · الهمزةُ في آخرِ الكلمة</div></div><div class="gr">الصفّ السادس</div></div>
  <div class="rule"><div class="rh">القاعدة: أنظرُ إلى حركةِ الحرفِ الذي قبلَ الهمزة</div>
    <div class="rg">${RULE.map(([h, w, k, e]) => `<div class="rc"><span>${h}</span><b>${w} ( ${k} )</b>${C(e, 26)}</div>`).join('')}</div></div>
  ${sec('١', 'أصنّفُ الكلماتِ في الجدول (أكتبُها في دفتري)', `<div class="wrap">${SORT.map(w => `<span class="ch">${C(w, 27)}</span>`).join('')}</div>
    <div class="tb">${['أ', 'ؤ', 'ئ', 'ء'].map(k => `<div><b>${k}</b><span></span></div>`).join('')}</div>`, c, 1.65)}
  ${sec('٢', 'أُكملُ بالهمزةِ المناسبة: أ / ؤ / ئ / ء', `<div class="g4">${FILL.map(w => `<span class="ch">${C(w, 28)}${bx(46)}</span>`).join('')}</div>`)}
  ${sec('٣', 'أكتشفُ الخطأ وأكتبُ الكلمةَ صحيحة', `<div class="g2">${FIX.map(([, s]) => `<div class="fx">${C(s, 25)}<span class="ar">⟵</span>${ln(170)}</div>`).join('')}</div>`)}
  ${sec('٤', 'أكتبُ في دفتري جملةً مفيدةً بكلِّ كلمة', `<div class="wrap">${MAKE.map(w => `<span class="ch" style="border-color:#0F766E">${C(w, 28)}</span>`).join('')}</div>${ln(880)}${ln(880)}`, '#0F766E', .9)}
  ${sec('٥', 'تحدٍّ: أكتبُ من ذاكرتي ٥ كلماتٍ آخرُها همزة، وأضعُ تحتَ كلٍّ منها حركةَ ما قبلَها', `<div class="g5">${Array.from({ length: 5 }, () => bx(150)).join('')}</div>`, '#B45309', .6)}
  <div class="ft"><b>أُرسلُ إلى الكروب:</b> صورةَ دفتري ⟵ وأربحُ <span style="color:#F59E0B">★★</span> نجمتينِ للتمرينِ الطويل</div>
</div>`;

(async () => {
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${CSS}
  body{margin:0;font-family:Cairo}
  .card{width:1080px;height:1920px;box-sizing:border-box;padding:30px 38px;display:flex;flex-direction:column;gap:14px;background:linear-gradient(170deg,${l} 0%,#fff 55%,${l} 100%);position:relative}
  .card::before{content:'';position:absolute;inset:12px;border:6px dotted ${c};border-radius:40px;opacity:.35;pointer-events:none}
  .top{display:flex;align-items:center;gap:18px;background:${c};color:#fff;border-radius:34px;padding:12px 26px;box-shadow:0 8px 0 rgba(0,0,0,.12)}
  .top>div:first-child{flex:1}
  .gt{font-size:48px;font-weight:900;line-height:1.15}.dt{font-size:26px;font-weight:700}
  .gr{background:#fff;color:${c};font-weight:900;font-size:30px;border-radius:24px;padding:4px 22px}
  .rule{background:#FFF7D6;border:4px solid #F59E0B;border-radius:26px;padding:8px 16px}
  .rh{font-size:27px;font-weight:900;color:#92400E;text-align:center}
  .rg{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:4px}
  .rc{background:#fff;border-radius:18px;display:flex;flex-direction:column;align-items:center;padding:2px 4px;font-size:22px;font-weight:700;color:#334155;line-height:1.35}
  .rc b{color:${c};font-size:24px}
  .tk{background:#fff;border:5px solid;border-radius:30px;display:flex;flex-direction:column;overflow:hidden;flex:1;min-height:0}
  .th{color:#fff;padding:4px 22px;font-size:27px}
  .bd{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:8px 18px}
  .wrap{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
  .ch{border:4px solid ${c};border-radius:22px;padding:0 14px;background:#fff;line-height:1.5;display:inline-flex;align-items:center;gap:6px}
  .tb{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:100%}
  .tb div{border:3px solid #CBD5E1;border-radius:16px;display:flex;flex-direction:column;align-items:center}
  .tb b{font-size:34px;color:${c};line-height:1.3}.tb span{display:block;height:44px}
  .g4{display:grid;grid-template-columns:repeat(4,auto);gap:12px 16px}
  .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px 24px;width:100%}
  .g5{display:flex;gap:14px}
  .fx{display:flex;align-items:center;gap:8px;justify-content:space-between}
  .ar{font-size:28px;color:#64748B}
  .bx{display:inline-block;height:56px;border:4px dashed ${c};border-radius:14px;background:#fff}
  .ln{display:block;height:44px;border-bottom:4px dashed #94A3B8;flex:none}
  .ft{background:#1E293B;color:#fff;border-radius:26px;padding:12px 24px;font-size:27px;text-align:center;font-weight:600}
  </style></head><body>${card}</body></html>`;
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.tk')].map((e, i) => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const q = x.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + 1 || q.left < r.left - 1 || q.right > r.right + 1); }) ? i + 1 : 0; }).filter(Boolean));
  if (over.length) console.log('OVERFLOW sections', over.join(' '));
  await (await p.$('.card')).screenshot({ path: path.join(out, 'hamza-end-grade6.png') });
  await b.close();
  console.log('done');
})();
