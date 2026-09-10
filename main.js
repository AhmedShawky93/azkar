"use strict";

/* ===================== المحتوى ===================== */

const CATEGORIES = [
  ["morning", "أذكار الصباح", "☀"],
  ["evening", "أذكار المساء", "☾"],
  ["sleep", "أذكار النوم", "✧"],
  ["wake", "الاستيقاظ", "🌅"],
  ["prayer", "بعد الصلاة", "🕌"],
  ["wudu", "الوضوء", "💧"],
  ["mosque", "المسجد والأذان", "◈"],
  ["home", "المنزل", "⌂"],
  ["food", "الطعام والشراب", "☕"],
  ["travel", "السفر والركوب", "◇"],
  ["distress", "الهم والكرب", "♡"],
  ["illness", "المرض والعيادة", "✚"],
  ["weather", "المطر والرياح", "☁"],
  ["daily", "أذكار جامعة", "✦"],
  ["quranDua", "أدعية قرآنية", "📖"],
  ["ruqyah", "آيات الرقية", "❖"],
  ["rizq", "آيات الرزق", "🌿"],
  ["personal", "إضافاتي", "＋"]
];

const DB = [];

function add(id, cat, title, text, source, target = 1, note = "", url = "") {
  DB.push({ id, cat, title, text, source, target, note, url });
}

const IKHLAS =
"قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ﴿٤﴾";

const FALAQ =
"قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِنْ شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾";

const NAS =
"قُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴿١﴾ مَلِكِ النَّاسِ ﴿٢﴾ إِلَٰهِ النَّاسِ ﴿٣﴾ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ﴿٤﴾ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ﴿٥﴾ مِنَ الْجِنَّةِ وَالنَّاسِ ﴿٦﴾";

const KURSI =
"اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ";

const FATIHA =
"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾";

const SAYYID =
"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.";

for (const cat of ["morning", "evening"]) {
  add(`${cat}-sayyid`, cat, "سيد الاستغفار",
    SAYYID, "صحيح البخاري — سيد الاستغفار");

  add(`${cat}-protection`, cat, "بسم الله الذي لا يضر",
    "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",
    "سنن أبي داود والترمذي", 3, "ورد ثلاث مرات صباحًا ومساءً.");

  add(`${cat}-praise`, cat, "سبحان الله وبحمده",
    "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
    "صحيح مسلم", 100, "ورد مائة مرة صباحًا ومساءً.");

  for (const [id, title, text, surah] of [
    ["ikhlas", "سورة الإخلاص", IKHLAS, 112],
    ["falaq", "سورة الفلق", FALAQ, 113],
    ["nas", "سورة الناس", NAS, 114]
  ]) {
    add(`${cat}-${id}`, cat, title, text,
      `القرآن الكريم — سورة ${title.replace("سورة ", "")}؛ وفضل قراءتها في أبي داود والترمذي`,
      3, "وردت قراءة الإخلاص والمعوذتين ثلاث مرات صباحًا ومساءً.",
      `https://quran.com/${surah}`);
  }

  add(`${cat}-afiyah`, cat, "سؤال العفو والعافية",
    "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.",
    "سنن أبي داود");
}

add("morning-start", "morning", "اللهم بك أصبحنا",
  "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",
  "سنن أبي داود والترمذي");

add("evening-start", "evening", "اللهم بك أمسينا",
  "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.",
  "سنن الترمذي");

add("evening-refuge", "evening", "الاستعاذة بكلمات الله",
  "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
  "صحيح مسلم");

add("sleep-name", "sleep", "دعاء النوم",
  "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",
  "صحيح البخاري");

add("sleep-side", "sleep", "إذا أوى إلى فراشه",
  "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.",
  "صحيح البخاري وصحيح مسلم");

add("sleep-kursi", "sleep", "آية الكرسي", KURSI,
  "البقرة: 255؛ وحديث قراءتها عند النوم في صحيح البخاري",
  1, "", "https://quran.com/2/255");

add("sleep-subhan", "sleep", "التسبيح عند النوم",
  "سُبْحَانَ اللَّهِ.", "صحيح البخاري وصحيح مسلم",
  33, "من ذكر النوم: التسبيح 33، والتحميد 33، والتكبير 34.");

add("sleep-hamd", "sleep", "التحميد عند النوم",
  "الْحَمْدُ لِلَّهِ.", "صحيح البخاري وصحيح مسلم",
  33, "التحميد ثلاث وثلاثون مرة.");

add("sleep-akbar", "sleep", "التكبير عند النوم",
  "اللَّهُ أَكْبَرُ.", "صحيح البخاري وصحيح مسلم",
  34, "التكبير أربع وثلاثون مرة.");

add("wake-hamd", "wake", "عند الاستيقاظ",
  "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.",
  "صحيح البخاري");

add("wake-night", "wake", "من استيقظ من الليل",
  "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",
  "صحيح البخاري — حديث من تعار من الليل");

add("prayer-istighfar", "prayer", "الاستغفار",
  "أَسْتَغْفِرُ اللَّهَ.", "صحيح مسلم", 3,
  "ثلاث مرات بعد السلام من الصلاة.");

add("prayer-salam", "prayer", "اللهم أنت السلام",
  "اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ.",
  "صحيح مسلم");

for (const [id, title, text] of [
  ["subhan", "التسبيح", "سُبْحَانَ اللَّهِ."],
  ["hamd", "التحميد", "الْحَمْدُ لِلَّهِ."],
  ["akbar", "التكبير", "اللَّهُ أَكْبَرُ."]
]) {
  add(`prayer-${id}`, "prayer", title, text,
    "صحيح مسلم", 33,
    "من الصيغ الواردة: 33 تسبيحة و33 تحميدة و33 تكبيرة، وتمام المائة التهليل.");
}

add("prayer-tahlil", "prayer", "تمام المائة",
  "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
  "صحيح مسلم");

add("prayer-mani", "prayer", "اللهم لا مانع لما أعطيت",
  "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ.",
  "صحيح البخاري وصحيح مسلم");

add("wudu-after", "wudu", "بعد الوضوء",
  "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.",
  "صحيح مسلم");

add("bathroom-enter", "wudu", "قبل دخول الخلاء",
  "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ.",
  "صحيح البخاري وصحيح مسلم");

add("bathroom-exit", "wudu", "بعد الخروج من الخلاء",
  "غُفْرَانَكَ.",
  "سنن أبي داود والترمذي");

add("mosque-enter", "mosque", "دخول المسجد",
  "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.",
  "صحيح مسلم");

add("mosque-exit", "mosque", "الخروج من المسجد",
  "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ.",
  "صحيح مسلم");

//shawky 1
add("adhan-after", "mosque", "بعد الأذان",
  "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ.",
  "صحيح البخاري");

add("home-exit", "home", "الخروج من المنزل",
  "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",
  "سنن أبي داود والترمذي");

