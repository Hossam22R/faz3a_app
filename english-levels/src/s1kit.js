// عُدّة «English Stations · محطّات الإنكليزيّة»: صفحة، رأس، تعليمات، أسطر كتابة، أزرار صوتيّة، اسم المُعِدّ الجانبيّ
const { makeKit, hd } = require('./ekit');
const { page, renderPDF } = require('../../arabic-reading-levels/src/common');
const { spic, spicLine, avatar } = require('./spics');
const ST = +process.env.ST || 1;
const D = require(`./s${ST}data`);

const SERIES = 'English Stations · محطّات الإنكليزيّة';
const AUTHOR = 'إعداد: حسام الجنابي';
const VOW = 'aeiou';
const VC = '#E63946', CC = '#1D4ED8';
const base = makeKit(1, []);

const CSS = base.CSS + `
.s-side{position:absolute;right:8.9mm;top:50%;transform:translateY(-50%);writing-mode:vertical-rl;font-family:Cairo;font-weight:800;font-size:8.6pt;color:#475569;letter-spacing:.4pt;white-space:nowrap;z-index:2}
.s-side b{color:#B45309}
.page.en,.page.gd{padding-right:15mm;padding-bottom:18.5mm}
.s-h{display:flex;align-items:stretch;gap:3mm;border-radius:5mm;overflow:hidden;border:.6mm solid var(--uc);background:#fff;min-height:21mm;flex:none}
.s-h .u{background:var(--uc);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 4mm;min-width:24mm;font-family:Fredoka;line-height:1}
.s-h .u small{font-size:9pt;font-weight:600;letter-spacing:1pt}
.s-h .u b{font-size:24pt;font-weight:700}
.s-h .t{flex:1;display:flex;flex-direction:column;justify-content:center;padding:1mm 0}
.s-h .t h1{margin:0;font-family:Fredoka;font-weight:700;font-size:23pt;line-height:1.1;color:#0f172a}
.s-h .t .ar-i{font-size:11.5pt;color:#475569;font-weight:700}
.s-h .d{display:flex;flex-direction:column;align-items:flex-end;justify-content:center;padding:0 4mm;gap:1mm;text-align:right}
.s-h .d .pill{background:var(--uc);color:#fff;border-radius:3mm;padding:.4mm 3mm;font-family:Fredoka;font-weight:700;font-size:12pt;white-space:nowrap}
.s-h .d .dots{display:flex;gap:1.2mm}
.s-h .d .dots i{width:3.2mm;height:3.2mm;border-radius:50%;border:.4mm solid var(--uc);display:block}
.s-h .d .dots i.on{background:var(--uc)}
.s-h .d .ar-i{font-size:10pt;font-weight:700;color:#334155}
.ins{display:flex;align-items:center;gap:2.2mm;font-family:Fredoka;font-weight:600;font-size:13.5pt;line-height:1.2;color:#0f172a;flex:none}
.ins .n{width:7.5mm;height:7.5mm;border-radius:50%;background:var(--uc);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:11.5pt;flex:none}
.ins .ar-i{font-size:10.5pt;color:#475569;font-weight:700}
.bx{border:.55mm solid #CBD5E1;border-radius:4mm;padding:2.4mm 3mm;background:#fff;display:flex;flex-direction:column;gap:2mm;min-height:0}
.bx.tint{background:var(--ul);border-color:var(--uc)}
.card{border:.5mm solid #CBD5E1;border-radius:3.5mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1mm;padding:1.6mm;position:relative;background:#fff;min-height:0;min-width:0;overflow:hidden}
.card .im{flex:1;width:100%;min-height:0;display:flex;align-items:center;justify-content:center}
.card .im>*{max-height:100%}
.card .w{font-family:Fredoka;font-weight:700;font-size:16pt;color:#0f172a;line-height:1.1}
.card .no{position:absolute;top:1.4mm;left:1.4mm;width:8mm;height:8mm;border-radius:50%;border:.5mm dashed #94A3B8;background:#fff}
.bub{position:relative;border:.5mm solid #94A3B8;border-radius:4mm;padding:1.6mm 3.2mm;font-family:Fredoka;font-weight:600;font-size:14pt;line-height:1.25;background:#fff;color:#0f172a}
.en-t{font-family:Andika;font-weight:700}
.wl{display:inline-block;border-bottom:.5mm solid #0f172a;min-width:30mm;height:7mm;vertical-align:bottom}
`;

