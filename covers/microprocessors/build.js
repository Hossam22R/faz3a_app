// غلاف ملزمة «المعالجات الدقيقة» · الثالث المهني — ملف طباعة كامل (واجهة + كعب + ظهر)
// A4، ٢٠٠ صفحة تقريباً على ورق ٨٠ غرام ⇒ كعب ١٠ مم، نزف ٣ مم من كل جهة.
// الترتيب المسطّح لكتاب عربي (يُفتح من اليمين): [الواجهة | الكعب | الظهر] من اليسار إلى اليمين.
// التشغيل: node build.js → output/microprocessors-cover-print.pdf + معاينات PNG
const fs = require('fs');
const path = require('path');
const QR = require('qrcode');
const { chromium } = require('playwright');

const B = 3, W = 210, H = 297, S = 10;              // نزف، عرض، ارتفاع، كعب (مم)
const TW = B + W + S + W + B, TH = H + 2 * B;         // ٤٣٦ × ٣٠٣
const FX = B + W / 2, SX = B + W + S / 2, BX = B + W + S + W / 2;   // مراكز الواجهة والكعب والظهر
const SAFE = 12;

const TEACHER_URL = 'https://wa.me/qr/RV54F2FZLW5IE1?s=r';     // مستخرج من صورة الباركود المرسلة
const WISAL_URL = 'https://wa.me/9647744482082';                // واتساب المطبعة ٠٧٧٤٤٤٨٢٠٨٢
const YEAR = '2026 – 2027';                                      // أرقام إنكليزية حسب طلب صاحب العمل
const TEACHER_NAME = 'الدكتورة المهندسة ورود الساعدي';

// باركود متّجه (مربعات) داخل بطاقة بيضاء
function qr(url, x, y, size) {
  const q = QR.create(url, { errorCorrectionLevel: 'M' });
  const n = q.modules.size, quiet = 3, m = size / (n + 2 * quiet);
  let r = `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="1.6" fill="#fff"/>`;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++)
    if (q.modules.get(i, j)) r += `<rect x="${(x + (j + quiet) * m).toFixed(3)}" y="${(y + (i + quiet) * m).toFixed(3)}" width="${(m + .02).toFixed(3)}" height="${(m + .02).toFixed(3)}" fill="#000"/>`;
  return r;
}

