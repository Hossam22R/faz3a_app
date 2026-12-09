// بطاقة تعريف لكلّ محطّة (للملاك التعليميّ قبل البدء): الغلاف، صفحتان حقيقيّتان، الوحدات الـ ١٦، الحصّة الثابتة
// التشغيل: node english-levels/src/overview.js → english-levels/output/station{1..6}-overview.png (1080×1350)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const OUT = path.join(__dirname, '..', 'output');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ov-'));
const ORD = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة'];
// ما يركّز عليه كلّ مستوى (من رؤوس ملفّات المحتوى)
const e = t => `<span dir="ltr" style="font-family:Fredoka;font-weight:600">${t}</span>`;
const FOCUS = [
  'أوّلُ كلامي: ٦ كلماتٍ مصوّرة كلَّ وحدة، أنشودة، حوارٌ قصير، أصواتُ الحروف ودمجُها',
  '٨ كلماتٍ كلَّ وحدة، حوارٌ أطول، الحروفُ المتجاورةُ وحروفُ العلّة الطويلة، نصُّ قراءةٍ قصير مع أسئلة فهم، كتابةُ جمل',
  `المضارعُ البسيطُ والمستمرّ، ${e('there is / are')}، ${e('can')}، المقارنة، الماضي ${e('was / were')} والأفعالُ المنتهيةُ بـ ${e('-ed')}، ${e('going to')}`,
  `ظروفُ التكرار، ${e('should')} و ${e('must')}، صيغةُ التفضيل، ${e('will')} و ${e('might')}، الماضي المستمرّ، ${e('Have you ever…?')}`,
  `${e('used to')}، المضارعُ التامّ، المبنيُّ للمجهول، الشرطُ الأوّل، ${e('because')} و ${e('so')}، المقاطعُ والنبر`,
  `الاستعدادُ للمتوسّطة: ${e('question tags')}، الأفعالُ المركّبة، المبنيُّ للمجهول، ${e('will')} و ${e('going to')}، المقاطعُ الطويلة`,
];
const LESSON = [['٥', 'تحيّة وأنشودة', '#E74C3C'], ['٥–٧', 'مراجعة الأصوات', '#F39C12'], ['١٠–١٢', 'الجديد', '#27AE60'], ['٧–٨', 'أزواج أو لعبة', '#2E86C1'], ['٦–١٥', 'صفحة الكتاب', '#8E44AD'], ['٢', 'بطاقة الخروج', '#475569']];
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

function img(pdf, page, tag) {
  const base = path.join(TMP, tag);
  execFileSync('pdftoppm', ['-r', '70', '-f', String(page), '-l', String(page), '-png', '-singlefile', pdf, base]);
  return 'data:image/png;base64,' + fs.readFileSync(base + '.png').toString('base64');
}