const LIGHT = c => c + '1A';
function P(inner, { u = null, cls = 'en' } = {}) {
  const col = u ? D.U[u - 1].col : '#1E3A8A';
  return page(`<div class="s-side">${AUTHOR}</div>${inner}`, { n: ++P.n, series: `${SERIES} · المحطّة ${hd(ST)}` })
    .replace('<section class="page">', `<section class="page ${cls}" style="--uc:${col};--ul:${LIGHT(col)}">`);
}
P.n = 0;

// رأس صفحة الحصّة
function H(u, day, title, ar) {
  const Uu = D.U[u - 1], d = D.DAYS[day - 1];
  return `<div class="s-h"><div class="u"><small>UNIT</small><b>${u}</b></div>
    <div class="t"><h1>${title || Uu.t}</h1><span class="ar-i">${ar || Uu.ar}</span></div>
    <div class="d"><span class="pill">Day ${day} · ${d.en}</span><span class="ar-i">${d.ar} · الحصّة ${hd((u - 1) * 5 + day)}</span>
      <div class="dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= day ? 'on' : ''}"></i>`).join('')}</div></div></div>`;
}
// رأس الصفحات العامّة
const HG = (en, ar, col = '#1E3A8A') => `<div class="s-h" style="--uc:${col}"><div class="u" style="min-width:16mm"><b>★</b></div><div class="t"><h1>${en}</h1><span class="ar-i">${ar}</span></div></div>`;

let insN = 0;
const insReset = () => (insN = 0);
const ins = (en, ar) => `<div class="ins"><span class="n">${++insN}</span><span>${en}</span><span class="ar-i">· ${ar}</span></div>`;

// صورة
const img = (id, h = '100%', line = false) => `<div style="width:100%;height:${h};display:flex;align-items:center;justify-content:center">${line ? spicLine(id) : spic(id)}</div>`;

// تقطيع الكلمة إلى أصوات (حرفان لصوت واحد)
const DIG = ['sh', 'ch', 'th', 'ng', 'qu', 'ck', 'll', 'ss', 'ff', 'zz'];
const graphemes = w => { const o = []; for (let i = 0; i < w.length;) { const two = w.slice(i, i + 2); if (DIG.includes(two)) { o.push(two); i += 2; } else { o.push(w[i]); i++; } } return o; };
// كلمة بأزرار صوتيّة: نقطة لكلّ صوت، وشرطة للحرفين اللذين يمثّلان صوتاً واحداً
const sb = (w, pt = 26) => `<span style="display:inline-flex;gap:1.2mm;align-items:flex-end">${graphemes(w).map(g => {
  const v = VOW.includes(g[0]) && g.length === 1, c = v ? VC : CC;
  return `<span style="display:inline-flex;flex-direction:column;align-items:center"><span class="en-t" style="font-size:${pt}pt;line-height:1.05;color:${c}">${g}</span>${g.length > 1 ? `<span style="width:${pt * .5}mm;height:1.6mm;border-radius:1mm;background:${c};margin-top:.8mm"></span>` : `<span style="width:3mm;height:3mm;border-radius:50%;background:${c};margin-top:.8mm"></span>`}</span>`;
}).join('')}</span>`;

// سطر الكتابة الرباعيّ (عن عُدّة المستوى ١)
// يُصغَّر الخطّ تلقائيّاً حتّى يتّسع النصّ للسطر
const hw = (text = '', o = {}) => { const n = text.length || 1; let fs = o.fs || 112, ls = o.ls ?? (n > 14 ? 6 : 26); while (fs > 50 && n * (fs * 0.56 + ls) > 950) fs -= 4; return base.hw(text, { fs, ls }); };

module.exports = { ST, CSS, P, H, HG, ins, insReset, img, sb, hw, graphemes, spic, spicLine, avatar, hd, D, SERIES, AUTHOR, VC, CC, render: (pages, out) => renderPDF(pages, out, { css: CSS }) };
