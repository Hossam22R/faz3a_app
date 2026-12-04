// English Stations — Station 1 «Hello, English!»: كتاب التلميذ (الكتاب والكرّاس معاً) ٨٨ صفحة
// ٨٠ حصّة: صفحة لكلّ حصّة. اليوم ١ كلمات، ٢ حوار، ٣ أصوات، ٤ كتابة، ٥ لعب وتقييم ذاتيّ (أو اختبار تقدّم في الوحدات ٤ و٨ و١٢ و١٦)
const path = require('path');
const K = require('./s1kit');
const { P, H, HG, ins, insReset, img, sb, hw, spic, spicLine, avatar, hd, D } = K;
const { shuffle } = require('../../arabic-reading-levels/src/common');
const X = require('./s1extra');
const S2 = K.ST === 2 ? require('./s2days') : null;
const { U, NAMES } = D;
const ROOT = path.resolve(__dirname, '..');

const grid = (cols, items, { gap = 2.6, rows = '1fr' } = {}) => `<div style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));grid-auto-rows:${rows};gap:${gap}mm;flex:1;min-height:0">${items.join('')}</div>`;
const card = (id, w, { no = false, line = false, pt = 16 } = {}) => `<div class="card">${no ? '<span class="no"></span>' : ''}<div class="im">${line ? spicLine(id) : spic(id)}</div>${w ? `<div class="w" style="font-size:${pt}pt">${w}</div>` : ''}</div>`;
const faces3 = () => `<span style="display:inline-flex;gap:2mm">${['#16A34A', '#F59E0B', '#EF4444'].map((c, i) => `<svg viewBox="0 0 24 24" style="width:9mm;height:9mm"><circle cx="12" cy="12" r="10.5" fill="#fff" stroke="${c}" stroke-width="1.6"/><circle cx="8.5" cy="10" r="1.2" fill="${c}"/><circle cx="15.5" cy="10" r="1.2" fill="${c}"/><path d="${['M7.5 14.5 Q12 18.5 16.5 14.5', 'M8 15.5 H16', 'M7.5 17 Q12 13 16.5 17'][i]}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></svg>`).join('')}</span>`;

// ---------- اليوم ١: كلمات ----------
function day1(u) {
  const Uu = U[u - 1]; insReset();
  const n = Uu.words.length, cols = n === 8 ? 4 : n > 6 ? 5 : 3;
  return P(`${H(u, 1)}
    ${ins('Look, listen and say.', 'أنظر وأستمع وأردّد')}
    ${ins('Listen and number.', 'أستمع إلى المعلّم وأكتب الرقم في الدائرة')}
    ${grid(cols, Uu.words.map(([w, id]) => card(id, w, { no: true, pt: n > 6 ? 15 : 18 })))}
    ${ins("Let's chant!", 'أنشد مع المعلّم والحركات')}
    <div class="bx tint" style="flex:none;flex-direction:row;align-items:center;gap:4mm"><div style="font-size:30pt;color:var(--uc)">♫</div>
      <div style="font-family:Fredoka;font-weight:600;font-size:14.5pt;line-height:1.5">${Uu.chant.join('<br>')}</div></div>
    ${ins('Point and say.', 'أشير إلى الصورة وأقول اسمها لصديقي')}
    <div style="display:flex;gap:3mm;flex:none">${Uu.words.slice(0, 6).map(([w]) => `<span style="flex:1;border:.5mm dashed var(--uc);border-radius:3mm;text-align:center;font-family:Fredoka;font-weight:700;font-size:13pt;padding:1mm 0">${w} <span style="color:#CBD5E1">☐</span></span>`).join('')}</div>`, { u });
}

