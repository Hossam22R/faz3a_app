// كرّاسات «أختبر بثقة»: اختبارات ملوّنة لكلّ مستوى من سلسلة «أقرأ بثقة»
// تشخيصيّ، قصير لكلّ وحدة، شهريّ، نهائيّ + مفتاح الإجابات + خريطة العلاج + سجلّات وتقرير
const path = require('path');
const { makeR, NK, cw, P2, hd, shuffle, sec, MT } = require('./rkit');
const ROOT = path.resolve(__dirname, '..');
const L1 = require('./level1'), L2 = require('./level2'), L3 = require('./level3'), L4 = require('./level4');

const C = { blue: '#2563EB', green: '#16A34A', pink: '#DB2777', amber: '#D97706', purple: '#7C3AED', teal: '#0D9488' };
const line = (h = 12) => `<div style="border-bottom:.5mm solid #111;height:${h}mm"></div>`;
const chk = '<span style="width:5mm;height:5mm;border:.4mm solid #475569;border-radius:1mm;flex:none;background:#fff"></span>';
const faces = () => `<div class="sec" style="display:flex;align-items:center;justify-content:space-between;padding:1mm 5mm"><b style="font-size:12pt">كيف وجدتُ الاختبار؟ ألوّن الوجه:</b><div style="display:flex;gap:6mm">${[['#16A34A', 'M-9 4 Q0 13 9 4', 'سهل'], ['#D97706', 'M-9 7 H9', 'متوسّط'], ['#DC2626', 'M-9 10 Q0 1 9 10', 'صعب']].map(([c, m, t]) => `<div style="display:flex;flex-direction:column;align-items:center;font-size:9pt;font-weight:700"><svg viewBox="-16 -16 32 32" width="9.5mm" height="9.5mm"><circle r="14" fill="#fff" stroke="${c}" stroke-width="2.4"/><circle cx="-5" cy="-4" r="2" fill="${c}"/><circle cx="5" cy="-4" r="2" fill="${c}"/><path d="${m}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/></svg>${t}</div>`).join('')}</div></div>`;
const strip = total => `<div class="row" style="height:12mm;font-size:12pt;font-weight:800">
  <div class="cell" style="flex:2.2;justify-content:flex-start;padding:0 4mm">الاسم: ..............................</div>
  <div class="cell" style="flex:1.3">التاريخ: ..../..../${hd(20)}....</div>
  <div class="cell" style="flex:1.3;background:#FEF3C7;border-color:#D97706;color:#92400E">الدرجة: ....... / ${hd(total)}</div></div>`;
const opt = (t, pt = 22, bg = '#fff', bc = '#CBD5E1') => `<div class="cell" style="height:100%;min-height:15mm;background:${bg};border-color:${bc}">${NK(cw(t), pt)}</div>`;
const numB = (k, c = '#1E3A8A') => `<b style="align-self:center;flex:none;width:7mm;height:7mm;border-radius:50%;background:${c};color:#fff;font-size:10pt;display:flex;align-items:center;justify-content:center">${hd(k)}</b>`;

