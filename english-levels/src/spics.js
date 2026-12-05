// رسوم «محطّات الإنكليزيّة»: شخصيّات (آدم، نور، المعلّمة، الأسرة) وأشياء الصفّ والملابس والطعام والألعاب والطقس والمشاعر
// أسلوب مسطّح ملوّن بحدّ داكن مدوّر. كلّ رسم SVG مستقلّ. ما لا يوجد هنا يُؤخذ من مكتبة صور «أقرأ بثقة».
const { pic: basePic } = require('../../arabic-reading-levels/src/pics');
const INK = '#2B2D42';
const SK = { a: '#F6C9A0', b: '#E8B184', c: '#D49A6A' };
const st = (w = 3) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const p = (d, f = 'none', w = 3) => `<path d="${d}" fill="${f}" ${st(w)}/>`;
const c = (x, y, r, f = '#fff', w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${st(w)}/>`;
const e = (x, y, rx, ry, f = '#fff', w = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${st(w)}/>`;
const r = (x, y, w, h, rr, f = '#fff', sw = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rr}" fill="${f}" ${st(sw)}/>`;
const l = (d, w = 3, col = INK) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const svg = (vb, body) => `<svg class="pic" data-fit="1" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><g>${body}</g></svg>`;

// ---------- الوجه ----------
// mood: happy | smile | sad | angry | tired | scared | hungry | sing | wow
function face(x, y, R, mood = 'smile', skin = SK.a) {
  const ex = R * 0.36, ey = y - R * 0.05, er = R * 0.09;
  let eyes = '', mouth = '', extra = '';
  const eye = (dx) => `<ellipse cx="${x + dx}" cy="${ey}" rx="${er}" ry="${er * 1.25}" fill="${INK}"/><circle cx="${x + dx + er * .35}" cy="${ey - er * .45}" r="${er * .35}" fill="#fff"/>`;
  eyes = eye(-ex) + eye(ex);
  const m = (d) => l(d, R * 0.07);
  switch (mood) {
    case 'happy': mouth = `<path d="M${x - R * .38} ${y + R * .3} Q${x} ${y + R * .78} ${x + R * .38} ${y + R * .3} Z" fill="#C0392B" ${st(R * .06)}/><path d="M${x - R * .2} ${y + R * .52} Q${x} ${y + R * .42} ${x + R * .2} ${y + R * .52} Q${x} ${y + R * .68} ${x - R * .2} ${y + R * .52}Z" fill="#F28B82"/>`; break;
    case 'sad': mouth = m(`M${x - R * .28} ${y + R * .55} Q${x} ${y + R * .3} ${x + R * .28} ${y + R * .55}`); extra = `<path d="M${x + ex + er * .2} ${ey + er * 1.6} q${-R * .06} ${R * .16} 0 ${R * .2} q${R * .06} ${-R * .04} 0 ${-R * .2}Z" fill="#5DADE2"/>`;
      eyes += l(`M${x - ex - er * 1.6} ${ey - er * 2.4} L${x - ex + er * 1.4} ${ey - er * 3.2} M${x + ex + er * 1.6} ${ey - er * 2.4} L${x + ex - er * 1.4} ${ey - er * 3.2}`, R * .05); break;
    case 'angry': mouth = m(`M${x - R * .26} ${y + R * .5} Q${x} ${y + R * .34} ${x + R * .26} ${y + R * .5}`);
      eyes += l(`M${x - ex - er * 1.8} ${ey - er * 3.2} L${x - ex + er * 1.6} ${ey - er * 1.8} M${x + ex + er * 1.8} ${ey - er * 3.2} L${x + ex - er * 1.6} ${ey - er * 1.8}`, R * .07); extra = `<ellipse cx="${x}" cy="${y + R * .15}" rx="${R * .85}" ry="${R * .5}" fill="#E74C3C" opacity=".18"/>`; break;
    case 'tired': eyes = l(`M${x - ex - er * 1.3} ${ey} q${er * 1.3} ${er * 1.2} ${er * 2.6} 0 M${x + ex - er * 1.3} ${ey} q${er * 1.3} ${er * 1.2} ${er * 2.6} 0`, R * .06);
      mouth = `<ellipse cx="${x}" cy="${y + R * .48}" rx="${R * .12}" ry="${R * .16}" fill="#C0392B" ${st(R * .05)}/>`;
      extra = `<text x="${x + R * .9}" y="${y - R * .7}" font-family="Fredoka" font-weight="700" font-size="${R * .5}" fill="#5B6CFF">z</text><text x="${x + R * 1.2}" y="${y - R * 1.05}" font-family="Fredoka" font-weight="700" font-size="${R * .38}" fill="#5B6CFF">z</text>`; break;
    case 'scared': eyes = `<circle cx="${x - ex}" cy="${ey}" r="${er * 1.6}" fill="#fff" ${st(R * .04)}/><circle cx="${x + ex}" cy="${ey}" r="${er * 1.6}" fill="#fff" ${st(R * .04)}/><circle cx="${x - ex}" cy="${ey}" r="${er * .7}" fill="${INK}"/><circle cx="${x + ex}" cy="${ey}" r="${er * .7}" fill="${INK}"/>`;
      mouth = `<path d="M${x - R * .22} ${y + R * .58} q${R * .11} ${-R * .16} ${R * .22} 0 q${R * .11} ${-R * .16} ${R * .22} 0" fill="none" ${st(R * .055)}/>`;
      extra = `<path d="M${x - R * .95} ${y - R * .55} q${-R * .09} ${R * .2} 0 ${R * .26} q${R * .09} ${-R * .06} 0 ${-R * .26}Z" fill="#85C1E9"/>`; break;
    case 'hungry': mouth = `<path d="M${x - R * .3} ${y + R * .36} Q${x} ${y + R * .7} ${x + R * .3} ${y + R * .36} Z" fill="#C0392B" ${st(R * .055)}/><ellipse cx="${x + R * .08}" cy="${y + R * .6}" rx="${R * .14}" ry="${R * .12}" fill="#F28B82"/>`;
      extra = `<path d="M${x + R * .34} ${y + R * .56} q${R * .04} ${R * .22} ${-R * .02} ${R * .3}" fill="none" stroke="#5DADE2" stroke-width="${R * .07}" stroke-linecap="round"/>`; break;
    case 'sing': mouth = `<ellipse cx="${x}" cy="${y + R * .48}" rx="${R * .17}" ry="${R * .22}" fill="#C0392B" ${st(R * .05)}/>`; break;
    case 'wow': mouth = `<ellipse cx="${x}" cy="${y + R * .5}" rx="${R * .14}" ry="${R * .18}" fill="#C0392B" ${st(R * .05)}/>`; break;
    default: mouth = m(`M${x - R * .3} ${y + R * .34} Q${x} ${y + R * .64} ${x + R * .3} ${y + R * .34}`);
  }
  const cheeks = ['sad', 'angry', 'scared', 'tired'].includes(mood) ? '' : `<circle cx="${x - R * .6}" cy="${y + R * .3}" r="${R * .14}" fill="#F5A3A3" opacity=".75"/><circle cx="${x + R * .6}" cy="${y + R * .3}" r="${R * .14}" fill="#F5A3A3" opacity=".75"/>`;
  return extra.startsWith('<ellipse') ? extra + eyes + cheeks + mouth : eyes + cheeks + mouth + extra;
}

// ---------- الشخصيّة ----------
// who: boy | girl | woman | man | grandma | grandpa | kid2 (ولد آخر) | girl2
const LOOK = {
  boy: { skin: SK.a, hair: 'short', hc: '#3E2723', top: '#2E86DE', bottom: '#34495E', kid: true },
  kid2: { skin: SK.b, hair: 'curly', hc: '#212121', top: '#27AE60', bottom: '#5D4037', kid: true },
  girl: { skin: SK.a, hair: 'hijab', hc: '#FFFFFF', hj: '#F06292', top: '#F06292', bottom: 'dress', dc: '#8E44AD', kid: true },
  girl2: { skin: SK.b, hair: 'hijab', hc: '#FFFFFF', hj: '#FFFFFF', top: '#F39C12', bottom: 'dress', dc: '#2C3E50', kid: true },
  woman: { skin: SK.a, hair: 'hijab', hj: '#16A085', top: '#16A085', bottom: 'long', dc: '#0E6655' },
  teacher: { skin: SK.b, hair: 'hijab', hj: '#34495E', top: '#5DADE2', bottom: 'long', dc: '#2C3E50', glasses: true },
  man: { skin: SK.b, hair: 'short', hc: '#212121', beard: '#212121', top: '#ECF0F1', bottom: '#566573' },
  grandma: { skin: SK.c, hair: 'hijab', hj: '#6C3483', top: '#6C3483', bottom: 'long', dc: '#4A235A', glasses: true, old: true },
  grandpa: { skin: SK.c, hair: 'bald', hc: '#D5D8DC', beard: '#EAECEE', top: '#A1887F', bottom: '#6D4C41', glasses: true, old: true },
};
// arms: [left, right] زوايا بالدرجات من الأسفل (0 = متدلٍّ، 90 = أفقي للخارج، 160 = مرفوع)
function person(who = 'boy', { mood = 'smile', arms = [20, 20], legs = 'stand', hold = '', sx = 0 } = {}) {
  const L = LOOK[who];
  const kid = !!L.kid, s = kid ? 1 : 1.12;
  const hx = 100, hy = kid ? 62 : 52, R = kid ? 34 : 30;
  const sh = hy + R + 6, tw = kid ? 52 : 58, th = kid ? 70 : 92;
  let out = '';
  // الحجاب الخلفيّ
  if (L.hair === 'hijab') out += p(`M${hx - R * 1.28} ${hy + R * 1.5} Q${hx - R * 1.45} ${hy - R * .2} ${hx - R * .9} ${hy - R * .95} Q${hx} ${hy - R * 1.55} ${hx + R * .9} ${hy - R * .95} Q${hx + R * 1.45} ${hy - R * .2} ${hx + R * 1.28} ${hy + R * 1.5} Z`, L.hj);
  // الساقان
  const legY = sh + th - 6, legL = kid ? 48 : 52;
  const legPath = (dx, ang) => { const a = ang * Math.PI / 180; const x2 = hx + dx + Math.sin(a) * legL, y2 = legY + Math.cos(a) * legL; return [x2, y2]; };
  const LA = { stand: [0, 0], run: [-35, 30], jump: [-18, 18], walk: [-14, 12], sit: [0, 0] }[legs] || [0, 0];
  const legsDraw = [[-12, LA[0]], [12, LA[1]]].map(([dx, a]) => {
    const [x2, y2] = legPath(dx, a);
    const col = L.bottom === 'dress' || L.bottom === 'long' ? L.skin : L.bottom;
    return l(`M${hx + dx} ${legY} L${x2} ${y2}`, 17, INK) + l(`M${hx + dx} ${legY} L${x2} ${y2}`, 11, col) + e(x2 + (dx < 0 ? -5 : 5), y2 + 3, 12, 6.5, '#424949', 2.5);
  }).join('');
  if (L.bottom !== 'long') out += legsDraw;
  // الجذع
  if (L.bottom === 'dress') out += p(`M${hx - tw / 2} ${sh + 4} Q${hx} ${sh - 6} ${hx + tw / 2} ${sh + 4} L${hx + tw / 2 + 14} ${sh + th + 4} Q${hx} ${sh + th + 12} ${hx - tw / 2 - 14} ${sh + th + 4} Z`, L.dc);
  else if (L.bottom === 'long') out += p(`M${hx - tw / 2} ${sh + 4} Q${hx} ${sh - 6} ${hx + tw / 2} ${sh + 4} L${hx + tw / 2 + 12} ${sh + th + 44} Q${hx} ${sh + th + 50} ${hx - tw / 2 - 12} ${sh + th + 44} Z`, L.dc) + e(hx - 14, sh + th + 48, 13, 6, '#424949', 2.5) + e(hx + 14, sh + th + 48, 13, 6, '#424949', 2.5);
  else out += r(hx - tw / 2, sh + th * .55, tw, th * .5, 8, L.bottom);
  out += p(`M${hx - tw / 2} ${sh + 10} Q${hx - tw / 2} ${sh} ${hx - tw / 2 + 12} ${sh} L${hx + tw / 2 - 12} ${sh} Q${hx + tw / 2} ${sh} ${hx + tw / 2} ${sh + 10} L${hx + tw / 2 + 2} ${sh + th * (L.bottom === 'dress' ? .62 : .66)} L${hx - tw / 2 - 2} ${sh + th * (L.bottom === 'dress' ? .62 : .66)} Z`, L.top);
  if (L.bottom === 'long') out += p(`M${hx - tw / 2} ${sh + 10} Q${hx - tw / 2} ${sh} ${hx - tw / 2 + 12} ${sh} L${hx + tw / 2 - 12} ${sh} Q${hx + tw / 2} ${sh} ${hx + tw / 2} ${sh + 10} L${hx + tw / 2 + 4} ${sh + th * .7} L${hx - tw / 2 - 4} ${sh + th * .7} Z`, L.top);
  // الذراعان
  const armL = kid ? 50 : 56;
  const hands = [];
  [[-1, arms[0]], [1, arms[1]]].forEach(([sd, ang]) => {
    const a = ang * Math.PI / 180, x1 = hx + sd * (tw / 2 - 4), y1 = sh + 10;
    const x2 = x1 + sd * Math.sin(a) * armL, y2 = y1 + Math.cos(a) * armL;
    out += l(`M${x1} ${y1} L${x2} ${y2}`, 17, INK) + l(`M${x1} ${y1} L${x2} ${y2}`, 11, L.top);
    hands.push([x2, y2]);
  });
  // الرأس
  if (L.hair === 'hijab') {
    out += p(`M${hx - R * 1.02} ${hy + R * .2} Q${hx - R * 1.1} ${hy - R * 1.2} ${hx} ${hy - R * 1.22} Q${hx + R * 1.1} ${hy - R * 1.2} ${hx + R * 1.02} ${hy + R * .2} Q${hx + R * .9} ${hy + R * 1.3} ${hx} ${hy + R * 1.32} Q${hx - R * .9} ${hy + R * 1.3} ${hx - R * 1.02} ${hy + R * .2}Z`, L.hj);
    out += e(hx, hy + R * .08, R * .82, R * .9, L.skin);
  } else {
    out += c(hx - R * .98, hy + R * .1, R * .2, L.skin) + c(hx + R * .98, hy + R * .1, R * .2, L.skin);
    out += c(hx, hy, R, L.skin);
    if (L.hair === 'short') out += p(`M${hx - R * .98} ${hy - R * .05} Q${hx - R * 1.05} ${hy - R * 1.15} ${hx + R * .05} ${hy - R * 1.08} Q${hx + R * 1.05} ${hy - R * 1.1} ${hx + R * .98} ${hy - R * .1} Q${hx + R * .7} ${hy - R * .62} ${hx + R * .1} ${hy - R * .58} Q${hx - R * .4} ${hy - R * .7} ${hx - R * .98} ${hy - R * .05}Z`, L.hc);
    if (L.hair === 'curly') out += [[-.75, -.6], [-.38, -.92], [0, -1.0], [.38, -.92], [.75, -.6], [-.92, -.2], [.92, -.2]].map(([a, b]) => c(hx + a * R, hy + b * R, R * .3, L.hc, 2.5)).join('');
    if (L.hair === 'bald') out += p(`M${hx - R * .98} ${hy - R * .05} Q${hx - R * 1.06} ${hy - R * .5} ${hx - R * .7} ${hy - R * .55} L${hx - R * .6} ${hy - R * .1}Z M${hx + R * .98} ${hy - R * .05} Q${hx + R * 1.06} ${hy - R * .5} ${hx + R * .7} ${hy - R * .55} L${hx + R * .6} ${hy - R * .1}Z`, L.hc);
  }
  if (L.beard) out += p(`M${hx - R * .86} ${hy + R * .15} Q${hx - R * .8} ${hy + R * 1.25} ${hx} ${hy + R * 1.3} Q${hx + R * .8} ${hy + R * 1.25} ${hx + R * .86} ${hy + R * .15} Q${hx + R * .6} ${hy + R * .75} ${hx} ${hy + R * .7} Q${hx - R * .6} ${hy + R * .75} ${hx - R * .86} ${hy + R * .15}Z`, L.beard, 2.5);
  out += face(hx, hy + (L.hair === 'hijab' ? R * .08 : 0), R * (L.hair === 'hijab' ? .86 : 1), mood, L.skin).replace(/<path d="M[^"]+" fill="none" stroke="#2B2D42" stroke-width="[\d.]+" stroke-linecap="round" stroke-linejoin="round"\/>$/, m => L.beard ? m.replace(INK, '#7B241C') : m);
  if (L.glasses) out += `<g fill="none" stroke="${INK}" stroke-width="2.4"><circle cx="${hx - R * .36}" cy="${hy - R * .02}" r="${R * .2}"/><circle cx="${hx + R * .36}" cy="${hy - R * .02}" r="${R * .2}"/><path d="M${hx - R * .16} ${hy - R * .02} h${R * .32}"/></g>`;
  if (L.old && L.hair === 'hijab') out += l(`M${hx - R * .55} ${hy - R * .5} q${R * .15} ${-R * .08} ${R * .3} 0`, 2) ;
  // اليدان والأشياء المحمولة
  hands.forEach(([x, y]) => (out += c(x, y, kid ? 7.5 : 8, L.skin, 2.5)));
  if (hold) out += HOLD[hold](hands, hx, sh);
  return out;
}
const HOLD = {
  book: ([a, b]) => p(`M${(a[0] + b[0]) / 2} ${a[1] - 30} l-28 -6 v34 l28 6 Z`, '#E74C3C') + p(`M${(a[0] + b[0]) / 2} ${a[1] - 30} l28 -6 v34 l-28 6 Z`, '#F1948A'),
  pencil: ([, b]) => `<g transform="rotate(-35 ${b[0]} ${b[1]})">${r(b[0] - 4, b[1] - 40, 8, 40, 2, '#F4D03F', 2.5)}${p(`M${b[0] - 4} ${b[1] - 40} L${b[0]} ${b[1] - 50} L${b[0] + 4} ${b[1] - 40}Z`, '#F5CBA7', 2.5)}</g>`,
  kite: ([, b]) => l(`M${b[0]} ${b[1]} Q${b[0] + 20} ${b[1] - 60} ${b[0] + 40} ${b[1] - 110}`, 2) + p(`M${b[0] + 40} ${b[1] - 150} l24 30 l-24 30 l-24 -30Z`, '#E74C3C'),
  ball: ([, b]) => c(b[0] + 6, b[1] - 18, 15, '#3498DB') + l(`M${b[0] - 9} ${b[1] - 18} h30 M${b[0] + 6} ${b[1] - 33} v30`, 2.5),
  umbrella: ([, b]) => l(`M${b[0]} ${b[1]} V${b[1] - 90}`, 4) + p(`M${b[0] - 60} ${b[1] - 80} Q${b[0]} ${b[1] - 150} ${b[0] + 60} ${b[1] - 80} Q${b[0] + 40} ${b[1] - 92} ${b[0] + 20} ${b[1] - 80} Q${b[0]} ${b[1] - 92} ${b[0] - 20} ${b[1] - 80} Q${b[0] - 40} ${b[1] - 92} ${b[0] - 60} ${b[1] - 80}Z`, '#AF7AC5'),
  paper: ([a, b]) => r(a[0] - 4, a[1] - 46, 52, 40, 3, '#fff', 2.5) + p(`M${a[0] + 6} ${a[1] - 22} q8 -12 16 0 t16 0`, 'none', 2.5),
};

// مشهد مع شخص
const fig = (who, o = {}, extra = '', vb = '0 0 200 280') => svg(vb, (o.before || '') + person(who, o) + extra);

// ---------- أشياء ----------
const OBJ = {
  // الصفّ
  pencil: () => `<g transform="rotate(-40 100 100)">${r(85, 20, 30, 140, 4, '#F4D03F')}${p('M85 160 L100 190 L115 160Z', '#F5CBA7')}${p('M95 180 L100 190 L105 180Z', INK, 2)}${r(85, 8, 30, 18, 5, '#F1948A')}${l('M95 30 V150 M105 30 V150', 2)}</g>`,
  bag: () => p('M60 70 Q60 40 100 40 Q140 40 140 70', 'none', 9) + r(40, 64, 120, 116, 22, '#E74C3C') + r(58, 120, 84, 46, 10, '#F1948A') + l('M70 120 h60', 3) + c(100, 100, 6, '#F4D03F'),
  ruler: () => `<g transform="rotate(-20 100 100)">${r(20, 78, 160, 44, 6, '#F9E79F')}${[...Array(15)].map((_, i) => l(`M${32 + i * 10} 78 v${i % 5 ? 10 : 18}`, 2)).join('')}</g>`,
  chair: () => r(56, 30, 88, 76, 10, '#E59866') + r(48, 104, 104, 20, 6, '#CA6F1E') + l('M58 124 V186 M142 124 V186 M70 124 V176 M130 124 V176', 8),
  desk: () => r(24, 70, 152, 20, 6, '#CA6F1E') + r(34, 90, 132, 36, 4, '#E59866') + l('M38 126 V186 M162 126 V186', 9),
  eraser: () => `<g transform="rotate(-15 100 100)">${r(40, 70, 120, 60, 10, '#F5B7B1')}${r(40, 70, 50, 60, 10, '#5DADE2')}</g>`,
  board: () => r(14, 34, 172, 112, 6, '#1E8449', 6) + l('M40 70 q20 -14 40 0 t40 0 M40 100 h60', 4, '#fff') + l('M50 146 L40 184 M150 146 L160 184', 6),
  // الطعام
  bread: () => p('M30 110 Q24 60 70 54 Q100 30 130 54 Q176 60 170 110 Q170 150 100 150 Q30 150 30 110Z', '#E6B87D') + l('M70 80 q8 18 0 40 M100 72 q8 22 0 50 M130 80 q8 18 0 40', 4, '#B9770E'),
  egg: () => e(100, 100, 78, 52, '#fff') + c(104, 100, 28, '#F7DC6F'),
  rice: () => p('M30 96 H170 Q166 170 100 172 Q34 170 30 96Z', '#5DADE2') + p('M36 96 Q40 50 100 48 Q160 50 164 96Z', '#FDFEFE') + [[70, 72], [92, 64], [118, 70], [140, 82], [60, 88], [104, 84], [128, 92], [84, 90]].map(([x, y]) => e(x, y, 6, 3, '#EAECEE', 1.5)).join(''),
  cake: () => r(40, 100, 120, 70, 10, '#F5B7B1') + p('M40 112 Q60 128 80 112 T120 112 T160 112 V100 Q160 90 150 90 H50 Q40 90 40 100Z', '#FDFEFE') + r(96, 54, 10, 36, 3, '#5DADE2', 2.5) + p('M101 40 q8 8 0 14 q-8 -6 0 -14Z', '#F39C12', 2),
  juice: () => p('M62 40 H138 L128 180 H72Z', '#F8C471') + l('M66 80 H134', 3) + l('M116 40 L132 10', 6, '#E74C3C'),
  cheese: () => p('M24 140 L176 140 L176 92 L24 60Z', '#F7DC6F') + p('M24 60 L176 92 L160 60Z', '#F9E79F') + c(70, 112, 10, '#F4D03F', 2.5) + c(130, 120, 8, '#F4D03F', 2.5) + c(150, 104, 5, '#F4D03F', 2),
  // الألعاب
  car: () => p('M20 128 V104 Q20 92 32 92 H56 L76 60 H128 L152 92 H170 Q182 92 182 104 V128Z', '#E74C3C') + p('M82 68 H104 V92 H66Z M112 68 H124 L140 92 H112Z', '#AED6F1', 2.5) + c(58, 130, 18, '#424949') + c(146, 130, 18, '#424949') + c(58, 130, 6, '#fff', 2) + c(146, 130, 6, '#fff', 2),
  teddy: () => c(62, 44, 18, '#C68642') + c(138, 44, 18, '#C68642') + e(100, 140, 52, 50, '#C68642') + e(100, 146, 28, 30, '#E5B98A', 2.5) + c(100, 74, 42, '#C68642') + e(100, 88, 18, 13, '#E5B98A', 2.5) + `<ellipse cx="100" cy="82" rx="6" ry="4" fill="${INK}"/><circle cx="84" cy="66" r="5" fill="${INK}"/><circle cx="116" cy="66" r="5" fill="${INK}"/>` + l('M94 94 q6 5 12 0', 2.5) + c(52, 130, 14, '#C68642') + c(148, 130, 14, '#C68642') + c(76, 186, 16, '#C68642') + c(124, 186, 16, '#C68642'),
  // الملابس
  hat: () => e(100, 132, 82, 20, '#2E86C1') + p('M52 132 Q50 60 100 58 Q150 60 148 132Z', '#3498DB') + r(52, 110, 96, 16, 3, '#F4D03F', 2.5),
  shirt: () => p('M64 34 L30 56 L44 96 L62 86 V176 H138 V86 L156 96 L170 56 L136 34 Q100 58 64 34Z', '#48C9B0') + l('M100 60 V176', 2.5) + [84, 112, 140].map(y => c(100, y, 3.5, '#fff', 2)).join(''),
  dress: () => p('M76 30 Q100 44 124 30 L132 80 L170 178 H30 L68 80Z', '#EC7063') + p('M68 80 H132', 'none') + [[70, 130], [100, 150], [130, 130], [100, 110]].map(([x, y]) => c(x, y, 6, '#FDEBD0', 2)).join(''),
  shoes: () => p('M14 130 V96 Q14 86 26 86 H56 Q62 110 92 112 Q96 130 90 136 H20Z', '#8E44AD') + p('M108 140 V106 Q108 96 120 96 H150 Q156 120 186 122 Q190 140 184 146 H114Z', '#8E44AD') + l('M14 128 H92 M108 138 H186', 4),
  socks: () => p('M50 30 H88 V120 Q88 150 60 152 H34 Q18 150 20 134 Q22 120 40 118 H50Z', '#F5B041') + r(50, 30, 38, 18, 3, '#E74C3C', 2.5) + p('M120 40 H158 V130 Q158 160 130 162 H104 Q88 160 90 144 Q92 130 110 128 H120Z', '#F5B041') + r(120, 40, 38, 18, 3, '#E74C3C', 2.5),
  coat: () => p('M66 28 L30 54 L36 170 H92 L100 60 L108 170 H164 L170 54 L134 28 L100 52Z', '#5D6D7E') + [92, 120, 148].map(y => c(88, y, 4, '#F4D03F', 2)).join('') + l('M36 110 H70', 2.5),
  // البيت
  window: () => r(40, 30, 120, 140, 6, '#AED6F1', 6) + l('M100 30 V170 M40 100 H160', 6) + p('M40 30 Q70 70 60 170 H40Z', '#F1948A', 2.5) + p('M160 30 Q130 70 140 170 H160Z', '#F1948A', 2.5),
  bed: () => r(18, 60, 26, 120, 8, '#A04000') + r(40, 110, 146, 40, 8, '#F5B7B1') + r(46, 92, 40, 24, 10, '#fff') + p('M84 108 H186 V150 H84Z', '#5DADE2') + l('M30 180 V190 M176 150 V190', 7),
  table: () => r(20, 70, 160, 18, 6, '#CA6F1E') + l('M36 88 V180 M164 88 V180', 10) + e(70, 62, 18, 8, '#fff', 2.5) + r(120, 40, 26, 30, 5, '#5DADE2', 2.5),
  sofa: () => r(20, 90, 40, 70, 14, '#16A085') + r(140, 90, 40, 70, 14, '#16A085') + r(40, 60, 120, 60, 14, '#1ABC9C') + r(40, 110, 120, 44, 10, '#48C9B0') + l('M100 112 V152', 2.5) + l('M34 160 V176 M166 160 V176', 7),
  lamp: () => p('M60 90 L80 30 H120 L140 90Z', '#F7DC6F') + l('M100 90 V170', 7) + e(100, 176, 34, 9, '#7F8C8D'),
  bath: () => p('M20 100 H180 V120 Q176 170 100 170 Q24 170 20 120Z', '#D6EAF8') + l('M40 170 L34 186 M160 170 L166 186', 6) + c(70, 90, 12, '#fff', 2) + c(92, 82, 9, '#fff', 2) + c(110, 92, 11, '#fff', 2) + l('M170 100 V40 Q170 28 158 28 H140', 6),
  // الطقس
  sunny: () => [...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return l(`M${100 + Math.cos(a) * 58} ${100 + Math.sin(a) * 58} L${100 + Math.cos(a) * 84} ${100 + Math.sin(a) * 84}`, 8, '#F5B041'); }).join('') + c(100, 100, 46, '#F7DC6F', 4) + face(100, 100, 40, 'smile'),
  cloudy: () => p('M40 140 Q10 140 14 112 Q18 86 46 90 Q50 54 88 56 Q110 30 140 52 Q176 52 176 92 Q196 100 190 124 Q184 142 160 140Z', '#EAEDED', 4) + p('M90 66 Q120 40 146 70', 'none'),
  rainy: () => p('M40 110 Q12 110 16 84 Q20 60 46 64 Q50 30 88 32 Q110 10 140 30 Q176 30 176 70 Q196 78 190 98 Q184 112 160 110Z', '#AEB6BF', 4) + [[50, 130], [84, 148], [118, 130], [150, 150], [66, 168], [134, 176]].map(([x, y]) => p(`M${x} ${y} q-8 14 0 18 q8 -4 0 -18Z`, '#5DADE2', 2.5)).join(''),
  windy: () => l('M20 70 H120 Q150 70 150 46 Q150 26 130 26 Q114 26 112 42 M20 110 H160 Q186 110 186 134 Q186 156 164 156 Q148 156 146 140 M20 150 H100', 7, '#5DADE2') + `<g transform="rotate(25 60 60)">${p('M60 24 l18 26 l-18 26 l-18 -26Z', '#E74C3C', 2.5)}</g>`,
  hot: () => c(72, 64, 34, '#F7DC6F', 4) + [...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return l(`M${72 + Math.cos(a) * 42} ${64 + Math.sin(a) * 42} L${72 + Math.cos(a) * 56} ${64 + Math.sin(a) * 56}`, 6, '#F5B041'); }).join('') + r(132, 40, 28, 110, 14, '#fff') + c(146, 156, 22, '#E74C3C') + r(140, 70, 12, 80, 6, '#E74C3C', 0),
  cold: () => [0, 1, 2].map(i => { const a = i * Math.PI / 3; return l(`M${80 - Math.cos(a) * 52} ${92 - Math.sin(a) * 52} L${80 + Math.cos(a) * 52} ${92 + Math.sin(a) * 52}`, 7, '#5DADE2'); }).join('') + c(80, 92, 10, '#D6EAF8', 3) + r(140, 40, 28, 110, 14, '#fff') + c(154, 156, 22, '#3498DB') + r(148, 120, 12, 30, 6, '#3498DB', 0),
  // الجسم
  eyes: () => e(60, 100, 36, 24, '#fff', 4) + c(60, 100, 14, '#5D4037') + c(60, 100, 6, INK) + e(140, 100, 36, 24, '#fff', 4) + c(140, 100, 14, '#5D4037') + c(140, 100, 6, INK) + l('M26 66 Q60 50 94 66 M106 66 Q140 50 174 66', 6),
  ear: () => p('M80 30 Q150 20 150 90 Q150 130 116 140 Q100 146 100 170 Q98 186 80 184 Q56 182 60 150 Q40 110 50 70 Q56 36 80 30Z', SK.a, 4) + p('M86 60 Q124 56 120 96 Q118 114 100 118', 'none', 4),
  nose: () => p('M96 30 Q92 90 66 130 Q60 150 80 152 Q92 160 104 152 Q118 160 132 150 Q144 140 132 128 Q112 100 110 30', SK.a, 4) + c(86, 140, 5, '#A04000', 0) + c(118, 140, 5, '#A04000', 0),
  mouth: () => p('M30 100 Q100 50 170 100 Q100 170 30 100Z', '#E74C3C', 4) + p('M44 100 Q100 84 156 100 Q100 116 44 100Z', '#fff', 3) + l('M30 100 H170', 3),
  teeth: () => p('M30 80 Q100 60 170 80 Q100 160 30 80Z', '#C0392B', 4) + [60, 86, 114, 140].map(x => r(x - 12, 76, 24, 28, 4, '#fff', 2.5)).join(''),
  thumb: () => r(56, 90, 96, 80, 30, SK.a, 4) + r(70, 30, 34, 76, 16, SK.a, 4) + l('M60 120 H140 M62 144 H140', 3),
  arm: () => p('M30 120 Q30 90 60 90 L140 70 Q170 64 176 90 Q180 118 150 120 L60 140 Q30 146 30 120Z', SK.a, 4),
  leg: () => p('M80 20 H120 L124 150 Q160 150 170 166 Q172 182 150 182 H80Z', SK.a, 4),
  foot: () => p('M60 40 H110 L114 120 Q170 120 178 150 Q180 172 150 172 H64 Q50 172 52 150Z', SK.a, 4) + [0, 1, 2, 3, 4].map(i => c(118 + i * 12, 128 - i * 2, 6, SK.a, 2.5)).join(''),
  // أخرى

  ink: () => p('M60 80 H140 V170 Q140 180 130 180 H70 Q60 180 60 170Z', '#5B6CFF') + r(76, 44, 48, 36, 6, '#2B2D42') + r(70, 110, 60, 40, 4, '#fff', 2.5) + l('M84 124 h32 M84 136 h24', 3, '#5B6CFF'),
  up: () => p('M100 20 L170 100 H128 V180 H72 V100 H30Z', '#58D68D', 4),
  vase: () => p('M70 30 H130 Q126 60 140 90 Q160 140 130 180 H70 Q40 140 60 90 Q74 60 70 30Z', '#5DADE2', 4) + p('M76 100 Q100 120 124 100', 'none', 3) + p('M100 30 Q90 0 70 -4 M100 30 Q112 -2 132 -6', 'none', 4) + c(70, -6, 12, '#E74C3C') + c(132, -8, 12, '#F4D03F'),
  ring: () => e(100, 120, 60, 54, 'none', 14).replace('stroke-width="14"', 'stroke-width="14" stroke="#F4D03F"') + e(100, 120, 67, 61, 'none', 3) + e(100, 120, 53, 47, 'none', 3) + p('M100 40 L82 64 L100 82 L118 64Z', '#AED6F1', 3),
  zero: () => r(20, 20, 160, 160, 20, '#FEF9E7', 4) + `<text x="100" y="150" font-family="Fredoka" font-weight="700" font-size="140" text-anchor="middle" fill="#E74C3C" stroke="${INK}" stroke-width="3">0</text>`,
  balloon: () => e(100, 80, 56, 66, '#fff', 4) + p('M92 146 L100 158 L108 146Z', '#fff', 3) + l('M100 158 Q90 180 104 196', 3),
  box: () => p('M30 80 L100 56 L170 80 V160 L100 184 L30 160Z', '#E59866') + l('M30 80 L100 104 L170 80 M100 104 V184', 4),
  ant: () => e(50, 110, 22, 18, '#7B241C') + e(96, 104, 18, 15, '#922B21') + c(138, 90, 18, '#A93226') + l('M60 120 L46 150 M90 116 L90 150 M102 116 L116 150 M148 76 Q160 50 176 48 M136 72 Q138 46 150 38', 4) + c(144, 86, 3.5, '#fff', 0),
  web: () => [...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return l(`M100 100 L${100 + Math.cos(a) * 86} ${100 + Math.sin(a) * 86}`, 3); }).join('') + [28, 52, 76].map(rr => p([...Array(9)].map((_, i) => { const a = i * Math.PI / 4; return `${i ? 'L' : 'M'}${100 + Math.cos(a) * rr} ${100 + Math.sin(a) * rr}`; }).join(' '), 'none', 3)).join(''),
  bus: () => r(16, 50, 168, 100, 14, '#F4D03F') + [30, 70, 110].map(x => r(x, 64, 32, 32, 4, '#AED6F1', 2.5)).join('') + r(150, 64, 24, 60, 4, '#AED6F1', 2.5) + c(52, 152, 16, '#424949') + c(148, 152, 16, '#424949') + l('M16 116 H150', 3),
  six: () => numCard(6),
  three: () => numCard(3),
  zebrax: () => e(100, 110, 60, 34, '#fff') + [70, 90, 110, 130].map(x => l(`M${x} 80 Q${x + 6} 110 ${x} 140`, 6)).join('') + p('M148 92 L170 50 Q180 40 186 54 L176 100Z', '#fff') + l('M162 64 l12 6 M156 80 l14 6', 5) + l('M66 140 V180 M90 142 V180 M120 142 V180 M140 140 V180', 9) + l('M40 104 Q26 120 30 140', 4),
  // الأرقام والألوان
};
function numCard(n) {
  const pos = { 1: [[0, 0]], 2: [[-1, 0], [1, 0]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
    6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]], 7: [[-1, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [1, 1]], 8: [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]],
    9: [[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]], 10: [[-1.5, -1], [-.5, -1], [.5, -1], [1.5, -1], [-1, 0], [0, 0], [1, 0], [-1.5, 1], [-.5, 1], [.5, 1]] }[n];
  return r(20, 20, 160, 160, 20, '#FEF9E7', 4) + pos.map(([a, b]) => c(100 + a * 44, 100 + b * 44, 15, ['#E74C3C', '#3498DB', '#27AE60', '#F39C12', '#8E44AD'][n % 5], 3)).join('');
}
const COLORS = { red: '#E74C3C', blue: '#3498DB', green: '#27AE60', yellow: '#F4D03F', orange: '#F39C12', pink: '#F48FB1', purple: '#8E44AD', brown: '#8D6E63', black: '#2B2D42', white: '#FFFFFF' };
const crayon = col => `<g transform="rotate(-30 100 100)">${r(70, 50, 60, 120, 8, col, 4)}${p('M70 50 L100 6 L130 50Z', col, 4)}${r(70, 80, 60, 14, 0, '#fff', 0).replace('fill="#fff"', 'fill="#ffffff" opacity=".55"')}${r(70, 136, 60, 14, 0, '#fff', 0).replace('fill="#fff"', 'fill="#ffffff" opacity=".55"')}</g>`;
const splat = col => p('M100 22 Q120 50 140 34 Q146 66 178 70 Q156 94 176 122 Q144 126 146 160 Q118 146 100 178 Q84 146 54 160 Q58 128 24 122 Q46 96 24 70 Q56 68 62 34 Q82 50 100 22Z', col, 4);

