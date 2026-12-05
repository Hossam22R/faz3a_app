// ألعاب اليوم الخامس، اختبارات التقدّم، الصفحات الأولى والأخيرة لكتاب التلميذ — المحطّة الأولى
const K = require('./s1kit');
const { ins, img, spic, spicLine, avatar, hd, D, sb, hw } = K;
const { shuffle } = require('../../arabic-reading-levels/src/common');
const { U, META: M } = D;

const grid = (cols, items, { gap = 2.6, rows = '1fr', flex = 1 } = {}) => `<div style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));grid-auto-rows:${rows};gap:${gap}mm;${flex ? 'flex:1;' : 'flex:none;'}min-height:0">${items.join('')}</div>`;
const card = (id, w, { line = false, pt = 15, extra = '' } = {}) => `<div class="card">${extra}<div class="im">${line ? spicLine(id) : spic(id)}</div>${w ? `<div class="w" style="font-size:${pt}pt">${w}</div>` : ''}</div>`;
const W = u => U[u - 1].words;
const cap = s => s[0].toUpperCase() + s.slice(1);

// ---------- الألعاب ----------
function boardGame(u) {
  const ws = W(u), cells = [];
  for (let i = 0; i < 15; i++) cells.push(i === 0 ? 'START' : i === 14 ? 'FINISH' : i % 4 === 0 ? 'STAR' : ws[(i * 5) % ws.length]);
  // مسار متعرّج: ٥ أعمدة × ٣ صفوف
  const order = [0, 1, 2, 3, 4, 9, 8, 7, 6, 5, 10, 11, 12, 13, 14];
  const pos = []; order.forEach((c, k) => (pos[c] = k));
  const box = c => { const it = cells[pos[c]]; const k = pos[c];
    const head = `<span style="position:absolute;top:1mm;left:1.6mm;font-family:Fredoka;font-weight:700;font-size:10pt;color:#94A3B8">${k + 1}</span>`;
    if (it === 'START' || it === 'FINISH') return `<div class="card" style="background:var(--uc);border-color:var(--uc)"><span style="font-family:Fredoka;font-weight:700;font-size:16pt;color:#fff">${it}</span><span style="font-size:22pt">${it === 'START' ? '🚂' : '🏁'}</span></div>`;
    if (it === 'STAR') return `<div class="card" style="background:#FEF3C7;border-color:#F59E0B">${head}<span style="font-size:24pt;color:#F59E0B">★</span><span style="font-family:Fredoka;font-weight:700;font-size:11pt;text-align:center;line-height:1.15">Say a<br>sentence!</span></div>`;
    return `<div class="card">${head}<div class="im">${spic(it[1])}</div><div class="w" style="font-size:12pt">${it[0]}</div></div>`; };
  return `${ins('Play with a friend. Move and say.', 'ألعب مع صديقي: أتقدّم وأقول اسم الصورة')}
    <div class="ar-i" style="display:block;font-size:10pt;color:#475569;font-weight:600;flex:none">نرمي قطعة نقود: الوجه = خطوة، الظهر = خطوتان. نقول اسم الصورة التي نقف عليها، وعند النجمة نقول جملة: <span class="en-t" dir="ltr">${U[u - 1].pat.ex[1]}</span></div>
    ${grid(5, [...Array(15)].map((_, c) => box(c)))}`;
}
function missing(u) {
  const ws = W(u).slice(0, 6);
  const rounds = [[0, 3], [1, 5]].map(([seed, miss]) => { const a = shuffle(ws, seed + u); const b = shuffle(a.filter((_, i) => i !== miss), seed + 9); return { a, b, miss: a[miss][0] }; });
  return `${ins("What's missing? Look, say and draw.", 'ما الناقص؟ أنظر وأقول وأرسم الشيء الناقص')}
    ${rounds.map((r, k) => `<div class="bx" style="flex:1;gap:1.6mm"><div style="font-family:Fredoka;font-weight:700;font-size:12pt;color:var(--uc)">Round ${k + 1}</div>
      ${grid(6, r.a.map(w => card(w[1], w[0], { pt: 11 })))}
      <div style="display:flex;gap:2.6mm;flex:1;min-height:0">${grid(5, r.b.map(w => card(w[1], '', {})))}<div style="flex:0 0 32mm;border:.6mm dashed var(--uc);border-radius:3.5mm;display:flex;align-items:flex-end;justify-content:center;font-family:Fredoka;font-size:10pt;color:var(--uc);padding-bottom:1mm">It's a …</div></div></div>`).join('')}`;
}
function colourIt(u) {
  if (u === 3) {
    const cs = ['red', 'blue', 'green', 'yellow', 'orange', 'pink'];
    return `${ins('Read and colour the balloons.', 'أقرأ وألوّن البالونات باللون المكتوب')}
      ${grid(3, shuffle(cs, 5).map(cn => card('balloon', cn, { line: true, pt: 17 })))}
      ${ins('Colour and say: "It\'s red!"', 'ألوّن الصورة بما أحبّ وأقول لونها')}
      ${grid(4, ['apple', 'fish', 'car', 'bag'].map(id => card(id, '', { line: true })), { flex: 0, rows: '34mm' })}`;
  }
  const cs = ['red', 'blue', 'green', 'yellow', 'orange', 'pink', 'purple', 'brown'];
  return `${ins('Read and colour.', 'أقرأ وألوّن كلّ شيء باللون المكتوب')}
    ${grid(3, W(u).map(([w, id], i) => card(id, `<span style="color:#64748B">${cs[i]}</span> ${w}`, { line: true, pt: 14 })))}`;
}
function makeBingo(u) {
  const bank = [...W(u), ...W(u - 1).slice(0, 3), ...W(u - 2 > 0 ? u - 2 : 1).slice(0, 3)].slice(0, 12);
  return `${ins('Make your bingo! Write 8 words.', 'أصنع لوحتي: أختار ٨ كلمات من البنك وأكتبها، ثمّ أشطب ما يقوله المعلّم')}
    <div class="bx tint" style="flex:none;flex-direction:row;flex-wrap:wrap;gap:1.5mm 4mm;justify-content:center">${bank.map(([w]) => `<span style="font-family:Andika;font-weight:700;font-size:14pt">${w}</span>`).join('<span style="color:#CBD5E1">•</span>')}</div>
    <div style="display:flex;justify-content:center;flex:1;min-height:0"><div style="aspect-ratio:1;height:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:2mm;border:1mm solid var(--uc);border-radius:4mm;padding:2mm">${[...Array(9)].map((_, i) => `<div style="border:.5mm solid #CBD5E1;border-radius:2.5mm;${i === 4 ? 'background:var(--ul);display:flex;align-items:center;justify-content:center;font-size:24pt;color:var(--uc)' : ''}">${i === 4 ? '★' : ''}</div>`).join('')}</div></div>
    <div style="text-align:center;font-family:Fredoka;font-weight:700;font-size:16pt;color:var(--uc);flex:none">BINGO! 🎉 <span class="ar-i" style="font-size:10pt;color:#475569">(أقولها عندما أشطب صفّاً كاملاً)</span></div>`;
}
function labelBody(u) {
  const parts = W(u);
  return `${ins('Look and write the words.', 'أنظر وأكتب أسماء أجزاء الجسم')}
    <div class="bx tint" style="flex:none;flex-direction:row;gap:5mm;justify-content:center;font-family:Andika;font-weight:700;font-size:15pt">${parts.map(w => w[0]).join(' · ')}</div>
    <div class="bx" style="flex:1;flex-direction:row;align-items:stretch;gap:3mm">
      <div style="flex:1;display:flex;flex-direction:column;justify-content:space-around">${[0, 1, 2].map(i => `<div style="display:flex;align-items:center;gap:2mm"><div style="width:20mm;height:20mm">${spic(parts[i][1])}</div><span class="wl" style="flex:1"></span></div>`).join('')}</div>
      <div style="flex:1;display:flex;flex-direction:column;justify-content:space-around">${[3, 4, 5].map(i => `<div style="display:flex;align-items:center;gap:2mm"><div style="width:20mm;height:20mm">${spic(parts[i][1])}</div><span class="wl" style="flex:1"></span></div>`).join('')}</div></div>
    ${ins('Play "Simon says" with your class.', 'ألعب «سايمن يقول» مع صفّي')}
    <div class="bx" style="flex:none;font-family:Fredoka;font-weight:600;font-size:13pt;line-height:1.6">Simon says: <b>Touch your nose!</b> → ✓ I touch my nose.<br><b>Touch your nose!</b> (no "Simon says") → ✗ I don't move!</div>`;
}
function matchIt(u) {
  const ws = W(u).slice(0, 6), right = shuffle(ws, u + 3);
  return `${ins('Read and match.', 'أقرأ وأصل الكلمة بصورتها')}
    <div class="bx" style="flex:1;flex-direction:row;justify-content:space-between;align-items:stretch">
      <div style="display:flex;flex-direction:column;justify-content:space-around">${ws.map(([w]) => `<div style="display:flex;align-items:center;gap:3mm"><span style="font-family:Andika;font-weight:700;font-size:19pt;min-width:34mm">${w}</span><span style="width:4mm;height:4mm;border-radius:50%;background:var(--uc)"></span></div>`).join('')}</div>
      <div style="display:flex;flex-direction:column;justify-content:space-around">${right.map(([, id]) => `<div style="display:flex;align-items:center;gap:3mm"><span style="width:4mm;height:4mm;border-radius:50%;background:var(--uc)"></span><div style="width:30mm;height:26mm">${spic(id)}</div></div>`).join('')}</div></div>`;
}
function actGuess(u) {
  const q = { 11: ['Are you happy?', 'Yes, I am! / No, I\'m not.'], 15: ['Are you a lion?', 'Yes, I am! ROAR!'] }[u] || ['Is it a ...?', 'Yes, it is!'];
  return `${ins('Act and guess! Your friend guesses.', 'أمثّل بلا كلام، وصديقي يخمّن')}
    <div class="bx tint" style="flex:none;flex-direction:row;gap:4mm;justify-content:center;font-family:Fredoka;font-weight:700;font-size:15pt"><span>A: ${q[0]}</span><span>B: ${q[1]}</span></div>
    ${grid(3, W(u).map(([w, id]) => card(id, w, { pt: 15, extra: '<span style="position:absolute;top:1.5mm;right:1.5mm;width:7mm;height:7mm;border:.5mm solid #94A3B8;border-radius:1.5mm"></span>' })))}
    <div class="ar-i" style="display:block;flex:none;font-size:10.5pt;color:#475569;font-weight:600">أضع ✓ في المربّع عندما يخمّن صديقي الصورة التي مثّلتها.</div>`;
}
function scene(obj, place, other) {
  // other: قطعة أثاث، obj: الشيء، place: in | on | under
  const at = { on: 'left:25%;top:0;width:50%;height:46%', under: 'left:30%;bottom:2%;width:40%;height:34%', in: 'left:30%;top:22%;width:40%;height:40%' }[place];
  return `<div style="position:relative;width:100%;height:44mm;flex:none"><div style="position:absolute;inset:${place === 'on' ? '30% 5% 0 5%' : '0 5% 0 5%'}">${spic(other)}</div><div style="position:absolute;${at}">${spic(obj)}</div></div>`;
}
function where(u) {
  const S = [['cat', 'on', 'bed', "Where's the cat?"], ['ball', 'under', 'table', "Where's the ball?"], ['teddy', 'in', 'box', "Where's the teddy?"]];
  return `${ins('Look, read and circle.', 'أنظر وأقرأ وأحيط الكلمة الصحيحة')}
    ${grid(3, S.map(([o, pl, f, q]) => `<div class="card" style="justify-content:space-between"><div style="font-family:Fredoka;font-weight:700;font-size:12.5pt">${q}</div>${scene(o, pl, f)}<div style="font-family:Andika;font-weight:700;font-size:12pt">It's <span style="border:.4mm solid #CBD5E1;border-radius:2mm;padding:0 1.4mm">in</span> <span style="border:.4mm solid #CBD5E1;border-radius:2mm;padding:0 1.4mm">on</span> <span style="border:.4mm solid #CBD5E1;border-radius:2mm;padding:0 1.4mm">under</span> the ${f}.</div></div>`), { flex: 1 })}
    ${ins('Draw a ball under the chair and a cat on the sofa.', 'أرسم كرة تحت الكرسيّ وقطّة على الأريكة')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm;flex:1;min-height:0">${['chair', 'sofa'].map(id => `<div class="card"><div class="im">${spicLine(id)}</div></div>`).join('')}</div>`;
}

// ---------- اختبار التقدّم (اليوم الخامس من الوحدات ٤ و٨ و١٢ و١٦) ----------
function checkData(u) {
  const us = u === 16 ? [1, 3, 5, 7, 9, 11, 13, 15, 2, 6, 10, 14] : [u - 3, u - 2, u - 1, u];
  const pool = us.flatMap(x => W(x).slice(0, 6).map(w => [...w, x]));
  const pick = (seed, n) => shuffle(pool, seed).slice(0, n);
  const listen = [0, 1, 2, 3].map(i => { const row = shuffle(pool, u * 13 + i).slice(0, 3); return { row, ans: row[(i * 2 + u) % 3][0] }; });
  const match = pick(u * 17, 4);
  const write = pick(u * 19, 8).filter(w => /^[a-z]+$/.test(w[0]) && w[0].length <= 6).slice(0, 4);
  const yesno = pick(u * 23, 4).map((w, i) => { const other = pool[(pool.indexOf(w) + 7) % pool.length]; const ok = i % 2 === 0; return { pic: w[1], word: ok ? w[0] : other[0], ok }; });
  const speak = us.slice(0, 4).map(x => U[x - 1].pat.q.replace('____', '…'));
  return { us, listen, match, write, yesno, speak };
}
function progressCheck(u, { P, H, insReset }) {
  insReset();
  const c = checkData(u), n = u / 4;
  const title = u === 16 ? `Station ${M.n} Final Check` : `Progress Check ${n}`;
  const score = t => `<span style="margin-left:auto;font-family:Fredoka;font-weight:700;font-size:11pt;border:.5mm solid var(--uc);border-radius:2mm;padding:0 2mm;color:var(--uc)">___ / ${t}</span>`;
  const art = s => `<span style="display:inline-flex;align-items:center;gap:2mm;width:100%">${s}</span>`;
  return P(`${H(u, 5, title, u === 16 ? `الاختبار النهائيّ للمحطّة ${M.ord}` : 'اختبار التقدّم')}
    ${art(ins('Listen and tick ✓.', 'أستمع إلى المعلّم وأضع ✓ تحت الصورة') + score(4))}
    ${grid(2, c.listen.map((L, i) => `<div class="bx" style="flex-direction:row;gap:1.6mm;padding:1.4mm 2mm"><b style="font-family:Fredoka;color:var(--uc)">${i + 1}</b>${L.row.map(w => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:.6mm;min-width:0"><div style="width:100%;height:12.5mm">${spic(w[1])}</div><span style="width:5.5mm;height:5.5mm;border:.5mm solid #94A3B8;border-radius:1.4mm"></span></div>`).join('')}</div>`), { flex: 0, rows: '20mm' })}
    ${art(ins('Read and match.', 'أقرأ وأصل') + score(4))}
    <div class="bx" style="flex:none;gap:1mm"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2mm">${c.match.map(w => `<div style="text-align:center;font-family:Andika;font-weight:700;font-size:15pt">${w[0]}<div style="width:3.5mm;height:3.5mm;border-radius:50%;background:var(--uc);margin:1mm auto 0"></div></div>`).join('')}</div>
      <div style="height:5mm"></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2mm">${shuffle(c.match, u).map(w => `<div style="display:flex;flex-direction:column;align-items:center"><div style="width:3.5mm;height:3.5mm;border-radius:50%;background:var(--uc);margin-bottom:1mm"></div><div style="width:100%;height:13mm">${spic(w[1])}</div></div>`).join('')}</div></div>
    ${art(ins('Look and write.', 'أنظر وأكتب الكلمة') + score(4))}
    ${grid(4, c.write.map(w => `<div class="card" style="gap:1.2mm"><div style="width:100%;height:10.5mm">${spic(w[1])}</div><span style="font-family:Andika;font-weight:700;font-size:13pt;letter-spacing:1mm">${w[0][0]}${'_'.repeat(w[0].length - 1)}</span></div>`), { flex: 0, rows: '23mm' })}
    ${art(ins('Read and tick ✓ or cross ✗.', 'أقرأ: هل الكلمة تناسب الصورة؟') + score(4))}
    ${grid(4, c.yesno.map(y => `<div class="card" style="flex-direction:row;gap:1.6mm"><div style="width:12mm;height:12mm;flex:none">${spic(y.pic)}</div><span style="font-family:Andika;font-weight:700;font-size:13pt;flex:1">${y.word}</span><span style="width:7mm;height:7mm;border:.5mm solid #94A3B8;border-radius:1.5mm;flex:none"></span></div>`), { flex: 0, rows: '16mm' })}
    ${art(ins('Speak with your teacher.', 'أتحدّث مع المعلّم (يضع المعلّم ✓)') + score(4))}
    <div class="bx tint" style="flex:1;justify-content:space-around">${c.speak.map(q => `<div style="display:flex;justify-content:space-between;align-items:center;font-family:Fredoka;font-weight:600;font-size:12pt"><span>🗣 ${q}</span><span style="width:7mm;height:7mm;border:.5mm solid var(--uc);border-radius:1.5mm;background:#fff"></span></div>`).join('')}
</div>`, { u }).replace('Speak with your teacher.', 'Speak with your teacher. <b style="margin-left:6mm;color:var(--uc)">Total: ___ / 20</b>');
}

// ---------- قطار ----------
const train = (col = '#E74C3C') => `<svg viewBox="0 0 400 160" style="width:100%;height:100%"><g stroke="#2B2D42" stroke-width="4" stroke-linejoin="round">
  <rect x="250" y="40" width="110" height="80" rx="10" fill="${col}"/><rect x="270" y="10" width="60" height="40" rx="6" fill="${col}"/><rect x="282" y="20" width="36" height="22" rx="4" fill="#AED6F1"/>
  <rect x="356" y="70" width="30" height="50" rx="6" fill="#F4D03F"/><rect x="230" y="20" width="22" height="30" rx="3" fill="#2B2D42"/>
  <rect x="130" y="56" width="110" height="64" rx="10" fill="#3498DB"/><rect x="146" y="68" width="30" height="24" rx="4" fill="#fff"/><rect x="194" y="68" width="30" height="24" rx="4" fill="#fff"/>
  <rect x="10" y="56" width="110" height="64" rx="10" fill="#27AE60"/><rect x="26" y="68" width="30" height="24" rx="4" fill="#fff"/><rect x="74" y="68" width="30" height="24" rx="4" fill="#fff"/>
  ${[40, 90, 160, 210, 280, 330].map(x => `<circle cx="${x}" cy="126" r="16" fill="#424949"/><circle cx="${x}" cy="126" r="5" fill="#fff"/>`).join('')}
  <circle cx="230" cy="8" r="9" fill="#D5D8DC" stroke-width="2"/><circle cx="214" cy="-4" r="6" fill="#EAEDED" stroke-width="2"/></g>
  <path d="M0 148 H400" stroke="#7F8C8D" stroke-width="5"/></svg>`;

// ---------- الصفحات الأولى ----------
function front({ P, HG }) {
  const out = [];
  out.push(P(`<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5mm;text-align:center">
    <div style="font-family:Cairo;font-weight:900;font-size:16pt;color:#B45309;border:.6mm solid #B45309;border-radius:6mm;padding:.5mm 8mm">مدارس براعم كربلاء الأهليّة</div>
    <div style="font-family:Fredoka;font-weight:700;font-size:56pt;line-height:1;color:#1E3A8A">English Stations</div>
    <div class="ar-i" style="font-size:18pt;font-weight:800;color:#334155">محطّات الإنكليزيّة · دورة الانغماس</div>
    <div style="width:150mm;height:60mm">${train()}</div>
    <div style="background:${M.col};color:#fff;border-radius:5mm;padding:1mm 12mm;font-family:Fredoka;font-weight:700;font-size:26pt">Station ${M.n} · ${M.title}</div>
    <div class="ar-i" style="font-size:14pt;font-weight:700;color:#475569">المحطّة ${M.ord} · كتاب التلميذ والتمارين · ٨٠ حصّة</div>
    <div style="width:150mm;display:flex;flex-direction:column;gap:5mm;font-family:Fredoka;font-weight:600;font-size:14pt;margin-top:6mm">${['My name:', 'My class:', 'My teacher:'].map(t => `<div style="display:flex;gap:3mm"><span>${t}</span><span style="flex:1;border-bottom:.5mm dotted #111"></span></div>`).join('')}</div></div>`));
  // الإهداء
  out.push(P(`<div style="flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;direction:rtl;font-family:Cairo;padding:0 8mm">
    <div style="border:1mm solid #B45309;border-radius:8mm;padding:12mm 12mm 10mm;position:relative;background:linear-gradient(180deg,#FFFBEB,#fff)">
      <div style="position:absolute;top:-7mm;left:50%;transform:translateX(-50%);background:#B45309;color:#fff;border-radius:5mm;padding:.5mm 10mm;font-weight:900;font-size:17pt">إهداء</div>
      <div style="font-size:15pt;line-height:2.15;font-weight:600;color:#1F2937;text-align:justify">
        <p style="margin:0 0 3mm;font-weight:800;font-size:16pt;color:#92400E">إلى أبنائي وبناتي، تلاميذ براعم كربلاء الأعزّاء…</p>
        <p style="margin:0 0 3mm">صُنع هذا الكتاب من أجلكم أنتم. في كلّ صفحة منه كلمةٌ جديدة تنتظركم، وحوارٌ ستقولونه بثقة، وحرفٌ ستكتبونه بأيديكم الصغيرة.</p>
        <p style="margin:0 0 3mm">لا تخافوا من الخطأ؛ فكلّ من يتكلّم الإنكليزيّة اليوم بطلاقة بدأ مثلكم بكلمة واحدة: <span dir="ltr" style="font-family:Fredoka;font-weight:700;color:#1E3A8A">Hello!</span></p>
        <p style="margin:0 0 3mm">تكلّموا كلّ يوم، والعبوا، واسألوا، وغنّوا مع معلّميكم، وستجدون أنفسكم في نهاية هذه المحطّة تتحدّثون وتقرؤون وتكتبون، وتنطلقون إلى المحطّة التالية بقلوب واثقة.</p>
        <p style="margin:0">أنا فخورٌ بكم، وأنتظر اليوم الذي أسمعكم فيه تتحدّثون الإنكليزيّة في ساحة مدرستنا.</p></div>
      <div style="margin-top:8mm;text-align:left;font-size:13pt;font-weight:700;color:#475569">مع محبّتي،</div>
      <div style="text-align:left;font-size:17pt;font-weight:900;color:#92400E">حسام الجنابي .. مدير المدرسة</div></div>
    <div style="width:60mm;height:30mm;margin-top:10mm">${train('#B45309')}</div></div>`));
  // أنا وأصدقائي
  const meet = [['adam', "Hi! I'm Adam. I'm seven."], ['noor', "Hello! I'm Noor. I'm eight."], ['teacher', "I'm Miss Sara, your teacher!"]];
  out.push(P(`${HG('Meet My Friends', 'أتعرّف أصدقائي في الكتاب', '#E74C3C')}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;height:92mm;flex:none">${meet.map(([w, t]) => `<div class="card" style="justify-content:flex-start;padding:2mm"><div class="bub" style="font-size:12.5pt;text-align:center">${t}</div><div class="im">${spic(w === 'adam' ? 'adam' : w === 'noor' ? 'noor' : 'teacher')}</div></div>`).join('')}</div>
    ${HG('This Is Me!', 'هذا أنا', '#2563EB')}
    <div class="bx" style="flex:1;flex-direction:row;gap:4mm">
      <div style="flex:0 0 70mm;border:.8mm dashed #94A3B8;border-radius:5mm;display:flex;align-items:flex-end;justify-content:center;font-family:Fredoka;color:#94A3B8;padding-bottom:2mm">Draw yourself or stick a photo</div>
      <div style="flex:1;display:flex;flex-direction:column;justify-content:space-around;font-family:Fredoka;font-weight:600;font-size:16pt">${['My name is', "I'm ____ years old.", 'My school is Baraem Karbala.', 'I like'].map(t => `<div>${t.includes('____') ? t.replace('____', '<span class="wl" style="min-width:16mm"></span>') : `${t} ${t.includes('Baraem') ? '' : '<span class="wl" style="min-width:52mm"></span>'}`}</div>`).join('')}</div></div>`));
  // لغة الصفّ
  const cmd = [['Listen!', 'ear', 'أستمع'], ['Look!', 'eyes', 'أنظر'], ['Say!', 'mouth', 'أقول'], ['Stand up!', 'stand', 'أقف'], ['Sit down!', 'sit', 'أجلس'], ['Open your book!', 'read', 'أفتح كتابي'], ['Write!', 'pencil', 'أكتب'], ['Work in pairs!', 'friends', 'أعمل مع صديقي'], ['Colour!', 'red', 'ألوّن']];
  out.push(P(`${HG('Classroom English', 'لغة الصفّ: أسمعها من المعلّم كلّ يوم', '#16A34A')}
    ${grid(3, cmd.map(([e, id, a]) => `<div class="card"><div class="im">${spic(id)}</div><div class="w" style="font-size:16pt">${e}</div><div class="ar-i" style="font-size:11pt;color:#475569;font-weight:700">${a}</div></div>`))}
    <div class="bx tint" style="flex:none;--uc:#16A34A;--ul:#16A34A1A;font-family:Fredoka;font-weight:600;font-size:13.5pt;line-height:1.6;flex-direction:row;justify-content:space-around;flex-wrap:wrap">${['Please.', 'Thank you!', 'Sorry!', 'Can I go out, please?', 'I don\'t understand.', 'Again, please.'].map(t => `<span>${t}</span>`).join('<span style="color:#94A3B8">•</span>')}</div>`));
  // خريطة المحطّات
  out.push(P(`${HG('My Station Map', 'خريطة رحلتي: ألوّن المحطّة عندما أنهيها', '#7C3AED')}
    <div style="display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:3.2mm 3mm;flex:1;min-height:0;position:relative">${U.map((x, i) => {
      const r = Math.floor(i / 4), c = r % 2 ? 3 - (i % 4) : i % 4;
      return `<div class="card" style="grid-row:${r + 1};grid-column:${c + 1};border-color:${x.col};border-width:.8mm;justify-content:space-between;padding:1.6mm">
        <div style="display:flex;width:100%;justify-content:space-between;align-items:center"><span style="background:${x.col};color:#fff;border-radius:50%;width:9mm;height:9mm;display:inline-flex;align-items:center;justify-content:center;font-family:Fredoka;font-weight:700;font-size:13pt">${i + 1}</span><span style="font-size:13pt;color:${x.col}">${'☆'.repeat(1)}</span></div>
        <div class="im">${spic(x.words[0][1])}</div><div class="w" style="font-size:13pt;text-align:center">${x.t}</div><div class="ar-i" style="font-size:9.5pt;color:#475569;font-weight:700">${x.ar}</div></div>`;
    }).join('')}</div>
    <div style="display:flex;align-items:center;gap:4mm;flex:none"><div style="width:52mm;height:21mm">${train()}</div><div style="font-family:Fredoka;font-weight:600;font-size:13pt">16 stations · 80 lessons · then… <b>${M.last ? 'Middle School' : `Station ${M.n + 1}`}!</b><br><span class="ar-i" style="font-size:10pt;color:#475569">١٦ محطّة صغيرة، ٨٠ حصّة، ثمّ أنطلق إلى ${M.last ? 'المدرسة المتوسّطة' : `المحطّة ${M.next}`}</span></div></div>`));
  return out;
}

// ---------- الصفحات الأخيرة ----------
function back({ P, HG }) {
  const all = U.flatMap(x => x.words.filter(w => !(M.n === 1 && x === U[15])));
  const seen = new Set(); const words = all.filter(w => (seen.has(w[0]) ? false : seen.add(w[0])));
  const half = Math.ceil(words.length / 2);
  const dict = (list, k) => P(`${HG(`Picture Dictionary ${k}`, 'قاموسي المصوّر', '#0891B2')}
    ${grid(7, list.map(([w, id, a]) => `<div class="card" style="padding:1mm;gap:.4mm"><div class="im">${spic(id)}</div><div class="w" style="font-size:11.5pt">${w}</div><div class="ar-i" style="font-size:8pt;color:#64748B;font-weight:700">${a}</div></div>`), { gap: 1.8 })}`);
  const cert = P(`<div style="flex:1;border:2.4mm double #F59E0B;border-radius:8mm;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5mm;text-align:center;padding:10mm">
    <div style="font-family:Cairo;font-weight:900;font-size:14pt;color:#B45309">مدارس براعم كربلاء الأهليّة</div>
    <div style="width:80mm;height:34mm">${train()}</div>
    <div style="font-family:Fredoka;font-weight:700;font-size:40pt;color:#B45309;line-height:1">Certificate</div>
    <div class="ar-i" style="font-size:16pt;font-weight:800;color:#92400E">شهادة إتمام المحطّة ${M.ord}</div>
    <div style="font-family:Fredoka;font-weight:600;font-size:16pt;line-height:1.8">This is to certify that<br><span style="display:inline-block;width:120mm;border-bottom:.6mm dotted #111"></span><br>has completed <b>Station ${M.n} · ${M.title}</b><br>and is ready for <b>${M.last ? 'Middle School English' : `Station ${M.n + 1}`}</b>. Well done!</div>
    <div style="display:flex;gap:8mm;font-size:20pt">⭐⭐⭐</div>
    <div style="display:flex;gap:24mm;font-family:Cairo;font-size:12.5pt;font-weight:700;margin-top:4mm"><span>معلّم/ة المادّة: ..............</span><span>مدير المدرسة: حسام الجنابي</span></div>
    <div style="font-family:Cairo;font-size:11pt;color:#64748B">التاريخ: ..../..../٢٠٢..</div></div>`);
  return [dict(words.slice(0, half), 1), dict(words.slice(half), 2), cert];
}

module.exports = { boardGame, missing, colourIt, makeBingo, labelBody, matchIt, actGuess, where, progressCheck, checkData, front, back, train };
