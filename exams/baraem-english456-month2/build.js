// English — Month 2 exam (Units 1–2, English for Iraq) — grades 4, 5, 6 — Baraem Karbala
// Per grade: summary (2 pp), practice + answers, exam + model answers, and one full file.
// Run: node exams/baraem-english456-month2/build.js
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { chromium } = require('playwright');
const OUT = __dirname;
const NAME = { 4: 'الرابع', 5: 'الخامس', 6: 'السادس' };
const EN = { 4: 'Grade 4', 5: 'Grade 5', 6: 'Grade 6' };
const C = { 4: '#16A34A', 5: '#2563EB', 6: '#7C3AED' };
const u = t => `<u>${t}</u>`;
const ch = (t, o) => `${t} <b class="op">( ${o.join(' / ')} )</b>`;
const blank = '________';
const sum = a => a.reduce((x, y) => x + y, 0);

// ───────── EXAMS ─────────  Q: [title, marks, bodyHTML]
const ol = (a, cols = 1) => `<ol class="ol c${cols}">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const part = (l, t, m, body = '') => `<div class="pt"><b class="pl">${l}</b><div class="pb">${t}${m ? ` <span class="pm">(${m} marks)</span>` : ''}${body}</div></div>`;
const passage = t => `<div class="ps">${t}</div>`;
const match = (L, R) => `<div class="mt"><div>${L.map((x, i) => `<div>${i + 1}. ${x}</div>`).join('')}</div><div>${R.map((x, i) => `<div>${'abcdef'[i]}. ${x}</div>`).join('')}</div></div>`;

const EX = {
  4: [
    ['Read and answer', 20, passage('My name is Ali. I\'m nine. I\'m from Iraq. My favourite lesson is English. On Sunday, I have Maths and Art. My school starts at 8 o\'clock. I can swim, but I can\'t ride a horse.')
      + part('A.', 'Answer the questions:', 12, ol(['How old is Ali?', 'Where is Ali from?', 'What\'s his favourite lesson?']))
      + part('B.', 'Write <b>True</b> or <b>False</b>:', 8, ol(['Ali is ten.', 'Ali has Maths on Sunday.', 'School starts at 9 o\'clock.', 'Ali can swim.'], 2))],
    ['Choose the correct word', 20, ol([
      ch(`I ${blank} ten.`, ['am', 'is', 'are']), ch(`She ${blank} from England.`, ['am', 'is', 'are']),
      ch(`They ${blank} friends.`, ['am', 'is', 'are']), ch(`This is my sister. ${blank} name is Nadia.`, ['His', 'Her']),
      ch(`This is my brother. ${blank} name is Kareem.`, ['His', 'Her']), ch(`The book is ${blank} the desk.`, ['on', 'at']),
      ch(`We have English ${blank} Monday.`, ['on', 'at']), ch(`School starts ${blank} 8 o'clock.`, ['on', 'at']),
      ch(`A fish ${blank} fly.`, ['can', 'can\'t']), ch(`My dad is ${blank} than me.`, ['tall', 'taller'])], 2)],
    ['Match the question with the answer', 10, match(['What\'s your name?', 'How old are you?', 'Where are you from?', 'What time is it?', 'What\'s your favourite lesson?'],
      ['It\'s seven o\'clock.', 'My favourite lesson is Science.', 'My name is Lina.', 'I\'m from Iraq.', 'I\'m ten.'])],
    ['Vocabulary and spelling', 20,
      part('A.', 'Write the numbers in words:', 8, `<div class="wd">${['12', '15', '20', '7'].map(n => `<span>${n} = ${blank}</span>`).join('')}</div>`)
      + part('B.', 'Write the missing letter:', 12, `<div class="wd">${['penc_l', 'r_ler', 'b_g', 'd_sk', 'bo_rd', 'Fr_day'].map(n => `<span>${n}</span>`).join('')}</div>`)],
    ['Punctuation: rewrite with capital letters, full stops and question marks', 10, ol(['my name is yousif and i am from iraq', 'what time is it'])],
    ['Writing', 20, '<div class="pb">Write <b>four</b> sentences about yourself (name, age, country, favourite lesson, something you can do).</div>'],
  ],
  5: [
    ['Read and answer', 20, passage('Iraq is a beautiful country. Baghdad is the capital of Iraq. People in Iraq speak Arabic. There are two big rivers in Iraq, the Tigris and the Euphrates. In the south, there are the Marshes. In the north, there are the Kurdistan mountains.')
      + part('A.', 'Answer the questions:', 12, ol(['What is the capital of Iraq?', 'What language do people in Iraq speak?', 'What are the two big rivers in Iraq?']))
      + part('B.', 'Write <b>True</b> or <b>False</b>:', 8, ol(['Basra is the capital of Iraq.', 'The Marshes are in the south.', 'There are mountains in the north.', 'There is one big river in Iraq.'], 2))],
    ['Choose the correct word', 20, ol([
      ch(`She ${blank} up at 7:00.`, ['get', 'gets']), ch(`They ${blank} football.`, ['play', 'plays']),
      ch(`Ali ${blank} to school at 8:00.`, ['go', 'goes']), ch(`${blank} he feed the animals?`, ['Do', 'Does']),
      ch(`${blank} you like English?`, ['Do', 'Does']), ch(`Does she watch TV? No, she ${blank}.`, ['don\'t', 'doesn\'t']),
      ch(`${blank} are you from?`, ['Where', 'Who']), ch(`${blank} is from Japan? Kenji is.`, ['Who', 'Where']),
      ch(`I'm ${blank} Iraq.`, ['from', 'at']), ch(`I go to bed ${blank} nine o'clock.`, ['on', 'at'])], 2)],
    ['Complete the table: countries and nationalities', 15, `<table class="tb"><tr><th>Country</th><th>Nationality</th></tr>${[['Japan', blank], [blank, 'Italian'], ['France', blank], ['Egypt', blank], [blank, 'Turkish']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>`],
    ['Vocabulary', 15,
      part('A.', 'Complete with: <b>get up · have breakfast · finish school · watch TV · go to bed</b>', 10, ol([`I ${blank} at 6:30 in the morning.`, `I ${blank} with my family at 7:00.`, `I ${blank} at 1:30.`, `In the evening, I ${blank}.`, `I ${blank} at 9:00.`]))
      + part('B.', 'Circle the odd word:', 5, '<div class="pb">friendly – gentle – helpful – dangerous</div>')],
    ['Write the correct form of the verb', 10, ol(['He (watch) TV in the evening.', 'My sister (have) lunch at 2:00.', 'We (help) our family.', 'Sara (go) to bed at 9:00.', 'Bees (make) honey.'], 2)],
    ['Writing', 20, '<div class="pb">Write <b>five</b> sentences about your daily routine. Use: get up, have breakfast, go to school, have lunch, go to bed.</div>'],
  ],
  6: [
    ['Read and answer', 20, passage('My name is Wisam. I\'m 12 years old. I have a sister and a brother. My sister Dania is 13 and my brother Ammar is 6. My dad is an IT programmer. He works in an office. My mum is a nurse. She works in a hospital.')
      + part('A.', 'Answer the questions:', 12, ol(['How old is Dania?', 'What\'s Wisam\'s dad\'s job?', 'Where does Wisam\'s mum work?']))
      + part('B.', 'Write <b>True</b> or <b>False</b>:', 8, ol(['Wisam is 13.', 'Ammar is Wisam\'s brother.', 'Wisam\'s dad works in a hospital.', 'Wisam\'s mum is a nurse.'], 2))],
    ['Choose the correct word', 20, ol([
      ch(`My uncle is ${blank} engineer.`, ['a', 'an']), ch(`She is ${blank} nurse.`, ['a', 'an']),
      ch(`A farmer works ${blank} a farm.`, ['in', 'on']), ch(`A waiter works ${blank} a restaurant.`, ['in', 'on']),
      ch(`My mum is ${blank} home today.`, ['at', 'on']), ch(`${blank} cousins do you have?`, ['How many', 'How old']),
      ch(`Today, I ${blank} a cotton shirt.`, ['wear', 'am wearing']), ch(`She usually ${blank} up at 6:30.`, ['gets', 'is getting']),
      ch(`${blank} shoes are new.`, ['This', 'These']), ch(`Jeans ${blank} made of denim.`, ['is', 'are'])], 2)],
    ['Materials', 15,
      part('A.', 'Complete with <b>made of</b> or <b>comes from</b>:', 9, ol([`A jug is ${blank} glass.`, `Wool ${blank} sheep.`, `Boots are ${blank} leather.`]))
      + part('B.', 'Put the words in the correct order:', 6, ol(['a (black / big / leather) sofa', 'a (metal / small / blue) pen']))],
    ['Vocabulary', 15,
      part('A.', 'Match the job with the workplace:', 10, match(['builder', 'bus driver', 'engineer', 'doctor', 'farmer'], ['hospital', 'farm', 'building site', 'roads', 'oil refinery']))
      + part('B.', 'Write the opposite:', 5, `<div class="wd">${['cheap', 'hard', 'thick', 'long', 'plain'].map(w => `<span>${w} × ${blank}</span>`).join('')}</div>`)],
    ['Choose the correct word', 10, ol([
      ch(`I have ${blank} brothers.`, ['two', 'too', 'to']), ch(`I go ${blank} school by bus.`, ['to', 'too']),
      ch(`This tea is ${blank} hot.`, ['too', 'two']), ch(`${blank} is a book on the desk.`, ['There', 'Their']),
      ch(`The children love ${blank} teacher.`, ['their', 'there'])], 2)],
    ['Writing', 20, '<div class="pb">Write <b>five</b> sentences about your family: their names, ages, jobs and where they work.</div>'],
  ],
};
const KEY = {
  4: ['A. 1) He is nine. 2) He is from Iraq. 3) His favourite lesson is English.<br>B. 1) False 2) True 3) False 4) True',
    '1) am 2) is 3) are 4) Her 5) His 6) on 7) on 8) at 9) can\'t 10) taller',
    '1-c 2-e 3-d 4-a 5-b',
    'A. twelve, fifteen, twenty, seven<br>B. pencil, ruler, bag, desk, board, Friday',
    '1) My name is Yousif and I am from Iraq.<br>2) What time is it?',
    'Any four correct sentences, e.g. My name is Zahra. I\'m ten. I\'m from Iraq. My favourite lesson is English. I can swim. (5 marks each: meaning, grammar, spelling, punctuation)'],
  5: ['A. 1) Baghdad is the capital of Iraq. 2) They speak Arabic. 3) The Tigris and the Euphrates.<br>B. 1) False 2) True 3) True 4) False',
    '1) gets 2) play 3) goes 4) Does 5) Do 6) doesn\'t 7) Where 8) Who 9) from 10) at',
    'Japanese · Italy · French · Egyptian · Turkey',
    'A. 1) get up 2) have breakfast 3) finish school 4) watch TV 5) go to bed<br>B. dangerous',
    '1) watches 2) has 3) help 4) goes 5) make',
    'Five correct sentences about the daily routine with the right verb form (4 marks each).'],
  6: ['A. 1) She is 13. 2) He is an IT programmer. 3) She works in a hospital.<br>B. 1) False 2) True 3) False 4) True',
    '1) an 2) a 3) on 4) in 5) at 6) How many 7) am wearing 8) gets 9) These 10) are',
    'A. 1) made of 2) comes from 3) made of<br>B. 1) a big black leather sofa 2) a small blue metal pen',
    'A. builder – building site · bus driver – roads · engineer – oil refinery · doctor – hospital · farmer – farm<br>B. expensive · soft · thin · short · colourful',
    '1) two 2) to 3) too 4) There 5) their',
    'Five correct sentences about the family (4 marks each).'],
};

