export interface EssayRubricItem {
  id: string;
  criterionSi: string;
  marks: number;
}

export interface EssayPromptItem {
  id: string;
  subjectId: string;
  subjectLabelSi: string;
  partLabel: string;
  languageMode: 'sinhala' | 'bilingual';
  totalMarks: number;
  promptSi: string;
  promptEn?: string;
  rubric: EssayRubricItem[];
  modelAnswer: string;
}

export interface VoiceRecallCard {
  id: string;
  subjectId: string;
  lang: 'si-LK' | 'en-GB';
  categorySi: string;
  promptSi: string;
  expectedText: string;
  acceptedAliases: string[];
  meaningSi: string;
}

export interface PocketSheetItem {
  id: string;
  category: 'maths' | 'science' | 'gatha' | 'proverb';
  titleSi: string;
  content: string;
  meaningSi: string;
  audioLang: 'si-LK' | 'en-GB';
  audioText: string;
}

export interface PastPaperMeta {
  year: number;
  labelSi: string;
  paperFocusSi: string;
  durationMin: number;
  questionCount: number;
}

export const ESSAY_PROMPTS: EssayPromptItem[] = [
  {
    id: 'essay_maths_p2',
    subjectId: 'mathematics',
    subjectLabelSi: 'ගණිතය (Mathematics)',
    partLabel: 'Part II · Structured (10 Marks)',
    languageMode: 'sinhala',
    totalMarks: 10,
    promptSi:
      'අරය 7 cm වූ අර්ධ වෘත්තාකාර ලෝහ තහඩුවකින් (π = 22/7):\n(a) වක්‍ර චාපයේ දිග සොයන්න.\n(b) සම්පූර්ණ පරිමිතිය සොයන්න.\n(c) තහඩුවේ වර්ගඵලය සොයන්න.',
    rubric: [
      { id: 'r1', criterionSi: 'චාප දිග සූත්‍රය නිවැරදිව ලිවීම (½ × 2πr)', marks: 2 },
      { id: 'r2', criterionSi: 'වක්‍ර චාප දිග = 22 cm ලෙස සෙවීම', marks: 2 },
      { id: 'r3', criterionSi: 'කෙළින් විෂ්කම්භය (14 cm) එකතු කර පරිමිතිය = 36 cm', marks: 3 },
      { id: 'r4', criterionSi: 'වර්ගඵලය = ½ × (22/7) × 7 × 7 = 77 cm² (ඒකක සහිතව)', marks: 3 },
    ],
    modelAnswer:
      '(a) වක්‍ර චාපයේ දිග = ½ × 2πr = (22/7) × 7 = 22 cm\n(b) විෂ්කම්භය = 2r = 14 cm\n    මුළු පරිමිතිය = 22 + 14 = 36 cm\n(c) වර්ගඵලය = ½πr² = ½ × (22/7) × 7 × 7 = 77 cm² ✓',
  },
  {
    id: 'essay_sinhala_p2',
    subjectId: 'sinhala',
    subjectLabelSi: 'සිංහල (Sinhala)',
    partLabel: 'Part II · Essay (15 Marks)',
    languageMode: 'sinhala',
    totalMarks: 15,
    promptSi:
      '"පරිසරය සුරැකීම අප සැමගේ වගකීමකි" යන මාතෘකාව යටතේ වචන 120–150 කින් යුත් කෙටි රචනාවක් ලියන්න.',
    rubric: [
      { id: 's1', criterionSi: 'පැහැදිලි හැඳින්වීමක් (පරිසරයේ වටිනාකම)', marks: 3 },
      { id: 's2', criterionSi: 'පරිසර හානියට හේතු සහ ප්‍රතිඵල 2ක් හෝ වැඩි ගණනක්', marks: 4 },
      { id: 's3', criterionSi: 'පාසල් සිසුවෙකුට කළ හැකි විසඳුම් යෝජනා', marks: 4 },
      { id: 's4', criterionSi: 'නිවැරදි අක්ෂර වින්‍යාසය හා උක්ත-ආඛ්‍යාත ගැළපීම', marks: 4 },
    ],
    modelAnswer:
      'හැඳින්වීම: මිනිසා ඇතුළු සියලු සතුන්ගේ පැවැත්ම රඳා පවතින්නේ ස්වභාවික පරිසරය මතය.\nකරුණු: ප්ලාස්ටික් අපද්‍රව්‍ය, වන විනාශය හා වායු දූෂණය නිසා අද පරිසරය දැඩි තර්ජනයකට ලක්ව ඇත.\nවිසඳුම්: පැළ සිටුවීම, කසළ නිවැරදිව වර්ග කිරීම (3R), ජලය හා විදුලිය අරපිරිමැස්මෙන් භාවිත කිරීම අපේ වගකීමයි.\nඅවසානය: සුන්දර පරිසරයක් අනාගත පරපුරට උරුම කර දීමට අපි සැවොම එක්වෙමු.',
  },
  {
    id: 'essay_english_p2',
    subjectId: 'english',
    subjectLabelSi: 'ඉංග්‍රීසි (English · Bilingual)',
    partLabel: 'Part II · Guided Writing (10 Marks)',
    languageMode: 'bilingual',
    totalMarks: 10,
    promptSi:
      'Write a short notice (50–70 words) inviting Grade 10 students to a Science Exhibition at your school.',
    promptEn:
      'Include: Date, Time, Venue, Purpose, and who is organizing it.',
    rubric: [
      { id: 'e1', criterionSi: 'Correct NOTICE heading, date & closing signature', marks: 2 },
      { id: 'e2', criterionSi: 'Event date, time & venue clearly stated', marks: 3 },
      { id: 'e3', criterionSi: 'Grammar, spelling & polite invitation tone', marks: 3 },
      { id: 'e4', criterionSi: 'Word count appropriate (50–70 words)', marks: 2 },
    ],
    modelAnswer:
      'NOTICE\nScience Exhibition 2026\n\nThe Science Society of our school has organized an exhibition for all Grade 10 students on Friday, 15th May 2026, from 9.00 a.m. to 2.00 p.m. in the Main Hall. Innovative student models and experiments will be displayed. All Grade 10 students are warmly invited to attend.\n\nSecretary,\nScience Society.\n10th May 2026.',
  },
  {
    id: 'essay_science_p2',
    subjectId: 'science',
    subjectLabelSi: 'විද්‍යාව (Science)',
    partLabel: 'Part II · Structured (10 Marks)',
    languageMode: 'sinhala',
    totalMarks: 10,
    promptSi:
      '(a) ශාක සෛලයක් හා සත්ත්ව සෛලයක් අතර ප්‍රධාන වෙනස්කම් 2ක් ලියන්න.\n(b) හරිතලවය සහ මයිටොකොන්ඩ්‍රියාව යන ඉන්ද්‍රියිකාවල කාර්යයන් එක බැගින් සඳහන් කරන්න.',
    rubric: [
      { id: 'sc1', criterionSi: 'සෛල බිත්තිය ඇති/නැති බව නිවැරදිව දැක්වීම', marks: 3 },
      { id: 'sc2', criterionSi: 'හරිතලව / මධ්‍ය රික්තක වෙනස සඳහන් කිරීම', marks: 3 },
      { id: 'sc3', criterionSi: 'හරිතලවය: ප්‍රභාසංශ්ලේෂණයෙන් ආහාර නිපදවීම', marks: 2 },
      { id: 'sc4', criterionSi: 'මයිටොකොන්ඩ්‍රියාව: ශ්වසනයෙන් ශක්තිය (ATP) නිපදවීම', marks: 2 },
    ],
    modelAnswer:
      '(a) 1. ශාක සෛලවල සෙලියුලෝස් සෛල බිත්තියක් ඇත; සත්ත්ව සෛලවල නැත.\n    2. ශාක සෛලවල හරිතලව සහ විශාල මධ්‍ය රික්තකයක් ඇත.\n(b) හරිතලවය: ප්‍රභාසංශ්ලේෂණය මගින් ග්ලූකෝස් (ආහාර) නිපදවයි.\n    මයිටොකොන්ඩ්‍රියාව: සෛලීය ශ්වසනය මගින් ශක්තිය (ATP) නිපදවයි.',
  },
];

