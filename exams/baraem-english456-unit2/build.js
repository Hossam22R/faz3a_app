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
    ['Read the passage', 20, passage('My name is Rami. I\'m ten. I\'m from Iraq and I live in Karbala. I speak Arabic. Iraq is a big country. It has two big rivers, the Tigris and the Euphrates. It has high mountains and a big desert. Iraq has big cities and small villages. In summer, the weather is very hot. In winter, it is cold and rainy.')
      + part('A.', 'Write <b>Yes</b> or <b>No</b>:' + only5, 10, ol(['Rami is from England.', 'Rami lives in Karbala.', 'Iraq is a small country.', 'Iraq has two big rivers.', 'Iraq has high mountains.', 'In summer, the weather is cold.'], 2))
      + part('B.', 'Answer the questions:', 10, ol(['What language does Rami speak?', 'What is the weather like in winter?']))],
    ['Grammar', 20,
      part('A.', 'Choose the correct answer:' + only5, 10, ol([
        ch(`I go to school ${blank} bus.`, ['by', 'in']), ch(`Pedro and Alex ${blank} from Brazil.`, ['is', 'are']),
        ch(`${blank} is your birthday?`, ['What', 'When']), ch(`School starts ${blank} 8 o'clock.`, ['at', 'on']),
        ch(`${blank} are you from?`, ['Where', 'Whose']), ch(`Iraq is ${blank} than England in summer.`, ['hot', 'hotter'])], 2))
      + part('B.', 'Match the questions in list A with the answers in list B:' + only5, 10, match(
        ['What\'s the capital of England?', 'What language do you speak?', 'What\'s the weather like?', 'Where do you live?', 'How many pupils are in your school?', 'How do you go to school?'],
        ['There are 400 pupils.', 'It\'s hot and dry.', 'I go by bus.', 'It\'s London.', 'I speak Arabic.', 'I live in Baghdad.']))],
    ['Vocabulary', 20,
      part('A.', 'Circle the odd one out:' + only5, 10, ol(['countries: Iraq – Baghdad – China – Brazil', 'weather: hot – cold – green – rainy', 'geography: river – science – desert – village', 'size: big – dry – small – long', 'school subjects: Arabic – Maths – China – English', 'countries: England – Russia – America – London']))
      + part('B.', 'Write the numbers in words:' + only5, 10, `<div class="wd">${['7', '70', '400', '800', '1,000', '8'].map(n => `<span>${n} = ${blank}</span>`).join('')}</div>`)],
    ['Words', 20,
      part('A.', 'Complete with: <b>river · mountain · desert · village · capital</b>', 10, ol([`A ${blank} is very high.`, `A ${blank} is long and has a lot of water.`, `A ${blank} is very hot and dry.`, `A ${blank} is small. There are not many people.`, `Baghdad is the ${blank} of Iraq.`]))
      + part('B.', 'Write the missing letters:' + only5, 10, `<div class="wd">${['Engl_nd', 'Ch_na', 'riv_r', 'm_untain', 'Bra_il', 'L_ndon'].map(n => `<span>${n}</span>`).join('')}</div>`)],
    ['Rewrite the sentences with capital letters and punctuation', 10, ol(['london is the capital of england', 'ali is from iraq and he speaks arabic'])],
    ['Writing: complete about yourself', 10, ol([`My name is ${blank}.`, `I'm from ${blank}.`, `I live in ${blank}.`, `I speak ${blank}.`, `I go to school by ${blank}.`], 1)],
  ],
  5: [
    ['Read the passages', 20, passage('Butterflies are insects. They have four wings. Before you see a butterfly, it starts its life as an egg, and then it changes into a caterpillar. After that, the caterpillar slowly changes into a beautiful adult butterfly. Most caterpillars eat plants and most butterflies eat the nectar (like honey) from flowers.')
      + part('A.', 'Write <b>True</b> or <b>False</b>:' + only5, 10, ol(['Butterflies are insects.', 'They have two wings.', 'A butterfly starts its life as an egg.', 'The caterpillar changes into a bee.', 'Most caterpillars eat plants.', 'Most butterflies eat nectar from flowers.'], 2))
      + passage('Mr Hadi gets up at six thirty. He has breakfast at seven o\'clock. He opens the zoo at eight o\'clock. He feeds the animals at eleven fifteen. He gets home at five forty-five.')
      + part('B.', 'Answer the questions:', 10, ol(['What time does Mr Hadi get up?', 'When does he feed the animals?']))],
    ['Grammar', 20,
      part('A.', 'Choose the correct answer:' + only5, 10, ol([
        ch(`${blank} time is it?`, ['What', 'When']), ch(`Mr Hadi ${blank} breakfast at 7:00.`, ['have', 'has']),
        ch(`He ${blank} the animals at eleven fifteen.`, ['feed', 'feeds']), ch(`She cleans the house ${blank} Sunday.`, ['in', 'on']),
        ch(`${blank} she cook on Monday?`, ['Do', 'Does']), ch(`${blank} legs do spiders have?`, ['How many', 'What'])], 2))
      + part('B.', 'Match the questions in list A with the answers in list B:' + only5, 10, match(
        ['How many wings do flies have?', 'Where do ants live?', 'What\'s a lion like?', 'When does she wash clothes?', 'Does she cook on Sunday?', 'What time do you get up?'],
        ['On Wednesday.', 'At 6:30.', 'They have two wings.', 'No, she doesn\'t.', 'In a colony.', 'It\'s dangerous.']))],
    ['Vocabulary', 20,
      part('A.', 'Match the verbs in list A with the words in list B:' + only5, 10, match(['wash', 'cook', 'watch', 'help', 'see', 'go'], ['TV', 'shopping', 'clothes', 'friends', 'dinner', 'with homework']))
      + part('B.', 'Complete with: <b>dangerous · friendly · greedy · intelligent · lazy · playful</b>' + only5, 10, ol([`A shark is ${blank}.`, `A dolphin is very ${blank}.`, `A dog is ${blank}.`, `A mouse is ${blank}.`, `A panda is ${blank}.`, `A monkey is ${blank}.`], 2))],
    ['Spelling', 20,
      part('A.', 'Fill in the blanks with the missing words:' + only5, 10, ol(['7:45 seven forty-five ; 1:15 ' + blank, 'greed, greedy ; laze, ' + blank, 'go shopping ; watch ' + blank, 'Sunday, Monday, ' + blank, 'he is, he\'s ; it is, ' + blank, 'bird, birds ; leg, ' + blank], 2))
      + part('B.', 'Write the missing letters:' + only5, 10, `<div class="wd">${['butt_rfly', 'cat_rpillar', 'p_rrot', 'd_ve', 'sh_rk', 'el_phant'].map(n => `<span>${n}</span>`).join('')}</div>`)],
    ['Rewrite the sentence with capital letters and punctuation', 10, ol(['does she cook on sunday yes she does'])],
    ['Writing', 10, '<div class="pb">Write <b>four</b> sentences about your day. Use: get up – have breakfast – go to school – go to bed.</div>'],
  ],
  6: [
    ['Read the passages', 20, passage('I\'m a doctor. I\'m a heart doctor (or surgeon). I work in a hospital. I wear a uniform. I look after my patients, and I try to make them better. I get up very early because I usually do operations in the mornings. Today is Saturday and it\'s my weekend. I\'m not working in the hospital. I\'m spending time with my family. We are shopping in the mall. My daughter is buying a thick sweater. I\'m buying comfortable shoes for work.')
      + part('A.', 'Write <b>True</b> or <b>False</b>:' + only5, 10, ol(['A surgeon is a doctor who does operations.', 'Today she is shopping with friends.', 'She wears a uniform at work.', 'She usually does operations in the morning.', 'She is shopping for a white coat.', 'Her daughter is buying a thick sweater.'], 1))
      + part('B.', 'From your book (History of paper), write <b>True</b> or <b>False</b>:' + only5, 10, ol(['The Ancient Egyptians didn\'t know how to make paper.', 'Conserve means to look after.', 'Only three things are made from paper.', 'Paper can be made from many different things.', 'Most paper is made from wood.', 'In the classroom, we write on paper.'], 1))],
    ['Grammar', 20,
      part('A.', 'Choose the correct answer:' + only5, 10, ol([
        ch('Wool', ['come from', 'comes from']) + ' cashmere goats.', 'I often ' + ch('', ['work', 'am working']) + ' for many hours.',
        'I like bananas, ' + ch('', ['and', 'but']) + ' I don\'t like apples.', 'I have ' + ch('', ['two', 'too']) + ' brothers.',
        'There is a ' + ch('', ['big black leather', 'leather black big']) + ' sofa.', ch('', ['This', 'These']) + ' shirts are too small.'], 1))
      + part('B.', 'Match the questions in list A with the answers in list B:' + only5, 10, match(
        ['What are the jeans made of?', 'What\'s the jug made of?', 'Where\'s the play area?', 'What phone would you like?', 'Do you want rain boots or leather ones?', 'Can I help you?'],
        ['It\'s made of glass.', 'Leather boots, please.', 'They\'re made of denim.', 'Yes, please. I\'m looking for some boots.', 'It\'s on the ground floor.', 'I\'d like a foldable phone.']))],
    ['Vocabulary', 20,
      part('A.', 'Complete with: <b>money · floor · tree · plant · papyrus · cows</b>' + only5, 10, ol([`Rubber comes from a ${blank}.`, `Children's fashion is on the first ${blank}.`, `Some ${blank} is made from cotton mixed with other materials.`, `Most leather comes from ${blank}.`, `Cotton comes from a ${blank}.`, `The Ancient Egyptians made paper from ${blank}.`]))
      + part('B.', 'Choose the correct material:' + only5, 10, ol([ch('A bottle is made of', ['glass', 'wool']), ch('Shoes are made of', ['leather', 'glass']), ch('A saucepan is made of', ['metal', 'wool']), ch('A pot is made from', ['clay', 'leather']), ch('Jeans are made of', ['denim', 'metal']), ch('Bands are made of', ['rubber', 'wood'])], 2))],
    ['Spelling and punctuation', 20,
      part('A.', 'Fill in the blanks with the missing words:' + only5, 10, ol(['hard × soft ; thick × ' + blank, 'long × short ; cheap × ' + blank, 'I am, I\'m ; she is, ' + blank, 'this, these ; that, ' + blank, 'key, keys ; man, ' + blank, 'read, reading ; shop, ' + blank], 2))
      + part('B.', 'Rewrite the sentence with capital letters and punctuation:', 10, ol(['can i help you yes please']))],
    ['Writing', 20, '<div class="pb">Write about <b>yourself and your family</b> (five sentences): your name, age, family members, their jobs, and what you like.</div>'],
  ],
};
const KEY = {
  4: ['A. 1) No 2) Yes 3) No 4) Yes 5) Yes 6) No (any five)<br>B. 1) He speaks Arabic. 2) It is cold and rainy.',
    'A. 1) by 2) are 3) When 4) at 5) Where 6) hotter<br>B. 1-d 2-e 3-b 4-f 5-a 6-c',
    'A. 1) Baghdad 2) green 3) science 4) dry 5) China 6) London<br>B. seven · seventy · four hundred · eight hundred · one thousand · eight',
    'A. 1) mountain 2) river 3) desert 4) village 5) capital<br>B. England · China · river · mountain · Brazil · London',
    '1) London is the capital of England.<br>2) Ali is from Iraq and he speaks Arabic.',
    'Any correct answers, e.g. My name is Zahra. I\'m from Iraq. I live in Karbala. I speak Arabic. I go to school by bus. (2 marks each)'],
  5: ['A. 1) True 2) False 3) True 4) False 5) True 6) True (any five)<br>B. 1) He gets up at six thirty. 2) He feeds the animals at eleven fifteen.',
    'A. 1) What 2) has 3) feeds 4) on 5) Does 6) How many<br>B. 1-c 2-e 3-f 4-a 5-d 6-b',
    'A. 1-c (wash clothes) 2-e (cook dinner) 3-a (watch TV) 4-f (help with homework) 5-d (see friends) 6-b (go shopping)<br>B. 1) dangerous 2) intelligent 3) friendly 4) greedy 5) lazy 6) playful',
    'A. 1) one fifteen 2) lazy 3) TV 4) Tuesday 5) it\'s 6) legs<br>B. butterfly · caterpillar · parrot · dove · shark · elephant',
    'Does she cook on Sunday? Yes, she does.',
    'Four correct sentences with the right verb form, e.g. I get up at six o\'clock. I have breakfast at seven. (2.5 marks each)'],
  6: ['A. 1) True 2) False 3) True 4) True 5) False 6) True (any five)<br>B. 1) False 2) True 3) False 4) True 5) True 6) True (any five)',
    'A. 1) comes from 2) work 3) but 4) two 5) big black leather 6) These<br>B. 1-c 2-a 3-e 4-f 5-b 6-d',
    'A. 1) tree 2) floor 3) money 4) cows 5) plant 6) papyrus<br>B. 1) glass 2) leather 3) metal 4) clay 5) denim 6) rubber',
    'A. 1) thin 2) expensive 3) she\'s 4) those 5) men 6) shopping<br>B. Can I help you? Yes, please.',
    'Five correct sentences (4 marks each: meaning, grammar, spelling, punctuation).'],
};