// ───────── SUMMARIES ─────────
const box = (en, ar, body) => `<section class="bx"><h2><span>${en}</span><i dir="rtl">${ar}</i></h2>${body}</section>`;
const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const t2 = (h, rows) => `<table class="st"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ar = t => `<span class="ar" dir="rtl">${t}</span>`;
const ex = t => `<span class="ex">${t}</span>`;

const S = {
  4: [
    box('Verb to be', 'أفعال الكينونة', t2(['Subject', 'Verb', 'Example'], [['I', 'am', 'I am (I\'m) nine.'], ['He / She / It', 'is', 'He is (He\'s) from Iraq.'], ['You / We / They', 'are', 'They are (They\'re) friends.']])),
    box('Possessive adjectives', 'صفات التملّك', t2(['Pronoun', 'Possessive', 'Example'], [['I', 'my', 'My name is Yousif.'], ['He', 'his', 'His name is Kareem.'], ['She', 'her', 'Her name is Nadia.'], ['You', 'your', 'What\'s your name?']])),
    box('Prepositions', 'حروف الجرّ', li([`<b>in</b> ${ar('في')} · <b>on</b> ${ar('على')} · <b>under</b> ${ar('تحت')} · <b>next to</b> ${ar('بجانب')} — ${ex('The ruler is in the bag. The ball is under the chair.')}`,
      `<b>on</b> + days: ${ex('on Sunday, on Monday')} · <b>at</b> + time: ${ex('at 8 o\'clock')}`])),
    box('Can / can\'t · Comparatives', 'القدرة والمقارنة', li([`<b>can / can't</b> + verb: ${ex('I can jump. A fish can\'t fly.')}`, `adjective + <b>er</b> + <b>than</b>: ${ex('A ruler is longer than a rubber. I am taller than my sister.')}`])),
    box('Functions', 'الأسئلة وأجوبتها', t2(['Question', 'Answer'], [['What\'s your name?', 'My name is Lina.'], ['How old are you?', 'I\'m ten.'], ['Where are you from?', 'I\'m from Iraq.'], ['What time is it?', 'It\'s seven o\'clock.'], ['What\'s your favourite lesson?', 'My favourite lesson is English.']])),
    box('Vocabulary', 'المفردات', li([`<b>Numbers:</b> one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty`,
      `<b>Classroom:</b> pen, pencil, book, ruler, rubber, bag, desk, board`, `<b>Countries:</b> Iraq, England, Russia, America, Brazil, China`,
      `<b>Days:</b> Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday`, `<b>Lessons:</b> Arabic, English, Maths, Science, Art, PE, RE, Music`])),
    box('Punctuation', 'التنقيط', li([`<b>Capital letter:</b> start of a sentence, names, countries, days, and <b>I</b>.`, `<b>Full stop (.)</b> at the end of a sentence · <b>Question mark (?)</b> after What, Where, How, Can, Is… questions.`])),
  ],
  5: [
    box('Present simple', 'المضارع البسيط', li([`He / She / It / Ali + verb + <b>s / es</b>: ${ex('She gets up at 7:00. He goes to school at 8:00.')}`, `I / You / We / They + verb: ${ex('I get up at 7:00. They play football.')}`,
      `<b>Does</b> + he / she / it: ${ex('Does he feed the animals? Yes, he does. / No, he doesn\'t.')}`, `<b>Do</b> + I / you / we / they: ${ex('Do you like English? Yes, I do. / No, I don\'t.')}`])),
    box('Question words', 'أدوات الاستفهام', t2(['Word', 'Use', 'Example'], [['Where', ar('أين: المكان والبلد'), 'Where are you from?'], ['What', ar('ما/ماذا: الجنسية والوقت'), 'What nationality is he? What time is it?'], ['Who', ar('مَن: للأشخاص'), 'Who is from Iraq?']])),
    box('Prepositions', 'حروف الجرّ', li([`<b>from</b> + country: ${ex('I\'m from Iraq.')} · <b>at</b> + time: ${ex('at seven thirty')} · <b>on</b> + day: ${ex('on Friday')}`])),
    box('Countries & nationalities', 'البلدان والجنسيّات', t2(['Country', 'Nationality', 'Country', 'Nationality'], [['Iraq', 'Iraqi', 'France', 'French'], ['Japan', 'Japanese', 'Egypt', 'Egyptian'], ['Italy', 'Italian', 'Turkey', 'Turkish'], ['Thailand', 'Thai', 'England', 'English']])),
    box('Daily routine', 'الروتين اليومي', li([`get up ${ar('يستيقظ')} · have breakfast ${ar('يفطر')} · go to school ${ar('يذهب إلى المدرسة')} · finish school ${ar('ينهي الدوام')}`, `have lunch ${ar('يتغدّى')} · watch TV ${ar('يشاهد التلفاز')} · help my family ${ar('أساعد عائلتي')} · go to bed ${ar('ينام')}`])),
    box('Adjectives', 'الصفات', li([`<b>Positive:</b> friendly ${ar('ودود')} · gentle ${ar('لطيف')} · playful ${ar('لعوب')} · helpful ${ar('متعاون')} · intelligent ${ar('ذكي')}`, `<b>Negative:</b> dangerous ${ar('خطير')} · greedy ${ar('طمّاع')} · lazy ${ar('كسول')}`])),
    box('Reading', 'القطع', li([`<b>Iraq:</b> Baghdad is the capital of Iraq. People speak Arabic. Famous places: the Marshes, the Kurdistan mountains, the Tigris and the Euphrates.`, `<b>Insects:</b> Bees make honey. Ants live in big colonies. A spider is not an insect: it has 8 legs.`])),
  ],
  6: [
    box('a / an', 'أداتا النكرة', li([`<b>an</b> + vowel sound: ${ex('an engineer, an IT programmer, an aunt, an uncle')}`, `<b>a</b> + consonant sound: ${ex('a doctor, a nurse, a teacher')}`])),
    box('Workplaces: in / on / at', 'حروف الجرّ مع أماكن العمل', t2(['in', 'on', 'at'], [['a hospital, an office, a restaurant, an oil refinery', 'a farm, the roads, a building site', 'home']])),
    box('Jobs & workplaces', 'المهن وأماكن العمل', t2(['Job', 'Workplace', 'Job', 'Workplace'], [['waiter', 'restaurant', 'doctor / nurse', 'hospital'], ['IT programmer', 'office', 'farmer', 'farm'], ['engineer', 'oil refinery', 'bus driver', 'roads'], ['housewife', 'home', 'builder', 'building site']])),
    box('Question words', 'أدوات الاستفهام', li([`<b>How old</b> ${ar('كم العمر')}: ${ex('How old is Wisam? He is 12.')} · <b>How many</b> + plural ${ar('كم العدد')}: ${ex('How many cousins do you have?')}`, `<b>Where</b> ${ar('أين')}: ${ex('Where does a farmer work?')} · <b>What</b> ${ar('ماذا: المهنة')}: ${ex('What\'s your dad\'s job?')}`])),
    box('Present simple vs present continuous', 'المضارع البسيط والمستمر', li([`<b>Simple</b> = routine: ${ex('I usually work in a hospital. She gets up at 6:30.')}`, `<b>Continuous</b> (am / is / are + ing) = now: ${ex('Today, I am working with a team. I am wearing a cotton shirt.')}`])),
    box('Materials', 'المواد', li([`<b>is made of</b> (singular): ${ex('A jug is made of glass.')} · <b>are made of</b> (plural): ${ex('Jeans are made of denim.')}`, `<b>comes from</b> (natural): ${ex('Wool comes from sheep. Rubber comes from a tree. Cotton comes from a plant.')}`,
      `glass ${ar('زجاج')}: jug, window · wood ${ar('خشب')}: chair, pencil · leather ${ar('جلد')}: boots, jacket, bag · metal ${ar('معدن')}: saucepan, knife, spoon, key`, `rubber ${ar('مطّاط')}: rain boots, gloves, bands · wool ${ar('صوف')}: sweater · cotton ${ar('قطن')}: T-shirt, towels · denim ${ar('جينز')}: jeans`])),
    box('Order of adjectives · Demonstratives', 'ترتيب الصفات وأسماء الإشارة', li([`size + colour + material + noun: ${ex('a big black leather sofa · a small blue metal pen')}`, `<b>This</b> (near) / <b>That</b> (far) + is · <b>These</b> (near) / <b>Those</b> (far) + are`])),
    box('Homophones', 'كلمات متشابهة اللفظ', li([`<b>to</b> ${ar('إلى')} · <b>two</b> ${ar('اثنان')} · <b>too</b> ${ar('أيضاً / جدّاً')}`, `<b>there</b> ${ar('هناك')} · <b>their</b> ${ar('لهم')} · <b>they're</b> = they are`])),
    box('Family · Opposites', 'العائلة والمتضادّات', li([`father → dad · mother → mum · grandfather → grandpa · grandmother → grandma · aunt → auntie`, `hard × soft · plain × colourful · cheap × expensive · thick × thin · light × heavy · long × short`])),
    box('Reading', 'القطع', li([`<b>Wisam's family:</b> Wisam is 12, his sister Dania is 13, his brother Ammar is 6. His dad is an IT programmer, his mum is a nurse.`, `<b>Han & Farah:</b> Han is from China; his family are farmers (rice and buffaloes). Farah is from Iraq; her dad is a pilot with Iraqi Airways.`,
      `<b>A busy hospital:</b> the doctor works 6 days a week, 8 hours a day, wears a white coat and a white or blue hijab, and buys comfortable shoes.`, `<b>History of paper:</b> the Ancient Egyptians made paper from papyrus; the Chinese made paper from wood and other things; today most paper is made from wood and is recycled.`])),
  ],
};

