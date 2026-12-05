// بطاقات «واجب اليوم» لكروب نجوم البراعم: بطاقة لكلّ صفّ (٢–٦)، مقاس صورة هاتف ١٠٨٠×١٣٥٠
// كلّ بطاقة: مهارة اليوم + أقرأ + ألعب وأفكّر + أكتب + رياضيات
// التشغيل: node daily-cards/cards.js [fri|sat]  → daily-cards/out/{DAY.id}-grade{n}.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const RK = path.join(__dirname, '../arabic-reading-levels/src/');
const { CSS } = require(RK + 'common');
const { NK, cw, P2 } = require(RK + 'rkit');
const { artCSS } = require(RK + 'pics');

const C = (t, pt = 40) => NK(cw(t), pt);
const chip = (t, c, pt = 40) => `<span class="ch" style="border-color:${c}">${NK(cw(t), pt)}</span>`;
const opt = (t, pt = 42) => `<span class="op">${NK(t, pt)}</span>`;
const box = '<span class="bx"></span>';
const mth = t => `<div class="mt">${t}</div>`;
const apples = k => `<span style="display:inline-flex;gap:2px">${Array.from({ length: k }, () => `<span style="width:58px;height:58px;display:inline-block">${P2('apple')}</span>`).join('')}</span>`;

