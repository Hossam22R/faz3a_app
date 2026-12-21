const { chromium } = require('playwright');
const fmt = n => n.toLocaleString('en-US');
// كل فاتورة: رقم وتاريخ ومواد ومبلغ كتابة وأسطر حساب إضافية تحت المجموع
const INV = [
  { no: 193, date: '2026 / 12 / 12', items: [
      ['تالين قدح', 'كرتون', 88, 29000],
      ['حفاظات صفا الأردنية', 'بالة', 60, 14000],
    ], total: 3392000, words: 'ثلاثة ملايين وثلاثمئة واثنان وتسعون ألف دينار عراقي فقط لا غير',
    extra: [['الواصل', 4500000], ['رصيد للزبون', 1108000, 'g']] },
  { no: 194, date: '2026 / 12 / 21', items: [
      ['تالين قدح', 'كرتون', 50, 29000],
      ['كابتشينو ماكس 12×20', 'كرتون', 35, 49000],
      ['شاي كرك ظرف', 'كرتون', 10, 49000],
      ['ماكس حبيبات', 'كرتون', 20, 93000],
    ], total: 5515000, words: 'خمسة ملايين وخمسمئة وخمسة عشر ألف دينار عراقي فقط لا غير',
    extra: [['رصيد سابق للزبون', -1108000], ['الباقي المطلوب', 4407000, 'g']] },
];
const build = ({ no, date, items, total: T, words, extra }) => {
const total = items.reduce((s, i) => s + i[2] * i[3], 0);
if (total !== T) throw 'total mismatch ' + no + ' ' + total;
const last = extra[extra.length - 1][1], chk = extra.reduce((s, e, i) => i < extra.length - 1 ? s + (e[0] === 'الواصل' ? -e[1] : e[1]) : s, total);
if (Math.abs(chk) !== Math.abs(last)) throw 'balance mismatch ' + no;
const rows = items.map((it, k) => `<tr><td>${k + 1}</td><td class="nm">${it[0]}</td><td>${it[1]}</td><td>${fmt(it[2])}</td><td>${fmt(it[3])}</td><td class="b">${fmt(it[2] * it[3])}</td></tr>`).join('')
  + Array(Math.max(0, 6 - items.length)).fill('<tr class="em"><td></td><td></td><td></td><td></td><td></td><td></td></tr>').join('');
const ex = extra.map(e => `<div class="${e[2] || ''}"><span>${e[0]}</span><span style="direction:ltr">${e[1] < 0 ? '- ' : ''}${fmt(Math.abs(e[1]))}</span></div>`).join('');
return `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Cairo;color:#000;width:210mm;height:297mm;padding:12mm 13mm;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:stretch;border:.7mm solid #000;border-radius:4mm;overflow:hidden}
.brand{padding:5mm 7mm;flex:1}
.brand h1{font-size:30pt;font-weight:900;line-height:1.1;letter-spacing:.3mm}
.brand .sub{font-size:11pt;font-weight:600;color:#333}
.brand .ph{margin-top:2mm;font-size:12pt;font-weight:700}
.brand .ph b{direction:ltr;unicode-bidi:isolate;font-size:13pt;letter-spacing:.4mm}
.tag{background:#000;color:#fff;width:58mm;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:4mm}
.tag .t{font-size:24pt;font-weight:900;line-height:1.1}
.tag .n{font-size:12pt;font-weight:700;margin-top:1mm}
.meta{display:grid;grid-template-columns:1.6fr 1fr;gap:4mm;margin-top:6mm}
.box{border:.4mm solid #000;border-radius:3mm;padding:3mm 5mm;font-size:12pt}
.box .l{font-size:10pt;font-weight:600;color:#444}
.box .v{font-size:14pt;font-weight:800}
table{width:100%;border-collapse:collapse;margin-top:6mm;font-size:12.5pt}
th{background:#000;color:#fff;font-weight:700;padding:2.5mm 2mm;border:.4mm solid #000}
td{border:.35mm solid #000;padding:2.6mm 2mm;text-align:center;font-weight:600;height:11mm}
td.nm{text-align:right;padding-right:4mm;font-weight:700}
td.b{font-weight:800}
tr:nth-child(even) td{background:#f0f0f0}
.tot{display:flex;margin-top:5mm;gap:4mm;align-items:stretch}
.words{flex:1;border:.4mm dashed #000;border-radius:3mm;padding:3mm 5mm;font-size:12pt}
.words b{font-size:13pt}
.sum{width:78mm;border:.7mm solid #000;border-radius:3mm;overflow:hidden}
.sum div{display:flex;justify-content:space-between;padding:2.5mm 4mm;font-size:12pt;font-weight:700}
.sum .t{font-size:13pt;font-weight:900;border-bottom:.4mm solid #000}.sum .g{background:#000;color:#fff;font-size:15pt;font-weight:900}
.pay{display:flex;gap:8mm;margin-top:5mm;font-size:13pt;font-weight:700;align-items:center}
.ck{display:inline-flex;align-items:center;gap:2mm}
.ck i{width:6mm;height:6mm;border:.5mm solid #000;border-radius:1mm;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:12pt;font-weight:900}
.ck.on i{background:#000;color:#fff}
.sig{display:flex;justify-content:space-between;margin-top:auto;padding:0 8mm 4mm}
.sig div{width:62mm;text-align:center;font-size:12pt;font-weight:700}
.sig div span{display:block;border-top:.4mm dotted #000;margin-top:16mm;padding-top:1.5mm}
.foot{text-align:center;font-size:10pt;font-weight:600;border-top:.4mm solid #000;padding-top:2.5mm}
</style></head><body>
<div class="top">
  <div class="brand"><h1>مخزن بيبي لايف</h1>
  <div class="ph">قسم المبيعات: <b>07706333841</b></div></div>
  <div class="tag"><div class="t">فاتورة بيع</div><div class="n">رقم: ${no}</div></div>
</div>
<div class="meta">
  <div class="box"><div class="l">اسم الزبون</div><div class="v">محلات الأخوين – قرب الملعب</div></div>
  <div class="box"><div class="l">التاريخ</div><div class="v" style="direction:ltr;text-align:right">${date}</div></div>
</div>
<table><thead><tr><th style="width:9mm">ت</th><th>المادة</th><th style="width:20mm">الوحدة</th><th style="width:20mm">العدد</th><th style="width:28mm">السعر</th><th style="width:34mm">المبلغ</th></tr></thead><tbody>${rows}</tbody></table>
<div class="tot">
  <div class="words">المبلغ كتابةً:<br><b>${words}</b></div>
  <div class="sum"><div><span>عدد المواد</span><span>${items.length}</span></div><div class="t"><span>المجموع الكلي</span><span>${fmt(total)}</span></div>${ex}</div>
</div>
<div class="pay">طريقة الدفع: <span class="ck"><i></i>نقد</span><span class="ck"><i></i>آجل</span><span style="margin-right:auto;font-size:11pt;font-weight:600">المبالغ بالدينار العراقي</span></div>
<div class="sig"><div><span>توقيع المستلم</span></div><div><span>توقيع البائع والختم</span></div></div>
<div class="foot">شكراً لتعاملكم معنا · مخزن بيبي لايف</div>
</body></html>`; };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const inv of INV) {
    await p.setViewportSize({ width: 794, height: 1123 });
    await p.setContent(build(inv), { waitUntil: 'networkidle' });
    if (await p.evaluate(() => document.body.scrollHeight > document.body.clientHeight + 1)) throw 'overflow ' + inv.no;
    await p.pdf({ path: `invoice-${inv.no}.pdf`, width: '210mm', height: '297mm', printBackground: true });
    await p.screenshot({ path: `invoice-${inv.no}.png`, fullPage: true });
    console.log('ok', inv.no);
  }
  await b.close();
})();