// ───────── PRACTICE ─────────  [title, items, answers]
const P = {
  4: [['Choose am / is / are:', [`He ${blank} my friend.`, `I ${blank} from Iraq.`, `We ${blank} in class 4.`, `It ${blank} a pen.`], ['is', 'am', 'are', 'is']],
    ['Choose my / his / her:', [`I am Hasan. ${blank} name is Hasan.`, `This is Zainab. ${blank} name is Zainab.`, `This is Ali. ${blank} bag is blue.`], ['My', 'Her', 'His']],
    ['Choose in / on / under:', [`The pen is ${blank} the bag.`, `The cat is ${blank} the table.`, `The book is ${blank} the desk.`], ['in', 'under', 'on (any logical answer)']],
    ['Choose on / at:', [`I have Art ${blank} Tuesday.`, `I go to bed ${blank} 9 o'clock.`, `We play football ${blank} Friday.`], ['on', 'at', 'on']],
    ['Write in words:', ['13 = ____', '18 = ____', '9 = ____'], ['thirteen', 'eighteen', 'nine']],
    ['Rewrite correctly:', ['where are you from', 'i am from iraq'], ['Where are you from?', 'I am from Iraq.']]],
  5: [['Choose the correct verb:', [`My mum (get / gets) up at 6:00.`, `We (go / goes) to school by bus.`, `Ali (watch / watches) TV.`, `I (have / has) breakfast at 7:00.`], ['gets', 'go', 'watches', 'have']],
    ['Do or Does?', [`${blank} your brother play football?`, `${blank} they like Science?`, `${blank} Sara help her mum?`], ['Does', 'Do', 'Does']],
    ['Write the nationality:', ['Thailand → ____', 'England → ____', 'Iraq → ____'], ['Thai', 'English', 'Iraqi']],
    ['Choose Where / What / Who:', [`${blank} time is it?`, `${blank} is your teacher?`, `${blank} is Kenji from?`], ['What', 'Who', 'Where']],
    ['Short answers:', ['Does he like English? Yes, ____', 'Do you play tennis? No, ____'], ['he does.', 'I don\'t.']]],
  6: [['Write a or an:', [`${blank} aunt`, `${blank} doctor`, `${blank} uncle`, `${blank} teacher`], ['an', 'a', 'an', 'a']],
    ['Choose in / on / at:', [`A nurse works ${blank} a hospital.`, `A bus driver works ${blank} the roads.`, `A housewife works ${blank} home.`], ['in', 'on', 'at']],
    ['Present simple or continuous?', ['I usually (walk / am walking) to school.', 'Look! It (rains / is raining) now.'], ['walk', 'is raining']],
    ['made of or comes from?', [`Rubber ${blank} a tree.`, `A window is ${blank} glass.`, `Saucepans are ${blank} metal.`], ['comes from', 'made of', 'made of']],
    ['Choose this / these / that / those:', [`(This / These) pen is mine.`, `(That / Those) birds are far.`], ['This', 'Those']],
    ['Choose there / their / they\'re:', [`${blank} is a park near my house.`, `The boys play with ${blank} ball.`, `${blank} my cousins.`], ['There', 'their', 'They\'re']]],
};

