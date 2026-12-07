// «إذاعة البراعم»: التلميذ يشرح موضوعاً في بصمة صوتيّة، ويُفصِّح كلماتٍ عراقيّة (كروب نجوم البراعم)
// التشغيل: node daily-cards/voice.js → daily-cards/out/voice-grade{2..6}.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const RK = path.join(__dirname, '../arabic-reading-levels/src/');
const { CSS } = require(RK + 'common');
const { NK, cw, P2 } = require(RK + 'rkit');
const { artCSS } = require(RK + 'pics');

const C = (t, pt = 30) => NK(cw(t), pt);

// topic: عنوان ما يشرحه، sec: المدّة، steps: خطّة البصمة (بدايات جمل يكملها التلميذ بصوته)
// fus: [عامّيّ، فصيح] — الفصيح للمعلّم فقط ولا يظهر على البطاقة
const G = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316', l: '#FFF1E6', topic: 'كيفَ أغسلُ يديّ؟', sec: '٣٠',
    steps: ['السلامُ عليكم، أنا … من الصفِّ الثاني.', 'أوّلاً: أفتحُ الماءَ و…', 'ثُمَّ … ثُمَّ …', 'أخيراً … وأسألُكم: متى نغسلُ أيديَنا؟'],
    fus: [['ماكو', 'لا يوجد'], ['وين', 'أين'], ['هسّه', 'الآن'], ['باچر', 'غداً']] },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A', l: '#EAFBF0', topic: 'الشدّة', sec: '٤٥',
    steps: ['السلامُ عليكم، أنا … من الصفِّ الثالث.', 'الشدّةُ تعني أنّ الحرفَ …', 'ثلاثُ كلماتٍ فيها شدّة: … و… و…', 'سؤالي لكم: ما الحرفُ المشدَّدُ في «سُكَّر»؟'],
    fus: [['شلونك', 'كيف حالك'], ['ليش', 'لماذا'], ['منو', 'مَن'], ['يمّه', 'أمّي'], ['جاهل', 'طفل']] },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB', l: '#EAF1FF', topic: 'التاءُ المربوطة ( ة ) والهاء ( ه )', sec: '٤٥',
    steps: ['السلامُ عليكم، أنا … من الصفِّ الرابع.', 'أعرفُ التاءَ المربوطةَ عندما …', 'مثالانِ للتاء: … و…، ومثالانِ للهاء: … و…', 'سؤالي لكم: نكتبُ «شجرة» أم «شجره»؟ ولماذا؟'],
    fus: [['شبّاچ', 'نافذة'], ['پنكة', 'مروحة'], ['گلاص', 'كأس'], ['قنفة', 'أريكة'], ['بايسكل', 'درّاجة'], ['شويّة', 'قليلاً']] },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA', l: '#F5EDFF', topic: 'همزةُ القطع وهمزةُ الوصل', sec: '٦٠',
    steps: ['السلامُ عليكم، أنا … من الصفِّ الخامس.', 'همزةُ القطعِ … أمّا همزةُ الوصلِ …', 'أمثلة: ( أ ) … ( إ ) … ( ا ) …', 'سؤالي لكم: همزةُ «استيقظَ» قطعٌ أم وصل؟ كيف عرفتم؟'],
    fus: [['اشوكت', 'متى'], ['هيچ', 'هكذا'], ['دربونة', 'زقاق'], ['تلفون', 'هاتف'], ['باص', 'حافلة'], ['خوش', 'جيّد']] },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777', l: '#FFEDF5', topic: 'الفرقُ بينَ الضاد ( ض ) والظاء ( ظ )', sec: '٦٠',
    steps: ['السلامُ عليكم، أنا … من الصفِّ السادس.', 'الضادُ يخرجُ من …، والظاءُ يخرجُ من …', 'جملةٌ من تأليفي فيها ضادٌ وظاء: …', 'سؤالي لكم: «ضلّ» و«ظلّ»… ما الفرقُ في المعنى؟'],
    fus: [['استكان', 'فنجان (كوب الشاي)'], ['چرپاية', 'سرير'], ['صوچ', 'ذنب / خطأ'], ['طابوگ', 'آجُرّ']],
    sent: ['شكو ماكو؟ هسّه أجي وياك للدربونة.', 'ما الأخبار؟ الآن آتي معك إلى الزقاق.'] },
];

