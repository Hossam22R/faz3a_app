// صور خطية (للتلوين) للحيوانات والأشياء المرتبطة بالحروف
const KDP = '../../kdp-coloring-book/src/';
const { setMode, INK, BG, G, C, E, P, R, L, NS, w } = require(KDP + 'lib');
const { artOnly } = require(KDP + 'page');
const animals = require(KDP + 'animals');
const byName = n => animals.find(a => a.name === n);
const sw = n => `stroke-width="${w(n)}"`;

const ANIMALS = {
  lion: 'LION', duck: 'DUCK', fox: 'FOX', bee: 'BEE', whale: 'WHALE', sheep: 'SHEEP', bear: 'BEAR', giraffe: 'GIRAFFE',
  fish: 'FISH', frog: 'FROG', elephant: 'ELEPHANT', monkey: 'MONKEY', dog: 'PUPPY', cat: 'KITTY', rabbit: 'BUNNY', owl: 'OWL',
  turtle: 'TURTLE', octopus: 'OCTOPUS', penguin: 'PENGUIN', snail: 'SNAIL', chick: 'CHICK', cow: 'COW', butterfly: 'BUTTERFLY', snail: 'SNAIL', panda: 'PANDA', penguin: 'PENGUIN', hedgehog: 'HEDGEHOG',
};
// إطارات يدوية لما فيه أمواج أمامية
const FIXED_VB = { whale: '150 380 660 420', duck: '180 500 520 340' };