// ---------- اليوم ٢: حوار ----------
function bubbleRow(sp, line, right) {
  return `<div style="display:flex;align-items:center;gap:2.5mm;${right ? 'flex-direction:row-reverse' : ''}">
    <div style="width:${sp === 'class' ? 34 : 22}mm;height:22mm;flex:none;border-radius:50%;${sp === 'class' ? '' : 'background:var(--ul);border:.5mm solid var(--uc);overflow:hidden'}">${avatar(sp)}</div>
    <div style="display:flex;flex-direction:column;${right ? 'align-items:flex-end' : ''};min-width:0"><span style="font-family:Fredoka;font-weight:700;font-size:10pt;color:var(--uc)">${NAMES[sp] || sp}</span><div class="bub">${line}</div></div></div>`;
}
function day2(u) {
  const Uu = U[u - 1]; insReset();
  const pairs = [0, 2, 4].map(i => Uu.talk.slice(i, i + 2));
  const prompts = Uu.words.slice(0, 4);
  return P(`${H(u, 2)}
    ${ins('Listen, read and act.', 'أستمع وأقرأ وأمثّل الحوار')}
    <div class="bx" style="flex:1;justify-content:space-around;padding:2.4mm 4mm">${pairs.map((pr, k) => `<div style="display:flex;flex-direction:column;gap:1.4mm">${pr.map(([sp, line], j) => bubbleRow(sp, line, j % 2 === 1)).join('')}</div>${k < 2 ? '<div style="border-top:.4mm dashed #CBD5E1"></div>' : ''}`).join('')}</div>
    ${ins('Your turn! Ask and answer with a friend.', 'دوري! أسأل صديقي ويجيبني')}
    <div class="bx tint" style="flex:none;gap:2.4mm">
      <div style="display:flex;gap:3mm;align-items:center;font-family:Fredoka;font-weight:700;font-size:15pt">
        <span style="background:#fff;border-radius:3mm;padding:1mm 3mm;border:.5mm solid var(--uc)">A: ${Uu.pat.q}</span><span style="background:#fff;border-radius:3mm;padding:1mm 3mm;border:.5mm solid var(--uc)">B: ${Uu.pat.a}</span></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2.5mm;height:30mm">${prompts.map(([w, id]) => card(id, w, { pt: 12 })).join('')}</div></div>
    <div style="display:flex;justify-content:space-between;align-items:center;font-family:Fredoka;font-weight:600;font-size:12.5pt;flex:none">
      <span>I said it with <span class="wl" style="min-width:40mm"></span> <span class="ar-i" style="font-size:9.5pt;color:#475569">(اسم صديقي)</span></span><span>How well? ${faces3()}</span></div>`, { u });
}