// ---------- أنواع الأسئلة: كلّ سؤال يعيد {title, skill, marks, body, key, grow, unit} ----------
const Q = {
  // يقرأ التلميذ والمعلّم يضع ✓
  read: (title, items, { cols = 4, pt = 22, marks, skill = 'القراءة', h = 16 } = {}) => ({ title, skill, marks, teacher: true,
    body: `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:minmax(${h}mm,1fr);gap:2mm;height:100%">${items.map(w => `<div class="cell" style="gap:2mm;background:#F8FAFC">${NK(cw(w), pt)}${chk}</div>`).join('')}</div>` }),
  // يقرأ المعلّم أحد الخيارات والتلميذ يضع دائرة
  hear: (title, rows, { marks = rows.length, skill = 'التمييز السمعيّ', pt = 24, cols = 2, seed = 1 } = {}) => ({ title, skill, marks,
    key: `يقرأ المعلّم: ${rows.map(r => r[0]).join('، ')}`,
    body: `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:1fr;gap:2.5mm;height:100%">${rows.map((r, k) => `<div class="row" style="gap:2mm">${numB(k + 1, C.purple)}${shuffle(r, seed + k).map(o => opt(o, pt, '#F5F3FF', '#C4B5FD')).join('')}</div>`).join('')}</div>` }),
  // صورة + خيارات: أضع دائرة حول المناسب
  pic: (title, items, { marks = items.length, skill = 'الربط بالصورة', pt = 22, seed = 3 } = {}) => ({ title, skill, marks,
    key: items.map(it => it[1]).join('، '),
    body: `<div style="display:flex;flex-direction:column;gap:2.5mm;height:100%">${items.map(([img, ...o], k) => `<div class="row" style="flex:1;min-height:20mm;gap:2mm">${numB(k + 1, C.teal)}<div class="cell" style="flex:0 0 30mm;padding:1mm">${P2(img)}</div>${shuffle(o, seed + k).map(x => opt(x, pt, '#F0FDFA', '#5EEAD4')).join('')}</div>`).join('')}</div>` }),
  // أضع دائرة حول الكتابة الصحيحة
  spell: (title, pairs, { marks = pairs.length, skill = 'الكتابة الصحيحة', pt = 21, cols = 2 } = {}) => ({ title, skill, marks,
    key: pairs.map(p => p[0]).join('، '),
    body: `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:1fr;gap:2.5mm;height:100%">${pairs.map((p, k) => `<div class="row" style="gap:2mm">${numB(k + 1, C.pink)}${(k % 2 ? [p[1], p[0]] : p).map(o => `<div class="cell" style="min-height:15mm;background:#FDF2F8;border-color:#F9A8D4">${NK(o, pt)}</div>`).join('')}</div>`).join('')}</div>` }),
  // أصل الصورة بالكلمة
  match: (title, items, { marks = items.length, skill = 'الربط بالصورة', pt = 22, seed = 5 } = {}) => {
    const ws = shuffle(items.map(i => i[1]), seed);
    return { title, skill, marks, key: items.map(i => i[1]).join('، '),
      body: `<div style="display:grid;grid-template-columns:34mm 1fr 1fr;grid-auto-rows:1fr;row-gap:2.5mm;height:100%">${items.map((it, k) => `<div class="cell" style="padding:1mm">${P2(it[0])}</div><div style="display:flex;justify-content:space-between;align-items:center;padding:0 4mm;color:#1E3A8A"><b>●</b><b>●</b></div><div class="cell" style="background:#F0F9FF;border-color:#7DD3FC">${NK(cw(ws[k]), pt)}</div>`).join('')}</div>` };
  },
  // إملاء: المعلّم يملي من المفتاح
  dict: (title, items, { marks = items.length, skill = 'الإملاء', cols = 4, h = 20 } = {}) => ({ title, skill, marks,
    key: `يُملي المعلّم: ${items.join('، ')}`,
    body: `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:minmax(${h}mm,1fr);gap:2.5mm;height:100%">${items.map((_, k) => `<div class="cell" style="align-items:flex-start;justify-content:flex-start;padding:1mm 2mm;font-size:9pt;font-weight:800;color:${C.blue}">${hd(k + 1)}</div>`).join('')}</div>` }),
  dictLines: (title, items, { marks = items.length * 2, skill = 'إملاء الجمل' } = {}) => ({ title, skill, marks,
    key: `يُملي المعلّم: ${items.join(' / ')}`,
    body: `<div style="display:flex;flex-direction:column;justify-content:space-around;height:100%">${items.map((_, k) => `<div style="display:flex;align-items:flex-end;gap:2mm"><b>${hd(k + 1)}</b><div style="flex:1">${line(14)}</div></div>`).join('')}</div>` }),
  // الحرف الناقص في الكلمة
  missing: (title, items, { marks = items.length, skill = 'تحليل الكلمة', pt = 28 } = {}) => ({ title, skill, marks,
    key: items.map(i => i[1]).join('، '),
    body: `<div style="display:grid;grid-template-columns:repeat(${items.length > 3 ? 2 : 3},1fr);grid-auto-rows:1fr;gap:3mm;height:100%">${items.map(([img, , rest]) => `<div class="cell" style="flex-direction:column;gap:1mm;padding:2mm;background:#FFFBEA;border-color:#FCD34D"><div style="height:24mm;width:100%">${P2(img)}</div><div style="display:flex;align-items:center;gap:1mm;direction:rtl"><span style="width:12mm;height:12mm;border:.5mm dashed ${C.amber};border-radius:2mm;background:#fff"></span>${NK(rest, pt)}</div></div>`).join('')}</div>` }),
  // أدمج المقاطع وأكتب الكلمة
  compose: (title, items, { marks = items.length, skill = 'الدمج' } = {}) => ({ title, skill, marks,
    key: items.map(c => c[c.length - 1]).join('، '),
    body: `<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:3mm;height:100%">${items.map(c => `<div class="cell" style="gap:1.5mm;padding:0 2mm">${c.slice(0, -1).map(p => `<span style="border:.5mm solid #F59E0B;background:#FFFBEA;border-radius:2mm;padding:0 2mm">${NK(cw(p), 19)}</span>`).join('<b>+</b>')}<b>=</b><span style="flex:1;border-bottom:.5mm solid #111;height:11mm"></span></div>`).join('')}</div>` }),
  // صواب وخطأ
  tf: (title, items, { marks = items.length, skill = 'الفهم' } = {}) => ({ title, skill, marks,
    key: items.map(([, v]) => (v ? '✓' : '✗')).join('، '),
    body: `<div style="display:flex;flex-direction:column;gap:2.5mm;height:100%">${items.map(([s]) => `<div class="cell" style="flex:1;min-height:14mm;justify-content:space-between;padding:0 5mm">${NK(cw(s), 20)}<span style="width:11mm;height:11mm;border:.5mm solid ${C.green};border-radius:2mm;background:#F0FDF4;flex:none"></span></div>`).join('')}</div>` }),
  // اختيار من متعدّد
  mcq: (title, items, { marks = items.length, skill = 'الفهم', seed = 2 } = {}) => ({ title, skill, marks,
    key: items.map(i => i[1][0]).join('، '),
    body: `<div style="display:flex;flex-direction:column;gap:2.5mm;height:100%">${items.map(([q, o], k) => `<div style="flex:1;display:flex;flex-direction:column;gap:1.5mm">${NK(cw(q), 20)}<div class="row" style="flex:1">${shuffle(o, seed + k).map(x => `<div class="cell" style="min-height:14mm;background:#EFF6FF;border-color:#93C5FD">${NK(cw(x), 19)}</div>`).join('')}</div></div>`).join('')}</div>` }),
  // أرتّب الأحداث أو الكلمات
  order: (title, items, { marks = 1, skill = 'الترتيب', seed = 4 } = {}) => ({ title, skill, marks,
    key: items.map((s, k) => `${hd(k + 1)}- ${s}`).join(' '),
    body: `<div style="display:flex;flex-direction:column;gap:2.2mm;height:100%">${shuffle(items, seed).map(s => `<div class="cell" style="flex:1;min-height:13mm;justify-content:flex-start;gap:4mm;padding:0 5mm"><span style="width:10mm;height:10mm;border:.5mm solid ${C.amber};border-radius:50%;background:#FFFBEA;flex:none"></span>${NK(cw(s), 20)}</div>`).join('')}</div>` }),
  orderWords: (title, sents, { marks = sents.length, skill = 'تركيب الجملة' } = {}) => ({ title, skill, marks,
    key: sents.join(' / '),
    body: `<div style="display:flex;flex-direction:column;justify-content:space-around;gap:2mm;height:100%">${sents.map((s, i) => `<div><div class="row" style="justify-content:flex-start;gap:2.5mm">${shuffle(s.replace(/[.؟!]/g, '').split(' '), i + 4).map(w => `<span style="border:.5mm dashed ${C.blue};background:#EFF6FF;border-radius:3mm;padding:0 3.5mm">${NK(cw(w), 20)}</span>`).join('')}</div>${line(12)}</div>`).join('')}</div>` }),
  // أكمل بكلمة من الصندوق
  fill: (title, items, { marks = items.length, skill = 'المفردات' } = {}) => ({ title, skill, marks,
    key: items.map(i => i[1]).join('، '),
    body: `<div style="display:flex;flex-wrap:wrap;gap:2.5mm;justify-content:center;margin-bottom:2mm">${shuffle(items.map(i => i[1]), 7).map(w => `<span style="border:.5mm solid ${C.purple};background:#F5F3FF;border-radius:3mm;padding:0 4mm">${NK(cw(w), 21)}</span>`).join('')}</div>
      <div style="display:flex;flex-direction:column;gap:2.5mm">${items.map(([a], k) => `<div class="cell" style="min-height:15mm;justify-content:flex-start;gap:4mm;padding:0 5mm">${numB(k + 1, C.purple)}${NK(cw(a), 23)}<span style="width:50mm;border-bottom:.5mm dashed #111;height:11mm"></span></div>`).join('')}</div>` }),
  // جواب مكتوب
  open: (title, qs, { marks = qs.length, skill = 'الفهم والتعبير' } = {}) => ({ title, skill, marks,
    body: `<div style="display:flex;flex-direction:column;justify-content:space-around;gap:1.5mm;height:100%">${qs.map(q => `<div>${NK(cw(q), 20)}${line(11)}</div>`).join('')}</div>` }),
  // أصنّف الكلمات في أعمدة
  sort: (title, cols, words, { marks = words.length, skill = 'تطبيق القاعدة' } = {}) => ({ title, skill, marks,
    key: cols.map(c => `${c[0]}: ${words.filter(w => c[1].includes(w)).join('، ')}`).join(' — '),
    body: `<div style="display:flex;flex-wrap:wrap;gap:2mm;justify-content:center;margin-bottom:2mm">${words.map(w => `<span style="border:.5mm dashed ${C.purple};background:#F5F3FF;border-radius:3mm;padding:0 3mm">${NK(cw(w), 19)}</span>`).join('')}</div>
      <div style="display:grid;grid-template-columns:repeat(${cols.length},1fr);gap:2mm;height:calc(100% - 16mm);min-height:30mm">${cols.map((c, k) => `<div style="display:flex;flex-direction:column;border:.5mm solid ${Object.values(C)[k]};border-radius:3mm;overflow:hidden"><div style="background:${Object.values(C)[k]};height:10mm;display:flex;align-items:center;justify-content:center">${NK(c[0], 15, 'color:#fff')}</div>${[0, 1].map(() => `<div style="flex:1;border-top:.3mm dashed ${Object.values(C)[k]}"></div>`).join('')}</div>`).join('')}</div>` }),
  // نصّ يقرؤه التلميذ جهراً ويُسجّل الزمن (الطلاقة)
  passage: (title, text, img, { marks = 5, skill = 'الطلاقة' } = {}) => {
    const n = text.replace(/[.:؟!،]/g, '').split(/\s+/).filter(Boolean).length;
    return { title, skill, marks, teacher: true,
      body: `<div class="row" style="align-items:stretch">${img ? `<div class="cell" style="flex:0 0 36mm;padding:1.5mm">${P2(img)}</div>` : ''}<div style="flex:1;line-height:2.3;text-align:justify">${NK(cw(text), text.length > 260 ? 18 : text.length > 160 ? 20 : 22)}</div></div>
      <div class="row" style="margin-top:2mm;font-size:10.5pt;font-weight:800">${[`عدد الكلمات: ${hd(n)}`, 'الزمن: ...... ثانية', 'الأخطاء: ......', 'كلمة صحيحة/دقيقة: ......'].map(t => `<div class="cell" style="height:10mm;background:#FDF2F8;border-color:#F9A8D4">${t}</div>`).join('')}</div>` };
  },
  // ارسم أو جواب حرّ
  draw: (title, sents, { marks = sents.length, skill = 'فهم الجملة' } = {}) => ({ title, skill, marks,
    body: `<div style="display:grid;grid-template-columns:repeat(${sents.length},1fr);gap:3mm;height:100%">${sents.map(s => `<div style="display:flex;flex-direction:column;gap:1.5mm">${NK(cw(s), 18)}<div style="flex:1;min-height:30mm;border:.4mm dashed ${C.teal};border-radius:3mm;background:#fff"></div></div>`).join('')}</div>` }),
};

