// بطاقات «واجب اليوم» لكروب نجوم البراعم: بطاقة لكلّ صفّ (٢–٦)، مقاس صورة هاتف ١٠٨٠×١٣٥٠
// كلّ بطاقة: مهارة اليوم + أقرأ + ألعب وأفكّر + أكتب + رياضيات
// التشغيل: node daily-cards/cards.js [fri|sat]  → daily-cards/out/{DAY.id}-grade{n}.png
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const RK = path.join(__dirname, '../arabic-reading-levels/src/');
const { CSS } = require(RK + 'common');
const { NK, cw, P2 } = require(RK + 'rkit');
const { artCSS } = require(RK + 'pics');
const { mapSVG, CITY } = require('./map');
const bank = (names, c) => `<div style="display:grid;grid-template-columns:repeat(${names.length > 4 ? 2 : 1},auto);gap:8px">${names.map(n => `<span class="ch" style="border-color:${c};font-size:28px;font-weight:800;padding:0 14px">${n} ⟵ <span class="bx" style="width:40px;height:36px;border-color:${c}"></span></span>`).join('')}</div>`;
const mapTask = (q, svg, names, c) => [q, `<div class="pr" style="gap:30px">${svg}${bank(names, c)}</div>`];

const C = (t, pt = 40) => NK(cw(t), pt);
const chip = (t, c, pt = 40) => `<span class="ch" style="border-color:${c}">${NK(cw(t), pt)}</span>`;
const opt = (t, pt = 42) => `<span class="op">${NK(t, pt)}</span>`;
const box = '<span class="bx"></span>';
const mth = t => `<div class="mt">${t}</div>`;
const apples = k => `<span style="display:inline-flex;gap:2px">${Array.from({ length: k }, () => `<span style="width:58px;height:58px;display:inline-block">${P2('apple')}</span>`).join('')}</span>`;

