// مخارج الحروف على رسم كانفا (art/canva/mouth.png) مع طبقة دقيقة: نقطة المخرج، وتفخيم اللسان
const fs = require('fs');
const path = require('path');
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '../art/canva', f)).toString('base64');
const IMG = { light: b64('mouth-light.png'), heavy: b64('mouth-heavy.png') };
const PTS = {
  teeth: [1040, 667, 'بين الأسنان'], tip: [978, 645, 'طرف اللسان'], side: [860, 700, 'حافّة اللسان مع الأضراس'],
  velum: [735, 640, 'أقصى اللسان'], uvula: [668, 668, 'أقصى اللسان مع اللهاة'], mid: [648, 830, 'وسط الحلق'], deep: [652, 1010, 'أقصى الحلق'],
};
function mouth(pt, heavy) {
  const [x, y] = PTS[pt];
  return `<svg viewBox="430 230 720 900" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">
  <defs><radialGradient id="g${pt}" cx="${x}" cy="${y}" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2563EB" stop-opacity=".55"/><stop offset="1" stop-color="#2563EB" stop-opacity="0"/></radialGradient></defs>
  <image href="${heavy ? IMG.heavy : IMG.light}" x="0" y="0" width="1312" height="1199"/>
}
  <circle cx="${x}" cy="${y}" r="60" fill="url(#g${pt})"/><circle cx="${x}" cy="${y}" r="20" fill="#2563EB" stroke="#fff" stroke-width="7"/>
  </svg>`;
}
module.exports = { mouth, PTS };
