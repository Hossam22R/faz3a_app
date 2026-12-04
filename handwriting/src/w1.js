// «أكتب بجمال» — المستوى الأول: أمسك قلمي وأرسم الخطوط (٦٤ صفحة)
// كلّ وحدة ٥ صفحات: بإصبعي ← أتتبّع ← أتقن (أصغر) ← ألعب (مشهد) ← وحدي
const path = require('path');
const { makeW, SHAPES, FLOWS, bez, quad } = require('./wkit');
const { renderPDF } = require('../../arabic-reading-levels/src/common');

const C = ['#EF4444', '#F97316', '#F59E0B', '#84CC16', '#10B981', '#14B8A6', '#06B6D4', '#3B82F6', '#8B5CF6', '#EC4899'];
// ترتيب الوحدات وفق تسلسل نموّ الطفل في نسخ الأشكال (تسلسل Beery التقريبيّ):
// عموديّ ← أفقيّ ← دائرة ← إشارة + ومربّع ← مائل و× ومثلّث، ثمّ الأنماط المتّصلة والنقاط وأشكال الحروف
const U = [
  { t: 'الخطوط العموديّة', g: 'أرسم خطّاً عموديّاً من الأعلى إلى الأسفل', tip: 'الخطّ العموديّ ينزل من الأعلى إلى الأسفل مثل المطر، وهو شكل حرف الألف.' },
  { t: 'الخطوط الأفقيّة', g: 'أرسم خطّاً أفقيّاً من اليمين إلى اليسار', tip: 'في العربيّة نكتب من اليمين إلى اليسار، فنبدأ دائماً من النقطة الخضراء.' },
  { t: 'الدوائر', g: 'أرسم دائرة مغلقة تبدأ من الأعلى', tip: 'أبدأ من الأعلى وأدور إلى اليسار حتّى أعود إلى النقطة نفسها.' },
  { t: 'الإشارة + والمربّع', g: 'أرسم إشارة + ومربّعاً مغلقاً', tip: 'الإشارة +: أنزلُ من الأعلى أوّلاً، ثمّ أرسم الخطّ الأفقيّ من اليمين. المربّع: أبدأ من الزاوية العليا اليمنى وأدور إلى اليسار.' },
  { t: 'المائل والمثلّث', g: 'أرسم الخطّ المائل وعلامة × والمثلّث', tip: 'الخطّ المائل ينزل مثل الزحليقة. علامة × خطّان مائلان، والمثلّث يبدأ من رأسه وينزل إلى اليسار.' },
  { t: 'الخطوط المتعرّجة', g: 'أرسم خطّاً متعرّجاً دون أن أرفع قلمي', tip: 'أصعد وأنزل مثل الجبال، ولا أرفع القلم حتّى أصل إلى النهاية.' },
  { t: 'الأقواس والمنحنيات', g: 'أرسم الأقواس من اليمين إلى اليسار', tip: 'القوس مثل الوعاء أو مثل قفزة الضفدع، وهو أساس حروف كثيرة مثل ب ن ر.' },
  { t: 'الأمواج والحلقات', g: 'أرسم الأمواج والأسنان والحلقات بانتظام', tip: 'الأمواج تشبه البحر، والأسنان الصغيرة تشبه أسنان حرف السين، والحلقة تدور ثمّ تكمل الطريق.' },
  { t: 'النقاط', g: 'أضع النقاط في مكانها بدقّة', tip: 'النقاط مهمّة جدّاً في العربيّة: نقطة واحدة أو نقطتان أو ثلاث نقاط.' },
  { t: 'أشكال تشبه الحروف', g: 'أرسم أشكالاً تمهّد للحروف', tip: 'اجتمعت الخطوط كلّها في أشكال تشبه الحروف: ا ب ر د ن و.' },
];
const GOALS = U.map(u => u.g);
const Wk = makeW(1, GOALS);
const { P, H, row, road, scene, tracePath, pic, hd, MT, ARROW_JS, tag } = Wk;
const sami = MT.sami;

// ===== أدوات الصفحة
const box = (title, inner, c = '#1E3A8A', extra = '') => `<div class="sec" style="padding:2.4mm 4mm 3mm;${extra}"><div style="font-weight:800;font-size:13.5pt;color:${c};margin-bottom:1mm;display:flex;align-items:center;gap:2mm"><span style="width:3mm;height:3mm;border-radius:50%;background:${c}"></span>${title}</div>${inner}</div>`;
const stars = (n = 3) => `<div style="display:flex;align-items:center;justify-content:center;gap:4mm;font-size:12pt;font-weight:800">أقيّمُ خطّي:${Array.from({ length: n }, () => `<svg viewBox="-12 -12 24 24" width="10mm" height="10mm"><path d="M0-10 L2.9-3.2 10-3.1 4.5 1.6 6.2 9 0 4.9 -6.2 9 -4.5 1.6 -10-3.1 -2.9-3.2Z" fill="#fff" stroke="#F59E0B" stroke-width="1.3" stroke-linejoin="round"/></svg>`).join('')}<span style="font-size:10.5pt;font-weight:600;color:#475569">(ألوّن نجمة لكلّ صفّ جميل)</span></div>`;
const legend = `<div style="display:flex;justify-content:center;gap:7mm;font-size:10.5pt;font-weight:700;color:#334155">
  <span style="display:flex;align-items:center;gap:1.5mm"><svg width="5mm" height="5mm" viewBox="-3 -3 6 6"><circle r="2.4" fill="#16A34A" stroke="#fff" stroke-width=".5"/></svg>أبدأ من هنا</span>
  <span style="display:flex;align-items:center;gap:1.5mm"><svg width="6mm" height="5mm" viewBox="-4 -3 8 6"><path d="M3 0 L-3 -2.4 L-1.4 0 L-3 2.4Z" fill="#DC2626"/></svg>اتّجاه القلم</span>
  <span style="display:flex;align-items:center;gap:1.5mm"><svg width="12mm" height="4mm" viewBox="0 0 24 6"><path d="M22 3 H2" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="0.05 3" stroke-linecap="round"/></svg>أمرّ فوق النقاط</span></div>`;

// كتلة تتبّع: نموذج + صفوف تتبّع + صفّ وحدي
function drill(title, kind, o, c, rows = ['model', 'trace', 'trace', 'alone']) {
  return box(title, `<div style="display:flex;flex-direction:column;gap:1.6mm">${rows.map(m => row(kind, { ...o, mode: m, color: c })).join('')}</div>`, c);
}