const FRI = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316', l: '#FFF1E6', skill: 'الحركاتُ الثلاث: الفتحة والضمّة والكسرة',
    read: `<div class="wrap">${['مَ', 'مُ', 'مِ', 'سَ', 'سُ', 'سِ'].map(s => chip(s, '#F97316', 42)).join('')}${['سَمَكٌ', 'قَلَمٌ'].map(s => chip(s, '#F97316', 40)).join('')}</div>`,
    play: ['ما أوّلُ حرفٍ في اسمِ الصورة؟ أضعُ حولَه دائرة', `<div class="pr"><div class="im">${P2('fish')}</div><div class="wrap">${['ص', 'س', 'ش'].map(s => opt(s)).join('')}</div></div>`],
    write: ['أكتبُ في دفتري ٣ مرّات:', C('سَمَكٌ', 44)],
    math: ['أعدُّ وأجمع:', mth(`${apples(3)} + ${apples(2)} = ${box}`)] },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A', l: '#EAFBF0', skill: 'المدودُ الثلاثة: ا و ي',
    read: `<div class="wrap">${['بَا', 'بُو', 'بِي', 'بَابٌ', 'نُورٌ', 'فِيلٌ'].map(s => chip(s, '#16A34A', 40)).join('')}${chip('نَامَ الْفِيلُ.', '#16A34A', 40)}</div>`,
    play: ['أُكملُ الكلمةَ بحرفِ المدّ المناسب', `<div class="pr"><div class="im" style="width:140px;height:140px">${P2('elephant')}</div>${NK('فِـ<span style="display:inline-block;width:60px;border-bottom:5px dashed #16A34A;margin:0 6px"></span>ـلٌ', 46)}<div class="wrap" style="border-right:4px dotted #16A34A;padding-right:20px">${['ا', 'و', 'ي'].map(s => opt(s)).join('')}</div></div>`],
    write: ['أكتبُ الجملةَ في دفتري مرّتين:', C('نَامَ الْفِيلُ.', 42)],
    math: ['أحسبُ:', mth(`١٠ + ٥ = ${box}<span class="sp"></span>١٤ − ٤ = ${box}`)] },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB', l: '#EAF1FF', skill: 'الشدّة ( ّ ): الحرفُ المشدَّد يُقرأ مرّتين',
    read: `<div class="wrap">${['دُبٌّ', 'سُكَّرٌ', 'مُعَلِّمٌ', 'الشَّمْسُ'].map(s => chip(s, '#2563EB', 40)).join('')}${chip('فِي الْحَدِيقَةِ وَرْدَةٌ حَمْرَاءُ.', '#2563EB', 36)}</div>`,
    play: ['صيّادُ الشدّة: أضعُ دائرةً حولَ الكلمةِ المشدَّدة', `<div class="pr"><div class="im" style="width:130px;height:130px">${P2('bear')}</div><div class="wrap">${['دُبٌّ', 'قَلَمٌ', 'سُكَّرٌ', 'بَابٌ', 'أُمٌّ', 'فِيلٌ'].map(s => opt(s, 38)).join('')}</div></div>`],
    write: ['أكتبُ في دفتري:', C('الشَّمْسُ مُشْرِقَةٌ.', 42)],
    math: ['أحسبُ:', mth(`٣٤ + ٢٥ = ${box}<span class="sp"></span>٥ × ٢ = ${box}`)] },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA', l: '#F5EDFF', skill: 'التاءُ المربوطة ( ة ) والتاءُ المفتوحة ( ت )',
    read: `<div class="pr"><div class="im" style="width:130px;height:130px">${P2('cat')}</div><div class="txt">${C('عِنْدَ سَارَةَ قِطَّةٌ صَغِيرَةٌ. تَشْرَبُ الْقِطَّةُ الْحَلِيبَ، ثُمَّ تَنَامُ قُرْبَ النَّافِذَةِ فِي الْبَيْتِ.', 32)}</div></div>`,
    play: ['أُكملُ بـ ( ة ) أو ( ت )', `<div class="wrap">${['مَدْرَسَـ', 'بِنْـ', 'شَجَرَ', 'بَيْـ'].map(s => `<span class="ch" style="border-color:#9333EA">${C(s, 38)}<span class="bx" style="width:44px;height:44px;vertical-align:middle;margin-right:4px"></span></span>`).join('')}</div>`],
    write: ['أكتبُ في دفتري:', C('الْبِنْتُ فِي الْمَدْرَسَةِ.', 40)],
    math: ['مسألة:', `<div class="mq">عند عليٍّ ٤ علب، في كلِّ علبةٍ ٦ أقلام. كم قلماً عنده؟ ${box}</div>`] },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777', l: '#FFEDF5', skill: 'الهمزةُ المتوسّطة + الفهمُ (لماذا؟)',
    read: `<div class="txt">${C('سَأَلَ أَحْمَدُ جَدَّهُ: لِمَاذَا نُحِبُّ النَّخْلَةَ؟ قَالَ الْجَدُّ: نَأْكُلُ تَمْرَهَا اللَّذِيذَ، وَنَسْتَظِلُّ بِظِلِّهَا فِي الصَّيْفِ، وَنَصْنَعُ مِنْ سَعَفِهَا السِّلَالَ.', 31)}</div>`,
    play: ['أستخرجُ من النصّ كلمتينِ فيهما همزةٌ في وسطِ الكلمة', `<div class="wrap">${box.replace('bx', 'bx wd')}${box.replace('bx', 'bx wd')}</div>`],
    write: ['أُجيبُ في دفتري بجملتين:', C('لِمَاذَا نُحِبُّ النَّخْلَةَ؟', 40)],
    math: ['مسألة:', `<div class="mq">اشترت سارةُ ٣ دفاترَ، سعرُ الدفترِ ٢٥٠ ديناراً. كم دفعت؟ ${box}</div>`] },
];
const SAT = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316', l: '#FFF1E6', skill: 'السكون ( ْ ): الحرفُ الساكنُ يُقرأُ بلا حركة',
    read: `<div class="wrap">${['مِنْ', 'عَنْ', 'قُمْ', 'شَمْسٌ', 'كَلْبٌ', 'بَحْرٌ'].map(s => chip(s, '#F97316', 40)).join('')}${chip('فِي الْبَحْرِ سَمَكٌ كَثِيرٌ.', '#F97316', 38)}</div>`,
    play: ['أضعُ دائرةً حولَ كلِّ كلمةٍ فيها سكون (٣ كلمات)', `<div class="pr"><div class="im" style="width:120px;height:120px">${P2('sun')}</div><div class="wrap">${['شَمْسٌ', 'قَلَمٌ', 'كَلْبٌ', 'بَابٌ', 'مِنْ'].map(s => opt(s, 38)).join('')}</div></div>`],
    write: ['أكتبُ في دفتري ٣ مرّات:', C('فِي الْبَحْرِ سَمَكٌ.', 42)],
    math: ['أحسبُ:', mth(`${apples(6)} − ${apples(4)} = ${box}`)],
    pyr: ['بَحْرٌ', 3] },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A', l: '#EAFBF0', skill: 'التنوين ( ـً ـٌ ـٍ ): نونٌ نسمعُها ولا نكتبُها',
    read: `<div class="wrap">${['بَابٌ', 'بَابًا', 'بَابٍ', 'قِطٌّ', 'وَرْدَةٌ'].map(s => chip(s, '#16A34A', 38)).join('')}${chip('رَأَيْتُ أَسَدًا كَبِيرًا فِي حَدِيقَةٍ وَاسِعَةٍ.', '#16A34A', 36)}</div>`,
    play: ['أختارُ الكلمةَ الصحيحةَ لكلِّ جملة', `<div class="pr"><div class="im" style="width:90px;height:90px">${P2('lion')}</div><div style="display:flex;flex-direction:column;gap:4px">${[['هٰذَا', ''], ['رَأَيْتُ', '']].map(([w]) => `<div class="wrap" style="gap:8px">${C(w, 32)}${['أَسَدٌ', 'أَسَدًا', 'أَسَدٍ'].map(s => opt(s, 30)).join('')}</div>`).join('')}</div></div>`],
    write: ['أكتبُ الجملةَ في دفتري مرّتين:', C('رَأَيْتُ أَسَدًا كَبِيرًا.', 42)],
    math: ['أحسبُ:', mth(`٣٢ − ١٥ = ${box}<span class="sp"></span>٤٧ + ٢٦ = ${box}`)],
    pyr: ['أَسَدٌ', 4] },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB', l: '#EAF1FF', skill: 'اللامُ الشمسيّة ( لا تُلفظ ) والقمريّة ( تُلفظ )',
    read: `<div class="wrap">${['الشَّمْسُ', 'النَّمِرُ', 'الدُّبُّ', 'الْقَمَرُ', 'الْبَابُ', 'الْفِيلُ'].map(s => chip(s, '#2563EB', 36)).join('')}${chip('ذَهَبَ الطِّفْلُ إِلَى السُّوقِ مَعَ الْأَبِ فِي الصَّبَاحِ.', '#2563EB', 34)}</div>`,
    play: ['أكتبُ ( ش ) تحتَ الشمسيّة و( ق ) تحتَ القمريّة', `<div class="wrap">${['السَّمَكُ', 'الْكِتَابُ', 'الشَّجَرَةُ', 'الْأَرْنَبُ', 'الدَّرْسُ'].map(s => `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:4px">${opt(s, 34)}<span class="bx" style="width:48px;height:44px;border-color:#2563EB"></span></span>`).join('')}</div>`],
    write: ['أكتبُ في دفتري:', C('الشَّمْسُ وَالْقَمَرُ فِي السَّمَاءِ.', 40)],
    math: ['أحسبُ:', mth(`٧٢ − ٣٨ = ${box}<span class="sp"></span>٦ × ٧ = ${box}`)],
    pyr: ['الْقَمَرُ', 4],
    map: mapTask('أرسمُ خريطةَ العراق في دفتري، وأكتبُ رقمَ كلِّ محافظة', mapSVG({ box: [38.6, 29, 48.8, 37.5], show: ['iraq'], dots: [[...CITY['بغداد'], '١'], [...CITY['كربلاء'], '٢'], [...CITY['البصرة'], '٣']] }), ['كربلاء', 'البصرة', 'بغداد'], '#2563EB') },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA', l: '#F5EDFF', skill: 'الألفُ في آخرِ الكلمة: ممدودةٌ ( ا ) ومقصورةٌ ( ى )',
    read: `<div class="txt">${C('مَشَى مُصْطَفَى إِلَى الْمَدْرَسَةِ مَعَ أَخِيهِ. رَأَى الْعَلَمَ يَعْلُو فِي السَّمَاءِ، فَدَعَا اللهَ أَنْ يَحْفَظَ الْعِرَاقَ، ثُمَّ جَرَى إِلَى صَفِّهِ.', 31)}</div>`,
    play: ['أُكملُ بـ ( ا ) أو ( ى )', `<div class="wrap">${['مَشَـ', 'دَعَـ', 'بَكَـ', 'عَصَـ', 'مُسْتَشْفَـ'].map(s => `<span class="ch" style="border-color:#9333EA">${C(s, 34)}<span class="bx" style="width:42px;height:42px;vertical-align:middle;margin-right:4px"></span></span>`).join('')}</div>`],
    write: ['أكتبُ في دفتري:', C('مَشَى مُصْطَفَى إِلَى الْمَدْرَسَةِ.', 40)],
    math: ['مسألة بخطوتين:', `<div class="mq">وزّعت المعلّمةُ ٢٤ قلماً على ٦ تلاميذ بالتساوي، ثمّ أعطت كلَّ تلميذٍ قلمينِ آخرين. كم قلماً معَ كلِّ تلميذ؟ ${box}</div>`],
    pyr: ['مَدْرَسَةٌ', 5],
    map: mapTask('أرسمُ العراقَ وجيرانَه في دفتري، وأكتبُ رقمَ كلِّ دولة', mapSVG({ box: [35.5, 27.5, 51.5, 39.6], show: ['saudi', 'iran', 'turkey', 'syria', 'jordan', 'kuwait', 'iraq'], tags: [[38.7, 40.5, '١'], [35.2, 38.6, '٢'], [31.0, 37.2, '٣'], [28.8, 42.8, '٤'], [28.95, 47.75, '٥'], [33.0, 49.6, '٦']], h: 315 }), ['إيران', 'سوريا', 'الكويت', 'تركيا', 'السعوديّة', 'الأردن'], '#9333EA') },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777', l: '#FFEDF5', skill: 'الهمزةُ المتطرّفة + الفهمُ (أين؟ متى؟ لماذا؟)',
    read: `<div class="txt">${C('فِي الْمَسَاءِ، جَلَسَتْ زَيْنَبُ عَلَى شَاطِئِ النَّهْرِ. كَانَ الْهَوَاءُ دَافِئًا، وَالسَّمَاءُ صَافِيَةً. قَرَأَتْ قِصَّةً جَمِيلَةً حَتَّى جَاءَ أَبُوهَا، فَعَادَا إِلَى الْبَيْتِ قَبْلَ الْعِشَاءِ.', 30)}</div>`,
    play: ['أستخرجُ ٣ كلماتٍ آخرُها همزة، وأكتبُ: على السطر أم على الياء؟', `<div class="wrap">${box.replace('bx', 'bx wd')}${box.replace('bx', 'bx wd')}${box.replace('bx', 'bx wd')}</div>`],
    write: ['أُجيبُ في دفتري بجملٍ تامّة:', C('أَيْنَ جَلَسَتْ زَيْنَبُ؟ وَمَتَى؟ وَلِمَاذَا عَادَتْ؟', 36)],
    math: ['مسألة بخطوتين:', `<div class="mq">معَ سارةَ ٥٠٠٠ دينار، اشترت كتابينِ سعرُ الواحدِ ١٧٥٠ ديناراً. كم بقيَ معها؟ ${box}</div>`],
    pyr: ['مَدِينَةٌ', 5],
    map: mapTask('أكتبُ رقمَ كلِّ محافظة، وأرسمُ رمزَ النفطِ عند حقولِ كركوك', mapSVG({ box: [38.6, 29, 48.8, 37.5], show: ['iraq'], r: 14, h: 320, oil: CITY['كركوك'], dots: [['نينوى', '١'], ['أربيل', '٢'], ['كركوك', '٣'], ['الأنبار', '٤'], ['بغداد', '٥'], ['كربلاء', '٦'], ['ميسان', '٧'], ['البصرة', '٨']].map(([c, n]) => [...CITY[c], n]) }), ['بغداد', 'البصرة', 'أربيل', 'كربلاء', 'نينوى', 'ميسان', 'الأنبار', 'كركوك'], '#DB2777') },
];
// اختيار اليوم: node daily-cards/cards.js sat (الافتراضيّ آخر يوم)
// الأحد: كلّ بطاقة تنتهي برسالة سرّيّة من سامي بشيفرة رموز، يفكّها التلميذ بالمفتاح
const SUN = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316', l: '#FFF1E6', skill: 'تنوينُ الضمّ ( ـٌ ): نقرؤُه «ـُنْ» ولا نكتبُ النون',
    read: `<div class="wrap">${['بَابٌ', 'وَلَدٌ', 'قَمَرٌ', 'بَيْتٌ', 'سَمَكٌ'].map(s => chip(s, '#F97316', 40)).join('')}${chip('هٰذَا بَيْتٌ كَبِيرٌ.', '#F97316', 40)}</div>`,
    play: ['أضعُ دائرةً حولَ كلِّ كلمةٍ فيها تنوين (٣ كلمات)', `<div class="pr"><div class="im" style="width:120px;height:120px">${P2('house')}</div><div class="wrap">${['بَيْتٌ', 'بَابُ', 'قَمَرٌ', 'سَمَكُ', 'وَلَدٌ'].map(s => opt(s, 38)).join('')}</div></div>`],
    write: ['أكتبُ في دفتري ٣ مرّات:', C('هٰذَا بَيْتٌ.', 44)],
    math: ['أحسبُ:', mth(`٩ − ٤ = ${box}<span class="sp"></span>٦ + ٧ = ${box}`)],
    pyr: ['قَمَرٌ', 3],
    secret: ['نجم', 'ما يلمعُ في السماءِ ليلاً… وما أنتَ عندي!'] },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A', l: '#EAFBF0', skill: 'الشدّة ( ّ ): الحرفُ المشدَّدُ حرفان، الأوّلُ ساكنٌ والثاني متحرّك',
    read: `<div class="wrap">${['دُبٌّ', 'قِطٌّ', 'سُكَّرٌ', 'مُعَلِّمٌ', 'الشَّمْسُ'].map(s => chip(s, '#16A34A', 38)).join('')}${chip('يُحِبُّ الطِّفْلُ أُمَّهُ كَثِيرًا.', '#16A34A', 38)}</div>`,
    play: ['أكتبُ الحرفَ المشدَّدَ في كلِّ كلمة', `<div class="pr"><div class="im" style="width:110px;height:110px">${P2('cat')}</div><div class="wrap">${['سُكَّرٌ', 'مُعَلِّمٌ', 'جَدَّةٌ', 'قِطٌّ'].map(s => `<span class="ch" style="border-color:#16A34A">${C(s, 34)}<span class="bx" style="width:44px;height:44px;vertical-align:middle;margin-right:4px"></span></span>`).join('')}</div></div>`],
    write: ['أكتبُ الجملةَ في دفتري مرّتين:', C('يُحِبُّ الطِّفْلُ أُمَّهُ.', 42)],
    math: ['أحسبُ:', mth(`٤٥ + ٣٨ = ${box}<span class="sp"></span>٦٠ − ٢٤ = ${box}`)],
    pyr: ['قِطٌّ', 4],
    secret: ['أحبكم', 'كلمةٌ فيها شدّة، يقولُها سامي لكم كلَّ يوم.'] },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB', l: '#EAF1FF', skill: 'التاءُ المربوطة ( ة ) والهاء ( ه ) في آخرِ الكلمة',
    read: `<div class="wrap">${['شَجَرَةٌ', 'وَجْهٌ', 'مَدْرَسَةٌ', 'فَوَاكِهُ', 'قِطَّةٌ', 'كِتَابُهُ'].map(s => chip(s, '#2563EB', 36)).join('')}${chip('قَرَأَتْ فَاطِمَةُ قِصَّةً جَمِيلَةً لِأُخْتِهَا.', '#2563EB', 34)}</div>`,
    play: ['أُكملُ بـ ( ة ) أو ( ه ): أصلُ الكلمةَ بما بعدَها، فإن لُفظت تاءً فهي ( ة )', `<div class="wrap">${['شَجَرَ', 'وَجْ', 'مَدِينَ', 'فَوَاكِ', 'سَيَّارَ'].map(s => `<span class="ch" style="border-color:#2563EB">${C(s, 34)}<span class="bx" style="width:42px;height:42px;vertical-align:middle;margin-right:4px"></span></span>`).join('')}</div>`],
    write: ['أكتبُ في دفتري:', C('الشَّجَرَةُ أَمَامَ الْمَدْرَسَةِ.', 40)],
    math: ['أحسبُ:', mth(`١٢٥ + ٢٦٧ = ${box}<span class="sp"></span>٨ × ٧ = ${box}`)],
    pyr: ['شَجَرَةٌ', 4],
    map: mapTask('أرسمُ خريطةَ العراق في دفتري، وأكتبُ رقمَ كلِّ محافظة', mapSVG({ box: [38.6, 29, 48.8, 37.5], show: ['iraq'], dots: [[...CITY['نينوى'], '١'], [...CITY['الأنبار'], '٢'], [...CITY['النجف'], '٣']] }), ['النجف', 'نينوى', 'الأنبار'], '#2563EB'),
    secret: ['مدرستي جميلة', 'جملةٌ فيها تاءٌ مربوطة… وفيها رأيُ سامي بمدرستِكم.'] },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA', l: '#F5EDFF', skill: 'همزةُ القطع ( أ / إ ) تُكتب، وهمزةُ الوصل ( ا ) تسقطُ في الوصل',
    read: `<div class="txt">${C('أَرَادَ أَحْمَدُ أَنْ يَكْتُبَ رِسَالَةً إِلَى صَدِيقِهِ. اسْتَيْقَظَ مُبَكِّرًا، وَانْطَلَقَ إِلَى الْمَكْتَبَةِ، وَاشْتَرَى قَلَمًا أَزْرَقَ وَأَوْرَاقًا مُلَوَّنَةً.', 31)}</div>`,
    play: ['أكتبُ في المربّع: ( أ ) أو ( إ ) أو ( ا )', `<div class="wrap">${['حْمَدُ', 'سْتَيْقَظَ', 'لَى', 'نْطَلَقَ', 'زْرَقُ', 'بْنٌ'].map(s => `<span class="ch" style="border-color:#9333EA"><span class="bx" style="width:42px;height:42px;vertical-align:middle;margin-left:4px"></span>${C(s, 32)}</span>`).join('')}</div>`],
    write: ['أكتبُ في دفتري:', C('أَرَادَ أَحْمَدُ أَنْ يَكْتُبَ رِسَالَةً.', 40)],
    math: ['مسألة بخطوتين:', `<div class="mq">اشترى أحمدُ ٣ أقلامٍ سعرُ الواحدِ ٧٥٠ ديناراً، ودفتراً بـ ١٠٠٠ دينار. كم دفعَ كلَّه؟ ${box}</div>`],
    pyr: ['رِسَالَةٌ', 5],
    map: mapTask('أرسمُ العراقَ وجيرانَه في دفتري، وأكتبُ رقمَ كلِّ دولة', mapSVG({ box: [35.5, 27.5, 51.5, 39.6], show: ['saudi', 'iran', 'turkey', 'syria', 'jordan', 'kuwait', 'iraq'], tags: [[33.0, 49.6, '١'], [28.95, 47.75, '٢'], [38.7, 40.5, '٣'], [31.0, 37.2, '٤'], [35.2, 38.6, '٥'], [28.8, 42.8, '٦']], h: 315 }), ['السعوديّة', 'الأردن', 'تركيا', 'إيران', 'سوريا', 'الكويت'], '#9333EA'),
    secret: ['أنتم أبطال', 'جملتانِ تبدأانِ بهمزةِ قطع… وهي حقيقةٌ عنكم!'] },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777', l: '#FFEDF5', skill: 'الضاد ( ض ) والظاء ( ظ ): لسانٌ على الأضراس، ولسانٌ بينَ الأسنان',
    read: `<div class="txt">${C('فِي الظُّهْرِ، جَلَسَ الْأَوْلَادُ فِي ظِلِّ شَجَرَةٍ ضَخْمَةٍ. حَضَرَ الْمُعَلِّمُ وَمَعَهُ ضَيْفٌ، فَانْتَظَرُوا بِهُدُوءٍ وَحَفِظُوا مَا قَالَ، ثُمَّ ضَحِكُوا فَرَحًا.', 30)}</div>`,
    play: ['أستخرجُ من النصّ ٤ كلماتٍ بالضاد و٤ بالظاء', `<div class="tb2">${['ض', 'ظ'].map(k => `<div><b>${k}</b><span></span></div>`).join('')}</div>`],
    write: ['أكتبُ في دفتري جملةً بكلِّ كلمة:', `<div class="wrap">${['ضَيْفٌ', 'ظِلٌّ'].map(s => chip(s, '#DB2777', 40)).join('')}</div>`],
    math: ['مسألة:', `<div class="mq">سيّارةٌ تقطعُ ٨٠ كيلومتراً في الساعة. كم كيلومتراً تقطعُ في ٣ ساعاتٍ ونصف؟ ${box}</div>`],
    pyr: ['ظِلٌّ', 5],
    map: mapTask('أرسمُ الخريطةَ في دفتري، وأكتبُ رقمَ كلِّ محافظة (محافظاتٌ جديدة!)', mapSVG({ box: [38.6, 29, 48.8, 37.5], show: ['iraq'], r: 14, h: 320, dots: [['دهوك', '١'], ['السليمانيّة', '٢'], ['صلاح الدين', '٣'], ['ديالى', '٤'], ['واسط', '٥'], ['النجف', '٦'], ['المثنّى', '٧'], ['ذي قار', '٨']].map(([c, n]) => [...CITY[c], n]) }), ['ديالى', 'المثنّى', 'دهوك', 'واسط', 'ذي قار', 'السليمانيّة', 'النجف', 'صلاح الدين'], '#DB2777'),
    secret: ['أنتم ضياء العراق', 'فيها ضاد… وفيها ما يراهُ سامي فيكم.'] },
];
const tbl = (ks, c) => `<div class="tbn" style="grid-template-columns:repeat(${ks.length},1fr)">${ks.map(k => `<div style="border-color:${c}"><b style="color:${c}">${k}</b><span></span></div>`).join('')}</div>`;
const fillBox = (s, c, pt = 34, before = false) => `<span class="ch" style="border-color:${c}">${before ? '<span class="bx" style="width:42px;height:42px;vertical-align:middle;margin-left:4px"></span>' : ''}${C(s, pt)}${before ? '' : '<span class="bx" style="width:42px;height:42px;vertical-align:middle;margin-right:4px"></span>'}</span>`;
const MON = [
  { n: 2, name: 'الصفّ الثاني', c: '#F97316', l: '#FFF1E6', skill: 'تنوينُ الفتح ( ـً ): نقرؤُه «ـَنْ» ونكتبُ بعدَه ألفاً',
    read: `<div class="wrap">${['بَابًا', 'وَلَدًا', 'قَلَمًا', 'كِتَابًا', 'جَمَلًا'].map(s => chip(s, '#F97316', 40)).join('')}${chip('رَأَيْتُ جَمَلًا كَبِيرًا.', '#F97316', 40)}</div>`,
    play: ['أضعُ دائرةً حولَ كلِّ كلمةٍ فيها تنوينُ فتح (٣ كلمات)', `<div class="wrap">${['قَلَمًا', 'قَلَمٌ', 'بَابًا', 'جَمَلُ', 'وَلَدًا'].map(s => opt(s, 38)).join('')}</div>`],
    write: ['أكتبُ في دفتري ٣ مرّات:', C('رَأَيْتُ جَمَلًا.', 44)],
    math: ['أحسبُ:', mth(`٨ + ٥ = ${box}<span class="sp"></span>١٥ − ٧ = ${box}`)],
    pyr: ['وَلَدٌ', 3],
    det: ['اشْتَرَيْتُ كِتَابَنْ وَقَلَمَنْ.', 'خطآن: كلمتانِ كُتبَ فيهما التنوينُ نوناً'] },
  { n: 3, name: 'الصفّ الثالث', c: '#16A34A', l: '#EAFBF0', skill: 'اللامُ الشمسيّة تُكتبُ ولا تُلفظ، واللامُ القمريّة تُكتبُ وتُلفظ',
    read: `<div class="wrap">${['الشَّمْسُ', 'الْقَمَرُ', 'النَّهْرُ', 'الْبَابُ', 'الدَّرْسُ'].map(s => chip(s, '#16A34A', 38)).join('')}${chip('ذَهَبَ الطِّفْلُ إِلَى السُّوقِ مَعَ الْأَبِ.', '#16A34A', 36)}</div>`,
    play: ['أكتبُ كلَّ كلمةٍ في عمودِها: السُّوق · الْبَيْت · الطِّفْل · الْوَلَد · النُّور · الْكُرَة', tbl(['☀ شمسيّة', '☾ قمريّة'], '#16A34A')],
    write: ['أكتبُ الجملةَ في دفتري مرّتين:', C('ذَهَبَ الطِّفْلُ إِلَى السُّوقِ.', 42)],
    math: ['أحسبُ:', mth(`٧٢ − ٣٥ = ${box}<span class="sp"></span>٦ × ٤ = ${box}`)],
    pyr: ['النَّهْرُ', 4],
    det: ['اشَّمْسُ تُضِيءُ عَلَى انَّهْرِ.', 'خطآن: كلمتانِ سقطتْ منهما اللام'] },
  { n: 4, name: 'الصفّ الرابع', c: '#2563EB', l: '#EAF1FF', skill: 'آخرُ الفعل: ( ا ) إن جاءَ مضارعُه بالواو، و( ى ) إن جاءَ بالياء',
    read: `<div class="txt">${C('دَعَا الْفَتَى صَدِيقَهُ، وَمَشَى مَعَهُ إِلَى الْحَدِيقَةِ. رَمَى الْكُرَةَ عَالِيًا، ثُمَّ جَرَى وَرَاءَهَا ضَاحِكًا.', 32)}</div>`,
    play: ['أُكملُ بـ ( ا ) أو ( ى ) وأنظرُ إلى المضارع', `<div class="wrap">${[['دَعَـ', 'يَدْعُو'], ['مَشَـ', 'يَمْشِي'], ['رَمَـ', 'يَرْمِي'], ['سَمَـ', 'يَسْمُو'], ['بَكَـ', 'يَبْكِي']].map(([a, b]) => `<span class="ch" style="border-color:#2563EB;flex-direction:column;line-height:1.1;padding:4px 12px"><span style="display:flex;align-items:center;gap:4px">${C(a, 34)}<span class="bx" style="width:40px;height:40px"></span></span><small style="font-size:22px;color:#64748B;font-weight:700">${b}</small></span>`).join('')}</div>`],
    write: ['أكتبُ في دفتري:', C('دَعَا الْفَتَى صَدِيقَهُ.', 42)],
    math: ['أحسبُ:', mth(`٤٥٠ − ١٧٨ = ${box}<span class="sp"></span>٩ × ٦ = ${box}`)],
    pyr: ['الْفَتَى', 4],
    map: mapTask('أرسمُ خريطةَ العراق في دفتري، وأكتبُ رقمَ كلِّ محافظة (محافظاتٌ جديدة!)', mapSVG({ box: [38.6, 29, 48.8, 37.5], show: ['iraq'], dots: [[...CITY['بغداد'], '١'], [...CITY['كربلاء'], '٢'], [...CITY['البصرة'], '٣']] }), ['البصرة', 'كربلاء', 'بغداد'], '#2563EB'),
    det: ['رَمَا الْوَلَدُ الْكُرَةَ، وَدَعَى أُخْتَهُ.', 'خطآن: فعلانِ كُتبتْ ألفُهما خطأً'] },
  { n: 5, name: 'الصفّ الخامس', c: '#9333EA', l: '#F5EDFF', fw: 0.9, skill: 'الفعلُ ثلاثةُ أزمنة: ماضٍ ( كَتَبَ ) ومضارعٌ ( يَكْتُبُ ) وأمرٌ ( اُكْتُبْ )',
    read: `<div class="txt">${C('قَالَ الْمُعَلِّمُ: اُكْتُبُوا قِصَّةً قَصِيرَةً. فَكَّرَ عَلِيٌّ قَلِيلًا، ثُمَّ كَتَبَ. وَالْآنَ يَقْرَأُ قِصَّتَهُ، وَنَحْنُ نَسْمَعُ. اِسْمَعْ أَنْتَ أَيْضًا!', 31)}</div>`,
    play: ['أستخرجُ من النصّ فعلَين لكلِّ زمن', tbl(['ماضٍ', 'مضارع', 'أمر'], '#9333EA')],
    write: ['أكتبُ في دفتري الفعلَ بالأزمنةِ الثلاثة:', `<div class="wrap">${['رَسَمَ', 'لَعِبَ'].map(s => chip(s, '#9333EA', 40)).join('')}</div>`],
    math: ['مسألة:', `<div class="mq">في الصفّ ٣٦ تلميذاً، رُبعُهم يحبّون الرسم. كم تلميذاً يحبّ الرسم؟ ${box}</div>`],
    pyr: ['الْعِلْمُ', 5],
    map: mapTask('أرسمُ خريطةَ العراق في دفتري، وأكتبُ رقمَ كلِّ محافظة', mapSVG({ box: [38.6, 29, 48.8, 37.5], show: ['iraq'], r: 15, dots: [['القادسيّة', '١'], ['المثنّى', '٢'], ['ذي قار', '٣'], ['ميسان', '٤'], ['البصرة', '٥']].map(([c, n]) => [...CITY[c], n]) }), ['البصرة', 'القادسيّة', 'ميسان', 'المثنّى', 'ذي قار'], '#9333EA'),
    det: ['غَدًا ذَهَبْتُ إِلَى الْحَدِيقَةِ، وَأَمْسِ سَأَلْعَبُ مَعَ أَخِي.', 'خطآن: فعلانِ لا يناسبانِ الزمن'] },
  { n: 6, name: 'الصفّ السادس', c: '#DB2777', l: '#FFEDF5', fw: 1.1, skill: 'الأسماءُ الخمسة ( أبو، أخو، ذو… ): تُرفعُ بالواو، وتُنصبُ بالألف، وتُجرُّ بالياء',
    read: `<div class="txt">${C('زَارَنَا أَبُو عَلِيٍّ وَأَخُوهُ. رَحَّبَ الْمُعَلِّمُ بِأَبِي عَلِيٍّ، وَصَافَحَ أَخَاهُ، وَكَانَ أَخُوهُ ذَا خُلُقٍ جَمِيلٍ.', 32)}</div>`,
    play: ['أستخرجُ من النصّ الأسماءَ الخمسة وأضعُها في عمودِها', tbl(['مرفوع ( و )', 'منصوب ( ا )', 'مجرور ( ي )'], '#DB2777')],
    write: ['أُكملُ في دفتري بـ ( أبو / أبا / أبي ):', `<div class="wrap" style="gap:6px 28px">${['جَاءَ …… عَلِيٍّ.', 'رَأَيْتُ …… عَلِيٍّ.', 'سَلَّمْتُ عَلَى …… عَلِيٍّ.'].map(s => C(s, 30)).join('')}</div>`],
    math: ['مسألة:', `<div class="mq">درجاتُ تلميذٍ في ثلاثةِ امتحانات: ٨٠ و٩٠ و٧٠. ما معدّلُه؟ ${box}</div>`],
    pyr: ['الصِّدْقُ', 5],
    map: mapTask('أرسمُ الخريطةَ في دفتري، وأكتبُ رقمَ كلِّ محافظة (أكملُ محافظاتِ العراق!)', mapSVG({ box: [38.6, 29, 48.8, 37.5], show: ['iraq'], r: 13, h: 330, dots: [[...CITY['أربيل'], '١'], [...CITY['كركوك'], '٢'], [33.45, 44.3, '٣'], [32.3, 44.75, '٤'], [32.6, 43.55, '٥'], [31.7, 45.05, '٦'], [...CITY['ميسان'], '٧'], [...CITY['البصرة'], '٨']] }), ['بابل', 'ميسان', 'أربيل', 'كربلاء', 'البصرة', 'بغداد', 'القادسيّة', 'كركوك'], '#DB2777'),
    det: ['سَلَّمْتُ عَلَى أَبُو عَلِيٍّ، وَرَأَيْتُ أَخُوهُ.', 'خطآن: اسمانِ من الأسماءِ الخمسةِ بحركةٍ خاطئة'] },
];
const DAYS = { fri: { name: 'واجبُ يومِ الجمعة', G: FRI }, sat: { name: 'واجبُ يومِ السبت', G: SAT }, sun: { name: 'واجبُ يومِ الأحد', G: SUN }, mon: { name: 'واجبُ يومِ الاثنين', G: MON } };
const DAY = { id: process.argv[2] || 'mon', ...DAYS[process.argv[2] || 'mon'] };
const G = DAY.G;