export const VOICE_RECALL_CARDS: VoiceRecallCard[] = [
  {
    id: 'vr_en_1',
    subjectId: 'english',
    lang: 'en-GB',
    categorySi: 'English Vocab',
    promptSi: 'Say the English word for: "නොපසුබට උත්සාහය"',
    expectedText: 'Perseverance',
    acceptedAliases: ['perseverance', 'perseverence'],
    meaningSi: 'නොපසුබට උත්සාහය (Steady effort despite difficulty)',
  },
  {
    id: 'vr_en_2',
    subjectId: 'english',
    lang: 'en-GB',
    categorySi: 'English Vocab',
    promptSi: 'Say the English word for: "තේරුම් ගැනීම"',
    expectedText: 'Comprehend',
    acceptedAliases: ['comprehend', 'understand'],
    meaningSi: 'තේරුම් ගැනීම (To understand fully)',
  },
  {
    id: 'vr_en_3',
    subjectId: 'english',
    lang: 'en-GB',
    categorySi: 'English Vocab',
    promptSi: 'Say the English word for: "අඛණ්ඩව පවත්වා ගැනීම"',
    expectedText: 'Consistent',
    acceptedAliases: ['consistent'],
    meaningSi: 'අඛණ්ඩ / ස්ථාවර (Doing steadily every day)',
  },
  {
    id: 'vr_si_1',
    subjectId: 'science',
    lang: 'si-LK',
    categorySi: 'විද්‍යාව · වාචික පුහුණුව',
    promptSi: 'ප්‍රභාසංශ්ලේෂණය සිදු කරන ශාක සෛල ඉන්ද්‍රියිකාවේ නම කියන්න:',
    expectedText: 'හරිතලවය',
    acceptedAliases: ['හරිතලවය', 'හරිතලව', 'chloroplast'],
    meaningSi: 'හරිතලවය (Chloroplast)',
  },
  {
    id: 'vr_si_2',
    subjectId: 'geography',
    lang: 'si-LK',
    categorySi: 'භූගෝල විද්‍යාව',
    promptSi: 'ශ්‍රී ලංකාවේ දිගම ගංගාවේ නම කියන්න:',
    expectedText: 'මහවැලි ගඟ',
    acceptedAliases: ['මහවැලි', 'මහවැලි ගඟ', 'mahaweli'],
    meaningSi: 'මහවැලි ගඟ (335 km)',
  },
  {
    id: 'vr_si_3',
    subjectId: 'buddhism',
    lang: 'si-LK',
    categorySi: 'බුද්ධ ධර්මය',
    promptSi: 'සියලු සංස්කාර ධර්මයන්ගේ අස්ථිර බව හඳුන්වන ත්‍රිලක්ෂණ පදය කුමක්ද?',
    expectedText: 'අනිච්ච',
    acceptedAliases: ['අනිච්ච', 'අනිත්‍ය', 'anicca'],
    meaningSi: 'අනිච්ච (Impermanence)',
  },
];

