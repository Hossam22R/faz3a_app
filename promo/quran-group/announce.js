// إعلان المعلّم الأستاذ نبيل — مبني على قالب الرسالة المثبّتة لكروب «حفظة براعم كربلاء» بهوية البراعم
const { chromium } = require('playwright');
const path = require('path');
const star = (cx, cy, r, f, o = 1) => { let p = ''; for (let k = 0; k < 16; k++) { const a = Math.PI * k / 8 - Math.PI / 2, rr = k % 2 ? r * .72 : r; p += `${k ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; } return `<path d="${p}Z" fill="${f}" opacity="${o}"/>`; };
let pat = ''; for (let y = 0; y <= 1350; y += 90) for (let x = (y / 90) % 2 ? 45 : 0; x <= 1080; x += 90) pat += star(x, y, 18, '#F1E4C3', .05);
const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Amiri:wght@700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:Cairo;background:linear-gradient(170deg,#1F3B2D,#173025 60%,#0f2219);color:#F1E4C3;position:relative;padding:54px 60px;display:flex;flex-direction:column}
svg.bg{position:absolute;inset:0;z-index:0}body>*:not(svg){position:relative;z-index:1}
.frame{position:absolute;inset:24px;border:3px solid #E8C370;border-radius:34px;z-index:0}
.frame:after{content:'';position:absolute;inset:10px;border:1.5px solid #E8C37077;border-radius:26px}
.pin{align-self:center;background:#7A1212;color:#F1E4C3;border:2px solid #E8C370;border-radius:40px;padding:6px 30px;font-size:26px;font-weight:700}
h1{text-align:center;font-weight:900;font-size:110px;line-height:1.1;margin-top:4px;background:linear-gradient(#FFF3C9,#E3B24F);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 6px 10px #0008)}
.sch{text-align:center;font-size:30px;font-weight:700;margin-top:-6px}
.ay{text-align:center;font-family:Amiri;font-weight:700;font-size:42px;color:#F6E3A1;margin-top:6px}
.welcome{margin-top:20px;background:#F4E8CB;color:#1A1511;border-radius:26px;padding:20px 30px;font-size:29px;font-weight:600;line-height:1.6;text-align:center;box-shadow:0 10px 0 #8A6F45}
.welcome b{color:#7A1212;font-weight:900}
.sec{display:flex;align-items:center;gap:16px;margin-top:24px;font-size:34px;font-weight:900;color:#F6E3A1}
.sec:before,.sec:after{content:'';flex:1;height:3px;background:#E8C37066;border-radius:3px}
.rules{display:flex;flex-direction:column;gap:14px;margin-top:16px}
.r{display:flex;gap:20px;align-items:center;background:#ffffff10;border:2px solid #E8C37055;border-radius:22px;padding:11px 22px}
.n{flex:none;width:64px;height:64px;border-radius:50%;background:#E8C370;color:#1F3B2D;display:flex;align-items:center;justify-content:center;font-size:34px}
.r h3{font-size:31px;font-weight:900;color:#FBF5E6;line-height:1.3}
.r p{font-size:24px;font-weight:600;color:#DCE9D5;line-height:1.45}
.had{margin-top:auto;text-align:center;font-size:27px;font-weight:700;color:#F6E3A1;border-top:2px dashed #E8C37077;padding-top:18px}
.had small{display:block;font-size:20px;color:#DCE9D5;font-weight:600}
.tch{margin-top:56px;align-self:center;width:760px;text-align:center;border:3px solid #E8C370;border-radius:30px;padding:26px 30px 30px;background:radial-gradient(circle at 50% 0,#2c5a45,#1a3527);position:relative}
.tch .ic{position:absolute;top:-38px;left:50%;transform:translateX(-50%);width:76px;height:76px;border-radius:50%;background:#E8C370;display:flex;align-items:center;justify-content:center;font-size:38px;border:4px solid #1F3B2D}
.tch .tl{font-size:28px;font-weight:700;color:#DCE9D5;margin-top:22px}
.tch .nm{font-size:96px;font-weight:900;line-height:1.15;background:linear-gradient(#FFF3C9,#E3B24F);-webkit-background-clip:text;color:transparent}
.msg{margin-top:40px;text-align:center;font-size:29px;font-weight:600;line-height:1.65;color:#FBF5E6}
.sig{margin-top:auto;margin-bottom:auto;align-self:center;text-align:center;padding:16px 34px;border-right:6px solid #7A1212;background:#F4E8CB;color:#1A1511;border-radius:20px}
.sig .sl{font-size:21px;font-weight:600;color:#4A3A28}.sig .sn{font-size:44px;font-weight:900;line-height:1.3;color:#7A1212}.sig .st{font-size:22px;font-weight:700}
.foot{text-align:center;font-size:22px;font-weight:700;color:#cfe0d4;margin-top:10px}
</style></head><body>
<svg class="bg" width="1080" height="1350">${pat}${star(540, 300, 330, '#E8C370', .05)}</svg>
<div class="frame"></div>
<div class="pin">📢 إعلان</div>
<h1>حَفَظة</h1>
<div class="sch">ابتدائيّة براعم كربلاء الأهليّة</div>
<div class="ay">﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾</div>
<div class="welcome" style="margin-top:34px;font-size:32px">أبناءنا الأعزّاء 🌿<br>يسرّنا أن نعلن أنّه <b>غداً الأحد</b> سيكون معكم</div>
<div class="tch"><div class="ic">📖</div><div class="tl">معلّم حفظ القرآن الكريم</div><div class="nm">الأستاذ نبيل</div></div>
<div class="msg">سيتابع تلاوتكم ويستمع إلى بصماتكم ويرشدكم في الحفظ والتجويد،<br>فكونوا على استعداد، وأحسنوا الاستماع إليه 🤍</div>
<div class="sig"><div class="sl">مع خالص الدعاء بالتوفيق</div><div class="sn">حسام الجنابي</div><div class="st">مدير ابتدائيّة براعم كربلاء الأهليّة</div></div>
</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  const sh = await p.evaluate(() => [document.body.scrollHeight, Math.round(document.querySelector('.sig').getBoundingClientRect().bottom)]);
  if (sh[0] > 1350 || sh[1] > 1350 - 40) throw 'overflow ' + sh;
  await p.screenshot({ path: path.join(__dirname, 'nabil-announce.png') });
  await b.close(); console.log('ok', sh);
})();