function card(n) {
  const { U, META } = require(`./s${n}data.js`);
  const c = META.col;
  const cov = img(path.join(OUT, `station${n}-student-cover.pdf`), 1, `c${n}`);
  const p1 = img(path.join(OUT, `station${n}-student.pdf`), 6, `a${n}`);
  const p2 = img(path.join(OUT, `station${n}-student.pdf`), 7, `b${n}`);
  return `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Fredoka:wght@500;600;700&display=swap');
  body{margin:0}
  .p{width:1080px;height:1350px;box-sizing:border-box;padding:34px 40px;font-family:Cairo;background:linear-gradient(180deg,${c}14,#fff 40%);display:flex;flex-direction:column;gap:18px}
  .hd{display:flex;align-items:center;gap:20px;background:${c};color:#fff;border-radius:24px;padding:14px 28px}
  .num{width:96px;height:96px;border-radius:50%;background:#fff;color:${c};font-family:Fredoka;font-weight:700;font-size:62px;display:flex;align-items:center;justify-content:center;flex:none}
  .ht{flex:1}.h1{font-size:44px;font-weight:900;line-height:1.2}.h2{font-family:Fredoka;font-weight:700;font-size:40px;direction:ltr;text-align:right;line-height:1.1}
  .tag{font-size:22px;font-weight:800;background:rgba(255,255,255,.22);border-radius:12px;padding:4px 14px;text-align:center;line-height:1.4}
  .imgs{display:flex;gap:18px;justify-content:center;align-items:flex-end}
  .imgs figure{margin:0;text-align:center}
  .imgs img{height:430px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.18);border:3px solid #fff;display:block}
  .imgs figcaption{font-size:21px;font-weight:800;color:#475569;margin-top:6px}
  .fc{background:#fff;border-right:10px solid ${c};border-radius:14px;padding:10px 20px;font-size:25px;font-weight:700;color:#0f172a;line-height:1.6;box-shadow:0 3px 10px rgba(0,0,0,.08)}
  .fc b{color:${c};font-weight:900}
  .lbl{font-size:26px;font-weight:900;color:${c}}
  .units{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;direction:ltr}
  .u{background:#fff;border:2px solid ${c}55;border-radius:10px;padding:4px 8px;font-family:Fredoka;font-weight:600;font-size:19px;color:#1e293b;display:flex;gap:6px;align-items:center;line-height:1.15;min-height:36px}
  .u i{font-style:normal;flex:none;width:28px;height:28px;border-radius:50%;background:${c};color:#fff;font-size:16px;display:flex;align-items:center;justify-content:center}
  .ls{display:flex;gap:6px}
  .st{flex:1;color:#fff;border-radius:12px;text-align:center;padding:6px 2px;line-height:1.25}
  .st b{display:block;font-size:26px}.st span{font-size:18px;font-weight:700}
  .ft{margin-top:auto;display:flex;justify-content:space-between;align-items:center;font-size:23px;font-weight:800;color:#334155;border-top:3px dashed ${c}66;padding-top:10px}
  .ft b{color:${c}}
  </style></head><body><div class="p">
  <div class="hd"><div class="num">${n}</div><div class="ht"><div class="h1">المحطّة ${ORD[n - 1]}</div><div class="h2">${META.title}</div></div><div class="tag">محطّات الإنكليزيّة<br>تعريفٌ للمعلّمين</div></div>
  <div class="imgs"><figure><img src="${cov}"><figcaption>الغلاف</figcaption></figure><figure><img src="${p1}"><figcaption>يوم الكلمات</figcaption></figure><figure><img src="${p2}"><figcaption>يوم الحوار</figcaption></figure></div>
  <div class="fc"><b>🎯 التركيز:</b> ${FOCUS[n - 1]}</div>
  <div class="lbl">📚 الوحدات الـ ١٦ (وحدةٌ كلَّ أسبوع)</div>
  <div class="units">${U.map((u, i) => `<div class="u"><i>${i + 1}</i>${u.t}</div>`).join('')}</div>
  <div class="lbl">⏱️ الحصّة الثابتة: ٤٠ دقيقة</div>
  <div class="ls">${LESSON.map(([t, s, col]) => `<div class="st" style="background:${col}"><b>${t}</b><span>${s}</span></div>`).join('')}</div>
  <div class="ft"><span>📖 كتاب التلميذ <b>${ar(88)} ص</b> · دليل المعلّم مرفق</span><span><b>${ar(80)} حصّة</b> · الأحد – الخميس</span></div>
  </div></body></html>`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let n = 1; n <= 6; n++) {
    const f = path.join(TMP, `s${n}.html`);
    fs.writeFileSync(f, card(n));
    await p.goto('file://' + f, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const bad = await p.evaluate(() => { const pg = document.querySelector('.p').getBoundingClientRect(); return [...document.querySelectorAll('.p *')].filter(e => { const r = e.getBoundingClientRect(); return r.bottom > pg.bottom + 1 || (e.classList.contains('u') && e.scrollWidth > e.clientWidth + 1); }).map(e => e.className || e.tagName).slice(0, 5); });
    if (bad.length) console.log('OVERFLOW', n, bad);
    await p.screenshot({ path: path.join(OUT, `station${n}-overview.png`) });
  }
  await b.close();
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log('ok');
})();