// ───────── PAGES ─────────
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Fredoka:wght@500;600;700&display=swap');`;
const BASE = `${FONTS}@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Cairo;color:#1f2937;direction:ltr}
.ar{font-family:Cairo;font-weight:700;color:#64748b;font-size:.92em}
.pg{width:210mm;min-height:297mm;padding:9mm 11mm;display:flex;flex-direction:column;break-after:page}
.pg:last-child{break-after:auto}`;

const EXCSS = `
.hd{direction:rtl;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border:.6mm solid #000;border-radius:3mm;padding:2.5mm 5mm;font-size:11pt;font-weight:700;line-height:1.6;color:#000}
.hd .c{text-align:center}.hd .c b{display:block;font-size:16pt;font-weight:900;line-height:1.3}.hd .l{text-align:left}
.note{text-align:center;font-size:10.5pt;font-weight:700;border-bottom:.4mm solid #000;padding:1.5mm 0;color:#000}
.q{border:.4mm solid #000;border-radius:2.5mm;padding:2mm 4mm;margin-top:2.4mm;break-inside:avoid;color:#000}
.qh{display:flex;align-items:center;gap:3mm;font-size:12.5pt;font-weight:800}
.qn{border:.45mm solid #000;border-radius:2mm;padding:0 2.5mm;font-weight:900}
.qt{flex:1}.qm{font-size:10pt;font-weight:700;border:.3mm dashed #000;border-radius:1.5mm;padding:0 2mm;white-space:nowrap}
.ps{margin:1.5mm 0;padding:1.5mm 3mm;border-left:1mm solid #000;background:#f3f4f6;font-size:12pt;font-weight:600;line-height:1.75}
.pt{display:flex;gap:2mm;margin-top:1mm;font-size:12pt;font-weight:600;line-height:1.8}.pl{flex:none}.pb{flex:1;font-size:12pt;font-weight:600;line-height:1.8}
.pm{font-size:10pt;font-weight:700}
.ol{margin:.3mm 0 0 6mm;display:grid;gap:0 8mm;font-size:12pt;font-weight:600;line-height:1.85}.ol.c2{grid-template-columns:1fr 1fr}
.op{font-weight:800;white-space:nowrap}
.mt{display:grid;grid-template-columns:1fr 1fr;gap:6mm;font-size:12pt;font-weight:600;line-height:1.85;margin-top:.5mm}
.wd{display:grid;grid-template-columns:repeat(3,1fr);gap:0 6mm;font-size:12.5pt;font-weight:700;line-height:1.9}
.tb{border-collapse:collapse;width:60%;margin:1.5mm auto 0;text-align:center;font-size:12pt}.tb th,.tb td{border:.35mm solid #000;padding:.4mm 2mm}.tb th{background:#eee}
.end{text-align:center;font-size:11pt;font-weight:700;margin-top:3mm;border-top:.4mm solid #000;padding-top:2mm;color:#000}
.k{display:flex;gap:3mm;border:.4mm solid #000;border-radius:2.5mm;padding:2mm 4mm;margin-top:2.4mm;font-size:11.5pt;font-weight:600;line-height:1.8;color:#000;break-inside:avoid}.k b{flex:none;font-weight:900}
.sig{direction:rtl;display:flex;justify-content:space-between;margin-top:3mm;font-size:10.5pt;font-weight:700;border-top:.4mm solid #000;padding-top:2mm}`;
const header = (g, title) => `<div class="hd"><div>إدارة ابتدائيّة<br>براعم كربلاء الأهليّة</div><div class="c"><b>${title}</b>للعام الدراسي 2026 – 2027</div><div class="l">المادة: اللغة الإنكليزيّة<br>الصف: ${NAME[g]} الابتدائي</div></div>`;
const examPage = g => `<div class="pg">${header(g, 'امتحان الشهر الثاني')}<div class="note">Answer the following questions on the answer sheet.</div>
${EX[g].map(([t, m, b], i) => `<section class="q"><div class="qh"><span class="qn">Q${i + 1}</span><span class="qt">${t}</span><span class="qm">${m} marks</span></div>${b}</section>`).join('')}
<div class="end">Good luck!</div></div>`;
const keyPage = g => `<div class="pg">${header(g, 'الإجابة النموذجيّة')}${KEY[g].map((k, i) => `<div class="k"><b>Q${i + 1} (${EX[g][i][1]})</b><div>${k}</div></div>`).join('')}
<div class="sig"><span>المجموع: ١٠٠ درجة</span><span>توقيع المعلّم: ..................</span><span>توقيع المدقّق: ..................</span></div></div>`;

