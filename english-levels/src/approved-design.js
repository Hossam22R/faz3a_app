// إعادة بناء التصميم المعتمد للأعلام والباجات بدقّة طباعة عالية، مع الإصلاحات:
// • لون واحد للمحطّة الرابعة (فيروزي، ونسخة بديلة صفراء) • حذف النجمة فوق STATION • حذف المستطيل الزائد
// • الباج: فتحة للشريط + حقل الصفّ + تسميات عربيّة + تباين أوضح
// التشغيل: node src/approved-design.js → output/approved/final/
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, '..', 'output', 'approved', 'final'); fs.mkdirSync(OUT, { recursive: true });
const ST = [1, 2, 3, 4, 5, 6].map(n => require(`./s${n}data.js`).META);
// [فاتح للخلفيّة، غامق للأرقام]، والنصّ فوق الخلفيّة (أبيض عادةً)
const PAL = {
  1: { bg: '#F12424', dk: '#B71C1C', tx: '#fff' }, 2: { bg: '#114DB8', dk: '#0D3B8C', tx: '#fff' },
  3: { bg: '#237B2A', dk: '#1B5E20', tx: '#fff' }, 4: { bg: '#008D91', dk: '#006B6E', tx: '#fff' },
  5: { bg: '#FF6E00', dk: '#D35400', tx: '#fff' }, 6: { bg: '#764C27', dk: '#5A3A1E', tx: '#fff' },
  '4y': { bg: '#FFD200', dk: '#006B6E', tx: '#3B2A00', hd: '#006B6E' },
};
const GOLD = '#E9C46A', BRZ = '#B8862E';
// نقاط ونجوم ثابتة (مولّد عشوائيّ بذرة ثابتة)
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const DOTS = Array.from({ length: 140 }, () => [rnd() * 300, rnd() * 200, .25 + rnd() * .45, .35 + rnd() * .5]);
const STARS = [[30, 30, 5], [60, 25, 3], [270, 27, 6], [250, 46, 3], [26, 118, 4], [48, 92, 3], [262, 92, 3], [275, 120, 4], [70, 160, 3], [255, 160, 3]];
const star = (x, y, s, c = GOLD) => `<svg style="position:absolute;left:${x - s / 2}mm;top:${y - s / 2}mm;width:${s}mm;height:${s}mm" viewBox="0 0 24 24"><path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z" fill="${c}"/></svg>`;
const ring = (n, r, d) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI; return `<i style="left:calc(50% + ${(Math.cos(a) * r).toFixed(2)}mm - ${d / 2}mm);top:calc(50% + ${(Math.sin(a) * r).toFixed(2)}mm - ${d / 2}mm);width:${d}mm;height:${d}mm"></i>`; }).join('');
const disp = k => ({ 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, '4y': 4 })[k];

const FONT = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@700;800;900&display=swap');
*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DejaVu Sans';font-weight:700}
.ar{font-family:Cairo;font-weight:800;direction:rtl}
.dots i{position:absolute;border-radius:50%;background:${GOLD}}
.orn{display:flex;align-items:center;justify-content:center;gap:2mm}.orn b{height:.35mm;background:${GOLD}}.orn s{width:2mm;height:2mm;background:${GOLD};transform:rotate(45deg)}`;

// ───── العلم: يُصمَّم ٣٠٠×٢٠٠ مم ويُكبَّر ×٣ إلى ٩٠×٦٠ سم ─────
const flag = k => { const p = PAL[k], m = ST[disp(k) - 1]; return `<div class="fg" style="--bg:${p.bg};--dk:${p.dk};--tx:${p.tx};--hd:${p.hd || '#F6D98A'}">
  <div class="dots">${DOTS.map(([x, y, d, o]) => `<i style="left:${x}mm;top:${y}mm;width:${d}mm;height:${d}mm;opacity:${o}"></i>`).join('')}</div>
  ${STARS.map(([x, y, s]) => star(x, y, s)).join('')}
  <div class="fr1"></div><div class="fr2"></div><div class="fr3"></div>
  ${[[17, 17], [283, 17], [17, 183], [283, 183], [17, 52], [283, 52], [17, 148], [283, 148]].map(([x, y]) => `<s class="dm" style="left:${x - 1.6}mm;top:${y - 1.6}mm"></s>`).join('')}
  <div class="ttop">ENGLISH STATIONS</div>
  <div class="orn o1"><b style="width:52mm"></b><s></s><b style="width:52mm"></b></div>
  <div class="cw"><div class="dring">${ring(28, 39.5, 2.6)}</div><div class="cc"><div class="st">STATION</div><div class="orn"><b style="width:18mm"></b><s></s><b style="width:18mm"></b></div><div class="nm">${m.n}</div></div></div>
  <div class="tl">${m.title}</div>
  <div class="orn o2"><b style="width:30mm"></b><s></s><b style="width:30mm"></b></div>
  <div class="pill ar">مدارس براعم كربلاء الأهليّة</div>
  <div class="bt">Here, we speak English!</div>