add("home-salam", "home", "السلام على أهل البيت",
  "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ.",
  "أصل السلام عند دخول البيوت: سورة النور، الآية 61",
  1, "تحية عامة، وليست دعاءً خاصًا بعدد محدد.");

add("food-before", "food", "قبل الطعام",
  "بِسْمِ اللَّهِ.",
  "صحيح البخاري وصحيح مسلم — الأمر بالتسمية عند الطعام");

add("food-forgot", "food", "إذا نسي التسمية في أول الطعام",
  "بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ.",
  "سنن أبي داود والترمذي");

add("food-after", "food", "بعد الطعام",
  "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا، وَرَزَقَنِيهِ، مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ.",
  "سنن أبي داود والترمذي");

add("food-host", "food", "الدعاء لصاحب الطعام",
  "اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ.",
  "صحيح مسلم");

add("food-drink", "food", "الدعاء لمن أطعم أو سقى",
  "اللَّهُمَّ أَطْعِمْ مَنْ أَطْعَمَنِي، وَاسْقِ مَنْ سَقَانِي.",
  "صحيح مسلم");

add("travel-dua", "travel", "دعاء السفر",
  "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ.\nسُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ.\nاللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا، وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ.",
  "صحيح مسلم");

add("travel-return", "travel", "عند الرجوع من السفر",
  "آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ.",
  "صحيح مسلم",
  1, "تُقال زيادة على دعاء السفر عند الرجوع.");

add("travel-stop", "travel", "عند النزول في مكان",
  "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
  "صحيح مسلم");

add("travel-farewell", "travel", "توديع المسافر",
  "أَسْتَوْدِعُ اللَّهَ دِينَكَ، وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ.",
  "سنن أبي داود والترمذي");

add("distress-worry", "distress", "الاستعاذة من الهم والحزن",
  "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ.",
  "صحيح البخاري");

add("distress-karb", "distress", "دعاء الكرب",
  "لَا إِلَٰهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ.",
  "صحيح البخاري وصحيح مسلم");

add("distress-yunus", "distress", "دعاء ذي النون",
  "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.",
  "من سورة الأنبياء، الآية 87",
  1, "مقتطف الدعاء من الآية، دون تخصيص عدد.",
  "https://quran.com/21/87");

add("distress-calamity", "distress", "عند المصيبة",
  "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا.",
  "صحيح مسلم");

add("distress-debt", "distress", "سؤال الكفاية بالحلال",
  "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.",
  "سنن الترمذي");

add("illness-shifa", "illness", "دعاء الشفاء",
  "اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا.",
  "صحيح البخاري وصحيح مسلم");

add("illness-visit", "illness", "عند عيادة المريض",
  "لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ.",
  "صحيح البخاري");

add("illness-seven", "illness", "سؤال الله شفاء المريض",
  "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ.",
  "سنن أبي داود والترمذي",
  7, "وردت سبع مرات عند عيادة المريض.");

add("illness-pain-name", "illness", "عند الألم — التسمية",
  "بِسْمِ اللَّهِ.",
  "صحيح مسلم",
  3, "يضع يده على موضع الألم، ويسمي ثلاثًا، ثم يقول الدعاء التالي سبعًا.");

add("illness-pain-dua", "illness", "عند الألم — الاستعاذة",
  "أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ.",
  "صحيح مسلم",
  7, "يقال سبع مرات بعد التسمية ثلاثًا. الدعاء لا يغني عن العلاج.");

add("weather-rain", "weather", "عند نزول المطر",
  "اللَّهُمَّ صَيِّبًا نَافِعًا.",
  "صحيح البخاري");

add("weather-after", "weather", "بعد نزول المطر",
  "مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ.",
  "صحيح البخاري وصحيح مسلم");

add("weather-wind", "weather", "عند هبوب الريح",
  "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَخَيْرَ مَا فِيهَا، وَخَيْرَ مَا أُرْسِلَتْ بِهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا، وَشَرِّ مَا فِيهَا، وَشَرِّ مَا أُرْسِلَتْ بِهِ.",
  "صحيح مسلم");

add("weather-heavy", "weather", "إذا تضرر الناس بكثرة المطر",
  "اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا، اللَّهُمَّ عَلَى الْآكَامِ وَالظِّرَابِ، وَبُطُونِ الْأَوْدِيَةِ، وَمَنَابِتِ الشَّجَرِ.",
  "صحيح البخاري وصحيح مسلم");

add("daily-light", "daily", "كلمتان خفيفتان",
  "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.",
  "صحيح البخاري وصحيح مسلم");

add("daily-hawqala", "daily", "لا حول ولا قوة إلا بالله",
  "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",
  "صحيح البخاري وصحيح مسلم");

add("daily-four", "daily", "أحب الكلام إلى الله",
  "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ.",
  "صحيح مسلم");

add("daily-guidance", "daily", "الهدى والتقى",
  "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى، وَالتُّقَى، وَالْعَفَافَ، وَالْغِنَى.",
  "صحيح مسلم");

add("daily-heart", "daily", "ثبات القلب",
  "يَا مُقَلِّبَ الْقُلُوبِ، ثَبِّتْ قَلْبِي عَلَى دِينِكَ.",
  "سنن الترمذي");

add("daily-forgive", "daily", "العفو",
  "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي.",
  "سنن الترمذي — دعاء ليلة القدر",
  1, "يجوز الدعاء به عمومًا، وورد في سؤال عائشة عن ليلة القدر.");

add("daily-council", "daily", "كفارة المجلس",
  "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ.",
  "سنن أبي داود والترمذي");

add("daily-sneeze", "daily", "عند العطاس",
  "الْحَمْدُ لِلَّهِ.",
  "صحيح البخاري",
  1, "يقول السامع: يرحمك الله، ويرد العاطس: يهديكم الله ويصلح بالكم.");

add("daily-anger", "daily", "عند الغضب",
  "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ.",
  "صحيح البخاري وصحيح مسلم");

add("daily-salah", "daily", "الصلاة الإبراهيمية",
  "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ.",
  "صحيح البخاري — من الصيغ الواردة للصلاة على النبي ﷺ");

const QURAN_DUAS = [
  ["good", "خير الدنيا والآخرة",
    "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.",
    "البقرة", 2, 201],
  ["hearts", "ربنا لا تزغ قلوبنا",
    "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ.",
    "آل عمران", 3, 8],
  ["mercy", "طلب المغفرة والرحمة",
    "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ.",
    "الأعراف", 7, 23],
  ["parents", "الدعاء للوالدين",
    "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا.",
    "الإسراء", 17, 24],
  ["knowledge", "طلب العلم",
    "رَبِّ زِدْنِي عِلْمًا.",
    "طه", 20, 114],
  ["chest", "انشراح الصدر",
    "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي ۝ يَفْقَهُوا قَوْلِي.",
    "طه", 20, 25],
  ["family", "صلاح الأسرة",
    "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا.",
    "الفرقان", 25, 74],
  ["need", "دعاء موسى عليه السلام",
    "رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ.",
    "القصص", 28, 24],
  ["prayer", "المحافظة على الصلاة",
    "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ.",
    "إبراهيم", 14, 40],
  ["forgive", "للوالدين والمؤمنين",
    "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ.",
    "إبراهيم", 14, 41],
  ["accept", "طلب القبول",
    "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ.",
    "البقرة", 2, 127]
];