export const POCKET_SHEET_ITEMS: PocketSheetItem[] = [
  {
    id: 'ps_m1',
    category: 'maths',
    titleSi: 'පරිමිතිය (Perimeter)',
    content: 'P(□) = 4a   |   P(▭) = 2(l + w)   |   C(○) = 2πr',
    meaningSi: 'වෘත්තයේ පරිධිය සෙවීමට π = 22/7. අර්ධ වෘත්තයේ පරිමිතිය = πr + 2r.',
    audioLang: 'si-LK',
    audioText: 'සමචතුරස්‍රයක පරිමිතිය හතර ගුණ කිරීම පැත්තක දිග. ඍජුකෝණාස්‍රයේ දෙගුණය දිග එකතු කිරීම පළල. වෘත්තයේ පරිධිය දෙක පයි ආර්.',
  },
  {
    id: 'ps_m2',
    category: 'maths',
    titleSi: 'පයිතගරස් ප්‍රමේයය (Pythagoras)',
    content: 'c² = a² + b²   (6² + 8² = 10²)',
    meaningSi: 'සෘජුකෝණී ත්‍රිකෝණයක කර්ණයේ වර්ගය අනෙක් පාද දෙකේ වර්ගවල එකතුවට සමානයි.',
    audioLang: 'si-LK',
    audioText: 'සෘජුකෝණී ත්‍රිකෝණයක කර්ණයේ වර්ගය අනෙක් පාද දෙකේ වර්ගවල එකතුවට සමානයි.',
  },
  {
    id: 'ps_m3',
    category: 'maths',
    titleSi: 'වර්ග දෙකක අන්තරය (Factors)',
    content: 'a² − b² = (a + b)(a − b)',
    meaningSi: 'උදාහරණය: x² − 9 = (x + 3)(x − 3).',
    audioLang: 'si-LK',
    audioText: 'ඒ වර්ගය අඩු කිරීම බී වර්ගය සමානයි ඒ එකතු කිරීම බී ගුණ කිරීම ඒ අඩු කිරීම බී.',
  },
  {
    id: 'ps_s1',
    category: 'science',
    titleSi: 'ප්‍රභාසංශ්ලේෂණ සමීකරණය',
    content: '6CO₂ + 6H₂O —(ආලෝකය/හරිතප්‍රද)→ C₆H₁₂O₆ + 6O₂',
    meaningSi: 'කාබන් ඩයොක්සයිඩ් හා ජලය ආහාර (ග්ලූකෝස්) සහ ඔක්සිජන් බවට පත්වේ.',
    audioLang: 'si-LK',
    audioText: 'ප්‍රභාසංශ්ලේෂණයේදී කාබන් ඩයොක්සයිඩ් සහ ජලය ආලෝකය හා හරිතප්‍රද ඇති විට ග්ලූකෝස් සහ ඔක්සිජන් බවට පත්වේ.',
  },
  {
    id: 'ps_s2',
    category: 'science',
    titleSi: 'ඕම්ගේ නියමය (Ohm’s Law)',
    content: 'V = I × R   |   I = V / R',
    meaningSi: 'විභව අන්තරය (V) = විදුලි ධාරාව (A) × ප්‍රතිරෝධය (Ω).',
    audioLang: 'si-LK',
    audioText: 'ඕම්ගේ නියමය අනුව වෝල්ටීයතාවය සමානයි ධාරාව ගුණ කිරීම ප්‍රතිරෝධය.',
  },
  {
    id: 'ps_s3',
    category: 'science',
    titleSi: 'චාලක ශක්තිය හා බලය',
    content: 'F = m × a   |   KE = ½mv²',
    meaningSi: 'බලය (N) = ස්කන්ධය (kg) × ත්වරණය (m/s²).',
    audioLang: 'si-LK',
    audioText: 'බලය සමානයි ස්කන්ධය ගුණ කිරීම ත්වරණය. චාලක ශක්තිය සමානයි බාගය එම් වී වර්ගය.',
  },
  {
    id: 'ps_g1',
    category: 'gatha',
    titleSi: 'ත්‍රිලක්ෂණ ගාථාව',
    content: 'සබ්බේ සංඛාරා අනිච්චාති — යදා පඤ්ඤාය පස්සති',
    meaningSi: 'සියලු සංස්කාර ධර්මයෝ අනිත්‍ය යැයි ප්‍රඥාවෙන් දකින විට දුකින් කලකිරේ.',
    audioLang: 'si-LK',
    audioText: 'සබ්බේ සංඛාරා අනිච්චාති යදා පඤ්ඤාය පස්සති. තේරුම: සියලු සංස්කාර ධර්මයන් අනිත්‍ය බව ප්‍රඥාවෙන් දකී.',
  },
  {
    id: 'ps_g2',
    category: 'gatha',
    titleSi: 'ධම්මපදය — සිතේ ශ්‍රේෂ්ඨත්වය',
    content: 'මනෝ පුබ්බංගමා ධම්මා — මනෝ සෙට්ඨා මනෝමයා',
    meaningSi: 'සියලු ධර්මයන්ට සිත මුල් වේ; සිත ශ්‍රේෂ්ඨ වේ; සිතින්ම සියල්ල හට ගනී.',
    audioLang: 'si-LK',
    audioText: 'මනෝ පුබ්බංගමා ධම්මා මනෝ සෙට්ඨා මනෝමයා. සියලු දේට සිත මුල් වේ.',
  },
  {
    id: 'ps_g3',
    category: 'gatha',
    titleSi: 'කරණීය මෙත්ත සූත්‍රය',
    content: 'සබ්බේ සත්තා භවන්තු සුඛිතත්තා',
    meaningSi: 'සියලු සත්ත්වයෝ සුවපත් වෙත්වා! (මෛත්‍රී භාවනාවේ පදනම).',
    audioLang: 'si-LK',
    audioText: 'සබ්බේ සත්තා භවන්තු සුඛිතත්තා. සියලු සත්ත්වයෝ සුවපත් වෙත්වා.',
  },
  {
    id: 'ps_p1',
    category: 'proverb',
    titleSi: 'ප්‍රස්ථා පිරුළ 01',
    content: 'උත්සාහවන්තයා ජය ගනී',
    meaningSi: 'නොපසුබට උත්සාහයෙන් ක්‍රියා කරන කෙනා අවසානයේ ජයග්‍රහණය කරයි.',
    audioLang: 'si-LK',
    audioText: 'උත්සාහවන්තයා ජය ගනී. නොපසුබට උත්සාහයෙන් වැඩ කරන කෙනා ජයග්‍රහණය කරයි.',
  },
  {
    id: 'ps_p2',
    category: 'proverb',
    titleSi: 'ප්‍රස්ථා පිරුළ 02',
    content: 'ඉක්මන් කොටයි',
    meaningSi: 'හදිසියෙන් කලබල වී කරන වැඩ වරදින්නට වැඩි ඉඩක් ඇත.',
    audioLang: 'si-LK',
    audioText: 'ඉක්මන් කොටයි. හදිසියෙන් කරන වැඩ අසාර්ථක විය හැකිය.',
  },
  {
    id: 'ps_p3',
    category: 'proverb',
    titleSi: 'ප්‍රස්ථා පිරුළ 03',
    content: 'වක්කඩේ හකුරු හැංගුවා වගේ',
    meaningSi: 'ආරක්ෂා නොවන, පහසුවෙන් නැතිවී යන තැනක දෙයක් සඟවා තැබීම.',
    audioLang: 'si-LK',
    audioText: 'වක්කඩේ හකුරු හැංගුවා වගේ. ආරක්ෂා නොවන තැනක වටිනා දෙයක් තැබීම.',
  },
];