const TASKS = [
  ['أقرأُ بصوتٍ عالٍ', 'read', 'M-14 -6 h8 l10 -10 v32 l-10 -10 h-8z M10 -8 q8 8 0 16 M16 -14 q14 14 0 28'],
  ['ألعبُ وأفكّر', 'play', 'M-14 -14 h28 v28 h-28z M-6 -6 h.1 M6 6 h.1 M6 -6 h.1 M-6 6 h.1'],
  ['أكتبُ في دفتري', 'write', 'M-12 14 l4 -12 l16 -16 l8 8 l-16 16z M-8 2 l8 8'],
  ['رياضيات', 'math', 'M-12 0 h24 M0 -12 v24'],
  ['الجملةُ الهرميّة', 'pyr', 'M0 -15 L15 13 H-15Z M-8 3 H8 M-4 -5 H4'],
  ['خريطتي', 'map', 'M-15 -11 L-5 -15 L5 -11 L15 -15 V11 L5 15 L-5 11 L-15 15Z M-5 -15 V11 M5 -11 V15'],
  ['رسالةٌ سرّيّةٌ من سامي', 'secret', 'M-11 -2 h22 v16 h-22z M-7 -2 v-6 a7 7 0 0 1 14 0 v6'],
  ['المحقّقُ الصغير', 'det', 'M-4 -4 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M3 3 L14 14'],
];
const AR = ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨'];
const hgt = g => 1350 + (g.pyr ? 270 : 0) + (g.map ? 300 : 0) + (g.secret ? 420 : 0) + (g.map && g.secret ? 180 : 0) + (g.det ? 330 : 0) + (g.map && g.det ? 120 : 0);
// رموز الشيفرة: ٧ أشكال × لونين
const SH = ['<circle r="13"/>', '<rect x="-12" y="-12" width="24" height="24" rx="3"/>', '<path d="M0-14 L14 12 H-14Z"/>', '<path d="M0-15 L4-5 15-5 6 2 10 14 0 7 -10 14 -6 2 -15-5 -4-5Z"/>', '<path d="M0 13 C-18 0 -12 -15 0 -6 C12 -15 18 0 0 13Z"/>', '<path d="M0-15 L14 0 0 15 -14 0Z"/>', '<path d="M-5-14h10v9h9v10h-9v9h-10v-9h-9v-10h9z"/>'];
const SC = ['#E11D48', '#0284C7'];
const sym = i => `<svg viewBox="-17 -17 34 34" width="46" height="46"><g fill="${SC[Math.floor(i / 7) % 2]}">${SH[i % 7]}</g></svg>`;
const DECOY = 'سشصطفقكلهوزخذغثبدر';
function secret([msg, hint], c) {
  const letters = [...new Set([...msg.replace(/ /g, '')])];
  const extra = [...DECOY].filter(ch => !letters.includes(ch)).slice(0, 2);
  const keys = [...letters, ...extra].map((ch, k) => [ch, k]).sort((a, b) => (a[0].charCodeAt(0) * 7 + a[1] * 13) % 17 - (b[0].charCodeAt(0) * 7 + b[1] * 13) % 17);
  const idx = Object.fromEntries(keys.map(([ch], k) => [ch, k]));
  const keyRow = `<div class="kr">${keys.map(([ch], k) => `<span class="ky">${sym(k)}<b>${ch}</b></span>`).join('')}</div>`;
  const msgRow = `<div class="mr">${msg.split(' ').map(w => `<span class="mw">${[...w].map(ch => `<span class="mc">${sym(idx[ch])}<span class="mb" style="border-color:${c}"></span></span>`).join('')}</span>`).join('')}</div>`;
  return [`🔒 ${hint}`, `<div class="sc"><div class="im sami">${P2('sami')}</div><div style="flex:1;display:flex;flex-direction:column;gap:10px;align-items:center"><div class="kt">المفتاح:</div>${keyRow}${msgRow}</div></div>`];
}
// الهرم: الكلمة في القمّة، ثمّ أسطر تتّسع، يزيد التلميذ كلمة أو أكثر في كلّ سطر
const detective = ([sent, hint], c) => [`🔍 ${hint}`, `<div class="dv"><div class="im sami" style="width:140px;height:140px">${P2('sami')}</div><div class="dq"><div class="ds">«سامي كتبَ هذه الجملةَ مستعجلاً… مَن يكشفُ أخطاءَه؟»</div><div class="dt2">${C(sent, sent.length > 45 ? 32 : 38)}</div><div class="dr">أضعُ خطّاً تحتَ الخطأ، وأكتبُ الجملةَ صحيحةً:</div><span class="dl"></span></div></div>`];
const pyramid = ([w, n]) => `<div class="py">${C(w, 40)}${Array.from({ length: n - 1 }, (_, k) => `<span class="pl" style="width:${34 + (k + 1) * 60 / (n - 1)}%"></span>`).join('')}</div>`;