const OBJ = {
  apple: () => P('M0 -60 C-50 -92 -112 -50 -102 12 C-94 72 -42 102 0 84 C42 102 94 72 102 12 C112 -50 50 -92 0 -60Z', '#ff4d4d') + L('M0 -62 Q4 -92 16 -106', 8) +
    P('M10 -86 Q42 -122 74 -98 Q44 -70 10 -86Z', '#5cc85c') + L('M-60 -20 Q-66 10 -54 36', 5),
  carrot: () => P('M-4 -70 Q-40 -116 -24 -124 Q-6 -100 0 -76Z', '#5cc85c') + P('M4 -70 Q38 -118 24 -126 Q6 -102 0 -76Z', '#5cc85c') + P('M0 -74 Q-6 -126 4 -134 Q14 -120 6 -74Z', '#5cc85c') +
    P('M-42 -64 Q0 -82 42 -64 L8 116 Q0 128 -8 116Z', '#ff9a3c') + L('M-30 -20 l20 0 M6 10 l20 0 M-20 44 l16 0 M2 74 l12 0', 5),
  sun: () => BG.sun(0, 0, 62),
  shell: () => P('M-96 40 Q-104 -74 0 -96 Q104 -74 96 40 Q0 72 -96 40Z') + L('M0 56 L0 -92 M0 56 L-46 -84 M0 56 L46 -84 M0 56 L-80 -40 M0 56 L80 -40', 5) +
    P('M-30 50 L-24 86 L24 86 L30 50Z'),
  hand: () => [0, 1, 2, 3].map(i => R(-62 + i * 31, -112 + Math.abs(i - 1.5) * 10, 27, 118, 13)).join('') + R(46, -10, 28, 84, 14, '#fff', -42) +
    R(-64, -30, 128, 140, 46),
  corn: () => P('M-10 100 Q-90 40 -64 -40 Q-40 40 -6 70Z') + P('M10 100 Q90 40 64 -40 Q40 40 6 70Z') +
    E(0, -10, 42, 100) + L('M-38 -50 Q0 -42 38 -50 M-42 -10 Q0 -2 42 -10 M-38 30 Q0 38 38 30 M-26 66 Q0 72 26 66 M-14 -104 Q-22 -10 -14 88 M14 -104 Q22 -10 14 88', 4) +
    P('M-30 104 Q-80 60 -70 -20 Q-44 50 0 84 Q44 50 70 -20 Q80 60 30 104Z'),
  pomegranate: () => P('M-24 -70 L-32 -104 L-12 -88 L0 -110 L12 -88 L32 -104 L24 -70Z', '#c1121f') + C(0, 12, 88, '#e63946') + L('M-50 -10 Q-58 20 -46 50', 5),
  drum: () => L('M-80 -120 L-20 -56 M80 -120 L20 -56', 8) + C(-84, -124, 10) + C(84, -124, 10) +
    P('M-96 -40 L-96 64 Q0 104 96 64 L96 -40Z', '#ff6b6b') + E(0, -40, 96, 28, '#ffe3b0') + L('M-96 10 L-60 72 L-24 6 L12 80 L48 6 L84 72 L96 50', 5),
  envelope: () => R(-104, -68, 208, 136, 10) + L('M-104 -68 L0 16 L104 -68', 7) + L('M-104 68 L-30 2 M104 68 L30 2', 5) + BG.heart(0, 30, 0.7),
  grapes: () => L('M0 -100 Q10 -120 26 -126', 7) + P('M8 -110 Q50 -140 80 -108 Q44 -86 8 -110Z') +
    [[-48, -70], [-16, -70], [16, -70], [48, -70], [-32, -38], [0, -38], [32, -38], [-16, -6], [16, -6], [0, 26], [-48, -38], [48, -38], [-16, 58], [16, 58]]
      .slice(0, 12).map(([x, y]) => C(x, y, 19)).join(''),
  cloud: () => G(0, 0, 1.45, () => P('M-72 26 C-100 26 -100 -12 -68 -14 C-66 -48 -22 -54 -8 -28 C6 -60 58 -54 58 -16 C90 -20 96 26 64 26 Z')) +
    L('M-50 70 l-8 20 M-10 72 l-8 20 M30 70 l-8 20', 6),
  lemon: () => P('M-112 0 Q-100 -72 0 -68 Q100 -72 112 0 Q100 72 0 68 Q-100 72 -112 0Z', '#ffe14d') + P('M60 -60 Q94 -104 120 -76 Q90 -52 60 -60Z', '#5cc85c') + L('M-60 -20 Q-64 6 -54 26', 5),
  banana: () => P('M-104 -44 Q-64 96 104 30 Q112 18 102 12 Q-36 52 -86 -54Z', '#ffd43b') + P('M-90 -70 Q-30 70 110 -6 Q118 -18 108 -22 Q-20 34 -72 -78Z', '#ffe066') + L('M-90 -70 L-100 -96 L-84 -98 L-72 -78', 6),
  moon: () => BG.moon(10, 0, 92) + BG.star(70, -70, 18, '#fff') + BG.star(-90, 60, 12, '#fff'),
  flower: () => G(0, -30, 1.7, () => BG.flower(0, 0, 1, '#fff')),
  rose: () => L('M0 30 Q6 80 0 120', 7) + P('M2 80 Q40 60 54 74 Q36 98 2 84Z') + P('M-60 -10 Q-70 -80 0 -84 Q70 -80 60 -10 Q40 40 0 40 Q-40 40 -60 -10Z') +
    L('M-30 -50 Q0 -80 30 -50 Q20 -20 0 -24 Q-24 -24 -18 -44 M0 -24 L0 36', 5),
  house: () => R(-80, -20, 160, 120, 6) + P('M-104 -16 L0 -104 L104 -16Z') + R(-22, 40, 44, 60, 6) + R(36, 6, 30, 30, 4) + R(-66, 6, 30, 30, 4),
  book: () => P('M0 -60 Q-60 -90 -110 -70 L-110 70 Q-60 50 0 80Z') + P('M0 -60 Q60 -90 110 -70 L110 70 Q60 50 0 80Z') + L('M-90 -40 Q-50 -54 -20 -40 M-90 -10 Q-50 -24 -20 -10 M20 -40 Q50 -54 90 -40 M20 -10 Q50 -24 90 -10', 4),
  pen: () => G(0, 0, 1, () => R(-18, -110, 36, 170, 6) + P('M-18 60 L18 60 L0 110Z') + R(-18, -110, 36, 26, 6) + L('M-18 -60 H18', 5), false, 35),
  tree: () => P('M-16 110 L-12 -10 L12 -10 L16 110Z') + G(0, -50, 1.1, () => P('M0 -70 Q60 -80 70 -20 Q90 30 30 40 Q0 60 -30 40 Q-90 30 -70 -20 Q-60 -80 0 -70Z')),
  palm: () => G(-20, 120, 0.9, () => BG.palm(0, 0, 1)),
  ball: () => C(0, 0, 90, '#4dabf7') + L('M-90 0 Q0 30 90 0 M0 -90 Q-30 0 0 90 M-62 -64 Q0 -40 62 -64', 5),
  door: () => R(-62, -110, 124, 220, 10) + R(-44, -90, 88, 80, 6) + R(-44, 10, 88, 80, 6) + C(42, 0, 7, 'ink', NS),
  star: () => BG.star(0, 0, 100, '#ffd23f'),
  igloo: () => P('M-110 70 A110 110 0 0 1 110 70Z', '#dff4ff') + L('M-104 30 H104 M-84 -10 H84 M-50 -46 H50 M-60 70 V30 M0 30 V-10 M60 70 V30 M-30 -10 V-46 M30 -10 V-46', 4) + P('M-30 70 V40 A30 30 0 0 1 30 40 V70Z', '#5a7fa8'),
  jug: () => P('M-50 -90 H50 L44 -60 Q90 -40 80 40 Q70 100 0 100 Q-70 100 -80 40 Q-90 -40 -44 -60Z', '#74c0fc') + L('M60 -40 Q120 -30 110 30 Q100 60 70 60', 9) + P('M-50 -90 L-70 -104 L-30 -96Z', '#74c0fc'),
  kite: () => P('M0 -120 L80 -10 L0 70 L-80 -10Z', '#ff6b6b') + L('M0 -120 L0 70 M-80 -10 L80 -10', 5) + L('M0 70 Q30 100 0 120 Q-30 140 10 160', 5) + P('M-14 96 L0 86 L14 96 L0 106Z', '#ffd23f') + P('M-6 136 L8 126 L22 136 L8 146Z', '#7bd389'),
  nest: () => P('M-110 0 Q-100 80 0 84 Q100 80 110 0Z', '#c98b5a') + L('M-104 20 Q0 40 104 20 M-96 44 Q0 62 96 44 M-70 66 Q0 78 70 66', 4) + E(-40, -10, 30, 38, '#e9f5ff') + E(10, -16, 30, 38, '#e9f5ff') + E(56, -8, 28, 36, '#e9f5ff'),
  crown: () => P('M-100 70 L-110 -60 L-55 0 L0 -90 L55 0 L110 -60 L100 70Z', '#ffd23f') + R(-100, 60, 200, 30, 8, '#ffb703') + C(-110, -64, 12, '#ff6b6b') + C(0, -94, 12, '#4dabf7') + C(110, -64, 12, '#7bd389'),
  umbrella: () => P('M-120 0 Q-110 -110 0 -112 Q110 -110 120 0 Q100 -20 80 0 Q60 -20 40 0 Q20 -20 0 0 Q-20 -20 -40 0 Q-60 -20 -80 0 Q-100 -20 -120 0Z', '#b197fc') + L('M0 -112 V-128 M0 0 V90 Q0 116 -26 116 Q-48 116 -48 96', 8) + L('M-40 0 Q-30 -60 0 -112 M40 0 Q30 -60 0 -112', 4),
  van: () => P('M-120 40 V-50 Q-120 -70 -100 -70 H50 L100 -20 H120 V40Z', '#ffa94d') + R(-100, -54, 60, 36, 4, '#d0ebff') + R(-28, -54, 60, 36, 4, '#d0ebff') + P('M46 -54 L84 -20 H46Z', '#d0ebff') + C(-70, 44, 24, '#495057') + C(70, 44, 24, '#495057') + C(-70, 44, 9, '#fff') + C(70, 44, 9, '#fff'),
  yoyo: () => L('M0 -130 V-30', 4) + R(-20, -150, 40, 22, 8, '#ff8fab') + C(0, 20, 80, '#ff6b6b') + C(0, 20, 50, '#ffd23f') + C(0, 20, 14, '#fff'),
  zip: () => R(-70, -110, 140, 220, 14, '#74c0fc') + L('M0 -100 V100', 5) + [...Array(9)].map((_, i) => L(`M-12 ${-90 + i * 22} H0 M0 ${-79 + i * 22} H12`, 6)).join('') + R(-18, -40, 36, 46, 8, '#adb5bd') + C(0, 28, 10, '#adb5bd'),
  snake: () => P('M-110 60 Q-120 0 -60 0 Q0 0 0 -40 Q0 -90 50 -90 Q100 -90 100 -50 Q100 -30 80 -30 Q60 -30 60 -50 Q60 -60 50 -60 Q30 -60 30 -40 Q30 30 -60 30 Q-90 30 -90 50 Q-90 70 -70 70 Q-50 70 -50 60 L-30 60 Q-30 100 -70 100 Q-110 100 -110 60Z', '#7bd389') + C(70, -70, 5, 'ink', NS) + L('M100 -50 l20 6 m-20 -6 l20 -6', 3),
  milk: () => P('M-52 -100 L52 -100 L42 104 L-42 104Z') + L('M-48 -40 Q-24 -30 0 -40 Q24 -50 48 -40', 6) + R(-58, -112, 116, 16, 6) + C(-18, 20, 7) + C(14, 50, 5),
  bird: () => P('M-70 20 L-120 -10 L-110 30 Z', '#4dabf7') + P('M-70 10 Q-60 -60 10 -50 Q60 -46 70 -10 Q90 -6 104 6 Q70 14 64 30 Q40 76 -20 70 Q-74 60 -70 10Z', '#74c0fc') + P('M68 -14 L104 6 L66 20Z', '#ffa94d') + E(10, 40, 40, 22, '#e7f5ff') + P('M-20 0 Q20 -40 50 6 Q10 26 -20 0Z', '#339af0') +
    C(30, -24, 6, 'ink', NS) + L('M-10 70 L-14 96 M14 66 L14 96', 6),
  camel: () => P('M-110 20 Q-120 -40 -80 -50 Q-60 -110 -20 -50 Q10 -110 50 -50 Q70 -60 76 -90 Q80 -120 104 -110 Q118 -100 100 -88 Q96 -20 80 20 Q60 46 -20 46 Q-90 46 -110 20Z') +
    R(-84, 30, 18, 84, 8) + R(-40, 34, 18, 82, 8) + R(14, 34, 18, 82, 8) + R(54, 30, 18, 84, 8) + C(100, -102, 4, 'ink', NS),
};