// ---------- مشاهد الشخصيّات ----------
const PEOPLE = {
  adam: () => fig('boy', { arms: [20, 150], mood: 'happy' }),
  noor: () => fig('girl', { arms: [150, 20], mood: 'happy' }),
  kid: () => fig('boy', { arms: [20, 40] }), boy: () => fig('boy'), girl: () => fig('girl'), teacher: () => fig('teacher', { arms: [20, 60], mood: 'smile' }, '', '0 -10 200 300'),
  mum: () => fig('woman', {}, '', '0 -10 200 300'), dad: () => fig('man', {}, '', '0 -10 200 300'), brother: () => fig('kid2'), sister: () => fig('girl2'),
  grandma: () => fig('grandma', {}, '', '0 -10 200 300'), grandpa: () => fig('grandpa', {}, '', '0 -10 200 300'),
  hello: () => fig('boy', { arms: [20, 160], mood: 'happy' }), goodbye: () => fig('girl', { arms: [160, 20], mood: 'smile' }),
  friends: () => svg('0 0 300 280', `<g transform="translate(-10 0)">${person('boy', { arms: [20, 70], mood: 'happy' })}</g><g transform="translate(110 0)">${person('girl', { arms: [70, 20], mood: 'happy' })}</g>`),
  class: () => svg('0 0 400 300', `<g transform="translate(0 20) scale(.9)">${person('boy', { arms: [20, 150] })}</g><g transform="translate(100 20) scale(.9)">${person('girl', { arms: [150, 20] })}</g><g transform="translate(200 20) scale(.9)">${person('kid2', { arms: [20, 150] })}</g><g transform="translate(300 20) scale(.9)">${person('girl2', { arms: [150, 20] })}</g>`),
  // المشاعر: وجه كبير
  happy: () => faceCard('happy'), sad: () => faceCard('sad'), angry: () => faceCard('angry'), tired: () => faceCard('tired'), scared: () => faceCard('scared'), hungry: () => faceCard('hungry'),
  // الأفعال
  run: () => fig('boy', { arms: [-50, 60], legs: 'run', mood: 'happy' }, l('M10 120 h30 M0 150 h34 M14 180 h24', 4, '#AEB6BF'), '0 0 200 280'),
  jump: () => fig('girl', { arms: [150, 150], legs: 'jump', mood: 'happy' }, e(100, 272, 40, 6, '#D5D8DC', 0), '0 -20 200 300').replace(/<g/, '<g'),
  swim: () => svg('0 0 200 200', `<g transform="translate(0 20)">${person('kid2', { arms: [150, 120], mood: 'happy' })}</g>` + p('M0 150 Q25 130 50 150 T100 150 T150 150 T200 150 V200 H0Z', '#5DADE2') + l('M0 170 Q25 158 50 170 T100 170 T150 170 T200 170', 3, '#fff')),
  sing: () => fig('girl', { arms: [60, 60], mood: 'sing' }, `<text x="150" y="60" font-size="40" fill="#8E44AD">♪</text><text x="20" y="90" font-size="34" fill="#E74C3C">♫</text>`),
  draw: () => fig('boy', { arms: [60, 75], mood: 'smile', hold: 'pencil' }, '', '0 0 200 280'),
  read: () => fig('girl', { arms: [55, 55], mood: 'smile', hold: 'book' }),
  stand: () => fig('boy', { arms: [10, 10] }), sit: () => svg('0 0 200 280', OBJ.chair().replace(/<rect/, '<rect') + `<g transform="translate(0 -40)">${person('girl', { arms: [40, 40] })}</g>`),
  doll: () => fig('girl2', { arms: [30, 30] }),
  head: () => faceCard('smile'),
  play: () => fig('kid2', { arms: [30, 70], hold: 'ball', mood: 'happy' }),
};
function faceCard(m) { return svg('0 0 200 200', c(100, 104, 80, SK.a, 4) + p('M24 96 Q20 30 100 24 Q180 30 176 96 Q160 54 100 52 Q40 54 24 96Z', '#3E2723', 3) + face(100, 112, 72, m)); }

