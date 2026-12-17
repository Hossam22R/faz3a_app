// أعلام المحطّات الستّ بلون غلاف كلّ محطّة · A4 أفقي · شريط أبيض على اليسار يُطوى حول العصا أو يُلصق
// التشغيل: node src/flags.js → output/flags/station-flags-A4.pdf و flags-preview.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const ART = path.join(__dirname, '..', 'art');
const OUT = path.join(__dirname, '..', 'output', 'flags'); fs.mkdirSync(OUT, { recursive: true });
const img = p => `data:image/webp;base64,${fs.readFileSync(path.join(ART, p + '.webp')).toString('base64')}`;
const ST = [1, 2, 3, 4, 5, 6].map(n => require(`./s${n}data.js`).META);
// ألوان الباج نفسها (أحمر، أزرق، أخضر، فيروزي، برتقالي، بنّي) بدرجات أغمق وأقوى للقماش
const COL = ['#B71C1C', '#0D3B8C', '#1B5E20', '#006B6E', '#D35400', '#5A3A1E'];
const GOLD = '#E9C46A';
const HEADS = [img('s1/head-adam'), img('s1/head-noor')];
const star = (x, y, s, o = 1) => `<svg class="st" style="left:${x}mm;top:${y}mm;width:${s}mm;height:${s}mm;opacity:${o}" viewBox="0 0 24 24"><path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z" fill="${GOLD}"/></svg>`;

const flag = (m, c) => `<div class="pg" style="--c:${c}">
  <div class="sleeve"><span>يُطوى هنا حول العصا ✂</span></div>
  <div class="fl">
    <div class="stripes"></div>
    ${star(18, 16, 9, .9)}${star(30, 30, 5, .7)}${star(222, 150, 8, .85)}${star(236, 136, 5, .6)}${star(244, 16, 6, .7)}
    <div class="top"><span class="en">English Stations</span><i>·</i><span>محطّات الإنكليزيّة</span></div>
    <div class="mid">
      <img class="hd" src="${HEADS[0]}">
      <div class="num"><span class="en">STATION</span><b class="en">${m.n}</b></div>
      <img class="hd" src="${HEADS[1]}">
    </div>
    <div class="ttl en">${m.title}</div>
    <div class="ord">المحطّة ${m.ord}</div>
    <div class="bot"><span class="en">Here, we speak English!</span><i>·</i><span>مدارس براعم كربلاء الأهليّة</span></div>
  </div>
</div>`;

const css = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Fredoka:wght@500;600;700&display=swap');
@page{size:297mm 210mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Cairo;direction:rtl}
.en{font-family:Fredoka;direction:ltr}
.pg{width:297mm;height:210mm;display:flex;flex-direction:row-reverse;break-after:page;overflow:hidden}
.pg:last-child{break-after:auto}
.sleeve{width:22mm;flex:none;background:#fff;border-right:.5mm dashed #9ca3af;display:flex;align-items:center;justify-content:center}
.sleeve span{writing-mode:vertical-rl;transform:rotate(180deg);font-size:10pt;font-weight:700;color:#9ca3af;letter-spacing:.5mm}
.fl{flex:1;position:relative;background:var(--c);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3mm;padding:12mm}
.fl:before{content:'';position:absolute;inset:7mm;border:1.4mm solid ${GOLD};border-radius:6mm;pointer-events:none}
.fl:after{content:'';position:absolute;inset:10mm;border:.4mm solid rgba(233,196,106,.6);border-radius:4mm;pointer-events:none}
.stripes{position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.06) 0 14mm,transparent 14mm 28mm)}
.st{position:absolute}
.top{position:relative;display:flex;gap:4mm;align-items:center;font-size:23pt;font-weight:800;color:${GOLD}}
.top .en{font-weight:600}.top i,.bot i{font-style:normal;opacity:.7}
.mid{position:relative;display:flex;align-items:center;gap:14mm}
.hd{width:46mm;height:46mm;object-fit:contain;background:#fff;border-radius:50%;border:1.2mm solid ${GOLD};padding:1.5mm}
.num{width:84mm;height:84mm;border-radius:50%;background:#fff;color:var(--c);display:flex;flex-direction:column;align-items:center;justify-content:center;border:2mm solid ${GOLD};box-shadow:0 0 0 2mm rgba(255,255,255,.25)}
.num span{font-size:19pt;font-weight:700;letter-spacing:1mm;margin-top:3mm}
.num b{font-size:132pt;font-weight:700;line-height:.95}
.ttl{position:relative;font-size:62pt;font-weight:700;line-height:1.1;text-shadow:0 1mm 0 rgba(0,0,0,.18)}
.ord{position:relative;background:${GOLD};color:#1f2937;border-radius:20mm;padding:0 12mm;font-size:30pt;font-weight:900;line-height:1.6}
.bot{position:relative;display:flex;gap:4mm;align-items:center;font-size:17pt;font-weight:700;margin-top:2mm;opacity:.95}`;

// نسخة القماش: ٩٠×٦٠ سم (نسبة العلم ٣:٢)، بلا شريط الطيّ (المطبعة تخيط جيب العصا)، تُصمَّم على ٣٠٠×٢٠٠ مم وتُكبَّر ×٣
const FABRIC = process.argv.includes('--fabric');
(async () => {
  if (FABRIC) {
    const fcss = css.replace('@page{size:297mm 210mm;margin:0}', '@page{size:900mm 600mm;margin:0}')
      .replace('.pg{width:297mm;height:210mm;', '.pg{zoom:3;width:300mm;height:200mm;')
      + '.sleeve{display:none}.fl:before{inset:9mm}.fl:after{inset:12mm}';
    const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${fcss}</style></head><body>${ST.map((m, i) => flag(m, COL[i])).join('')}</body></html>`;
    const D = path.join(OUT, 'fabric-90x60cm'); fs.mkdirSync(D, { recursive: true });
    const b = await chromium.launch();
    const p = await b.newPage({ viewport: { width: 3402, height: 2268 }, deviceScaleFactor: 1.5625 });
    await p.setContent(html, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(D, 'station-flags-90x60cm.pdf'), width: '900mm', height: '600mm', printBackground: true });
    const els = await p.$$('.pg');
    for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(D, `flag-station${i + 1}-90x60cm.png`) });
    await b.close(); console.log('fabric', els.length); return;
  }
  const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>${css}</style></head><body>${ST.map((m, i) => flag(m, COL[i])).join('')}</body></html>`;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1123, height: 794 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.fl')].map((f, i) => f.scrollHeight > f.clientHeight + 1 ? i + 1 : 0).filter(Boolean));
  if (over.length) console.log('OVERFLOW', over);
  await p.pdf({ path: path.join(OUT, 'station-flags-A4.pdf'), width: '297mm', height: '210mm', printBackground: true });
  const els = await p.$$('.pg');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(OUT, `flag-station${i + 1}.png`) });
  await b.close();
  console.log('flags', els.length);
})();
