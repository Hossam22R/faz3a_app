// خرائط صغيرة للبطاقات: حدود العراق وجيرانه من Natural Earth (geo/region.json)
const R = require('./geo/region.json');

// مراكز المحافظات (إحداثيّات تقريبيّة: خطّ العرض، خطّ الطول)
const CITY = {
  'بغداد': [33.31, 44.37], 'البصرة': [30.51, 47.78], 'نينوى': [36.34, 43.13], 'أربيل': [36.19, 44.01],
  'السليمانيّة': [35.56, 45.44], 'دهوك': [36.87, 42.99], 'كركوك': [35.47, 44.39], 'صلاح الدين': [34.61, 43.68],
  'ديالى': [33.75, 44.64], 'الأنبار': [33.42, 43.30], 'كربلاء': [32.62, 44.02], 'النجف': [32.03, 44.35],
  'بابل': [32.48, 44.42], 'واسط': [32.51, 45.82], 'القادسيّة': [31.99, 44.92], 'المثنّى': [31.31, 45.28],
  'ذي قار': [31.04, 46.26], 'ميسان': [31.84, 47.14],
};

// box: [lonMin, latMin, lonMax, latMax]
function mapSVG({ box, show, iraqFill = '#FDE68A', dots = [], tags = [], oil = null, h = 300, r = 17 }) {
  const [x0, y0, x1, y1] = box, k = Math.cos(((y0 + y1) / 2) * Math.PI / 180);
  const W = (x1 - x0) * k, H = y1 - y0, s = h / H, w = W * s;
  const P = (lat, lon) => [((lon - x0) * k * s).toFixed(1), ((y1 - lat) * s).toFixed(1)];
  const path = c => R[c].map(poly => poly.map(r => 'M' + r.map(([lon, lat]) => P(lat, lon).join(',')).join('L') + 'Z').join('')).join('');
  const shapes = show.map(c => `<path d="${path(c)}" fill="${c === 'iraq' ? iraqFill : '#F1F5F9'}" stroke="${c === 'iraq' ? '#92400E' : '#94A3B8'}" stroke-width="${c === 'iraq' ? 3 : 2}" stroke-linejoin="round"/>`).join('');
  const num = (x, y, n, col) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${+y + r * .45}" font-size="${r + 5}" font-weight="900" fill="#fff" text-anchor="middle" font-family="Cairo">${n}</text>`;
  const ds = dots.map(([lat, lon, n]) => { const [x, y] = P(lat, lon); return num(x, y, n, '#DC2626'); }).join('');
  const ts = tags.map(([lat, lon, n]) => { const [x, y] = P(lat, lon); return num(x, y, n, '#2563EB'); }).join('');
  let ol = '';
  if (oil) { const [x, y] = P(...oil); ol = `<g transform="translate(${+x + r + 14},${+y - 4})"><path d="M0 -16 C8 -4 12 2 12 8 A12 12 0 0 1 -12 8 C-12 2 -8 -4 0 -16Z" fill="#111827" stroke="#FACC15" stroke-width="2.5"/></g>`; }
  return `<svg viewBox="0 0 ${w.toFixed(0)} ${h}" width="${w.toFixed(0)}" height="${h}" style="flex:none">${shapes}${ol}${ds}${ts}</svg>`;
}

module.exports = { mapSVG, CITY };