const FRI = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316', l: '#FFF1E6', skill: 'الحركاتُ الثلاث: الفتحة والضمّة والكسرة',
    read: `<div class="wrap">${['مَ', 'مُ', 'مِ', 'سَ', 'سُ', 'سِ'].map(s => chip(s, '#F97316', 42)).join('')}${['سَمَكٌ', 'قَلَمٌ'].map(s => chip(s, '#F97316', 40)).join('')}</div>`,
    play: ['ما أوّلُ حرفٍ في اسمِ الصورة؟ أضعُ حولَه دائرة', `<div class="pr"><div class="im">${P2('fish')}</div><div class="wrap">${['ص', 'س', 'ش'].map(s => opt(s)).join('')}</div></div>`],
    write: ['أكتبُ في دفتري ٣ مرّات:', C('سَمَكٌ', 44)],
    math: ['أعدُّ وأجمع:', mth(`${apples(3)} + ${apples(2)} = ${box}`)] },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A', l: '#EAFBF0', skill: 'المدودُ الثلاثة: ا و ي',
    read: `<div class="wrap">${['بَا', 'بُو', 'بِي', 'بَابٌ', 'نُورٌ', 'فِيلٌ'].map(s => chip(s, '#16A34A', 40)).join('')}${chip('نَامَ الْفِيلُ.', '#16A34A', 40)}</div>`,
    play: ['أُكملُ الكلمةَ بحرفِ المدّ المناسب', `<div class="pr"><div class="im" style="width:140px;height:140px">${P2('elephant')}</div>${NK('فِـ<span style="display:inline-block;width:60px;border-bottom:5px dashed #16A34A;margin:0 6px"></span>ـلٌ', 46)}<div class="wrap" style="border-right:4px dotted #16A34A;padding-right:20px">${['ا', 'و', 'ي'].map(s => opt(s)).join('')}</div></div>`],
    write: ['أكتبُ الجملةَ في دفتري مرّتين:', C('نَامَ الْفِيلُ.', 42)],
    math: ['أحسبُ:', mth(`١٠ + ٥ = ${box}<span class="sp"></span>١٤ − ٤ = ${box}`)] },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB', l: '#EAF1FF', skill: 'الشدّة ( ّ ): الحرفُ المشدَّد يُقرأ مرّتين',
    read: `<div class="wrap">${['دُبٌّ', 'سُكَّرٌ', 'مُعَلِّمٌ', 'الشَّمْسُ'].map(s => chip(s, '#2563EB', 40)).join('')}${chip('فِي الْحَدِيقَةِ وَرْدَةٌ حَمْرَاءُ.', '#2563EB', 36)}</div>`,
    play: ['صيّادُ الشدّة: أضعُ دائرةً حولَ الكلمةِ المشدَّدة', `<div class="pr"><div class="im" style="width:130px;height:130px">${P2('bear')}</div><div class="wrap">${['دُبٌّ', 'قَلَمٌ', 'سُكَّرٌ', 'بَابٌ', 'أُمٌّ', 'فِيلٌ'].map(s => opt(s, 38)).join('')}</div></div>`],
    write: ['أكتبُ في دفتري:', C('الشَّمْسُ مُشْرِقَةٌ.', 42)],
    math: ['أحسبُ:', mth(`٣٤ + ٢٥ = ${box}<span class="sp"></span>٥ × ٢ = ${box}`)] },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA', l: '#F5EDFF', skill: 'التاءُ المربوطة ( ة ) والتاءُ المفتوحة ( ت )',
    read: `<div class="pr"><div class="im" style="width:130px;height:130px">${P2('cat')}</div><div class="txt">${C('عِنْدَ سَارَةَ قِطَّةٌ صَغِيرَةٌ. تَشْرَبُ الْقِطَّةُ الْحَلِيبَ، ثُمَّ تَنَامُ قُرْبَ النَّافِذَةِ فِي الْبَيْتِ.', 32)}</div></div>`,
    play: ['أُكملُ بـ ( ة ) أو ( ت )', `<div class="wrap">${['مَدْرَسَـ', 'بِنْـ', 'شَجَرَ', 'بَيْـ'].map(s => `<span class="ch" style="border-color:#9333EA">${C(s, 38)}<span class="bx" style="width:44px;height:44px;vertical-align:middle;margin-right:4px"></span></span>`).join('')}</div>`],
    write: ['أكتبُ في دفتري:', C('الْبِنْتُ فِي الْمَدْرَسَةِ.', 40)],
    math: ['مسألة:', `<div class="mq">عند عليٍّ ٤ علب، في كلِّ علبةٍ ٦ أقلام. كم قلماً عنده؟ ${box}</div>`] },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777', l: '#FFEDF5', skill: 'الهمزةُ المتوسّطة + الفهمُ (لماذا؟)',
    read: `<div class="txt">${C('سَأَلَ أَحْمَدُ جَدَّهُ: لِمَاذَا نُحِبُّ النَّخْلَةَ؟ قَالَ الْجَدُّ: نَأْكُلُ تَمْرَهَا اللَّذِيذَ، وَنَسْتَظِلُّ بِظِلِّهَا فِي الصَّيْفِ، وَنَصْنَعُ مِنْ سَعَفِهَا السِّلَالَ.', 31)}</div>`,
    play: ['أستخرجُ من النصّ كلمتينِ فيهما همزةٌ في وسطِ الكلمة', `<div class="wrap">${box.replace('bx', 'bx wd')}${box.replace('bx', 'bx wd')}</div>`],
    write: ['أُجيبُ في دفتري بجملتين:', C('لِمَاذَا نُحِبُّ النَّخْلَةَ؟', 40)],
    math: ['مسألة:', `<div class="mq">اشترت سارةُ ٣ دفاترَ، سعرُ الدفترِ ٢٥٠ ديناراً. كم دفعت؟ ${box}</div>`] },
];
const SAT = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316', l: '#FFF1E6', skill: 'السكون ( ْ ): الحرفُ الساكنُ يُقرأُ بلا حركة',
    read: `<div class="wrap">${['مِنْ', 'عَنْ', 'قُمْ', 'لَمْ'].map(s => chip(s, '#F97316', 42)).join('')}${['شَمْسٌ', 'كَلْبٌ'].map(s => chip(s, '#F97316', 40)).join('')}</div>`,
    play: ['أضعُ دائرةً حولَ الكلمةِ التي فيها سكون', `<div class="pr"><div class="im">${P2('sun')}</div><div class="wrap">${['شَمْسٌ', 'قَلَمٌ', 'بَابٌ'].map(s => opt(s, 40)).join('')}</div></div>`],
    write: ['أكتبُ في دفتري ٣ مرّات:', C('شَمْسٌ', 44)],
    math: ['أعدُّ وأطرح:', mth(`${apples(5)} − ${apples(2)} = ${box}`)] },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A', l: '#EAFBF0', skill: 'التنوين ( ـً ـٌ ـٍ ): نونٌ نسمعُها ولا نكتبُها',
    read: `<div class="wrap">${['بَابٌ', 'بَابًا', 'بَابٍ', 'قِطٌّ', 'وَرْدَةٌ'].map(s => chip(s, '#16A34A', 40)).join('')}${chip('رَأَيْتُ أَسَدًا كَبِيرًا.', '#16A34A', 40)}</div>`,
    play: ['أختارُ الكلمةَ الصحيحة: هٰذَا ...', `<div class="pr"><div class="im" style="width:140px;height:140px">${P2('lion')}</div><div class="wrap">${['أَسَدٌ', 'أَسَدًا', 'أَسَدٍ'].map(s => opt(s, 40)).join('')}</div></div>`],
    write: ['أكتبُ الجملةَ في دفتري مرّتين:', C('رَأَيْتُ أَسَدًا كَبِيرًا.', 42)],
    math: ['أحسبُ:', mth(`٢٠ − ٧ = ${box}<span class="sp"></span>١٣ + ٦ = ${box}`)] },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB', l: '#EAF1FF', skill: 'اللامُ الشمسيّة ( لا تُلفظ ) والقمريّة ( تُلفظ )',
    read: `<div class="wrap">${['الشَّمْسُ', 'النَّمِرُ', 'الدُّبُّ', 'الْقَمَرُ', 'الْبَابُ', 'الْفِيلُ'].map(s => chip(s, '#2563EB', 38)).join('')}${chip('الْقَمَرُ جَمِيلٌ فِي اللَّيْلِ.', '#2563EB', 36)}</div>`,
    play: ['أضعُ دائرةً حولَ الكلماتِ ذاتِ اللامِ الشمسيّة', `<div class="pr"><div class="im" style="width:120px;height:120px">${P2('moon')}</div><div class="wrap">${['السَّمَكُ', 'الْكِتَابُ', 'الشَّجَرَةُ', 'الْأَرْنَبُ'].map(s => opt(s, 38)).join('')}</div></div>`],
    write: ['أكتبُ في دفتري:', C('الشَّمْسُ وَالْقَمَرُ فِي السَّمَاءِ.', 40)],
    math: ['أحسبُ:', mth(`٥٨ − ٢٣ = ${box}<span class="sp"></span>٣ × ٤ = ${box}`)] },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA', l: '#F5EDFF', skill: 'الألفُ في آخرِ الكلمة: ممدودةٌ ( ا ) ومقصورةٌ ( ى )',
    read: `<div class="txt">${C('مَشَى مُصْطَفَى إِلَى الْمَدْرَسَةِ مَعَ أَخِيهِ. رَأَى الْعَلَمَ يَعْلُو فِي السَّمَاءِ، فَدَعَا اللهَ أَنْ يَحْفَظَ الْعِرَاقَ.', 32)}</div>`,
    play: ['أُكملُ بـ ( ا ) أو ( ى )', `<div class="wrap">${['مَشَـ', 'دَعَـ', 'بَكَـ', 'سَمَـ'].map(s => `<span class="ch" style="border-color:#9333EA">${C(s, 38)}<span class="bx" style="width:44px;height:44px;vertical-align:middle;margin-right:4px"></span></span>`).join('')}</div>`],
    write: ['أكتبُ في دفتري:', C('مَشَى مُصْطَفَى إِلَى الْمَدْرَسَةِ.', 40)],
    math: ['مسألة:', `<div class="mq">وزّعت المعلّمةُ ٢٤ قلماً على ٦ تلاميذ بالتساوي. كم قلماً لكلِّ تلميذ؟ ${box}</div>`] },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777', l: '#FFEDF5', skill: 'الهمزةُ المتطرّفة + الفهمُ (أين؟ ومتى؟)',
    read: `<div class="txt">${C('فِي الْمَسَاءِ، جَلَسَتْ زَيْنَبُ عَلَى شَاطِئِ النَّهْرِ. كَانَ الْهَوَاءُ دَافِئًا، وَالسَّمَاءُ صَافِيَةً. قَرَأَتْ قِصَّةً جَمِيلَةً حَتَّى جَاءَ أَبُوهَا.', 31)}</div>`,
    play: ['أستخرجُ من النصّ كلمتينِ آخرُهما همزة', `<div class="wrap">${box.replace('bx', 'bx wd')}${box.replace('bx', 'bx wd')}</div>`],
    write: ['أُجيبُ في دفتري بجملتين:', C('أَيْنَ جَلَسَتْ زَيْنَبُ؟ وَمَتَى؟', 40)],
    math: ['مسألة:', `<div class="mq">معَ سارةَ ٥٠٠٠ دينار، اشترت كتاباً بـ ٣٥٠٠ دينار. كم بقيَ معها؟ ${box}</div>`] },
];
// اختيار اليوم: node daily-cards/cards.js sat (الافتراضيّ آخر يوم)
const DAYS = { fri: { name: 'واجبُ يومِ الجمعة', G: FRI }, sat: { name: 'واجبُ يومِ السبت', G: SAT } };
const DAY = { id: process.argv[2] || 'sat', ...DAYS[process.argv[2] || 'sat'] };
const G = DAY.G;