const mic = (c, s = 70) => `<svg viewBox="-30 -34 60 68" width="${s}" height="${s * 68 / 60}"><rect x="-11" y="-30" width="22" height="38" rx="11" fill="${c}"/><path d="M-19 -2 a19 19 0 0 0 38 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M0 17 v10 M-10 29 h20" stroke="${c}" stroke-width="5" stroke-linecap="round"/></svg>`;
const wave = c => `<svg viewBox="0 0 220 60" width="220" height="60">${Array.from({ length: 22 }, (_, i) => { const h = 10 + Math.abs(Math.sin(i * 1.3) * 40) + (i % 3) * 3; return `<rect x="${i * 10}" y="${30 - h / 2}" width="6" height="${h}" rx="3" fill="${c}" opacity="${0.45 + (i % 4) * 0.15}"/>`; }).join('')}</svg>`;

function card(g) {
  const fus = g.fus.map(([w]) => `<div class="fz"><span class="ow">${w}</span><span class="ar">⟵</span><span class="fb"></span></div>`).join('');
  const sent = g.sent ? `<div class="fs"><span class="ow">«${g.sent[0]}»</span><span class="ar">⟵</span><span class="fb" style="flex:1"></span></div>` : '';
  return `<div class="card" style="--c:${g.c};--l:${g.l}">
  <div class="top">${mic('#fff', 64)}<div><div class="gt">إذاعةُ البراعم</div><div class="dt">مهمّةُ يومِ الاثنين · اليومَ أنتَ المعلّمُ والمذيع!</div></div><div class="gr">${g.name}</div></div>

  <div class="hero"><div class="im sami">${P2('sami')}</div>
    <div class="hx"><div class="k1">🎙️ أُسجِّلُ بصمةً صوتيّةً أشرحُ فيها لزملائي:</div>
      <div class="tp">${g.topic}</div>
      <div class="rw"><span class="tm">⏱ ${g.sec} ثانية فقط</span>${wave(g.c)}</div></div></div>

  <div class="tk"><div class="th">١. خطّةُ بصمتي <span class="hq">أُكملُ كلَّ جملةٍ بصوتي، ولا أقرأُ من ورقة</span></div>
    <div class="bd st">${g.steps.map((s, i) => `<div class="sp"><b>${['١', '٢', '٣', '٤'][i]}</b><span>${s}</span></div>`).join('')}</div></div>

  <div class="tk fzk"><div class="th" style="background:#0F766E">٢. فَصِّحْها! <span class="hq">أقولُ في بصمتي كلَّ كلمةٍ بالفصحى</span></div>
    <div class="bd"><div class="fg" style="grid-template-columns:repeat(${g.fus.length > 4 ? 3 : 2},1fr)">${fus}</div>${sent}</div></div>

  <div class="stars"><div class="sh">نجومي الثلاث:</div>${['صوتٌ واضحٌ وهادئ', 'شرحٌ صحيحٌ بمثال', 'فصحى بلا عامّيّة'].map(t => `<div class="s1"><span>★</span>${t}</div>`).join('')}</div>

  <div class="ft">🎙️ <b>أفضلُ ثلاثِ بصماتٍ</b> تُذاعُ غداً في «إذاعةِ البراعم» باسمِ أصحابِها!</div>
</div>`;
}