// SVG مستقل لصورة: data-fit يجعل السكربت يقصّه على حدود الرسم
// رسوم كانفا الملوّنة (art/canva/*.png) تحلّ محلّ الرسوم البرمجيّة في الوضع الملوّن متى وُجدت
const fs = require('fs');
const pathM = require('path');
const ART = pathM.join(__dirname, '../art/canva');
const artCache = {};
function artImg(id) {
  if (!(id in artCache)) { const f = pathM.join(ART, id + '.png'); artCache[id] = fs.existsSync(f) ? 'data:image/png;base64,' + fs.readFileSync(f).toString('base64') : null; }
  return artCache[id];
}
const USED = new Set();
const artCSS = () => [...USED].map(id => `.art-${id}{background-image:url(${artImg(id)})}`).join('');
function pic(id, cls = 'pic', color = false) {
  if (process.env.PICLOG && color) fs.appendFileSync(process.env.PICLOG, id + '\n');
  if (color && artImg(id)) { USED.add(id); return `<div class="${cls} art-${id}" style="width:100%;height:100%;background-position:center;background-size:contain;background-repeat:no-repeat"></div>`; }
  if (id === 'sami') id = 'monkey';
  setMode(color ? 'color' : 'line');
  const root = inner => `<g fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  if (ANIMALS[id]) {
    const a = byName(ANIMALS[id]);
    const vb = FIXED_VB[id];
    const body = root(a.main()).replace(/<text[^>]*>[A-Z]+<\/text>/g, '');
    return `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" ${vb ? `viewBox="${vb}"` : 'data-fit="1" viewBox="0 0 850 1100"'} preserveAspectRatio="xMidYMid meet">${body}</svg>`;
  }
  if (!OBJ[id]) throw new Error('no pic ' + id);
  return `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" data-fit="1" viewBox="-130 -130 260 260" preserveAspectRatio="xMidYMid meet">${root(OBJ[id]())}</svg>`;
}

module.exports = { artCSS, pic, OBJ, ANIMALS, BG };
