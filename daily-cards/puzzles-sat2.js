// بطاقة ثانية لواجب السبت بنمط مختلف: «بنغو» للثاني والثالث (القراءة العربيّة)، و«البحث عن الكلمات» للإنكليزي (الرابع–السادس)
// كلّ بطاقة 1080×1350 ومعها بطاقة حلول. التشغيل: node daily-cards/puzzles-sat2.js → daily-cards/out/puzzles-sat/
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out', 'puzzles-sat'); fs.mkdirSync(OUT, { recursive: true });
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

const BINGO = {
  2: { name: 'الثاني', c: '#C2410C', l: '#FFEDD5', cells: [
    ['هذا أو هذه؟', '... بنتٌ', 'هذه'], ['هذا أو هذه؟', '... ولدٌ', 'هذا'], ['ة أو ت؟', 'زيـ...', 'زيت'],
    ['ة أو ت؟', 'وردـ...', 'وردة'], ['رتِّبْ:', '(الغرابُ – طارَ)', 'طارَ الغرابُ'], ['أينَ وجدَ الغرابُ الماء؟', '', 'في الجرّة'],
    ['أكمِلْ:', 'أذهبُ إلى ... باكراً', 'المدرسة'], ['مَن يحكي الحكايات؟', '', 'جدّتي'], ['اكتُبْ كلمةً', 'فيها (ة)', 'مثل: مدرسة']] },
  3: { name: 'الثالث', c: '#0E7490', l: '#CFFAFE', cells: [
    ['المثنّى:', 'قلب', 'قلبان'], ['الجمع:', 'حيوان', 'حيوانات'], ['المفرد:', 'عمّال', 'عامل'],
    ['الضمير:', '... تكنسُ', 'هي'], ['الضمير:', '... نلعبُ', 'نحن'], ['(ال) شمسيّة أم قمريّة؟', 'القمر', 'قمريّة'],
    ['(ال) شمسيّة أم قمريّة؟', 'النّظافة', 'شمسيّة'], ['ماذا نتعلّمُ', 'من الساعة؟', 'النظام والدقّة'], ['ماذا نتعلّمُ', 'من القلب؟', 'العمل بلا كسل']] },
};

const WS = {
  4: { name: 'الرابع', c: '#15803D', l: '#DCFCE7', words: [['RIVER', 'نهر'], ['DESERT', 'صحراء'], ['VILLAGE', 'قرية'], ['CAPITAL', 'عاصمة'], ['WEATHER', 'طقس'], ['MOUNTAIN', 'جبل']] },
  5: { name: 'الخامس', c: '#1D4ED8', l: '#DBEAFE', words: [['SHARK', 'قرش'], ['PARROT', 'ببغاء'], ['SPIDER', 'عنكبوت'], ['HONEY', 'عسل'], ['COLONY', 'مستعمرة'], ['LAZY', 'كسول']] },
  6: { name: 'السادس', c: '#6D28D9', l: '#EDE9FE', words: [['GLASS', 'زجاج'], ['LEATHER', 'جلد'], ['COTTON', 'قطن'], ['RUBBER', 'مطّاط'], ['WOOL', 'صوف'], ['METAL', 'معدن']] },
};

// شبكة 10×10: كلمات أفقيّة (يسار←يمين) وعموديّة (أعلى←أسفل) فقط، بمولّد عشوائي ثابت
function grid(words, seed) {
  const N = 10; let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let tries = 0; tries < 500; tries++) {
    const G = Array.from({ length: N }, () => Array(N).fill('')); const pos = {}; let ok = true;
    for (const [w] of words) {
      let placed = false;
      for (let t = 0; t < 300 && !placed; t++) {
        const v = rnd() < .5, r = Math.floor(rnd() * (v ? N - w.length + 1 : N)), c = Math.floor(rnd() * (v ? N : N - w.length + 1));
        const cells = [...w].map((_, i) => v ? [r + i, c] : [r, c + i]);
        if (cells.every(([y, x], i) => G[y][x] === '' || G[y][x] === w[i])) { cells.forEach(([y, x], i) => G[y][x] = w[i]); pos[w] = cells; placed = true; }
      }
      if (!placed) { ok = false; break; }
    }
    if (!ok) continue;
    const AB = 'ABCDEFGHIKLMNOPRSTUVWY';
    for (const row of G) for (let x = 0; x < N; x++) if (!row[x]) row[x] = AB[Math.floor(rnd() * AB.length)];
    return { G, pos };
  }
  throw 'grid';
}