// ───────── SUMMARIES ─────────
const box = (en, ar, body) => `<section class="bx"><h2><span>${en}</span><i dir="rtl">${ar}</i></h2>${body}</section>`;
const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const t2 = (h, rows) => `<table class="st"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ar = t => `<span class="ar" dir="rtl">${t}</span>`;
const ex = t => `<span class="ex">${t}</span>`;

const S = {
  4: [
    box('Countries & capitals', 'البلدان والعواصم', t2(['Country', 'Capital', 'Language'], [['Iraq', 'Baghdad', 'Arabic, Kurdish'], ['England', 'London', 'English'], ['China', 'Beijing', 'Chinese'], ['Russia', 'Moscow', 'Russian'], ['Brazil', 'Brasília', 'Portuguese'], ['America', 'Washington', 'English']])),
    box('Questions & answers', 'الأسئلة وأجوبتها', t2(['Question', 'Answer'], [['Where are you from?', 'I\'m from Iraq.'], ['Where do you live?', 'I live in Karbala.'], ['What language do you speak?', 'I speak Arabic.'], ['What\'s the capital of England?', 'It\'s London.'], ['What\'s the weather like?', 'It\'s hot and dry.'], ['How do you go to school?', 'I go by bus.'], ['How many pupils are in your school?', 'There are 400 pupils.'], ['What\'s the number?', 'It\'s 700.']])),
    box('Grammar', 'القواعد', li([`<b>is</b> (one) / <b>are</b> (two or more): ${ex('Ali is from Iraq. Pedro and Alex are from Brazil.')}`, `<b>by</b> + bus / car / bike: ${ex('I go to school by bus.')} · <b>at</b> + time: ${ex('at 8 o\'clock')}`,
      `<b>Where</b> ${ar('أين')} · <b>When</b> ${ar('متى')} · <b>What</b> ${ar('ما')} · <b>Whose</b> ${ar('لِمَن')}: ${ex('Where are you from? When is your birthday?')}`, `Compare: adjective + <b>er</b> + than: ${ex('Iraq is hotter than the United States in summer.')}`])),
    box('Vocabulary', 'المفردات', li([`<b>Weather:</b> hot ${ar('حار')} · cold ${ar('بارد')} · mild ${ar('معتدل')} · rainy ${ar('ممطر')} · wet ${ar('رطب')} · dry ${ar('جاف')}`,
      `<b>Geography:</b> river ${ar('نهر')} · mountain ${ar('جبل')} · desert ${ar('صحراء')} · village ${ar('قرية')} · city ${ar('مدينة')} · lake ${ar('بحيرة')}`,
      `<b>Size:</b> big · small · large · long · high`, `<b>Numbers:</b> 70 seventy · 100 one hundred · 400 four hundred · 800 eight hundred · 1,000 one thousand`, `<b>Key words:</b> from · about · that · say`])),
    box('Capital letters', 'الحروف الكبيرة', li([`Start every sentence with a capital letter and end it with <b>.</b> or <b>?</b>`, `Names, countries, cities and languages: ${ex('Lixin, China, London, Arabic, English')} · and always <b>I</b>.`, ex('my name is lixin. → My name is Lixin.')])),
    box('Story: The lion and the mouse', 'قصّة للقراءة', li(['A little mouse helps a big lion. Kindness can make friends, even if you are small.'])),
  ],
  5: [
    box('Telling the time', 'الساعة', li([`<b>What time is it?</b> ${ex('It\'s seven o\'clock (7:00). It\'s seven fifteen (7:15). It\'s seven thirty (7:30). It\'s seven forty-five (7:45).')}`, `<b>at</b> + time: ${ex('at six thirty')} · <b>on</b> + day: ${ex('on Sunday')}`])),
    box('Present simple', 'المضارع البسيط', li([`He / She / It / Mr Hadi + verb + <b>s</b>: ${ex('He gets up. He opens the zoo. He feeds the animals. He has breakfast.')}`, `I / You / We / They + verb: ${ex('I get up at 6:30. They live in a colony.')}`,
      `<b>Does</b> + he / she: ${ex('Does she cook on Sunday? Yes, she does. / No, she doesn\'t.')}`, `<b>Do</b> + I / you / they: ${ex('Do you like animals? Yes, I do.')}`])),
    box('Question words', 'أدوات الاستفهام', t2(['Word', 'Example'], [['What time', 'What time do you get up? At 6:30.'], ['When', 'When does she wash clothes? On Wednesday.'], ['How many', 'How many legs do spiders have? Eight.'], ['What … like?', 'What\'s a lion like? It\'s dangerous.'], ['Where', 'Where do ants live? In a colony.']])),
    box('Mr Hadi\'s day · The week', 'يوم السيد هادي والأسبوع', li([`gets up 6:30 → has breakfast 7:00 → leaves the house 7:30 → opens the zoo 8:00 → cleans the cages 10:30 → feeds the animals 11:15 → closes the zoo 5:15 → gets home 5:45`,
      `wash clothes ${ar('يغسل الملابس')} · cook dinner ${ar('يطبخ العشاء')} · help with homework ${ar('يساعد في الواجب')} · see friends ${ar('يرى الأصدقاء')} · go shopping ${ar('يتسوّق')} · watch TV ${ar('يشاهد التلفاز')}`])),
    box('Animals & adjectives', 'الحيوانات والصفات', li([`dangerous ${ar('خطير')}: shark, lion · friendly ${ar('ودود')}: dog · greedy ${ar('طمّاع')}: mouse · intelligent ${ar('ذكي')}: dolphin · lazy ${ar('كسول')}: panda · playful ${ar('لعوب')}: monkey · gentle ${ar('لطيف')} · fast ${ar('سريع')}: horse`,
      `Word building: greed → greedy · laze → lazy · play → playful · friend → friendly · danger → dangerous`])),
    box('Insects & birds', 'الحشرات والطيور', li([`<b>Butterflies:</b> insects, 4 wings, egg → caterpillar → adult butterfly; caterpillars eat plants, butterflies eat nectar.`, `<b>Flies:</b> 2 wings, carry disease · <b>Ants:</b> live in a colony · <b>Spiders:</b> 8 legs (not insects) · <b>Bees:</b> make honey.`, `<b>The dove:</b> a medium-sized bird, the symbol of peace; eats seeds and fruit; young doves are called squabs.`])),
  ],
  6: [
    box('Materials: made of / comes from', 'المواد', li([`<b>is made of</b> (one) · <b>are made of</b> (plural): ${ex('A jug is made of glass. Jeans are made of denim.')}`, `<b>comes from</b> (nature): ${ex('Wool comes from sheep and goats. Rubber comes from a tree. Cotton comes from a plant. Most leather comes from cows.')}`,
      `glass ${ar('زجاج')}: jug, bottle, window · leather ${ar('جلد')}: shoes, boots, bags · metal ${ar('معدن')}: saucepan, key, knife · rubber ${ar('مطّاط')}: bands, tyres, rain boots, gloves · wool ${ar('صوف')}: sweater · cotton ${ar('قطن')}: T-shirt, towels · denim ${ar('جينز')}: jeans · clay ${ar('طين')}: pot`])),
    box('Grammar', 'القواعد', li([`<b>Simple</b> (usually, often) / <b>Continuous</b> (now, today): ${ex('I often work for many hours. Today I\'m spending time with my family.')}`, `<b>This</b> + one · <b>These</b> + plural (near) · <b>That</b> / <b>Those</b> (far): ${ex('These shirts are too small.')}`,
      `<b>two</b> ${ar('اثنان')} · <b>to</b> ${ar('إلى')} · <b>too</b> ${ar('جدّاً / أيضاً')}: ${ex('I have two brothers. I go to school. This car is too expensive.')}`, `<b>and</b> (same idea) · <b>but</b> (opposite idea): ${ex('I like bananas, but I don\'t like apples.')}`,
      `Order: size + colour + material + noun: ${ex('a big black leather sofa')}`])),
    box('At the mall', 'في المول', li([`ground floor ${ar('الطابق الأرضي')}: play area · first floor: children's fashion · home cooking · café · IT and computing`, `${ex('Can I help you? Yes, please. I\'m looking for some boots.')} · ${ex('What phone would you like? I\'d like a foldable phone.')} · ${ex('Where\'s the play area? It\'s on the ground floor.')}`])),
    box('Opposites · Spelling', 'المتضادّات والإملاء', li([`hard × soft · thick × thin · cheap × expensive · long × short · plain × colourful · light × heavy`, `I am → I'm · she is → she's · key → keys · man → men · this → these · that → those · read → reading · shop → shopping`])),
    box('Reading', 'القطع', li([`<b>The doctor:</b> a heart doctor (surgeon), works in a hospital, wears a uniform, does operations in the mornings; on Saturday she is shopping in the mall with her family.`, `<b>History of paper:</b> the Ancient Egyptians made paper from papyrus; paper can be made from many things; most paper is made from wood; conserve = look after.`, `<b>Materials:</b> the word cotton comes from the Arabic word «kutun»; cashmere is soft, expensive wool from goats.`])),
  ],
};

const P = {
  4: [['Choose is / are:', [`China ${blank} a big country.`, `Sara and Huda ${blank} from Iraq.`, `London ${blank} the capital of England.`], ['is', 'are', 'is']],
    ['Choose Where / When / What:', [`${blank} do you live?`, `${blank} is your birthday?`, `${blank} language do you speak?`], ['Where', 'When', 'What']],
    ['Write the capital:', ['Iraq → ____', 'England → ____'], ['Baghdad', 'London']],
    ['Write in words:', ['70 = ____', '400 = ____', '1,000 = ____'], ['seventy', 'four hundred', 'one thousand']],
    ['Odd one out:', ['river – desert – cold – mountain', 'Iraq – China – Arabic – Brazil'], ['cold', 'Arabic']],
    ['Rewrite correctly:', ['i speak arabic and kurdish', 'i live in america'], ['I speak Arabic and Kurdish.', 'I live in America.']]],
  5: [['Choose the correct verb:', ['He (get / gets) up at six thirty.', 'I (have / has) lunch at one o\'clock.', 'She (clean / cleans) the house on Tuesday.'], ['gets', 'have', 'cleans']],
    ['Do or Does?', [`${blank} she wash clothes on Monday?`, `${blank} you like dolphins?`], ['Does', 'Do']],
    ['Write the time in words:', ['6:30 → ____', '11:15 → ____', '5:45 → ____'], ['six thirty', 'eleven fifteen', 'five forty-five']],
    ['Complete the adjective:', ['danger → ____', 'friend → ____', 'play → ____'], ['dangerous', 'friendly', 'playful']],
    ['Answer:', ['How many wings do butterflies have?', 'Where do ants live?'], ['They have four wings.', 'They live in a colony.']],
    ['Rewrite correctly:', ['what time do you get up', 'mrs rana cleans the house on monday'], ['What time do you get up?', 'Mrs Rana cleans the house on Monday.']]],
  6: [['made of or comes from?', [`Wool ${blank} sheep.`, `A window is ${blank} glass.`, `Cotton ${blank} a plant.`], ['comes from', 'made of', 'comes from']],
    ['Choose the correct word:', ['This car is (to / too) expensive.', '(That / Those) boots are nice.', 'I\'m going (to / two) the mall.'], ['too', 'Those', 'to']],
    ['and or but?', ['I like tea, (and / but) I like coffee.', 'The job is difficult, (and / but) I love it.'], ['and', 'but']],
    ['Simple or continuous?', ['I usually (get / am getting) up early.', 'Look! She (buys / is buying) a sweater.'], ['get', 'is buying']],
    ['Put in order:', ['a (wooden / small / brown) table', 'a (cotton / colourful) towel'], ['a small brown wooden table', 'a colourful cotton towel']],
    ['Rewrite correctly:', ['its saturday and we are at the mall'], ['It\'s Saturday and we are at the mall.']]],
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
.q{border:.4mm solid #000;border-radius:2.5mm;padding:2mm 4mm;margin-top:2.4mm;color:#000}.pt,.ps,.qh{break-inside:avoid}.qh{break-after:avoid}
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
const examPage = g => `<div class="pg">${header(g, 'امتحان الشهر الثاني · الوحدة الثانية')}<div class="note">Answer the following questions on the answer sheet.</div>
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
const sumPage = g => `<div class="pg">${top(g, 'English Summary', `Unit 2 · ${EN[g]} · ملخّص الإنكليزي · الصف ${NAME[g]}`)}${S[g].join('')}<div class="ft">Revise with your English book · بالتوفيق</div></div>`;
const pracPage = (g, ans) => `<div class="pg">${top(g, ans ? 'Practice — Answers' : 'Practice Sheet', `Unit 2 · ${EN[g]} · ${ans ? 'حلول ورقة التدريب' : 'ورقة تدريب'} · الصف ${NAME[g]}`)}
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
