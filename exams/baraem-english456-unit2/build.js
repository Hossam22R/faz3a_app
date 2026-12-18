// English — Month 2 exam, Unit 2 (Sunday exam, based on Iraqi model papers) — grades 4, 5, 6 — Baraem Karbala
// Per grade: summary (2 pp), practice + answers, exam + model answers, and one full file.
// Run: node exams/baraem-english456-unit2/build.js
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

const only5 = ' <b>(5 only)</b>';
const EX = {
  4: [
    ['Read the passages', 20, passage('Iraq is a big country. It has high mountains and dry desert. It has big rivers. Iraq has big cities and small villages. In summer, the weather is very hot.')
      + part('A.', 'Write <b>Yes</b> or <b>No</b>:' + only5, 10, ol(['Iraq is a small country.', 'Iraq has big cities.', 'Iraq has small villages.', 'Iraq has high mountains.', 'Iraq has dry desert.', 'In summer, the weather is cold.'], 2))
      + passage('My name\'s Anna. I am 9. I am from Russia. I live with my mum and dad.')
      + part('B.', 'Write <b>Yes</b> or <b>No</b>:', 10, ol(['Her name is Anna.', 'She is from Iraq.', 'She is 9.', 'She is from Russia.', 'She lives with her mum and dad.'], 2))],
    ['Grammar', 20,
      part('A.', 'Choose the correct answer:' + only5, 10, ol([
        ch(`I go to school ${blank} bus.`, ['by', 'in']), ch(`Pedro and Alex ${blank} from Brazil.`, ['is', 'are']),
        ch(`I go to school ${blank} 8 o'clock.`, ['at', 'on']), ch(`${blank} are you from?`, ['Where', 'Whose']),
        ch(`My name ${blank} Lixin.`, ['is', 'are']), ch(`Iraq is ${blank} than the United States in the summer.`, ['hot', 'hotter'])], 2))
      + part('B.', 'Match the questions in list A with the answers in list B:' + only5, 10, match(
        ['What\'s the capital of England?', 'What language do you speak?', 'What\'s the weather like?', 'Where do you live?', 'How many pupils are in your school?', 'How do you go to school?'],
        ['It\'s cold and wet.', 'I go by bus.', 'There are 400 pupils.', 'It\'s London.', 'I live in Brazil.', 'English.']))],
    ['Vocabulary', 20,
      part('A.', 'Read and circle the odd one out:', 10, ol(['countries: Iraq – Baghdad – China – America', 'weather: hot – cold – mild – green', 'geography: science – river – village – desert', 'size: long – big – dry – small', 'school subjects: RE – China – Arabic – history']))
      + part('B.', 'Write the numbers in words:' + only5, 10, `<div class="wd">${['7', '8', '70', '400', '800', '1,000'].map(n => `<span>${n} = ${blank}</span>`).join('')}</div>`)],
    ['Words', 20,
      part('A.', 'Complete with: <b>river · mountains · England · desert · village</b>', 10, ol([`The Tigris is a long ${blank}.`, `Iraq has high ${blank}.`, `London is the capital of ${blank}.`, `The ${blank} is very hot and dry.`, `A ${blank} is small. A city is big.`]))
      + part('B.', 'Write the missing letters:' + only5, 10, `<div class="wd">${['fr_m', 'ab_ut', 'th_t', 's_y', 'Engl_nd', 'Ch_na'].map(n => `<span>${n}</span>`).join('')}</div>`)],
    ['Rewrite the sentences with capital letters', 20, ol(['my name is lixin. i\'m from china.', 'london is the capital of england.', 'i speak arabic and kurdish.', 'ali is from iraq.'])],
  ],
  5: [
    ['Read the passages', 20, passage('Butterflies are insects. They have four wings. Before you see a butterfly, it starts its life as an egg, and then it changes into a caterpillar. After that, the caterpillar slowly changes into a beautiful adult butterfly. Most caterpillars eat plants and most butterflies eat the nectar (like honey) from flowers.')
      + part('A.', 'Write <b>True</b> or <b>False</b>:' + only5, 10, ol(['Butterflies are insects.', 'They have two wings.', 'A butterfly starts its life as an egg.', 'The caterpillar changes into a bee.', 'Most caterpillars eat plants.', 'Most butterflies eat nectar from flowers.'], 2))
      + passage('Dolphins live in most seas around the world. Dolphins can live for a long time, more than 40 years. Dolphins are very intelligent and social animals. Social means that they live in groups with other dolphins, just like a family. Dolphins have their own language and like to speak to each other. Dolphins are very playful. People can swim with dolphins because they are usually friendly to humans.')
      + part('B.', 'Write <b>Yes</b> or <b>No</b>:' + only5, 10, ol(['Dolphins are very intelligent and social animals.', 'They can live for more than 40 years.', 'They live in groups, just like a family.', 'Dolphins can\'t speak to each other.', 'Dolphins are playful animals.', 'They are unfriendly to humans.'], 2))],
    ['Grammar', 20,
      part('A.', 'Choose the correct answer:' + only5, 10, ol([
        ch(`${blank} time is it?`, ['What', 'When']), ch(`Mr Hadi ${blank} breakfast at 7 o'clock.`, ['have', 'has']),
        ch(`He ${blank} the zoo at 8 o'clock.`, ['opens', 'open']), ch(`Does she cook ${blank} Sunday?`, ['at', 'on']),
        ch(`${blank} legs do ladybirds have?`, ['How many', 'How much']), ch(`Dolphins can ${blank}.`, ['swimming', 'swim'])], 2))
      + part('B.', 'Match the questions in list A with the answers in list B:' + only5, 10, match(
        ['What time is it?', 'Does she cook on Sunday?', 'When does she wash clothes?', 'What does she do on Tuesday?', 'What time do you get up?', 'How many legs do spiders have?'],
        ['She sees her friends.', 'They have eight legs.', 'It\'s twelve o\'clock.', 'I get up at 7 o\'clock.', 'Yes, she does.', 'On Wednesday.']))],
    ['Vocabulary', 20,
      part('A.', 'Complete with: <b>feeds · negative · greedy · finish · playful</b>', 10, ol([`Children ${blank} school at twelve thirty.`, `My little brother ate all my sweets. He is ${blank}.`, `A cat is a ${blank} animal.`, `Mr Hadi ${blank} the animals at eleven thirty.`, `"Dangerous" is a ${blank} adjective.`]))
      + part('B.', 'Match the animals with the adjectives:' + only5, 10, match(['A horse is', 'A shark is', 'A cat is', 'A panda is', 'A dog is', 'A monkey is'], ['lazy.', 'friendly.', 'fast.', 'intelligent.', 'playful.', 'dangerous.']))],
    ['Spelling', 20,
      part('A.', 'Write the missing letters:' + only5, 10, `<div class="wd">${['sh_rk', 'p_rrot', 'l_dybird', 'sn_ke', 'fr_g', 'col_ny'].map(n => `<span>${n}</span>`).join('')}</div>`)
      + part('B.', 'Match the verbs in list A with the words in list B:' + only5, 10, match(['clean', 'help', 'watch', 'cook', 'see', 'wash'], ['TV', 'clothes', 'friends', 'the house', 'dinner', 'with the homework']))],
    ['Time and punctuation', 20,
      part('A.', 'Write the time in words:' + only5, 10, `<div class="wd">${['7:00', '6:30', '11:15', '12:00', '7:30', '12:30'].map(n => `<span>${n} = ${blank}</span>`).join('')}</div>`)
      + part('B.', 'Rewrite the sentence with capital letters and punctuation:', 10, ol(['does she cook on sunday yes she does']))],
  ],
  6: [
    ['Read the passage', 20, passage('I\'m a doctor. I am a heart doctor (or surgeon). From Sunday to Thursday, I work in a hospital. I wear a uniform. I look after my patients, and try to make them better. I get up very early because I usually do operations in the mornings. Today is Saturday, and it\'s my weekend. I\'m not working in the hospital. I\'m spending time with my family. We are shopping in the mall. My daughter is buying a thick sweater. I\'m buying comfortable shoes for work.')
      + part('A.', 'Write <b>Yes</b> or <b>No</b>:' + only5, 10, ol(['A surgeon is a doctor who does operations.', 'She usually does operations in the mornings.', 'She wears a uniform at work.', 'Today she is shopping with friends.', 'She is shopping for a white coat for work.', 'Her daughter is buying a thick sweater.'], 1))
      + part('B.', 'From your book (History of paper), write <b>True</b> or <b>False</b>:' + only5, 10, ol(['The Ancient Egyptians didn\'t know how to make paper.', 'Only three things are made from paper.', 'Paper can be made from many different things.', 'Conserve means to look after.', 'Most paper is made from wood.', 'The Ancient Egyptians made the first paper from papyrus plants.'], 1))],
    ['Grammar', 20,
      part('A.', 'Choose the correct answer:' + only5, 10, ol([
        'Can I ' + ch('', ['help', 'helping']) + ' you?', 'I ' + ch('', ['shop', 'am shopping']) + ' for some comfortable shoes for work.',
        'Lots of boots are made of leather, ' + ch('', ['and', 'but']) + ' some are made of rubber.', 'I have ' + ch('', ['two', 'to']) + ' uncles.',
        'She is wearing a ' + ch('', ['white denim', 'denim white']) + ' jacket.', ch('', ['This', 'These']) + ' shirts are too small.'], 1))
      + part('B.', 'Match the questions in list A with the answers in list B:' + only5, 10, match(
        ['What is the jug made of?', 'What are the boots made of?', 'Can I help you?', 'What size are you?', 'What phone would you like?', 'Where is children\'s fashion?'],
        ['Size 40.', 'It\'s on the first floor.', 'It is made of glass.', 'I\'d like a foldable phone.', 'They are made of leather.', 'Yes, please.']))],
    ['Vocabulary', 20,
      part('A.', 'Complete with: <b>papyrus · clay · plant · cows · floor · money</b>' + only5, 10, ol([`The Ancient Egyptians made paper from ${blank}.`, `Cups and plates are made from ${blank}.`, `Cotton comes from a ${blank}.`, `Most leather comes from ${blank}.`, `Men's fashion is on the first ${blank}.`, `Some ${blank} is made from cotton mixed with other materials.`]))
      + part('B.', 'Where do I go? Choose from: <b>children\'s fashion · home cooking · café · men\'s fashion · IT and computing</b>', 10, ol(['I need a new dress and a coat for school.', 'I want to look for a saucepan.', 'I want to have an orange juice.', 'I want to buy a T-shirt.', 'My dad wants to buy a smartphone.']))],
    ['Spelling and punctuation', 20,
      part('A.', 'Fill in the blanks with the missing words:' + only5, 10, ol(['big × small ; plain × ' + blank, 'this, that ; these, ' + blank, 'play, playing ; shop, ' + blank, '1st floor, first floor ; 2nd, ' + blank, 'jug, glass ; towel, ' + blank, 'saucepan, metal ; boots, ' + blank], 2))
      + part('B.', 'Rewrite the sentence with capital letters and punctuation:', 10, ol(['can i help you yes please']))],
    ['Writing', 20, '<div class="pb">Write about <b>yourself and your family</b> (five sentences): your name, your age, your family, their jobs and what you like.</div>'],
  ],
};
const KEY = {
  4: ['A. 1) No 2) Yes 3) Yes 4) Yes 5) Yes 6) No (any five)<br>B. 1) Yes 2) No 3) Yes 4) Yes 5) Yes',
    'A. 1) by 2) are 3) at 4) Where 5) is 6) hotter<br>B. 1-d 2-f 3-a 4-e 5-c 6-b',
    'A. 1) Baghdad 2) green 3) science 4) dry 5) China<br>B. seven · eight · seventy · four hundred · eight hundred · one thousand',
    'A. 1) river 2) mountains 3) England 4) desert 5) village<br>B. from · about · that · say · England · China',
    '1) My name is Lixin. I\'m from China.<br>2) London is the capital of England.<br>3) I speak Arabic and Kurdish.<br>4) Ali is from Iraq. (5 marks each)'],
  5: ['A. 1) True 2) False 3) True 4) False 5) True 6) True (any five)<br>B. 1) Yes 2) Yes 3) Yes 4) No 5) Yes 6) No (any five)',
    'A. 1) What 2) has 3) opens 4) on 5) How many 6) swim<br>B. 1-c 2-e 3-f 4-a 5-d 6-b',
    'A. 1) finish 2) greedy 3) playful 4) feeds 5) negative<br>B. horse – fast (c) · shark – dangerous (f) · cat – playful (e) · panda – lazy (a) · dog – friendly (b) · monkey – intelligent (d)',
    'A. shark · parrot · ladybird · snake · frog · colony<br>B. clean the house (d) · help with the homework (f) · watch TV (a) · cook dinner (e) · see friends (c) · wash clothes (b)',
    'A. seven o\'clock · six thirty · eleven fifteen · twelve o\'clock · seven thirty · twelve thirty<br>B. Does she cook on Sunday? Yes, she does.'],
  6: ['A. 1) Yes 2) Yes 3) Yes 4) No 5) No 6) Yes (any five)<br>B. 1) False 2) False 3) True 4) True 5) True 6) True (any five)',
    'A. 1) help 2) am shopping 3) but 4) two 5) white denim 6) These<br>B. 1-c 2-e 3-f 4-a 5-d 6-b',
    'A. 1) papyrus 2) clay 3) plant 4) cows 5) floor 6) money<br>B. 1) children\'s fashion 2) home cooking 3) café 4) men\'s fashion 5) IT and computing',
    'A. 1) colourful 2) those 3) shopping 4) second floor 5) cotton 6) leather<br>B. Can I help you? Yes, please.',
    'Five correct sentences (4 marks each: meaning, grammar, spelling, punctuation).'],
};

