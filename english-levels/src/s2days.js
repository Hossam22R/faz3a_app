// المحطّة الثانية: اليوم ٣ «Let's Read» (أصوات + دمج + تصنيف + نصّ قراءة وفهم) واليوم ٤ «Let's Write» (كلمات + جمل + ترتيب + فقرة)
const K = require('./s1kit');
const { P, H, ins, insReset, sb, hw, spic, D } = K;
const { shuffle } = require('../../arabic-reading-levels/src/common');
const { U } = D;

const box = (inner, st = '') => `<div class="bx" style="${st}">${inner}</div>`;
const tick = '<span style="width:7mm;height:7mm;border:.5mm solid #94A3B8;border-radius:1.5mm;flex:none;background:#fff"></span>';

// تصنيف كلمات «sort» إلى أعمدة النمط
const OO_LONG = ['soon', 'boot', 'pool', 'cool', 'moon', 'zoo', 'food', 'room', 'spoon'];
function sortCols(Uu) {
  const L = Uu.ph.l;
  if (Uu.ph.col) return { cols: L, of: w => Uu.ph.col[w] };
  if (L.length === 1 && L[0] === 'oo') return { cols: ['oo (moon)', 'oo (book)'], of: w => (OO_LONG.includes(w) ? 0 : 1) };
  if (L.some(l => l.includes('_e'))) { const v = L.map(l => l[0]); return { cols: [`short ${v.join(' / ')}`, L.join(' / ')], of: w => (/[aeiou][^aeiou]e$/.test(w) ? 1 : 0) }; }
  if (L[0] === 'a' && L.length === 5) return { cols: L, of: w => L.findIndex(v => w[1] === v) };
  // أنماط حرفيّة: أوّل نمط يظهر في الكلمة
  return { cols: L, of: w => { const i = L.findIndex(l => w.includes(l)); return i < 0 ? 0 : i; } };
}
const SC = { a: 'short a', e: 'short e', i: 'short i', o: 'short o', u: 'short u' };

function day3(u) {
  const Uu = U[u - 1], ph = Uu.ph; insReset();
  const S = sortCols(Uu);
  const i1 = ins(`Sound focus: ${ph.name}`, 'أستمع وأقول الصوت ثمّ أقرأ الكلمات');
  const focus = `<div class="bx tint" style="flex:none;flex-direction:row;align-items:center;gap:4mm;padding:2mm 4mm">
      <div style="display:flex;gap:2.5mm;flex:none">${ph.l.map(l => `<span class="en-t" style="font-size:${ph.l.length > 4 ? 22 : 30}pt;line-height:1;color:var(--uc);background:#fff;border:.6mm solid var(--uc);border-radius:3mm;padding:1mm 2.6mm">${l}</span>`).join('')}</div>
      <div style="display:flex;flex-wrap:wrap;gap:1.6mm 4mm;flex:1;justify-content:center">${ph.key.map(w => sb(w, 17)).join('')}</div></div>
    <div class="ar-i" style="display:block;flex:none;font-size:10pt;color:#334155;font-weight:700">🔊 ${ph.tip}</div>`;
  const i2 = ins('Read the words.', 'أقرأ الكلمات: أقول الأصوات ثمّ أدمجها');
  const blend = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2mm;flex:none">${ph.blend.map(w => `<div class="card" style="padding:1.2mm 1mm">${sb(w, 17)}</div>`).join('')}</div>`;
  const i3 = ins('Read and sort.', 'أقرأ الكلمة وأكتبها في عمودها');
  const sorted = `<div class="bx" style="flex:none;gap:1.4mm;padding:1.6mm 3mm">
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1mm 5mm;font-family:Andika;font-weight:700;font-size:14pt">${shuffle(ph.sort, u).join('<span style="color:#CBD5E1"> • </span>')}</div>
      <div style="display:grid;grid-template-columns:repeat(${S.cols.length},1fr);gap:2mm">${S.cols.map(cn => `<div style="border:.5mm solid var(--uc);border-radius:2.5mm;overflow:hidden"><div style="background:var(--uc);color:#fff;text-align:center;font-family:Fredoka;font-weight:700;font-size:12pt">${SC[cn] || cn}</div><div style="height:${S.cols.length > 3 ? 15 : 13}mm;background:repeating-linear-gradient(to bottom,#fff 0,#fff 6.4mm,#E2E8F0 6.4mm,#E2E8F0 6.7mm)"></div></div>`).join('')}</div></div>`;
  const i4 = ins('Read and tick ✓ or cross ✗.', 'أقرأ النصّ ثمّ أضع ✓ للجملة الصحيحة و✗ للخاطئة');
  const R = Uu.read;
  const reading = `<div style="display:flex;gap:3mm;flex:1;min-height:0">
      <div class="bx" style="flex:1.15;justify-content:center;gap:1mm;padding:2mm 3.5mm;border-color:var(--uc)"><div style="font-family:Fredoka;font-weight:700;font-size:14pt;color:var(--uc);text-align:center">${R.title}</div>
        <div style="font-family:Andika;font-weight:700;font-size:13.2pt;line-height:1.5">${R.text.join(' ')}</div>
        <div style="display:flex;flex-wrap:wrap;gap:1.4mm;align-items:center;margin-top:1mm"><span class="ar-i" style="font-size:9pt;color:#64748B">كلمات أحفظها:</span>${Uu.sight.map(w => `<span style="font-family:Andika;font-weight:700;font-size:11pt;background:#FEF3C7;border-radius:2mm;padding:0 2mm">${w}</span>`).join('')}</div></div>
      <div class="bx" style="flex:1;justify-content:space-around;padding:2mm 3mm">${R.q.map(([s], i) => `<div style="display:flex;align-items:center;gap:2mm"><b style="font-family:Fredoka;color:var(--uc)">${i + 1}</b><span style="font-family:Andika;font-weight:700;font-size:12pt;flex:1;line-height:1.25">${s}</span>${tick}</div>`).join('')}</div></div>`;
  return P(`${H(u, 3)}${i1}${focus}${i2}${blend}${i3}${sorted}${i4}${reading}`, { u });
}

