// بطاقات «واجب اليوم» لكروب نجوم البراعم: بطاقة لكلّ صفّ (٢–٦)، مقاس صورة هاتف ١٠٨٠×١٣٥٠
// التشغيل: node daily-cards/cards.js  → daily-cards/out/day1-grade{n}.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const RK = path.join(__dirname, '../arabic-reading-levels/src/');
const { CSS } = require(RK + 'common');
const { NK, cw, P2 } = require(RK + 'rkit');
const { artCSS } = require(RK + 'pics');

const DAY = 1;
const C = n => NK(cw(n.t || n), n.pt || 40, n.x || '');
const chip = (t, c, pt = 40) => `<span class="ch" style="border-color:${c}">${NK(cw(t), pt)}</span>`;
const opt = t => `<span class="op">${NK(t, 44)}</span>`;

// كلّ صفّ: لون + ثلاث مهام (أقرأ · ألعب · أكتب)
const G = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316', l: '#FFF1E6',
    read: `<div class="wrap">${['مَ', 'مُ', 'مِ', 'سَ', 'سُ', 'سِ'].map(s => chip(s, '#F97316', 46)).join('')}</div><div class="wrap">${['سَمَكٌ', 'قَلَمٌ'].map(s => chip(s, '#F97316', 44)).join('')}</div>`,
    play: ['ما أوّلُ حرفٍ في اسمِ الصورة؟ أضعُ حولَه دائرة', `<div class="pr"><div class="im">${P2('fish')}</div><div class="wrap">${['ص', 'س', 'ش'].map(opt).join('')}</div></div>`],
    write: ['أكتبُ في دفتري ٣ مرّات:', C({ t: 'سَمَكٌ', pt: 46 })] },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A', l: '#EAFBF0',
    read: `<div class="wrap">${['بَا', 'بُو', 'بِي', 'بَابٌ', 'نُورٌ', 'فِيلٌ'].map(s => chip(s, '#16A34A', 42)).join('')}</div><div class="wrap">${chip('نَامَ الْفِيلُ.', '#16A34A', 42)}</div>`,
    play: ['أُكملُ الكلمةَ بحرفِ المدّ المناسب', `<div class="pr"><div class="im" style="width:160px;height:160px">${P2('elephant')}</div>${NK('فِـ<span style="display:inline-block;width:60px;border-bottom:5px dashed #16A34A;margin:0 6px"></span>ـلٌ', 50)}<div class="wrap" style="border-right:4px dotted #16A34A;padding-right:20px">${['ا', 'و', 'ي'].map(opt).join('')}</div></div>`],
    write: ['أكتبُ الجملةَ في دفتري مرّتين:', C({ t: 'نَامَ الْفِيلُ.', pt: 44 })] },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB', l: '#EAF1FF',
    read: `<div class="wrap">${['دُبٌّ', 'سُكَّرٌ', 'كِتَابًا', 'شَمْسٍ'].map(s => chip(s, '#2563EB', 42)).join('')}</div><div class="wrap">${chip('فِي الْحَدِيقَةِ وَرْدَةٌ حَمْرَاءُ.', '#2563EB', 38)}</div>`,
    play: ['صيّادُ الشدّة: أضعُ دائرةً حولَ الكلمةِ التي فيها شدّة ( ّ )', `<div class="pr"><div class="im" style="width:150px">${P2('bear')}</div><div class="wrap">${['دُبٌّ', 'قَلَمٌ', 'سُكَّرٌ', 'بَابٌ', 'أُمٌّ', 'فِيلٌ'].map(opt).join('')}</div></div>`],
    write: ['أكتبُ في دفتري:', C({ t: 'الشَّمْسُ مُشْرِقَةٌ.', pt: 44 })] },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA', l: '#F5EDFF',
    read: `<div class="pr"><div class="im" style="width:170px">${P2('cat')}</div><div class="txt">${NK(cw('عِنْدَ سَارَةَ قِطَّةٌ صَغِيرَةٌ. تَشْرَبُ الْقِطَّةُ الْحَلِيبَ كُلَّ صَبَاحٍ، ثُمَّ تَنَامُ قُرْبَ النَّافِذَةِ.'), 34)}</div></div>`,
    play: ['أُرتّبُ الكلماتِ لأكوّنَ جملة', `<div class="wrap">${['الْحَلِيبَ', 'الْقِطَّةُ', 'شَرِبَتِ'].map(s => `<span class="ch" style="border-style:dashed;border-color:#9333EA">${NK(cw(s), 40)}</span>`).join('')}</div>`],
    write: ['أُجيبُ في دفتري بجملة:', C({ t: 'أَيْنَ تَنَامُ الْقِطَّةُ؟', pt: 42 })] },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777', l: '#FFEDF5',
    read: `<div class="txt">${NK(cw('النَّخْلَةُ شَجَرَةٌ مُبَارَكَةٌ تَكْثُرُ فِي الْعِرَاقِ. نَأْكُلُ مِنْ ثَمَرِهَا التَّمْرَ اللَّذِيذَ، وَنَسْتَظِلُّ بِظِلِّهَا فِي الصَّيْفِ.'), 34)}</div>`,
    play: ['لُغزُ اليوم: مَن أنا؟ أكتبُ الجوابَ في الكروب', `<div class="txt" style="background:#FFF7D6;border:4px dashed #F59E0B;border-radius:28px;padding:10px 20px">${NK(cw('لِي أَوْرَاقٌ وَلَسْتُ شَجَرَةً، وَلِي غِلَافٌ وَلَسْتُ هَدِيَّةً. مَنْ أَنَا؟'), 34)}</div>`],
    write: ['أكتبُ في دفتري جملتينِ عن النخلة', `<div style="font-size:24px;font-weight:700;color:#475569">أبدأ بـ: ${NK(cw('النَّخْلَةُ'), 36)} ...</div>`] },
];

