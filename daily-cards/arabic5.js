// واجبُ العربيّة — الجولة الخامسة: قراءة وفهم، إملاء، قواعد، تعبير (الصفّ ٢–٣، مراجعة قبل امتحان ٢٠/١٢)
// التشغيل: node daily-cards/arabic5.js → daily-cards/out/arabic5-grade{2,3}.png و arabic5-ans-grade{2,3}.png
// يعيدُ استعمالَ تنسيقِ game2.js.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const G = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316',
    story: 'نزلَ المطرُ في الصباح، فلبسَ حسنٌ معطفَه وحملَ مظلّتَه. في الطريقِ رأى قطّةً صغيرةً ترتجفُ من البرد، فوضعَها تحتَ سقفِ الدكّان. وصلَ حسنٌ إلى المدرسةِ سعيداً، لأنّه ساعدَ القطّة.',
    qs: [['ماذا حملَ حسنٌ في الصباح؟', 'حملَ مظلّتَه.'], ['أينَ وضعَ حسنٌ القطّة؟', 'وضعَها تحتَ سقفِ الدكّان.']],
    sp: { title: 'ذ أم ز؟', hint: 'أُكملُ الكلمةَ بالحرفِ المناسب: (ذ) أو (ز).', type: 'fill', items: ['_هب', '_يت', '_ئب', 'مو_', '_رافة', 'أستا_'], ans: ['ذهب، زيت، ذئب', 'موز، زرافة، أستاذ'] },
    gr: { title: 'هذا وهذه', hint: 'أضعُ كلَّ كلمةٍ في الصندوقِ المناسب.', type: 'sort', items: ['قلم', 'شجرة', 'باب', 'وردة', 'كرسيّ', 'مظلّة'], boxes: ['هذا', 'هذه'], ans: ['هذا: قلم، باب، كرسيّ', 'هذه: شجرة، وردة، مظلّة'] },
    ex: { t: 'أكتبُ جملتين عن يومٍ ممطر.', w: ['المطر', 'المظلّة', 'البرد', 'أفرحُ'], lines: 2 } },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A',
    story: 'اقتربَ موعدُ الامتحان، فرتّبتْ زينبُ كتبَها، ووضعتْ جدولاً للمراجعة. كانتْ تقرأُ كلَّ يومٍ درساً واحداً، ثمّ تحلُّ تمارينَه. وفي المساءِ تسألُها أمُّها، فتجيبُ بثقة. قالتْ زينب: مَن نظّمَ وقتَه لا يخافُ الامتحان.',
    qs: [['ماذا فعلتْ زينبُ لمّا اقتربَ الامتحان؟', 'رتّبتْ كتبَها، ووضعتْ جدولاً للمراجعة.'], ['ماذا قالتْ زينبُ في آخرِ النصّ؟', 'قالت: مَن نظّمَ وقتَه لا يخافُ الامتحان.']],
    sp: { title: 'التنوين', hint: 'أضعُ دائرةً حولَ الكتابةِ الصحيحة.', type: 'pick', items: [['كتابٌ', 'كتابن'], ['شجرتن', 'شجرةٌ'], ['قلماً', 'قلمن'], ['بابن', 'بابٌ'], ['درساً', 'درسن'], ['بيتن', 'بيتٍ']], ans: ['كتابٌ', 'شجرةٌ', 'قلماً', 'بابٌ', 'درساً', 'بيتٍ'] },
    gr: { title: 'هذا وهذه وهؤلاء', hint: 'أضعُ كلَّ كلمةٍ في صندوقِها.', type: 'sort', items: ['الكتاب', 'المعلّمة', 'التلاميذ', 'الحديقة', 'الجدول', 'الفلّاحون'], boxes: ['هذا', 'هذه', 'هؤلاء'], ans: ['هذا: الكتاب، الجدول', 'هذه: المعلّمة، الحديقة', 'هؤلاء: التلاميذ، الفلّاحون'] },
    ex: { t: 'أكتبُ ثلاثَ جملٍ: كيفَ أستعدُّ للامتحان؟', w: ['أراجعُ', 'جدول', 'أنامُ مبكّراً', 'أثقُ بنفسي'], lines: 3 } },
];

const hero = (c, s = 92) => `<svg viewBox="0 0 70 80" width="${s}" height="${s * 8 / 7}"><rect x="15" y="2" width="30" height="26" rx="3" fill="#FDE68A" stroke="#0f172a" stroke-width="2.5"/><rect x="21" y="12" width="6" height="6" fill="#0f172a"/><rect x="33" y="12" width="6" height="6" fill="#0f172a"/><rect x="25" y="21" width="10" height="3" fill="#0f172a"/><rect x="12" y="30" width="36" height="28" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="2" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="48" y="30" width="10" height="24" rx="2" fill="${c}" stroke="#0f172a" stroke-width="2.5"/><rect x="14" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="31" y="58" width="15" height="20" rx="1" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/><rect x="47" y="14" width="18" height="24" rx="2" fill="#fff" stroke="#0f172a" stroke-width="2.5"/><path d="M50 21h12M50 26h12M50 31h8" stroke="#0f172a" stroke-width="2"/></svg>`;
const quest = (no, icon, t, body) => `<div class="q"><div class="qh"><span class="qi">${icon}</span><span class="qt">${no}. ${t}</span></div><div class="qb">${body}</div></div>`;
const line = () => '<div class="ln"></div>';
const block = ch => `<span class="bk">${ch}</span>`;