</div>`; };
const FCSS = `${FONT}@page{size:900mm 600mm;margin:0}
.fg{zoom:3;width:300mm;height:200mm;position:relative;overflow:hidden;break-after:page;color:var(--tx);
 background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--bg),#fff 22%) 0,var(--bg) 38%,color-mix(in srgb,var(--bg),#000 14%) 100%)}
.fg:last-child{break-after:auto}
.fr1,.fr2,.fr3{position:absolute;border-radius:7mm}
.fr1{inset:12.5mm;border:1.6mm solid ${BRZ}}.fr2{inset:15.5mm;border:.5mm solid ${GOLD};border-radius:5mm}.fr3{inset:17.5mm;border:.25mm solid ${GOLD};border-radius:4mm}
.dm{position:absolute;width:3.2mm;height:3.2mm;background:${GOLD};transform:rotate(45deg)}
.ttop{position:absolute;top:19mm;width:100%;text-align:center;font-size:6.2mm;letter-spacing:2.6mm;color:var(--hd);text-shadow:.3mm .3mm 0 rgba(0,0,0,.35)}
.o1{position:absolute;top:28.5mm;width:100%}
.cw{position:absolute;left:50%;top:81mm;transform:translate(-50%,-50%);width:86mm;height:86mm}
.dring{position:absolute;inset:0}.dring i{position:absolute;border-radius:50%;background:color-mix(in srgb,${GOLD},var(--dk) 12%)}
.cc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:70mm;height:70mm;border-radius:50%;background:#fff;border:1.8mm solid ${BRZ};box-shadow:inset 0 0 0 2.5mm #fff,inset 0 0 0 2.85mm ${GOLD},0 1.2mm 3mm rgba(0,0,0,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--dk)}
.st{font-size:8.6mm;line-height:1;text-shadow:.35mm .35mm 0 #1a1a1a;margin-top:2mm}
.cc .orn{margin:1.6mm 0 0}
.nm{font-size:34mm;line-height:.95;text-shadow:.7mm .7mm 0 #111}
.tl{position:absolute;top:118mm;width:100%;text-align:center;font-size:13mm;line-height:1.2;color:var(--tx);text-shadow:.6mm .6mm 0 rgba(0,0,0,.55)}
.o2{position:absolute;top:139mm;width:100%}
.pill{position:absolute;left:50%;top:144mm;transform:translateX(-50%);width:124mm;height:14mm;border-radius:7mm;background:linear-gradient(#FBE6A6,#E9C46A 55%,#D9AE4E);border:.6mm solid ${BRZ};box-shadow:inset 0 0 0 1mm rgba(255,255,255,.55),0 1mm 2mm rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;font-size:8.2mm;color:var(--dk);line-height:1}
.bt{position:absolute;top:166mm;width:100%;text-align:center;font-size:6.6mm;color:var(--tx);text-shadow:.4mm .4mm 0 rgba(0,0,0,.6)}`;

// ───── الباج: ٦٣×٩٢ مم، ٩ في صفحة A4 ─────
const badge = k => { const p = PAL[k], m = ST[disp(k) - 1]; return `<div class="bg" style="--bg:${p.bg};--dk:${p.dk};--tx:${p.tx};--hd:${p.hd || '#F6D98A'}">
  <div class="b1"></div><div class="b2"></div>
  ${[[6, 13, 3], [57, 13, 3], [6, 80, 2.4], [57, 80, 2.4]].map(([x, y, s]) => star(x, y, s)).join('')}
  <div class="slot"></div>
  <div class="bh">English Stations</div>
  <div class="orn"><b style="width:12mm"></b><s></s><b style="width:12mm"></b></div>
  <div class="bcw"><div class="dring">${ring(22, 15.6, 1.1)}</div><div class="bcc"><div class="bst">STATION</div><div class="orn"><b style="width:8mm"></b><s style="width:1.2mm;height:1.2mm"></s><b style="width:8mm"></b></div><div class="bnm">${m.n}</div></div></div>
  <div class="btl"${m.title.length > 14 ? ' style="font-size:4.2mm"' : ''}>${m.title}</div>
  <div class="bpill ar">مدارس براعم كربلاء الأهليّة</div>
  <div class="fld"><span>Name</span><i></i><span class="ar">الاسم</span></div>
  <div class="fld"><span>Class</span><i></i><span class="ar">الصفّ</span></div>
  <div class="bbt">Here, we speak English!</div>
</div>`; };
const BCSS = `${FONT}@page{size:A4;margin:0}
.sheet{width:210mm;height:297mm;display:grid;grid-template-columns:repeat(3,63mm);grid-template-rows:repeat(3,92mm);gap:4mm;justify-content:center;align-content:center;break-after:page}
.sheet:last-child{break-after:auto}
.bg{position:relative;width:63mm;height:92mm;border-radius:4mm;overflow:hidden;color:var(--tx);display:flex;flex-direction:column;align-items:center;padding:7mm 5mm 0;
 background:linear-gradient(160deg,color-mix(in srgb,var(--bg),#fff 8%),color-mix(in srgb,var(--bg),#000 22%));outline:.2mm dashed #9ca3af;outline-offset:1.6mm}
.b1{position:absolute;inset:1.6mm;border:.8mm solid ${BRZ};border-radius:3mm}.b2{position:absolute;inset:3.2mm;border:.25mm solid ${GOLD};border-radius:2.2mm}
.slot{width:13mm;height:2.6mm;border-radius:1.3mm;background:#fff;border:.35mm solid ${BRZ};margin-bottom:1.4mm;position:relative}
.bh{font-size:4.1mm;color:var(--hd);text-shadow:.2mm .2mm 0 rgba(0,0,0,.35);position:relative}
.bg .orn{position:relative;margin-top:.6mm}
.bcw{position:relative;width:35mm;height:35mm;margin-top:1mm}
.bcw .dring{position:absolute;inset:0}.bcw .dring i{position:absolute;border-radius:50%;background:${GOLD}}
.bcc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:28mm;height:28mm;border-radius:50%;background:#fff;border:.8mm solid ${BRZ};box-shadow:inset 0 0 0 1mm #fff,inset 0 0 0 1.2mm ${GOLD};display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--dk)}
.bst{font-size:3.4mm;line-height:1;margin-top:.8mm}.bcc .orn{margin:.6mm 0 0}.bcc .orn b{height:.25mm}
.bnm{font-size:14mm;line-height:.95;text-shadow:.3mm .3mm 0 #111}
.btl{position:relative;font-size:5mm;line-height:1.15;text-align:center;color:var(--tx);text-shadow:.3mm .3mm 0 rgba(0,0,0,.5);margin-top:.4mm;white-space:nowrap}
.bpill{position:relative;width:100%;margin-top:1.6mm;height:6.4mm;border-radius:3.2mm;background:linear-gradient(#FBE6A6,#E9C46A 55%,#D9AE4E);border:.35mm solid ${BRZ};display:flex;align-items:center;justify-content:center;font-size:3.5mm;color:var(--dk);line-height:1}
.fld{position:relative;width:100%;margin-top:1.4mm;height:5.6mm;border-radius:2.8mm;background:#fff;border:.35mm solid ${GOLD};display:flex;align-items:center;gap:1.5mm;padding:0 2.5mm;font-size:2.7mm;color:#1f2937}
.fld i{flex:1;border-bottom:.25mm solid #9ca3af;height:3mm}.fld .ar{font-size:2.9mm}
.bbt{position:relative;margin-top:1.4mm;font-size:2.9mm;color:var(--tx);text-shadow:.2mm .2mm 0 rgba(0,0,0,.5)}`;

(async () => {
  const b = await chromium.launch();
  const KEYS = [1, 2, 3, 4, 5, 6, '4y'];
  const name = k => k === '4y' ? 'station4-yellow' : `station${k}`;
  // الأعلام
  let p = await b.newPage({ viewport: { width: 3402, height: 2268 }, deviceScaleFactor: 5400 / 3402 });
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${FCSS}</style></head><body>${KEYS.map(flag).join('')}</body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const all = KEYS.map(flag);
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${FCSS}</style></head><body>${all.slice(0, 6).join('')}</body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(OUT, 'flags-90x60cm.pdf'), width: '900mm', height: '600mm', printBackground: true });
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${FCSS}</style></head><body>${all.join('')}</body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const fe = await p.$$('.fg');
  for (let i = 0; i < fe.length; i++) await fe[i].screenshot({ path: path.join(OUT, `flag-${name(KEYS[i])}-90x60cm.png`) });
  await p.close();
  // الباجات
  p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2480 / 794 });
  const sheets = KEYS.map(k => `<div class="sheet">${Array(9).fill(badge(k)).join('')}</div>`);
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${BCSS}</style></head><body>${sheets.slice(0, 6).join('')}</body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.bg')].some(e => e.scrollHeight > e.clientHeight + 1));
  if (over) console.log('BADGE OVERFLOW');
  await p.pdf({ path: path.join(OUT, 'badges-A4.pdf'), format: 'A4', printBackground: true });
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${BCSS}</style></head><body>${sheets.join('')}</body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const se = await p.$$('.sheet');
  for (let i = 0; i < se.length; i++) await se[i].screenshot({ path: path.join(OUT, `badges-${name(KEYS[i])}-A4.png`) });
  await b.close();
  console.log('done');
})();
