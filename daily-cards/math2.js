// «كهفُ الألغاز» — ورقةُ الرياضيّات: تحليلُ الأعداد، العمليّات، القسمة (الخامس والسادس)، مسألة، فكّر
// التشغيل: node daily-cards/math2.js → daily-cards/out/math2-grade{2..6}.png و math2-ans-grade{2..6}.png
// النواتجُ تُحسَبُ برمجيّاً لا يدويّاً. يعيدُ استعمالَ تنسيقِ game2.js.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ar = x => String(x).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/\./g, '٫');
const grp = n => ar(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬'));
const expand = n => { const s = String(n); return [...s].map((d, i) => d === '0' ? null : d + '0'.repeat(s.length - 1 - i)).filter(Boolean).map(grp).join(' + '); };
const factors = n => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0);
const primes = n => { const f = []; for (let p = 2; n > 1; p++) while (n % p === 0) { f.push(p); n /= p; } return f; };
const calc = ([a, op, b]) => {
  if (op === '+') return grp(a + b);
  if (op === '−') return grp(a - b);
  if (op === '×') return grp(a * b);
  if (Number.isInteger(a)) { const q = Math.floor(a / b), r = a % b; return r ? `${grp(q)} والباقي ${ar(r)}` : grp(q); }
  return ar(+(a / b).toFixed(4));
};
const PLACE = ['آحاد', 'عشرات', 'مئات', 'آلاف', 'عشرات الآلاف', 'مئات الآلاف', 'ملايين'];

const G = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316',
    an: { t: 'أُحلّلُ العددَ إلى عشراتٍ وآحاد', type: 'place', items: [47, 83, 60], rev: [[5, 9]] },
    ops: [[35, '+', 24], [48, '+', 27], [76, '−', 32], [63, '−', 18]],
    wp: ['جمعَ سامي في الكهفِ ٣٨ جوهرة، ثمّ وجدَ ٢٥ جوهرةً أخرى. كم جوهرةً معه الآن؟', '٣٨ + ٢٥ = ٦٣ جوهرة'],
    pz: ['أنا عددٌ من رقمين، مجموعُ رقميَّ ٩، ورقمُ عشراتي أكبرُ من رقمِ آحادي بـ ٣. مَن أنا؟', '٦٣'],
    pt: [[10, 20, 30], 10] },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A',
    an: { t: 'أُحلّلُ العددَ إلى مئاتٍ وعشراتٍ وآحاد', type: 'place', items: [742, 508, 390], rev: [[6, 0, 5]] },
    ops: [[356, '+', 278], [602, '−', 345], [23, '×', 3], [7, '×', 8]],
    wp: ['في الكهفِ ٤ صناديق، وفي كلِّ صندوقٍ ٩ بلّورات. كم بلّورةً في الصناديقِ كلِّها؟', '٤ × ٩ = ٣٦ بلّورة'],
    pz: ['أنا عددٌ من ثلاثةِ أرقام: رقمُ مئاتي ٤، ورقمُ آحادي ضِعفُ رقمِ مئاتي، ورقمُ عشراتي أقلُّ من رقمِ مئاتي بواحد. مَن أنا؟', '٤٣٨'],
    pt: [[7, 14, 21], 7] },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB',
    an: { t: 'أكتبُ العددَ بالصيغةِ الموسّعة', type: 'expand', items: [45307, 128050], val: [128050, 8] },
    ops: [[4586, '+', 3729], [7004, '−', 2568], [346, '×', 7], [58, '×', 24]],
    wp: ['في كهفِ الألغازِ ٨ أبواب، وعلى كلِّ بابٍ ١٢٥ قفلاً. فتحَ الفريقُ ٣٦٥ قفلاً. كم قفلاً بقيَ مغلقاً؟', '٨ × ١٢٥ = ١٠٠٠، ثمّ ١٠٠٠ − ٣٦٥ = ٦٣٥ قفلاً'],
    pz: ['أنا عدد، إذا ضربتَني في ٦ ثمّ أضفتَ ٤ صارَ الناتجُ ٥٨. مَن أنا؟', '٩ (لأنّ ٩ × ٦ = ٥٤، و٥٤ + ٤ = ٥٨)'],
    pt: [[3, 6, 12, 24], 'x2'] },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA',
    an: { t: 'أُحلّلُ العددَ: الصيغةُ الموسّعةُ والعوامل', type: 'factors', items: [2056340], fac: [24, 36] },
    ops: [[427, '×', 36], [8005, '−', 3478]],
    div: [[864, 4], [945, 7], [2436, 6], [1548, 12], [917, 5]],
    wp: ['وجدَ ٩ مستكشفين ٧٥٦ جوهرةً في الكهف، وتقاسموها بالتساوي. كم جوهرةً أخذَ كلُّ واحد؟', '٧٥٦ ÷ ٩ = ٨٤ جوهرة'],
    pz: ['أنا عدد، إذا قسمتَني على ٧ كانَ الناتجُ ٢٣ والباقي ٤. مَن أنا؟', '١٦٥ (لأنّ ٢٣ × ٧ = ١٦١، و١٦١ + ٤ = ١٦٥)'],
    pt: [[2, 6, 18, 54], 'x3'] },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777',
    an: { t: 'أُحلّلُ العددَ إلى عواملِه الأوّليّة (شجرةُ العوامل)', type: 'primes', items: [36, 60, 84, 126], gcd: [36, 60] },
    ops: [[256, "×", 48], [9003, "−", 4567]],
    div: [[7452, 23], [9856, 32], [6175, 25], [3425, 16], [45.6, 8], [12.25, 5]],
    wp: ['قطعتْ قافلةُ المستكشفين ١٤٥٨ كيلومتراً في ١٨ يوماً، تسيرُ كلَّ يومٍ المسافةَ نفسَها. كم كيلومتراً تقطعُ في اليوم؟', '١٤٥٨ ÷ ١٨ = ٨١ كيلومتراً'],
    pz: ['أنا عددٌ أوّليٌّ بين ٢٠ و٣٠، ومجموعُ رقميَّ ١١. مَن أنا؟', '٢٩'],
    pt: [[1, 4, 9, 16], 'sq'] },
];

