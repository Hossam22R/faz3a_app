// دليل المعلّم للأسبوع الأوّل — المحطّات الستّ في ملفّ واحد لتدريب الملاك
// الغلاف + خطّة التدريب + صفحة «الأسبوع في لمحة» لكلّ محطّة، ثمّ تُدمج معها صفحات الأدلّة الجاهزة:
// الصفحات العامّة (من دليل المحطّة ٢) + حصص الوحدة ١ (ص ١٢–١٦) من دليل كلّ محطّة
// التشغيل: node english-levels/src/week1-pack.js → english-levels/output/week1/
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { chromium } = require('playwright');
const OUTD = path.join(__dirname, '../output');
const OUT = path.join(OUTD, 'week1');
fs.mkdirSync(OUT, { recursive: true });
const hd = x => String(x).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const E = (t, sz) => `<span class="en" dir="ltr"${sz ? ` style="font-size:${sz}pt"` : ''}>${t}</span>`;
const S = [1, 2, 3, 4, 5, 6].map(i => { const D = require(`./s${i}data`); return { i, M: D.META, u: D.U[0] }; });
const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];
const AX = st => [["Let's Learn", 'الكلمات والأنشودة'], ["Let's Talk", 'الحوار والنمط'], [st === 1 ? "Let's Sound" : "Let's Read", st === 1 ? 'الأصوات والدمج' : 'الأصوات والقراءة'], ["Let's Write", 'الكتابة'], ["Let's Play", 'اللعب والتقييم الذاتيّ']];

const CSS = `@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Cairo;color:#0f172a}
.pg{width:210mm;height:297mm;padding:11mm 13mm 14mm;display:flex;flex-direction:column;gap:2.6mm;page-break-after:always;position:relative;overflow:hidden}
.en{font-family:Fredoka;font-weight:600;unicode-bidi:isolate}
h1{margin:0;font-weight:900}h2{margin:0;font-weight:900;font-size:17pt}
.box{border:.5mm solid #CBD5E1;border-radius:4mm;padding:1.8mm 3.5mm;font-size:9.8pt;line-height:1.5}
.box h3{margin:0 0 1mm;font-size:12pt;font-weight:900;color:var(--c)}
ul{margin:0;padding-inline-start:5mm}li{margin:.4mm 0}
table{width:100%;border-collapse:collapse;font-size:9.4pt}th,td{border:.35mm solid #CBD5E1;padding:.9mm 2mm;vertical-align:middle}
th{background:#F1F5F9;font-weight:900}
.foot{position:absolute;bottom:5mm;left:14mm;right:14mm;display:flex;justify-content:space-between;font-size:8.5pt;color:#64748B;font-weight:700}
.chip{display:inline-block;color:#fff;border-radius:3mm;padding:.3mm 3mm;font-weight:800}`;
const foot = `<div class="foot"><span>مدارس براعم كربلاء الأهليّة · English Stations</span><span>دليل الأسبوع الأوّل · نسخة تدريب الملاك</span></div>`;

function cover() {
  return `<section class="pg" style="justify-content:center;align-items:center;text-align:center;gap:7mm;background:linear-gradient(#fff,#EEF2FF)">
  <div style="font-weight:900;font-size:16pt;color:#B45309;border:.6mm solid #B45309;border-radius:6mm;padding:.5mm 8mm">مدارس براعم كربلاء الأهليّة</div>
  <h1 style="font-size:42pt;color:#1E3A8A;line-height:1.25">دليل المعلّم<br><span style="font-size:28pt">الأسبوع الأوّل</span></h1>
  ${E('English Stations · Week 1', 24)}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm;width:150mm">${S.map(s => `<div style="background:${s.M.col};color:#fff;border-radius:4mm;padding:2.5mm;font-weight:900;font-size:13pt">المحطّة ${s.M.ord}<br>${E(s.M.title, 12)}<br><span style="font-size:10pt;font-weight:700">الوحدة ١: ${E(s.u.t, 10)} · ${s.u.ar}</span></div>`).join('')}</div>
  <div style="background:#1E3A8A;color:#fff;border-radius:5mm;padding:1.5mm 10mm;font-weight:900;font-size:15pt">نسخة تدريب الملاك · ٥ حصص لكلّ محطّة</div>
  <div style="font-weight:800;color:#475569">إعداد: حسام الجنابي · مدير المدرسة</div></section>`;
}

