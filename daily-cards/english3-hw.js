// واجب الإنكليزي المكثّف للصف الثالث · الوحدة الثانية (الملابس والألوان و He's / She's wearing) · 1080×1350
// المحتوى من ملخّص المادّة الذي أرسله المدير (ص ٢٢–٣٥).
// التشغيل: node daily-cards/english3-hw.js → daily-cards/out/english3-hw/1.png …
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out', 'english3-hw'); fs.mkdirSync(OUT, { recursive: true });
const src = fs.readFileSync(path.join(__dirname, 'english-review.js'), 'utf8');
const part = src.slice(src.indexOf('const T = x =>'), src.indexOf('(async () => {'))
  .replace('مراجعة الإنكليزي · امتحان الأحد', 'واجب الإنكليزي · مراجعة الامتحان')
  .replace('بالتوفيق يا أبطال 🌟', 'يحلّ التلميذ في الدفتر ويرسل صورة الحلّ للمعلّم 🌟');
const { page } = new Function(part + '; return { page };')();

const g = { name: 'الثالث', c: '#166534' };
const cards = [
  ['Clothes', 'الملابس · اختر الكلمة الصحيحة', [
    ['q', ['قميص = (shirt / skirt)', 'تنّورة = (skirt / scarf)', 'بنطلون = (trousers / trainers)', 'حذاء رياضي = (shoes / trainers)', 'قبّعة = (cap / dress)', 'فستان = (dress / shirt)', 'وشاح (لفاف) = (scarf / shoes)']],
  ]],
  ['Colours · Colour + Clothes', 'الألوان · اللون قبل اسم الملابس', [
    ['h', 'Colours · أكمل الحرف الناقص'],
    ['q', ['bl_e &nbsp; gr_en &nbsp; bl_ck‖أزرق · أخضر · أسود', 'br_wn &nbsp; wh_te &nbsp; p_nk‖بنّي · أبيض · وردي']],
    ['h', 'اختر الترتيب الصحيح'],
    ['q', ['قميص أحمر = (red shirt / shirt red)', 'بنطلون أزرق = (trousers blue / blue trousers)', 'قبّعة خضراء = (green cap / cap green)', 'حذاء بنّي = (brown shoes / shoes brown)']],
  ]],
  ["He's wearing · She's wearing", 'يرتدي · ترتدي · اختر الصحيح', [
    ['q', ['Ali (is / are) wearing a blue shirt.‖علي يرتدي قميصاً أزرق', "Sara: (He's / She's) wearing a pink dress.‖سارة ترتدي فستاناً وردياً", "Ahmed: (He's / She's) wearing black shoes.‖أحمد يرتدي حذاءً أسود", "Zainab: (He's / She's) wearing a yellow skirt.‖زينب ترتدي تنورة صفراء", "Hasan: (He's / She's) wearing brown trainers.‖حسن يرتدي حذاءً رياضياً بنياً", 'Put in order: wearing / is / She / a / red / dress‖رتّب الكلمات']],
  ]],
  ['Look and write', 'اكتب جملة · استخرج الكلمة الغريبة', [
    ['q', ["Hasan · green T-shirt → He's ______‖حسن يرتدي تيشيرت أخضر", "Zainab · white scarf → She's ______‖زينب ترتدي وشاحاً أبيض", "Ali · black trousers → He's ______‖علي يرتدي بنطلوناً أسود", 'Odd one out: shirt – skirt – red – cap‖استخرج الكلمة الغريبة', 'Odd one out: blue – green – shoes – pink‖استخرج الكلمة الغريبة']],
  ]],
];
const ans = ['Answers ✅', 'الحلول لوليّ الأمر', [
  ['h', 'البطاقة الأولى'], ['a', [['', 'shirt · skirt · trousers · trainers'], ['', 'cap · dress · scarf']]],
  ['h', 'البطاقة الثانية'], ['a', [['', 'blue · green · black · brown · white · pink'], ['', 'red shirt · blue trousers · green cap · brown shoes']]],
  ['h', 'البطاقة الثالثة'], ['a', [['', "is · She's · He's · She's · He's"], ['', 'She is wearing a red dress.']]],
  ['h', 'البطاقة الرابعة'], ['a', [['', "He's wearing a green T-shirt."], ['', "She's wearing a white scarf."], ['', "He's wearing black trousers."], ['', 'red · shoes']]],
]];

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const all = [...cards, ans];
  for (let i = 0; i < all.length; i++) {
    await p.setContent(page(g, i, all.length, all[i]), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    const s = await p.evaluate(() => { const c = document.querySelector('.c'), bd = document.querySelector('.bd'); let s = 1; while (bd.scrollHeight <= bd.clientHeight + 1 && s < 1.7) { s += .02; c.style.setProperty('--s', s); } while (bd.scrollHeight > bd.clientHeight + 1 && s > .66) { s -= .02; c.style.setProperty('--s', s); } return bd.scrollHeight > bd.clientHeight + 1 ? -1 : s; });
    if (s < 0) throw new Error('overflow ' + (i + 1));
    await p.screenshot({ path: path.join(OUT, `${i + 1}.png`) }); console.log(i + 1, s.toFixed(2));
  }
  await b.close();
})();