for (const [id, title, text, name, surah, verse] of QURAN_DUAS) {
  add(`qdua-${id}`, "quranDua", title, text,
    id === "chest"
      ? "من سورة طه، الآيات 25–28"
      : `من سورة ${name}، الآية ${verse}`,
    1, "نص الدعاء من الآيات؛ قد لا يكون الآية كاملة. لا عدد مخصص هنا.",
    `https://quran.com/${surah}/${verse}`);
}

for (const [id, title, text, reference, path] of [
  ["fatiha", "سورة الفاتحة", FATIHA, "الفاتحة: 1–7", "1"],
  ["kursi", "آية الكرسي", KURSI, "البقرة: 255", "2/255"],
  ["ikhlas", "سورة الإخلاص", IKHLAS, "الإخلاص: 1–4", "112"],
  ["falaq", "سورة الفلق — الاستعاذة من الحسد", FALAQ, "الفلق: 1–5", "113"],
  ["nas", "سورة الناس", NAS, "الناس: 1–6", "114"]
]) {
  add(`ruqyah-${id}`, "ruqyah", title, text,
    `القرآن الكريم — ${reference}`, 1,
    "العداد لتنظيم القراءة فقط، وليس تحديدًا لعدد الرقية.",
    `https://quran.com/${path}`);
}

add("rizq-talaq", "rizq", "الرزق والتوكل",
  "وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا",
  "سورة الطلاق، الآية 3", 1, "", "https://quran.com/65/3");

add("rizq-razzaq", "rizq", "إن الله هو الرزاق",
  "إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ",
  "سورة الذاريات، الآية 58", 1, "", "https://quran.com/51/58");

add("rizq-creatures", "rizq", "رزق الخلق على الله",
  "وَمَا مِنْ دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا وَيَعْلَمُ مُسْتَقَرَّهَا وَمُسْتَوْدَعَهَا ۚ كُلٌّ فِي كِتَابٍ مُبِينٍ",
  "سورة هود، الآية 6", 1, "", "https://quran.com/11/6");

add("rizq-ankabut", "rizq", "الله يرزقها وإياكم",
  "وَكَأَيِّنْ مِنْ دَابَّةٍ لَا تَحْمِلُ رِزْقَهَا اللَّهُ يَرْزُقُهَا وَإِيَّاكُمْ ۚ وَهُوَ السَّمِيعُ الْعَلِيمُ",
  "سورة العنكبوت، الآية 60", 1, "", "https://quran.com/29/60");

add("rizq-nooh", "rizq", "الاستغفار في دعوة نوح",
  "فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا ﴿١٠﴾ يُرْسِلِ السَّمَاءَ عَلَيْكُمْ مِدْرَارًا ﴿١١﴾ وَيُمْدِدْكُمْ بِأَمْوَالٍ وَبَنِينَ وَيَجْعَلْ لَكُمْ جَنَّاتٍ وَيَجْعَلْ لَكُمْ أَنْهَارًا ﴿١٢﴾",
  "سورة نوح، الآيات 10–12", 1, "", "https://quran.com/71/10-12");

add("rizq-spend", "rizq", "الإنفاق",
  "قُلْ إِنَّ رَبِّي يَبْسُطُ الرِّزْقَ لِمَنْ يَشَاءُ مِنْ عِبَادِهِ وَيَقْدِرُ لَهُ ۚ وَمَا أَنْفَقْتُمْ مِنْ شَيْءٍ فَهُوَ يُخْلِفُهُ ۖ وَهُوَ خَيْرُ الرَّازِقِينَ",
  "سورة سبأ، الآية 39", 1, "", "https://quran.com/34/39");

/* ===================== الأدوات الأساسية ===================== */

const $ = id => document.getElementById(id);
const number = n => Number(n).toLocaleString("ar-EG");
const STORAGE_KEY = "tamanina-web-v2";

const PHRASES = [
  ["subhan", "سبحان الله"],
  ["hamd", "الحمد لله"],
  ["akbar", "الله أكبر"],
  ["tahlil", "لا إله إلا الله"],
  ["istighfar", "أستغفر الله"],
  ["hawqala", "لا حول ولا قوة إلا بالله"],
  ["salawat", "اللهم صل وسلم على نبينا محمد"]
];

function localDay(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

function recentDays(count) {
  const days = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - i);
    days.push(localDay(d));
  }
  return days;
}

function element(tag, className = "", text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(text, action, className = "") {
  const node = element("button", className, text);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

function heading(text, subtitle = "") {
  const wrap = element("div", "section-head");
  wrap.append(element("h2", "", text));
  if (subtitle) wrap.append(element("p", "muted", subtitle));
  return wrap;
}

let toastTimer;

function toast(text) {
  clearTimeout(toastTimer);
  $("toast").textContent = text;
  $("toast").hidden = false;
  toastTimer = setTimeout(() => {
    $("toast").hidden = true;
  }, 4200);
}

function normalize(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .toLowerCase();
}

function safeInt(value, fallback, min = 0, max = 1000000000) {
  return Number.isSafeInteger(value) && value >= min && value <= max
    ? value : fallback;
}

function defaults() {
  return {
    day: localDay(),
    counts: {},
    favorites: [],
    routine: ["morning-sayyid", "morning-praise", "sleep-name"],
    custom: [],
    beads: Object.fromEntries(PHRASES.map(([id]) => [id, 0])),
    selectedPhrase: "subhan",
    goal: 100,
    dark: window.matchMedia("(prefers-color-scheme: dark)").matches,
    font: 27,
    hideCompleted: false,
    vibration: false,
    history: {}
  };
}

function cleanState(raw) {
  const clean = defaults();
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw new Error("Invalid data");
  }

  clean.dark = typeof raw.dark === "boolean" ? raw.dark : clean.dark;
  clean.font = safeInt(raw.font, 27, 20, 46);
  clean.goal = safeInt(raw.goal, 100, 1, 100000);
  clean.hideCompleted = raw.hideCompleted === true;
  clean.vibration = raw.vibration === true;

  const usedIds = new Set(DB.map(item => item.id));

  if (Array.isArray(raw.custom)) {
    for (const item of raw.custom.slice(0, 500)) {
      if (!item || typeof item !== "object") continue;
      if (typeof item.id !== "string" ||
          !/^custom-[a-zA-Z0-9-]{1,100}$/.test(item.id) ||
          usedIds.has(item.id)) continue;
      if (typeof item.title !== "string" || !item.title.trim()) continue;
      if (typeof item.text !== "string" || !item.text.trim()) continue;

      usedIds.add(item.id);
      clean.custom.push({
        id: item.id,
        cat: "personal",
        title: item.title.trim().slice(0, 100),
        text: item.text.trim().slice(0, 10000),
        source: typeof item.source === "string"
          ? item.source.slice(0, 250) : "إضافة شخصية",
        target: safeInt(item.target, 1, 1, 10000),
        note: "محتوى شخصي؛ هدف القراءة اختياري وليس عددًا شرعيًا موثقًا.",
        url: "",
        personal: true
      });
    }
  }

  const all = [...DB, ...clean.custom];
  const ids = new Set(all.map(item => item.id));

  for (const field of ["favorites", "routine"]) {
    if (Array.isArray(raw[field])) {
      clean[field] = [...new Set(raw[field].filter(id => ids.has(id)))];
    }
  }

  if (raw.day === clean.day && raw.counts && typeof raw.counts === "object") {
    for (const item of all) {
      clean.counts[item.id] = safeInt(
        raw.counts[item.id], 0, 0, item.target
      );
    }
  }

  for (const [id] of PHRASES) {
    clean.beads[id] = safeInt(raw.beads?.[id], 0);
  }

  if (PHRASES.some(([id]) => id === raw.selectedPhrase)) {
    clean.selectedPhrase = raw.selectedPhrase;
  }

  const validDays = new Set(recentDays(365));
  if (raw.history && typeof raw.history === "object") {
    for (const [day, entry] of Object.entries(raw.history)) {
      if (!validDays.has(day) || !entry || typeof entry !== "object") continue;
      clean.history[day] = {
        reading: safeInt(entry.reading, 0),
        tasbih: safeInt(entry.tasbih, 0)
      };
    }
  }

  return clean;
}

let state = defaults();
let loadWarning = "";

try {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) state = cleanState(JSON.parse(stored));
} catch {
  loadWarning = "تعذر استرجاع البيانات المحفوظة. الموقع يعمل ببيانات افتراضية.";
}