// ===== صفحات الوحدة
function unitPages(i, cfg) {
  const u = U[i], c = C[i], n = i + 1;
  const pages = [];
  // ١) بإصبعي
  pages.push(P(`${H(`${u.t}: بإصبعي`, tag(n, 0))}
    ${sami(`أمرّرُ إصبعي على الطريق ببطء ثلاث مرّات، ثمّ ألوّنه بالقلم الملوّن. ${u.tip}`)}
    <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:space-around;align-items:center">${cfg.finger()}</div>`));
  // ٢) أتتبّع
  pages.push(P(`${H(`${u.t}: أتتبّع`, tag(n, 1))}
    ${legend}
    ${cfg.trace.map(([tt, k, o]) => drill(tt, k, { ...o, H: Math.min(o.H || 20, 21) }, c)).join('')}`));
  // ٣) أتقن: أصغر وأدقّ + ممرّ ضيّق للتحكّم
  pages.push(P(`${H(`${u.t}: أتقن`, tag(n, 3))}
    ${sami('الآن أصغر قليلاً! أكتبُ بهدوء وأبقى بين الخطّين، ثمّ أمشي في الممرّ دون أن ألمس جدرانه.')}
    ${cfg.small.map(([tt, k, o]) => drill(tt, k, o, c, ['model', 'trace', 'fade'])).join('')}
    ${box('الممرّ الضيّق: أرسمُ خطّاً في وسط الممرّ من النقطة الخضراء', `<div style="display:flex;justify-content:center">${corridor(cfg.maze(), c)}</div>`, c, 'flex:1;display:flex;flex-direction:column;justify-content:space-between')}`));
  // ٤) ألعب
  pages.push(P(`${H(`${u.t}: ألعب`, tag(n, 4))}
    ${sami(cfg.playTip)}
    <div style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center">${cfg.play()}</div>`));
  // ٥) وحدي
  pages.push(P(`${H(`${u.t}: وحدي`, tag(n, 2))}
    <div style="font-size:12pt;font-weight:600">أنظرُ إلى الشكل الباهت، وأمرّ على المنقّط، ثمّ أكملُ الصفّ وحدي من النقاط الخضراء.</div>
    ${box('أكتبُ وحدي', `<div style="display:flex;flex-direction:column;gap:2.2mm">${cfg.alone.map(([k, o]) => row(k, { ...o, mode: 'fade', color: c })).join('')}</div>`, c, 'flex:1')}
    ${stars()}`));
  return pages;
}

// ===== الطرق والمشاهد لكلّ وحدة
const range = (a, b, st) => { const o = []; for (let x = a; st > 0 ? x <= b : x >= b; x += st) o.push(x); return o; };
const sine = (R, L, m, A, s, abs = 0) => range(R, L, -0.8).map(x => { const v = Math.sin(((R - x) / s) * Math.PI); return [x, abs ? (abs > 0 ? m + A - 2 * A * Math.abs(v) : m - A + 2 * A * Math.abs(v)) : m - A * v]; });
const zz = (R, L, top, bot, s) => { const o = [[R, bot]]; let x = R, up = false; while (x - s >= L - 0.01) { x -= s; up = !up; o.push([x, up ? top : bot]); } return o; };
const circ = (cx, cy, r) => Array.from({ length: 73 }, (_, k) => { const s = (k / 72) * 2 * Math.PI; return [cx - r * Math.sin(s), cy - r * Math.cos(s)]; });
const T = (segs) => tracePath(segs);
const sc = (items, paths, H = 200) => scene(184, H, items, paths);
const numDot = (x, y, k) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#1E293B"/><text x="${x + 4}" y="${y - 2.4}" font-family="Cairo" font-weight="800" font-size="5.2" fill="#DC2626" text-anchor="middle">${hd(k)}</text>`;