// ---------- اليوم ٣: أصوات ----------
const ALL_PICS = { s: 'sun', a: 'apple', t: 'turtle', p: 'panda', i: 'igloo', n: 'nest', m: 'moon', d: 'dog', g: 'grapes', o: 'octopus', c: 'cat', k: 'kite', e: 'egg', u: 'umbrella', r: 'rabbit', h: 'hat', b: 'ball', f: 'fish', l: 'lion', j: 'jug', v: 'van', w: 'web', y: 'yoyo', z: 'zip' };
const firstSound = (u) => {
  const S = U[u - 1].sounds;
  if (S.length === 1) { // حرفان لصوت واحد: هل تسمع الصوت؟
    const yes = S[0].pics.slice(0, 3), no = { sh: ['sun', 'cheese', 'socks'], ch: ['shell', 'cat', 'shoes'], th: ['tree', 'sun', 'teddy'], ng: ['nest', 'bag', 'egg'] }[S[0].l];
    return shuffle([...yes.map(id => [id, 1]), ...no.map(id => [id, 0])], u * 7);
  }
  const items = S.flatMap(s => s.pics.slice(0, s.l === 'qu' ? 1 : 2).map(id => [id, s.l]));
  return shuffle(items, u * 11).slice(0, 8);
};
function day3(u) {
  const Uu = U[u - 1]; insReset();
  const S = Uu.sounds, two = S.length > 1;
  const letterCard = s => `<div class="card" style="flex-direction:row;gap:3mm;padding:2mm 3mm;border-color:var(--uc);background:var(--ul)">
      <div style="display:flex;flex-direction:column;align-items:center;flex:none"><span class="en-t" style="font-size:${s.l.length > 1 ? 40 : 44}pt;line-height:1;color:${'aeiou'.includes(s.l) ? K.VC : K.CC}">${s.l.length > 1 ? s.l : s.l.toUpperCase() + ' ' + s.l}</span><span style="font-family:Fredoka;font-weight:700;font-size:13pt">/${s.l === 'qu' ? 'kw' : s.l === 'x' ? 'ks' : s.l}/</span></div>
      <div style="display:flex;gap:2mm;height:20mm;flex:1;min-width:0">${s.pics.slice(0, 3).map(id => `<div style="flex:1;min-width:0">${spic(id)}</div>`).join('')}</div></div>`;
  const fs = firstSound(u);
  const i1 = ins('Look, listen and say the sound.', 'أنظر وأستمع وأقول الصوت');
  const sounds = `<div style="display:grid;grid-template-columns:repeat(${S.length > 2 ? 2 : S.length},1fr);gap:2.5mm;flex:none">${S.map(s => letterCard(s)).join('')}</div>
    <div class="ar-i" style="font-size:10.5pt;color:#334155;font-weight:700;display:block;flex:none">🔊 ${S.map(s => `<b class="en-t">${s.l}</b>: ${s.tip}`).join(' · ')}</div>`;
  const task = two
    ? `${ins('Say the first sound. Circle the letter.', 'أقول الصوت الأوّل وأحيط الحرف الصحيح')}
      ${grid(4, fs.map(([id]) => `<div class="card"><div class="im">${spic(id)}</div><div style="display:flex;gap:2.5mm">${S.map(s => `<span class="en-t" style="font-size:15pt;border:.4mm solid #CBD5E1;border-radius:50%;width:9mm;height:9mm;display:inline-flex;align-items:center;justify-content:center;line-height:1">${s.l}</span>`).join('')}</div></div>`))}`
    : `${ins(`Can you hear /${S[0].l}/? Tick or cross.`, `هل أسمع الصوت ${S[0].l}؟ أضع ✓ أو ✗`)}
      ${grid(6, fs.map(([id]) => `<div class="card"><div class="im">${spic(id)}</div><span style="width:9mm;height:9mm;border:.5mm solid #94A3B8;border-radius:2mm"></span></div>`))}`;
  const blend = Uu.blend.length
    ? `${ins('Say the sounds. Read the word.', 'أقول الأصوات ثمّ أدمجها وأقرأ الكلمة')}
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2.5mm;flex:none">${Uu.blend.map(w => `<div class="card" style="padding:2mm 1mm">${sb(w, 22)}</div>`).join('')}</div>`
    : `${ins('Find and circle s and a.', 'أبحث عن s و a وأحيطهما بدائرة')}
      <div class="bx" style="flex:none;font-family:Andika;font-weight:700;font-size:24pt;letter-spacing:3.2mm;text-align:center;line-height:1.5">${shuffle([...'ssssssaaaaaa', ...'tmbdpnoe'], 3).join('')}</div>`;
  return P(`${H(u, 3)}${i1}${sounds}${task}${blend}`, { u });
}