function plan() {
  return `<section class="pg" style="--c:#1E3A8A">
  <h2 style="color:#1E3A8A">كيف نستعمل هذا الملفّ؟</h2>
  <div class="box"><h3>محتوى الملفّ</h3><ul>
    <li><b>الصفحات العامّة</b> (يقرؤها كلّ المعلّمين): كلمة إلى المعلّم، فلسفة البرنامج، الحصّة الثابتة ٤٠ دقيقة، قبل الحصّة الأولى، لغة الصفّ، أخطاء اللفظ عند التلميذ العراقيّ، بنك الألعاب، التقييم وسجلّ الصفّ.</li>
    <li><b>قسم لكلّ محطّة</b>: صفحة «الأسبوع في لمحة» ثمّ خمس حصص (الأحد–الخميس) بالدقيقة، مع ما يقوله المعلّم حرفيّاً ومفاتيح الإجابة.</li>
    <li>أرقام الصفحات في التذييل هي أرقامها في الدليل الكامل للمحطّة، فلا تعتمد عليها في هذا الملفّ.</li></ul></div>
  <div class="box"><h3>خطّة جلسة التدريب (نحو ٩٠ دقيقة)</h3><table>
    <tr><th style="width:22mm">الوقت</th><th>النشاط</th></tr>
    <tr><td>١٥ د</td><td>عرض فلسفة البرنامج والحصّة الثابتة: الخطوات نفسها كلّ يوم.</td></tr>
    <tr><td>١٥ د</td><td>لغة الصفّ: يردّد الملاك العبارات معاً بصوت مسموع.</td></tr>
    <tr><td>١٥ د</td><td>دليل اللفظ: الأصوات التي يخطئ فيها التلميذ العراقيّ (p/b، v/f، th…).</td></tr>
    <tr><td>٣٠ د</td><td>كلّ معلّم يقرأ قسم محطّته، ويحضّر حصّة الأحد، ثمّ يقدّم ٥ دقائق منها أمام زملائه.</td></tr>
    <tr><td>١٥ د</td><td>أسئلة، وتوزيع المحطّات والشعب، والاتّفاق على سجلّ الصفّ.</td></tr></table></div>
  <div class="box"><h3>الأسبوع الأوّل في كلّ المحطّات</h3><table>
    <tr><th>المحطّة</th><th>الوحدة ١</th><th>نمط المحادثة</th><th>الأصوات</th></tr>
    ${S.map(s => `<tr><td style="font-weight:900;color:${s.M.col}">${s.M.ord}</td><td>${E(s.u.t, 10)}<br><span style="font-size:9pt;color:#64748B">${s.u.ar} · ${hd(s.u.words.length)} كلمات</span></td><td dir="ltr" style="text-align:left">${E(s.u.pat.q, 9.5)}<br>${E(s.u.pat.a, 9.5)}</td><td dir="ltr" style="text-align:center">${E(s.i === 1 ? s.u.sounds.map(x => x.l).join(' ') : s.u.ph.l.join(' · '), 10)}</td></tr>`).join('')}</table></div>
  <div class="box" style="--c:#B45309"><h3>ثلاث قواعد قبل أوّل حصّة</h3><ul>
    <li>حضّر الحصّة قبل يوم، وقل الجمل الإنكليزيّة بصوت مسموع ثلاث مرّات.</li>
    <li>تأكّد من لفظ كلمات الوحدة في قاموس ناطق قبل الحصّة.</li>
    <li>التزم بالوقت، ولا تحذف المحادثة مهما ضاق الوقت.</li></ul></div>
  ${foot}</section>`;
}