// ممرّ ضيّق (عرض ٩ مم): الطفل يرسم في وسطه دون لمس الجدران
const corridor = (list, c) => road(list.map(pts => ({ pts })), { H: 56, width: 9, color: c, fill: '#fff', mid: false });
const sq = (x, y, d) => [[x, y], [x - d, y], [x - d, y + d], [x, y + d], [x, y]];
const CFG_OLD = [
  { // ١ أفقيّ
    finger: () => [['rabbit', 'carrot'], ['van', 'house'], ['bee', 'rose']].map(([a, z]) => road([{ pts: [[150, 26], [34, 26]], a, z }], { H: 52 })).join(''),
    trace: [['خطوط أفقيّة قصيرة', 'h', { uw: 24, gap: 8 }], ['خطّ أفقيّ طويل', 'line', {}]],
    small: [['خطوط أفقيّة صغيرة', 'h', { uw: 12, gap: 6, H: 15 }], ['خطّ أفقيّ طويل', 'line', { H: 15 }]],
    alone: [['h', { uw: 24, gap: 8 }], ['h', { uw: 18, gap: 7 }], ['h', { uw: 12, gap: 6 }], ['line', {}], ['h', { uw: 24, gap: 8 }], ['line', {}]],
    playTip: 'أوصلُ كلّ صديق إلى طعامه بخطّ أفقيّ، أبدأ من النقطة الخضراء.',
    play: () => sc([['rabbit', 160, 22, 26], ['carrot', 22, 22, 24], ['monkey', 160, 72, 26], ['banana', 22, 72, 24], ['cat', 160, 122, 26], ['milk', 22, 122, 24], ['bee', 160, 172, 26], ['rose', 22, 172, 24]],
      [22, 72, 122, 172].map(y => T([[[144, y], [40, y]]])).join('')),
  },
  { // ٢ عموديّ
    finger: () => road([{ pts: [[150, 40], [150, 160]], a: 'cloud', z: 'rose' }, { pts: [[92, 40], [92, 160]], a: 'cloud', z: 'tree' }, { pts: [[34, 40], [34, 160]], a: 'cloud', z: 'umbrella' }], { H: 205, art: 24 }),
    trace: [['خطوط عموديّة', 'v', { uw: 6, gap: 9, H: 26, band: [0.1, 0.9] }], ['خطوط عموديّة طويلة', 'v', { uw: 6, gap: 12, H: 32, band: [0.06, 0.94] }]],
    small: [['خطوط عموديّة صغيرة', 'v', { uw: 4, gap: 6, H: 15 }], ['خطوط عموديّة صغيرة', 'v', { uw: 4, gap: 9, H: 15 }]],
    alone: [['v', { uw: 6, gap: 9, H: 26, band: [0.1, 0.9] }], ['v', { uw: 6, gap: 12, H: 26, band: [0.1, 0.9] }], ['v', { uw: 4, gap: 6, H: 20 }], ['v', { uw: 4, gap: 9, H: 20 }], ['v', { uw: 6, gap: 9, H: 26, band: [0.1, 0.9] }]],
    playTip: 'أرسمُ قطرات المطر من الغيمة إلى الأرض، من الأعلى إلى الأسفل.',
    play: () => sc([['cloud', 46, 24, 40], ['cloud', 138, 24, 40], ['rose', 30, 178, 24], ['rose', 62, 178, 24], ['tree', 122, 172, 34], ['rose', 154, 178, 24], ['frog', 92, 182, 20]],
      [20, 33, 46, 59, 72].map(x => T([[[x, 52], [x, 150]]])).join('') + [112, 125, 138, 151, 164].map(x => T([[[x, 52], [x, 150]]])).join('')),
  },
  { // ٣ مائل
    finger: () => road([{ pts: [[152, 18], [40, 84]], a: 'ball', z: 'star' }], { H: 102 }) + road([{ pts: [[40, 18], [152, 84]], a: 'bee', z: 'rose' }], { H: 102 }),
    trace: [['مائل: من أعلى اليمين', 'dl', { uw: 14, gap: 8, H: 24, band: [0.1, 0.9] }], ['مائل: من أعلى اليسار', 'dr', { uw: 14, gap: 8, H: 24, band: [0.1, 0.9] }]],
    small: [['مائل صغير', 'dl', { uw: 8, gap: 6, H: 15 }], ['مائل صغير', 'dr', { uw: 8, gap: 6, H: 15 }]],
    alone: [['dl', { uw: 14, gap: 8, H: 24, band: [0.1, 0.9] }], ['dr', { uw: 14, gap: 8, H: 24, band: [0.1, 0.9] }], ['dl', { uw: 8, gap: 6, H: 18 }], ['dr', { uw: 8, gap: 6, H: 18 }], ['dl', { uw: 14, gap: 8, H: 24, band: [0.1, 0.9] }]],
    playTip: 'أرسمُ خيط كلّ طائرة ورقيّة من الطائرة إلى صاحبها.',
    play: () => sc([['kite', 160, 18, 28], ['kite', 160, 78, 28], ['kite', 160, 138, 28], ['monkey', 28, 62, 28], ['bear', 28, 122, 28], ['rabbit', 28, 182, 28]],
      [0, 60, 120].map(d => T([[[148, 30 + d], [42, 56 + d]]])).join('')),
  },
  { // ٤ متعرّج
    finger: () => road([{ pts: zz(150, 36, 26, 76, 19), a: 'snake', z: 'apple' }], { H: 102 }) + road([{ pts: zz(150, 36, 26, 76, 19), a: 'bee', z: 'rose' }], { H: 102 }),
    trace: [['متعرّج كبير', 'zig', { H: 26, s: 12, band: [0.1, 0.9] }], ['متعرّج صغير', 'zig', { H: 22, s: 7 }]],
    small: [['متعرّج', 'zig', { H: 15, s: 6 }], ['متعرّج', 'zig', { H: 15, s: 4 }]],
    alone: [['zig', { H: 26, s: 12, band: [0.1, 0.9] }], ['zig', { H: 22, s: 7 }], ['zig', { H: 18, s: 6 }], ['zig', { H: 26, s: 12, band: [0.1, 0.9] }], ['zig', { H: 18, s: 5 }]],
    playTip: 'أرسمُ الجبال فوق، والعشب تحت كلّ حيوان.',
    play: () => sc([['sun', 30, 18, 26], ['sheep', 150, 108, 34], ['cow', 52, 108, 34], ['rabbit', 150, 168, 30], ['frog', 52, 172, 24]],
      T([zz(176, 8, 30, 70, 21)]) + T([zz(176, 8, 128, 138, 5)]) + T([zz(176, 8, 188, 197, 4.5)])),
  },
  { // ٥ أقواس
    finger: () => road([{ pts: [150, 106, 62].flatMap((x, k) => bez([x, 80], [x, 20], [x - 44, 20], [x - 44, 80], 20).slice(k ? 1 : 0)), a: 'frog', z: 'star' }], { H: 102 }) +
      road([{ pts: [150, 106, 62].flatMap((x, k) => bez([x, 22], [x, 82], [x - 44, 82], [x - 44, 22], 20).slice(k ? 1 : 0)), a: 'monkey', z: 'banana' }], { H: 102 }),
    trace: [['قوس مثل الوعاء', 'cup', { uw: 18, gap: 8, H: 24 }], ['قوس مثل القفزة', 'hump', { uw: 18, gap: 8, H: 24 }]],
    small: [['قوس صغير (مثل ر)', 'ra', { uw: 12, gap: 8, H: 16 }], ['أقواس متّصلة', 'garland', { H: 15, s: 10 }]],
    alone: [['cup', { uw: 18, gap: 8, H: 24 }], ['hump', { uw: 18, gap: 8, H: 24 }], ['ra', { uw: 12, gap: 8, H: 18 }], ['garland', { H: 18, s: 12 }], ['cup', { uw: 12, gap: 6, H: 18 }]],
    playTip: 'أساعدُ الضفدع والأرنب على القفز: أرسمُ القفزات من اليمين إلى اليسار.',
    play: () => sc([['frog', 168, 70, 26], ['star', 16, 70, 22], ['rabbit', 168, 160, 26], ['carrot', 16, 160, 22]],
      T([[150, 114, 78, 42].flatMap((x, k) => bez([x, 78], [x, 34], [x - 36, 34], [x - 36, 78], 16).slice(k ? 1 : 0))]) +
      T([[150, 120, 90, 60].flatMap((x, k) => bez([x, 168], [x, 132], [x - 30, 132], [x - 30, 168], 16).slice(k ? 1 : 0))]) +
      `<path d="M4 ${80} H180 M4 170 H180" stroke="#86EFAC" stroke-width="2.4" stroke-linecap="round"/>`),
  },
  { // ٦ دوائر
    finger: () => road([{ pts: circ(92, 52, 36) }], { H: 102, extra: [['sun', 92, 52, 34]] }) + road([{ pts: circ(92, 52, 36) }], { H: 102, extra: [['apple', 92, 52, 30]] }),
    trace: [['دوائر كبيرة', 'circle', { uw: 18, gap: 8, H: 24 }], ['دوائر صغيرة', 'circle', { uw: 11, gap: 7, H: 18 }]],
    small: [['دوائر صغيرة', 'circle', { uw: 9, gap: 6, H: 15 }], ['دوائر أصغر', 'circle', { uw: 7, gap: 6, H: 14 }]],
    alone: [['circle', { uw: 18, gap: 8, H: 24 }], ['circle', { uw: 14, gap: 8, H: 22 }], ['circle', { uw: 11, gap: 7, H: 18 }], ['circle', { uw: 9, gap: 6, H: 16 }], ['circle', { uw: 18, gap: 8, H: 24 }]],
    playTip: 'أرسمُ فقاعات السمكة، وبيضات العشّ، وأبدأ كلّ دائرة من الأعلى.',
    play: () => sc([['fish', 150, 70, 40], ['fish', 50, 150, 34], ['nest', 140, 172, 44]],
      [[124, 56, 4], [112, 42, 5.5], [100, 25, 7], [74, 120, 4], [86, 108, 5], [96, 94, 6.4]].map(([x, y, r]) => T([circ(x, y, r)])).join('') +
      [[128, 158], [140, 155], [152, 158]].map(([x, y]) => T([circ(x, y, 5.4)])).join('')),
  },
  { // ٧ أمواج وأسنان
    finger: () => road([{ pts: sine(150, 36, 52, 20, 28), a: 'fish', z: 'shell' }], { H: 102 }) + road([{ pts: sine(150, 36, 52, 20, 28), a: 'duck', z: 'nest' }], { H: 102 }),
    trace: [['الأمواج', 'wave', { H: 24, s: 14 }], ['الأسنان (مثل س)', 'teeth', { H: 22, s: 9 }]],
    small: [['أمواج صغيرة', 'wave', { H: 15, s: 9 }], ['أسنان صغيرة', 'teeth', { H: 15, s: 6 }]],
    alone: [['wave', { H: 24, s: 14 }], ['teeth', { H: 22, s: 9 }], ['wave', { H: 18, s: 10 }], ['teeth', { H: 18, s: 7 }], ['wave', { H: 24, s: 14 }]],
    playTip: 'أرسمُ أمواج البحر تحت كلّ صديق يسبح.',
    play: () => sc([['duck', 150, 34, 32], ['whale', 62, 92, 42], ['turtle', 140, 150, 32], ['fish', 40, 168, 24]],
      T([sine(178, 6, 58, 5, 12)]) + T([sine(178, 6, 122, 5, 12)]) + T([sine(178, 6, 190, 5, 12)])),
  },
  { // ٨ حلقات وحلزون
    finger: () => road([{ pts: FLOWS.loops(154, 38, 26, 78, 40)[0], a: 'bee', z: 'rose' }], { H: 102, width: 11 }) +
      road([{ pts: Array.from({ length: 160 }, (_, k) => { const s = (1 - k / 159) * 2.4 * 2 * Math.PI, r = 40 * (1 - k / 159); return [92 - r * Math.sin(s), 52 - r * Math.cos(s)]; }) }], { H: 102, extra: [['snail', 150, 78, 30]], width: 11 }),
    trace: [['حلقات متّصلة', 'loops', { H: 24, s: 11 }], ['حلزون', 'spiral', { uw: 20, gap: 8, H: 24 }]],
    small: [['حلقات صغيرة', 'loops', { H: 15, s: 7 }], ['حلزون صغير', 'spiral', { uw: 13, gap: 6, H: 16 }]],
    alone: [['loops', { H: 24, s: 11 }], ['spiral', { uw: 20, gap: 8, H: 24 }], ['loops', { H: 18, s: 8 }], ['spiral', { uw: 14, gap: 7, H: 18 }], ['loops', { H: 24, s: 11 }]],
    playTip: 'أرسمُ طريق النحلة إلى الوردة، وحلزون كلّ مصّاصة.',
    play: () => sc([['bee', 166, 34, 26], ['rose', 18, 34, 24], ['snail', 166, 96, 26], ['star', 18, 96, 22]],
      T(FLOWS.loops(150, 34, 22, 48, 16)) + T(FLOWS.loops(150, 34, 84, 110, 16)) +
      [40, 92, 144].map(x => T([Array.from({ length: 100 }, (_, k) => { const s = (k / 99) * 2.5 * 2 * Math.PI, r = 15 * (k / 99); return [x - r * Math.sin(s), 152 - r * Math.cos(s)]; })]) +
        `<path d="M${x} 168 V196" stroke="#F59E0B" stroke-width="2.6" stroke-linecap="round"/>`).join('')),
  },
  { // ٩ نقاط
    finger: () => {
      const star = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 - (k * Math.PI) / 5, r = k % 2 ? 19 : 42; return [92 + r * Math.cos(a), 64 + r * Math.sin(a)]; });
      const house = [[124, 186], [124, 150], [92, 122], [60, 150], [60, 186]];
      const nd = (x, y, k, cx, cy) => { const dx = x - cx, dy = y - cy, n = Math.hypot(dx, dy) || 1; return `<circle cx="${x}" cy="${y}" r="2.6" fill="#1E293B"/><text x="${x + dx / n * 7}" y="${y + dy / n * 7 + 2.4}" font-family="Cairo" font-weight="900" font-size="7.5" fill="#DC2626" text-anchor="middle">${hd(k)}</text>`; };
      return `<svg viewBox="0 0 184 205" style="width:184mm;height:205mm;flex:none">
        <text x="92" y="7" font-family="Cairo" font-weight="800" font-size="6.5" text-anchor="middle" fill="#334155">أصلُ النقاط بإصبعي ثمّ بالقلم: ١ ← ٢ ← ٣ ...</text>
        ${star.map(([x, y], k) => nd(x, y, k + 1, 92, 64)).join('')}${house.map(([x, y], k) => nd(x, y, k + 1, 92, 160)).join('')}
        <path d="M80 186 V170 H104 V186" stroke="#CBD5E1" stroke-width="1" fill="none" stroke-dasharray="1.5 1.5"/></svg>`;
    },
    trace: [['نقطة واحدة (مثل ب)', 'dot', { uw: 10, gap: 10, H: 18 }], ['نقطتان (مثل ت) وثلاث (مثل ث)', 'dot2', { uw: 14, gap: 10, H: 18 }]],
    small: [['ثلاث نقاط', 'dot3', { uw: 14, gap: 10, H: 20 }], ['نقطة واحدة', 'dot', { uw: 8, gap: 8, H: 15 }]],
    alone: [['dot', { uw: 10, gap: 10, H: 20 }], ['dot2', { uw: 14, gap: 10, H: 20 }], ['dot3', { uw: 14, gap: 10, H: 22 }], ['dot', { uw: 8, gap: 8, H: 18 }], ['dot2', { uw: 14, gap: 10, H: 20 }]],
    playTip: 'أضعُ النقاط في المكان المرسوم: نقطة تحت الوعاء، ونقطتان وثلاث فوقه.',
    play: () => {
      const cups = [[150, 'below', 1], [92, 'above', 2], [34, 'above', 3]];
      const one = (x, y, k, pos) => { const segs = SHAPES.cup(x + 20, 40, y, y + 22); const dy = pos === 'below' ? y + 32 : y - 8; const ds = k === 1 ? [[x, dy]] : k === 2 ? [[x - 4, dy], [x + 4, dy]] : [[x - 4, dy], [x + 4, dy], [x, dy - 7]]; return `<path d="M${segs[0].map(p => p.join(' ')).join(' L')}" stroke="#1E293B" stroke-width="2" fill="none" stroke-linecap="round"/>` + ds.map(([a, b]) => T([circ(a, b, 2.6)])).join(''); };
      return sc([['bee', 168, 20, 22]], cups.map(([x, p, k]) => one(x, 52, k, p)).join('') + cups.map(([x, p, k]) => one(x, 132, k, p)).join('') +
        `<text x="92" y="198" font-family="Cairo" font-weight="800" font-size="6.5" text-anchor="middle" fill="#334155">أعدُّ النقاط: واحدة · اثنتان · ثلاث</text>`);
    },
  },
  { // ١٠ أشكال الحروف
    finger: () => road(['alif', 'ba', 'ra2', 'dal', 'nun', 'waw'].map((k, i) => {
      const x = 172 - (i % 3) * 58, y = i < 3 ? 24 : 120; return { pts: SHAPES[k](x, 46, y, y + 46)[0] };
    }), { H: 205, width: 10 }),
    trace: [['ا', 'alif', { uw: 10, gap: 14, H: 28 }], ['ب', 'ba', { uw: 34, gap: 10, H: 26, band: [0.25, 0.62], count: 4 }]],
    small: [['ر', 'ra2', { uw: 18, gap: 8, H: 16 }], ['د', 'dal', { uw: 18, gap: 8, H: 16, band: [0.12, 0.8] }]],
    alone: [['alif', { uw: 8, gap: 12, H: 24 }], ['ba', { uw: 30, gap: 10, H: 24, band: [0.25, 0.62] }], ['ra2', { uw: 18, gap: 8, H: 20 }], ['nun', { uw: 24, gap: 10, H: 26, band: [0.35, 0.65] }], ['waw', { uw: 20, gap: 10, H: 24, band: [0.25, 0.62] }]],
    playTip: 'أتتبّعُ الشكل تحت كلّ صورة: كلّ صورة يبدأ اسمها أو ينتهي بهذا الحرف.',
    play: () => {
      const cards = [['rabbit', 'alif', 'أرنب'], ['duck', 'ba', 'بطّة'], ['pomegranate', 'ra2', 'رمّان'], ['bear', 'dal', 'دبّ'], ['bee', 'nun', 'نحلة'], ['rose', 'waw', 'وردة']];
      return sc(cards.map(([id], i) => [id, 154 - (i % 3) * 62, i < 3 ? 26 : 126, 30]),
        cards.map(([, k], i) => { const x = 182 - (i % 3) * 62, y = i < 3 ? 50 : 150; return tracePath(SHAPES[k](x, 56, y, y + 36), 'tr', 2); }).join(''));
    },
  },
];