// ---------- اليوم ٤: كتابة ----------
function day4(u) {
  const Uu = U[u - 1]; insReset();
  const S = Uu.sounds;
  const letRows = S.length > 2
    ? [S.slice(0, 2), S.slice(2)].map(g => hw(g.map(x => x.l.length > 1 ? `${x.l} ${x.l}` : `${x.l.toUpperCase()} ${x.l} ${x.l}`).join('   '))).join('')
    : S.map(s => (s.l.length > 1 ? hw(`${s.l}   ${s.l}   ${s.l}   ${s.l}`) : hw(`${s.l.toUpperCase()}  ${s.l.toUpperCase()}  ${s.l}  ${s.l}  ${s.l}  ${s.l}`))).join('');
  const ws = Uu.words.slice(0, 6).map(w => w[0]);
  const pick = [Uu.words[1], Uu.words[3]];
  const B = '<span class="wl" style="min-width:34mm"></span>';
  const an = w => (/^[aeiou]/.test(w) ? 'an' : 'a');
  const sentFor = ([w]) => ({ 1: `${B} !`, 3: `It's ${B}.`, 4: `I'm ${B}.`, 5: `This is my ${B}.`, 6: `Touch your ${B}.`, 11: `I'm ${B}.`, 12: `I can ${B}.`, 14: `It's ${B}.` }[u] || `It's ${an(w)} ${B}.`);
  const i1 = ins('Trace and write the letters.', 'أتتبّع الحروف ثمّ أكتبها وحدي');
  const i2 = ins('Trace the words.', 'أتتبّع الكلمات');
  const look = u === 16 ? '' : `${ins('Look and write.', 'أنظر وأكمل الجملة بالكلمة المناسبة')}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm;flex:none">${pick.map(wd => `<div class="bx" style="flex-direction:row;align-items:center;gap:2mm;height:24mm"><div style="width:22mm;height:100%;flex:none">${spic(wd[1])}</div><div style="font-family:Andika;font-weight:700;font-size:16pt;flex:1">${sentFor(wd)}</div></div>`).join('')}</div>`;
  const i4 = ins(u === 16 ? 'Draw yourself and write about you.' : 'Draw and write.', u === 16 ? 'أرسم نفسي وأكتب عنّي' : 'أرسم وأكتب جملة');
  return P(`${H(u, 4)}
    ${i1}<div class="bx" style="flex:none;gap:0">${letRows}</div>
    ${i2}<div class="bx" style="flex:none;gap:0">${hw(ws.slice(0, 3).join('  '))}${hw(ws.slice(3, 6).join('  '))}</div>
    ${look}${i4}
    <div class="bx" style="flex:1;flex-direction:row;gap:3mm">
      <div style="flex:0 0 58mm;border:.5mm dashed #94A3B8;border-radius:3mm"></div>
      <div style="flex:1;display:flex;flex-direction:column;justify-content:space-around">${u === 16
        ? ['My name is', "I'm", 'I like', 'I can'].map(t => `<div style="font-family:Andika;font-weight:700;font-size:15pt">${t} <span class="wl" style="min-width:55mm"></span></div>`).join('')
        : `<div style="font-family:Andika;font-weight:700;font-size:15pt">${Uu.sent} <span class="wl" style="min-width:60mm"></span></div>${hw('')}`}</div></div>`, { u });
}

// ---------- اليوم ٥: لعب وتقييم ذاتيّ ----------
function canDo(u) {
  const Uu = U[u - 1];
  return `${ins('I can…', 'أقيّم نفسي: ألوّن الوجه المناسب')}
    <div class="bx tint" style="flex:none;gap:1.6mm">${Uu.can.map(([en, ar]) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:3mm"><span style="font-family:Fredoka;font-weight:600;font-size:13.5pt">☆ I can ${en}. <span class="ar-i" style="font-size:10pt;color:#475569">${ar}</span></span>${faces3()}</div>`).join('')}</div>
    <div style="display:flex;gap:3mm;flex:none;align-items:stretch">
      <div class="parent" style="direction:rtl;flex:1;font-size:10.5pt;border-color:#94A3B8"><b>ركن الأهل:</b><span>${Uu.parent}</span></div>
      <div style="flex:0 0 34mm;border:.6mm dashed var(--uc);border-radius:50%;height:24mm;display:flex;align-items:center;justify-content:center;text-align:center;font-family:Fredoka;font-weight:700;font-size:10pt;color:var(--uc)">Teacher's<br>stamp</div></div>`;
}
const GAMES = {
  board: u => X.boardGame(u), whats: u => X.missing(u), colour: u => X.colourIt(u), bingo: u => X.makeBingo(u), simon: u => X.labelBody(u),
  match: u => X.matchIt(u), mime: u => X.actGuess(u), hide: u => X.where(u), ball: u => X.boardGame(u),
};
function day5(u) {
  const Uu = U[u - 1]; insReset();
  if (D.CHECK.includes(u)) return X.progressCheck(u, { P, H, ins, insReset });
  return P(`${H(u, 5)}${GAMES[Uu.game](u, { ins })}${canDo(u)}`, { u });
}

// ---------- الكتاب ----------
const pages = [];
pages.push(...X.front({ P, HG }));
for (let u = 1; u <= 16; u++) pages.push(day1(u), day2(u), (S2 || { day3 }).day3(u), (S2 || { day4 }).day4(u), day5(u));
pages.push(...X.back({ P, HG }));
if (require.main === module) {
  console.log('pages', pages.length);
  const { MISSING } = require('./spics'); if (MISSING.size) console.log('missing pics', MISSING.size, [...MISSING].join(' '));
  K.render(pages, path.join(ROOT, `output/station${K.ST}-student.pdf`));
}
module.exports = { firstSound };