const TASKS = [
  ['أقرأُ بصوتٍ عالٍ', 'read', 'M-14 -6 h8 l10 -10 v32 l-10 -10 h-8z M10 -8 q8 8 0 16 M16 -14 q14 14 0 28'],
  ['ألعبُ وأفكّر', 'play', 'M-14 -14 h28 v28 h-28z M-6 -6 h.1 M6 6 h.1 M6 -6 h.1 M-6 6 h.1'],
  ['أكتبُ في دفتري', 'write', 'M-12 14 l4 -12 l16 -16 l8 8 l-16 16z M-8 2 l8 8'],
];

function card(g) {
  const sec = ([t, key, icon], k) => {
    const v = g[key];
    const [head, body] = Array.isArray(v) ? v : [null, v];
    return `<div class="tk" style="border-color:${g.c}">
      <div class="th" style="background:${g.c}"><svg viewBox="-20 -20 40 40" width="40" height="40"><path d="${icon}" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${['١', '٢', '٣'][k]}. ${t}</b></div>
      ${head ? `<div class="hq">${head}</div>` : ''}<div class="bd">${body}</div></div>`;
  };
  return `<div class="card" style="--c:${g.c};--l:${g.l}">
    <div class="top">
      <div class="st"><svg viewBox="-50 -50 100 100" width="96" height="96"><path d="M0-44 L12-14 44-12 19 8 27 40 0 22 -27 40 -19 8 -44-12 -12-14Z" fill="#FFD23F" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><circle cx="-9" cy="2" r="4" fill="#3b2a00"/><circle cx="9" cy="2" r="4" fill="#3b2a00"/><path d="M-9 13 q9 8 18 0" stroke="#3b2a00" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg></div>
      <div><div class="gt">نجومُ البراعم</div><div class="dt">واجبُ اليوم ${['١', '٢', '٣', '٤', '٥'][DAY - 1] || DAY} · عشرُ دقائقَ من المتعة</div></div>
      <div class="gr">${g.name}</div>
    </div>
    ${TASKS.map(sec).join('')}
    <div class="ft"><b>أُرسلُ إلى الكروب:</b> تسجيلاً صوتيّاً لقراءتي + صورةَ دفتري ⟵ وأربحُ <span style="color:#F59E0B">★</span> نجمةَ اليوم</div>
  </div>`;
}

(async () => {
  const cards = G.map(card); // استدعاء الصور قبل artCSS كي تُضمَّن
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${CSS}${artCSS()}
  body{margin:0;font-family:Cairo}
  .card{width:1080px;height:1350px;box-sizing:border-box;padding:34px 40px;display:flex;flex-direction:column;gap:22px;
    background:radial-gradient(circle at 15% 8%,#fff 0,transparent 30%),linear-gradient(170deg,var(--l) 0%,#fff 55%,var(--l) 100%);position:relative;overflow:hidden}
  .card::before{content:'';position:absolute;inset:14px;border:6px dotted var(--c);border-radius:40px;opacity:.35;pointer-events:none}
  .top{display:flex;align-items:center;gap:20px;background:var(--c);color:#fff;border-radius:36px;padding:16px 26px;box-shadow:0 8px 0 rgba(0,0,0,.12)}
  .top>div:nth-child(2){flex:1}
  .gt{font-size:54px;font-weight:900;line-height:1.15}
  .dt{font-size:25px;font-weight:700;opacity:.95}
  .gr{background:#fff;color:var(--c);font-weight:900;font-size:32px;border-radius:24px;padding:6px 22px;white-space:nowrap}
  .tk{background:#fff;border:5px solid;border-radius:34px;flex:1;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 6px 0 rgba(0,0,0,.07)}
  .th{color:#fff;display:flex;align-items:center;gap:12px;padding:6px 22px;font-size:32px}
  .hq{font-size:27px;font-weight:800;color:#1e293b;padding:8px 24px 0}
  .bd{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:8px 22px 14px}
  .wrap{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;align-items:center}
  .ch{border:4px solid;border-radius:22px;padding:0 22px;background:#fff;line-height:1.5}
  .op{border:4px solid #CBD5E1;border-radius:50%;min-width:86px;height:86px;display:inline-flex;align-items:center;justify-content:center;background:#F8FAFC;padding:0 10px;border-radius:48px}
  .pr{display:flex;align-items:center;gap:26px;width:100%;justify-content:center}
  .im{width:190px;height:190px;flex:none}
  .txt{line-height:1.9;text-align:center}
  .ft{background:#1E293B;color:#fff;border-radius:28px;padding:16px 24px;font-size:28px;text-align:center;font-weight:600}
  </style></head><body>${cards.join('')}</body></html>`;
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const els = await p.$$('.card');
  // فحص: لا محتوى يتجاوز صندوقه
  const over = await p.evaluate(() => [...document.querySelectorAll('.tk')].map((e, i) => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(c => { const b = c.getBoundingClientRect(); return b.height && (b.bottom > r.bottom + 1 || b.left < r.left - 1 || b.right > r.right + 1); }) ? i : -1; }).filter(i => i >= 0));
  if (over.length) console.log('OVERFLOW boxes', over);
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(out, `day${DAY}-grade${G[i].n}.png`) });
  await b.close();
  console.log('cards', els.length);
})();