let storageWarningShown = false;

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    if (!storageWarningShown) {
      storageWarningShown = true;
      toast("الحفظ المحلي غير متاح أو ممتلئ. صدّر نسخة احتياطية للاحتفاظ بتقدمك.");
    }
  }
}

function allItems() {
  return [...DB, ...state.custom];
}

function todayActivity() {
  return state.history[state.day] || { reading: 0, tasbih: 0 };
}

function record(type) {
  const entry = state.history[state.day] ||= { reading: 0, tasbih: 0 };
  entry[type] = Math.min(1000000000, entry[type] + 1);
}

function checkDay() {
  if (state.day === localDay()) return false;
  state.day = localDay();
  state.counts = {};

  const allowed = new Set(recentDays(365));
  for (const key of Object.keys(state.history)) {
    if (!allowed.has(key)) delete state.history[key];
  }
  save();
  return true;
}

function catInfo(id) {
  return CATEGORIES.find(cat => cat[0] === id) || [id, id, "✦"];
}

function completed(item) {
  return (state.counts[item.id] || 0) >= item.target;
}

function applyAppearance() {
  document.documentElement.dataset.theme = state.dark ? "dark" : "light";
  document.documentElement.style.setProperty("--reading-size", `${state.font}px`);
  $("themeButton").textContent = state.dark ? "☀" : "☾";
  $("themeButton").setAttribute(
    "aria-label", state.dark ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي"
  );
  $("fontDown").disabled = state.font <= 20;
  $("fontUp").disabled = state.font >= 46;
  document.querySelector('meta[name="theme-color"]').content =
    state.dark ? "#101a16" : "#115e4a";
}
//shawky 2
function updateDate() {
    const now = new Date();
    const gregorian = new Intl.DateTimeFormat("ar-EG", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(now);
  
    let hijri = "";
    try {
      hijri = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(now);
    } catch {}
  
    $("dateLabel").textContent =
      gregorian + (hijri ? ` • ${hijri}` : "");
    $("dateLabel").title =
      "التاريخ الهجري بحسب تقويم المتصفح، وقد يختلف عن الرؤية المحلية.";
  }
  
  /* ===================== التنقل ===================== */
  
  const PAGES = [
    ["home", "الرئيسية", "⌂"],
    ["library", "كل الأذكار", "📚"],
    ["routine", "وردي اليومي", "✓"],
    ["favorites", "المفضلة", "★"],
    ["tasbih", "السبحة الإلكترونية", "◉"],
    ["stats", "الإحصائيات", "▥"],
    ["settings", "الإعدادات والنسخ الاحتياطي", "⚙"]
  ];
  
  let currentPage = "home";
  let currentCategory = "";
  let searchQuery = "";
  
  function navigate(page, category = "") {
    currentPage = page;
    currentCategory = category;
    searchQuery = "";
    render();
    $("view").focus({ preventScroll: true });
    $("view").scrollIntoView({
      behavior: "auto",
      block: "start"
    });
  }
  
  function renderNavigation() {
    $("mainNav").replaceChildren();
    $("categoryNav").replaceChildren();
  
    for (const [id, title, icon] of PAGES) {
      const node = button(`${icon} ${title}`, () => navigate(id));
      node.setAttribute("aria-pressed", String(currentPage === id));
      $("mainNav").append(node);
    }
  
    for (const [id, title, icon] of CATEGORIES) {
      const node = button("", () => navigate("category", id));
      node.append(
        element("span", "", `${icon} ${title}`),
        element("small", "", number(
          allItems().filter(item => item.cat === id).length
        ))
      );
      node.setAttribute("aria-pressed", String(
        currentPage === "category" && currentCategory === id
      ));
      $("categoryNav").append(node);
    }
  }
  
  function pageTitle() {
    if (currentPage === "category") return catInfo(currentCategory)[1];
    return PAGES.find(page => page[0] === currentPage)?.[1] || "طمأنينة";
  }
  
  function render() {
    checkDay();
    updateDate();
    applyAppearance();
    renderNavigation();
  
    $("pageTitle").textContent = pageTitle();
    document.title = `${pageTitle()} | طمأنينة`;
    $("view").replaceChildren();
  
    switch (currentPage) {
      case "home": renderHome(); break;
      case "tasbih": renderTasbih(); break;
      case "stats": renderStats(); break;
      case "settings": renderSettings(); break;
      default: renderLibrary();
    }
  }
  
  /* ===================== بطاقات الأذكار ===================== */
  
  async function copyItem(item) {
    const text = `${item.title}\n\n${item.text}\n\nالمصدر: ${item.source}`;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      toast("تم نسخ النص والمصدر.");
    } catch {
      toast("النسخ التلقائي غير متاح هنا؛ يمكنك تحديد النص ونسخه يدويًا.");
    }
  }
  
  function createCard(item, onListChange = () => {}) {
    const card = element("article", "box card");
    const top = element("div", "card-head");
    const titleWrap = element("div");
  
    titleWrap.append(
      element("span", "pill",
        item.personal ? "محتوى شخصي" : catInfo(item.cat)[1]),
      element("h3", "", item.title)
    );
  
    const favorite = button("", () => {
      const exists = state.favorites.includes(item.id);
      state.favorites = exists
        ? state.favorites.filter(id => id !== item.id)
        : [...state.favorites, item.id];
      save();
      refresh();
      if (currentPage === "favorites") onListChange();
    }, "favorite");
  
    top.append(titleWrap, favorite);
    card.append(top, element("p", "reading", item.text));
  
    const source = element("p", "source");
    if (item.url) {
      const link = element("a", "", item.source);
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      source.append(link);
    } else {
      source.textContent = item.source;
    }
    card.append(source);
  
    card.append(element("p", "note",
      item.note || (
        item.target === 1
          ? "العداد لتسجيل القراءة في التطبيق؛ لا يدل وحده على عدد تعبدي مخصوص."
          : "راجع المصدر والملاحظة لمعرفة سياق الذكر وعدده."
      )
    ));
  
    if (item.cat === "prayer") {
      card.append(element("p", "source",
        "يمكن تصفير هذا القسم بعد كل صلاة لاستخدام العدادات من جديد."));
    }
  
    const actions = element("div", "row actions");
  
    const countButton = button("", () => {
      if (checkDay()) {
        render();
        toast("بدأ يوم جديد، وتم تجديد عدادات الأذكار.");
        return;
      }
  
      const value = state.counts[item.id] || 0;
      if (value >= item.target) return;
  
      state.counts[item.id] = value + 1;
      record("reading");
      save();
      refresh();
  
      if (state.hideCompleted && completed(item)) {
        onListChange();
      }
    }, "primary counter");
  
    const resetButton = button("↺", () => {
      if (checkDay()) {
        render();
        return;
      }
      if (!state.counts[item.id]) return;
      if (!confirm(`تصفير عداد «${item.title}»؟`)) return;
      state.counts[item.id] = 0;
      save();
      refresh();
    });
    resetButton.setAttribute("aria-label", `تصفير عداد ${item.title}`);
  
    const progress = element("progress");
    progress.max = item.target;
    progress.setAttribute("aria-label", `تقدم قراءة ${item.title}`);
  
    actions.append(countButton, resetButton);
    card.append(actions, progress);
  
    const extras = element("div", "row actions");
  
    const routineButton = button("", () => {
      const exists = state.routine.includes(item.id);
      state.routine = exists
        ? state.routine.filter(id => id !== item.id)
        : [...state.routine, item.id];
      save();
      refresh();
      if (currentPage === "routine") onListChange();
    });
  
    extras.append(
      routineButton,
      button("نسخ النص", () => copyItem(item))
    );
  
    if (item.personal) {
      extras.append(button("حذف", () => {
        if (!confirm(`حذف الإضافة الشخصية «${item.title}»؟`)) return;
  
        state.custom = state.custom.filter(entry => entry.id !== item.id);
        state.favorites = state.favorites.filter(id => id !== item.id);
        state.routine = state.routine.filter(id => id !== item.id);
        delete state.counts[item.id];
        save();
        render();
        toast("تم حذف الإضافة.");
      }, "danger"));
    }
  
    card.append(extras);
  
    function refresh() {
      const value = state.counts[item.id] || 0;
      const done = value >= item.target;
      const isFavorite = state.favorites.includes(item.id);
      const inRoutine = state.routine.includes(item.id);
  
      card.classList.toggle("completed", done);
      favorite.textContent = isFavorite ? "★" : "☆";
      favorite.setAttribute("aria-pressed", String(isFavorite));
      favorite.setAttribute("aria-label",
        `${isFavorite ? "إزالة من" : "إضافة إلى"} المفضلة: ${item.title}`);
  
      routineButton.textContent = inRoutine ? "✓ في وردي" : "＋ أضف لوردي";
      routineButton.setAttribute("aria-pressed", String(inRoutine));
  
      countButton.textContent = done
        ? `اكتمل ✓ ${number(value)} / ${number(item.target)}`
        : `اضغط للعدّ ${number(value)} / ${number(item.target)}`;
  
      countButton.setAttribute("aria-label",
        `${item.title}: ${number(value)} من ${number(item.target)}. ${
          done ? "اكتمل" : "اضغط لزيادة العداد"
        }`);
  
      countButton.disabled = done;
      resetButton.disabled = value === 0;
      progress.value = value;
    }
  
    refresh();
    return card;
  }
  
  /* ===================== المكتبة والبحث ===================== */
  
  function pageItems() {
    const items = allItems();
  
    if (currentPage === "category") {
      return items.filter(item => item.cat === currentCategory);
    }
    if (currentPage === "favorites") {
      return items.filter(item => state.favorites.includes(item.id));
    }
    if (currentPage === "routine") {
      return state.routine
        .map(id => items.find(item => item.id === id))
        .filter(Boolean);
    }
  
    return items;
  }
  
  function openAddDialog() {
    if (state.custom.length >= 500) {
      toast("وصلت إلى الحد المحلي: 500 إضافة شخصية.");
      return;
    }
    $("addForm").reset();
    $("addDialog").showModal();
  }
  
  function renderLibrary() {
    const view = $("view");
    view.append(heading(pageTitle(),
      currentPage === "routine"
        ? "اختياراتك الشخصية للقراءة اليومية. يمكنك تعديلها من زر «أضف لوردي»."
        : "اقرأ، وابحث، وأضف للمفضلة، وتابع تقدمك."
    ));
  
    if (currentCategory === "rizq" || currentCategory === "ruqyah") {
      view.append(element("p", "note",
        "الآيات للقراءة والتدبر والدعاء، دون وعد بنتيجة مضمونة أو تخصيص عدد بلا دليل. الرقية لا تغني عن الرعاية الطبية عند الحاجة."
      ));
    }
  
    const toolbar = element("div", "toolbar");
    const search = element("input");
    search.type = "search";
    search.placeholder = "ابحث بالنص أو العنوان أو المصدر…";
    search.value = searchQuery;
    search.setAttribute("aria-label", "البحث في القسم الحالي");
    toolbar.append(search, button("＋ إضافة شخصية", openAddDialog));
    view.append(toolbar);
  
    const controls = element("div", "row between");
    const summary = element("p", "muted");
    const buttons = element("div", "row");
  
    const toggle = button("", () => {
      state.hideCompleted = !state.hideCompleted;
      save();
      updateList();
    });
  
    buttons.append(toggle, button("تصفير هذه المجموعة", () => {
      const list = pageItems();
      if (!list.length) return;
      if (!confirm("تصفير جميع عدادات هذه المجموعة، بما فيها العناصر المخفية؟")) return;
  
      checkDay();
      for (const item of list) state.counts[item.id] = 0;
      save();
      updateList();
      toast("تم تصفير العدادات؛ سجل النشاط السابق لم يُحذف.");
    }));
  
    controls.append(summary, buttons);
    view.append(controls);
  
    const grid = element("div", "grid");
    view.append(grid);
  
    function updateList() {
      grid.replaceChildren();
      const list = pageItems();
      const query = normalize(searchQuery.trim());
  
      const matches = list.filter(item => {
        const searchable = [
          item.title, item.text, item.source, catInfo(item.cat)[1]
        ].join(" ");
  
        return normalize(searchable).includes(query) &&
          (!state.hideCompleted || !completed(item));
      });
  
      summary.textContent =
        `${number(matches.length)} بطاقة معروضة • ${
          number(list.filter(completed).length)
        } مكتملة من ${number(list.length)}`;
  
      toggle.textContent = state.hideCompleted ? "إظهار المكتمل" : "إخفاء المكتمل";
      toggle.setAttribute("aria-pressed", String(state.hideCompleted));
  
      for (const item of matches) {
        grid.append(createCard(item, updateList));
      }
  
      if (!matches.length) {
        const empty = element("div", "box empty");
        empty.append(
          element("h3", "", list.length ? "لا توجد نتائج ظاهرة" : "القائمة فارغة"),
          element("p", "muted",
            list.length
              ? "جرّب كلمة أخرى أو أظهر الأذكار المكتملة."
              : currentPage === "favorites"
                ? "اضغط على النجمة بجوار أي ذكر لإضافته هنا."
                : currentPage === "routine"
                  ? "أضف ما تختاره من المكتبة إلى وردك."
                  : "أضف ذكرًا أو دعاءً شخصيًا للبدء."
          ),
          button("تصفح كل الأذكار", () => navigate("library"), "primary")
        );
        grid.append(empty);
      }
    }
  
    search.addEventListener("input", () => {
      searchQuery = search.value;
      updateList();
    });
  
    updateList();
  }
  
  /* ===================== الصفحة الرئيسية ===================== */
  
  function statBox(value, title) {
    const box = element("div", "box stat");
    box.append(
      element("strong", "", number(value)),
      element("span", "", title)
    );
    return box;
  }
  
  function renderHome() {
    const view = $("view");
  
    const hero = element("section", "hero");
    hero.append(
      element("span", "pill", "لحظات من الذكر وسط يومك"),
      element("h1", "", "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ"),
      element("p", "", "من سورة الرعد، الآية 28"),
      element("p", "", "ابدأ بما تيسر، وابنِ وردك الشخصي، وارجع إليه متى شئت.")
    );
  
    const quick = element("div", "row");
    quick.append(
      button("☀ أذكار الصباح", () => navigate("category", "morning")),
      button("☾ أذكار المساء", () => navigate("category", "evening")),
      button("◉ افتح السبحة", () => navigate("tasbih"))
    );
    hero.append(quick);
    view.append(hero);
  
    const activity = todayActivity();
    const stats = element("div", "stats");
    stats.append(
      statBox(allItems().length, "بطاقات في المكتبة"),
      statBox(allItems().filter(completed).length, "بطاقات أكملتها اليوم"),
      statBox(activity.reading, "ضغطات عدادات القراءة اليوم"),
      statBox(activity.tasbih, "تسبيحات مسجلة اليوم")
    );
    view.append(stats);
  
    const routine = allItems().filter(item => state.routine.includes(item.id));
    const done = routine.filter(completed).length;
    const routineBox = element("section", "box");
    const routineRow = element("div", "row between");
  
    routineRow.append(
      element("h2", "", "وردك اليومي"),
      button("افتح وردي ←", () => navigate("routine"), "primary")
    );
  
    routineBox.append(routineRow, element("p", "muted",
      routine.length
        ? `أكملت ${number(done)} من ${number(routine.length)} بطاقة في وردك.`
        : "اختر أذكارك من المكتبة وأضفها إلى وردك."
    ));
  
    if (routine.length) {
      const progress = element("progress");
      progress.max = routine.length;
      progress.value = done;
      progress.setAttribute("aria-label", "تقدم الورد اليومي");
      routineBox.append(progress);
    }
    view.append(routineBox);
  
    view.append(heading("اختر وقتك أو حالك", "أقسام متنوعة للوصول السريع."));
    const categories = element("div", "categories");
  
    for (const [id, title, icon] of CATEGORIES) {
      const node = button("", () => navigate("category", id), "category");
      node.append(
        element("span", "", icon),
        element("strong", "", title),
        element("small", "", `${number(
          allItems().filter(item => item.cat === id).length
        )} بطاقة`)
      );
      categories.append(node);
    }
    view.append(categories);
  
    view.append(heading("اقتراح للقراءة", "اختيار يتغير يوميًا، وليس تخصيصًا تعبديًا لهذا اليوم."));
    const suggestions = DB.filter(item => item.cat === "quranDua");
    const seed = Number(localDay().replaceAll("-", ""));
    view.append(createCard(suggestions[seed % suggestions.length]));
  
    view.append(element("p", "note",
      "عدد البطاقات يشمل بعض النصوص المتكررة في سياقات مختلفة، مثل الصباح والمساء، ولكل سياق عداده المستقل."
    ));
  }
  
  /* ===================== السبحة الإلكترونية ===================== */
  
  function renderTasbih() {
    const view = $("view");
    view.append(heading("السبحة الإلكترونية",
      "عداد مستقل لكل عبارة، وهدف شخصي قابل للتعديل."
    ));
  
    const panel = element("section", "box tasbih");
    const choices = element("div", "tasbih-options");
    const phraseTitle = element("h2");
    const dial = button("", increment, "dial");
    const value = element("strong");
    value.setAttribute("aria-hidden", "true");
  
    dial.append(value, element("span", "", "اضغط للتسبيح"));
    const progress = element("progress");
    progress.setAttribute("aria-label", "التقدم نحو الهدف الشخصي الحالي");
  
    const info = element("p", "muted");
  
    for (const [id, text] of PHRASES) {
      const choice = button(text, () => {
        state.selectedPhrase = id;
        save();
        refresh();
      });
      choice.dataset.phrase = id;
      choices.append(choice);
    }
  
    const goalLabel = element("label");
    goalLabel.append(element("span", "", "هدفك الشخصي لكل دورة"));
    const goal = element("input");
    goal.type = "number";
    goal.min = "1";
    goal.max = "100000";
    goal.value = state.goal;
    goal.style.maxWidth = "180px";
    goal.style.margin = "10px";
    goalLabel.append(goal);
  
    goal.addEventListener("change", () => {
      const next = Number(goal.value);
      if (!Number.isInteger(next) || next < 1 || next > 100000) {
        goal.value = state.goal;
        toast("أدخل هدفًا صحيحًا بين 1 و100000.");
        return;
      }
      state.goal = next;
      save();
      refresh();
    });
  
    const reset = button("تصفير العبارة الحالية", () => {
      if (!confirm("تصفير عداد هذه العبارة فقط؟")) return;
      state.beads[state.selectedPhrase] = 0;
      save();
      refresh();
    });
  
    panel.append(
      choices,
      phraseTitle,
      dial,
      progress,
      info,
      goalLabel,
      element("br"),
      reset,
      element("p", "note",
        "الأهداف هنا تنظيمية من اختيارك وليست أعدادًا تعبدية ثابتة. يمكنك استخدام مفتاح المسافة أو Enter بعد تحديد الدائرة."
      )
    );
  
    view.append(panel);
  
    function increment() {
      if (checkDay()) updateDate();
  
      const id = state.selectedPhrase;
      if (state.beads[id] >= 1000000000) {
        toast("وصل العداد إلى حده؛ يمكنك تصفيره للبدء من جديد.");
        return;
      }
  
      state.beads[id]++;
      record("tasbih");
  
      if (state.beads[id] % state.goal === 0) {
        toast("وصلت إلى هدفك الشخصي لهذه الدورة.");
        if (state.vibration && typeof navigator.vibrate === "function") {
          try { navigator.vibrate(80); } catch {}
        }
      }
  
      save();
      refresh();
    }
  
    function refresh() {
      const id = state.selectedPhrase;
      const text = PHRASES.find(phrase => phrase[0] === id)[1];
      const count = state.beads[id];
      const cycles = Math.floor(count / state.goal);
  
      phraseTitle.textContent = text;
      phraseTitle.style.marginTop = "24px";
      value.textContent = number(count);
      dial.setAttribute("aria-label",
        `${text}. العدد ${number(count)}. اضغط لزيادة واحدة.`);
  
      progress.max = state.goal;
      progress.value = count > 0 && count % state.goal === 0
        ? state.goal : count % state.goal;
  
      info.textContent =
        `${number(cycles)} دورة مكتملة • الهدف ${number(state.goal)} • ` +
        `إجمالي التسبيحات المسجلة اليوم ${number(todayActivity().tasbih)}`;
  
      choices.querySelectorAll("button").forEach(node => {
        node.setAttribute("aria-pressed", String(node.dataset.phrase === id));
      });
    }
  
    refresh();
  }
  
  /* ===================== الإحصائيات ===================== */
  
  function renderStats() {
    const view = $("view");
    view.append(heading("إحصائيات نشاطك",
      "سجل محلي للنشاط، وليس مقياسًا للأجر أو قبول العبادة."
    ));
  
    const days = recentDays(30);
    const totals = days.reduce((result, day) => {
      const entry = state.history[day];
      if (entry) {
        result.reading += entry.reading;
        result.tasbih += entry.tasbih;
        if (entry.reading + entry.tasbih > 0) result.active++;
      }
      return result;
    }, { reading: 0, tasbih: 0, active: 0 });
  
    const stats = element("div", "stats");
    stats.append(
      statBox(totals.active, "أيام نشطة خلال 30 يومًا"),
      statBox(totals.reading, "ضغطات قراءة خلال 30 يومًا"),
      statBox(totals.tasbih, "تسبيحات خلال 30 يومًا"),
      statBox(state.favorites.length, "بطاقات في المفضلة")
    );
    view.append(stats);
  
    const chart = element("section", "box");
    chart.append(element("h2", "", "النشاط خلال آخر 14 يومًا"));
  
    const chartDays = recentDays(14);
    const values = chartDays.map(day => {
      const entry = state.history[day];
      return entry ? entry.reading + entry.tasbih : 0;
    });
    const max = Math.max(1, ...values);
    const rows = element("div", "calendar");
  
    chartDays.forEach((day, index) => {
      const row = element("div", "history-row");
      const date = new Date(`${day}T12:00:00`);
      const label = day === localDay()
        ? "اليوم"
        : date.toLocaleDateString("ar-EG", { day: "numeric", month: "short" });
  
      const track = element("div", "track");
      track.setAttribute("aria-hidden", "true");
      const bar = element("div", "bar");
      bar.style.width = `${values[index] / max * 100}%`;
      track.append(bar);
  
      row.append(
        element("span", "", label),
        track,
        element("strong", "", number(values[index]))
      );
      rows.append(row);
    });
  
    chart.append(rows);
    view.append(chart);
  
    view.append(heading("التقدم في أقسام المكتبة"));
    const grid = element("div", "grid");
  
    for (const [id, title] of CATEGORIES) {
      const items = allItems().filter(item => item.cat === id);
      if (!items.length) continue;
  
      const done = items.filter(completed).length;
      const box = element("div", "box");
      const progress = element("progress");
      progress.max = items.length;
      progress.value = done;
      progress.setAttribute("aria-label", `تقدم ${title}`);
  
      box.append(
        element("h3", "", title),
        element("p", "muted", `${number(done)} من ${number(items.length)} بطاقة مكتملة اليوم`),
        progress
      );
      grid.append(box);
    }
  
    view.append(grid, element("p", "note",
      "الإحصائيات تسجل ضغطات الزيادة؛ تصفير عداد لا يحذف النشاط السابق. يُحفظ سجل آخر 365 يومًا. عدادات الأذكار تتجدد يوميًا، أما السبحة فلا تتصفر تلقائيًا."
    ));
  }
  
  /* ===================== الإعدادات والنسخ الاحتياطي ===================== */
  
  function setting(title, description, control) {
    const box = element("div", "setting");
    box.append(
      element("h3", "", title),
      element("p", "muted", description),
      control
    );
    return box;
  }
  
  function exportBackup() {
    checkDay();
  
    const payload = {
      app: "tamanina",
      version: 1,
      exportedAt: new Date().toISOString(),
      state
    };
  
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8"
    });
  
    const url = URL.createObjectURL(blob);
    const link = element("a");
    link.href = url;
    link.download = `tamanina-backup-${localDay()}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    toast("تم طلب تنزيل النسخة الاحتياطية.");
  }
  
  function renderSettings() {
    const view = $("view");
    view.append(heading("الإعدادات", "خصص القراءة واحتفظ بنسخة من بياناتك."));
  
    const grid = element("div", "settings-grid");
    const appearance = element("section", "box");
    appearance.append(element("h2", "", "القراءة والمظهر"));
  
    appearance.append(setting(
      "الوضع الليلي",
      "اختيارك يُحفظ على هذا المتصفح.",
      button(state.dark ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي", () => {
        state.dark = !state.dark;
        save();
        render();
      })
    ));
  
    const fontRow = element("div", "row");
    const fontValue = element("strong", "", `${number(state.font)} بكسل`);
    const smaller = button("تصغير −", () => changeFont(-1));
    const larger = button("تكبير ＋", () => changeFont(1));
    smaller.disabled = state.font <= 20;
    larger.disabled = state.font >= 46;
    fontRow.append(smaller, fontValue, larger);
  
    appearance.append(setting(
      "حجم نص الأذكار",
      "يمكن تعديله أيضًا من الأزرار أعلى الصفحة.",
      fontRow
    ));
  
    const preview = element("p", "reading", "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ");
    appearance.append(preview);
  
    const vibration = button(
      state.vibration ? "الاهتزاز مفعّل" : "تفعيل الاهتزاز",
      () => {
        state.vibration = !state.vibration;
        save();
        render();
      }
    );
    vibration.setAttribute("aria-pressed", String(state.vibration));
  
    appearance.append(setting(
      "تنبيه الوصول لهدف السبحة",
      "اهتزاز خفيف على الأجهزة والمتصفحات الداعمة فقط.",
      vibration
    ));
  
    const data = element("section", "box");
    data.append(element("h2", "", "بياناتك"));
  
    const backupRow = element("div", "row");
    backupRow.append(
      button("تنزيل نسخة احتياطية", exportBackup, "primary"),
      button("استيراد نسخة", () => $("importFile").click())
    );
  
    data.append(setting(
      "نسخ احتياطي محلي",
      "يشمل إضافاتك ومفضلتك ووردك والعدادات والإعدادات. الاستيراد يستبدل البيانات الحالية.",
      backupRow
    ));
  
    data.append(setting(
      "إضافة محتوى شخصي",
      "أضف نصًا ومرجعه وهدف قراءة اختياريًا.",
      button("＋ إضافة ذكر أو دعاء", openAddDialog)
    ));
  
    data.append(setting(
      "تصفير عدادات الأذكار",
      "لا يحذف المفضلة أو السبحة أو الإحصائيات.",
      button("تصفير عدادات اليوم", () => {
        if (!confirm("تصفير كل عدادات الأذكار الحالية؟")) return;
        state.day = localDay();
        state.counts = {};
        save();
        render();
        toast("تم تصفير عدادات الأذكار.");
      })
    ));
  
    data.append(setting(
      "حذف جميع بيانات التطبيق",
      "يحذف إضافاتك ومفضلتك ووردك وإحصائياتك من هذا المتصفح. صدّر نسخة أولًا إن احتجت إليها.",
      button("حذف جميع بياناتي", () => {
        if (!confirm("هل تريد حذف جميع بياناتك المحلية؟ لا يمكن التراجع دون نسخة احتياطية.")) return;
  
        state = defaults();
        state.routine = [];
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {}
        save();
        render();
        toast("تمت إعادة ضبط بيانات التطبيق.");
      }, "danger")
    ));
  
    grid.append(appearance, data);
    view.append(grid);
  
    view.append(heading("عن المحتوى"));
    const about = element("div", "box");
    about.append(
      element("p", "",
        "هذه مكتبة مختارة، وليست حصرًا لجميع الأذكار. مراجع الأحاديث المذكورة إحالات عامة، وليست بديلًا عن مراجعة النص والتخريج تفصيليًا."
      ),
      element("p", "",
        "بعض النصوص لها صيغ متعددة صحيحة. الآيات المتعلقة بالرزق لا تعني تخصيص ورد مضمون النتائج، وأهداف السبحة الشخصية ليست أعدادًا شرعية."
      ),
      element("p", "muted",
        "الموقع يعمل محليًا دون مكتبات خارجية. روابط مراجع القرآن تحتاج اتصالًا بالإنترنت. لا يتضمن تشغيلًا صوتيًا أو مواقيت صلاة محسوبة."
      )
    );
    view.append(about);
  }
  
  /* ===================== النماذج والأحداث ===================== */
  
  function changeFont(delta) {
    state.font = Math.max(20, Math.min(46, state.font + delta));
    save();
    applyAppearance();
    if (currentPage === "settings") render();
  }
  
  $("fontDown").addEventListener("click", () => changeFont(-1));
  $("fontUp").addEventListener("click", () => changeFont(1));
  
  $("themeButton").addEventListener("click", () => {
    state.dark = !state.dark;
    save();
    applyAppearance();
    if (currentPage === "settings") render();
  });
  
  $("closeDialog").addEventListener("click", () => {
    $("addDialog").close();
  });
  
  $("addForm").addEventListener("submit", event => {
    event.preventDefault();
  
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
  
    const fields = new FormData(form);
    const title = String(fields.get("title") || "").trim();
    const text = String(fields.get("text") || "").trim();
    const source = String(fields.get("source") || "").trim();
    const target = Number(fields.get("target"));
  
    if (!title || !text) {
      toast("اكتب العنوان والنص، ولا تكتفِ بالمسافات.");
      return;
    }
    if (!Number.isInteger(target) || target < 1 || target > 10000) {
      toast("هدف القراءة يجب أن يكون عددًا صحيحًا بين 1 و10000.");
      return;
    }
    if (state.custom.length >= 500) {
      toast("وصلت إلى الحد الأقصى للإضافات الشخصية.");
      return;
    }
  
    let id;
    do {
      id = "custom-" + (
        globalThis.crypto?.randomUUID
          ? globalThis.crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`
      );
    } while (allItems().some(item => item.id === id));
  
    state.custom.push({
      id,
      cat: "personal",
      title: title.slice(0, 100),
      text: text.slice(0, 10000),
      source: source.slice(0, 250) || "إضافة شخصية — لم يُذكر مصدر",
      target,
      note: "محتوى شخصي؛ هدف القراءة اختياري وليس عددًا شرعيًا موثقًا.",
      url: "",
      personal: true
    });
  
    save();
    $("addDialog").close();
    navigate("category", "personal");
    toast("تم حفظ إضافتك الشخصية.");
  });
  
  $("importFile").addEventListener("change", async event => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
  
    if (file.size > 10 * 1024 * 1024) {
      toast("الملف كبير جدًا. الحد الأقصى 10 ميجابايت.");
      return;
    }
  
    try {
      const payload = JSON.parse(await file.text());
  
      if (!payload || payload.app !== "tamanina" || payload.version !== 1) {
        throw new Error("Unsupported backup");
      }
  
      const imported = cleanState(payload.state);
  
      if (!confirm(
        `استبدال بياناتك الحالية بهذه النسخة؟\n` +
        `الإضافات الشخصية: ${number(imported.custom.length)}\n` +
        `المفضلة: ${number(imported.favorites.length)}\n` +
        "يُفضّل تصدير بياناتك الحالية أولًا."
      )) return;
  
      state = imported;
      save();
      render();
      toast("تم استيراد النسخة. عدادات الأذكار القديمة لا تنتقل إلى يوم جديد.");
    } catch {
      toast("تعذر استيراد الملف. اختر نسخة JSON صالحة مُصدّرة من هذا التطبيق.");
    }
  });
  
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && checkDay()) render();
  });
  
  setInterval(() => {
    if (checkDay()) render();
  }, 30000);
  
  /* ===================== التشغيل ===================== */
  
  render();
  
  if (loadWarning) {
    toast(loadWarning);
  }
  
