// صور تعريفية لأولياء الأمور: صورة لكل مستوى من «أقرأ بثقة» و«أكتب بجمال»
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const TMP = process.env.TMPDIR_CARDS || path.join(__dirname, '.tmp');
fs.mkdirSync(TMP, { recursive: true }); fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
const ar = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const RL = require(path.join(ROOT, 'arabic-reading-levels/src/cover')).LEVELS;
const thumb = (pdf, name) => {
  const out = path.join(TMP, name);
  execFileSync('pdftoppm', ['-r', '110', '-png', '-singlefile', pdf, out]);
  return 'data:image/png;base64,' + fs.readFileSync(out + '.png').toString('base64');
};
const NAMES = ['الأول', 'الثاني', 'الثالث', 'الرابع'];
const READ = {
  series: 'أقرأ بثقة', kind: 'سلسلة علاج الضعف القرائي', icon: '📖',
  goals: ['يتعرّف الحروف كلّها ويقرؤها بالحركات القصيرة', 'يقرأ المدود والسكون والتنوين والشدّة', 'يقرأ الجمل والنصوص بطلاقة وفهم', 'يقرأ ويكتب بلا أخطاء إملائيّة'],
  outs: ['يقرأ الحروف بالفتحة والضمّة والكسرة، ويدمجها في مقاطع وكلمات قصيرة، ويفرّق بين الحروف المتشابهة.',
    'يقرأ كلمات وجملاً فيها المدّ والسكون والتنوين والشدّة دون تقطيع، ويتكلّم بجمل فصيحة.',
    'يقرأ نصّاً قصيراً بطلاقة مناسبة، ويجيب عن أسئلة فهمه، ويوسّع الجملة بكلماته.',
    'يكتب الهمزات والتاء المربوطة والمفتوحة والألف الليّنة صحيحة، ويقرأ نصوصاً أطول بطلاقة وفهم.'],
  who: ['للتلاميذ المتلكّئين في القراءة من الصفّ الثاني إلى الرابع', 'بعد إتقان المستوى الأول', 'بعد إتقان المستوى الثاني', 'بعد إتقان المستوى الثالث'],
  pdf: i => `arabic-reading-levels/output/level${i}`, pages: [156, 104, 96, 96],
  blurb: i => RL[i].blurb, tiles: i => RL[i].tiles,
};
const WC = fs.readFileSync(path.join(ROOT, 'handwriting/src/cover.js'), 'utf8');
const grab = key => [...WC.matchAll(new RegExp(key + ": '([^']+)'", 'g'))].map(m => m[1]);
const grabTiles = () => [...WC.matchAll(/tiles: \[([^\]]+)\]/g)].map(m => m[1].match(/'([^']+)'/g).map(s => s.slice(1, -1)));
const WB = grab('blurb'), WT = grabTiles(), WS = grab('sub');
if (WB.length !== 4 || WT.length !== 4 || WS.length !== 4) throw 'handwriting data ' + [WB.length, WT.length, WS.length];
const WRITE = {
  series: 'أكتب بجمال', kind: 'سلسلة الخطّ والكتابة الجميلة', icon: '✏️',
  goals: WS.map(s => s.replace(/^أمسكُ قلمي وأرسمُ/, 'يمسك قلمه صحيحاً ويرسم').replace(/^أكتبُ/, 'يكتب').replace(/وأتعرّف/, 'ويتعرّف')),
  outs: ['يجلس ويمسك القلم بثلاثة أصابع، ويرسم الخطوط والأقواس والدوائر التي تُبنى منها الحروف من اليمين إلى اليسار بثبات.',
    'يكتب الحروف الثمانية والعشرين منفردة بخطّ النسخ على السطر، ويبدأ كلّ حرف من نقطته الصحيحة.',
    'يكتب الحرف في أوّل الكلمة ووسطها وآخرها، ويصل الحروف صحيحاً، ويترك مسافة مناسبة بين الكلمات.',
    'يكتب جملاً وفقرات مرتّبة بخطّ النسخ مع علامات الترقيم، ويتعرّف خطّ الرقعة حرفاً وكلمةً وجملة.'],
  who: ['لأطفال الروضة والصفّ الأوّل وللمتعثّرين في الكتابة', 'بعد إتقان المستوى الأول', 'بعد إتقان المستوى الثاني', 'بعد إتقان المستوى الثالث'],
  pdf: i => `handwriting/output/write${i}`, pages: [64, 64, 64, 64],
  blurb: i => WB[i], tiles: i => WT[i],
};
const ML = require(path.join(ROOT, 'math-levels/src/cover')).LEVELS;
const MATH = {
  series: 'أحسب بثقة', kind: 'سلسلة علاج الضعف في الرياضيات', icon: '🔢',
  goals: ['يفهم العدد من ٠ إلى ٢٠ ويجمع ويطرح حتى ١٠', 'يجمع ويطرح حتى ١٠٠ مع الحمل والاستلاف', 'يضرب ويقسم بالفهم لا بالحفظ الأعمى', 'يتقن الأعداد الكبيرة والعمليّات والكسور'],
  outs: ['يعرف الكمية دون عدّ، ويعدّ ويقارن حتى ٢٠، ويكوّن العدد ويحلّله، ويجمع ويطرح حتى ١٠ بإطار العشرة وخطّ الأعداد.',
    'يفهم العشرات والآحاد، ويتنقّل في لوحة المئة، ويجمع ويطرح حتى ١٠٠ مع الحمل والاستلاف، ويحلّ المسائل اللفظيّة.',
    'يفهم معنى الضرب بالمجموعات والمصفوفات، ويتقن جداول الضرب بالاستراتيجيّات، ويقسم ويربط القسمة بالضرب.',
    'يقرأ الأعداد حتى ١٠٠٠٠ ويقرّبها، ويجمع ويطرح ويضرب عموديّاً بفهم، ويقسم مع الباقي، ويقارن الكسور على خطّ الأعداد.'],
  who: ['للتلاميذ المتعثّرين في الرياضيات من الصفّ الأول إلى الرابع', 'بعد إتقان المستوى الأول', 'بعد إتقان المستوى الثاني', 'بعد إتقان المستوى الثالث'],
  pdf: i => `math-levels/output/math${i}`, pages: [96, 96, 96, 96],
  blurb: i => ML[i].blurb, tiles: i => ML[i].tiles, sky: i => ML[i].sky,
};
const card = (S, i, img) => {
  const [c0, c1, c2, c3] = S.sky ? S.sky(i) : RL[i].sky;
  return `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
html{overflow:hidden;width:1080px;height:1350px}
body{width:1080px;height:1350px;font-family:Cairo;position:relative;z-index:0;background:linear-gradient(160deg,${c0},${c1} 55%,${c0});color:#fff;padding:44px 50px;display:flex;flex-direction:column;overflow:hidden;position:relative}
.bg{position:absolute;inset:0;overflow:hidden;z-index:-1}.glow{position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,${c2}55,transparent 65%);top:-380px;left:-300px}
.head{display:flex;gap:36px;align-items:center;position:relative}
.cov{width:300px;flex:none;border-radius:18px;box-shadow:0 18px 40px #0008;border:5px solid #fff;transform:rotate(-3deg)}
.ht{flex:1}
.kind{display:inline-block;background:#ffffff22;border:2px solid #ffffff55;border-radius:40px;padding:4px 22px;font-size:24px;font-weight:700}
h1{font-size:92px;font-weight:900;line-height:1.15;margin-top:6px;text-shadow:0 6px 18px #0006}
.lv{display:inline-flex;align-items:center;gap:14px;background:${c3};color:${c0};border-radius:22px;padding:6px 26px;font-size:42px;font-weight:900;margin-top:6px}
.meta{margin-top:16px;font-size:24px;font-weight:600;opacity:.92}
.meta b{font-weight:800}
.goal{margin-top:24px;background:#fff;color:${c0};border-radius:26px;padding:20px 30px;position:relative}
.lab{font-size:24px;font-weight:800;color:${c1};letter-spacing:.5px}
.goal .g{font-size:38px;font-weight:900;line-height:1.35}
.sec{margin-top:20px;font-size:28px;font-weight:900;color:${c3};display:flex;align-items:center;gap:14px}
.sec:after{content:'';flex:1;height:3px;background:${c3}66;border-radius:3px}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}
.t{background:#ffffff1c;border:2px solid #ffffff38;border-radius:18px;padding:9px 18px;font-size:27px;font-weight:700;display:flex;align-items:center;gap:14px}
.t i{font-style:normal;flex:none;width:42px;height:42px;border-radius:50%;background:${c3};color:${c0};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:24px}
.out{margin-top:20px;border:3px dashed ${c3};border-radius:24px;padding:16px 26px;font-size:28px;font-weight:700;line-height:1.55;background:#00000026}
.out b{color:${c3};font-weight:900}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;font-size:24px;font-weight:700;border-top:2px solid #ffffff44;padding-top:16px}
.foot .sc{font-size:28px;font-weight:900}
</style></head><body><div class="bg"><div class="glow"></div></div>
<div class="head"><img class="cov" src="${img}"><div class="ht">
<span class="kind">${S.icon} ${S.kind}</span>
<h1>${S.series}</h1>
<div class="lv">المستوى ${NAMES[i]}</div>
<div class="meta">${S.who[i]}<br><b>${ar(S.pages[i])} صفحة</b> · تمارين ملوّنة وشهادة إنجاز</div>
</div></div>
<div class="goal"><div class="lab">🎯 هدف هذا المستوى</div><div class="g">${S.goals[i]}</div></div>
<div class="sec">📚 ماذا يحتوي الكتاب؟</div>
<div class="tiles">${S.tiles(i).map((t, k) => `<div class="t"><i>${ar(k + 1)}</i>${t}</div>`).join('')}</div>
<div class="out"><b>✅ في نهاية الكتاب يستطيع طفلك أن:</b><br>${S.outs[i]}</div>
<div class="foot"><span class="sc">ابتدائيّة براعم كربلاء الأهليّة</span><span>${S.series}: الكتاب ${ar(i + 1)} من ${ar(4)}</span></div>
</body></html>`;
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [S, tag] of (process.argv[2] ? [[MATH, 'math']] : [[READ, 'read'], [WRITE, 'write'], [MATH, 'math']])) for (let i = 0; i < 4; i++) {
    const img = thumb(path.join(ROOT, S.pdf(i + 1) + '-cover.pdf'), `${tag}${i + 1}`);
    await p.setContent(card(S, i, img), { waitUntil: 'networkidle' });
    const bad = await p.evaluate(() => {
      const f = document.querySelector('.foot').getBoundingClientRect(), o = document.querySelector('.out').getBoundingClientRect();
      return [Math.round(f.bottom), Math.round(o.bottom), Math.round(f.top), document.body.scrollHeight].join(",") + (f.bottom > 1350 - 30 || o.bottom > f.top - 12 || document.body.scrollHeight > 1350 ? " BAD" : "");
    });
    if (bad.includes("BAD")) throw `overflow ${tag}${i + 1} ${bad}`; console.log(bad);
    await p.screenshot({ path: path.join(__dirname, 'out', `${tag}-level${i + 1}.png`) });
    console.log('ok', tag, i + 1);
  }
  await b.close();
})();
