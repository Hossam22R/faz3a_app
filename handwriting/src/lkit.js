// عُدّة الحروف لمستويات «أكتب بجمال» ٢–٤: السطر الرباعيّ، صفوف الحروف والكلمات والجمل (نسخ ورقعة)
// النموذج أزرق، والتتبّع رماديّ فاتح يكتب الطفل فوقه، ثمّ أفتح، ثمّ فراغ للكتابة وحده.
const fs = require('fs');
const path = require('path');
const { makeKit, MT, hd, pic } = require('../../math-levels/src/mcore');
const M = require('./metrics.json');

const SERIES = 'سلسلة أكتب بجمال';
const b64 = f => fs.readFileSync(path.join(__dirname, '../fonts', f)).toString('base64');
const FACES = [['NaskhW', 'amiri-arabic-400-normal.woff2', 400], ['NaskhW', 'amiri-arabic-700-normal.woff2', 700], ['Ruqaa', 'aref-ruqaa-arabic-400-normal.woff2', 400], ['Ruqaa', 'aref-ruqaa-arabic-700-normal.woff2', 700]]
  .map(([fam, f, wt]) => `@font-face{font-family:'${fam}';font-weight:${wt};src:url(data:font/woff2;base64,${b64(f)}) format('woff2')}`).join('');

// مقاييس السطر الرباعيّ بوحدة em: top/bot هامشا الصفّ، asc خطّ الصواعد، mid خطّ الأسنان، desc خطّ النوازل
const FONT = {
  naskh: { fam: 'NaskhW', top: 0.86, bot: 0.58, asc: 0.72, mid: 0.38, desc: 0.52, m: M.naskh },
  ruqaa: { fam: 'Ruqaa', top: 0.84, bot: 0.42, asc: 0.72, mid: 0.44, desc: 0.36, m: M.ruqaa },
};
const COL = { M: '#1E3A8A', T: '#C5CED9', L: '#E3E8EF' };
const f2 = v => (+v).toFixed(2);

// نقطة بداية الحرف المفرد (نسخ): [إزاحة أفقيّة من مركز الحرف، ارتفاع فوق السطر] بوحدة em
// وُضعت للحروف التي يتّفق عليها تعليم النسخ للمبتدئين فقط؛ والباقي يُشرح بالخطوات المكتوبة
const START = {
  'ا': [0, 0.65], 'ب': [0.425, 0.375], 'ت': [0.425, 0.375], 'ث': [0.425, 0.375], 'ج': [-0.175, 0.21], 'ح': [-0.175, 0.21], 'خ': [-0.175, 0.21],
  'د': [0.02, 0.39], 'ذ': [0.02, 0.39], 'ر': [0.125, 0.275], 'ز': [0.125, 0.275], 'س': [0.45, 0.325], 'ش': [0.45, 0.325],
  'ل': [0.225, 0.7], 'ك': [0.225, 0.725], 'ن': [0.25, 0.225], 'ي': [0.3, 0.35],
};

