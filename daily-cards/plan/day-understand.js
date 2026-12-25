// بطاقة «أفهم» (اليوم الثاني) وحلولها — التشغيل: node daily-cards/plan/day-understand.js <الأسبوع>
// → out/w{أسبوع}d2-g{2..6}.png و out/w{أسبوع}d2-ans-g{2..6}.png
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const w = +(process.argv[2] || 1), G = require(`./week${w}.js`), D = require(`./week${w}-day2.js`), W = ['الأوّل', 'الثاني', 'الثالث', 'الرابع'][w - 1];
const hero = eval('(' + fs.readFileSync(path.join(__dirname, '../arabic11.js'), 'utf8').match(/const hero = ([\s\S]*?);\n/)[1] + ')');
const css = fs.readFileSync(path.join(__dirname, '../game2.js'), 'utf8').split('<style>')[1].split('</style>')[0] + `
.story{font-size:31px!important;line-height:2!important;text-align:right!important;text-wrap:pretty}.tt{text-align:center;font-size:36px;font-weight:900;color:var(--c);line-height:1.7}
.cq{line-height:1.9!important}.wg{display:grid;grid-template-columns:1fr 1fr;gap:14px}.wg div{background:#fff;border:3px solid #CBD5E1;border-radius:10px;padding:6px 14px 14px;font-size:29px;font-weight:800;line-height:1.8}.wg i{display:block;border-bottom:3px dotted #64748B;height:44px}.wg b{display:block;color:var(--c);font-weight:900;font-style:normal}
.pz{background:#fff;border:3px solid #CBD5E1;border-radius:10px;padding:6px 18px;font-size:34px;font-weight:900;line-height:2;margin-top:12px}.sx{display:grid;grid-template-columns:repeat(3,1fr);gap:4px 26px;margin-top:8px}.sx div{display:flex;align-items:flex-end;gap:8px;font-size:26px;font-weight:900;height:64px}.sx i{flex:1;border-bottom:3px dotted #64748B}
.an{color:var(--c);font-weight:900;font-size:31px;line-height:1.9}`;
const N = '١٢٣٤٥٦٧', q = (n, i, t, b) => `<div class="q"><div class="qh"><span class="qi">${i}</span><span class="qt">${n}. ${t}</span></div><div class="qb">${b}</div></div>`, ln = n => '<div class="ln"></div>'.repeat(n);
const card = A => g => { const d = D[g.n], an = x => `<div class="an">✔ ${x}</div>`;
  const words = `<div class="wg">${d.w.map(([a, b]) => `<div>${a}${A ? `<b>${b}</b>` : '<i></i>'}</div>`).join('')}</div>`;
  const pz = d.p.i.map((x, i) => `<div class="pz">${d.p.six ? '' : N[i] + '. '}${x}</div>${A ? an(d.p.a[i]) : d.p.six ? '' : ln(1)}`).join('') + (d.p.six && !A ? `<div class="sx">${[...N].slice(0, d.p.six).map(x => `<div>${x}.<i></i></div>`).join('')}</div>` : '');
  return `<div class="card" style="--c:${g.c}"><div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">${A ? 'حلولُ نجومِ البراعم' : 'نجومُ البراعم'}</div><div class="lv">الأسبوعُ ${W} · اليومُ الثاني: أفهم 🧠 ${A ? '' : '<br>مستوى صعبٌ جدّاً 🔥🔥🔥'}</div></div><div class="gr">${g.name}</div></div>
${A ? '' : q('١', '📖', 'أقرأُ النصَّ مرّتَين', `<div class="tt">${g.title}</div><div class="story">${g.text}</div>`)}
${q('٢', '🔍', 'أُفكّرُ ثمّ أُجيبُ بجملة', d.q.map(([a, b, l], i) => `<div class="cq"><b>${N[i]}.</b> ${a}</div>${A ? an(b) : ln(l)}`).join(''))}
${q('٣', '🗝️', 'كنزُ الكلمات', words)}
${q('٤', '🧩', d.p.t, `<div class="hint">🎯 ${d.p.h}</div>${pz}`)}
${q('٥', '✍️', 'تحدّي الكاتب', `<div class="cq">${d.x.t}</div>${A ? an((d.x.a ? d.x.a + '<br>' : '') + 'تُقبَلُ كلُّ كتابةٍ مترابطةٍ سليمةِ الإملاء.') : ln(d.x.l)}`)}
<div class="ft">${A ? 'أُصحّحُ خطئي بالقلمِ الأخضر، وأُعيدُ كتابةَ الكلمةِ مرّتَين' : 'أعتمدُ على نفسي · 📸 <b>وأُرسلُ صورةَ الحلّ</b>'}</div></div>`; };
(async () => {
  for (const g of G) { const d = D[g.n]; if (d.p.i.length !== d.p.a.length) throw Error('ans ' + g.n); if (d.p.six && d.p.a.join('، ').split('، ').length !== d.p.six) throw Error('count ' + g.n); }
  const out = path.join(__dirname, 'out'), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 2000 } });
  for (const A of [0, 1]) {
    await p.setContent(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${G.map(card(A)).join('')}</body></html>`, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    const bad = await p.evaluate(() => [...document.querySelectorAll('.q,.hud,.ft,.wg div')].filter(e => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1).map(e => e.textContent.slice(0, 30))); if (bad.length) console.log('OVERFLOW', bad);
    const els = await p.$$('.card'); for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(out, `w${w}d2-${A ? 'ans-' : ''}g${G[i].n}.png`) });
  }
  await b.close(); console.log('ok');
})();