// ---------- الواجهة ----------
const VB = '0 0 200 200';
// إن وُجدت صورة عالية الدقّة في art/s1/<id>.png تحلّ محلّ الرسم البرمجيّ
const fsM = require('fs'), pM = require('path');
const ARTS = ['s1', 's2', 's3', 's4', 's5', 's6'].map(d => pM.join(__dirname, '../art', d));
const artFile = id => { for (const A of ARTS) for (const t of ['webp', 'png']) { const f = pM.join(A, id + '.' + t); if (fsM.existsSync(f)) return [f, t]; } return []; };
const artOf = id => { const [src, t] = artFile(id); return src ? `<img class="pic" style="width:100%;height:100%;object-fit:contain" src="data:image/${t};base64,${fsM.readFileSync(src).toString('base64')}">` : null; };
function spicVec(id) {
  if (PEOPLE[id]) return PEOPLE[id]();
  if (COLORS[id]) return svg(VB, crayon(COLORS[id]));
  if (OBJ[id]) return svg(VB, OBJ[id]());
  try { return basePic(id, 'pic', false); } catch (e) { return missingPic(id); }
}
// صور ناقصة: مربّع منقّط يحمل اسم الصورة (يُستبدل عند وصول الصورة)، وتُجمع أسماؤها
const MISSING = new Set();
const missingPic = id => { MISSING.add(id); return `<div class="pic" style="width:100%;height:100%;min-height:8mm;border:.5mm dashed #F59E0B;border-radius:2mm;background:#FFFBEB;display:flex;align-items:center;justify-content:center;font:700 8pt Fredoka;color:#B45309;text-align:center">🖼 ${id}</div>`; };
// بطاقة عدد كبير (١١–٢٠): الرقم كبيراً
const bigNum = n => r(16, 16, 168, 168, 26, '#FEF9E7', 4) + `<text x="100" y="128" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="92" fill="${['#E74C3C', '#3498DB', '#27AE60', '#F39C12', '#8E44AD'][n % 5]}">${n}</text>`;
// ساعة: tN = الساعة N تماماً
const clock = h => { const a = (h % 12) * 30 * Math.PI / 180; return c(100, 100, 82, '#fff', 6) + [...Array(12)].map((_, i) => { const t = i * 30 * Math.PI / 180; return `<text x="${100 + 64 * Math.sin(t)}" y="${100 - 64 * Math.cos(t) + 8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="20" fill="#2B2D42">${i || 12}</text>`; }).join('') + `<line x1="100" y1="100" x2="${100 + 38 * Math.sin(a)}" y2="${100 - 38 * Math.cos(a)}" stroke="#E74C3C" stroke-width="9" stroke-linecap="round"/><line x1="100" y1="100" x2="100" y2="34" stroke="#2B2D42" stroke-width="6" stroke-linecap="round"/>` + c(100, 100, 7, '#2B2D42', 0); };
// بطاقة يوم: ورقة تقويم
const DAYN = { sun: ['Sun', '#E74C3C'], mon: ['Mon', '#E67E22'], tue: ['Tue', '#F1C40F'], wed: ['Wed', '#27AE60'], thu: ['Thu', '#2980B9'], fri: ['Fri', '#8E44AD'], sat: ['Sat', '#16A085'] };
const dayCard = k => { const [t, col] = DAYN[k]; return r(30, 30, 140, 150, 18, '#fff', 5) + `<path d="M30 48 Q30 30 48 30 H152 Q170 30 170 48 V78 H30Z" fill="${col}" stroke="#2B2D42" stroke-width="5"/>` + c(65, 30, 7, '#fff', 4) + c(135, 30, 7, '#fff', 4) + `<text x="100" y="70" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="#fff">${t}</text><text x="100" y="150" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="${col}">${Object.keys(DAYN).indexOf(k) + 1}</text>`; };
// بطاقة شهر: ورقة تقويم باسم الشهر المختصر ورمز فصله
const MON = { jan: ['Jan', '#3498DB', '❄'], feb: ['Feb', '#5DADE2', '❄'], mar: ['Mar', '#27AE60', '✿'], apr: ['Apr', '#2ECC71', '✿'], may: ['May', '#E91E63', '✿'], jun: ['Jun', '#F39C12', '☀'], jul: ['Jul', '#E67E22', '☀'], aug: ['Aug', '#E74C3C', '☀'], sep: ['Sep', '#D35400', '❧'], oct: ['Oct', '#A04000', '❧'], nov: ['Nov', '#7F8C8D', '❧'], dec: ['Dec', '#2C3E50', '❄'] };
const monCard = k => { const [t, col, ic] = MON[k]; return r(30, 30, 140, 150, 18, '#fff', 5) + `<path d="M30 48 Q30 30 48 30 H152 Q170 30 170 48 V78 H30Z" fill="${col}" stroke="#2B2D42" stroke-width="5"/>` + c(65, 30, 7, '#fff', 4) + c(135, 30, 7, '#fff', 4) + `<text x="100" y="70" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="#fff">${t}</text><text x="100" y="152" text-anchor="middle" font-size="58" fill="${col}">${ic}</text>`; };
// عدد ترتيبيّ: 1st 2nd 3rd 10th على وسام
const ordCard = n => { const suf = n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th', col = ['#F1C40F', '#BDC3C7', '#CD7F32'][n - 1] || '#3498DB';
  return `<path d="M70 20 L90 80 L110 80 L130 20Z" fill="#E74C3C" stroke="#2B2D42" stroke-width="4"/>` + c(100, 120, 62, col, 5) + `<text x="100" y="140" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="#2B2D42">${n}<tspan font-size="26" dy="-20">${suf}</tspan></text>`; };