const TASKS = [
  ['أقرأُ بصوتٍ عالٍ', 'read', 'M-14 -6 h8 l10 -10 v32 l-10 -10 h-8z M10 -8 q8 8 0 16 M16 -14 q14 14 0 28'],
  ['ألعبُ وأفكّر', 'play', 'M-14 -14 h28 v28 h-28z M-6 -6 h.1 M6 6 h.1 M6 -6 h.1 M-6 6 h.1'],
  ['أكتبُ في دفتري', 'write', 'M-12 14 l4 -12 l16 -16 l8 8 l-16 16z M-8 2 l8 8'],
  ['رياضيات', 'math', 'M-12 0 h24 M0 -12 v24'],
];
const AR = ['١', '٢', '٣', '٤'];

function card(g) {
  const sec = ([t, key, icon], k) => {
    const v = g[key];
    const [head, body] = Array.isArray(v) ? v : [null, v];
    const c = key === 'math' ? '#0F766E' : g.c;
    const fl = { read: 1.55, play: 1.05, write: 0.8, math: 0.8 }[key];
    return `<div class="tk" style="border-color:${c};flex:${fl}">
      <div class="th" style="background:${c}"><svg viewBox="-20 -20 40 40" width="34" height="34"><path d="${icon}" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${AR[k]}. ${t}</b>${head ? `<span class="hq">${head}</span>` : ''}</div>
      <div class="bd">${body}</div></div>`;
  };
  return `<div class="card" style="--c:${g.c};--l:${g.l}">
    <div class="top">
      <div class="st"><svg viewBox="-50 -50 100 100" width="86" height="86"><path d="M0-44 L12-14 44-12 19 8 27 40 0 22 -27 40 -19 8 -44-12 -12-14Z" fill="#FFD23F" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><circle cx="-9" cy="2" r="4" fill="#3b2a00"/><circle cx="9" cy="2" r="4" fill="#3b2a00"/><path d="M-9 13 q9 8 18 0" stroke="#3b2a00" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg></div>
      <div><div class="gt">نجومُ البراعم</div><div class="dt">${DAY.name} · عشرُ دقائقَ من المتعة</div></div>
      <div class="gr">${g.name}</div>
    </div>
    <div class="sk"><svg viewBox="-20 -20 40 40" width="38" height="38"><circle r="16" fill="none" stroke="var(--c)" stroke-width="3.5"/><circle r="9" fill="none" stroke="var(--c)" stroke-width="3.5"/><circle r="3" fill="var(--c)"/></svg><b>مهارةُ اليوم:</b> ${g.skill}</div>
    ${TASKS.map(sec).join('')}
    <div class="ft"><b>أُرسلُ إلى الكروب:</b> تسجيلاً صوتيّاً لقراءتي + صورةَ دفتري ⟵ وأربحُ <span style="color:#F59E0B">★</span> نجمةَ اليوم</div>
  </div>`;
}

