// واجبُ السبت (رياضيّات) — الجولة الثانية من الواجب الاعتياديّ: جمع وطرح، ضرب، قسمة (الخامس والسادس)، مسألة من الحياة
// التشغيل: node daily-cards/math2.js → daily-cards/out/math4-grade{2..6}.png و math4-ans-grade{2..6}.png
// النواتجُ تُحسَبُ برمجيّاً لا يدويّاً. يعيدُ استعمالَ تنسيقِ game2.js.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ar = x => String(x).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/\./g, '٫');
const grp = n => { const [i, d] = String(n).split('.'); return ar(i.replace(/\B(?=(\d{3})+(?!\d))/g, '٬') + (d ? '.' + d : '')); };
const expand = n => { const s = String(n); return [...s].map((d, i) => d === '0' ? null : d + '0'.repeat(s.length - 1 - i)).filter(Boolean).map(grp).join(' + '); };
const factors = n => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0);
const primes = n => { const f = []; for (let p = 2; n > 1; p++) while (n % p === 0) { f.push(p); n /= p; } return f; };
const fx = x => +x.toFixed(4);
const calc = ([a, op, b]) => {
  if (op === '+') return grp(fx(a + b));
  if (op === '−') return grp(fx(a - b));
  if (op === '×') return grp(fx(a * b));
  if (Number.isInteger(a)) { const q = Math.floor(a / b), r = a % b; return r ? `${grp(q)} والباقي ${ar(r)}` : grp(q); }
  return ar(+(a / b).toFixed(4));
};
const PLACE = ['آحاد', 'عشرات', 'مئات', 'آلاف', 'عشرات الآلاف', 'مئات الآلاف', 'ملايين'];

const G = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316',
    ops: [[53, '+', 36], [48, '+', 27], [66, '+', 29], [38, '+', 54], [79, '−', 42], [81, '−', 37], [70, '−', 28], [94, '−', 58]],
    wp: ['في الحافلةِ ٣٨ تلميذاً، ثمّ صعدَ ١٧ تلميذاً آخرون. كم تلميذاً صارَ في الحافلة؟', 38 + 17, 'تلميذاً', '٣٨ + ١٧'] },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A',
    ops: [[458, '+', 367], [806, '+', 97], [913, '−', 548], [700, '−', 365], [32, '×', 3], [21, '×', 4], [7, '×', 6], [9, '×', 8]],
    wp: ['وزّعَ المعلّمُ ٤ علبِ أقلام، في كلِّ علبةٍ ٨ أقلام. كم قلماً وزّع؟', 4 * 8, 'قلماً', '٤ × ٨'] },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB',
    ops: [[4587, '+', 3698], [2706, '+', 5895], [9000, '−', 3847], [7135, '−', 2968], [609, '×', 7], [347, '×', 8], [57, '×', 24], [83, '×', 46]],
    wp: ['اشترى أبي ٤ دفاتر، سعرُ الواحدِ ٧٥٠ ديناراً، وقلماً بـ ٥٠٠ دينار، ودفعَ ٥٠٠٠ دينار. كم الباقي؟', 5000 - (4 * 750 + 500), 'دينار', '٤ × ٧٥٠ = ٣٠٠٠، ثمّ ٣٠٠٠ + ٥٠٠ = ٣٥٠٠، ثمّ ٥٠٠٠ − ٣٥٠٠'] },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA',
    ops: [[58276, '+', 36849], [80000, '−', 45628], [476, '×', 38], [607, '×', 54]],
    div: [[6582, 6], [8235, 5], [3472, 8], [5148, 12], [6825, 25], [2000, 9]],
    wp: ['في مكتبةِ المدرسةِ ٤٣٢ كتاباً، نرتّبُها على رفوف، في كلِّ رفٍّ ١٨ كتاباً. كم رفّاً نحتاج؟', 432 / 18, 'رفّاً', '٤٣٢ ÷ ١٨'] },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777',
    ops: [[478965, '+', 356287], [900000, '−', 486275], [4578, '×', 36], [806, '×', 407], [18.45, '+', 9.7], [32.6, '−', 14.85]],
    div: [[9672, 24], [13464, 33], [8625, 75], [9000, 16], [64.8, 8], [157.5, 7]],
    wp: ['قطعَ قطارٌ ٩٣٦ كيلومتراً في ١٢ ساعةً بسرعةٍ ثابتة. كم كيلومتراً يقطعُ في الساعةِ الواحدة؟', 936 / 12, 'كيلومتراً', '٩٣٦ ÷ ١٢'] },
];
for (const g of G) if (!Number.isInteger(g.wp[1])) throw new Error('wp ' + g.n);