// تحقّق: كلُّ قسمةٍ بلا باقٍ في المسائل
if (756 % 9 || 1458 % 18 || 1458 / 18 !== 81 || 756 / 9 !== 84) throw new Error('word problem check');

const hero = (c, s = 92) => `<svg viewBox="0 0 70 80" width="${s}" height="${s * 8 / 7}"><rect x="15" y="2" width="30" height="26" rx="3" fill="#FDE68A" stroke="#0f172a" stroke-width="2.5"/><rect x="21" y="12" width="6" height="6" fill="#0f172a"/><rect x="33" y="12" width="6" height="6" fill="#0f172a"/><rect x="25" y="21" width="10" height="3" fill="#0f172a"/><rect x="12" y="30" width="36" height="28" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="2" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="48" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="14" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="31" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><text x="58" y="26" font-size="22" font-weight="900" fill="#FACC15" stroke="#0f172a" stroke-width="1.5" text-anchor="middle">١٢٣</text></svg>`;
const quest = (no, icon, t, body, extra = '') => `<div class="q ${extra}"><div class="qh"><span class="qi">${icon}</span><span class="qt">المهمّة ${no}: ${t}</span><span class="xp">+20 XP</span></div><div class="qb">${body}</div></div>`;
const line = () => '<div class="ln"></div>';
const box = (w = 120) => `<span class="cbl" style="flex:none;width:${w}px;min-width:${w}px"></span>`;

