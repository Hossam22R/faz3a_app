// بوسترات افتتاح «مشروع الانغماس · محطّات الإنكليزيّة» للتعليق على جدران المدرسة
// ٨ بوسترات A3 عموديّة بنزف ٣ مم (٣٠٣×٤٢٦ مم): الافتتاح، ستّ محطّات، لغة الصفّ
// التشغيل: node english-levels/src/opening.js → english-levels/output/opening/opening-posters-A3.pdf + معاينات PNG
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const ART = path.join(__dirname, '..', 'art');
const OUT = path.join(__dirname, '..', 'output', 'opening');
fs.mkdirSync(OUT, { recursive: true });
const img = p => `data:image/webp;base64,${fs.readFileSync(path.join(ART, p + '.webp')).toString('base64')}`;
const ar = x => String(x).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

const ST = [1, 2, 3, 4, 5, 6].map(n => require(`./s${n}data.js`));
const AR = ['مرحباً بالإنكليزيّة', 'عالمي', 'عالمُنا', 'العالمُ الكبير', 'المستكشفون', 'جاهزٌ للعالم'];
const PICS = [
  ['s1/apple', 's1/cat', 's1/kite', 's1/teddy'],
  ['s2/school', 's2/giraffe', 's2/bike', 's2/watermelon'],
  ['s3/football', 's3/plane', 's3/palm', 's3/lantern'],
  ['s4/rocket', 's4/lamassu', 's4/robot', 's4/telescope'],
  ['s5/astrolabe', 's5/lighthouse', 's5/falcon', 's5/drone'],
  ['s6/gradcap', 's6/shanasheel', 's6/prism', 's6/diploma'],
];
const SCHOOL = 'مدارس براعم كربلاء الأهليّة';

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Fredoka:wght@500;600;700&display=swap');
@page{size:303mm 426mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{width:303mm;height:426mm;overflow:hidden}
.pg{width:303mm;height:426mm;position:relative;overflow:hidden;font-family:Cairo;color:#fff;direction:rtl}
.en{font-family:Fredoka;direction:ltr}
.deco{position:absolute;inset:0;pointer-events:none}
.frame{position:absolute;inset:13mm;border:.6mm solid rgba(246,227,161,.75);border-radius:9mm}
.frame:after{content:'';position:absolute;inset:2.2mm;border:.3mm solid rgba(246,227,161,.4);border-radius:7mm}
.safe{position:absolute;inset:20mm 21mm;display:flex;flex-direction:column;align-items:center}
.chip{background:#F6E3A1;color:#1A1511;font-weight:800;font-size:15pt;border-radius:20mm;padding:1.5mm 11mm}
.ftr{position:absolute;bottom:21mm;left:21mm;right:21mm;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:13pt;color:#F6E3A1}
`;
// زخارف: دوائر باهتة وأقواس ضوء ونقاط متوهّجة
const deco = (c = '#F6E3A1') => `<svg class="deco" viewBox="0 0 303 426">
  ${[40, 62, 84, 106].map((r, i) => `<circle cx="262" cy="52" r="${r}" fill="none" stroke="${c}" stroke-opacity="${0.13 - i * 0.025}" stroke-width=".8"/>`).join('')}
  ${[50, 75, 100].map((r, i) => `<circle cx="30" cy="390" r="${r}" fill="none" stroke="${c}" stroke-opacity="${0.11 - i * 0.03}" stroke-width=".8"/>`).join('')}
  <path d="M-10 160 Q150 110 313 175" fill="none" stroke="${c}" stroke-opacity=".12" stroke-width="1.4"/>
  <path d="M-10 290 Q160 250 313 300" fill="none" stroke="${c}" stroke-opacity=".08" stroke-width="1"/>
  ${[[40, 8], [295, 120], [8, 210], [295, 330], [150, 418]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="${c}" fill-opacity=".8"/><circle cx="${x}" cy="${y}" r="4" fill="${c}" fill-opacity=".12"/>`).join('')}
</svg><div class="frame"></div>`;

// ١) بوستر الافتتاح
function main() {
  // سكّة متعرّجة بستّ محطّات
  const pts = [[245, 0], [150, 0], [55, 0], [55, 1], [150, 1], [245, 1]];
  const W = 261, rowY = [16, 62];
  const stops = ST.map((s, i) => {
    const [x, r] = pts[i]; const y = rowY[r];
    return `<g transform="translate(${x - 21} ${y})"><circle cx="0" cy="0" r="12" fill="${s.META.col}" stroke="#fff" stroke-width="1.6"/>
      <text x="0" y="4.6" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="13" fill="#fff">${i + 1}</text>
      <text x="0" y="21" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="7.2" fill="#fff" direction="ltr" unicode-bidi="embed">${s.META.title}</text>
      <text x="0" y="29.5" text-anchor="middle" font-family="Cairo" font-weight="700" font-size="6" fill="#F6E3A1">${AR[i]}</text></g>`;
  }).join('');
  const track = `<path d="M224 16 H34 Q4 16 4 39 Q4 62 34 62 H224" fill="none" stroke="#F6E3A1" stroke-width="2.2" stroke-dasharray="1.2 3.2"/>
    <path d="M224 16 H34 Q4 16 4 39 Q4 62 34 62 H224" fill="none" stroke="#F6E3A1" stroke-opacity=".35" stroke-width=".5"/>`;
  return `<div class="pg" style="background:radial-gradient(circle at 85% 8%,#2E4A73 0,#1E2F4A 45%,#121C2E 100%)">${deco()}
  <div class="safe">
    <div class="chip">${SCHOOL}</div>
    <div style="margin-top:9mm;font-size:22pt;font-weight:800;color:#F6E3A1">نُطلقُ مشروعَ</div>
    <div style="font-size:62pt;font-weight:900;line-height:1.15;text-align:center;text-shadow:1.4mm 1.4mm 0 #7A1212">الانغماس في<br>اللغةِ الإنكليزيّة</div>
    <div class="en" style="margin-top:5mm;font-size:44pt;font-weight:700;color:#FFEB00;letter-spacing:.5mm">English Stations</div>
    <div style="margin-top:3mm;background:#7A1212;border:.5mm solid #F6E3A1;border-radius:4mm;padding:1.5mm 10mm;font-size:19pt;font-weight:800;transform:rotate(-1.5deg)">رحلةٌ من ستِّ محطّات</div>
    <svg viewBox="0 0 ${W} 100" direction="ltr" style="width:100%;margin-top:9mm;direction:ltr">${track}${stops}</svg>
    <div style="flex:1"></div>
    <div style="display:flex;align-items:flex-end;justify-content:space-between;width:100%;gap:4mm">
      <img src="${img('s1/adam')}" style="height:116mm;margin-right:-4mm">
      <div style="flex:1;text-align:center;padding-bottom:10mm">
        <div style="font-size:36pt;font-weight:900;line-height:1.3">هنا نتكلّمُ الإنكليزيّة</div>
        <div class="en" style="font-size:30pt;font-weight:700;color:#FFEB00">Here, we speak English!</div>
        <div style="margin-top:5mm;font-size:15pt;font-weight:700;color:#E8D5AE;line-height:1.7">حصّةٌ يوميّةٌ ٤٠ دقيقة · من الأحد إلى الخميس<br>كلُّ تلميذٍ يبدأُ من المحطّةِ التي تناسبُ مستواه</div>
      </div>
      <img src="${img('s1/noor-wave')}" style="height:116mm;margin-left:-4mm">
    </div>
    <div style="height:13mm"></div>
  </div>
  <div class="ftr"><span>إعداد: حسام الجنابي</span><span class="en" style="font-size:14pt">Learn · Speak · Shine</span></div>
  </div>`;
}

// ٢) بوستر المحطّة
function station(i) {
  const s = ST[i], c = s.META.col;
  const units = s.U.map((u, k) => `<div class="u"><b class="en">${k + 1}</b><div><div class="en ut">${u.t}</div><div class="ua">${u.ar}</div></div></div>`).join('');
  const pics = PICS[i].map((p, k) => `<div class="pic" style="${['right:0;top:0', 'left:0;top:0', 'right:12mm;top:52mm', 'left:12mm;top:52mm'][k]}"><img src="${img(p)}"></div>`).join('');
  return `<div class="pg" style="background:radial-gradient(circle at 80% 6%,color-mix(in srgb,${c} 78%,#000) 0,color-mix(in srgb,${c} 42%,#0B1020) 55%,color-mix(in srgb,${c} 22%,#070A12) 100%)">${deco()}
  <style>.u{display:flex;align-items:center;gap:3mm;background:rgba(255,255,255,.1);border:.35mm solid rgba(255,255,255,.28);border-radius:4mm;padding:2.8mm 4mm;direction:ltr}
  .u b{flex:none;width:9mm;height:9mm;border-radius:50%;background:#F6E3A1;color:#1A1511;font-size:13pt;display:flex;align-items:center;justify-content:center}
  .ut{font-size:16pt;font-weight:600;line-height:1.2}.ua{font-size:12.5pt;font-weight:700;color:#F6E3A1;direction:rtl;text-align:left;line-height:1.35}
  .pic{position:absolute;width:46mm;height:46mm;border-radius:50%;background:rgba(255,255,255,.92);border:1mm solid #F6E3A1;display:flex;align-items:center;justify-content:center;box-shadow:0 1.5mm 0 rgba(0,0,0,.3)}
  .pic img{max-width:35mm;max-height:35mm}</style>
  <div class="safe">
    <div class="chip">${SCHOOL} · مشروع الانغماس</div>
    <div style="position:relative;width:100%;height:104mm;margin-top:4mm">${pics}
      <div style="position:absolute;left:50%;top:0;transform:translateX(-50%);text-align:center">
        <div style="font-size:20pt;font-weight:800;color:#F6E3A1">المحطّةُ ${s.META.ord}</div>
        <div class="en" style="font-size:250pt;font-weight:700;line-height:.82;color:#fff;text-shadow:2mm 2mm 0 rgba(0,0,0,.35)">${i + 1}</div>
      </div>
    </div>
    <div class="en" style="font-size:${s.META.title.length > 14 ? 42 : 54}pt;font-weight:700;color:#FFEB00;line-height:1.1;text-align:center">${s.META.title}</div>
    <div style="font-size:34pt;font-weight:900;line-height:1.4">${AR[i]}</div>
    <div style="margin:5mm 0 3mm;font-size:16pt;font-weight:800;background:#1A1511;border:.5mm solid #F6E3A1;border-radius:20mm;padding:.8mm 9mm">في هذه المحطّة نتعلّم</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:3.4mm 4.5mm;width:100%;direction:ltr">${units}</div>
  </div>
  <div class="ftr"><span>${ar(16)} وحدة · ${ar(80)} حصّة · ${ar(40)} دقيقة يوميّاً</span><span class="en" style="font-size:14pt">English Stations · Station ${i + 1}</span></div>
  </div>`;
}

// ٣) لغة الصفّ
function classroom() {
  const L = [
    ['Good morning, teacher!', 'صباحُ الخيرِ يا معلّمتي', '☀️'], ['Yes, please.', 'نعم، من فضلك', '👍'],
    ['No, thank you.', 'لا، شكراً', '🙅'], ['Thank you!', 'شكراً لك', '💛'],
    ['Sorry!', 'آسف', '🙏'], ['Can I go out, please?', 'هل أستطيعُ الخروج؟', '🚪'],
    ["I don't understand.", 'لا أفهم', '🤔'], ['Again, please.', 'مرّةً أخرى من فضلك', '🔁'],
    ['Can you help me, please?', 'هل تساعدُني من فضلك؟', '🤝'], ['How do you say ... in English?', 'كيف نقولُ ... بالإنكليزيّة؟', '💬'],
    ["I'm finished!", 'انتهيت!', '✅'], ['My turn!', 'دوري!', '🙋'],
  ];
  return `<div class="pg" style="background:radial-gradient(circle at 80% 6%,#2F5A44 0,#1F3B2D 50%,#122219 100%)">${deco()}
  <style>.ph{display:flex;align-items:center;gap:4mm;background:#F4E8CB;color:#1A1511;border-radius:5mm;padding:4.6mm 5mm;box-shadow:0 1.2mm 0 rgba(0,0,0,.35);direction:ltr}
  .ph i{font-style:normal;font-size:28pt;flex:none}.ph .e{font-family:Fredoka;font-weight:600;font-size:21.5pt;line-height:1.15}.ph .a{font-size:15pt;font-weight:700;color:#7A1212;direction:rtl;text-align:left}</style>
  <div class="safe">
    <div class="chip">${SCHOOL} · مشروع الانغماس</div>
    <div style="margin-top:8mm;font-size:54pt;font-weight:900;line-height:1.2">لغةُ صفِّنا</div>
    <div class="en" style="font-size:46pt;font-weight:700;color:#FFEB00;line-height:1.1">Classroom English</div>
    <div style="margin:4mm 0 7mm;font-size:16pt;font-weight:700;color:#E8D5AE">في حصّةِ الإنكليزيّة نطلبُ ونردُّ بالإنكليزيّة فقط</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6.5mm 5mm;width:100%">${L.map(([e, a, ic]) => `<div class="ph"><i>${ic}</i><div><div class="e">${e}</div><div class="a">${a}</div></div></div>`).join('')}</div>
    <div style="flex:1"></div>
    <div style="display:flex;align-items:flex-end;gap:6mm;margin-bottom:11mm">
      <img src="${img('s1/teacher-greet')}" style="height:84mm">
      <div style="background:#fff;color:#1A1511;border-radius:6mm;padding:3mm 7mm;margin-bottom:38mm;text-align:center"><div class="en" style="font-size:22pt;font-weight:700">English only, please!</div><div style="font-size:13pt;font-weight:700;color:#7A1212">الإنكليزيّة فقط من فضلكم</div></div>
      <img src="${img('s1/noor-point')}" style="height:84mm">
    </div>
  </div>
  <div class="ftr"><span>علّقْه في كلِّ صفّ</span><span class="en" style="font-size:14pt">English Stations</span></div>
  </div>`;
}

(async () => {
  const pages = [['00-opening', main()], ...[0, 1, 2, 3, 4, 5].map(i => [`0${i + 1}-station${i + 1}`, station(i)]), ['07-classroom-english', classroom()]];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1145, height: 1610 } });
  const pdfs = [];
  for (const [name, body] of pages) {
    await p.setContent(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    // فحص: لا عنصرَ نصّيّ يخرجُ عن الهامش الآمن (١٥ مم من حافة الصفحة = ١٢ مم من القصّ)
    const bad = await p.evaluate(() => {
      const mm = 1145 / 303, lim = 15 * mm, W = 303 * mm, H = 426 * mm;
      return [...document.querySelectorAll('.safe *, .ftr *')].filter(e => e.children.length === 0 && e.tagName !== 'B').map(e => e.getBoundingClientRect()).filter(r => r.width && (r.left < lim || r.top < lim || r.right > W - lim || r.bottom > H - lim)).length;
    });
    const over = await p.evaluate(() => { const s = document.querySelector('.safe'); return s.scrollHeight > s.clientHeight + 1; });
    console.log(name, bad ? `OUTSIDE-SAFE ${bad}` : 'safe ok', over ? 'OVERFLOW' : '');
    const f = path.join(OUT, `${name}.pdf`);
    await p.pdf({ path: f, width: '303mm', height: '426mm', printBackground: true });
    pdfs.push(f);
    await p.screenshot({ path: path.join(OUT, `${name}.png`), clip: { x: 0, y: 0, width: 1145, height: 1610 } });
  }
  await b.close();
  execFileSync('pdfunite', [...pdfs, path.join(OUT, 'opening-posters-A3.pdf')]);
  pdfs.forEach(f => fs.unlinkSync(f));
  console.log('done');
})();