// متاهات الممرّ لكلّ وحدة (بالترتيب الجديد)
const MAZE = [
  () => [26, 59, 92, 125, 158].map(x => [[x, 6], [x, 50]]),
  () => [[[174, 15], [10, 15]], [[174, 41], [10, 41]]],
  () => [150, 92, 34].map(x => circ(x, 28, 21)),
  () => [sq(176, 6, 44), [[92, 6], [92, 50]], [[116, 28], [68, 28]], sq(52, 6, 44)],
  () => [[[92, 5], [54, 51], [130, 51], [92, 5]], [[176, 5], [146, 51]], [[38, 5], [8, 51]]],
  () => [zz(176, 8, 8, 48, 21)],
  () => [[172, 128, 84, 40].flatMap((x, k) => bez([x, 50], [x, 2], [x - 44, 2], [x - 44, 50], 20).slice(k ? 1 : 0))],
  () => [sine(176, 8, 28, 19, 28)],
  () => [FLOWS.loops(176, 8, 8, 48, 36)[0]],
  () => [SHAPES.nun(180, 52, 6, 36)[0], SHAPES.ba(122, 64, 16, 40)[0], SHAPES.waw(52, 48, 8, 34)[0]],
];
const CROSS = {
  finger: () => road([{ pts: [[92, 8], [92, 96]] }, { pts: [[138, 52], [46, 52]] }], { H: 102, width: 13, extra: [['star', 160, 24, 22], ['star', 24, 80, 22]] }) +
    road([{ pts: sq(138, 8, 88) }], { H: 102, width: 13, extra: [['house', 92, 52, 44], ['bear', 166, 70, 30]] }),
  trace: [['إشارة +: أنزلُ ثمّ من اليمين', 'cross', { uw: 16, gap: 10, H: 24 }], ['مربّع: أبدأ من الزاوية العليا اليمنى', 'square', { uw: 16, gap: 10, H: 24 }]],
  small: [['إشارة + صغيرة', 'cross', { uw: 10, gap: 8, H: 16 }], ['مربّع صغير', 'square', { uw: 10, gap: 8, H: 16 }]],
  alone: [['cross', { uw: 16, gap: 10, H: 24 }], ['square', { uw: 16, gap: 10, H: 24 }], ['cross', { uw: 12, gap: 9, H: 20 }], ['square', { uw: 12, gap: 9, H: 20 }], ['square', { uw: 16, gap: 10, H: 24 }]],
  playTip: 'أرسمُ صناديق الهدايا مربّعات، ثمّ أرسمُ الشريط إشارة + فوق كلّ صندوق.',
  play: () => sc([['bear', 160, 26, 34], ['rabbit', 26, 26, 30]],
    [[150, 66], [92, 66], [34, 66], [150, 136], [92, 136], [34, 136]].map(([x, y], k) => { const d = k < 3 ? 40 : 34; return T([sq(x + d / 2, y, d)]) + tracePath([[[x, y], [x, y + d]], [[x + d / 2, y + d / 2], [x - d / 2, y + d / 2]]], 'tr', 1.5).replace(/ sub/g, ''); }).join('') +
    `<text x="92" y="198" font-family="Cairo" font-weight="800" font-size="6.5" text-anchor="middle" fill="#334155">المربّع أوّلاً، ثمّ الخطّ النازل، ثمّ الخطّ الأفقيّ من اليمين</text>`),
};
// ترتيب جديد: عموديّ، أفقيّ، دوائر، + ومربّع، مائل ومثلّث، متعرّج، أقواس، أمواج وحلقات، نقاط، حروف
const CFG = [CFG_OLD[1], CFG_OLD[0], CFG_OLD[5], CROSS, CFG_OLD[2], CFG_OLD[3], CFG_OLD[4], CFG_OLD[6], CFG_OLD[8], CFG_OLD[9]].map((c, i) => ({ ...c, maze: MAZE[i] }));
// المائل: يضمّ × والمثلّث
Object.assign(CFG[4], {
  trace: [['مائل من أعلى اليمين', 'dl', { uw: 14, gap: 8, H: 24, band: [0.1, 0.9] }], ['علامة ×: الخطّ ١ ثمّ الخطّ ٢', 'x', { uw: 16, gap: 10, H: 24, band: [0.1, 0.9] }]],
  small: [['مائل من أعلى اليسار', 'dr', { uw: 9, gap: 6, H: 16 }], ['مثلّث: أبدأ من الرأس', 'tri', { uw: 14, gap: 8, H: 17 }]],
  alone: [['dl', { uw: 14, gap: 8, H: 24, band: [0.1, 0.9] }], ['dr', { uw: 14, gap: 8, H: 24, band: [0.1, 0.9] }], ['x', { uw: 16, gap: 10, H: 24, band: [0.1, 0.9] }], ['tri', { uw: 18, gap: 9, H: 24, band: [0.1, 0.9] }], ['tri', { uw: 14, gap: 8, H: 20 }]],
});
// الأمواج: تضمّ الحلقات
Object.assign(CFG[7], {
  small: [['أمواج صغيرة', 'wave', { H: 15, s: 9 }], ['حلقات متّصلة', 'loops', { H: 16, s: 8 }]],
  alone: [['wave', { H: 24, s: 14 }], ['teeth', { H: 22, s: 9 }], ['loops', { H: 22, s: 11 }], ['wave', { H: 18, s: 10 }], ['loops', { H: 18, s: 8 }]],
});