function divider(s) {
  const { M, u, i } = s;
  const snd = i === 1 ? u.sounds.map(x => `<li>${E(x.l, 12)}: ${x.tip}</li>`).join('') : `<li>${E(u.ph.name, 11)}: ${u.ph.tip}</li>${u.ph.key ? `<li>كلمات مفتاحيّة: ${E(u.ph.key.join(', '), 10.5)}</li>` : ''}`;
  return `<section class="pg" style="--c:${M.col}">
  <div style="background:${M.col};color:#fff;border-radius:6mm;padding:3mm 7mm;display:flex;justify-content:space-between;align-items:center">
    <div><div style="font-size:13pt;font-weight:800">الأسبوع الأوّل · الحصص ١–٥</div><h1 style="font-size:26pt;line-height:1.3">المحطّة ${M.ord}</h1>${E(M.title, 18)}</div>
    <div style="text-align:center;background:#fff;color:${M.col};border-radius:4mm;padding:3mm 6mm"><div style="font-weight:800">الوحدة ١</div>${E(u.t, 20)}<div style="font-weight:800">${u.ar}</div></div></div>
  <div class="box"><h3>كلمات الأسبوع</h3><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1.5mm">${u.words.map(w => `<div style="border:.35mm solid #E2E8F0;border-radius:2.5mm;padding:1mm;text-align:center">${E(w[0], 11)}<br><span style="font-size:9pt;color:#475569">${w[2]}</span></div>`).join('')}</div></div>
  <div class="box"><h3>نمط المحادثة</h3><div dir="ltr" style="text-align:left">${E(u.pat.q, 12)}<br>${E(u.pat.a, 12)}</div><div style="font-size:9.5pt;color:#475569">${u.pat.ar}</div>
    <div dir="ltr" style="text-align:left;margin-top:1mm;color:#334155">${u.pat.ex.map(x => E(x, 10.5)).join('<br>')}</div></div>
  <div class="box"><h3>أصوات الأسبوع</h3><ul>${snd}</ul></div>
  <div class="box"><h3>توزيع الحصص</h3><table><tr><th>اليوم</th><th>المحور</th><th>أنجزت ✓</th><th>ملاحظة</th></tr>
    ${AX(i).map((a, k) => `<tr><td style="font-weight:800">${DAYS[k]}</td><td>${E(a[0], 10)} · ${a[1]}</td><td style="width:18mm;height:8mm"></td><td style="width:55mm"></td></tr>`).join('')}</table></div>
  <div class="box" style="--c:#B45309"><h3>تجهيز قبل الأحد</h3><ul>
    <li>بطاقات مصوّرة لكلمات الوحدة (أو عرضها على التلفاز من كتاب التلميذ).</li>
    <li>كتاب التلميذ لكلّ تلميذ، وسجلّ الصفّ (صفحة «التقييم وسجلّ الصفّ»).</li>
    <li>حفظ أنشودة الوحدة وقراءة الحصص الخمس التالية قبل بدء الأسبوع.</li></ul></div>
  ${foot}</section>`;
}

(async () => {
  const pages = [cover(), plan(), ...S.map(divider)];
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Fredoka:wght@500;600&display=swap" rel="stylesheet"><style>${CSS}</style></head><body>${pages.join('')}</body></html>`;
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.pg')].map((pg, i) => pg.scrollHeight > pg.clientHeight + 1 ? i + 1 : 0).filter(Boolean));
  if (over.length) console.log('OVERFLOW', over);
  await p.pdf({ path: path.join(OUT, 'new.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
  const n = path.join(OUT, 'new.pdf');
  const one = (f, k) => { const o = path.join(OUT, `p-${path.basename(f, '.pdf')}-${k}.pdf`); execSync(`pdfseparate -f ${k} -l ${k} '${f}' '${o}'`); return o; };
  const g = i => path.join(OUTD, `station${i}-teacher-guide.pdf`);
  const parts = [one(n, 1), one(n, 2), ...[2, 3, 4, 5, 6, 7, 10, 11].map(k => one(g(2), k))];
  S.forEach((s, j) => parts.push(one(n, 3 + j), ...[12, 13, 14, 15, 16].map(k => one(g(s.i), k))));
  const fin = path.join(OUT, 'دليل المعلم - الأسبوع الأول - المحطات الست.pdf');
  execSync(`pdfunite ${parts.map(x => `'${x}'`).join(' ')} '${fin}'`);
  parts.concat(n).forEach(f => fs.unlinkSync(f));
  console.log(execSync(`pdfinfo '${fin}' | grep Pages`).toString());
})();
