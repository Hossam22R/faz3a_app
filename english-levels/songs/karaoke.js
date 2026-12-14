// فيديو كاريوكي: تتلوّن الكلمة لحظةَ عزفِ نغمتها، فوقَ التسجيلِ الموسيقيّ نفسِه
// node karaoke.js s1u1.json → s1u1-karaoke-slow.mp4 و s1u1-karaoke-normal.mp4 (يحتاجُ ملفّاتِ mp3 من synth.py)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const song = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const COL = { C: '#E53935', D: '#FB8C00', E: '#F9A825', F: '#43A047', G: '#1E88E5', A: '#8E24AA', B: '#EC407A' };
const ev = song.lines.flatMap((l, li) => l.map((e, i) => ({ li, i, syl: e[0], p: e[1], d: e[2] })));
const tmp = path.join(__dirname, '.frames'); fs.mkdirSync(tmp, { recursive: true });
const page = (cur, count) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@700;900&display=swap" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;background:linear-gradient(160deg,#1e3a8a,#312e81);font-family:Arial;color:#fff;padding:34px 50px}
h1{font:900 30px Cairo;direction:rtl;display:flex;justify-content:space-between;opacity:.9}
.ln{display:flex;flex-wrap:nowrap;gap:0;align-items:center;margin:26px 0;min-height:96px}
.s{white-space:nowrap;font-size:48px;font-weight:700;padding:6px 7px;margin-left:14px;border-radius:14px;color:rgba(255,255,255,.55);transition:none}
.s.join{margin-left:-13px}.s.done{color:#fff}
.s.cur{color:#fff;transform:scale(1.18);box-shadow:0 6px 0 rgba(0,0,0,.3)}
.cnt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 260px Arial;color:#FDE68A;text-shadow:0 10px 0 rgba(0,0,0,.3)}
</style></head><body><h1><span>أنشودة الوحدة ${song.unit} · المحطّة ${song.station}</span><span>🎵 غنِّ مع اللحن</span></h1>
${song.lines.map((l, li) => `<div class="ln">${l.map((e, i) => {
  const k = ev.findIndex(x => x.li === li && x.i === i);
  const cls = cur === k ? 'cur' : cur > k ? 'done' : '';
  const bg = cur === k ? `background:${e[1] ? COL[e[1][0]] : '#64748b'}` : '';
  const sy = e[0].replace(/-$/, '');
  const t = e[1] ? sy + (e[4] ? ' 👏' : '') : '👏';
  const jn = i > 0 && /-$/.test(l[i - 1][0]) ? ' join' : '';
  return `<span class="s ${cls}${jn}" style="${bg}">${t}</span>`; }).join('')}</div>`).join('')}
${count ? `<div class="cnt">${count}</div>` : ''}</body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const shot = async (html, f) => { await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => document.querySelectorAll('.ln').forEach(l => { let f = 48; while (l.scrollWidth > l.clientWidth && f > 26) { f -= 2; l.querySelectorAll('.s').forEach(s => s.style.fontSize = f + 'px'); } })); await p.screenshot({ path: path.join(tmp, f) }); };
  for (let c = 1; c <= 4; c++) await shot(page(-1, c), `c${c}.png`);
  for (let k = 0; k < ev.length; k++) await shot(page(k), `e${k}.png`);
  await shot(page(ev.length), 'end.png');
  await b.close();
  for (const [name, bpm] of [['normal', song.bpm], ['slow', Math.round(song.bpm * 0.75)]]) {
    const beat = 60 / bpm, L = [];
    for (let c = 1; c <= 4; c++) L.push([`c${c}.png`, beat]);
    for (let pass = 0; pass < 2; pass++) ev.forEach((e, k) => L.push([`e${k}.png`, e.d * beat]));
    L.push(['end.png', 2]);
    const list = L.map(([f, d]) => `file '${path.join(tmp, f)}'\nduration ${d.toFixed(4)}`).join('\n') + `\nfile '${path.join(tmp, 'end.png')}'\n`;
    fs.writeFileSync(path.join(tmp, 'list.txt'), list);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'), '-i', `${song.id}-${name}.mp3`,
      '-vf', 'fps=25,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-c:a', 'aac', '-b:a', '128k', '-shortest', `${song.id}-karaoke-${name}.mp4`]);
    console.log(name, 'ok');
  }
  fs.rmSync(tmp, { recursive: true });
})();