function spBody(sp) {
  if (sp.type === 'pick') return sp.items.map((o, i) => `<div class="pk"><em>${'١٢٣٤٥٦'[i]}</em>${o.map(block).join('<i>أم</i>')}</div>`).join('');
  return `<div class="fl">${sp.items.map(w => `<span class="fw">${w.replace('_', '<span class="eb"></span>')}</span>`).join('')}</div>`;
}
function grBody(g) {
  if (g.type === 'pairs') return `<div class="fl two2">${g.items.map(w => `<span class="fw sm">${w} ⟵ <span class="wl2"></span></span>`).join('')}</div>`;
  if (g.type === 'sort') return `<div class="pool">${g.items.map(block).join('')}</div><div class="bxs${g.boxes.length === 3 ? ' b3' : ''}">${g.boxes.map(b => `<div class="sb"><b>${b}</b></div>`).join('')}</div>`;
  if (g.type === 'mark') return `<div class="mk">${g.items.map((s, i) => `<div><em>${'١٢٣٤'[i]}</em>${s}</div>`).join('')}</div>`;
  return g.items.map(([s, v]) => `<div class="tr2"><span class="vb">${v}</span><span>+</span><span class="sn">${s}</span><span class="eq">⟵</span></div>${line()}`).join('');
}

function card(g) {
  const qs = g.qs.map(([q], i) => `<div class="cq"><b>${['١', '٢'][i]}.</b> ${q}</div>${line()}${g.n >= 4 ? line() : ''}`).join('');
  return `<div class="card" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">واجبُ اللغةِ العربيّة</div><div class="lv">أقرأُ بصوتٍ عالٍ، وأكتبُ بخطٍّ جميل ✍️</div></div><div class="gr">${g.name}</div></div>
  ${quest('١', '📖', 'أقرأُ النصَّ وأُجيب', `<div class="story">${g.story}</div><div class="hint">🎯 أقرأُ السؤالَ وأكتبُه، ثمّ أُجيبُ بجملةٍ تامّة.</div>${qs}`)}
  ${quest('٢', '✍️', `الإملاء: ${g.sp.title}`, `<div class="hint">${g.sp.hint}</div>${spBody(g.sp)}`)}
  ${quest('٣', '📐', `القواعد: ${g.gr.title}`, `<div class="hint">${g.gr.hint}</div>${grBody(g.gr)}`)}
  ${quest('٤', '🖊️', 'التعبير', `<div class="cq">${g.ex.t}</div><div class="hw">💡 كلماتٌ تساعدُني: ${g.ex.w.map(w => `<span>${w}</span>`).join('')}</div>${Array(g.ex.lines).fill(line()).join('')}`)}
  <div class="ft">📸 أحلُّ في الورقةِ أو في دفتري، وأرسلُ الصورةَ للمشرف · <b>الحلولُ تُنشرُ مساءً</b></div>
</div>`;
}

function ansCard(g) {
  const row = (t, b) => `<div class="ar"><div class="at">${t}</div><div class="ab"><div>${b}</div></div></div>`;
  return `<div class="card ans" style="--c:${g.c}">
  <div class="hud"><div class="av">${hero(g.c)}</div><div class="hm"><div class="gt">حلولُ واجبِ العربيّة</div><div class="lv">قارنْ إجاباتِك يا بطل</div></div><div class="gr">${g.name}</div></div>
  ${row('📖 القراءة', g.qs.map(([q, a]) => `${q}<br><b>${a}</b>`).join('<br>'))}
  ${row(`✍️ ${g.sp.title}`, `<b>${g.sp.ans.join('<br>')}</b>`)}
  ${row(`📐 ${g.gr.title}`, `<b>${g.gr.ans.join('<br>')}</b>`)}
  ${row('🖊️ التعبير', 'تُقبَلُ كلُّ إجابةٍ سليمةِ اللغةِ والإملاء، مترابطةِ الجمل، تنتهي كلُّ جملةٍ فيها بنقطة. ⭐ أجملُ تعبيرٍ يُنشَرُ في الكروب')}
  <div class="ft">أحسنتَ يا بطل! 🌟</div>
</div>`;
}

const css = fs.readFileSync(path.join(__dirname, 'game2.js'), 'utf8').split('<style>')[1].split('</style>')[0] + `
  .two2{grid-template-columns:repeat(2,1fr)}
  .mk{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .mk div{display:flex;align-items:center;gap:12px;font-size:36px;font-weight:900;background:#fff;border:3px solid #CBD5E1;border-radius:10px;padding:8px 14px;line-height:2}
  .mk em{font-style:normal;font-size:22px;color:#fff;background:var(--c);border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center;flex:none}
  .tr2{display:flex;align-items:center;gap:12px;font-size:32px;font-weight:900}
  .tr2 .vb{background:var(--c);color:#fff;border-radius:8px;padding:0 14px}
  .tr2 .sn{background:#fff;border:3px solid #CBD5E1;border-radius:8px;padding:0 14px}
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
    await els[i].screenshot({ path: path.join(out, i < G.length ? `arabic5-grade${g.n}.png` : `arabic5-ans-grade${g.n}.png`) });
  }
  await b.close();
  console.log('cards', els.length);
})();