(async () => {
  const cards = G.map(card); // استدعاء الصور قبل artCSS كي تُضمَّن
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${CSS}${artCSS()}
  body{margin:0;font-family:Cairo}
  .card{width:1080px;height:1350px;box-sizing:border-box;padding:30px 38px;display:flex;flex-direction:column;gap:14px;
    background:radial-gradient(circle at 15% 8%,#fff 0,transparent 30%),linear-gradient(170deg,var(--l) 0%,#fff 55%,var(--l) 100%);position:relative;overflow:hidden}
  .card::before{content:'';position:absolute;inset:12px;border:6px dotted var(--c);border-radius:40px;opacity:.35;pointer-events:none}
  .top{display:flex;align-items:center;gap:18px;background:var(--c);color:#fff;border-radius:34px;padding:10px 24px;box-shadow:0 8px 0 rgba(0,0,0,.12)}
  .top>div:nth-child(2){flex:1}
  .gt{font-size:48px;font-weight:900;line-height:1.15}
  .dt{font-size:24px;font-weight:700;opacity:.95}
  .gr{background:#fff;color:var(--c);font-weight:900;font-size:30px;border-radius:24px;padding:4px 22px;white-space:nowrap}
  .sk{display:flex;align-items:center;gap:12px;background:#FFF7D6;border:4px solid #F59E0B;border-radius:26px;padding:6px 20px;font-size:27px;font-weight:700;color:#1e293b}
  .sk b{color:var(--c);font-weight:900}
  .tk{background:#fff;border:5px solid;border-radius:30px;flex:1;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 6px 0 rgba(0,0,0,.07)}
  .tk:nth-of-type(n){min-height:0}
  .th{color:#fff;display:flex;align-items:center;gap:12px;padding:3px 20px;font-size:28px;white-space:nowrap}
  .th .hq{font-size:23px;font-weight:700;opacity:.95;margin-right:6px;white-space:normal;line-height:1.3}
  .bd{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:6px 20px}
  .wrap{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center}
  .ch{border:4px solid;border-radius:22px;padding:0 18px;background:#fff;line-height:1.45}
  .op{border:4px solid #CBD5E1;min-width:80px;height:80px;display:inline-flex;align-items:center;justify-content:center;background:#F8FAFC;padding:0 10px;border-radius:40px}
  .pr{display:flex;align-items:center;gap:24px;width:100%;justify-content:center}
  .im{width:160px;height:160px;flex:none}
  .txt{line-height:1.8;text-align:center}
  .bx{display:inline-block;width:70px;height:62px;border:4px solid #0F766E;border-radius:14px;background:#fff;vertical-align:middle}
  .bx.wd{width:260px;height:76px;border-color:var(--c);border-style:dashed}
  .mt{font-size:50px;font-weight:900;color:#0f172a;display:flex;align-items:center;gap:16px}
  .mt .sp{width:60px}
  .mq{font-size:31px;font-weight:700;color:#0f172a;text-align:center;line-height:1.6}
  .ft{background:#1E293B;color:#fff;border-radius:26px;padding:12px 24px;font-size:27px;text-align:center;font-weight:600}
  </style></head><body>${cards.join('')}</body></html>`;
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  // فحص: أي عنصر يخرج عن صندوق مهمّته
  const over = await p.evaluate(() => [...document.querySelectorAll('.tk')].map((e, i) => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(c => { const b = c.getBoundingClientRect(); return b.height && (b.bottom > r.bottom + 1 || b.top < r.top - 1 || b.left < r.left - 1 || b.right > r.right + 1); }) ? `${Math.floor(i / 4) + 2}:${i % 4 + 1}` : ''; }).filter(Boolean));
  if (over.length) console.log('OVERFLOW (grade:task)', over.join(' '));
  const els = await p.$$('.card');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(out, `${DAY.id}-grade${G[i].n}.png`) });
  await b.close();
  console.log('cards', els.length);
})();
