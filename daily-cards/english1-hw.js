// واجب الإنكليزي المكثّف للصف الأوّل قبل امتحان الثلاثاء ٢٢/١٢ (ص ١٦–٢٢) · 1080×1350
// المحتوى من ورقة مادّة الامتحان: التحيّة · الأعداد ١–٥ · الألوان · المحادثة · الحروف g h i j · أدوات الصف · التوجيهات.
// التشغيل: node daily-cards/english1-hw.js → daily-cards/out/english1-hw/1.png …
const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out', 'english1-hw'); fs.mkdirSync(OUT, { recursive: true });
const src = fs.readFileSync(path.join(__dirname, 'english-review.js'), 'utf8');
const part = src.slice(src.indexOf('const T = x =>'), src.indexOf('(async () => {'))
  .replace('مراجعة الإنكليزي · امتحان الأحد', 'واجب الإنكليزي · امتحان الثلاثاء')
  .replace('بالتوفيق يا أبطال 🌟', 'يحلّ التلميذ في الدفتر ويرسل صورة الحلّ للمعلّم 🌟');
const { page } = new Function(part + '; return { page };')();

const g = { name: 'الأوّل', c: '#1E40AF' };
const cards = [
  ['Greetings · Numbers', 'التحيّة والأعداد', [
    ['q', ['In the morning you say: (Good morning / Goodbye)‖في الصباح تقول', 'Hi = (Hello / Goodbye)‖كلمة Hi تعني', 'When you leave, you say: (Hello / Goodbye)‖عندما تغادر تقول', 'Complete: 1 , 2 , __ , 4 , __‖أكمل الأعداد', 'Count: ⭐⭐⭐ = __‖عدّ واكتب العدد', 'Count: 🍎🍎🍎🍎🍎 = __‖عدّ واكتب العدد']],
  ]],
  ['Colours · Conversation', 'الألوان والمحادثة', [
    ['q', ['🍌 The banana is (yellow / red).‖الموزة', '🍎 The apple is (red / blue).‖التفّاحة', '🌸 The flower is (pink / orange).‖الوردة', 'What is your name? → My name is ______ .‖ما اسمك؟', 'How are you? → I am (fine / pen).‖كيف حالك؟', 'How old are you? → I am (7 / red).‖كم عمرك؟']],
  ]],
  ['Letters · g h i j', 'أكمل الحرف الأوّل من الكلمة', [
    ['q', ['_irl &nbsp;·&nbsp; _oat‖فتاة · معزة (g / h)', '_orse &nbsp;·&nbsp; _ouse‖حصان · بيت (h / j)', '_nk &nbsp;·&nbsp; _ce-cream‖حبر · مثلّجات (i / g)', '_elly &nbsp;·&nbsp; _uice‖جلي · عصير (j / h)', 'Write: g &nbsp; h &nbsp; i &nbsp; j‖اكتب الحروف على الأسطر الأربعة في الدفتر']],
  ]],
  ['Classroom', 'أدوات الصف والتوجيهات · What is this', [
    ['q', ['✏️ What is this? → It is a (pencil / chair).‖ما هذا؟', '🪑 What is this? → It is a (desk / chair).‖ما هذا؟', 'ممحاة = (rubber / bin)‖اختر', 'سلّة مهملات = (bin / pen)‖اختر', 'افتح = (open / close)‖اختر', 'صفّق = (clap / close)‖اختر']],
  ]],
];
const ans = ['Answers ✅', 'الحلول لوليّ الأمر', [
  ['h', 'البطاقة الأولى'], ['a', [['', 'Good morning · Hello · Goodbye'], ['', '3 · 5 · 3 · 5']]],
  ['h', 'البطاقة الثانية'], ['a', [['', 'yellow · red · pink'], ['', 'My name is … · fine · 7']]],
  ['h', 'البطاقة الثالثة'], ['a', [['', 'girl · goat · horse · house'], ['', 'ink · ice-cream · jelly · juice']]],
  ['h', 'البطاقة الرابعة'], ['a', [['', 'pencil · chair · rubber'], ['', 'bin · open · clap']]],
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