// ───────── SUMMARIES ─────────
const box = (en, ar, body) => `<section class="bx"><h2><span>${en}</span><i dir="rtl">${ar}</i></h2>${body}</section>`;
const li = a => `<ul>${a.map(x => { const [e, t] = x.split('‖'); return `<li>${e}${t ? `<div class="tx" dir="rtl">${t}</div>` : ''}</li>`; }).join('')}</ul>`;
const t2 = (h, rows) => `<table class="st"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ar = t => `<span class="ar" dir="rtl">${t}</span>`;
const ex = t => `<span class="ex">${t}</span>`;

// كلّ سطر يتبعه معناه بالعربي بعد ‖ (لمساعدة أولياء الأمور)، والجداول فيها عمود «المعنى».
const S = {
  4: [
    box('Questions & answers', 'الأسئلة وأجوبتها', t2(['Question', 'Answer', 'المعنى'], [['Where are you from?', 'I\'m from Iraq.', 'من أين أنت؟ أنا من العراق.'], ['Where do you live?', 'I live in Brazil.', 'أين تسكن؟ أسكن في البرازيل.'], ['What language do you speak?', 'I speak Arabic.', 'ما لغتك؟ أتكلّم العربيّة.'], ['What\'s the capital of England?', 'It\'s London.', 'ما عاصمة إنكلترا؟ لندن.'], ['What\'s the capital of Iraq?', 'It\'s Baghdad.', 'ما عاصمة العراق؟ بغداد.'], ['What\'s the weather like?', 'It\'s cold and wet.', 'كيف الطقس؟ بارد وماطر.'], ['How many pupils are in your school?', 'There are 400 pupils.', 'كم تلميذاً في مدرستك؟ ٤٠٠ تلميذ.'], ['How do you go to school?', 'I go by bus.', 'كيف تذهب إلى المدرسة؟ بالحافلة.'], ['What\'s the number?', 'It\'s 300.', 'ما هذا العدد؟ إنّه ٣٠٠.']])),
    box('Grammar', 'القواعد', li([`<b>is</b> (one) / <b>are</b> (two or more): ${ex('My name is Lixin. Pedro and Alex are from Brazil.')}‖نستعمل is للمفرد و are للاثنين فأكثر: اسمي ليكسين. بيدرو وأليكس من البرازيل.`, `<b>by</b> bus · <b>at</b> 8 o'clock · <b>Where</b> are you from?‖بالحافلة · في الساعة الثامنة · من أين أنت؟`, `Compare: ${ex('Iraq is hotter than the United States in the summer.')}‖المقارنة: العراق أحرّ من الولايات المتّحدة في الصيف.`])),
    box('Word groups', 'مجموعات الكلمات', t2(['Group', 'Words', 'المعنى'], [['countries', 'Iraq, England, China, America, Brazil, Russia', 'دول: العراق، إنكلترا، الصين، أمريكا، البرازيل، روسيا'], ['weather', 'hot, cold, mild, rainy, wet, dry', 'طقس: حارّ، بارد، معتدل، ممطر، رطب، جافّ'], ['geography', 'river, mountain, desert, village, city', 'جغرافيا: نهر، جبل، صحراء، قرية، مدينة'], ['size', 'big, small, large, long', 'حجم: كبير، صغير، واسع، طويل'], ['school subjects', 'Maths, Science, English, Arabic, RE, history', 'مواد: رياضيّات، علوم، إنكليزي، عربي، دين، تاريخ'], ['languages', 'Arabic, Kurdish, English', 'لغات: العربيّة، الكرديّة، الإنكليزيّة']])),
    box('Numbers', 'الأعداد', li(['7 seven · 8 eight · 70 seventy · 300 three hundred · 400 four hundred · 600 six hundred · 700 seven hundred · 800 eight hundred · 1,000 one thousand‖سبعة · ثمانية · سبعون · ثلاثمئة · أربعمئة · ستّمئة · سبعمئة · ثمانمئة · ألف', `${ex('It\'s 10 × 100. → 1,000')} · ${ex('It\'s the days in a week. → 7')}‖إنّه ١٠ × ١٠٠ ← ألف · إنّه عدد أيّام الأسبوع ← سبعة`])),
    box('Capital letters', 'الحروف الكبيرة', li([`Names, countries, cities and languages start with a capital letter, and <b>I</b> is always capital.‖الأسماء والدول والمدن واللغات تبدأ بحرف كبير، وكلمة I (أنا) كبيرة دائماً.`, `${ex('my name is lixin. i\'m from china. → My name is Lixin. I\'m from China.')}‖اسمي ليكسين. أنا من الصين.`, `${ex('i speak arabic and kurdish. → I speak Arabic and Kurdish.')}‖أتكلّم العربيّة والكرديّة.`, `<b>Look, say, cover, write, check:</b> from · about · that · say‖انظر، قل، غطِّ، اكتب، تحقّق: من · عن · ذلك · يقول`])),
    box('Information file', 'ملفّ المعلومات', t2(['', 'Iraq', 'The United States'], [['summer · الصيف', '40°C', '27°C'], ['winter · الشتاء', '24°C', '11°C'], ['population in the capital city · سكّان العاصمة', '7.7 million', '700,000']])),
  ],
  5: [
    box('Reading: Butterflies', 'قطعة الفراشات', li([`Butterflies are insects. They have <b>four wings</b>. egg → caterpillar → adult butterfly.‖الفراشات حشرات لها أربعة أجنحة. بيضة ← يرقة ← فراشة بالغة.`, `Most caterpillars eat <b>plants</b>. Most butterflies eat <b>nectar</b> (like honey) from flowers.‖معظم اليرقات تأكل النباتات، ومعظم الفراشات تأكل الرحيق (مثل العسل) من الأزهار.`])),
    box('Reading: Dolphins', 'قطعة الدلافين', li([`Dolphins live in most seas. They can live <b>more than 40 years</b>.‖تعيش الدلافين في معظم البحار، وقد تعيش أكثر من ٤٠ سنة.`, `They are <b>intelligent</b> and <b>social</b> (they live in groups, like a family). They have their own language. They are <b>playful</b> and usually <b>friendly</b> to humans.‖هي ذكيّة واجتماعيّة تعيش في مجموعات كالعائلة، ولها لغتها الخاصّة، مرحة وودودة مع البشر عادةً.`])),
    box('Present simple', 'المضارع البسيط', li([`He / She / Mr Hadi + verb + <b>s</b>: ${ex('Mr Hadi gets up at six thirty. He opens the zoo at 8 o\'clock. He has breakfast at 7 o\'clock.')}‖مع هو وهي نضيف s: يستيقظ السيّد هادي في السادسة والنصف، ويفتح حديقة الحيوان في الثامنة، ويفطر في السابعة.`, `I / You / They + verb: ${ex('I get up at 7 o\'clock. I have breakfast.')}‖مع أنا وأنت وهم بلا s: أستيقظ في السابعة وأتناول الفطور.`,
      `<b>Does</b> she…? ${ex('Does she cook on Sunday? Yes, she does.')} · <b>Do</b> you…? ${ex('What time do you get up?')}‖هل تطبخ يوم الأحد؟ نعم. · متى تستيقظ؟`, `<b>can</b> + verb: ${ex('Dolphins can swim.')} · <b>Let's</b> + verb: ${ex('Let\'s play a game.')}‖الدلافين تستطيع السباحة · هيّا نلعب لعبة.`,
      `<b>is</b> / <b>has</b> (one): ${ex('A horse is fast. It has small eyes.')} · <b>are</b> (many): ${ex('Some ants are dangerous.')}‖الحصان سريع وعيناه صغيرتان (للمفرد) · بعض النمل خطير (للجمع).`])),
    box('Questions & answers', 'الأسئلة وأجوبتها', t2(['Question', 'Answer', 'المعنى'], [['What time is it?', 'It\'s twelve o\'clock.', 'كم الساعة؟ الثانية عشرة.'], ['When does she wash clothes?', 'On Wednesday.', 'متى تغسل الملابس؟ يوم الأربعاء.'], ['What does she do on Tuesday?', 'She sees her friends.', 'ماذا تفعل يوم الثلاثاء؟ ترى صديقاتها.'], ['How many legs do ladybirds have?', 'They have six legs.', 'كم رجلاً للدعسوقة؟ ستّ أرجل.'], ['How many legs do spiders have?', 'They have eight legs.', 'كم رجلاً للعنكبوت؟ ثماني أرجل.'], ['Are all spiders dangerous?', 'No, they aren\'t.', 'هل كلّ العناكب خطيرة؟ لا.'], ['Where do bees get nectar from?', 'From flowers.', 'من أين يأخذ النحل الرحيق؟ من الأزهار، ويصنع منه العسل.'], ['What do horses eat?', 'They eat grass.', 'ماذا تأكل الخيول؟ تأكل العشب.']])),
    box('Adjectives · Verbs', 'الصفات والأفعال', li([`horse – fast · shark – dangerous · cat – playful · panda – lazy · dog – friendly · monkey – intelligent‖الحصان سريع · القرش خطير · القطّة مرحة · الباندا كسول · الكلب ودود · القرد ذكيّ`, `greedy · "dangerous" is a negative adjective‖طمّاع · كلمة dangerous (خطير) صفة سلبيّة`, `clean the house · help with the homework · watch TV · cook dinner · see friends · wash clothes · feed the animals · finish school‖ينظّف البيت · يساعد في الواجب · يشاهد التلفاز · يطبخ العشاء · يرى الأصدقاء · يغسل الملابس · يطعم الحيوانات · ينتهي الدوام`])),
    box('Spelling', 'الإملاء', li(['shark · parrot · ladybird · snake · frog · hen · bee · flies · dove · colony · lazy · playful · intelligent · dangerous‖قرش · ببغاء · دعسوقة · أفعى · ضفدع · دجاجة · نحلة · ذباب · حمامة · مستعمرة · كسول · مرح · ذكيّ · خطير', `7:00 seven o'clock · 6:30 six thirty · 11:15 eleven fifteen · 12:30 twelve thirty‖السابعة تماماً · السادسة والنصف · الحادية عشرة وربع · الثانية عشرة والنصف`])),
  ],
  6: [
    box('It\'s made of', 'المواد', li([`glass jug · leather boots · woollen sweater · cotton T-shirt · denim jeans · wooden spoon · metal saucepan · rubber rain boots‖إبريق زجاجي · جزمة جلديّة · كنزة صوف · قميص قطني · بنطلون جينز · ملعقة خشبيّة · قدر معدني · جزمة مطر مطّاطيّة`, `<b>is</b> (one) / <b>are</b> (jeans, shoes, boots, gloves, trousers, trainers): ${ex('A T-shirt is made of cotton. Keys are made of metal. Jeans are made of denim.')}‖نستعمل is للمفرد و are للجمع: القميص من القطن، والمفاتيح من المعدن، والجينز من الدنيم.`,
      `${ex('What is the jug made of? It is made of glass.')} · ${ex('What are the boots made of? They are made of leather.')}‖ممّ صُنع الإبريق؟ من الزجاج · ممّ صُنعت الجزمة؟ من الجلد.`])),
    box('comes from / made from', 'الطبيعة والصناعة', li([`<b>comes from</b> (nature): ${ex('Cotton comes from a plant. Wood comes from trees. Rubber comes from a tree. Wool comes from sheep, goats and rabbits. Most leather comes from cows.')}‖يأتي من الطبيعة: القطن من نبات، والخشب من الأشجار، والمطّاط من شجرة، والصوف من الأغنام والماعز والأرانب، ومعظم الجلد من الأبقار.`, `<b>is / are made from</b> (people make it): ${ex('Paper is made from wood. Cups and plates are made from clay.')}‖يصنعه الإنسان: الورق من الخشب، والأكواب والصحون من الطين.`, `Questions: ${ex('Does rubber come from a tree? Is paper made from wood?')}‖هل يأتي المطّاط من شجرة؟ هل الورق مصنوع من الخشب؟`])),
    box('Grammar', 'القواعد', li([`Order: size + colour + material + noun: ${ex('a big green leather sofa · a white denim jacket · colourful cotton towels')}‖الترتيب: الحجم ثمّ اللون ثمّ المادّة ثمّ الاسم: أريكة جلديّة خضراء كبيرة · سترة جينز بيضاء · مناشف قطنيّة ملوّنة`, `<b>This / That</b> + is (one) · <b>These / Those</b> + are (many): ${ex('These shirts are too small. That is a very nice dress.')}‖هذا وذلك للمفرد · هؤلاء وأولئك للجمع: هذه القمصان صغيرة جدّاً. ذلك فستان جميل جدّاً.`,
      `<b>to</b> + place / verb · <b>too</b> + adjective · <b>two</b> + plural: ${ex('I\'m going to school. This computer is too expensive. I have two uncles.')}‖إلى · جدّاً · اثنان: أنا ذاهب إلى المدرسة. هذا الحاسوب غالٍ جدّاً. لديّ عمّان.`, `<b>and</b> (same idea) · <b>but</b> (opposite): ${ex('I speak English, but I can\'t speak French.')}‖نستعمل and للإضافة و but للمعاكسة: أتكلّم الإنكليزيّة لكنّي لا أتكلّم الفرنسيّة.`,
      `Present simple (usually, often) / continuous (now, today): ${ex('I often work for many hours. I am shopping for some comfortable shoes.')}‖المضارع البسيط مع عادةً وغالباً، والمستمرّ مع الآن واليوم: غالباً أعمل ساعات طويلة. أنا أتسوّق لشراء حذاء مريح.`, `+ing: shop → shopping · get → getting · come → coming · take → taking · play → playing‖إضافة ing للفعل مع الانتباه لتضعيف الحرف أو حذف e`])),
    box('At the mall · Can I help you?', 'في المول', li([`ground floor: play area · first floor: children's fashion, men's fashion · home cooking · café · IT and computing · women's fashion‖الطابق الأرضي: منطقة اللعب · الطابق الأوّل: أزياء الأطفال والرجال · أدوات الطبخ · المقهى · الحاسوب والتقنية · أزياء النساء`, `${ex('Can I help you? Yes, please.')} · ${ex('What size are you? Size 40.')} · ${ex('What phone would you like? I\'d like a foldable phone.')}‖هل أساعدك؟ نعم من فضلك · ما مقاسك؟ ٤٠ · أيّ هاتف تريد؟ أريد هاتفاً قابلاً للطيّ.`, `1st first · 2nd second · 3rd third · 4th fourth‖الأوّل · الثاني · الثالث · الرابع`])),
    box('Opposites', 'المتضادّات', li([`hard × soft · plain × colourful · cheap × expensive · thick × thin · long × short · small × big‖صلب × ناعم · سادة × ملوّن · رخيص × غالٍ · سميك × رقيق · طويل × قصير · صغير × كبير`])),
    box('Reading', 'القطع', li([`<b>A doctor\'s blog:</b> a heart doctor (surgeon); from Sunday to Thursday she works in a hospital; she wears a uniform; she does operations in the mornings; on Saturday she is shopping in the mall with her family.‖مدوّنة طبيبة: جرّاحة قلب، تعمل في المستشفى من الأحد إلى الخميس، ترتدي زيّاً، تُجري العمليّات صباحاً، ويوم السبت تتسوّق في المول مع عائلتها.`, `<b>History of paper:</b> the Ancient Egyptians made the first paper from papyrus; paper can be made from many different things; most paper is made from wood; conserve = look after.‖تاريخ الورق: صنع المصريّون القدماء أوّل ورق من البردي، ويُصنع الورق من أشياء كثيرة، ومعظمه من الخشب، وconserve تعني يحافظ على.`])),
    box('Writing model', 'نموذج الكتابة', li([`${ex('My name is Ali. I\'m 12 years old. I live in Karbala with my family. My father is a teacher and my mother is a nurse. I have two brothers and one sister. I love my family.')}‖اسمي علي، عمري ١٢ سنة، أسكن في كربلاء مع عائلتي. أبي معلّم وأمّي ممرّضة. لديّ أخوان وأخت واحدة. أحبّ عائلتي.`])),
  ],
};