// فن الدارة: رقاقة في الوسط ومسارات تخرج منها بانحناءات ٤٥°
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
function circuit(cx, cy, scale, seed, op = 1) {
  const R = rng(seed), half = 24 * scale, paths = [], nodes = [];
  const pins = 9;
  for (const side of [0, 1, 2, 3]) {
    for (let k = 0; k < pins; k++) {
      const t = -half + 4 * scale + k * (2 * half - 8 * scale) / (pins - 1);
      // نقطة البداية على حافة الرقاقة واتجاه الخروج
      const [x0, y0, dx, dy] = side === 0 ? [cx + t, cy - half, 0, -1] : side === 1 ? [cx + half, cy + t, 1, 0] : side === 2 ? [cx + t, cy + half, 0, 1] : [cx - half, cy + t, -1, 0];
      const L1 = (6 + R() * 18) * scale, L2 = (8 + R() * 30) * scale, L3 = (4 + R() * 26) * scale;
      const bend = (k < pins / 2 ? -1 : 1);
      const px = dx === 0 ? bend : 0, py = dy === 0 ? bend : 0;
      const p1 = [x0 + dx * L1, y0 + dy * L1];
      const d2 = L2 * .7;
      const p2 = [p1[0] + dx * d2 + px * d2, p1[1] + dy * d2 + py * d2];
      const p3 = [p2[0] + dx * L3, p2[1] + dy * L3];
      paths.push(`M${x0.toFixed(2)} ${y0.toFixed(2)}L${p1[0].toFixed(2)} ${p1[1].toFixed(2)}L${p2[0].toFixed(2)} ${p2[1].toFixed(2)}L${p3[0].toFixed(2)} ${p3[1].toFixed(2)}`);
      nodes.push(p3);
      if (R() > .55) { // فرع قصير إضافي
        const q = [p2[0] + px * 8 * scale, p2[1] + py * 8 * scale];
        paths.push(`M${p2[0].toFixed(2)} ${p2[1].toFixed(2)}L${q[0].toFixed(2)} ${q[1].toFixed(2)}`); nodes.push(q);
      }
    }
  }
  const d = paths.join('');
  let s = `<g opacity="${op}">`;
  s += `<path d="${d}" fill="none" stroke="#1d4ed8" stroke-width="${2.6 * scale}" stroke-opacity=".18" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<path d="${d}" fill="none" stroke="#38bdf8" stroke-width="${1.2 * scale}" stroke-opacity=".35" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<path d="${d}" fill="none" stroke="#a5f3fc" stroke-width="${.45 * scale}" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (const [x, y] of nodes) s += `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${1.9 * scale}" fill="#0ea5e9" fill-opacity=".25"/><circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${1 * scale}" fill="#0b1630" stroke="#67e8f9" stroke-width="${.45 * scale}"/>`;
  // هالة خلف الرقاقة
  for (let i = 6; i >= 1; i--) s += `<rect x="${cx - half - i * 2.2 * scale}" y="${cy - half - i * 2.2 * scale}" width="${2 * half + i * 4.4 * scale}" height="${2 * half + i * 4.4 * scale}" rx="${4 * scale + i * 2 * scale}" fill="#22d3ee" fill-opacity="${.025 + (6 - i) * .008}"/>`;
  // الرقاقة
  s += `<rect x="${cx - half}" y="${cy - half}" width="${2 * half}" height="${2 * half}" rx="${3 * scale}" fill="#0a1222" stroke="#67e8f9" stroke-width="${.8 * scale}"/>`;
  s += `<rect x="${cx - half * .72}" y="${cy - half * .72}" width="${half * 1.44}" height="${half * 1.44}" rx="${2 * scale}" fill="#0b1a33" stroke="#22d3ee" stroke-width="${.6 * scale}"/>`;
  s += `<rect x="${cx - half * .42}" y="${cy - half * .42}" width="${half * .84}" height="${half * .84}" rx="${1.6 * scale}" fill="#22d3ee" fill-opacity=".35" stroke="#a5f3fc" stroke-width="${.5 * scale}"/>`;
  s += `<rect x="${cx - half * .26}" y="${cy - half * .26}" width="${half * .52}" height="${half * .52}" rx="${1 * scale}" fill="#cffafe" fill-opacity=".85"/>`;
  return s + '</g>';
}