// ترتيب كلمات جملة: تُخلط الكلمات بلا علامة الترقيم
const jumble = (s, seed) => { const ws = s.replace(/[.!?]$/, '').split(' '); let o = shuffle(ws, seed); if (o.join(' ') === ws.join(' ')) o = [...ws].reverse(); return o; };
const blank = '<span class="wl" style="min-width:30mm"></span>';
const line = (h = 10) => `<div style="height:${h}mm;border-bottom:.45mm solid #475569;flex:1"></div>`;
function day4(u) {
  const Uu = U[u - 1]; insReset();
  const ws = Uu.words.map(w => w[0]);
  const i1 = ins('Trace and write the words.', 'أتتبّع الكلمات ثمّ أكتبها');
  // من المحطّة الرابعة العبارات أطول: نتتبّع الكلمات الأربع التي ليست في تمرين «أكمل» (سطر واحد في الوحدة ١٦ لتتّسع الفقرة)
  let rl = [ws.slice(0, 4), ws.slice(4, 8)];
  if (K.ST >= 4) { const o = [1, 3, 5, 7].map(k => ws[k]); rl = u === 16 ? [o.slice(0, 2)] : [o.slice(0, 2), o.slice(2, 4)]; }
  const rows = `<div class="bx" style="flex:none;gap:0">${rl.map(r => hw(r.join('  '))).join('')}</div>`;
  const i2 = ins('Look and complete.', 'أنظر إلى الصورة وأكمل الجملة بكلمة من البنك');
  const picks = [0, 2, 4, 6].map(k => Uu.words[k]);
  const fr = (k) => Uu.write[k % 2].replace('____', blank);
  const comp = `<div class="bx tint" style="flex:none;flex-direction:row;flex-wrap:wrap;gap:1mm 5mm;justify-content:center;font-family:Andika;font-weight:700;font-size:13pt;padding:1.4mm 3mm">${shuffle(picks.map(w => w[0]), u).join('<span style="color:#94A3B8"> • </span>')}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.4mm;flex:none">${picks.map((w, k) => `<div class="bx" style="flex-direction:row;align-items:center;gap:2mm;height:21mm;padding:1.4mm 2.4mm"><div style="width:19mm;height:100%;flex:none">${spic(w[1])}</div><div style="font-family:Andika;font-weight:700;font-size:13pt;flex:1;line-height:1.3">${fr(k)}</div></div>`).join('')}</div>`;
  const i3 = ins('Put the words in order. Write the sentence.', 'أرتّب الكلمات لأكوّن جملة وأكتبها');
  const js = [Uu.read.text[1], Uu.read.text[3]].map((s, k) => `<div style="display:flex;flex-direction:column;gap:.6mm"><div style="display:flex;flex-wrap:wrap;gap:1.6mm">${jumble(s, u * 3 + k).map(w => `<span style="font-family:Andika;font-weight:700;font-size:12.5pt;border:.45mm solid var(--uc);border-radius:2mm;padding:0 2mm;background:#fff">${w}</span>`).join('')}</div>${line(9)}</div>`).join('');
  const order = box(js, 'flex:none;gap:1mm;padding:1.6mm 3mm');
  const i4 = ins('Write about you.', 'أكتب عن نفسي بجمل كاملة');
  const my = `<div class="bx" style="flex:1;justify-content:space-around;gap:0;padding:1.6mm 3mm">${Uu.my.slice(0, u === 16 ? 5 : 3).map(t => `<div style="display:flex;align-items:flex-end;gap:2mm"><span style="font-family:Andika;font-weight:700;font-size:14pt;white-space:nowrap;padding-bottom:1.5mm">${t}</span>${line(u === 16 ? 9 : 11)}</div>`).join('')}</div>`;
  return P(`${H(u, 4)}${i1}${rows}${i2}${comp}${i3}${order}${i4}${my}`, { u });
}

module.exports = { day3, day4, sortCols, jumble };