function guide(W, H, F, fs, b) {
  const y = k => f2(b - k * fs);
  return `<line x1="1" x2="${W - 1}" y1="${y(F.asc)}" y2="${y(F.asc)}" stroke="#E2E8F0" stroke-width=".3" stroke-dasharray="1.4 1.4"/>
    <line x1="1" x2="${W - 1}" y1="${y(F.mid)}" y2="${y(F.mid)}" stroke="#FBCFE8" stroke-width=".3" stroke-dasharray="1 1.2"/>
    <line x1="1" x2="${W - 1}" y1="${f2(b)}" y2="${f2(b)}" stroke="#94A3B8" stroke-width=".4"/>
    <line x1="1" x2="${W - 1}" y1="${y(-F.desc)}" y2="${y(-F.desc)}" stroke="#E2E8F0" stroke-width=".3" stroke-dasharray="1.4 1.4"/>`;
}
const dot = (x, y, r) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="#16A34A" stroke="#fff" stroke-width="${f2(r * 0.3)}"/>`;

// صفّ حرف (أو شكل حرف) يتكرّر في خانات: seq = سلسلة رموز M/T/L/_ لكلّ خانة
// mode: model (كلّه نموذج) | trace (نموذج ثمّ رماديّ) | fade (نموذج، رماديّ، أفتح، ثمّ فراغ) | alone (نموذج ثمّ فراغ) | blank
function glyphRow(ch, { W = 172, H = 24, font = 'naskh', mode = 'trace', uw, gap = 0.3, adv, startDot = true } = {}) {
  const F = FONT[font], fs = H / (F.top + F.bot), b = F.top * fs;
  const a = adv || (F.m[ch] ? F.m[ch][0] : (ch.length > 1 ? 0.45 * ch.length : 0.7));
  const w = uw || (a + gap) * fs;
  const n = Math.max(1, Math.floor((W - 4) / w));
  const seq = { model: 'M'.repeat(n), trace: 'M' + 'T'.repeat(n - 1), fade: ('MTL' + '_'.repeat(n)).slice(0, n), alone: ('M' + '_'.repeat(n)).slice(0, n), blank: '_'.repeat(n) }[mode] || mode;
  const st = font === 'naskh' && startDot ? START[ch] : null;
  let body = '';
  for (let i = 0; i < n; i++) {
    const cx = W - 2 - w / 2 - i * w, k = seq[i] || '_';
    if (k !== '_') body += `<text x="${f2(cx)}" y="${f2(b)}" font-family="${F.fam}" font-size="${f2(fs)}" text-anchor="middle" fill="${COL[k]}">${ch}</text>`;
    if (st && (k === 'T' || k === '_' || (k === 'M' && i === 0))) body += dot(cx + st[0] * fs, b - st[1] * fs, Math.max(0.9, fs * 0.045));
  }
  return `<svg class="lr" viewBox="0 0 ${W} ${H}" style="width:100%;height:${H}mm;display:block" preserveAspectRatio="xMidYMid meet">${guide(W, H, F, fs, b)}${body}</svg>`;
}

// صفّ كلمة أو جملة: نموذج في اليمين ثمّ نسخ رماديّة؛ تُحذف النسخ التي لا تتّسع عند العرض (FIT_ROWS_JS)
// mode: trace (M T T T…) | fade (M T L) | alone (M) | blank | tonly (T فقط: للتتبّع على السطر كلّه)
function textRow(txt, { W = 172, H = 20, font = 'naskh', mode = 'trace', sep = 3 } = {}) {
  const F = FONT[font], fs = H / (F.top + F.bot), b = F.top * fs;
  const seq = { model: 'M', trace: 'MTTTTTT', fade: 'MTL', alone: 'M', blank: '', tonly: 'T', tl: 'TL', copies: 'MMMMMM' }[mode] ?? mode;
  const sp = ' '.repeat(sep);
  const ts = [...seq].map((k, i) => `<tspan fill="${COL[k]}">${i ? sp : ''}${txt}</tspan>`).join('');
  return `<svg class="lr tr-row" viewBox="0 0 ${W} ${H}" style="width:100%;height:${H}mm;display:block" preserveAspectRatio="xMidYMid meet">${guide(W, H, F, fs, b)}${ts ? `<text x="${W - 2}" y="${f2(b)}" font-family="${F.fam}" font-size="${f2(fs)}" direction="rtl" text-anchor="start" style="white-space:pre">${ts}</text>` : ''}</svg>`;
}

// حرف كبير مفرّغ للإصبع (حدّ متقطّع) مع نقطة بداية
function bigLetter(ch, { W = 80, H = 80, font = 'naskh', fill = '#FEF3C7', stroke = '#F59E0B', solid = false } = {}) {
  const F = FONT[font], fs = H / (F.top + F.bot), b = F.top * fs, st = font === 'naskh' ? START[ch] : null;
  return `<svg viewBox="0 0 ${W} ${H}" style="width:${W}mm;height:${H}mm;flex:none">${guide(W, H, F, fs, b)}
    <text x="${W / 2}" y="${f2(b)}" font-family="${F.fam}" font-size="${f2(fs)}" text-anchor="middle" fill="${solid ? COL.M : fill}" ${solid ? '' : `stroke="${stroke}" stroke-width="${f2(fs * 0.012)}" stroke-dasharray="${f2(fs * 0.03)} ${f2(fs * 0.02)}" stroke-linejoin="round"`}>${ch}</text>
    ${st ? dot(W / 2 + st[0] * fs, b - st[1] * fs, fs * 0.04) : ''}</svg>`;
}

// تلوين حرف داخل كلمة (لكلّ مواضع ظهوره)
// (مع وصلة صفريّة ZWJ حتّى لا ينقطع اتّصال الحروف عند تغيير اللون)
const NOLEFT = 'اأإآدذرزوؤةءى ';
const isAr = x => /[\u0621-\u064A]/.test(x);
const hlw = (word, ch, c = '#DC2626') => {
  const a = [...word]; const base = i => { let j = i; while (j >= 0 && /[\u064B-\u0652]/.test(a[j])) j--; return a[j]; };
  return a.map((x, i) => {
    if (!ch.includes(x)) return x;
    const prev = base(i - 1), next = a.slice(i + 1).find(y => !/[\u064B-\u0652]/.test(y));
    const zb = prev && isAr(prev) && !NOLEFT.includes(prev) ? '\u200d' : '', za = next && isAr(next) && !NOLEFT.includes(x) ? '\u200d' : '';
    return `${zb}<span style="color:${c}">${zb}${x}${za}</span>${za}`;
  }).join('');
};

// بعد العرض: حذف النسخ التي تخرج عن يسار الصفّ، وتصغير النموذج إن كان أطول من الصفّ
const FIT_ROWS_JS = `<script>(function(){
  document.querySelectorAll('svg.tr-row text').forEach(t=>{
    const W=t.ownerSVGElement.viewBox.baseVal.width;
    let ts=[...t.querySelectorAll('tspan')];
    while(ts.length>1&&t.getBBox().x<1){ts.pop().remove();}
    let fsz=parseFloat(t.getAttribute('font-size'));
    while(t.getBBox().x<1&&fsz>3){fsz*=0.95;t.setAttribute('font-size',fsz);}
  });
})();</script>`;

function makeL(LV, GOALS) {
  const K = makeKit(LV, GOALS, SERIES);
  return { K, P: K.P, H: K.H, glyphRow, textRow, bigLetter, hlw, pic, hd, MT, sami: MT.sami, tag: (u, s) => `U${u}|S${s}`, FIT_ROWS_JS, FACES, FONT, START, COL };
}

module.exports = { makeL, glyphRow, textRow, bigLetter, hlw, FACES, FONT, START, COL, FIT_ROWS_JS, SERIES, M };