function card(g) {
  const sec = ([t, key, icon], k) => {
    const v = key === 'pyr' ? ['أزيدُ كلمةً في كلِّ سطرٍ حتّى تصيرَ جملة', pyramid(g.pyr)] : key === 'secret' ? secret(g.secret, g.c) : key === 'det' ? detective(g.det, g.c) : g[key];
    const [head, body] = Array.isArray(v) ? v : [null, v];
    const c = key === 'math' ? '#0F766E' : key === 'pyr' ? '#B45309' : key === 'map' ? '#15803D' : key === 'secret' ? '#111827' : key === 'det' ? '#B91C1C' : g.c;
    const fl = { read: 1.45, play: 1.15, write: g.fw || 0.85, math: 0.95, pyr: 1.65, map: 2.1 }[key];
    return `<div class="tk" style="border-color:${c};flex:${['map', 'secret', 'det'].includes(key) ? 'none' : fl}">
      <div class="th" style="background:${c}"><svg viewBox="-20 -20 40 40" width="34" height="34"><path d="${icon}" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${AR[k]}. ${t}</b>${head ? `<span class="hq">${head}</span>` : ''}</div>
      <div class="bd">${body}</div></div>`;
  };
  return `<div class="card" style="--c:${g.c};--l:${g.l};height:${hgt(g)}px">
    <div class="top">
      <div class="st"><svg viewBox="-50 -50 100 100" width="86" height="86"><path d="M0-44 L12-14 44-12 19 8 27 40 0 22 -27 40 -19 8 -44-12 -12-14Z" fill="#FFD23F" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><circle cx="-9" cy="2" r="4" fill="#3b2a00"/><circle cx="9" cy="2" r="4" fill="#3b2a00"/><path d="M-9 13 q9 8 18 0" stroke="#3b2a00" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg></div>
      <div><div class="gt">نجومُ البراعم</div><div class="dt">${DAY.name} · عشرُ دقائقَ من المتعة</div></div>
      <div class="gr">${g.name}</div>
    </div>
    <div class="sk"><svg viewBox="-20 -20 40 40" width="38" height="38"><circle r="16" fill="none" stroke="var(--c)" stroke-width="3.5"/><circle r="9" fill="none" stroke="var(--c)" stroke-width="3.5"/><circle r="3" fill="var(--c)"/></svg><b>مهارةُ اليوم:</b> ${g.skill}</div>
    ${TASKS.filter(t => !['pyr', 'map', 'secret', 'det'].includes(t[1]) || g[t[1]]).map(sec).join('')}
    <div class="ft"><b>أُرسلُ إلى الكروب:</b> ${g.secret ? 'قراءتي + دفتري + الرسالةَ السرّيّة 🔓' : g.det ? 'قراءتي + دفتري + ما كشفَه المحقّق 🔍' : 'تسجيلاً صوتيّاً لقراءتي + صورةَ دفتري'} ⟵ وأربحُ <span style="color:#F59E0B">★</span> نجمةَ اليوم</div>
  </div>`;
}