const SUMCSS = g => `
.top{display:flex;justify-content:space-between;align-items:center;background:${C[g]};color:#fff;border-radius:4mm;padding:3mm 6mm}
.top h1{font-family:Fredoka;font-size:21pt;font-weight:700;line-height:1.2}.top small{font-size:11pt;font-weight:700}
.top .s{direction:rtl;text-align:right;font-size:10.5pt;font-weight:700;line-height:1.6}
.bx{border:.5mm solid ${C[g]};border-radius:3mm;padding:1.6mm 4mm 2mm;margin-top:2.4mm;break-inside:avoid}
.bx h2{display:flex;justify-content:space-between;align-items:center;margin-bottom:.8mm}
.bx h2 span{background:${C[g]};color:#fff;font-family:Fredoka;font-size:12.5pt;font-weight:600;border-radius:2mm;padding:0 3.5mm}
.bx h2 i{font-style:normal;font-size:11pt;font-weight:800;color:${C[g]}}
ul{list-style:none}li{position:relative;padding-left:5mm;font-size:11.3pt;font-weight:600;line-height:1.75}
li:before{content:'';position:absolute;left:0;top:2.6mm;width:2.2mm;height:2.2mm;border-radius:50%;background:${C[g]}}
li b{color:${C[g]};font-weight:800}
.ex{color:#b45309;font-weight:700}
.st{width:100%;border-collapse:collapse;font-size:11pt;margin:.5mm 0}
.st th{background:${C[g]};color:#fff;font-weight:700;padding:.5mm 2mm;text-align:left}.st td{border-bottom:.3mm solid #e5e7eb;padding:.4mm 2mm;font-weight:600}
.st tr:nth-child(odd) td{background:#f8fafc}
.ft{text-align:center;font-size:10pt;font-weight:700;color:#64748b;margin-top:3mm}
.tip{text-align:center;font-size:11pt;font-weight:700;color:${C[g]};margin-top:2mm;direction:rtl}
.list{display:flex;flex-direction:column;gap:2.4mm;margin-top:2mm}
.t{border:.45mm solid ${C[g]};border-radius:3mm;padding:1.6mm 4mm 2mm;break-inside:avoid}
.t .h{display:flex;gap:2.5mm;align-items:center;font-size:12.5pt;font-weight:800}
.t .h em{font-style:normal;flex:none;background:${C[g]};color:#fff;border-radius:50%;width:7mm;height:7mm;display:flex;align-items:center;justify-content:center;font-size:11pt}
.t ol{margin:.5mm 0 0 15mm;display:grid;grid-template-columns:1fr 1fr;gap:0 6mm;font-size:12pt;font-weight:600;line-height:1.9}
.t ol li{padding-left:1mm}.t ol li:before{display:none}.t ol{list-style:decimal}
.t.ans ol li{color:#065f46;font-weight:700}`;
const top = (g, h, sub) => `<div class="top"><div><h1>${h}</h1><small>${sub}</small></div><div class="s">ابتدائيّة براعم كربلاء الأهليّة<br>العام الدراسي 2026 – 2027</div></div>`;
const sumPage = g => `<div class="pg">${top(g, 'English Summary', `Units 1 & 2 · ${EN[g]} · ملخّص الإنكليزي · الصف ${NAME[g]}`)}${S[g].join('')}<div class="ft">Revise with your English book · بالتوفيق</div></div>`;
const pracPage = (g, ans) => `<div class="pg">${top(g, ans ? 'Practice — Answers' : 'Practice Sheet', `Units 1 & 2 · ${EN[g]} · ${ans ? 'حلول ورقة التدريب' : 'ورقة تدريب'} · الصف ${NAME[g]}`)}
<div class="tip">${ans ? 'قارن إجاباتك وصحّح أخطاءك' : 'أحلّ في دفتري من دون النظر إلى الملخّص'}</div>
<div class="list">${P[g].map(([t, it, a], i) => `<div class="t${ans ? ' ans' : ''}"><div class="h"><em>${i + 1}</em>${t}</div><ol>${(ans ? a.map((x, k) => `${it[k].replace(/_+/g, '…')} → <b>${x}</b>`) : it).map(x => `<li>${x}</li>`).join('')}</ol></div>`).join('')}</div>
<div class="ft">${ans ? 'Well done!' : 'Answers will be sent later · بالتوفيق'}</div></div>`;