const P = {
  4: [['Choose is / are:', [`China ${blank} a big country.`, `Sara and Huda ${blank} from Iraq.`, `London ${blank} the capital of England.`], ['is', 'are', 'is']],
    ['Write the capital:', ['Iraq → ____', 'England → ____'], ['Baghdad', 'London']],
    ['Write in words:', ['300 = ____', '600 = ____', '700 = ____'], ['three hundred', 'six hundred', 'seven hundred']],
    ['Add a word to each group:', ['countries: Iraq, England, ____', 'weather: hot, cold, ____', 'geography: river, mountain, ____'], ['China', 'rainy', 'desert']],
    ['Rewrite correctly:', ['i\'m razan. i\'m from iraq.', 'i live in america, and i speak english.'], ['I\'m Razan. I\'m from Iraq.', 'I live in America, and I speak English.']]],
  5: [['Choose the correct answer:', ['I get up (at / on) 7 o\'clock.', 'I am going home now (on / by) bus.', 'Let\'s (play / plays) a game.', 'She sees (his / her) friends on Tuesday.'], ['at', 'by', 'play', 'her']],
    ['Choose the correct answer:', ['A horse (is / are) fast.', 'It (has / have) small eyes.', 'The horse (eat / eats) grass.', 'Some ants (is / are) dangerous.'], ['is', 'has', 'eats', 'are']],
    ['Choose the correct answer:', ['(This / These) are very small.', 'Butterflies are insects. (It / They) are beautiful.', 'Most ants live together (in / on) a colony.'], ['These', 'They', 'in']],
    ['Answer:', ['Where do bees get nectar from?', 'What food do bees make from nectar?', 'What sound do bees make?'], ['From flowers.', 'They make honey.', 'A buzz, buzz sound.']],
    ['Rewrite correctly:', ['what time do you get up', 'mr hadi opens the zoo at eight oclock'], ['What time do you get up?', 'Mr Hadi opens the zoo at eight o\'clock.']]],
  6: [['Circle the correct tense:', ['I (work / am working) with a small team of other doctors and nurses.', 'My daughter (buys / is buying) a thick sweater.', 'When I feel tired, I (read / am reading) or watch TV.'], ['work', 'is buying', 'read']],
    ['Write and or but:', ['I have a brother, ____ I don\'t have a sister.', 'Mariam speaks English ____ she speaks French, too.', 'The TV is on, ____ we\'re not watching it.'], ['but', 'and', 'but']],
    ['Change into questions:', ['Rubber comes from a tree.', 'Paper is usually made from cotton.'], ['Does rubber come from a tree?', 'Is paper usually made from cotton?']],
    ['comes from or is / are made of:', [`Wool ${blank} sheep.`, `Shoes ${blank} leather.`, `Oil ${blank} the ground.`], ['comes from', 'are made of', 'comes from']],
    ['Put in order:', ['I bought a (metal big black / big black metal) watch.', 'There are (small black woollen / woollen black small) gloves.'], ['big black metal', 'small black woollen']],
    ['Rewrite correctly:', ['mum can we make a pizza', 'hi ammar are you ok'], ['Mum, can we make a pizza?', 'Hi, Ammar. Are you OK?']]],
};