// نقاط شبكية خافتة
function dots(x0, x1, y0, y1, step, op) {
  let s = '';
  for (let x = x0 + step / 2; x < x1; x += step) for (let y = y0 + step / 2; y < y1; y += step) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".28" fill="#60a5fa" fill-opacity="${op}"/>`;
  return s;
}

const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '../../brand/wisal-logo-transparent.png')).toString('base64');
const T = (x, y, size, txt, fill, w = 700, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="middle" ${extra}>${txt}</text>`;

const fL = B, fR = B + W, bL = B + W + S, bR = TW - B;   // حدود القص
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}mm" height="${TH}mm" viewBox="0 0 ${TW} ${TH}" font-family="Cairo" direction="rtl">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a1c"/><stop offset=".55" stop-color="#071634"/><stop offset="1" stop-color="#030712"/></linearGradient>
 ${[['ttf', FX - 85, FX + 85], ['ttb', BX - 65, BX + 65], ['tts', -40, 12]].map(([id, a, b]) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${a}" y1="0" x2="${b}" y2="0"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#22d3ee"/></linearGradient>`).join('')}
 <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#040a1c" stop-opacity="0"/><stop offset="1" stop-color="#050d22"/></linearGradient>
 <radialGradient id="glow"><stop offset="0" stop-color="#22d3ee" stop-opacity=".22"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
 <clipPath id="cf"><rect x="0" y="0" width="${fR}" height="${TH}"/></clipPath>
 <clipPath id="cb"><rect x="${bL}" y="0" width="${TW - bL}" height="${TH}"/></clipPath>
</defs>
<rect width="${TW}" height="${TH}" fill="url(#bg)"/>

<!-- ===== الواجهة ===== -->
<g clip-path="url(#cf)">
 ${dots(0, fR, 0, TH, 6, .18)}
 <circle cx="${FX}" cy="100" r="95" fill="url(#glow)"/>
 <circle cx="${FX}" cy="100" r="70" fill="none" stroke="#38bdf8" stroke-opacity=".08" stroke-width=".4"/>
 <circle cx="${FX}" cy="100" r="88" fill="none" stroke="#38bdf8" stroke-opacity=".06" stroke-width=".4"/>
 ${circuit(FX, 100, 1.15, 7)}
 <rect x="0" y="150" width="${fR}" height="60" fill="url(#fade)"/>
 <rect x="0" y="209.9" width="${fR}" height="${TH - 209.9}" fill="#050d22"/>
 <path d="M${fL - 5} ${TH - 4} Q ${FX} ${TH - 40} ${fR + 5} ${TH - 4}" fill="none" stroke="#22d3ee" stroke-opacity=".35" stroke-width=".5"/>
 <path d="M${fL - 5} ${TH + 2} Q ${FX} ${TH - 34} ${fR + 5} ${TH + 2}" fill="none" stroke="#3b82f6" stroke-opacity=".25" stroke-width=".4"/>
</g>
<!-- شارة الصف -->
<g>
 <rect x="${fR - SAFE - 40}" y="${B + SAFE}" width="40" height="21" rx="2" fill="#0b1a33" stroke="#22d3ee" stroke-width=".5"/>
 ${T(fR - SAFE - 20, B + SAFE + 8, 4.2, 'الصف', '#67e8f9', 700)}
 ${T(fR - SAFE - 20, B + SAFE + 16.5, 5.4, 'الثالث المهني', '#fff', 900)}
</g>
<!-- العنوان -->
<g id="ftitle">
 <text id="ft" x="${FX}" y="213" font-size="24" font-weight="900" fill="#2dd4f5" text-anchor="middle">المعالجات الدقيقة</text>
</g>
<line x1="${FX - 30}" y1="219" x2="${FX + 30}" y2="219" stroke="#22d3ee" stroke-width=".5" stroke-opacity=".7"/>
<circle cx="${FX}" cy="219" r="1.1" fill="#67e8f9"/>
${T(FX, 230, 8, 'الحاسوب وتقنية المعلومات', '#fff', 800)}
${T(FX, 238.5, 5, 'تجميع وصيانة الحاسوب وشبكات الحاسوب', '#93c5fd', 600)}
<g>
 <rect x="${FX - 24}" y="245" width="48" height="12" rx="2" fill="none" stroke="#22d3ee" stroke-width=".55"/>
 <rect x="${FX - 22.8}" y="246.2" width="45.6" height="9.6" rx="1.4" fill="#0b1a33" stroke="#22d3ee" stroke-opacity=".45" stroke-width=".3"/>
 ${T(FX, 253.4, 5.6, YEAR, '#a5f3fc', 800, 'direction="ltr"')}
</g>
${T(FX, 265, 3.6, 'إعداد', '#67e8f9', 700)}
${T(FX, 272.5, 6, TEACHER_NAME, '#fff', 800)}
<line x1="${FX - 26}" y1="276" x2="${FX + 26}" y2="276" stroke="#22d3ee" stroke-width=".35" stroke-opacity=".6"/>
<!-- باركود المدرّس على الواجهة -->
${qr(TEACHER_URL, fL + SAFE, TH - B - SAFE - 26, 22)}
${T(fL + SAFE + 11, TH - B - SAFE + 0.5, 2.6, 'تواصل مع المدرّسة', '#a5f3fc', 700)}
${T(FX + 10, TH - B - SAFE - 1, 3.4, 'مطبعة مؤسسة وصال التعليمية', '#94a3b8', 700)}

<!-- ===== الكعب ===== -->
<rect x="${fR}" y="0" width="${S}" height="${TH}" fill="#030916"/>
<line x1="${fR + .4}" y1="0" x2="${fR + .4}" y2="${TH}" stroke="#22d3ee" stroke-opacity=".35" stroke-width=".25"/>
<line x1="${bL - .4}" y1="0" x2="${bL - .4}" y2="${TH}" stroke="#22d3ee" stroke-opacity=".35" stroke-width=".25"/>
<rect x="${SX - 2.6}" y="${B + 14}" width="5.2" height="5.2" rx=".8" fill="#0b1a33" stroke="#67e8f9" stroke-width=".35"/>
<rect x="${SX - 1.2}" y="${B + 15.4}" width="2.4" height="2.4" rx=".4" fill="#a5f3fc"/>
<g transform="translate(${SX} ${TH / 2}) rotate(90)">
 <!-- يُقرأ من الأسفل إلى الأعلى بإمالة الرأس يميناً: العنوان ← الصف ← السنة ← المطبعة -->
 <text x="40" y="2.1" font-size="5.4" font-weight="900" fill="#2dd4f5" text-anchor="middle">المعالجات الدقيقة</text>
 <text x="-18" y="1.6" font-size="3.6" font-weight="700" fill="#fff" text-anchor="middle">الثالث المهني</text>
 <text x="-50" y="1.6" font-size="3.4" font-weight="700" fill="#67e8f9" text-anchor="middle" direction="ltr">${YEAR}</text>
 <text x="-100" y="1.4" font-size="3" font-weight="700" fill="#94a3b8" text-anchor="middle">مطبعة وصال</text>
</g>

<!-- ===== الظهر ===== -->
<g clip-path="url(#cb)">
 ${dots(bL, TW, 0, TH, 6, .14)}
 <circle cx="${BX}" cy="62" r="70" fill="url(#glow)"/>
 ${circuit(BX, 62, .8, 21, .45)}
 <rect x="${bL}" y="70" width="${TW - bL}" height="40" fill="url(#fade)"/>
 <rect x="${bL}" y="109.9" width="${TW - bL}" height="${TH - 109.9}" fill="#050d22"/>
 <path d="M${bL - 5} ${TH - 4} Q ${BX} ${TH - 40} ${TW + 5} ${TH - 4}" fill="none" stroke="#22d3ee" stroke-opacity=".3" stroke-width=".5"/>
</g>
<text id="bt" x="${BX}" y="112" font-size="16" font-weight="900" fill="#2dd4f5" text-anchor="middle">المعالجات الدقيقة</text>
<line x1="${BX - 22}" y1="118" x2="${BX + 22}" y2="118" stroke="#22d3ee" stroke-width=".45" stroke-opacity=".7"/>
<circle cx="${BX}" cy="118" r=".9" fill="#67e8f9"/>
<!-- بطاقة البيانات -->
<g>
 <rect x="${BX - 66}" y="127" width="132" height="56" rx="3" fill="#0a1730" stroke="#22d3ee" stroke-width=".5"/>
 <rect x="${BX - 64.6}" y="128.4" width="129.2" height="53.2" rx="2.2" fill="none" stroke="#22d3ee" stroke-opacity=".3" stroke-width=".25"/>
 ${[['المادة', 'المعالجات الدقيقة'], ['الصف', 'الثالث المهني'], ['السنة الدراسية', YEAR], ['إعداد', TEACHER_NAME]].map(([k, v], i) => `
 <text x="${BX + 55}" y="${140 + i * 12}" font-size="4.2" font-weight="700" fill="#67e8f9" text-anchor="start">${k}</text>
 <text x="${BX + 23}" y="${140 + i * 12}" font-size="5.2" font-weight="800" fill="#fff" ${v === YEAR ? 'direction="ltr" text-anchor="end"' : 'text-anchor="start"'}>${v}</text>
 ${i < 3 ? `<line x1="${BX - 52}" y1="${144.5 + i * 12}" x2="${BX + 52}" y2="${144.5 + i * 12}" stroke="#334155" stroke-width=".25" stroke-dasharray="1 1"/>` : ''}`).join('')}
</g>
<!-- الباركودان -->
${qr(TEACHER_URL, BX - 12, 193, 24)}
${T(BX, 222.5, 3.4, 'تواصل مع مدرّسة المادة', '#a5f3fc', 700)}
${T(BX, 228.5, 2.8, 'امسح الرمز بكاميرا الهاتف للتواصل عبر واتساب', '#94a3b8', 600)}
<!-- باركود المطبعة صغير بجانب اسمها -->
${qr(WISAL_URL, BX - 72, 254, 13)}
${T(BX - 65.5, 270.5, 2.3, 'واتساب المطبعة', '#94a3b8', 600)}
<!-- المطبعة -->
<circle cx="${BX}" cy="245" r="10" fill="#F4E8CB" stroke="#D4A646" stroke-width=".6"/>
<image href="${logo}" x="${BX - 7.7}" y="${245 - 7.4}" width="15.4" height="14.8"/>
${T(BX, 264, 6.2, 'مطبعة مؤسسة وصال التعليمية', '#fff', 900)}
${T(BX, 271, 3.8, 'طباعة الملازم المدرسية بجودة عالية · لجميع المراحل والمواد', '#93c5fd', 600)}
${T(BX, TH - B - SAFE + 1, 3, 'تصميم منصة وصال التعليمية · ٠٧٧٤٤٤٨٢٠٨٢', '#64748b', 700)}
</svg>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
@page{size:${TW}mm ${TH}mm;margin:0}
html,body{margin:0;padding:0;background:#000}
svg{display:block}
</style></head><body>${svg}</body></html>`;

(async () => {
  const out = path.join(__dirname, 'output');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: Math.ceil(TW * 96 / 25.4), height: Math.ceil(TH * 96 / 25.4) } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  // العنوان يملأ نحو ٨٥٪ من عرض الواجهة الآمن، و٧٥٪ على الظهر
  const fit = await p.evaluate(([fw, bw]) => {
    const f = (id, target) => { const e = document.getElementById(id); const w = e.getBBox().width; e.setAttribute('font-size', (+e.getAttribute('font-size') * target / w).toFixed(2)); return e.getBBox().width; };
    return [f('ft', fw), f('bt', bw)];
  }, [(W - 2 * 12) * .9, 130]);
  // فحص الهوامش الآمنة: كل نص داخل منطقة لوحته الآمنة
  const bad = await p.evaluate(([B, W, S, TH, SAFE]) => {
    const fr = [B + SAFE, B + W - SAFE], br = [B + W + S + SAFE, B + W + S + W - SAFE];
    return [...document.querySelectorAll('text')].filter(t => !t.closest('g[transform]')).map(t => { const r = t.getBBox(); return { s: t.textContent, x0: r.x, x1: r.x + r.width, y0: r.y, y1: r.y + r.height }; })
      .filter(r => { const z = r.x0 < B + W ? fr : br; return r.x0 < z[0] - .01 || r.x1 > z[1] + .01 || r.y0 < B + SAFE - 3 || r.y1 > TH - B - SAFE + 3; });
  }, [B, W, S, TH, SAFE]);
  const spine = await p.evaluate(() => [...document.querySelectorAll('g[transform] text')].map(t => { const r = t.getBoundingClientRect(); return [t.textContent, Math.round(r.top / 96 * 25.4), Math.round(r.bottom / 96 * 25.4), +(r.width / 96 * 25.4).toFixed(1)]; }));
  console.log('title widths', fit.map(x => x.toFixed(1)), 'spine', JSON.stringify(spine));
  if (bad.length) console.log('UNSAFE', JSON.stringify(bad));
  await p.pdf({ path: path.join(out, 'microprocessors-cover-print.pdf'), width: `${TW}mm`, height: `${TH}mm`, printBackground: true, pageRanges: '1' });
  await p.setViewportSize({ width: Math.ceil(TW * 96 / 25.4), height: Math.ceil(TH * 96 / 25.4) });
  await p.screenshot({ path: path.join(out, 'preview-spread.png'), clip: { x: 0, y: 0, width: TW * 96 / 25.4, height: TH * 96 / 25.4 } });
  await b.close();
  // Chrome يزيد حجم الصفحة كسوراً من المليمتر: نضبط MediaBox بدقة ونضيف TrimBox/BleedBox
  require('child_process').execFileSync('python3', ['-c', `
import pypdf,sys
f=sys.argv[1];r=pypdf.PdfReader(f);w=pypdf.PdfWriter()
pt=72/25.4;TW,TH,B=${TW}*pt,${TH}*pt,${B}*pt
for pg in r.pages:
    top=float(pg.mediabox.top)
    pg.mediabox=pypdf.generic.RectangleObject([0,top-TH,TW,top])
    pg.cropbox=pg.mediabox;pg.bleedbox=pg.mediabox
    pg.trimbox=pypdf.generic.RectangleObject([B,top-TH+B,TW-B,top-B])
    w.add_page(pg)
w.write(f)`, path.join(out, 'microprocessors-cover-print.pdf')]);
  console.log('ok');
})();