(async () => {
  for (const g of [4, 5, 6]) if (sum(EX[g].map(q => q[1])) !== 100) throw `grade ${g} total ${sum(EX[g].map(q => q[1]))}`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  const render = async (name, css, body, png) => {
    await p.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${BASE}${css}</style></head><body>${body}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(OUT, name + '.pdf'), width: '210mm', height: '297mm', printBackground: true });
    if (png) { const els = await p.$$('.pg'); for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(OUT, `${name}${els.length > 1 ? '-p' + (i + 1) : ''}.png`) }); }
  };
  for (const g of [4, 5, 6]) {
    await render(`english${g}-summary`, SUMCSS(g), sumPage(g), true);
    await render(`english${g}-practice`, SUMCSS(g), pracPage(g, false), true);
    await render(`english${g}-practice-ans`, SUMCSS(g), pracPage(g, true), true);
    await render(`english${g}-month2`, EXCSS, examPage(g), true);
    await render(`english${g}-key`, EXCSS, keyPage(g), false);
    const full = path.join(OUT, `${NAME[g]} - الإنكليزي - الملف الكامل.pdf`);
    execSync(`pdfunite ${['summary', 'practice', 'practice-ans', 'month2', 'key'].map(k => `english${g}-${k}.pdf`).join(' ')} "${full}"`, { cwd: OUT });
  }
  await b.close(); console.log('ok');
})();