(async () => {
  const cards = G.map(card);
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${CSS}${artCSS()}
  body{margin:0;font-family:Cairo}
  .card{width:1080px;height:1400px;box-sizing:border-box;padding:30px 38px;display:flex;flex-direction:column;gap:16px;
    background:radial-gradient(circle at 85% 20%,#fff 0,transparent 35%),linear-gradient(170deg,var(--l) 0%,#fff 55%,var(--l) 100%);position:relative;overflow:hidden}
  .card::before{content:'';position:absolute;inset:12px;border:6px dotted var(--c);border-radius:40px;opacity:.35;pointer-events:none}
  .top{display:flex;align-items:center;gap:18px;background:linear-gradient(120deg,#111827,#1f2937 60%,var(--c));color:#fff;border-radius:34px;padding:10px 24px;box-shadow:0 8px 0 rgba(0,0,0,.12)}
  .top>div:nth-child(2){flex:1}
  .gt{font-size:50px;font-weight:900;line-height:1.15}
  .dt{font-size:24px;font-weight:700;color:#FDE68A}
  .gr{background:#fff;color:var(--c);font-weight:900;font-size:30px;border-radius:24px;padding:4px 22px;white-space:nowrap}
  .hero{display:flex;align-items:center;gap:20px;background:#fff;border:5px solid var(--c);border-radius:34px;padding:12px 24px;box-shadow:0 6px 0 rgba(0,0,0,.07)}
  .sami{width:170px;height:170px;flex:none}
  .hx{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px}
  .k1{font-size:28px;font-weight:800;color:#334155}
  .tp{font-size:46px;font-weight:900;color:var(--c);line-height:1.35;text-align:center;background:var(--l);border-radius:22px;padding:0 26px}
  .rw{display:flex;align-items:center;gap:18px}
  .tm{font-size:28px;font-weight:900;color:#fff;background:#DC2626;border-radius:20px;padding:0 18px}
  .tk{background:#fff;border:5px solid var(--c);border-radius:30px;flex:1;display:flex;flex-direction:column;overflow:hidden;min-height:0;box-shadow:0 6px 0 rgba(0,0,0,.07)}
  .fzk{border-color:#0F766E}
  .th{background:var(--c);color:#fff;display:flex;align-items:center;gap:12px;padding:4px 22px;font-size:30px;font-weight:900;white-space:nowrap}
  .hq{font-size:23px;font-weight:700;opacity:.95;white-space:normal}
  .bd{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:8px 24px}
  .st{gap:10px}
  .sp{display:flex;align-items:center;gap:16px;font-size:35px;font-weight:700;color:#0f172a;line-height:1.45}
  .sp b{flex:none;width:52px;height:52px;border-radius:50%;background:var(--c);color:#fff;display:flex;align-items:center;justify-content:center;font-size:30px}
  .sp span{border-bottom:3px dashed #CBD5E1;flex:1;padding-bottom:2px}
  .fg{display:grid;gap:12px 18px;width:100%}
  .fz,.fs{display:flex;align-items:center;gap:8px}
  .ow{font-size:36px;font-weight:900;color:#7C2D12;background:#FFEDD5;border:3px solid #FDBA74;border-radius:16px;padding:0 14px;white-space:nowrap}
  .ar{font-size:28px;color:#64748B;font-weight:900}
  .fb{display:inline-block;flex:1;min-width:90px;height:58px;border:4px dashed #0F766E;border-radius:14px;background:#F0FDFA}
  .fs{margin-top:4px;width:100%}
  .stars{display:flex;align-items:center;gap:12px;justify-content:center;background:#FFF7D6;border:4px solid #F59E0B;border-radius:26px;padding:8px 16px}
  .sh{font-size:27px;font-weight:900;color:#92400E;white-space:nowrap}
  .s1{font-size:25px;font-weight:800;color:#1e293b;background:#fff;border-radius:18px;padding:2px 14px;display:flex;align-items:center;gap:6px;white-space:nowrap}
  .s1 span{color:#F59E0B;font-size:30px}
  .ft{background:#1E293B;color:#fff;border-radius:26px;padding:12px 24px;font-size:28px;text-align:center;font-weight:600}
  .ft b{color:#FDE68A}
  </style></head><body>${cards.join('')}</body></html>`;
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1400 } });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.card')].flatMap((cd, ci) => [...cd.querySelectorAll('.tk,.hero,.stars')].map((e, i) => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const q = x.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + 1 || q.left < r.left - 1 || q.right > r.right + 1); }) ? `${ci + 2}:${i}` : 0; }).filter(Boolean)));
  if (over.length) console.log('OVERFLOW', over.join(' '));
  const els = await p.$$('.card');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(out, `voice-grade${G[i].n}.png`) });
  await b.close();
  console.log('cards', els.length);
})();