// ───────── MOCK EXAM (نموذج أسئلة متكامل للمراجعة في البيت · أسئلة مختلفة عن الامتحان) ─────────
const MOCK = {
  4: [
    ['Read the passages', 20, passage('My name\'s Huda. I\'m from Iraq. I live in a small village with my family. I go to school by bus. In winter, the weather is cold.')
      + part('A.', 'Write <b>Yes</b> or <b>No</b>:', 10, ol(['Huda is from Iraq.', 'She lives in a big city.', 'She lives with her family.', 'She goes to school by car.', 'In winter, the weather is cold.'], 2))
      + passage('England is a country. London is the capital of England. In England, the weather is often cold and wet. England has big cities and small villages.')
      + part('B.', 'Write <b>Yes</b> or <b>No</b>:', 10, ol(['England is a country.', 'Baghdad is the capital of England.', 'The weather is often hot and dry.', 'England has big cities.', 'England has small villages.'], 2))],
    ['Grammar', 20,
      part('A.', 'Choose the correct answer:', 10, ol([
        ch(`Sara and Huda ${blank} from Iraq.`, ['is', 'are']), ch(`I go to school ${blank} car.`, ['by', 'at']),
        ch(`School starts ${blank} 8 o'clock.`, ['at', 'by']), ch(`${blank} do you live?`, ['Where', 'Whose']),
        ch(`Iraq is ${blank} than England in the summer.`, ['hot', 'hotter'])], 2))
      + part('B.', 'Match the questions in list A with the answers in list B:', 10, match(
        ['Where are you from?', 'What\'s the capital of Iraq?', 'Where do you live?', 'What language do you speak?', 'How do you go to school?'],
        ['I live in Karbala.', 'I go by car.', 'I\'m from Iraq.', 'I speak Arabic.', 'It\'s Baghdad.']))],
    ['Vocabulary', 20,
      part('A.', 'Read and circle the odd one out:', 10, ol(['countries: England – Brazil – London – Russia', 'weather: rainy – wet – dry – village', 'geography: mountain – river – desert – Maths', 'size: big – small – long – cold', 'school subjects: English – Science – Arabic – Iraq']))
      + part('B.', 'Write the numbers in words:', 10, `<div class="wd">${['300', '600', '700', '70', '1,000'].map(n => `<span>${n} = ${blank}</span>`).join('')}</div>`)],
    ['Words', 20,
      part('A.', 'Complete with: <b>capital · hot · Arabic · river · village</b>', 10, ol([`Baghdad is the ${blank} of Iraq.`, `In summer, Iraq is very ${blank}.`, `I speak ${blank}.`, `The Euphrates is a long ${blank}.`, `My grandfather lives in a small ${blank}.`]))
      + part('B.', 'Write the missing letters:', 10, `<div class="wd">${['c_ty', 'r_ver', 'd_sert', 'm_untain', 'Engl_sh'].map(n => `<span>${n}</span>`).join('')}</div>`)],
    ['Rewrite the sentences with capital letters', 20, ol(['my name is ali. i\'m from iraq.', 'baghdad is the capital of iraq.', 'i live in karbala.', 'pedro and alex are from brazil.'])],
  ],
  5: [
    ['Read the passages', 20, passage('Bees are insects. They have six legs and four wings. Bees get nectar from flowers, and they make honey from nectar. Bees live together in a colony. They make a buzz, buzz sound.')
      + part('A.', 'Write <b>True</b> or <b>False</b>:' + only5, 10, ol(['Bees are insects.', 'Bees have eight legs.', 'Bees get nectar from flowers.', 'Bees make honey from nectar.', 'Bees live alone.', 'Bees make a buzz, buzz sound.'], 2))
      + passage('Mr Hadi works at the zoo. He gets up at six thirty. He has breakfast at 7 o\'clock. He opens the zoo at 8 o\'clock. He feeds the animals at eleven thirty.')
      + part('B.', 'Write <b>Yes</b> or <b>No</b>:', 10, ol(['Mr Hadi works at a school.', 'He gets up at six thirty.', 'He has breakfast at 8 o\'clock.', 'He opens the zoo at 8 o\'clock.', 'He feeds the animals at eleven thirty.'], 2))],
    ['Grammar', 20,
      part('A.', 'Choose the correct answer:' + only5, 10, ol([
        ch(`${blank} she wash clothes on Monday?`, ['Do', 'Does']), ch(`I get up ${blank} seven o'clock.`, ['at', 'on']),
        ch(`A cat ${blank} playful.`, ['is', 'are']), ch(`Spiders ${blank} eight legs.`, ['have', 'has']),
        ch(`Let's ${blank} TV.`, ['watch', 'watches']), ch(`Monkeys can ${blank}.`, ['climb', 'climbing'])], 2))
      + part('B.', 'Match the questions in list A with the answers in list B:', 10, match(
        ['When does Mr Hadi open the zoo?', 'What time is it?', 'How many legs do ladybirds have?', 'What does she do on Monday?', 'Are all spiders dangerous?'],
        ['It\'s six thirty.', 'No, they aren\'t.', 'At 8 o\'clock.', 'She cleans the house.', 'They have six legs.']))],
    ['Vocabulary', 20,
      part('A.', 'Complete with: <b>intelligent · lazy · colony · nectar · friendly</b>', 10, ol([`A monkey is ${blank}.`, `A panda is ${blank}.`, `Ants live together in a ${blank}.`, `Butterflies eat ${blank} from flowers.`, `A dog is ${blank} to people.`]))
      + part('B.', 'Match the verbs in list A with the words in list B:', 10, match(['feed', 'finish', 'have', 'get', 'watch'], ['up', 'school', 'TV', 'the animals', 'breakfast']))],
    ['Spelling', 20,
      part('A.', 'Write the missing letters:' + only5, 10, `<div class="wd">${['b_e', 'd_ve', 'h_n', 'sp_der', 'butt_rfly', 'f_ies'].map(n => `<span>${n}</span>`).join('')}</div>`)
      + part('B.', 'Put the words in order to make sentences:', 10, ol(['up / I / get / at 7 o\'clock', 'the zoo / opens / Mr Hadi', 'can / dolphins / swim', 'has / a horse / small eyes', 'on Sunday / cooks / she']))],
    ['Time and punctuation', 20,
      part('A.', 'Write the time in words:' + only5, 10, `<div class="wd">${['8:00', '9:30', '10:15', '1:00', '5:30', '11:30'].map(n => `<span>${n} = ${blank}</span>`).join('')}</div>`)
      + part('B.', 'Rewrite the sentence with capital letters and punctuation:', 10, ol(['when does mr hadi feed the animals']))],
  ],
  6: [
    ['Read the passage', 20, passage('My name is Zainab. Today is Friday, and I\'m at the mall with my mum. We are in home cooking. Mum is buying a metal saucepan and a glass jug. Then we are going to children\'s fashion on the first floor. I\'m buying a white cotton T-shirt and woollen gloves for winter. My shoes are made of leather.')
      + part('A.', 'Write <b>Yes</b> or <b>No</b>:' + only5, 10, ol(['Zainab is at the mall with her dad.', 'Mum is buying a metal saucepan.', 'The jug is made of glass.', 'Children\'s fashion is on the first floor.', 'Zainab is buying a woollen T-shirt.', 'Her shoes are made of leather.'], 1))
      + passage('Wool comes from sheep, goats and rabbits. Cotton comes from a plant. Rubber comes from a tree. Paper is made from wood. Cups and plates are made from clay.')
      + part('B.', 'Write <b>True</b> or <b>False</b>:', 10, ol(['Wool comes from sheep.', 'Cotton comes from cows.', 'Rubber comes from a tree.', 'Paper is made from glass.', 'Cups and plates are made from clay.'], 1))],
    ['Grammar', 20,
      part('A.', 'Choose the correct answer:', 10, ol([
        ch('', ['This', 'These']) + ' jug is made of glass.', 'This computer is ' + ch('', ['to', 'too']) + ' expensive.',
        'Look! Mum ' + ch('', ['buys', 'is buying']) + ' a saucepan now.', 'I like jeans, ' + ch('', ['and', 'but']) + ' I don\'t like shorts.',
        'We have a ' + ch('', ['green big leather', 'big green leather']) + ' sofa.'], 1))
      + part('B.', 'Match the questions in list A with the answers in list B:', 10, match(
        ['What is the spoon made of?', 'What are the rain boots made of?', 'Where does cotton come from?', 'Where is the play area?', 'What size are you?'],
        ['It comes from a plant.', 'Size 38.', 'It is made of wood.', 'It\'s on the ground floor.', 'They are made of rubber.']))],
    ['Vocabulary', 20,
      part('A.', 'Complete with: <b>sheep · wood · denim · glass · rubber · clay</b>' + only5, 10, ol([`Jeans are made of ${blank}.`, `Wool comes from ${blank}.`, `Paper is made from ${blank}.`, `This jug is made of ${blank}.`, `Rain boots are made of ${blank}.`, `Cups and plates are made from ${blank}.`]))
      + part('B.', 'Write the opposite:', 10, `<div class="wd">${['hard ×', 'cheap ×', 'thick ×', 'long ×', 'plain ×'].map(n => `<span>${n} ${blank}</span>`).join('')}</div>`)],
    ['Spelling and punctuation', 20,
      part('A.', 'Fill in the blanks with the missing words:' + only5, 10, ol(['get, getting ; come, ' + blank, 'play, playing ; take, ' + blank, 'spoon, wood ; saucepan, ' + blank, 'jeans, denim ; T-shirt, ' + blank, 'that, those ; this, ' + blank, 'thin × thick ; small × ' + blank], 2))
      + part('B.', 'Rewrite the sentence with capital letters and punctuation:', 10, ol(['what size are you size 40']))],
    ['Writing', 20, '<div class="pb">Write five sentences about <b>your clothes</b>: what you are wearing today, the colours, and what they are made of.</div>'],
  ],
};
const MOCKKEY = {
  4: ['A. 1) Yes 2) No 3) Yes 4) No 5) Yes<br>B. 1) Yes 2) No 3) No 4) Yes 5) Yes',
    'A. 1) are 2) by 3) at 4) Where 5) hotter<br>B. 1-c 2-e 3-a 4-d 5-b',
    'A. 1) London 2) village 3) Maths 4) cold 5) Iraq<br>B. three hundred · six hundred · seven hundred · seventy · one thousand',
    'A. 1) capital 2) hot 3) Arabic 4) river 5) village<br>B. city · river · desert · mountain · English',
    '1) My name is Ali. I\'m from Iraq.<br>2) Baghdad is the capital of Iraq.<br>3) I live in Karbala.<br>4) Pedro and Alex are from Brazil. (5 marks each)'],
  5: ['A. 1) True 2) False 3) True 4) True 5) False 6) True (any five)<br>B. 1) No 2) Yes 3) No 4) Yes 5) Yes',
    'A. 1) Does 2) at 3) is 4) have 5) watch 6) climb (any five)<br>B. 1-c 2-a 3-e 4-d 5-b',
    'A. 1) intelligent 2) lazy 3) colony 4) nectar 5) friendly<br>B. feed the animals (d) · finish school (b) · have breakfast (e) · get up (a) · watch TV (c)',
    'A. bee · dove · hen · spider · butterfly · flies (any five)<br>B. I get up at 7 o\'clock. · Mr Hadi opens the zoo. · Dolphins can swim. · A horse has small eyes. · She cooks on Sunday.',
    'A. eight o\'clock · nine thirty · ten fifteen · one o\'clock · five thirty · eleven thirty (any five)<br>B. When does Mr Hadi feed the animals?'],
  6: ['A. 1) No 2) Yes 3) Yes 4) Yes 5) No 6) Yes (any five)<br>B. 1) True 2) False 3) True 4) False 5) True',
    'A. 1) This 2) too 3) is buying 4) but 5) big green leather<br>B. 1-c 2-e 3-a 4-d 5-b',
    'A. 1) denim 2) sheep 3) wood 4) glass 5) rubber 6) clay (any five)<br>B. soft · expensive · thin · short · colourful',
    'A. 1) coming 2) taking 3) metal 4) cotton 5) these 6) big (any five)<br>B. What size are you? Size 40.',
    'Five correct sentences (4 marks each: meaning, grammar, spelling, punctuation). Example: I am wearing a blue cotton T-shirt. My jeans are made of denim.'],
};