export const PAST_PAPER_YEARS: PastPaperMeta[] = [
  { year: 2025, labelSi: '2025 O/L ආදර්ශ ප්‍රශ්න පත්‍රය', paperFocusSi: 'සියලු විෂයයන් · නව විෂය නිර්දේශය', durationMin: 15, questionCount: 10 },
  { year: 2024, labelSi: '2024 O/L පසුගිය ප්‍රශ්න පත්‍රය', paperFocusSi: 'ගණිතය · විද්‍යාව · ICT · ඉංග්‍රීසි', durationMin: 15, questionCount: 10 },
  { year: 2023, labelSi: '2023 O/L පසුගිය ප්‍රශ්න පත්‍රය', paperFocusSi: 'සිංහල · බුද්ධ ධර්මය · භූගෝලය', durationMin: 15, questionCount: 10 },
  { year: 2022, labelSi: '2022 O/L පසුගිය ප්‍රශ්න පත්‍රය', paperFocusSi: 'විද්‍යාව · කෘෂිකර්මය · ප්‍රජාචාරය', durationMin: 15, questionCount: 10 },
  { year: 2021, labelSi: '2021 O/L පසුගිය ප්‍රශ්න පත්‍රය', paperFocusSi: 'ආර්ථික විද්‍යාව · ව්‍යවසායකත්වය', durationMin: 15, questionCount: 10 },
  { year: 2020, labelSi: '2020 O/L පසුගිය ප්‍රශ්න පත්‍රය', paperFocusSi: 'සියලු ප්‍රධාන විෂයයන්', durationMin: 15, questionCount: 10 },
  { year: 2019, labelSi: '2019 O/L පසුගිය ප්‍රශ්න පත්‍රය', paperFocusSi: 'ගණිතය · විද්‍යාව · ඉංග්‍රීසි', durationMin: 15, questionCount: 10 },
  { year: 2018, labelSi: '2018 O/L පසුගිය ප්‍රශ්න පත්‍රය', paperFocusSi: 'පදනම් පුනරීක්ෂණ ප්‍රශ්න', durationMin: 15, questionCount: 10 },
];
