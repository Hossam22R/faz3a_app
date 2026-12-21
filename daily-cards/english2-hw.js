// واجب الإنكليزي المكثّف للصف الثاني قبل امتحان الثلاثاء ٢٢/١٢ · 1080×1350
// المحتوى من ورقة مادّة الامتحان (ص ١٦–٢٦): التحيّة · الأعداد ١–١٠ · الألوان · المحادثة · الطعام · a / an · الحروف.
// يستعمل تصميم بطاقات english-review.js نفسه.
// التشغيل: node daily-cards/english2-hw.js → daily-cards/out/english2-hw/1.png …
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out', 'english2-hw'); fs.mkdirSync(OUT, { recursive: true });
const src = fs.readFileSync(path.join(__dirname, 'english-review.js'), 'utf8');
const part = src.slice(src.indexOf('const T = x =>'), src.indexOf('(async () => {'))
  .replace('مراجعة الإنكليزي · امتحان الأحد', 'واجب الإنكليزي · امتحان الثلاثاء')
  .replace('بالتوفيق يا أبطال 🌟', 'يحلّ التلميذ في الدفتر ويرسل صورة الحلّ للمعلّمة 🌟');
const { page } = new Function(part + '; return { page };')();

const g = { name: 'الثاني', c: '#9A3412' };
const cards = [
  ['Greetings · Numbers', 'التحيّة والأعداد', [
    ['h', 'Greetings · اختر التحيّة المناسبة'],
    ['q', ['In the morning you say: (Good morning / Goodbye)‖في الصباح تقول', 'When you leave, you say: (Hello / Goodbye)‖عندما تغادر تقول', 'Hi = (Hello / Goodbye)‖كلمة Hi تعني']],
    ['h', 'Numbers · الأعداد'],
    ['q', ['Complete: 1 , 2 , __ , 4 , __ , 6 , 7 , __ , 9 , __‖أكمل الأعداد الناقصة', 'Count and write: 🍎🍎🍎🍎🍎 = __‖عدّ واكتب العدد', 'Count and write: ⭐⭐⭐⭐⭐⭐⭐⭐ = __‖عدّ واكتب العدد']],
  ]],
  ['Colours · Conversation', 'الألوان والمحادثة', [
    ['h', 'Colours · اختر اللون الصحيح'],
    ['q', ['🍌 The banana is (yellow / blue).‖الموزة', '🍎 The apple is (red / pink).‖التفّاحة', '🌊 The sea is (blue / orange).‖البحر']],
    ['h', 'Conversation · أكمل الجواب'],
    ['q', ['What is your name? → My name is ______ .‖ما اسمك؟ اكتب اسمك', 'How are you? → I am ______ . (fine / seven)‖كيف حالك؟', 'How old are you? → I am ______ . (7 / pizza)‖كم عمرك؟']],
  ]],
  ['Food · a / an', 'الطعام وأداتا a و an', [
    ['h', 'Food & Drinks · الطعام والمشروبات'],
    ['q', ['What is your favourite food? → I like ______ .‖ما طعامك المفضّل؟', 'Do you want an orange? → Yes, ______ . (please / pizza)‖هل تريد برتقالة؟', 'She (like / likes) pizza.‖اختر الصحيح']],
    ['h', 'a / an · نضع an قبل الكلمة التي تبدأ بـ a e i o u'],
    ['q', ['___ orange (a / an)‖برتقالة', '___ banana (a / an)‖موزة', '___ apple (a / an)‖تفّاحة', '___ egg (a / an)‖بيضة']],
  ]],
  ['Letters', 'الحروف الكبيرة والصغيرة', [
    ['q', ['Complete: A B _ D E _ G H _ J K _ M‖أكمل الحروف الكبيرة', 'Complete: N O _ Q R _ T U _ W X _ Z‖أكمل الحروف الكبيرة', 'Complete: a b _ d e _ g h _ j k _ m‖أكمل الحروف الصغيرة', 'Small letter: D → _ &nbsp; G → _ &nbsp; Q → _ &nbsp; R → _‖اكتب الحرف الصغير', 'Sound: sh = __ &nbsp; ch = __ &nbsp; ph = __‖اقرأ واكتب الصوت بالعربي']],
  ]],
];
const ans = ['Answers ✅', 'الحلول لوليّ الأمر', [
  ['h', 'البطاقة الأولى'], ['a', [['', 'Good morning · Goodbye · Hello'], ['', '3 · 5 · 8 · 10'], ['', '5 · 8']]],
  ['h', 'البطاقة الثانية'], ['a', [['', 'yellow · red · blue'], ['', 'My name is … · fine · 7']]],
  ['h', 'البطاقة الثالثة'], ['a', [['', 'I like pizza. · please · likes'], ['', 'an · a · an · an']]],
  ['h', 'البطاقة الرابعة'], ['a', [['', 'C F I L · P S V Y · c f i l'], ['', 'd · g · q · r'], ['', '<bdi>sh = ش</bdi> &nbsp; <bdi>ch = تش</bdi> &nbsp; <bdi>ph = ف</bdi>']]],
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