(async () => {
  const H = Math.max(...G.map(hgt));
  const cards = G.map(card); // استدعاء الصور قبل artCSS كي تُضمَّن
  const html = `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>${CSS}${artCSS()}
  body{margin:0;font-family:Cairo}
  .card{width:1080px;height:${H}px;box-sizing:border-box;padding:30px 38px;display:flex;flex-direction:column;gap:14px;
    background:radial-gradient(circle at 15% 8%,#fff 0,transparent 30%),linear-gradient(170deg,var(--l) 0%,#fff 55%,var(--l) 100%);position:relative;overflow:hidden}
  .card::before{content:'';position:absolute;inset:12px;border:6px dotted var(--c);border-radius:40px;opacity:.35;pointer-events:none}
  .top{display:flex;align-items:center;gap:18px;background:var(--c);color:#fff;border-radius:34px;padding:10px 24px;box-shadow:0 8px 0 rgba(0,0,0,.12)}
  .top>div:nth-child(2){flex:1}
  .gt{font-size:48px;font-weight:900;line-height:1.15}
  .dt{font-size:24px;font-weight:700;opacity:.95}
  .gr{background:#fff;color:var(--c);font-weight:900;font-size:30px;border-radius:24px;padding:4px 22px;white-space:nowrap}
  .sk{display:flex;align-items:center;gap:12px;background:#FFF7D6;border:4px solid #F59E0B;border-radius:26px;padding:6px 20px;font-size:27px;font-weight:700;color:#1e293b}
  .sk b{color:var(--c);font-weight:900}
  .tk{background:#fff;border:5px solid;border-radius:30px;flex:1;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 6px 0 rgba(0,0,0,.07)}
  .tk:nth-of-type(n){min-height:0}
  .th{color:#fff;display:flex;align-items:center;gap:12px;padding:3px 20px;font-size:28px;white-space:nowrap}
  .th .hq{font-size:23px;font-weight:700;opacity:.95;margin-right:6px;white-space:normal;line-height:1.3}
  .bd{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:6px 20px}
  .wrap{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center}
  .ch{border:4px solid;border-radius:22px;padding:0 18px;background:#fff;line-height:1.45}
  .op{border:4px solid #CBD5E1;min-width:80px;height:80px;display:inline-flex;align-items:center;justify-content:center;background:#F8FAFC;padding:0 10px;border-radius:40px}
  .pr{display:flex;align-items:center;gap:24px;width:100%;justify-content:center}
  .im{width:160px;height:160px;flex:none}
  .txt{line-height:1.8;text-align:center}
  .bx{display:inline-block;width:70px;height:62px;border:4px solid #0F766E;border-radius:14px;background:#fff;vertical-align:middle}
  .bx.wd{width:260px;height:76px;border-color:var(--c);border-style:dashed}
  .mt{font-size:50px;font-weight:900;color:#0f172a;display:flex;align-items:center;gap:16px}
  .mt .sp{width:60px}
  .mq{font-size:31px;font-weight:700;color:#0f172a;text-align:center;line-height:1.6}
.py{display:flex;flex-direction:column;align-items:center;gap:5px;width:100%;padding-bottom:12px}
  .pl{display:block;height:26px;flex:none;border-bottom:4px dashed #B45309}
  .sc{display:flex;align-items:center;gap:18px;width:100%}
  .sami{width:150px;height:150px}
  .kt{font-size:24px;font-weight:900;color:#111827}
  .kr{display:grid;grid-template-columns:repeat(7,auto);gap:6px 14px;justify-content:center;background:#F8FAFC;border:3px solid #E2E8F0;border-radius:18px;padding:6px 10px}
  .ky{display:inline-flex;flex-direction:column;align-items:center;line-height:1}.ky b{font-size:26px;color:#111827;margin-top:2px}
  .mr{display:flex;gap:30px;justify-content:center;flex-wrap:wrap}
  .mw{display:flex;gap:6px}
  .mc{display:inline-flex;flex-direction:column;align-items:center;gap:4px}
  .mb{width:44px;height:44px;border:4px solid;border-radius:10px;background:#fff}
  .tbn{display:grid;gap:14px;width:100%}.tbn div{border:4px dashed;border-radius:18px;display:flex;flex-direction:column;align-items:center}.tbn b{font-size:30px;line-height:1.4}.tbn span{display:block;height:70px}
  .dv{display:flex;align-items:center;gap:18px;width:100%}.dq{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px}.ds{font-size:25px;font-weight:700;color:#7F1D1D;background:#FEF2F2;border-radius:16px;padding:2px 16px}.dt2{border:4px solid #B91C1C;border-radius:20px;padding:2px 20px;background:#FFFBEB}.dr{font-size:24px;font-weight:700;color:#334155}.dl{display:block;width:92%;height:40px;border-bottom:4px dashed #94A3B8}
  .tb2{display:grid;grid-template-columns:1fr 1fr;gap:16px;width:100%}.tb2 div{border:4px dashed #DB2777;border-radius:18px;display:flex;flex-direction:column;align-items:center}.tb2 b{font-size:40px;color:#DB2777;line-height:1.2}.tb2 span{display:block;height:70px}
  .ft{background:#1E293B;color:#fff;border-radius:26px;padding:12px 24px;font-size:27px;text-align:center;font-weight:600}
  </style></head><body>${cards.join('')}</body></html>`;
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: H } });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  // فحص: أي عنصر يخرج عن صندوق مهمّته
  const over = await p.evaluate(() => [...document.querySelectorAll('.tk')].map((e, i) => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('*')].some(c => { const b = c.getBoundingClientRect(); return b.height && (b.bottom > r.bottom + 1 || b.top < r.top - 1 || b.left < r.left - 1 || b.right > r.right + 1); }) ? `#${i + 1}` : ''; }).filter(Boolean));
  if (over.length) console.log('OVERFLOW (grade:task)', over.join(' '));
  const els = await p.$$('.card');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(out, `${DAY.id}-grade${G[i].n}.png`) });
  await b.close();
  console.log('cards', els.length);
})();