// اتّجاهات: أسهم، ومقابل، وبين
const arrowPath = d => `<path d="${d}" fill="#27AE60" stroke="#2B2D42" stroke-width="5" stroke-linejoin="round"/>`;
const house = (x, y, col) => `<path d="M${x} ${y + 30} L${x + 30} ${y} L${x + 60} ${y + 30} V${y + 75} H${x}Z" fill="${col}" stroke="#2B2D42" stroke-width="4" stroke-linejoin="round"/>` + `<rect x="${x + 22}" y="${y + 45}" width="16" height="30" fill="#8B5A2B" stroke="#2B2D42" stroke-width="3"/>`;
const dirCard = k => ({
  left: arrowPath('M30 100 L90 45 V75 H170 V125 H90 V155Z'),
  right: arrowPath('M170 100 L110 45 V75 H30 V125 H110 V155Z'),
  up: arrowPath('M100 25 L155 85 H125 V175 H75 V85 H45Z'),
  opp: `<rect x="10" y="88" width="180" height="26" fill="#7F8C8D"/><path d="M20 101 H180" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>` + house(30, 8, '#F5B7B1') + house(110, 118, '#AED6F1') + `<path d="M60 92 V128 M140 110 V74" stroke="#E74C3C" stroke-width="5" stroke-linecap="round"/>`,
  btw: house(8, 70, '#AED6F1') + house(132, 70, '#AED6F1') + house(70, 62, '#F9E79F') + `<path d="M100 20 V52 M88 40 L100 54 L112 40" fill="none" stroke="#E74C3C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
}[k]);
// مشاهد حروف المكان: كرة وصندوق
const PREP = { in: 'left:34%;top:30%;width:32%;height:32%', on: 'left:33%;top:0;width:34%;height:34%', under: 'left:34%;bottom:0;width:32%;height:30%', next: 'right:0;bottom:0;width:30%;height:30%', behind: 'left:52%;top:12%;width:34%;height:34%;z-index:0', front: 'left:30%;bottom:-4%;width:40%;height:40%;z-index:2' };
const prepScene = k => { const ball = artOf('ball') || svg(VB, OBJ.ball ? OBJ.ball() : ''), box = artOf(k === 'under' ? 'table' : 'box');
  const boxAt = { on: 'left:10%;top:28%;width:80%;height:72%', under: 'left:5%;top:0;width:90%;height:78%', next: 'left:0;bottom:0;width:66%;height:70%' }[k] || 'left:15%;top:20%;width:70%;height:78%';
  return `<div class="pic" style="position:relative;width:100%;height:100%"><div style="position:absolute;${boxAt};z-index:1">${box}</div><div style="position:absolute;${PREP[k]};z-index:${k === 'behind' ? 0 : 2}">${ball}</div></div>`; };
const ALIAS = { big: 'elephant', small: 'mouse', tall: 'giraffe', short: 'penguin', fast: 'cheetah', slow: 'turtle', long: 'snake', boy: 'adam', kid: 'adam', stand: 'adam', girl: 'noor', goodbye: 'noor-wave', head: 'happy' };
function spic(id) {
  const a = artOf(id) || (ALIAS[id] && artOf(ALIAS[id])); if (a) return a;
  if (PEOPLE[id]) return PEOPLE[id]();
  if (COLORS[id]) return svg(VB, crayon(COLORS[id]));
  if (/^n\d+$/.test(id)) return svg(VB, +id.slice(1) > 10 ? bigNum(+id.slice(1)) : numCard(+id.slice(1)));
  if (/^t\d+$/.test(id)) return svg(VB, clock(+id.slice(1)));
  if (id.startsWith('day-')) return svg(VB, dayCard(id.slice(4)));
  if (id.startsWith('p-')) return prepScene(id.slice(2));
  if (id === 'calendar') return svg(VB, dayCard('sun'));
  if (id.startsWith('mon-')) return svg(VB, monCard(id.slice(4)));
  if (id.startsWith('ord-')) return svg(VB, ordCard(+id.slice(4)));
  if (id.startsWith('dir-')) return svg(VB, dirCard(id.slice(4)));
  if (id.startsWith('splat-')) return svg(VB, splat(COLORS[id.slice(6)]));
  if (OBJ[id]) return svg(VB, OBJ[id]());
  try { return basePic(id, 'pic', true); } catch (e) { return missingPic(id); }
}
// صورة رأس للحوار (بلا قصّ تلقائيّ)
function avatar(who) {
  const h = artOf('head-' + who); if (h) return h.replace('object-fit:contain', 'object-fit:cover');
  if (who === 'class') return PEOPLE.class();
  const m = { adam: 'boy', noor: 'girl', teacher: 'teacher', mum: 'woman', dad: 'man' }[who] || who;
  const kid = !!LOOK[m].kid;
  return `<svg class="pic" viewBox="${kid ? '52 18 96 96' : '56 8 88 88'}" preserveAspectRatio="xMidYMid meet">${person(m, { mood: 'smile' })}</svg>`;
}
// نسخة للتلوين: كلّ التعبئات بيضاء
const spicLine = id => (!PEOPLE[id] && !COLORS[id] && !OBJ[id] && artOf(id)) ? artOf(id).replace('object-fit:contain', 'object-fit:contain;filter:grayscale(1) brightness(1.45) contrast(.55)') : spicVec(id).replace(/fill="#(?!fff\b|FFF\b|2B2D42)[0-9A-Fa-f]{3,6}"/g, 'fill="#fff"');
module.exports = { MISSING, avatar, spicLine, spic, person, face, COLORS, INK, svg };