const CSS = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Fredoka:wght@500;600;700&display=swap');
body{margin:0;font-family:Cairo}
.card{width:1080px;height:1350px;box-sizing:border-box;padding:28px 40px 24px;display:flex;flex-direction:column;gap:14px;position:relative;overflow:hidden;
  background:radial-gradient(circle at 15% 8%,#fff 0,transparent 30%),linear-gradient(170deg,var(--l) 0%,#fff 55%,var(--l) 100%)}
.card::before{content:'';position:absolute;inset:12px;border:6px dotted var(--c);border-radius:40px;opacity:.35;pointer-events:none}
.top{display:flex;align-items:center;gap:18px;background:var(--c);color:#fff;border-radius:34px;padding:10px 24px;box-shadow:0 8px 0 rgba(0,0,0,.12)}
.top>div:nth-child(2){flex:1}.gt{font-size:46px;font-weight:900;line-height:1.15}.dt{font-size:24px;font-weight:700;opacity:.95}
.gr{background:#fff;color:var(--c);font-weight:900;font-size:30px;border-radius:24px;padding:4px 22px;white-space:nowrap}
.ins{background:#FFF7D6;border:4px solid #F59E0B;border-radius:26px;padding:8px 22px;font-size:26px;font-weight:700;color:#1e293b;line-height:1.55}
.ins b{color:var(--c);font-weight:900}
.ft{text-align:center;font-size:24px;font-weight:800;color:var(--c)}
/* بنغو */
.bg{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:auto repeat(3,1fr);gap:14px}
.bh{grid-column:1/4;display:flex}.bh span{flex:1;direction:ltr}
.bh span{text-align:center;background:var(--c);color:#fff;font-family:Fredoka;font-size:44px;font-weight:700;border-radius:20px;letter-spacing:4px}
.cl{background:#fff;border:5px solid var(--c);border-radius:26px;display:flex;flex-direction:column;align-items:center;padding:10px 10px 12px;position:relative;text-align:center}
.cl:nth-child(even){border-style:dashed}
.cl em{position:absolute;top:8px;right:12px;font-style:normal;background:var(--l);color:var(--c);border-radius:50%;width:40px;height:40px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:24px}
.cl .a{font-size:25px;font-weight:800;color:#475569;margin-top:30px;line-height:1.4}
.cl .b{font-size:34px;font-weight:900;color:#0f172a;line-height:1.5}
.cl .w{margin-top:auto;width:85%;border-bottom:4px dotted #94A3B8;height:52px;font-size:32px;font-weight:900;color:#16A34A;display:flex;align-items:flex-end;justify-content:center}
.cl.ok{background:#F0FDF4}
/* البحث عن الكلمات */
.ws{display:flex;gap:24px;flex:1;align-items:stretch}
.gd{direction:ltr;display:grid;grid-template-columns:repeat(10,58px);grid-template-rows:repeat(10,58px);gap:4px;background:#fff;border:5px solid var(--c);border-radius:26px;padding:14px;align-self:center}
.gd span{display:flex;align-items:center;justify-content:center;font-family:Fredoka;font-size:33px;font-weight:600;color:#0f172a;border-radius:12px}
.gd span.h{background:var(--c);color:#fff}
.cs{flex:1;display:flex;flex-direction:column;justify-content:space-around;background:#fff;border:5px solid var(--c);border-radius:26px;padding:10px 18px}
.cs div{display:flex;flex-direction:column;gap:2px}
.cs b{font-size:30px;font-weight:900;color:var(--c)}.cs small{font-size:20px;font-weight:700;color:#64748b}
.cs i{font-style:normal;direction:ltr;text-align:left;font-family:Fredoka;font-size:30px;font-weight:600;border-bottom:4px dotted #94A3B8;min-height:42px;color:#16A34A}`;

const head = (g, sub) => `<div class="top">
  <svg viewBox="-50 -50 100 100" width="86" height="86"><path d="M0-44 L12-14 44-12 19 8 27 40 0 22 -27 40 -19 8 -44-12 -12-14Z" fill="#FFD23F" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><circle cx="-9" cy="2" r="4" fill="#3b2a00"/><circle cx="9" cy="2" r="4" fill="#3b2a00"/><path d="M-8 12 Q0 19 8 12" fill="none" stroke="#3b2a00" stroke-width="3.5" stroke-linecap="round"/></svg>
  <div><div class="gt">نجومُ البراعم</div><div class="dt">${sub}</div></div><div class="gr">${g.name}</div></div>`;

const bingo = (g, ans) => `<div class="card" style="--c:${g.c};--l:${g.l}">${head(g, ans ? 'حلول بنغو · قارِنْ إجاباتِك' : 'واجب السبت · بنغو القراءة 🎯')}
<div class="ins">${ans ? 'الإجابات <b>بالأخضر</b>. كم صفّاً أكملتَ؟' : 'أجِبْ في كلِّ مربّع. كلّما أكملتَ <b>صفّاً أو عموداً أو قُطراً</b> صحيحاً قُلْ: <b>بنغو!</b> وإذا أكملتَ المربّعاتِ التسعةَ فأنتَ <b>بطلُ البنغو الذهبيّ</b> 🏆'}</div>
<div class="bg"><div class="bh"><span>B I N G O !</span></div>
${g.cells.map(([a, b, r], k) => `<div class="cl${ans ? ' ok' : ''}"><em>${AR(k + 1)}</em><div class="a">${a}</div>${b ? `<div class="b">${b}</div>` : ''}<div class="w">${ans ? r : ''}</div></div>`).join('')}</div>
<div class="ft">${ans ? 'أحسنتم يا أبطال 🌟' : 'أُرسلُ صورةَ البطاقة وعددَ «بنغو» التي حصلتُ عليها إلى الكروب 🌟'}</div></div>`;

const search = (g, k, ans) => {
  const { G, pos } = grid(g.words, k * 1009 + 7);
  const hl = new Set(Object.values(pos).flat().map(([y, x]) => y * 10 + x));
  return `<div class="card" style="--c:${g.c};--l:${g.l}">${head(g, ans ? 'حلول البحث عن الكلمات' : 'واجب السبت · ابحث عن الكلمة 🔎 · English')}
<div class="ins">${ans ? 'الكلمات الستّ <b>ملوّنة</b> في الشبكة، ومكتوبة أمام معانيها.' : 'اكتُبِ الكلمةَ الإنكليزيّةَ أمامَ معناها، ثمّ <b>ابحثْ عنها في الشبكة ولوّنْها</b>. الكلماتُ مكتوبةٌ <b>أفقيّاً ←</b> أو <b>عموديّاً ↓</b>.'}</div>
<div class="ws"><div class="gd">${G.flat().map((ch, i) => `<span class="${ans && hl.has(i) ? 'h' : ''}">${ch}</span>`).join('')}</div>
<div class="cs">${g.words.map(([w, m]) => `<div><b>${m} <small>(${AR(w.length)} حروف)</small></b><i>${ans ? w.toLowerCase() : w[0].toLowerCase() + ' '}</i></div>`).join('')}</div></div>
<div class="ft">${ans ? 'أحسنتم 🌟 · بالتوفيق في امتحان الغد' : 'أُرسلُ صورةَ البطاقة بعدَ التلوين إلى الكروب 🌟'}</div></div>`;
};

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const jobs = [];
  for (const k of [2, 3]) jobs.push([`bingo-g${k}`, bingo(BINGO[k], false)], [`bingo-g${k}-ans`, bingo(BINGO[k], true)]);
  for (const k of [4, 5, 6]) jobs.push([`words-g${k}`, search(WS[k], k, false)], [`words-g${k}-ans`, search(WS[k], k, true)]);
  for (const [n, h] of jobs) {
    await p.setContent(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${h}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => { const c = document.querySelector('.card'); return c.scrollHeight > c.clientHeight + 1 || [...document.querySelectorAll('.cl,.cs')].some(e => e.scrollHeight > e.clientHeight + 1); });
    if (over) console.log('OVERFLOW', n);
    await p.screenshot({ path: path.join(OUT, n + '.png') });
  }
  await b.close(); console.log('ok');
})();
