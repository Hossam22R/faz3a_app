// صورةُ افتتاحِ الواجبات (تُنشرُ قبلَ بطاقات «كهف الألغاز» وورقة «أقفال الأرقام»)
// التشغيل: node daily-cards/opener.js → daily-cards/out/opener-cave.png (1080×1350)
const path = require('path');
const { chromium } = require('playwright');

const M = [['📜', 'قراءة', '#F97316'], ['🔬', 'تحليل', '#0EA5E9'], ['🗝️', 'ألغاز', '#EAB308'], ['🧠', 'فكّر', '#EC4899'], ['✍️', 'إملاء', '#22C55E'], ['🖊️', 'تعبير', '#8B5CF6'], ['🔢', 'رياضيّات', '#EF4444'], ['➗', 'القسمة 🆕', '#14B8A6']];
const hero = (c, s) => `<svg viewBox="0 0 70 80" width="${s}" height="${s * 8 / 7}"><rect x="15" y="2" width="30" height="26" rx="3" fill="#FDE68A" stroke="#0f172a" stroke-width="2.5"/><rect x="21" y="12" width="6" height="6" fill="#0f172a"/><rect x="33" y="12" width="6" height="6" fill="#0f172a"/><rect x="25" y="21" width="10" height="3" fill="#0f172a"/><rect x="12" y="30" width="36" height="28" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="2" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="48" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="14" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="31" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="50" y="10" width="16" height="22" rx="3" fill="#FACC15" stroke="#0f172a" stroke-width="2.5"/><path d="M58 32 V44" stroke="#0f172a" stroke-width="4"/><circle cx="58" cy="21" r="5" fill="#fff"/></svg>`;

const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
body{margin:0}
.p{width:1080px;height:1350px;box-sizing:border-box;position:relative;overflow:hidden;font-family:Cairo;color:#fff;
  background:radial-gradient(ellipse 60% 45% at 50% 52%,rgba(250,204,21,.35),transparent 70%),linear-gradient(180deg,#0b0a1a 0%,#1e1b4b 45%,#2e1065 100%);display:flex;flex-direction:column;align-items:center;padding:46px 50px}
.rock{position:absolute;left:0;right:0;height:170px;background:#0b0a1a}
.rock.t{top:-60px;clip-path:polygon(0 0,100% 0,100% 55%,92% 80%,84% 50%,74% 88%,63% 45%,52% 95%,41% 52%,30% 85%,19% 48%,9% 78%,0 50%)}
.rock.b{bottom:-40px;clip-path:polygon(0 60%,8% 30%,17% 55%,27% 20%,38% 50%,50% 25%,61% 55%,72% 18%,83% 50%,92% 28%,100% 55%,100% 100%,0 100%)}
.gem{position:absolute;width:34px;height:34px;transform:rotate(45deg);border:4px solid #0f172a;box-shadow:0 0 30px currentColor}
.sch{position:relative;z-index:1;margin-top:40px;font-size:30px;font-weight:800;color:#FDE68A;letter-spacing:.5px}
.t0{position:relative;z-index:1;font-size:50px;font-weight:900;color:#fff;margin-top:8px}
.t1{position:relative;z-index:1;font-size:150px;font-weight:900;line-height:1.1;color:#FACC15;text-shadow:7px 7px 0 #0f172a,0 0 50px rgba(250,204,21,.6)}
.lv{position:relative;z-index:1;background:#0f172a;border:4px solid #FACC15;border-radius:10px;padding:4px 26px;font-size:32px;font-weight:900}
.hero{position:relative;z-index:1;margin:26px 0 10px;filter:drop-shadow(8px 8px 0 #000)}
.grid{position:relative;z-index:1;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;width:100%}
.m{background:#FFFBEB;border:5px solid #0f172a;border-radius:10px;box-shadow:6px 6px 0 #000;overflow:hidden;text-align:center}
.m i{display:block;font-style:normal;font-size:50px;line-height:1.45;background:var(--c);border-bottom:5px solid #0f172a}
.m b{display:block;font-size:30px;font-weight:900;color:#0f172a;padding:2px 0 4px}
.go{position:relative;z-index:1;margin-top:30px;background:#22C55E;color:#052e16;border:5px solid #0f172a;box-shadow:6px 6px 0 #000;border-radius:12px;padding:6px 40px;font-size:40px;font-weight:900}
.nt{position:relative;z-index:1;margin-top:20px;font-size:28px;font-weight:800;color:#E9D5FF;text-align:center;line-height:1.7}
.nt b{color:#FDE68A}
</style></head><body><div class="p">
<div class="rock t"></div><div class="rock b"></div>
<div class="gem" style="top:300px;left:70px;background:#22D3EE;color:#22D3EE"></div>
<div class="gem" style="top:380px;right:80px;background:#F472B6;color:#F472B6"></div>
<div class="gem" style="top:560px;left:120px;background:#A3E635;color:#A3E635;width:24px;height:24px"></div>
<div class="gem" style="top:600px;right:140px;background:#FACC15;color:#FACC15;width:24px;height:24px"></div>
<div class="sch">نجومُ براعم كربلاء ⭐</div>
<div class="t0">واجبُ اليوم 🔦</div>
<div class="t1">كهفُ الألغاز</div>
<div class="lv">المستوى ٢ · مغامرةُ المكعّبات</div>
<div class="hero">${hero('#7C3AED', 150)}</div>
<div class="grid">${M.map(([i, t, c]) => `<div class="m" style="--c:${c}"><i>${i}</i><b>${t}</b></div>`).join('')}</div>
<div class="go">هل أنتَ مستعدٌّ يا بطل؟ 🚀</div>
<div class="nt">أختارُ بطاقةَ صفّي، وأحلُّ في دفتري، وأرسلُ صورةَ الحلِّ للمشرف 📸<br><b>الحلولُ تُنشرُ مساءً</b> · أصحابُ الحلولِ الكاملةِ يُذكَرون بالاسم 🏆</div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => { const r = document.querySelector('.p').getBoundingClientRect(); return [...document.querySelectorAll('.nt,.go,.grid')].filter(e => e.getBoundingClientRect().bottom > r.bottom - 20).map(e => e.className); });
  if (bad.length) console.log('OVERFLOW', bad);
  await p.screenshot({ path: path.join(__dirname, 'out', 'opener-cave.png') });
  await b.close();
  console.log('ok');
})();