// تحقّق: كلُّ قسمةٍ بلا باقٍ في المسائل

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
const dec = x => (String(x).split('.')[1] || '').length;
const opBox = ([a, op, b]) => { const d = op === '×' ? 0 : Math.max(dec(a), dec(b)); const f = x => d ? x.toFixed(d) : x; return `<div class="vop"><div class="vn">${grp(f(a))}</div><div class="vn"><b>${op}</b> ${grp(f(b))}</div><div class="vl"></div><div class="va"></div></div>`; };
const divBox = ([a, b]) => `<div class="dv"><div class="dq">${ar(a)} ÷ ${ar(b)} =</div>${box(150)}<div class="dw"></div></div>`;
const patt = ([s]) => `${s.map(x => `<span class="bk sm">${ar(x)}</span>`).join('')}<span class="bk sm q2">؟</span><span class="bk sm q2">؟</span>`;
const pattAns = ([s, r]) => { const out = [...s]; for (let i = 0; i < 2; i++) { const l = out[out.length - 1]; out.push(r === 'x2' ? l * 2 : r === 'x3' ? l * 3 : r === 'sq' ? (out.length + 1) ** 2 : l + r); } return out.slice(-2).map(ar).join('، '); };

function card(g) {
  const as = g.ops.filter(o => o[1] === '+' || o[1] === '−'), ml = g.ops.filter(o => o[1] === '×');
  let k = 0; const no = () => '١٢٣٤٥'[k++];
  return `<div class="card" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">واجبُ الرياضيّات</div><div class="lv">تمارينُ حسابيّة · أحلُّ بخطٍّ واضحٍ وأتحقّقُ من جوابي ✔️</div></div><div class="gr">${g.name}</div></div>
  ${quest(no(), '➕', 'الجمعُ والطرح', `<div class="hint">أكتبُ الناتجَ تحتَ الخطّ، وأنتبهُ إلى الحملِ والاستلاف.</div><div class="ops" style="grid-template-columns:repeat(${Math.min(as.length, 4)},1fr)">${as.map(opBox).join('')}</div>`)}
  ${ml.length ? quest(no(), '✖️', 'الضرب', `<div class="ops" style="grid-template-columns:repeat(${Math.min(ml.length, 4)},1fr)">${ml.map(opBox).join('')}</div>`) : ''}
  ${g.div ? quest(no(), '➗', 'القسمة', `<div class="hint">أقسمُ في مساحةِ العمل، ثمّ أتحقّقُ بالضرب${g.n === 6 ? ' (وفيها كسورٌ عشريّة)' : ''}.</div><div class="dvs">${g.div.map(divBox).join('')}</div>`) : ''}
  ${quest(no(), '🏠', 'مسألةٌ من حياتي', `<div class="rdl">${g.wp[0]}</div><div class="hint">أكتبُ العمليّةَ والناتج:</div>${line()}${line()}`)}
  <div class="ft">📸 أحلُّ في الورقةِ أو في دفتري، وأرسلُ الصورةَ للمشرف · <b>الحلولُ تُنشرُ مساءً</b></div>
</div>`;
}

function ansCard(g) {
  const row = (t, b) => `<div class="ar"><div class="at">${t}</div><div class="ab"><div>${b}</div></div></div>`;
  const ln = o => `<span class="ltr">${grp(o[0])} ${o[1]} ${grp(o[2])} = <b>${calc(o)}</b></span>`;
  return `<div class="card ans" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">حلولُ واجبِ الرياضيّات</div><div class="lv">قارنْ إجاباتِك يا بطل</div></div><div class="gr">${g.name}</div></div>
  ${row('🧮 العمليّات', `<div class="g2">${g.ops.map(ln).join('')}</div>`)}
  ${g.div ? row('➗ القسمة', `<div class="g2">${g.div.map(([x, y]) => ln([x, '÷', y])).join('')}</div>`) : ''}
  ${row('🏠 المسألة', `${g.wp[3]} = <b>${grp(g.wp[1])} ${g.wp[2]}</b>`)}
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
  .g2{display:grid;grid-template-columns:1fr 1fr;gap:4px 30px}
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
    await els[i].screenshot({ path: path.join(out, i < G.length ? `math4-grade${g.n}.png` : `math4-ans-grade${g.n}.png`) });
  }
  await b.close();
  console.log('cards', els.length);
})();
