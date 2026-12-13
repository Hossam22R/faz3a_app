// جدول امتحانات الشهر الثاني — الفصل الأول 2026/2027 — بهوية براعم كربلاء
const { chromium } = require('playwright');
const path = require('path');
const LOW = [ // الأول والثاني والثالث
  ['الأحد', '20 / 12 / 2026', 'اللغة العربية', '📖'],
  ['الاثنين', '21 / 12 / 2026', 'العلوم', '🔬'],
  ['الثلاثاء', '22 / 12 / 2026', 'اللغة الإنكليزية', '🔤'],
  ['الأربعاء', '23 / 12 / 2026', 'التربية الإسلامية + التربية الفنية', '🕌'],
  ['الخميس', '24 / 12 / 2026', 'الرياضيات', '➗'],
];
const HIGH = [ // الرابع والخامس والسادس
  ['الثلاثاء', '15 / 12 / 2026', 'التربية الإسلامية', '🕌', 'للصفّين الرابع والخامس'],
  ['الخميس', '17 / 12 / 2026', 'اللغة العربية', '📖'],
  ['الأحد', '20 / 12 / 2026', 'اللغة الإنكليزية', '🔤'],
  ['الاثنين', '21 / 12 / 2026', 'التربية الفنية', '🎨'],
  ['الثلاثاء', '22 / 12 / 2026', 'الرياضيات', '➗'],
  ['الخميس', '24 / 12 / 2026', 'العلوم', '🔬'],
  ['الأحد', '27 / 12 / 2026', 'الاجتماعيات', '🌍'],
];
const rows = R => R.map(([d, dt, s, ic, note]) => `<div class="r"><div class="day">${d}</div><div class="dt">${dt.split(' / ').map(x => `<span>${x}</span>`).join('<i>/</i>')}</div><div class="sb"><span class="ic">${ic}</span><span>${s}${note ? `<small>${note}</small>` : ''}</span></div></div>`).join('');
const block = (title, tag, R, cls) => `<section class="blk ${cls}"><div class="bh"><span class="tg">${tag}</span><b>${title}</b></div>
<div class="th"><div>اليوم</div><div>التاريخ</div><div>المادة</div></div>${rows(R)}</section>`;
const html = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&display=swap');
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1527px;overflow:hidden}
body{font-family:Cairo;background:linear-gradient(165deg,#1E2F4A,#16233a 60%,#101a2c);color:#F1E4C3;padding:46px 54px 52px;display:flex;flex-direction:column;position:relative;overflow:hidden}
.frame{position:absolute;inset:22px;border:3px solid #E8C370;border-radius:34px}.frame:after{content:'';position:absolute;inset:9px;border:1.5px solid #E8C37066;border-radius:27px}
.arc{position:absolute;width:760px;height:760px;border-radius:50%;border:2px solid #E8C37022;top:-420px;left:-200px}
.arc.b{width:560px;height:560px;top:auto;bottom:-330px;left:auto;right:-160px}
body>*:not(.frame):not(.arc){position:relative;z-index:1}
.sch{text-align:center;font-size:25px;font-weight:800;color:#F6E3A1}
h1{text-align:center;font-size:66px;font-weight:900;line-height:1.15;margin-top:2px;color:#FBF5E6;text-shadow:0 6px 16px #0008}
h1 span{color:#E8C370}
.sub{display:flex;justify-content:center;gap:14px;margin-top:10px}
.sub span{background:#7A1212;border:2px solid #E8C370;border-radius:40px;padding:2px 24px;font-size:23px;font-weight:800}
.blk{margin-top:22px;background:#F4E8CB;color:#1A1511;border-radius:28px;padding:12px 22px 14px;box-shadow:0 10px 0 #8A6F45}
.bh{display:flex;align-items:center;gap:16px;margin-bottom:4px}
.bh b{font-size:30px;font-weight:900}
.tg{background:#1E2F4A;color:#F6E3A1;border-radius:14px;padding:2px 18px;font-size:24px;font-weight:800}
.low .tg{background:#1F3B2D}
.th,.r{display:grid;grid-template-columns:170px 230px 1fr;align-items:center}
.th{font-size:19px;font-weight:800;color:#8A6F45;padding:0 18px 4px}
.r{background:#FBF5E6;border:2px solid #E8D5AE;border-radius:16px;padding:3px 18px;margin-top:6px;min-height:50px}
.day{font-size:26px;font-weight:900;color:#7A1212}
.dt{font-size:24px;font-weight:800;display:flex;gap:7px;direction:rtl}.dt i{font-style:normal;color:#8A6F45}
.sb{display:flex;align-items:center;gap:12px;font-size:26px;font-weight:800;line-height:1.25}
.sb small{display:block;font-size:17px;line-height:1.1;font-weight:700;color:#7A1212}
.ic{flex:none;width:40px;height:40px;border-radius:50%;background:#F6E3A1;display:flex;align-items:center;justify-content:center;font-size:21px}
.foot{margin-top:auto;text-align:center;font-size:22px;font-weight:700;color:#DCE9D5;padding-top:14px}
.foot .mgr{display:block;font-size:19px;font-weight:700;color:#E8C370;opacity:.9;margin-top:2px}
.foot b{display:block;color:#F6E3A1;font-size:27px;font-weight:900}
</style></head><body><div class="frame"></div><div class="arc"></div><div class="arc b"></div>
<div class="sch">ابتدائيّة براعم كربلاء الأهليّة</div>
<h1>جدول امتحانات <span>الشهر الثاني</span></h1>
<div class="sub"><span>الفصل الأوّل</span><span style="direction:ltr">2026 / 2027</span></div>
${block('الأوّل · الثاني · الثالث', 'الصفوف', LOW, 'low')}
${block('الرابع · الخامس · السادس', 'الصفوف', HIGH, 'high')}
<div class="foot">نتمنّى لأبنائنا التوفيق والنجاح 🌿<b>إدارة ابتدائيّة براعم كربلاء الأهليّة</b><span class="mgr">مدير المدرسة · حسام الجنابي</span></div>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1527 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  const sh = await p.evaluate(() => [document.body.scrollHeight, Math.round(document.querySelector('.foot').getBoundingClientRect().bottom)]);
  if (sh[1] > 1527 - 34) throw 'overflow ' + sh;
  await p.screenshot({ path: path.join(__dirname, 'exam-schedule-month2.png') });
  await p.pdf({ path: path.join(__dirname, 'exam-schedule-month2.pdf'), width: '1080px', height: '1527px', printBackground: true });
  await b.close(); console.log('ok', sh);
})();