function anBody(a) {
  if (a.type === 'place') {
    const k = String(a.items[0]).length;
    const rows = a.items.map(x => `<div class="mrow"><span class="bk">${ar(x)}</span><span class="eq">=</span>${PLACE.slice(0, k).reverse().map(p => `${box(70)}<span class="pl">${p}</span>`).join('<span class="pl">+</span>')}</div><div class="mrow sub"><span class="bk ghost">${ar(x)}</span><span class="eq">=</span>${box(110)}<span class="pl">+</span>${box(110)}${k > 2 ? `<span class="pl">+</span>${box(110)}` : ''}</div>`).join('');
    const rev = a.rev.map(r => `<div class="mrow">${r.map((d, i) => `<span class="pl">${ar(d)} ${PLACE[r.length - 1 - i]}</span>`).join('<span class="pl">+</span>')}<span class="eq">=</span>${box(140)}</div>`).join('');
    return `<div class="hint">أكتبُ كم في العددِ من كلِّ منزلة، ثمّ أكتبُه جمعاً.</div>${rows}<div class="hint">والعكس: أُركّبُ العدد.</div>${rev}`;
  }
  if (a.type === 'expand') return `<div class="hint">أكتبُ العددَ مجموعاً لقيمِ أرقامِه.</div>${a.items.map(x => `<div class="mrow"><span class="bk">${grp(x)}</span><span class="eq">=</span><span class="cbl"></span></div>`).join('')}<div class="mrow"><span class="pl">ما القيمةُ المنزليّةُ للرقم ${ar(a.val[1])} في العدد ${grp(a.val[0])}؟</span>${box(200)}</div>`;
  if (a.type === 'factors') return `<div class="hint">أكتبُ العددَ بالصيغةِ الموسّعة، ثمّ أكتبُ جميعَ عواملِ كلِّ عدد.</div>${a.items.map(x => `<div class="mrow"><span class="bk">${grp(x)}</span><span class="eq">=</span><span class="cbl"></span></div>`).join('')}${a.fac.map(x => `<div class="mrow"><span class="pl">عواملُ العدد</span><span class="bk">${ar(x)}</span><span class="eq">:</span><span class="cbl"></span></div>`).join('')}`;
  return `<div class="hint">أرسمُ شجرةَ العوامل، ثمّ أكتبُ العددَ حاصلَ ضربِ عواملَ أوّليّة.</div><div class="trees">${a.items.map(x => `<div class="tree"><span class="bk">${ar(x)}</span><div class="tsp"></div><div class="mrow"><span class="pl">${ar(x)} =</span><span class="cbl"></span></div></div>`).join('')}</div><div class="mrow"><span class="pl">💡 استعملِ التحليلَ لتجدَ القاسمَ المشتركَ الأكبرَ للعددين ${ar(a.gcd[0])} و ${ar(a.gcd[1])}:</span>${box(150)}</div>`;
}
const opBox = ([a, op, b]) => `<div class="vop"><div class="vn">${grp(a)}</div><div class="vn"><b>${op}</b> ${grp(b)}</div><div class="vl"></div><div class="va"></div></div>`;
const divBox = ([a, b]) => `<div class="dv"><div class="dq">${ar(a)} ÷ ${ar(b)} =</div>${box(150)}<div class="dw"></div></div>`;
const patt = ([s]) => `${s.map(x => `<span class="bk sm">${ar(x)}</span>`).join('')}<span class="bk sm q2">؟</span><span class="bk sm q2">؟</span>`;
const pattAns = ([s, r]) => { const out = [...s]; for (let i = 0; i < 2; i++) { const l = out[out.length - 1]; out.push(r === 'x2' ? l * 2 : r === 'x3' ? l * 3 : r === 'sq' ? (out.length + 1) ** 2 : l + r); } return out.slice(-2).map(ar).join('، '); };

function card(g) {
  const div = g.div ? quest('٣', '➗', 'القسمة 🆕', `<div class="hint">أقسمُ في مساحةِ العمل، وأكتبُ الناتج${g.n === 6 ? ' (وفيها كسورٌ عشريّة)' : ''}، ثمّ أتحقّقُ بالضرب.</div><div class="dvs">${g.div.map(divBox).join('')}</div>`) : '';
  const k = g.div ? ['٤', '٥'] : ['٣', '٤'];
  return `<div class="card" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">أقفالُ الأرقام</div><div class="lv">كهفُ الألغاز · ورقةُ الرياضيّات 🔢🔦</div><div class="bar"><div></div><span>+100 XP</span></div></div><div class="gr">${g.name}</div></div>
  ${quest('١', '🔬', `تحليل: ${g.an.t}`, anBody(g.an))}
  ${quest('٢', '🧮', 'أُجري العمليّات', `<div class="ops">${g.ops.map(opBox).join('')}</div>`)}
  ${div}
  ${quest(k[0], '🗺️', 'مسألةُ المغامرة', `<div class="rdl">${g.wp[0]}</div><div class="hint">أكتبُ العمليّةَ والناتج:</div>${line()}${line()}`)}
  ${quest(k[1], '🧠', 'فكّرْ يا بطل', `<div class="rdl"><b>🔒 لغز:</b> ${g.pz[0]}</div><div class="ans1">الجواب: <span class="cbl"></span></div><div class="rdl"><b>🔒 النمط:</b> أُكملُ بالعددينِ التاليين، وأكتبُ القاعدة.</div><div class="pt">${patt(g.pt)}</div><div class="ans1">القاعدة: <span class="cbl"></span></div>`)}
  <div class="ft">🏆 فتحتَ أقفالَ الأرقام؟ <b>+100 XP</b> · أرسلْ صورةَ ورقتِك للمشرف 📸</div>
</div>`;
}