// ───────── PAGES ─────────
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Fredoka:wght@500;600;700&display=swap');`;
const BASE = `${FONTS}@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Cairo;color:#1f2937;direction:ltr}
.ar{font-family:Cairo;font-weight:700;color:#64748b;font-size:.92em}
.pg{width:210mm;min-height:297mm;padding:9mm 11mm;display:flex;flex-direction:column;break-after:page}
.pg:last-child{break-after:auto}
.by{margin-top:auto;padding-top:1.5mm;text-align:center;font-family:Cairo;font-size:6.5pt;font-weight:600;color:#9ca3af;direction:rtl}`;
const BY = '<div class="by">إعداد: حسام الجنابي – مدير المدرسة</div>';

const EXCSS = `
.hd{direction:rtl;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border:.6mm solid #000;border-radius:3mm;padding:2.5mm 5mm;font-size:11pt;font-weight:700;line-height:1.6;color:#000}
.hd .c{text-align:center}.hd .c b{display:block;font-size:16pt;font-weight:900;line-height:1.3}.hd .l{text-align:left}
.note{text-align:center;font-size:10.5pt;font-weight:700;border-bottom:.4mm solid #000;padding:1.5mm 0;color:#000}
.q{border:.4mm solid #000;border-radius:2.5mm;padding:2mm 4mm;margin-top:2.4mm;color:#000}.pt,.ps,.qh{break-inside:avoid}.qh{break-after:avoid}
.qh{display:flex;align-items:center;gap:3mm;font-size:12.5pt;font-weight:800}
.qn{border:.45mm solid #000;border-radius:2mm;padding:0 2.5mm;font-weight:900}
.qt{flex:1}.qm{font-size:10pt;font-weight:700;border:.3mm dashed #000;border-radius:1.5mm;padding:0 2mm;white-space:nowrap}
.ps{margin:1.2mm 0;padding:1.2mm 3mm;border-left:1mm solid #000;background:#f3f4f6;font-size:11.5pt;font-weight:600;line-height:1.62}
.pt{display:flex;gap:2mm;margin-top:1mm;font-size:12pt;font-weight:600;line-height:1.8}.pl{flex:none}.pb{flex:1;font-size:12pt;font-weight:600;line-height:1.8}
.pm{font-size:10pt;font-weight:700}
.ol{margin:.3mm 0 0 6mm;display:grid;gap:0 8mm;font-size:11.5pt;font-weight:600;line-height:1.68}.ol.c2{grid-template-columns:1fr 1fr}
.op{font-weight:800;white-space:nowrap}
.mt{display:grid;grid-template-columns:1fr 1fr;gap:6mm;font-size:11.5pt;font-weight:600;line-height:1.68;margin-top:.5mm}
.wd{display:grid;grid-template-columns:repeat(3,1fr);gap:0 6mm;font-size:12pt;font-weight:700;line-height:1.75}
.tb{border-collapse:collapse;width:60%;margin:1.5mm auto 0;text-align:center;font-size:12pt}.tb th,.tb td{border:.35mm solid #000;padding:.4mm 2mm}.tb th{background:#eee}
.end{text-align:center;font-size:11pt;font-weight:700;margin-top:3mm;border-top:.4mm solid #000;padding-top:2mm;color:#000}
.k{display:flex;gap:3mm;border:.4mm solid #000;border-radius:2.5mm;padding:2mm 4mm;margin-top:2.4mm;font-size:11.5pt;font-weight:600;line-height:1.8;color:#000;break-inside:avoid}.k b{flex:none;font-weight:900}
.sig{direction:rtl;display:flex;justify-content:space-between;margin-top:3mm;font-size:10.5pt;font-weight:700;border-top:.4mm solid #000;padding-top:2mm}`;
const header = (g, title) => `<div class="hd"><div>إدارة ابتدائيّة<br>براعم كربلاء الأهليّة</div><div class="c"><b>${title}</b>للعام الدراسي 2026 – 2027</div><div class="l">المادة: اللغة الإنكليزيّة<br>الصف: ${NAME[g]} الابتدائي</div></div>`;
const examPage = (g, data = EX[g], title = 'امتحان الشهر الثاني · الوحدة الثانية', note = 'Answer the following questions on the answer sheet.') => `<div class="pg">${header(g, title)}<div class="note">${note}</div>
${data.map(([t, m, b], i) => `<section class="q"><div class="qh"><span class="qn">Q${i + 1}</span><span class="qt">${t}</span><span class="qm">${m} marks</span></div>${b}</section>`).join('')}
<div class="end">Good luck!</div>${BY}</div>`;
const keyPage = (g, data = EX[g], key = KEY[g], title = 'الإجابة النموذجيّة') => `<div class="pg">${header(g, title)}${key.map((k, i) => `<div class="k"><b>Q${i + 1} (${data[i][1]})</b><div>${k}</div></div>`).join('')}
<div class="sig"><span>المجموع: ١٠٠ درجة</span><span>توقيع المعلّم: ..................</span><span>توقيع المدقّق: ..................</span></div>${BY}</div>`;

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
.tx{font-size:10pt;font-weight:600;color:#475569;line-height:1.55;text-align:right}
.st td:nth-child(3){direction:rtl;text-align:right;font-size:10pt;color:#475569}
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
const sumPage = g => `<div class="pg">${top(g, 'English Summary', `Unit 2 · ${EN[g]} · ملخّص الإنكليزي · الصف ${NAME[g]}`)}${S[g].join('')}<div class="ft">Revise with your English book · بالتوفيق</div>${BY}</div>`;
const pracPage = (g, ans) => `<div class="pg">${top(g, ans ? 'Practice — Answers' : 'Practice Sheet', `Unit 2 · ${EN[g]} · ${ans ? 'حلول ورقة التدريب' : 'ورقة تدريب'} · الصف ${NAME[g]}`)}
<div class="tip">${ans ? 'قارن إجاباتك وصحّح أخطاءك' : 'أحلّ في دفتري من دون النظر إلى الملخّص'}</div>
<div class="list">${P[g].map(([t, it, a], i) => `<div class="t${ans ? ' ans' : ''}"><div class="h"><em>${i + 1}</em>${t}</div><ol>${(ans ? a.map((x, k) => `${it[k].replace(/_+/g, '…')} → <b>${x}</b>`) : it).map(x => `<li>${x}</li>`).join('')}</ol></div>`).join('')}</div>
<div class="ft">${ans ? 'Well done!' : 'Answers will be sent later · بالتوفيق'}</div>${BY}</div>`;

(async () => {
  for (const g of [4, 5, 6]) if (sum(MOCK[g].map(q => q[1])) !== 100) throw `mock ${g}`;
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
    await render(`english${g}-mock`, EXCSS, examPage(g, MOCK[g], 'نموذج أسئلة للمراجعة · الوحدة الثانية', 'Practice at home: answer in your notebook, then check the answers.'), false);
    await render(`english${g}-mock-ans`, EXCSS, keyPage(g, MOCK[g], MOCKKEY[g], 'حلول نموذج المراجعة'), false);
    const full = path.join(OUT, `${NAME[g]} - الإنكليزي - الملف الكامل.pdf`);
    execSync(`pdfunite ${['summary', 'practice', 'practice-ans', 'month2', 'key'].map(k => `english${g}-${k}.pdf`).join(' ')} "${full}"`, { cwd: OUT });
  }
  await b.close(); console.log('ok');
})();
