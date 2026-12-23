// بطاقة «أقرأ» (اليوم الأول من كل أسبوع في خطة النجوم)
// التشغيل: node daily-cards/plan/day-read.js <الأسبوع> → daily-cards/plan/out/w{أسبوع}d1-g{2..6}.png
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const w = +(process.argv[2] || 1), G = require(`./week${w}.js`), W = ['الأوّل', 'الثاني', 'الثالث', 'الرابع'][w - 1];
const src = fs.readFileSync(path.join(__dirname, '../arabic11.js'), 'utf8');
const hero = eval('(' + src.match(/const hero = ([\s\S]*?);\n/)[1] + ')');
const css = fs.readFileSync(path.join(__dirname, '../game2.js'), 'utf8').split('<style>')[1].split('</style>')[0] + `
.story{font-size:36px!important;line-height:2.15!important;text-align:right!important;text-wrap:pretty}.tt{text-align:center;font-size:42px;font-weight:900;color:var(--c);line-height:1.8}
.wd{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.wd span{background:#fff;border:3px solid #CBD5E1;border-radius:10px;text-align:center;font-size:40px;font-weight:900;line-height:2}
.ck{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.ck div{display:flex;align-items:center;gap:10px;font-size:27px;font-weight:800;line-height:1.8}.ck i{width:34px;height:34px;border:4px solid var(--c);border-radius:8px;background:#fff;flex:none}`;
const q = (n, i, t, b) => `<div class="q"><div class="qh"><span class="qi">${i}</span><span class="qt">${n}. ${t}</span></div><div class="qb">${b}</div></div>`;
const card = g => `<div class="card" style="--c:${g.c}"><div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">نجومُ البراعم</div><div class="lv">الأسبوعُ ${W} · اليومُ الأوّل: أقرأ 📖</div></div><div class="gr">${g.name}</div></div>
${q('١', '🗣️', 'أتدرّبُ على الكلمات', `<div class="hint">🎯 ${g.hint}</div><div class="wd">${g.words.map(x => `<span>${x}</span>`).join('')}</div>`)}
${q('٢', '📖', 'أقرأُ النصَّ بصوتٍ عالٍ ثلاثَ مرّات', `<div class="tt">${g.title}</div><div class="story">${g.text}</div>`)}
${q('٣', '✍️', 'أكتب', `<div class="cq" style="line-height:2">${g.write}</div>${'<div class="ln"></div>'.repeat(g.lines)}`)}
${q('٤', '🎙️', 'أُسجّلُ قراءتي وأفحصُ نفسي', `<div class="ck">${g.check.map(x => `<div><i></i>${x}</div>`).join('')}</div>`)}
<div class="ft">🎙️ أُرسلُ تسجيلَ القراءة · 📸 <b>وأُرسلُ صورةَ الكتابة</b></div></div>`;
(async () => {
  const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 2000 } });
  await p.setContent(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${G.map(card).join('')}</body></html>`, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const bad = await p.evaluate(() => [...document.querySelectorAll('.q,.hud,.ft')].filter(e => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1).map(e => e.textContent.slice(0, 30))); if (bad.length) console.log('OVERFLOW', bad);
  const els = await p.$$('.card'); for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(out, `w${w}d1-g${G[i].n}.png`) });
  await b.close(); console.log('cards', els.length);
})();