function ansCard(g) {
  const row = (t, b) => `<div class="ar"><div class="at">${t}</div><div class="ab"><div>${b}</div></div></div>`;
  const a = g.an;
  let an;
  if (a.type === 'place') an = a.items.map(x => `${ar(x)} = ${[...String(x)].map((d, i, s) => `${ar(d)} ${PLACE[s.length - 1 - i]}`).join(' + ')} = <b>${expand(x)}</b>`).join('<br>') + '<br>' + a.rev.map(r => `${r.map((d, i) => `${ar(d)} ${PLACE[r.length - 1 - i]}`).join(' + ')} = <b>${ar(+r.join(''))}</b>`).join('');
  else if (a.type === 'expand') an = a.items.map(x => `${grp(x)} = <b>${expand(x)}</b>`).join('<br>') + `<br>القيمةُ المنزليّةُ للرقم ${ar(a.val[1])}: <b>${grp(8000)}</b>`;
  else if (a.type === 'factors') an = a.items.map(x => `${grp(x)} = <b>${expand(x)}</b>`).join('<br>') + '<br>' + a.fac.map(x => `عواملُ ${ar(x)}: <b>${factors(x).map(ar).join('، ')}</b>`).join('<br>');
  else { const [x, y] = a.gcd; let p = x, q = y; while (q) [p, q] = [q, p % q]; an = a.items.map(x => `${ar(x)} = <b>${primes(x).map(ar).join(' × ')}</b>`).join('<br>') + `<br>القاسمُ المشتركُ الأكبرُ لـ ${ar(x)} و ${ar(y)} = <b>${ar(p)}</b> (٢ × ٢ × ٣)`; }
  return `<div class="card ans" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">حلولُ أقفالِ الأرقام</div><div class="lv">قارنْ إجاباتِك يا بطل</div></div><div class="gr">${g.name}</div></div>
  ${row('🔬 التحليل', an)}
  ${row('🧮 العمليّات', g.ops.map(o => `<span class="ltr">${grp(o[0])} ${o[1]} ${grp(o[2])} = <b>${calc(o)}</b></span>`).join('<br>'))}
  ${g.div ? row('➗ القسمة', g.div.map(([x, y]) => `<span class="ltr">${ar(x)} ÷ ${ar(y)} = <b>${calc([x, '÷', y])}</b></span>`).join('<br>')) : ''}
  ${row('🗺️ المسألة', `<b>${g.wp[1]}</b>`)}
  ${row('🧠 فكّر', `اللغز: <b>${g.pz[1]}</b><br>النمط: <b>${pattAns(g.pt)}</b>`)}
  <div class="ft">أحسنتَ يا بطل! 🌟</div>
</div>`;
}

const css = fs.readFileSync(path.join(__dirname, 'game2.js'), 'utf8').split('<style>')[1].split('</style>')[0] + `
  .mrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .mrow.sub{margin-bottom:6px}
  .bk.ghost{visibility:hidden}
  .bk.sm{min-width:70px;height:58px;font-size:30px}
  .q2{background:#fff;border-style:dashed}
  .pl{font-size:25px;font-weight:800;color:#0f172a}
  .mrow .cbl{min-width:260px}
  .ops{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
  .ops:has(.vop:only-child){grid-template-columns:1fr;justify-items:center}
  .vop{background:#fff;border:3px solid #CBD5E1;border-radius:10px;padding:8px 18px;direction:ltr;text-align:right;font-size:38px;font-weight:900;color:#0f172a;line-height:1.35;min-width:150px}
  .vop b{color:var(--c);float:left}
  .vl{border-top:4px solid #0f172a;margin-top:4px}
  .va{height:56px;border:3px dashed var(--c);border-radius:6px;margin-top:6px}
  .dvs{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .dv{background:#fff;border:3px solid #CBD5E1;border-radius:10px;padding:8px 14px;display:flex;flex-wrap:wrap;align-items:center;gap:10px}
  .dq{font-size:34px;font-weight:900;color:#0f172a}
  .dw{width:100%;height:150px;background:repeating-linear-gradient(#fff 0 36px,#E2E8F0 36px 38px);border-radius:6px}
  .trees{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .tree{background:#fff;border:3px solid #CBD5E1;border-radius:10px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px}
  .tree .tsp{width:100%;height:170px;border:2px dashed #CBD5E1;border-radius:6px}
  .tree .mrow{width:100%}.tree .cbl{min-width:0;flex:1}
  .pt{display:flex;gap:8px;justify-content:center}
  .ltr{display:inline-block;direction:ltr;unicode-bidi:isolate}
  .bar div{width:0}
`;

(async () => {
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${G.map(card).join('')}${G.map(ansCard).join('')}</body></html>`;
  const out = path.join(__dirname, 'out');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 2000 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.card')].flatMap((cd, ci) => [...cd.querySelectorAll('.q,.ar')].map((e, i) => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(x => { const q = x.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + 1 || q.left < r.left - 1 || q.right > r.right + 1); }) ? `${ci}:${i}` : 0; }).filter(Boolean)));
  if (over.length) console.log('OVERFLOW', over.join(' '));
  const els = await p.$$('.card');
  for (let i = 0; i < els.length; i++) {
    const g = G[i % G.length];
    await els[i].screenshot({ path: path.join(out, i < G.length ? `math2-grade${g.n}.png` : `math2-ans-grade${g.n}.png`) });
  }
  await b.close();
  console.log('cards', els.length);
})();
