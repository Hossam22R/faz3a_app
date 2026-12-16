// أغلفة المحطّة الأولى (كتاب التلميذ + دليل المعلّم): الغلاف الرسميّ ذو الإطار الذهبيّ نفسه في «أقرأ بثقة»، مُعاد التلوين
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { chromium } = require('playwright');
const AR = path.resolve(__dirname, '../../arabic-reading-levels');
const { CSS, hd } = require(AR + '/src/common');
const K = require('./s1kit');
const ST = K.ST, M = K.D.META;
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'output'), TMP = path.join(ROOT, 'build');
// ألوان الأغلفة: ١ أحمر، ٢ أزرق، ٣ أخضر، ٤ فيروزي، ٥ برتقالي، ٦ بنّي — [الدرجة، التشبّع، الإضاءة]
const TONE = { 1: [355, 1.4, 1.6], 2: [220, 1.2, 1.3], 3: [140, 1.2, 1.3], 4: [182, 1.3, 1.45], 5: [28, 1.6, 1.9], 6: [28, 0.75, 1.15] }[ST], DARK = '2,33,43';
const GOLD = '#E9C46A', CREAM = '#F5EBD0';
const FONT = K.CSS.match(/@font-face[^}]+}/g).join('');
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
const orn = w => `<div style="display:flex;align-items:center;justify-content:center;gap:2.5mm"><span style="width:${w}mm;height:.4mm;background:linear-gradient(90deg,transparent,${GOLD})"></span><span style="color:${GOLD};font-size:11pt">✦</span><span style="width:${w}mm;height:.4mm;background:linear-gradient(270deg,transparent,${GOLD})"></span></div>`;
const head = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${CSS}${FONT}@page{size:216mm 303mm;margin:0}
  .pg{width:216mm;height:303mm;position:relative;overflow:hidden;font-family:Cairo;color:${CREAM}}
  .pg>img{position:absolute;inset:0;width:100%;height:100%}
  .a{position:absolute;left:0;right:0;text-align:center}
  .en{font-family:Fredoka;direction:ltr;unicode-bidi:isolate}</style></head><body>`;

const BOOKS2 = {
  student: { feats: ['Speaking · محادثة', 'Reading · قراءة', 'Writing · كتابة', 'Games · ألعاب'],
    blurb: 'المحطّة الثانية تنقل التلميذ من الكلمة إلى الجملة: ٨٠ حصّة في ١٦ وحدة عن مدرسته ويومه ومدينته وعائلته وهواياته، يسأل فيها ويجيب بأنماط أطول، ويقرأ كلمات بحروف متجاورة وحروف علّة طويلة، ويقرأ نصّاً قصيراً كلّ أسبوع ويفهمه، ويكتب جملاً صحيحة وفقرة عن نفسه.',
    tiles: ['١٦ وحدة · ٨٠ حصّة', '١٣٠ كلمة جديدة', 'حوار يوميّ مصوّر', 'أنماط صوتيّة', 'نصّ قراءة أسبوعيّ', 'جمل وفقرات', 'تقييم ذاتيّ أسبوعيّ', '٤ اختبارات وشهادة'] },
  guide: { blurb: 'دليل مكتوب للمعلّم المتخصّص وغير المتخصّص: لكلّ حصّة من الحصص الثمانين صفحة كاملة فيها الهدف والمواد وخطوات الأربعين دقيقة، والجمل الإنكليزيّة التي يقولها المعلّم حرفيّاً، وطريقة تعليم القراءة والنصّ، ومفاتيح الإجابة والأخطاء الشائعة عند التلميذ العراقيّ.',
    tiles: ['٨٠ خطّة حصّة', 'الحصّة الثابتة ٤٠ د', 'لغة الصفّ', 'دليل اللفظ', 'دليل الأنماط', 'بنك الألعاب', 'اختبارات ومفاتيح', 'سجلّ الصفّ'] },
};
const BOOKS3 = {
  student: { blurb: 'المحطّة الثالثة تنقل التلميذ من الجملة إلى الفقرة: ٨٠ حصّة في ١٦ وحدة عن بيته ومدينته وبلده العراق ومشاعره وخططه، يستعمل فيها المضارع والماضي والمستقبل، ويقرأ كلمات بحروف صامتة ولواحق وبوادئ، ويقرأ نصّاً كلّ أسبوع ويفهمه، ويكتب فقرة قصيرة عن نفسه.' },
  guide: {},
};
const BOOKS4 = {
  student: { blurb: 'المحطّة الرابعة تفتح للتلميذ العالم الواسع: ٨٠ حصّة في ١٦ وحدة عن روتينه وصحّته والمهن والطقس والاختراعات والعراق القديم والفضاء وأحلامه، يستعمل فيها الماضي البسيط والمستمرّ و should و must و will و might وصيغة التفضيل، ويقرأ كلمات بلواحق وبوادئ واختصارات، ويقرأ نصّاً كلّ أسبوع ويفهمه، ويكتب فقرة عن مستقبله.' },
  guide: {},
};
const BOOKS5 = {
  student: { blurb: 'المحطّة الخامسة تجعل التلميذ مستكشفاً: ٨٠ حصّة في ١٦ وحدة عن الماضي والحاضر، والجسم والبحار والكوارث، والعلماء المسلمين والتكنولوجيا والمال والسفر، يستعمل فيها used to والمضارع التامّ والمبني للمجهول وجملة الشرط، ويقرأ كلمات بلواحق وبوادئ وحروف صامتة ويعدّ مقاطعها، ويكتب فقرة عن سنته.' },
  guide: {},
};
const BOOKS6 = {
  student: { blurb: 'المحطّة السادسة والأخيرة تُعدّ التلميذ للمدرسة المتوسّطة: ٨٠ حصّة في ١٦ وحدة عن مدينته كربلاء والتجارب العلميّة والبيئات وعجائب العالم والمخترعين والمواهب ومهن المستقبل والإسعافات الأوّليّة، يستعمل فيها جملة الشرط الصفريّة والمبني للمجهول والمضارع التامّ و will و going to والأفعال المركّبة، ويقرأ نصّاً كلّ أسبوع ويكتب فقرة عن نفسه وخططه.' },
  guide: {},
};
const BOOKS = [
  { key: 'student', file: `station${ST}-student`, kind: 'كتاب التلميذ والتمارين', kindEn: "Pupil's Book & Workbook", pages: 88, thumbs: [6, 7, 8],
    feats: ['Speaking · محادثة', 'Phonics · أصوات', 'Writing · كتابة', 'Games · ألعاب'],
    blurb: 'كتاب واحد يجمع الدرس والتمرين: ٨٠ حصّة يوميّة في ١٦ وحدة، يتعلّم فيها التلميذ أن يحيّي ويعرّف بنفسه ويسأل ويجيب، ويتقن أصوات الحروف الإنكليزيّة ويقرأ ويكتب كلماته الأولى، مع معالجة خاصّة لأصوات تصعب على التلميذ العراقيّ (p و v و th و ch).',
    tiles: ['١٦ وحدة · ٨٠ حصّة', 'كلمات بالصور', 'حوار يوميّ مصوّر', 'أصوات ودمج', 'كتابة على الأسطر', 'ألعاب في أزواج', 'تقييم ذاتيّ أسبوعيّ', '٤ اختبارات وشهادة'] },
  { key: 'guide', file: `station${ST}-teacher-guide`, kind: 'دليل المعلّم', kindEn: "Teacher's Guide", pages: 92, thumbs: [4, 12, 13],
    feats: ['خطّة بالدقيقة', 'ما يقوله المعلّم', 'دليل اللفظ', 'مفاتيح الإجابة'],
    blurb: 'دليل مكتوب للمعلّم المتخصّص وغير المتخصّص: لكلّ حصّة من الحصص الثمانين صفحة كاملة فيها الهدف والمواد وخطوات الأربعين دقيقة، والجمل الإنكليزيّة التي يقولها المعلّم حرفيّاً، وتنبيهات اللفظ والأخطاء الشائعة عند التلميذ العراقيّ وطريقة تصحيحها، ومفاتيح الإجابة.',
    tiles: ['٨٠ خطّة حصّة', 'الحصّة الثابتة ٤٠ د', 'لغة الصفّ', 'دليل اللفظ للعراقيّ', 'تشكيل الحروف', 'بنك الألعاب', 'اختبارات ومفاتيح', 'سجلّ الصفّ'] },
];

function front(B) {
  return `${head}<div class="pg"><img src="${img(path.join(TMP, `s${ST}-front.jpg`))}">
  <div class="a" style="top:16mm;font-weight:900;font-size:17pt;color:${GOLD};text-shadow:0 .6mm 2mm rgba(0,0,0,.6)">مدارس براعم كربلاء الأهليّة</div>
  <div class="a" style="top:28mm"><span style="border:.4mm solid ${GOLD};color:${GOLD};border-radius:5mm;padding:.6mm 7mm;font-weight:700;font-size:11.5pt;background:rgba(${DARK},.6)">دورة الانغماس في اللغة الإنكليزيّة · المحطّات</span></div>
  <div style="position:absolute;top:24mm;left:19mm;width:24mm;height:24mm;border-radius:50%;border:.5mm solid ${GOLD};box-shadow:inset 0 0 0 1.2mm rgba(${DARK},1),inset 0 0 0 1.6mm ${GOLD};display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;color:${GOLD}"><b style="font-size:17pt">${hd(B.pages)}</b><span style="font-size:8pt;font-weight:700">صفحة</span></div>
  <div class="a" style="top:162mm">${orn(30)}</div>
  <div class="a en" style="top:167mm;font-weight:700;font-size:54pt;line-height:1.15;color:${GOLD};text-shadow:0 .8mm 0 #8a6a1f,0 2mm 4mm rgba(0,0,0,.5)">English Stations</div>
  <div class="a" style="top:191mm;font-weight:900;font-size:19pt;color:${CREAM}">محطّات الإنكليزيّة</div>
  <div class="a" style="top:203mm"><span style="display:inline-block;border:.5mm solid ${GOLD};outline:.3mm solid ${GOLD};outline-offset:.8mm;color:rgb(${DARK});background:${GOLD};font-weight:900;font-size:18pt;padding:0 10mm;border-radius:1.5mm">المحطّة ${M.ord} · <span class="en">Station ${ST}</span></span></div>
  <div class="a" style="top:217mm;font-weight:700;font-size:15pt;color:${CREAM}"><span class="en" style="font-weight:700">${M.title}</span> · ${B.kind}</div>
  <div class="a" style="top:230mm;display:flex;justify-content:center;gap:2.5mm">${B.feats.map(f => `<span style="border:.35mm solid ${GOLD}99;border-radius:3mm;padding:.4mm 3.5mm;font-size:10.5pt;font-weight:700;color:${CREAM}">${f}</span>`).join('')}</div>
  <div class="a" style="top:241mm;font-size:12.5pt;font-weight:800;color:${GOLD}">إعداد: حسام الجنابي</div>
  <div class="a" style="top:251mm">${orn(22)}</div>
  <div class="a" style="top:256mm;font-weight:900;font-size:13pt;color:${GOLD}">طباعة: مؤسسة وصال التعليمية</div>
  <div class="a" style="top:265mm;font-size:8.5pt;color:#b9ad8d">جميع الحقوق محفوظة · هاتف: ${hd('07744482082')}</div>
  </div></body></html>`;
}
function back(B, thumbs) {
  const st = ['المحطّة ١', 'المحطّة ٢', 'المحطّة ٣', 'المحطّة ٤', 'المحطّة ٥', 'المحطّة ٦'];
  return `${head}<div class="pg"><img src="${img(path.join(TMP, `s${ST}-back.jpg`))}">
  <div class="a en" style="top:99mm;font-weight:700;font-size:28pt;line-height:1.2;color:${GOLD}">English Stations</div>
  <div class="a" style="top:114.5mm"><span style="font-size:13pt;color:rgb(${DARK});background:${GOLD};font-weight:900;padding:0 7mm;border-radius:1.5mm">المحطّة ${M.ord} · ${B.kind}</span></div>
  <div class="a" style="top:125mm;margin:0 22mm;border:.4mm solid ${GOLD};border-radius:4mm;background:rgba(${DARK},.55);padding:3mm 6mm;font-size:11.5pt;line-height:1.8;font-weight:600;color:${CREAM}">${B.blurb}</div>
  <div class="a" style="top:158mm;margin:0 22mm"><div style="font-weight:900;font-size:13.5pt;color:${GOLD};margin-bottom:1.6mm">ماذا في هذا الكتاب؟</div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2mm">${B.tiles.map((t, k) => `<div style="border:.35mm solid ${GOLD}aa;border-radius:2.5mm;min-height:11mm;display:flex;align-items:center;justify-content:center;gap:1.3mm;padding:1mm;font-size:9.8pt;font-weight:700;line-height:1.25"><span style="color:${GOLD};font-weight:900">${hd(k + 1)}</span>${t}</div>`).join('')}</div></div>
  <div class="a" style="top:195mm;display:flex;justify-content:center;gap:7mm">${thumbs.map(t => `<img src="${t}" style="height:41mm;border:.6mm solid ${GOLD};border-radius:1mm;box-shadow:0 1.5mm 4mm rgba(0,0,0,.6)">`).join('')}</div>
  <div class="a" style="top:241mm;display:flex;justify-content:center;gap:2mm">${st.map((n, k) => `<span style="border:.4mm solid ${GOLD}${k !== ST - 1 ? '66' : ''};background:${k !== ST - 1 ? 'transparent' : GOLD};color:${k !== ST - 1 ? '#cbbf9f' : `rgb(${DARK})`};font-weight:800;font-size:9.5pt;padding:.3mm 3mm;border-radius:3mm">${n}</span>`).join('')}</div>
  <div class="a" style="top:250mm">${orn(22)}</div>
  <div class="a" style="top:254mm;font-weight:900;font-size:13pt;color:${GOLD}">مدارس براعم كربلاء الأهليّة · إعداد: حسام الجنابي</div>
  <div class="a" style="top:263mm;font-size:8.5pt;line-height:1.6;color:#b9ad8d">طباعة مؤسسة وصال التعليمية · جميع الحقوق محفوظة · يُمنع النسخ أو التصوير دون إذن خطّي · هاتف: ${hd('07744482082')}</div>
  </div></body></html>`;
}

if (ST >= 2) BOOKS.forEach(B => Object.assign(B, BOOKS2[B.key], { 3: BOOKS3, 4: BOOKS4, 5: BOOKS5, 6: BOOKS6 }[ST]?.[B.key] || {}));
(async () => {
  fs.mkdirSync(TMP, { recursive: true });
  for (const side of ['front', 'back']) execSync(`python3 ${__dirname}/recolor2.py ${AR}/art/covers/level1-formal-${side}.jpg ${TMP}/s${ST}-${side}.jpg ${TONE.join(' ')}`);
  const b = await chromium.launch();
  for (const B of BOOKS) {
    const thumbs = B.thumbs.map(pn => { const base = path.join(TMP, `${B.key}-th-${pn}`); execSync(`pdftoppm -r 70 -png -f ${pn} -l ${pn} -singlefile ${path.join(OUT, B.file + '.pdf')} ${base}`); return 'data:image/png;base64,' + fs.readFileSync(base + '.png').toString('base64'); });
    for (const [html, name] of [[front(B), `${B.file}-cover.pdf`], [back(B, thumbs), `${B.file}-back-cover.pdf`]]) {
      const p = await b.newPage();
      await p.setContent(html, { waitUntil: 'load' });
      await p.evaluate(() => document.fonts.ready);
      await p.pdf({ path: path.join(OUT, name), width: '216mm', height: '303mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, pageRanges: '1' });
      await p.close();
      execSync(`python3 ${AR}/src/fixbox.py ${path.join(OUT, name)} 216 303`);
    }
    console.log('cover', B.key);
  }
  await b.close();
})();
