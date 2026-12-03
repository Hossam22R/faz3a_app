// رسم مقطع جانبيّ احترافيّ للفم والحلق لبيان مخارج الحروف
const PTS = {
  teeth: [94, 157, 'بين الأسنان'], tip: [108, 150, 'طرف اللسان'], side: [150, 162, 'حافّة اللسان'],
  velum: [192, 147, 'أقصى اللسان'], uvula: [214, 166, 'اللهاة'], mid: [222, 214, 'وسط الحلق'], deep: [224, 268, 'أقصى الحلق'],
};
function mouth(pt, heavy) {
  const [x, y] = PTS[pt];
  const tongue = heavy
    ? 'M104 162 Q108 156 118 156 Q140 160 160 156 Q178 142 196 146 Q212 152 212 176 Q212 210 206 238 L186 238 Q176 206 150 196 Q122 188 106 176 Q98 168 104 162Z'
    : 'M104 162 Q108 156 120 157 Q150 158 176 160 Q200 162 208 180 Q212 210 206 238 L186 238 Q176 206 150 196 Q122 188 106 176 Q98 168 104 162Z';
  return `<svg viewBox="40 10 270 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">
  <defs><linearGradient id="sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9DA"/><stop offset="1" stop-color="#F8CDB0"/></linearGradient>
  <radialGradient id="gl" cx="${x}" cy="${y}" r="22" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3B82F6" stop-opacity=".55"/><stop offset="1" stop-color="#3B82F6" stop-opacity="0"/></radialGradient></defs>
  <path d="M250 18 Q150 6 118 40 Q98 62 96 92 L98 104 Q86 116 72 130 Q70 138 86 140 L84 148 Q76 152 80 158 Q86 162 82 168 Q76 174 82 180 Q88 194 98 200 Q118 216 146 222 L150 300 H262 Q300 230 296 150 Q292 60 250 18Z" fill="url(#sk)" stroke="#9A6B4F" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M84 148 Q74 152 79 158 L90 158 L90 148Z" fill="#E87F86" stroke="#9A6B4F" stroke-width="1.8"/><path d="M80 168 Q74 174 81 180 L92 178 L91 166Z" fill="#E87F86" stroke="#9A6B4F" stroke-width="1.8"/>
  <path d="M122 76 Q134 70 146 76" fill="none" stroke="#5B3A29" stroke-width="3" stroke-linecap="round"/><path d="M124 88 Q134 94 144 88" fill="none" stroke="#5B3A29" stroke-width="3" stroke-linecap="round"/>
  <path d="M236 94 Q256 92 258 114 Q258 134 238 132 Q246 114 236 94Z" fill="#F6C4A6" stroke="#9A6B4F" stroke-width="2"/>
  <path d="M104 124 Q150 112 214 126 Q222 132 214 138 Q160 132 104 136Z" fill="#FBD5D5" stroke="#C08A8A" stroke-width="1.5"/>
  <path d="M232 160 Q236 230 232 300 M200 300 Q204 268 206 238" fill="none" stroke="#C08A8A" stroke-width="2"/>
  <path d="M100 162 Q104 184 120 196 Q150 212 176 216 Q196 228 202 300 L232 300 Q236 230 230 170 Q224 150 210 148 Q196 142 160 140 Q124 138 106 146 Q98 150 100 162Z" fill="#E9A3A3" opacity=".55"/>
  <path d="M102 147 Q128 136 166 138 Q198 140 210 148" fill="none" stroke="#7C4A3A" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M210 148 Q222 152 218 168 Q214 176 210 168" fill="#E58C8C" stroke="#7C4A3A" stroke-width="2"/>
  <path d="${tongue}" fill="${heavy ? '#F05A6A' : '#F59AA2'}" stroke="#9B2C3A" stroke-width="2.2" stroke-linejoin="round"/>
  <rect x="90" y="144" width="10" height="12" rx="3" fill="#fff" stroke="#8a8a8a" stroke-width="1.5"/>
  <rect x="90" y="166" width="10" height="11" rx="3" fill="#fff" stroke="#8a8a8a" stroke-width="1.5"/>
  <path d="M208 262 Q222 256 236 262" fill="none" stroke="#9A6B4F" stroke-width="3"/>
  ${heavy ? `<path d="M168 128 l10 -16 l10 16" fill="none" stroke="#DC2626" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
  <circle cx="${x}" cy="${y}" r="22" fill="url(#gl)"/>
  <circle cx="${x}" cy="${y}" r="8.5" fill="#2563EB" stroke="#fff" stroke-width="3"/>
  </svg>`;
}
module.exports = { mouth, PTS };