// ===== الصفحات الأماميّة والخلفيّة
const BIG = (t, pt, c = '#1E3A8A') => `<div style="font-weight:900;font-size:${pt}pt;color:${c};line-height:1.2">${t}</div>`;
function front() {
  const pages = [];
  pages.push(P(`<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6mm;text-align:center">
    <div style="border:.5mm solid #1E3A8A;border-radius:6mm;padding:1mm 8mm;font-weight:800;font-size:13pt;color:#1E3A8A">سلسلة الخطّ والكتابة الجميلة</div>
    ${BIG('أكتب بجمال', 60)}
    <div style="background:#1E3A8A;color:#fff;border-radius:4mm;padding:1mm 12mm;font-weight:900;font-size:22pt">المستوى الأول</div>
    ${BIG('أمسكُ قلمي وأرسمُ الخطوط', 20, '#F97316')}
    <div style="width:150mm">${row('loops', { W: 150, H: 22, mode: 'model', color: '#3B82F6', s: 12 })}</div>
    <div style="display:flex;gap:6mm;height:42mm">${['monkey', 'pen', 'rabbit'].map(id => `<div style="width:42mm">${pic(id, 'pic', true)}</div>`).join('')}</div>
    <div style="width:150mm;display:flex;flex-direction:column;gap:5mm;font-size:13pt;font-weight:700;margin-top:4mm">${['اسم التلميذ:', 'الصفّ والشعبة:', 'المدرسة:'].map(t => `<div style="display:flex;gap:3mm"><span>${t}</span><span style="flex:1;border-bottom:.5mm dotted #111"></span></div>`).join('')}</div></div>`));
  pages.push(P(`${H('دليل المعلّم والأهل', 'للكبار')}
    ${box('لماذا هذا الكتاب؟', `<div style="font-size:12pt;line-height:1.85">الخطّ الجميل يبدأ قبل الحروف: بقوّة الأصابع، ومسكة القلم الصحيحة، والتحكّم في الخطوط الأساسيّة. هذا الكتاب يدرّب طفلكم على عشرة أنواع من الخطوط والأشكال التي تُبنى منها الحروف العربيّة، وكلّها <b>من اليمين إلى اليسار</b> كما نكتب. رتّبنا الوحدات <b>وفق تسلسل نموّ الطفل</b> في نسخ الأشكال: العموديّ، فالأفقيّ، فالدائرة، فالإشارة + والمربّع، فالمائل والمثلّث.</div>`)}
    ${box('كيف نستعمله؟ (عشر دقائق يوميّاً)', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:2.4mm">${[['بإصبعي', 'يمرّر إصبعه على الطريق ثلاث مرّات، ثمّ يلوّنه.', 0], ['أتتبّع', 'يمرّ بالقلم فوق النقاط من النقطة الخضراء وباتّجاه السهم.', 1], ['أتقن', 'الشكل بحجم أصغر، ثمّ ممرّ ضيّق يمشي فيه دون لمس الجدران.', 3], ['ألعب', 'مشهد ممتع يطبّق فيه الخطّ نفسه.', 4], ['وحدي', 'نموذج باهت ثمّ منقّط ثمّ يكمل وحده، ويقيّم خطّه بالنجوم.', 2]].map(([t, d, s]) => `<div style="border:.5mm solid ${MT.STAGES[s].c};background:${MT.STAGES[s].l};border-radius:3mm;padding:2mm 3mm;font-size:11pt;line-height:1.6"><b style="color:${MT.STAGES[s].c};font-size:12.5pt">${t}</b><br>${d}</div>`).join('')}<div style="border:.5mm dashed #94A3B8;border-radius:3mm;padding:2mm 3mm;font-size:11pt;line-height:1.6"><b style="font-size:12.5pt">صفحة لكلّ يوم</b><br>لا نُكمل أكثر من صفحتين في اليوم، والمدح قبل التصحيح.</div></div>`)}
    ${box('نصائح مهمّة', `<div style="font-size:11.5pt;line-height:1.85">• نستعمل قلم رصاص قصيراً وسميكاً، فالقلم القصير يجبر الأصابع على المسكة الصحيحة.<br>• نراقب نقطة البداية واتّجاه القلم أكثر من جمال الشكل في الأسبوع الأوّل.<br>• <b>الطفل الأعسر:</b> نميل الورقة قليلاً إلى اليمين، ونجلسه في طرف الطاولة كي لا يصطدم مرفقه بزميله.<br>• الأشكال ذات الخطّين (+ و ×) عليها رقم لكلّ خطّ: نتبع الترتيب ١ ثمّ ٢.<br>• في صفحات المراجعة جدول تقييم للمعلّم: نعيد تدريب المهارة التي «تحتاج دعماً».<br>• التعب علامة توقّف: نحرّك اليدين ونهزّ الأصابع ثمّ نكمل.</div>`, '#16A34A', 'flex:1')}`));
  pages.push(P(`${H('جلستي الصحيحة ومسكة قلمي', 'قبل البدء')}
    ${sami('قبل أن أكتب: أجلسُ جلسة صحيحة، وأمسكُ القلم بثلاثة أصابع.')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm">${[['ظهري مستقيم', 'أسند ظهري إلى الكرسيّ.'], ['قدماي على الأرض', 'لا أرجّح قدميّ.'], ['الورقة مائلة قليلاً', 'ويدي الأخرى تثبّت الورقة.'], ['عيناي بعيدتان', 'بُعد شبر عن الورقة.']].map(([t, d], k) => `<div class="sec" style="padding:3mm 4mm;display:flex;gap:3mm;align-items:center"><b style="flex:none;width:10mm;height:10mm;border-radius:50%;background:${C[k * 2]};color:#fff;font-size:15pt;display:flex;align-items:center;justify-content:center">${hd(k + 1)}</b><div><b style="font-size:13pt">${t}</b><div style="font-size:11pt">${d}</div></div></div>`).join('')}</div>
    ${box('مسكةُ القلم: الإبهام والسبّابة يمسكان، والوسطى تسند', `<div style="display:flex;align-items:center;gap:6mm"><svg viewBox="0 0 200 110" style="width:95mm;height:52mm">
      <g transform="rotate(-28 100 60)"><rect x="20" y="52" width="150" height="16" rx="3" fill="#FACC15" stroke="#111" stroke-width="1.6"/><path d="M170 52 L196 60 L170 68Z" fill="#FDE68A" stroke="#111" stroke-width="1.6"/><path d="M188 57.5 L196 60 L188 62.5Z" fill="#111"/><rect x="8" y="52" width="14" height="16" rx="3" fill="#F472B6" stroke="#111" stroke-width="1.6"/>
      <ellipse cx="146" cy="47" rx="13" ry="9" fill="#FBCFE8" stroke="#BE185D" stroke-width="1.6"/><ellipse cx="140" cy="74" rx="13" ry="9" fill="#BAE6FD" stroke="#0369A1" stroke-width="1.6"/><ellipse cx="160" cy="78" rx="11" ry="8" fill="#BBF7D0" stroke="#15803D" stroke-width="1.6"/></g>
      <text x="96" y="16" font-family="Cairo" font-weight="800" font-size="11" fill="#BE185D">السبّابة</text><text x="40" y="104" font-family="Cairo" font-weight="800" font-size="11" fill="#0369A1">الإبهام</text><text x="128" y="106" font-family="Cairo" font-weight="800" font-size="11" fill="#15803D">الوسطى تسند</text></svg>
      <div style="font-size:12pt;line-height:1.9">• أمسك القلم فوق البريّ بإصبعين تقريباً.<br>• لا أضغط بقوّة، فالقلم يمشي بهدوء.<br>• الإصبعان الآخران مرتاحان في الكفّ.<br>• أرفع القلم ثمّ أضعه: هل أصابعي في مكانها؟</div></div>`, '#BE185D')}
    ${box('أتأكّدُ من نفسي', `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2.4mm;font-size:11.5pt;font-weight:700">${['جلستُ جلسة صحيحة', 'أمسكتُ القلم بثلاثة أصابع', 'بدأتُ من النقطة الخضراء', 'مشيتُ مع السهم', 'لم أضغط بقوّة', 'كتبتُ ببطء وهدوء'].map(t => `<div style="display:flex;gap:2mm;align-items:center;border:.4mm solid #CBD5E1;border-radius:2.5mm;padding:1.6mm 2.4mm"><span style="width:5mm;height:5mm;border:.5mm solid #16A34A;border-radius:1mm;flex:none"></span>${t}</div>`).join('')}</div>`, '#16A34A', 'flex:1')}`));
  pages.push(P(`${H('تمارين أصابعي', 'قبل البدء')}
    ${sami('أصابعي تحتاج إلى رياضة قبل الكتابة! أختار ثلاثة تمارين كلّ يوم.')}
    <div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:3mm;flex:1">${[['أفتحُ يدي وأغلقها', 'عشر مرّات بسرعة ثمّ ببطء.', 'hand'], ['أعدُّ أصابعي', 'ألمس الإبهام بكلّ إصبع: ١، ٢، ٣، ٤.', 'hand'], ['أعصرُ الكرة', 'كرة صغيرة طريّة أو عجينة، عشر مرّات.', 'ball'], ['ألتقطُ الحبوب', 'بالإبهام والسبّابة، وأضعها في كوب.', 'grapes'], ['أرسمُ في الهواء', 'دائرة كبيرة، ثمّ خطّاً متعرّجاً بإصبعي.', 'star'], ['أكتبُ على الرمل', 'أو على صينيّة فيها ملح أو طحين.', 'shell']].map(([t, d, im], k) => `<div class="sec" style="display:flex;align-items:center;gap:3mm;padding:3mm;border-color:${C[k]}"><div style="width:26mm;height:26mm;flex:none">${pic(im, 'pic', true)}</div><div><b style="font-size:13.5pt;color:${C[k]}">${t}</b><div style="font-size:11.5pt;line-height:1.6">${d}</div></div></div>`).join('')}</div>`));
  pages.push(beforeAfter('قبل'));
  return pages;
}
function beforeAfter(which) {
  const k = which === 'قبل';
  return P(`${H(k ? 'خطّي قبل أن أبدأ' : 'خطّي بعد أن أنهيت', k ? 'قبل' : 'بعد')}
    ${sami(k ? 'أرسمُ وحدي كما أستطيع اليوم، ونقارن في آخر الكتاب!' : 'أرسمُ الخطوط نفسها الآن، ثمّ أقارن مع صفحة «قبل» في أوّل الكتاب. كم تحسّنت!')}
    <div style="display:flex;gap:3mm;font-size:12.5pt;font-weight:700"><span>التاريخ:</span><span style="flex:1;border-bottom:.5mm dotted #111"></span><span>اسمي:</span><span style="flex:2;border-bottom:.5mm dotted #111"></span></div>
    ${k ? '' : `<div style="display:flex;justify-content:center;gap:6mm;font-size:12pt;font-weight:800">رأيُ المعلّم: <span>ممتاز ☐</span><span>جيّد جدّاً ☐</span><span>يحتاج تدريباً ☐</span></div>`}
    ${box('أنظرُ إلى الشكل الأزرق، وأرسمُ مثله ثلاث مرّات في المساحة الفارغة', `<div style="display:flex;flex-direction:column;gap:1.4mm">${[['v', { uw: 8, band: [0.08, 0.92] }], ['h', { uw: 18 }], ['circle', { uw: 16 }], ['cross', { uw: 16 }], ['dl', { uw: 14, band: [0.08, 0.92] }], ['square', { uw: 16 }], ['x', { uw: 16, band: [0.08, 0.92] }], ['tri', { uw: 18, band: [0.08, 0.92] }], ['zig', { s: 8 }], ['wave', { s: 10 }]].map(([kd, o]) => row(kd, { ...o, H: 15.5, mode: 'copy', color: k ? '#F97316' : '#16A34A' })).join('')}</div>`, k ? '#F97316' : '#16A34A', 'flex:1')}`);
}
function back() {
  const pages = [beforeAfter('بعد')];
  pages.push(P(`${H('لوحةُ نجومي', 'إنجازي')}
    ${sami('كلّما أنهيتُ وحدة ألوّنُ نجمتها. عشرُ نجوم = شهادة إتقان!')}
    <div style="display:grid;grid-template-columns:repeat(2,1fr);grid-auto-rows:1fr;gap:3mm;flex:1">${U.map((u, i) => `<div class="sec" style="display:flex;align-items:center;gap:4mm;padding:2mm 4mm;border-color:${C[i]}"><svg viewBox="-12 -12 24 24" style="width:20mm;height:20mm;flex:none"><path d="M0-10 L2.9-3.2 10-3.1 4.5 1.6 6.2 9 0 4.9 -6.2 9 -4.5 1.6 -10-3.1 -2.9-3.2Z" fill="#fff" stroke="${C[i]}" stroke-width="1" stroke-linejoin="round"/><text y="2.6" font-family="Cairo" font-weight="900" font-size="6.5" text-anchor="middle" fill="${C[i]}">${hd(i + 1)}</text></svg><div><b style="font-size:13pt">${u.t}</b><div style="width:50mm">${row(i === 9 ? 'ba' : CFG[i].trace[0][1], { W: 50, H: 11, uw: 8, gap: 5, s: 6, mode: 'model', color: C[i], band: i === 9 ? [0.3, 0.6] : [0.18, 0.82] })}</div></div></div>`).join('')}</div>`));
  pages.push(P(`<div style="flex:1;border:2.4mm double #F59E0B;border-radius:8mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6mm;text-align:center;padding:10mm">
    <div style="width:40mm;height:40mm">${pic('star', 'pic', true)}</div>
    ${BIG('شهادة إتقان', 44, '#B45309')}
    <div style="font-size:16pt;font-weight:700;line-height:2">تُمنح هذه الشهادة للبطل/ة<br><span style="display:inline-block;width:120mm;border-bottom:.6mm dotted #111"></span></div>
    <div style="font-size:15pt;line-height:1.9">لإتمامه كتاب <b>«أكتب بجمال» المستوى الأول</b><br>وإتقانه مسكة القلم والخطوط التمهيديّة العشرة</div>
    <div style="width:140mm">${row('loops', { W: 140, H: 18, mode: 'model', color: '#F59E0B', s: 10 })}</div>
    <div style="display:flex;gap:30mm;font-size:13pt;font-weight:700;margin-top:6mm"><span>المعلّم/ة: ..............</span><span>التاريخ: ..../..../٢٠٢..</span></div></div>`));
  return pages;
}
// شبكة نقاط: نموذج (يمين) وشبكة فارغة (يسار) للنسخ
function dotGrid(lines, { n = 5, cell = 8, color = '#2563EB', axis = false, model = true } = {}) {
  const m = 3, S = (n - 1) * cell + 2 * m, X = c => m + c * cell, Y = r => m + r * cell;
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) d += `<circle cx="${X(c)}" cy="${Y(r)}" r=".9" fill="#475569"/>`;
  const ax = axis ? `<line x1="${X((n - 1) / 2)}" x2="${X((n - 1) / 2)}" y1="0" y2="${S}" stroke="#DC2626" stroke-width=".6" stroke-dasharray="1.6 1.2"/>` : '';
  const ln = model ? lines.map(l => `<path d="M${l.map(([c, r]) => `${X(c)} ${Y(r)}`).join(' L')}" stroke="${color}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('') : '';
  return `<svg viewBox="0 0 ${S} ${S}" style="width:${S}mm;height:${S}mm;flex:none">${ax}${d}${ln}</svg>`;
}
const pair = (lines, c) => `<div style="display:flex;align-items:center;gap:2mm;border:.4mm solid #E2E8F0;border-radius:3mm;padding:1.4mm 2mm">${dotGrid(lines, { color: c, cell: 6.5 })}<svg viewBox="0 0 10 6" style="width:7mm;height:4mm"><path d="M9 3 H2 M4.5 .6 L1.6 3 L4.5 5.4" stroke="#94A3B8" stroke-width="1" fill="none" stroke-linecap="round"/></svg>${dotGrid(lines, { model: false, cell: 6.5 })}</div>`;
const GRID = {
  1: [[[[3, 1], [1, 1], [1, 3], [3, 3], [3, 1]]], [[[2, 0], [0, 4], [4, 4], [2, 0]]], [[[2, 0], [2, 4]], [[4, 2], [0, 2]]], [[[4, 4], [3, 0], [2, 4], [1, 0], [0, 4]]]],
  2: [[[[4, 4], [4, 2], [2, 0], [0, 2], [0, 4], [4, 4]]], [[[4, 4], [4, 3], [3, 3], [3, 2], [2, 2], [2, 1], [1, 1], [1, 0], [0, 0]]], [[[0, 0], [4, 0], [4, 4], [0, 4], [0, 0]], [[4, 0], [2, 2], [0, 0]]], [[[4, 1], [4, 3], [0, 3], [0, 1]]]],
};
const SYM = {
  1: [[[[3, 0], [6, 3], [4, 3], [4, 6], [3, 6]]], [[[3, 1], [5, 0], [6, 2], [4, 3], [6, 5], [5, 6], [3, 5]]]],
  2: [[[[3, 0], [6, 3], [5, 3], [5, 6], [3, 6]], [[3, 6], [3, 4], [4, 4], [4, 6]]], [[[3, 0], [5, 0], [4, 2], [6, 4], [5, 6], [3, 6]]]],
};
const RUBRIC = ['يبدأ من النقطة الصحيحة', 'يتّبع الاتّجاه: من اليمين ومن الأعلى', 'يبقى بين الخطّين', 'يُغلق الشكل ويحافظ على حجمه', 'يمسك القلم مسكة صحيحة'];
const rubric = c => box('تقييم المعلّم (يضع ✓)', `<table style="width:100%;border-collapse:collapse;font-size:11pt;text-align:center">
  <tr style="font-weight:800;background:#F1F5F9"><td style="text-align:right;padding:1mm 2mm;border:.3mm solid #CBD5E1">المهارة</td>${['يُتقن', 'يقترب', 'يحتاج دعماً'].map(t => `<td style="width:24mm;border:.3mm solid #CBD5E1">${t}</td>`).join('')}</tr>
  ${RUBRIC.map(r => `<tr><td style="text-align:right;padding:.9mm 2mm;border:.3mm solid #CBD5E1;font-weight:600">${r}</td>${'<td style="border:.3mm solid #CBD5E1"></td>'.repeat(3)}</tr>`).join('')}</table>`, c);
function review(k, units) {
  const c = k === 1 ? '#B45309' : '#7C3AED';
  const kinds = units.flatMap(i => CFG[i].trace.slice(0, 1).map(([t, kd, o]) => [t, kd, o, C[i]]));
  return [
    P(`${H(`مراجعة ${hd(k)}: أتتبّع`, `مراجعة ${hd(k)}`)}${legend}
      ${box('أتتبّعُ كلّ صفّ ثمّ أكمله وحدي', `<div style="display:flex;flex-direction:column;gap:2mm">${kinds.map(([t, kd, o, cc]) => row(kd, { ...o, H: 17, mode: 'trace', color: cc }) + row(kd, { ...o, H: 17, mode: kd in FLOWS ? 'dots' : 'alone', color: cc })).join('')}</div>`, c, 'flex:1')}`),
    P(`${H(`مراجعة ${hd(k)}: أنسخ وأكمل`, `مراجعة ${hd(k)}`)}
      ${sami('أنظرُ إلى الشكل على النقاط، ثمّ أرسمه مثله تماماً على الشبكة الفارغة.')}
      ${box('أنسخُ الشكل على شبكة النقاط', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm;justify-items:center">${GRID[k].map(l => pair(l, c)).join('')}</div>`, c)}
      ${box('أكملُ النصف الآخر (مثل المرآة)', `<div style="font-size:11pt;font-weight:600;margin-bottom:1.6mm">الخطّ الأحمر مرآة: أرسمُ في اليسار ما أراه في اليمين.</div><div style="display:flex;justify-content:space-around">${SYM[k].map(l => dotGrid(l, { n: 7, cell: 9.5, color: c, axis: true })).join('')}</div>`, c, 'flex:1')}`),
    P(`${H(`مراجعة ${hd(k)}: وحدي`, `مراجعة ${hd(k)}`)}
      ${box('أكتبُ الأشكال وحدي', `<div style="display:flex;flex-direction:column;gap:2.4mm">${kinds.map(([t, kd, o, cc]) => row(kd, { ...o, H: Math.min(o.H || 20, 24), mode: 'fade', color: cc })).join('')}</div>`, c, 'flex:1')}
      ${rubric(c)}`),
  ];
}

(async () => {
  const pages = [...front()];
  for (let i = 0; i < 10; i++) {
    pages.push(...unitPages(i, CFG[i]));
    if (i === 4) pages.push(...review(1, [0, 1, 2, 3, 4]));
    if (i === 9) pages.push(...review(2, [5, 6, 7, 8, 9]));
  }
  pages.push(...back());
  pages[pages.length - 1] += ARROW_JS;
  console.log('pages', pages.length);
  await renderPDF(pages, path.resolve(__dirname, '../output/write1-interior.pdf'), { css: MT.CSS + '.page>.sec:not([style*="flex:1"]){flex:none}' });
})();