// ---------- تجميع الاختبار ----------
function makeBook(LV, GOALS, units) {
  const R = makeR(LV, GOALS, 'كرّاسة أختبر بثقة');
  const { P } = R;
  const KEY = [], LOG = [];
  const H = (t, o) => MT.mheader(t, o);
  // test: pages = [[q, q], [q, q]]
  function test(title, o, pages, kind) {
    const all = pages.flat();
    const total = all.reduce((a, q) => a + q.marks, 0);
    let k = 0;
    const out = pages.map((qs, pi) => P(`${H(title, { ...o, tag: o.tag || 'اختبار' })}
      ${pi === 0 ? strip(total) : `<div style="font-size:11pt;font-weight:700;color:#475569">تابع: ${title}</div>`}
      ${qs.map((q, qi) => { k++; return sec(k, q.title, q.body, qi === qs.length - 1 ? 'grow' : (q.grow ? 'grow' : ''), `${q.teacher ? 'يصحّحه المعلّم شفهيّاً · ' : ''}${q.skill} · ${hd(q.marks)} ${q.marks > 2 && q.marks < 11 ? 'درجات' : 'درجة'}`); }).join('')}
      ${pi === pages.length - 1 ? faces() : ''}`));
    KEY.push([title, all.map((q, i) => [i + 1, q.skill, q.marks, q.key || (q.teacher ? 'يُصحَّح شفهيّاً بالمعيار' : 'إجابة مفتوحة: تُقبل كلّ إجابة صحيحة')])]);
    LOG.push([title, total, kind, o.unit || 0]);
    return out;
  }
  const keyPages = () => {
    const out = [];
    const flat = KEY.map(([t, qs]) => `<div class="sec" style="padding:2mm 4mm;break-inside:avoid"><b style="font-size:11.5pt;color:#1E3A8A">${t}</b>${qs.map(([n, s, m, a]) => `<div style="font-size:9pt;line-height:1.6"><b>س${hd(n)}</b> (${s}، ${hd(m)}): ${/[ً-ْ]/.test(a) ? NK(a, 11.5) : a}</div>`).join('')}</div>`);
    // التقسيم حسب الطول التقريبيّ (سطور) لا حسب العدد: عمودان × ~٤٠ سطراً
    const wt = KEY.map(([, qs]) => 3 + qs.reduce((a, q) => a + Math.ceil((String(q[3]).length + 25) / 48), 0));
    const groups = [[]]; let acc = 0;
    flat.forEach((b, k) => { if (acc + wt[k] > 78 && groups.at(-1).length) { groups.push([]); acc = 0; } groups.at(-1).push(b); acc += wt[k]; });
    for (const g of groups) out.push(P(`${H('مفتاح الإجابات', { tag: 'للمعلّم' })}<div style="font-size:11pt">تُنزع هذه الصفحات أو تُحفظ مع المعلّم. الأسئلة الشفهيّة تُصحَّح بمعيار صفحة «دليل التطبيق».</div><div style="column-count:2;column-gap:3mm;column-fill:auto;flex:1;min-height:0">${g.map(b => b.replace('class="sec" style="', 'class="sec" style="margin-bottom:2mm;display:inline-block;width:100%;')).join('')}</div>`));
    return out;
  };
  return { R, P, H, test, KEY, LOG, keyPages, units };
}

// ---------- الصفحات الثابتة لكلّ كرّاسة ----------
function front(B, lvName, sub, visual, bench, remed) {
  const { P, H, R } = B;
  return [
    R.K.title(lvName, sub, visual).replace(/أحسب بثقة/g, 'أختبر بثقة').replace('سلسلة علاج الضعف في الرياضيات', 'كرّاسة اختبارات سلسلة «أقرأ بثقة»'),
    P(`${H('دليل التطبيق للمعلّم', { tag: 'للمعلّم' })}
      <div class="sec" style="font-size:12pt;line-height:1.85">كرّاسة اختبارات مرافقة لكتاب «أقرأ بثقة – ${lvName}». تقيس كلّ مهارة درّسها الكتاب، وتربط كلّ سؤال بمهارته ودرجته، وتوجّه المعلّم إلى الوحدة التي يعود إليها التلميذ إذا أخطأ.</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm">${[['اختبار تشخيصيّ', 'قبل البدء بالكتاب، لتحديد نقطة الانطلاق.', C.blue], ['اختبار قصير لكلّ وحدة', 'بعد إنهاء الوحدة مباشرة، ١٠ درجات، ١٥ دقيقة.', C.green], ['اختبار شهريّ', 'يجمع عدّة وحدات، ٢٠ درجة، حصّة واحدة.', C.amber], ['اختبار نهائيّ', 'في نهاية المستوى، ٤٠ درجة، يحدّد الانتقال.', C.pink]].map(([t, d, c]) => `<div class="sec" style="border-color:${c};padding:3mm 4mm"><b style="color:${c};font-size:13pt">${t}</b><div style="font-size:11pt;line-height:1.7">${d}</div></div>`).join('')}</div>
      ${sec(1, 'الأسئلة الشفهيّة (القراءة والطلاقة)', `<div style="font-size:11.5pt;line-height:1.85">يطبّقها المعلّم فرديّاً مع كلّ تلميذ. يضع ✓ أمام كلّ ما يقرؤه صحيحاً دون مساعدة خلال ٣ ثوانٍ. في نصوص الطلاقة يشغّل ساعة التوقيت ويحسب: <b>الكلمات الصحيحة ÷ الزمن بالدقائق</b>.</div>`)}
      ${sec(2, 'معايير الطلاقة المقترحة لهذا المستوى', `<table style="font-size:11.5pt"><tbody>${bench.map(([a, b]) => `<tr style="height:10mm"><td style="font-weight:800">${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`)}
      ${sec(3, 'تفسير الدرجة', `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2.5mm">${[['#16A34A', '٨٠٪ فأكثر', 'أتقن: ينتقل إلى الوحدة التالية.'], ['#D97706', '٦٠–٧٩٪', 'قريب: يعيد صفحات التدريب ثمّ اختباراً مشابهاً.'], ['#DC2626', 'أقلّ من ٦٠٪', 'يحتاج علاجاً: يعود إلى الوحدة حسب «خريطة العلاج».']].map(([c, t, d]) => `<div class="sec" style="border-color:${c};background:${c}10;padding:2.5mm 3mm"><b style="color:${c}">${t}</b><div style="font-size:10.5pt;line-height:1.6">${d}</div></div>`).join('')}</div>`, 'grow')}`),
    P(`${H('خريطة العلاج: إذا أخطأ التلميذ فإلى أين يعود؟', { tag: 'للمعلّم' })}
      <div style="font-size:11.5pt">بعد كلّ اختبار ينظر المعلّم في المهارة التي أخطأ فيها التلميذ (مكتوبة بجانب كلّ سؤال)، ثمّ يعود إلى صفحات الكتاب المذكورة.</div>
      <table style="font-size:11.5pt"><thead><tr style="height:11mm"><th>المهارة</th><th>علامة الضعف</th><th>العلاج في كتاب «أقرأ بثقة»</th></tr></thead><tbody>${remed.map(([a, b, c]) => `<tr style="height:15mm"><td style="font-weight:800">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table>
      ${MT.sami('الخطأ ليس فشلاً، بل يدلّنا على ما نحتاج أن نتعلّمه!')}`),
  ];
}
function backPages(B, lvName, certText) {
  const { P, H, LOG, R } = B;
  const rows = LOG.filter(l => l[2] !== 'diag');
  const out = [
    P(`${H('سجلّ درجاتي ولوحة تقدّمي', { tag: 'التلميذ' })}
      <table style="font-size:11pt"><thead><tr style="height:10mm"><th>الاختبار</th><th>التاريخ</th><th>الدرجة</th><th>النسبة</th><th>توقيع المعلّم</th></tr></thead><tbody>${rows.map(([t, m]) => `<tr style="height:${rows.length > 16 ? 8.6 : 10}mm"><td style="font-weight:700;font-size:${t.length > 28 ? 9 : 10.5}pt">${t}</td><td></td><td>..... / ${hd(m)}</td><td>.....٪</td><td></td></tr>`).join('')}</tbody></table>`),
    P(`${H('لوحة تقدّمي: ألوّن عمود كلّ اختبار حتى نسبتي', { tag: 'التلميذ' })}
      <div style="flex:1;display:flex;gap:1.5mm;border:.6mm solid #1E3A8A;border-radius:4mm;padding:3mm;background:#fff;min-height:0">
        <div style="display:flex;flex-direction:column;justify-content:space-between;font-size:9.5pt;font-weight:800">${[100, 80, 60, 40, 20, 0].map(v => `<span>${hd(v)}٪</span>`).join('')}</div>
        ${rows.map(([t], i) => `<div style="flex:1;display:flex;flex-direction:column;gap:1mm;min-width:0"><div style="flex:1;border:.4mm solid #94A3B8;border-radius:1.5mm;background:linear-gradient(to top,#DCFCE7 0,#DCFCE7 80%,#FEF3C7 80%,#FEF3C7 100%);background:repeating-linear-gradient(to top,transparent 0,transparent calc(20% - .3mm),#CBD5E1 calc(20% - .3mm),#CBD5E1 20%),linear-gradient(to top,#fff 60%,#F0FDF4 60%)"></div><span style="font-size:7.5pt;font-weight:800;text-align:center;line-height:1.15;color:${MT.UNIT_COLORS[i % 12]};height:9mm;overflow:hidden">${t.replace('اختبار ', '').replace('الوحدة ', 'و').slice(0, 14)}</span></div>`).join('')}
      </div>
      ${MT.sami('عندما يصل العمود إلى الخطّ الأخضر (٨٠٪) أكون قد أتقنت المهارة!')}`),
    P(`${H('بطاقة تقرير لوليّ الأمر', { tag: 'للأهل' })}
      <div class="row" style="height:12mm;font-size:12pt;font-weight:800"><div class="cell" style="flex:2;justify-content:flex-start;padding:0 4mm">اسم التلميذ: ....................</div><div class="cell">الصفّ: ........</div><div class="cell">الفصل: ........</div></div>
      <table style="font-size:11.5pt"><thead><tr style="height:10mm"><th>المهارة</th><th>ممتاز</th><th>جيّد</th><th>يحتاج دعماً</th></tr></thead><tbody>${[...new Set(B.KEY.flatMap(k => k[1].map(q => q[1])))].slice(0, 10).map(s => `<tr style="height:11mm"><td style="font-weight:800">${s}</td><td>☐</td><td>☐</td><td>☐</td></tr>`).join('')}</tbody></table>
      ${sec(1, 'ملاحظات المعلّم', `${line(11)}${line(11)}${line(11)}`, 'grow')}
      ${sec(2, 'كيف تساعدون طفلكم في البيت؟', '<div style="font-size:11.5pt;line-height:1.8">اقرؤوا معه ١٠ دقائق يوميّاً من الكتاب، وامدحوا التقدّم لا الدرجة، وراجعوا معه المهارة المؤشَّر عليها «يحتاج دعماً».</div>')}
      <div class="row" style="height:12mm;font-size:11.5pt;font-weight:800"><div class="cell">توقيع المعلّم: ............</div><div class="cell">توقيع وليّ الأمر: ............</div></div>`),
  ];
  const classRec = () => P(`${H('سجلّ الصفّ (للمعلّم)', { tag: 'للمعلّم' })}
      <table style="font-size:9pt"><thead><tr style="height:16mm"><th style="width:7mm">ت</th><th style="width:40mm">اسم التلميذ</th>${rows.slice(0, 12).map(([t]) => `<th style="font-size:7.5pt;line-height:1.15">${t.replace('اختبار ', '').slice(0, 16)}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: 22 }, (_, i) => `<tr style="height:9.4mm"><td>${hd(i + 1)}</td><td></td>${rows.slice(0, 12).map(() => '<td></td>').join('')}</tr>`).join('')}</tbody></table>`);
  return { out, classRec, cert: () => R.cert(`كرّاسة اختبارات ${lvName}`, certText, `<div class="cell" style="height:100%;background:#FFFBEA">${NK(cw('أَخْتَبِرُ بِثِقَةٍ'), 34)}</div>`).replace('سلسلة «أقرأ بثقة»', 'سلسلة «أقرأ بثقة»') };
}
async function finish(B, pages, back, out) {
  pages.push(...back.out, ...B.keyPages());
  while ((pages.length + 1) % 4) pages.push(back.classRec());
  pages.push(back.cert());
  await require('./common').renderPDF(pages, out, { css: MT.CSS + '.page>.sec:not(.grow){flex:none}.page>.sec:not(.grow)>:last-child{height:auto!important}.sec.grow>:last-child{flex:1 1 0;min-height:0;height:auto!important}' });
  return pages.length;
}

// ======================= المستوى الأول =======================
async function level1(out) {
  const { L, FAMILIES } = L1;
  const FAM = FAMILIES.filter(f => f.length > 1);
  FAM[0] = ['أ', ...FAM[0]];
  const LT = ch => L.find(l => l.ch === ch);
  const syl = ch => [ch + 'َ', ch + 'ُ', ch + 'ِ'];
  const DI = /[ً-ْ]/;
  const rest = l => { const w = l.key; let i = 1; while (i < w.length && DI.test(w[i])) i++; return [l.key.slice(0, i), (l.conn ? 'ـ' : '') + w.slice(i)]; };
  const GOALS = FAM.map(f => `أقرأ ${f.join(' ')} وأميّزها`);
  const B = makeBook(1, GOALS);
  const pages = front(B, 'المستوى الأول', 'اختبارات الحروف<br>والحركات القصيرة',
    `<div style="display:flex;gap:3mm;height:100%">${['بَ', 'بُ', 'بِ'].map(s => `<div class="cell" style="flex:1;height:100%;background:#FFFBEA">${NK(cw(s), 44)}</div>`).join('')}</div>`,
    [['تسمية الحروف', '٢٨ حرفاً صحيحاً في نهاية المستوى'], ['قراءة المقاطع', '٢٠ مقطعاً صحيحاً في الدقيقة فأكثر'], ['قراءة الكلمات', '١٥ كلمة صحيحة في الدقيقة فأكثر'], ['الإملاء', '٨٠٪ من الحروف والمقاطع صحيحة']],
    [['تعرّف الحرف', 'يخلط بين الحروف المتشابهة شكلاً', 'صفحة «أفرّق بين المتشابهات» في عائلة الحرف'], ['التمييز السمعيّ', 'يخلط بين الأصوات المتقاربة (س/ص، ت/ط)', 'صفحة مخارج الحروف وأزواج الأصوات'], ['قراءة المقاطع', 'يقرأ الحرف دون حركته', 'صفحة «أدمج المقاطع» وعدّاد القراءة'], ['تحليل الكلمة', 'لا يعرف الحرف الأوّل من الكلمة', 'صفحات الوعي الصوتيّ (الصوت الأوّل)'], ['الإملاء', 'يكتب الحرف معكوساً أو ناقص النقاط', 'صفحة «أقرأ وأكتب الحرف»']]);
  // التشخيصيّ
  pages.push(...B.test('الاختبار التشخيصيّ', { tag: 'تشخيصيّ' }, [
    [Q.read('أقرأُ الحروف (يشير المعلّم إلى الحرف)', shuffle(L.map(l => l.ch), 2), { cols: 7, pt: 26, marks: 28, skill: 'تسمية الحروف', h: 14 })],
    [Q.read('أقرأُ المقاطع', shuffle(L.slice(0, 28).filter((_, i) => i % 3 === 0).flatMap(l => syl(l.ch)).slice(0, 12), 4), { cols: 6, pt: 26, marks: 12, skill: 'قراءة المقاطع', h: 15 }),
      Q.dict('أكتبُ الحرف الذي أسمعه', ['ب', 'م', 'س', 'ل', 'ع', 'د'], { cols: 6, h: 22, skill: 'الإملاء' }),
      Q.read('أقرأُ الكلمات', ['بَابٌ', 'قَلَمٌ', 'شَمْسٌ', 'وَرْدَةٌ'], { cols: 4, pt: 24, marks: 4, skill: 'قراءة الكلمات', h: 18 })],
  ], 'diag'));
  // قصير لكلّ عائلة
  FAM.forEach((f, i) => {
    const ls = f.map(LT);
    const rows = f.slice(0, 3).map((c, k) => [syl(c)[k % 3], ...f.filter(x => x !== c).slice(0, 2).map(x => syl(x)[k % 3])]);
    const pics = ls.slice(0, 3).map(l => [l.img, l.ch, ...shuffle(f.filter(x => x !== l.ch), i + 2).slice(0, 2)]);
    pages.push(...B.test(`اختبار الوحدة ${hd(i + 1)}: ${f.join(' ')}`, { unit: i + 1, goal: GOALS[i] }, [[
      Q.hear('أسمعُ وأضعُ دائرة حول المقطع الذي يقرؤه المعلّم', rows, { cols: 1, marks: 3, pt: 24 }),
      Q.pic('أضعُ دائرة حول الحرف الأوّل من اسم الصورة', pics.map(([img, ...o]) => [img, ...o]), { marks: 3, skill: 'الصوت الأوّل', pt: 24 }),
    ], [
      Q.read('أقرأُ المقاطع', shuffle(f.flatMap(syl), i).slice(0, 12), { cols: 4, pt: 28, marks: 2, skill: 'قراءة المقاطع', h: 18 }),
      Q.missing('أكتبُ الحرف الناقص', ls.slice(0, 3).map(l => [l.img, ...rest(l)]), { marks: 2 }),
    ]], 'unit'));
  });
  // الشهريّان
  [[0, 3], [3, 6]].forEach(([a, b], m) => {
    const ls = FAM.slice(a, b).flat().map(LT);
    pages.push(...B.test(`الاختبار الشهريّ ${hd(m + 1)}`, { tag: 'شهريّ' }, [
      [Q.read('أقرأُ الحروف بحركاتها', shuffle(ls.flatMap(l => syl(l.ch)), m + 3).slice(0, 15), { cols: 5, pt: 26, marks: 5, skill: 'قراءة المقاطع', h: 15 }),
        Q.pic('أضعُ دائرة حول الحرف الأوّل من اسم الصورة', shuffle(ls, m).slice(0, 5).map(l => [l.img, l.ch, ...shuffle(ls.filter(x => x.ch !== l.ch).map(x => x.ch), m + 1).slice(0, 2)]), { marks: 5, skill: 'الصوت الأوّل', pt: 26 })],
      [Q.dict('أكتبُ ما يُمليه المعلّم', shuffle(ls.flatMap(l => syl(l.ch)), m + 9).slice(0, 6), { cols: 6, h: 22 }),
        Q.read('أقرأُ الكلمات', shuffle(ls.flatMap(l => l.words), m).slice(0, 8), { cols: 4, pt: 24, marks: 4, skill: 'قراءة الكلمات', h: 17 }),
        Q.missing('أكتبُ الحرف الناقص', shuffle(ls, m + 4).slice(0, 3).map(l => [l.img, ...rest(l)]), { marks: 3 })],
    ], 'month'));
  });
  // النهائيّ
  pages.push(...B.test('الاختبار النهائيّ', { tag: 'نهائيّ' }, [
    [Q.read('أقرأُ الحروف', shuffle(L.map(l => l.ch), 9), { cols: 7, pt: 26, marks: 14, skill: 'تسمية الحروف', h: 14 })],
    [Q.hear('أسمعُ وأضعُ دائرة', [['سَ', 'صَ', 'شَ'], ['تُ', 'طُ', 'ثُ'], ['دِ', 'ضِ', 'ذِ'], ['هَ', 'حَ', 'خَ'], ['ك', 'ق', 'ف'], ['زُ', 'ظُ', 'ذُ']], { cols: 2, marks: 6 }),
      Q.pic('أضعُ دائرة حول الحرف الأوّل من اسم الصورة', shuffle(L, 11).slice(0, 5).map(l => [l.img, l.ch, ...shuffle(L.filter(x => x.ch !== l.ch).map(x => x.ch), 3).slice(0, 2)]), { marks: 5, skill: 'الصوت الأوّل', pt: 26 })],
    [Q.dict('أكتبُ ما يُمليه المعلّم', ['بَ', 'مُ', 'سِ', 'نَ', 'رُ', 'كِ', 'دَ', 'فُ'], { cols: 4, h: 20 }),
      Q.read('أقرأُ الكلمات', shuffle(L.flatMap(l => l.words), 6).slice(0, 7), { cols: 4, pt: 24, marks: 7, skill: 'قراءة الكلمات', h: 17 })],
  ], 'final'));
  const back = backPages(B, 'المستوى الأول', 'لإتقانه حروف الهجاء وقراءتها بالحركات القصيرة');
  return finish(B, pages, back, out);
}

// ======================= المستوى الثاني =======================
async function level2(out) {
  const { U } = L2;
  const GOALS = U.map(u => `أقرأ ${u.title} وأكتبه صحيحاً`);
  const B = makeBook(2, GOALS);
  const pages = front(B, 'المستوى الثاني', 'اختبارات المدود والسكون<br>والتنوين والشدّة',
    `<div style="display:flex;gap:3mm;height:100%">${['بَا', 'بُو', 'بِي'].map(s => `<div class="cell" style="flex:1;height:100%;background:#FFFBEA">${NK(cw(s), 40)}</div>`).join('')}</div>`,
    [['قراءة الكلمات', '٢٠ كلمة صحيحة في الدقيقة (بداية) ← ٣٥ (نهاية)'], ['قراءة الجمل', 'جملتان من ثلاث دون خطأ'], ['الإملاء', '٨٠٪ من الكلمات صحيحة'], ['التمييز السمعيّ', '٤ من ٥ أزواج صحيحة']],
    [['التمييز السمعيّ', 'لا يفرّق بين القصير والطويل (بَ/بَا)', 'صفحة «أتدرّب وأميّز» في الوحدة'], ['الربط بالصورة', 'يختار الكلمة الناقصة المدّ أو التنوين', 'صفحة «أتعرّف» وجدول الحركات الملوّن'], ['الدمج', 'يقرأ المقاطع منفصلة ولا يدمجها', 'صفحة «كلمات وجمل»: أدمج المقاطع'], ['قراءة الكلمات', 'بطء أو أخطاء متكرّرة', 'عدّاد القراءة في الوحدة يومياً'], ['الإملاء', 'يحذف حرف المدّ أو الشدّة', 'صفحة الإملاء + ملحق المعلّم']]);
  const allW = U.flatMap(u => u.words);
  pages.push(...B.test('الاختبار التشخيصيّ', { tag: 'تشخيصيّ' }, [
    [Q.read('أقرأُ الكلمات', U.map(u => u.words[0]).concat(U.map(u => u.words[3])).slice(0, 20), { cols: 4, pt: 22, marks: 20, skill: 'قراءة الكلمات', h: 15 })],
    [Q.read('أقرأُ الجمل', U.slice(0, 6).map(u => u.sentences[0]), { cols: 2, pt: 22, marks: 6, skill: 'قراءة الجمل', h: 18 }),
      Q.dict('أكتبُ ما يُمليه المعلّم', U.slice(0, 8).map(u => u.words[1]), { cols: 4, h: 20 })],
  ], 'diag'));
  U.forEach((u, i) => {
    pages.push(...B.test(`اختبار الوحدة ${hd(i + 1)}: ${u.title}`, { unit: i + 1, goal: GOALS[i] }, [[
      Q.hear('أسمعُ وأضعُ دائرة حول ما يقرؤه المعلّم', u.pairs.slice(0, 3), { cols: 3, marks: 3, pt: 24, seed: i }),
      Q.pic('أضعُ دائرة حول الكلمة المناسبة للصورة', u.choose.slice(0, 2).map(([img, , a, b]) => [img, a, b]), { marks: 2, seed: i }),
      Q.compose('أدمجُ المقاطع وأكتبُ الكلمة', u.compose.slice(0, 2), { marks: 2 }),
      Q.read('أقرأُ الكلمات والجملة', [...shuffle(u.words, i).slice(0, 6), u.sentences[1]], { cols: 3, pt: 20, marks: 3, skill: 'القراءة', h: 12 }),
    ]], 'unit'));
  });
  [[0, 4], [4, 8], [8, 12]].forEach(([a, b], m) => {
    const us = U.slice(a, b);
    pages.push(...B.test(`الاختبار الشهريّ ${hd(m + 1)}`, { tag: 'شهريّ' }, [
      [Q.read('أقرأُ الكلمات', shuffle(us.flatMap(u => u.words), m).slice(0, 12), { cols: 4, pt: 22, marks: 4, skill: 'قراءة الكلمات', h: 15 }),
        Q.pic('أضعُ دائرة حول الكلمة المناسبة للصورة', us.map(u => u.choose[m % 3]).map(([img, , x, y]) => [img, x, y]), { marks: 4, seed: m }),
        Q.hear('أسمعُ وأضعُ دائرة', us.map(u => u.pairs[(m + 2) % u.pairs.length]), { cols: 2, marks: 4, pt: 24 })],
      [Q.dict('أكتبُ ما يُمليه المعلّم', shuffle(us.flatMap(u => u.words), m + 5).slice(0, 6), { cols: 3, h: 22 }),
        Q.read('أقرأُ الجملتين', us.slice(0, 2).map(u => u.sentences[2]), { cols: 1, pt: 24, marks: 2, skill: 'قراءة الجمل', h: 18 }),
        Q.passage('أقرأُ القصّة بصوتٍ واضح', L2.READ[m][2], L2.READ[m][1], { marks: 4 })],
    ], 'month'));
  });
  pages.push(...B.test('الاختبار النهائيّ', { tag: 'نهائيّ' }, [
    [Q.read('أقرأُ الكلمات', shuffle(allW, 21).slice(0, 16), { cols: 4, pt: 22, marks: 8, skill: 'قراءة الكلمات', h: 15 }),
      Q.pic('أضعُ دائرة حول الكلمة المناسبة للصورة', [0, 3, 6, 9].map(k => U[k].choose[1]).map(([img, , x, y]) => [img, x, y]), { marks: 4, seed: 9 })],
    [Q.hear('أسمعُ وأضعُ دائرة', U.slice(0, 8).map(u => u.pairs[0]), { cols: 2, marks: 8, pt: 24 }),
      Q.compose('أدمجُ المقاطع وأكتبُ الكلمة', U.slice(6, 10).map(u => u.compose[0]), { marks: 4 })],
    [Q.dict('أكتبُ ما يُمليه المعلّم', U.slice(4, 12).map(u => u.words[2]), { cols: 4, h: 20 }),
      Q.passage('أقرأُ القصّة بصوتٍ واضح', L2.READ[2][2], L2.READ[2][1], { marks: 8 })],
  ], 'final'));
  const back = backPages(B, 'المستوى الثاني', 'لإتقانه قراءة المدود والسكون والتنوين والشدّة وكتابتها');
  return finish(B, pages, back, out);
}

// ======================= المستوى الثالث =======================
async function level3(out) {
  const { T, S1, S2, S3, S4, S5, S6, PRE } = L3;
  const GOALS = ['أقرأ الجملة وأفهمها وأرتّبها', 'أفهم الأسئلة وأستعمل الترقيم', 'أميّز هُوَ وهِيَ وأفهم الجملة', ...[1, 2, 3, 4, 5].map(g => `أقرأ النصوص ${hd(g * 4 - 3)}–${hd(g * 4)} بطلاقة وفهم`)];
  const B = makeBook(3, GOALS);
  const pages = front(B, 'المستوى الثالث', 'اختبارات الجملة<br>والنصّ والفهم',
    `<div style="display:flex;flex-direction:column;gap:3mm;height:100%;justify-content:center">${['ذَهَبَ سَمِيرٌ إِلَى الْمَدْرَسَةِ.', 'مَا أَجْمَلَ الْوَرْدَةَ!'].map(s => `<div class="cell" style="flex:1;background:#FFFBEA">${NK(cw(s), 26)}</div>`).join('')}</div>`,
    [['الطلاقة', '٣٠ كلمة صحيحة في الدقيقة (بداية) ← ٥٠ (نهاية)'], ['الدقّة', '٩٥٪ من كلمات النصّ صحيحة'], ['الفهم', '٤ من ٥ أسئلة صحيحة'], ['إملاء الجمل', '٨٠٪ من الكلمات صحيحة']],
    [['الطلاقة', 'أقلّ من المعيار أو تقطيع الكلمات', 'صفحة «أقرأ النصّ» وعدّاد الطلاقة: ٣ قراءات'], ['الفهم', 'يخطئ في الاختيار أو الصواب والخطأ', 'صفحة «أفهم النصّ» + أسئلة مَن؟ متى؟ أين؟'], ['الترتيب', 'لا يرتّب الأحداث أو الكلمات', 'صفحة «أرتّب الكلمات لأكوّن جملة»'], ['علامات الترقيم', 'يقرأ السؤال بنبرة الخبر', 'صفحتا علامات الترقيم'], ['هُوَ وَهِيَ', 'يخلط بين يَكتُب وتَكتُب', 'صفحتا «هُوَ وَهِيَ»']]);
  pages.push(...B.test('الاختبار التشخيصيّ', { tag: 'تشخيصيّ' }, [[
    Q.passage(`أقرأُ: ${PRE.title}`, PRE.text, PRE.img, { marks: 5 }),
    Q.open('أُجيبُ بجملة', PRE.qs.slice(0, 3), { marks: 3 }),
  ], [
    Q.dictLines('أكتبُ ما يُمليه المعلّم', [S2[0], S2[1]], { marks: 4 }),
  ]], 'diag'));
  const sq = [
    [[Q.match('أصلُ الصورة بالجملة المناسبة', S1.match.slice(0, 4), { marks: 4, skill: 'فهم الجملة', pt: 22 }), Q.fill('أُكمل الجملة بكلمة من الصندوق', S1.complete.slice(0, 3), { marks: 3 })], [Q.orderWords('أرتّبُ الكلمات لأكوّن جملة', S2.slice(2, 5), { marks: 3 })]],
    [[Q.passage('أقرأُ الفقرة', S3.text, 'ball', { marks: 2 }), Q.open('أُجيبُ', S3.qs.slice(1, 4), { marks: 3 })], [Q.fill('أضعُ العلامة المناسبة ( . ) ( ؟ ) ( ! )', S4.ex.slice(0, 5), { marks: 5, skill: 'علامات الترقيم' })]],
    [[Q.pic('أضعُ دائرة حول الفعل المناسب', S6.choose.slice(0, 4).map(([s, a, b, o], k) => [['book', 'book', 'ball', 'rose'][k], `${s} ${a} ${o}`, `${s} ${b} ${o}`]), { marks: 4, skill: 'هُوَ وَهِيَ', pt: 20 })], [Q.draw('أقرأُ وأرسمُ', S5.slice(0, 3), { marks: 3 }), Q.fill('أكتبُ الفعل مع «هِيَ»', S6.pairs.slice(0, 3).map(([a, b]) => [a.replace('هُوَ', 'هِيَ') .replace(/يَ/, '...').replace(/^هِيَ .../, 'هِيَ'), b.split(' ')[1]]), { marks: 3, skill: 'هُوَ وَهِيَ' })]],
  ];
  sq.forEach((qs, i) => pages.push(...B.test(`اختبار الوحدة ${hd(i + 1)}: ${['الجملة', 'الفهم والترقيم', 'هُوَ وَهِيَ والجملة'][i]}`, { unit: i + 1, goal: GOALS[i] }, qs, 'unit')));
  for (let g = 0; g < 10; g++) {
    const t = T[2 * g + 1], u = 4 + Math.floor(g / 2);
    pages.push(...B.test(`اختبار النصّ: ${t.title}`, { unit: u, goal: GOALS[u - 1] }, [[
      Q.passage('أقرأُ النصّ بصوتٍ واضح', t.text.join(' '), t.img, { marks: 2 }),
      Q.mcq('أضعُ دائرة حول الإجابة الصحيحة', [t.mcq], { marks: 2, seed: g }),
    ], [
      Q.tf('أضعُ ( ✓ ) أو ( ✗ )', t.tf, { marks: 2 }),
      Q.order('أرتّبُ الأحداث ١ ، ٢ ، ٣', t.order, { marks: 2, seed: g }),
      Q.open('أُجيبُ بجملة كاملة', [t.open], { marks: 2 }),
    ]], 'unit'));
  }
  [0, 1, 2].forEach(m => {
    const t = T[m * 6 + 4];
    pages.push(...B.test(`الاختبار الشهريّ ${hd(m + 1)}`, { tag: 'شهريّ' }, [
      [Q.passage(`أقرأُ: ${t.title}`, t.text.join(' '), t.img, { marks: 5 }), Q.mcq('أضعُ دائرة حول الإجابة الصحيحة', [t.mcq], { marks: 2, seed: m }), Q.tf('أضعُ ( ✓ ) أو ( ✗ )', t.tf, { marks: 2 }), Q.open('أُجيبُ بجملة كاملة', [t.open], { marks: 2 })],
      [Q.dictLines('أكتبُ الجملتين اللتين يُمليهما المعلّم', [t.text[0], t.text[2]], { marks: 4 }), Q.fill('أضعُ العلامة المناسبة ( . ) ( ؟ ) ( ! )', S4.ex.slice(m * 2, m * 2 + 3), { marks: 3, skill: 'علامات الترقيم' }), Q.orderWords('أرتّبُ الكلمات لأكوّن جملة', [T[m * 6 + 5].text[1]], { marks: 2 })],
    ], 'month'));
  });
  const F = T[19];
  pages.push(...B.test('الاختبار النهائيّ', { tag: 'نهائيّ' }, [
    [Q.passage(`أقرأُ: ${F.title}`, F.text.join(' '), F.img, { marks: 10 }), Q.mcq('أضعُ دائرة حول الإجابة الصحيحة', [F.mcq, T[17].mcq], { marks: 4, seed: 3 }), Q.order('أرتّبُ الأحداث', F.order, { marks: 3 })],
    [Q.tf('أضعُ ( ✓ ) أو ( ✗ )', [...F.tf, ...T[18].tf], { marks: 4 }), Q.fill('أُكمل الجملة بكلمة من الصندوق', S1.complete.slice(3, 6), { marks: 3 }), Q.orderWords('أرتّبُ الكلمات لأكوّن جملة', [S2[5]], { marks: 2 })],
    [Q.dictLines('أكتبُ ما يُمليه المعلّم', [F.text[0], F.text[1], T[16].text[0]], { marks: 9 }), Q.open('أكتبُ جملتين عن نصّ أعجبني', ['مَا النَّصُّ الَّذِي أَعْجَبَكَ؟ وَلِمَاذَا؟'], { marks: 5, skill: 'التعبير' })],
  ], 'final'));
  const back = backPages(B, 'المستوى الثالث', 'لإتقانه قراءة النصوص بطلاقة وفهمها');
  return finish(B, pages, back, out);
}

// ======================= المستوى الرابع =======================
async function level4(out) {
  const { U } = L4;
  const GOALS = U.map(u => `أكتب ${u.title} كتابةً صحيحة`);
  const B = makeBook(4, GOALS);
  const pages = front(B, 'المستوى الرابع', 'اختبارات الكتابة الصحيحة<br>والقراءة الطليقة',
    `<div style="display:flex;gap:3mm;height:100%">${['أَ', 'ئ', 'ة', 'ى'].map((s, k) => `<div class="cell" style="flex:1;height:100%;background:#FFFBEA">${NK(s, 40, `color:${Object.values(C)[k]}`)}</div>`).join('')}</div>`,
    [['الطلاقة', '٤٥ كلمة صحيحة في الدقيقة (بداية) ← ٦٥ (نهاية)'], ['اختيار الكتابة الصحيحة', '٥ من ٦ فأكثر'], ['الإملاء', '٨٠٪ من الكلمات صحيحة'], ['الفهم', 'إجابات كاملة صحيحة']],
    [['الكتابة الصحيحة', 'يختار الصيغة الخطأ الشائعة', 'صفحة «أختار الكتابة الصحيحة» في الدرس'], ['تطبيق القاعدة', 'يضع الكلمة في العمود الخطأ', 'صفحة القاعدة بالأمثلة الملوّنة + التصنيف'], ['الإملاء', 'يخطئ في الهمزة أو التاء أو الألف', 'صفحة الإملاء + ملحق المعلّم'], ['الطلاقة', 'أقلّ من المعيار', 'صفحة «أقرأ بطلاقة» وعدّاد النصّ'], ['الفهم', 'إجابات ناقصة', 'صفحة «أفهم النصّ» والكلام بالفصحى']]);
  pages.push(...B.test('الاختبار التشخيصيّ', { tag: 'تشخيصيّ' }, [[
    Q.spell('أضعُ دائرة حول الكتابة الصحيحة', U.map(u => u.choose[0]), { marks: 10 }),
    Q.dict('أكتبُ ما يُمليه المعلّم', U.slice(0, 8).map(u => u.dict[0]), { cols: 4, h: 18 }),
  ]], 'diag'));
  U.forEach((u, i) => {
    const words = shuffle(u.cols.flatMap(c => c[1].slice(0, 2)), i).slice(0, u.cols.length * 2);
    pages.push(...B.test(`اختبار الدرس ${hd(i + 1)}: ${u.title}`, { unit: i + 1, goal: GOALS[i] }, [[
      Q.spell('أضعُ دائرة حول الكتابة الصحيحة', u.choose.slice(0, 4), { marks: 4 }),
      Q.sort('أكتبُ كلّ كلمة في عمودها', u.cols, words, { marks: 3 }),
      Q.dict('أكتبُ ما يُمليه المعلّم', u.dict.slice(2, 5), { cols: 3, h: 20 }),
    ]], 'unit'));
  });
  [[0, 3], [3, 6], [6, 10]].forEach(([a, b], m) => {
    const us = U.slice(a, b);
    const t = us[1].text;
    pages.push(...B.test(`الاختبار الشهريّ ${hd(m + 1)}`, { tag: 'شهريّ' }, [
      [Q.spell('أضعُ دائرة حول الكتابة الصحيحة', shuffle(us.flatMap(u => u.choose.slice(2, 5)), m).slice(0, 8), { marks: 8 }),
        Q.passage(`أقرأُ: ${t[0]}`, t[2], t[1], { marks: 4 })],
      [Q.dict('أكتبُ ما يُمليه المعلّم', shuffle(us.flatMap(u => u.dict.slice(0, 8)), m).slice(0, 6), { cols: 3, h: 20 }),
        Q.open('أُجيبُ عن أسئلة النصّ', t[3].slice(0, 2), { marks: 2 })],
    ], 'month'));
  });
  const F = U[9].text, G = U[7].text;
  pages.push(...B.test('الاختبار النهائيّ', { tag: 'نهائيّ' }, [
    [Q.spell('أضعُ دائرة حول الكتابة الصحيحة', U.flatMap(u => u.choose.slice(4, 6)).slice(0, 12), { marks: 12 })],
    [Q.passage(`أقرأُ: ${F[0]}`, F[2], F[1], { marks: 10 }), Q.open('أُجيبُ', F[3], { marks: 3 })],
    [Q.dict('أكتبُ ما يُمليه المعلّم', U.map(u => u.dict[7]).slice(0, 9), { cols: 3, h: 18 }), Q.open('أكتبُ ثلاث جمل عن نصّ «' + G[0] + '»', ['', '', ''], { marks: 6, skill: 'التعبير' })],
  ], 'final'));
  const back = backPages(B, 'المستوى الرابع', 'لإتقانه الكتابة الصحيحة والقراءة الطليقة');
  return finish(B, pages, back, out);
}

const LVL = { 1: level1, 2: level2, 3: level3, 4: level4 };
if (require.main === module) (async () => {
  for (const n of (process.argv[2] || '1,2,3,4').split(',')) console.log('exam', n, 'pages', await LVL[n](path.join(ROOT, `output/exam${n}-interior.pdf`)));
})();
module.exports = { LVL };
