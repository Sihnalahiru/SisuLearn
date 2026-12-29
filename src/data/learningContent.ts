import type {
  AudioLessonTrack,
  BadgeItem,
  InteractiveDiagramData,
  QuickQuizQuestion,
  StudyNoteContent,
  UserProgressState,
} from '../types';
import { ALL_SUBJECT_SEEDS } from './seedData';
import { getAllUnitMcqsAsQuizQuestions } from './unitContent';

export const SPACED_REPETITION_INTERVALS = [1, 3, 7, 30] as const;

export const STUDY_NOTES: StudyNoteContent[] = [
  {
    id: 'note_maths_perimeter',
    subjectId: 'mathematics',
    titleSi: 'පරිමිතිය සහ වෘත්ත චාප දිග',
    subtitleEn: 'Perimeter & Arc Length',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, මේක සරලව තේරුම් ගන්න: ඔබ ක්‍රීඩා පිට්ටනියක වටේ එක වතාවක් ඇවිදලා පටන් ගත්ත තැනටම එනවා කියලා හිතන්න. ඒ ඇවිදපු සම්පූර්ණ දුර තමයි "පරිමිතිය (Perimeter)" කියන්නේ!',
    keyPoints: [
      'සමචතුරස්‍රයක පැති 4ම සමාන නිසා පරිමිතිය = 4 × පැත්තක දිග.',
      'ඍජුකෝණාස්‍රයක පරිමිතිය = 2 × (දිග + පළල).',
      'වෘත්තයක පරිධිය (Circumference) හෙවීමට π ≈ 22/7 භාවිතා කරන්න.',
      'විභාග ගණනක පැති දෙකක් m සහ cm වලින් දීලා තිබුණොත්, එකම ඒකකයට හරවලා විතරක් එකතු කරන්න.',
    ],
    formulas: [
      'P(square) = 4a',
      'P(rectangle) = 2(l + w)',
      'C(circle) = 2πr  (π = 22/7)',
      'Arc = (θ / 360°) × 2πr',
    ],
    memoryTrick:
      'මතක තබා ගැනීමේ රහස: "වටේ යන දුර = පරිමිතිය, ඇතුළේ ඉඩ = වර්ගඵලය". (P = Path around, A = Area inside).',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර (Worked Sample): අර්ධ වෘත්තාකාර කොටසක පරිමිතිය',
    modelAnswerBody:
      'ගැටලුව: අරය r = 7 cm වූ අර්ධ වෘත්තාකාර තහඩුවක පරිමිතිය සොයන්න.\nපියවර 1: වක්‍ර චාපයේ දිග = ½ × 2 × (22/7) × 7 = 22 cm\nපියවර 2: විෂ්කම්භය (කෙළින් පැත්ත) = 2 × 7 = 14 cm\nපියවර 3: මුළු පරිමිතිය = 22 + 14 = 36 cm ✓',
    examTip:
      'විභාගෙට මේ කොටසින් අනිවාර්යයෙන් අහන ප්‍රශ්නය: අර්ධ වෘත්තයේ පරිමිතිය හොයද්දී කෙළින් විෂ්කම්භය (2r) එකතු කරන්න අමතක කරන්න එපා!',
  },
  {
    id: 'note_science_cell',
    subjectId: 'science',
    titleSi: 'ශාක සෛලයේ ව්‍යුහය සහ කාර්යයන්',
    subtitleEn: 'Structure of the Plant Cell',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, මේක සරලව තේරුම් ගන්න: ශාක සෛලයක් කියන්නේ පුංචි කර්මාන්තශාලාවක් වගේ! ඒක ඇතුළේ පාලක මැදිරියක්, බලාගාරයක්, ආහාර හදන මුළුතැන්ගෙයක් සහ ශක්තිමත් තාප්පයක් තියෙනවා.',
    keyPoints: [
      'න්‍යෂ්ටිය (Nucleus): සෛලයේ සියලු ක්‍රියා පාලනය කරන මධ්‍යස්ථානය (DNA මෙහි ඇත).',
      'හරිතලව (Chloroplast): ප්‍රභාසංශ්ලේෂණය මගින් ශාකයට ආහාර සාදයි.',
      'සෛල බිත්තිය (Cell Wall): සෙලියුලෝස් වලින් සෑදී ශාක සෛලයට හැඩය සහ ආරක්ෂාව දෙයි.',
      'මයිටොකොන්ඩ්‍රියාව (Mitochondria): සෛලීය ශ්වසනයෙන් ශක්තිය (ATP) නිපදවයි.',
    ],
    formulas: ['6CO₂ + 6H₂O  —(ආලෝකය / හරිතප්‍රද)→  C₆H₁₂O₆ + 6O₂'],
    memoryTrick:
      'සිංහල කෙටි මතක ඉඟිය: "සැ-හැ-ම-නි" → සැ(සෛල බිත්තිය), හැ(හරිතලව), ම(මයිටොකොන්ඩ්‍රියාව), නි(න්‍යෂ්ටිය). ශාක සෛලයේ විශේෂ ලක්ෂණ 2 = සෛල බිත්තිය + හරිතලව!',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර: ශාක හා සත්ත්ව සෛල අතර වෙනස්කම් 2ක්',
    modelAnswerBody:
      '1. ශාක සෛලවල සෙලියුලෝස් සෛල බිත්තියක් ඇත; සත්ත්ව සෛලවල සෛල බිත්තියක් නැත.\n2. ශාක සෛලවල හරිතලව (Chloroplasts) සහ විශාල මධ්‍ය රික්තකයක් ඇත.',
    examTip:
      'විභාගෙට මේ කොටසින් අනිවාර්යයෙන් අහන ප්‍රශ්නය: රූප සටහනක් දීලා "X" යනුවෙන් දැක්වෙන ඉන්ද්‍රියිකාවේ නම සහ කාර්යය ලියන්න.',
  },
  {
    id: 'note_ict_binary',
    subjectId: 'ict',
    titleSi: 'ද්විමය සංඛ්‍යා පද්ධති (Binary Numbers)',
    subtitleEn: 'Number Systems Conversion',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, මේක සරලව තේරුම් ගන්න: ඔබේ කාමරේ ලයිට් ස්විචයකට තියෙන්නේ අවස්ථා දෙකයි — ON (1) සහ OFF (0). පරිගණකය ඇතුළේ තියෙන ලක්ෂ ගණන් පුංචි ස්විචත් කතා කරන්නේ මේ 0 සහ 1 භාෂාවෙන්!',
    keyPoints: [
      'ද්විමය (Binary) පාදය = 2 (ඉලක්කම්: 0, 1).',
      'දශමය (Decimal) පාදය = 10 (ඉලක්කම්: 0–9).',
      'ස්ථානීය අගයන් දකුණේ සිට වමට: 1, 2, 4, 8, 16, 32, 64, 128.',
      'දශමය → ද්විමය හරවන විට 2න් නොනැවතී බෙදා ශේෂය පහළ සිට ඉහළට ලියන්න.',
    ],
    formulas: ['13₁₀ = 8 + 4 + 1 = 1101₂', 'LSB (Least Significant Bit) → දකුණු කෙළවර'],
    memoryTrick:
      'මතක ක්‍රමය: "2න් බෙදලා, යට ඉඳන් උඩට (Bottom-Up) ලියන්න!" — 128 · 64 · 32 · 16 · 8 · 4 · 2 · 1.',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර (Worked Sample): 25₁₀ ද්විමය බවට හරවන්න',
    modelAnswerBody:
      '25 ÷ 2 = 12 (ශේෂය 1)\n12 ÷ 2 = 6  (ශේෂය 0)\n6  ÷ 2 = 3  (ශේෂය 0)\n3  ÷ 2 = 1  (ශේෂය 1)\n1  ÷ 2 = 0  (ශේෂය 1)\nපහළ සිට ඉහළට → 25₁₀ = 11001₂ ✓ (පරීක්ෂාව: 16+8+1 = 25)',
    examTip:
      'විභාගෙට මේ කොටසින් අනිවාර්යයෙන් අහන ප්‍රශ්නය: දශමය අංකයක් ද්විමයට හරවා පාදය (₂) අගට දාන්න අමතක කළොත් ලකුණු අඩු වෙනවා!',
  },
  {
    id: 'note_english_tenses',
    subjectId: 'english',
    titleSi: 'Simple Past vs Present Perfect',
    subtitleEn: 'Bilingual Grammar Guide (en-GB)',
    languageMode: 'bilingual',
    storyIntro:
      'පුතේ, මේක සරලව තේරුම් ගන්න: වැඩේ කරලා ඉවර වෙච්ච "වෙලාව" කියනවා නම් Simple Past (yesterday, last week) පාවිච්චි කරන්න. වෙලාවක් නැතුව "දැනටත් ප්‍රතිඵලය තියෙනවා" නම් Present Perfect (have/has + V3) පාවිච්චි කරන්න!',
    keyPoints: [
      'Simple Past: Subject + V2 (e.g. I finished my homework yesterday).',
      'Present Perfect: Subject + have/has + Past Participle (V3) (e.g. I have finished my homework).',
      'Time words for Simple Past: yesterday, ago, last year, in 2024.',
      'Signal words for Present Perfect: already, yet, just, ever, never, since, for.',
    ],
    formulas: ['He/She/It + has + V3', 'I/We/You/They + have + V3'],
    memoryTrick:
      'Quick cue: "Time named? Use V2! Result now? Use have/has + V3!"',
    modelAnswerTitle: 'Model Answer (O/L Paper I Grammar)',
    modelAnswerBody:
      'Blank: She _______ (write) three essays so far.\nAnswer: has written\nසිංහල පැහැදිලි කිරීම: "so far" (මේ වන තෙක්) යන වචනය නිසා දැනටත් සම්පූර්ණ වූ ප්‍රතිඵලය දැක්වීමට Present Perfect (has written) භාවිතා කරයි.',
    examTip:
      'Exam Tip: Check the end of the sentence for signal words like "yesterday" vs "already / yet / since" before choosing the verb form.',
  },
  {
    id: 'note_science_digestive',
    subjectId: 'science',
    titleSi: 'මිනිස් ආහාර ජීර්ණ පද්ධතිය',
    subtitleEn: 'Human Digestive System — Science Book 2',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, මේක සරලව තේරුම් ගන්න: අපි කන බත් පිඟාන කෙළින්ම රුධිරයට එකතු වෙන්නේ නැහැ! ඒක කුඩා පෝෂක අංශු වලට කැඩිලා ඇඟට උරාගන්නේ දිග නළයක් වගේ තියෙන ජීර්ණ පද්ධතිය හරහායි.',
    keyPoints: [
      'මුඛය: ලවණවල ඇති ඇමයිලේස් (Salivary Amylase) එන්සයිමය මගින් පිෂ්ටය ජීර්ණය ආරම්භ කරයි.',
      'ආමාශය: HCl අම්ලය හා පෙප්සින් (Pepsin) මගින් ප්‍රෝටීන ජීර්ණය ආරම්භ වේ.',
      'අක්මාව: පිත (Bile) නිපදවා මේදය ඉමල්සිකරණය (Emulsification) කරයි.',
      'කුඩා අන්ත්‍රය: ජීර්ණය අවසන් වී අංගුලිකා (Villi) හරහා පෝෂක රුධිරයට අවශෝෂණය වේ.',
    ],
    formulas: ['පිෂ්ටය → මෝල්ටෝස් → ග්ලූකෝස්', 'ප්‍රෝටීන → පොලිපෙප්ටයිඩ → ඇමයිනෝ අම්ල', 'ලිපිඩ → මේද අම්ල + ග්ලිසරෝල්'],
    memoryTrick:
      'මාර්ගය මතක තබා ගැනීමට: "මු-ග-ආ-කු-ම" → මුඛය → ගලනාලය → ආමාශය → කුඩා අන්ත්‍රය → මහා අන්ත්‍රය.',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර: අංගුලිකා (Villi) කුඩා අන්ත්‍රයට අවශ්‍ය ඇයි?',
    modelAnswerBody:
      '1. අවශෝෂණ පෘෂ්ඨීය වර්ගඵලය විශාල ලෙස වැඩි කරයි.\n2. රුධිර කේශනාලිකා ජාලය සහ ලැක්ටීල් නාලය මගින් ග්ලූකෝස්, ඇමයිනෝ අම්ල හා මේද ඉක්මනින් අවශෝෂණය කරයි.',
    examTip:
      'විභාගෙට අනිවාර්ය ප්‍රශ්නය: පිත (Bile) වල එන්සයිම නැත — නමුත් එය මේදය කුඩා බිංදු බවට කඩා (Emulsify) ජීර්ණය පහසු කරයි.',
  },
  {
    id: 'note_sinhala_grammar',
    subjectId: 'sinhala',
    titleSi: 'උක්ත-ආඛ්‍යාත සම්බන්ධය හා අක්ෂර වින්‍යාසය',
    subtitleEn: 'Sinhala Grammar & Composition',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, වාක්‍යයක උක්ත පදය (කර්තෘ) කියන්නේ වාක්‍යයේ නායකයා! නායකයා ඒකවචන නම් ක්‍රියා පදයත් (ආඛ්‍යාතය) ඒකවචන වෙන්න ඕන. බහුවචන නම් ක්‍රියාවත් බහුවචන වෙන්න ඕන.',
    keyPoints: [
      'ප්‍රථම පුරුෂ ඒකවචන: ළමයා පොත කියවයි / ගුරුතුමා පාඩම උගන්වයි.',
      'ප්‍රථම පුරුෂ බහුවචන: ළමයි පොත් කියවති / සිසුහු ක්‍රීඩා කරති.',
      'උත්තම පුරුෂ: මම යමි (ඒක) · අපි යමු (බහු).',
      'මධ්‍යම පුරුෂ: ඔබ යන්නෙහි (ඒක) · ඔබලා යන්නහු (බහු).',
    ],
    formulas: ['මම → -මි', 'අපි → -මු', 'ඒකවචන නාමය → -යි / -ය', 'බහුවචන නාමය → -ති / -හ'],
    memoryTrick:
      'කෙටි ඉඟිය: "මම නම් -මි, අපි නම් -මු, එයා නම් -යි, එයාලා නම් -ති!"',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර: වාක්‍ය නිවැරදි කිරීම',
    modelAnswerBody:
      'වැරදි: "සිසුහු පුස්තකාලයේ පාඩම් කරයි."\nනිවැරදි: "සිසුහු පුස්තකාලයේ පාඩම් කරති."\nහේතුව: "සිසුහු" යනු ප්‍රථම පුරුෂ බහුවචන උක්තයක් නිසා ආඛ්‍යාතය "කරති" විය යුතුය.',
    examTip:
      'විභාගෙට මේ කොටසින් අනිවාර්යයෙන් අහනවා: "අපි" සමඟ "-මු" සහ අතීත කාලයේදී "-මු / -වෙමු" යෙදෙන ආකාරය සැලකිල්ලෙන් බලන්න.',
  },
  {
    id: 'note_buddhism_thrilakkhana',
    subjectId: 'buddhism',
    titleSi: 'ත්‍රිලක්ෂණය සහ පංචශීල ප්‍රතිපදාව',
    subtitleEn: 'Three Marks of Existence & Ethics',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, ලස්සන මලක් උදේ පිපිලා සවස පර වෙනවා දැකලා තියෙනවද? ලෝකයේ හැම දෙයක්ම වෙනස් වෙනවා, අස්ථිරයි. බුදුරජාණන් වහන්සේ මේ යථාර්ථය "ත්‍රිලක්ෂණය" ලෙස සරලව දේශනා කළා.',
    keyPoints: [
      'අනිච්ච (Impermanence): සියලු සංස්කාර ධර්මයන්ගේ අස්ථිර, වෙනස් වන ස්වභාවය.',
      'දුක්ඛ (Suffering): අස්ථිර දේ නිත්‍යයි සිතා ඇලීමෙන් ඇතිවන දුක් සහිත බව.',
      'අනත්ත (Non-self): ස්ථිර ආත්මයක් හෝ "මගේ" කියා පාලනය කළ හැකි සාරයක් නැති බව.',
      'ආර්ය අෂ්ටාංගික මාර්ගය ත්‍රිශික්ෂාව ලෙස බෙදේ: සීල · සමාධි · ප්‍රඥා.',
    ],
    formulas: ['ප්‍රඥා: සම්මා දිට්ඨි + සම්මා සංකප්ප', 'සීල: වාචා + කම්මන්ත + ආජීව', 'සමාධි: වායාම + සති + සමාධි'],
    memoryTrick:
      'ත්‍රිලක්ෂණ ඉඟිය: "අ-දු-අ" (අනිච්ච · දුක්ඛ · අනත්ත). "සබ්බේ සංඛාරා අනිච්චා" ගාථාව මතක තබා ගන්න.',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර: ධම්මපද ගාථා අර්ථ විචාරය',
    modelAnswerBody:
      'ප්‍රශ්නය: "අනිච්ච" යන්න එදිනෙදා උදාහරණයකින් පැහැදිලි කරන්න.\nපිළිතුර: සියලු හේතු ප්‍රත්‍යයන්ගෙන් හටගත් දේ නිරන්තරයෙන් වෙනස් වී නැති වී යාම අනිච්චයි (උදා: පිපුණු මලක් පරවීම, සිරුර වියපත් වීම).',
    examTip:
      'විභාගෙට අනිවාර්යයෙන් අහන ප්‍රශ්නය: ආර්ය අෂ්ටාංගික මාර්ගයේ අංග 8, සීල · සමාධි · ප්‍රඥා යන ත්‍රිශික්ෂාව යටතේ නිවැරදිව වර්ග කරන්න.',
  },
  {
    id: 'note_geography_sl',
    subjectId: 'geography',
    titleSi: 'ශ්‍රී ලංකාවේ භූ විෂමතාවය හා ගංගා පද්ධතිය',
    subtitleEn: 'Sri Lanka Relief Zones & Rivers',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, ශ්‍රී ලංකාව පැත්තෙන් බැලුවොත් පඩිපෙළවල් 3ක් වගේ! මැද උස් කඳුකරය, ඊට වටේ අතරමැදි උස්බිම්, සහ පිටතින් මුහුද වටේට පැතලි වෙරළබඩ තැනිතලාව.',
    keyPoints: [
      'භූ විෂමතා කලාප 3: වෙරළබඩ තැනිතලාව (0–30 m), අතරමැදි උස්බිම් (30–300 m), මධ්‍යම කඳුකරය (>300 m).',
      'උසම කන්ද: පිදුරුතලාගල (2,524 m).',
      'දිගම ගඟ: මහවැලි ගඟ (335 km) — ත්‍රිකුණාමලයෙන් මුහුදට වැටේ.',
      'යාපනය අර්ධද්වීපයේ මයෝසීන හුණුගල් (Limestone) නිසා භූගත ජලය බහුලය.',
    ],
    formulas: ['මහවැලි ගඟ = 335 km', 'පිදුරුතලාගල = 2,524 m', 'වැසි ක්‍රම 3: සංවහන · මෝසම් · වාසුළි'],
    memoryTrick:
      'දිගම ගංගා 3: "ම-ක-ව" → මහවැලි (335 km), කැලණි, කළු, වලවේ — මධ්‍යම කඳුකරයෙන් ආරම්භ වී රෝදයක අරයන් (Radial pattern) ලෙස ගලා යයි.',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර: මධ්‍යම කඳුකරයේ ආර්ථික වැදගත්කම 2ක්',
    modelAnswerBody:
      '1. සිසිල් දේශගුණය හා බෑවුම් භූමිය නිසා තේ වගාවට ඉතා සුදුසු වීම.\n2. ප්‍රධාන ගංගා ආරම්භ වන බැවින් ජල විදුලිය (Hydro power) නිපදවීමට හා වාරිමාර්ග වලට ප්‍රධාන වීම.',
    examTip:
      'සිතියම් ලකුණු කිරීමට: යාපනය අර්ධද්වීපය, මහවැලි ගඟ, කොළඹ, හම්බන්තොට සහ මධ්‍යම කඳුකරය අනිවාර්යයෙන් පුරුදු වන්න.',
  },
  {
    id: 'note_civic_democracy',
    subjectId: 'civic',
    titleSi: 'ප්‍රජාතන්ත්‍රවාදය හා බලතල බෙදීමේ මූලධර්මය',
    subtitleEn: 'Democracy & Separation of Powers',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, ක්‍රිකට් මැච් එකකදී නීති හදන අය, සෙල්ලම් කරන අය සහ විනිශ්චය කරන අම්පයර් වෙන වෙනම ඉන්නවා නේද? රටක පාලනයත් සාධාරණ වෙන්න ආයතන 3කට බලතල බෙදලා තියෙනවා!',
    keyPoints: [
      'ව්‍යවස්ථාදායකය (Legislature — පාර්ලිමේන්තුව): නීති සම්පාදනය හා රාජ්‍ය මුදල් පාලනය.',
      'විධායකය (Executive — ජනාධිපති/අමාත්‍ය මණ්ඩලය): නීති ක්‍රියාත්මක කිරීම හා පරිපාලනය.',
      'අධිකරණය (Judiciary — උසාවි පද්ධතිය): නීතිය අර්ථ නිරූපණය හා යුක්තිය පසිඳලීම.',
      'බලතල බෙදීමේ අරමුණ: ඒකාධිපති පාලනය වැළැක්වීම සහ පුරවැසි අයිතිවාසිකම් සුරැකීම.',
    ],
    formulas: ['ව්‍යවස්ථාදායකය → නීති සාදයි', 'විධායකය → ක්‍රියාත්මක කරයි', 'අධිකරණය → විනිශ්චය කරයි'],
    memoryTrick:
      'කෙටි මතක ඉඟිය: "ව්‍ය-වි-අ" → ව්‍යවස්ථාදායකය (හදයි), විධායකය (කරයි), අධිකරණය (බලයි).',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර: අධිකරණයේ ස්වාධීනත්වය වැදගත් වන්නේ ඇයි?',
    modelAnswerBody:
      'දේශපාලන බලපෑම්වලින් තොරව සෑම පුරවැසියෙකුටම නීතිය ඉදිරියේ සමාන යුක්තිය ඉටු කිරීමටත්, මූලික අයිතිවාසිකම් ආරක්ෂා කිරීමටත් අධිකරණය ස්වාධීන විය යුතුය.',
    examTip:
      'විභාගෙට අනිවාර්යයෙන් අහන ප්‍රශ්නය: ප්‍රජාතන්ත්‍රවාදයේ මූලික ලක්ෂණ 4ක් (සර්වජන ඡන්ද බලය, නීතියේ ආධිපත්‍යය, නිදහස් මැතිවරණ, මූලික අයිතිවාසිකම්).',
  },
  {
    id: 'note_agriculture_soil',
    subjectId: 'agriculture',
    titleSi: 'පාංශු පැතිකඩ සහ NPK ශාක පෝෂක',
    subtitleEn: 'Soil Profile & Essential Nutrients',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, කේක් ගෙඩියක් කපලා බැලුවොත් තට්ටු පේනවා වගේ, පොළොවත් සිරස් අතට කැපුවොත් වෙනස් පාටවලින් යුත් පස් තට්ටු පේනවා. මේක තමයි "පාංශු පැතිකඩ (Soil Profile)" කියන්නේ!',
    keyPoints: [
      'O-ස්තරය: දිරා යන කොළ හා කාබනික ආවරණය.',
      'A-ස්තරය (මතුපිට පස / Topsoil): හියුමස් බහුල, බෝග වගාවට වඩාත්ම සරු ස්තරය.',
      'B-ස්තරය (යටි පස / Subsoil): මැටි හා ඛනිජ ලවණ තැන්පත් වන තැඹිලි/කහ ස්තරය.',
      'C සහ R ස්තර: ජීර්ණ පාෂාණ (Weathered rock) හා තද මව් පාෂාණය (Bedrock).',
    ],
    formulas: ['N (නයිට්‍රජන්) → පත්‍ර වර්ධනය', 'P (පොස්පරස්) → මුල් වර්ධනය', 'K (පොටෑසියම්) → මල්/ඵල හා රෝග ප්‍රතිරෝධය'],
    memoryTrick:
      'NPK ඉඟිය: "N = කොළ (Leaf), P = මුල් (Root), K = ගෙඩි (Fruit)!" (Up · Down · All-around).',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර: පාංශු ඛාදනය වැළැක්වීමේ ක්‍රම 3ක්',
    modelAnswerBody:
      '1. සමෝච්ච ගල්වැටි හා කාණු (Contour bunds/drains) යෙදීම.\n2. වසුන් යෙදීම (Mulching) මගින් වැසි බිංදු පසට කෙළින්ම වැදීම වැළැක්වීම.\n3. ආවරණ බෝග (Cover crops) වගා කිරීම.',
    examTip:
      'විභාගෙට අනිවාර්ය රූප ප්‍රශ්නය: පාංශු පැතිකඩේ A, B, C, R ස්තර නම් කර ශාක වර්ධනයට වඩාත් සුදුසු ස්තරය (A-Topsoil) හේතු සහිතව ලියන්න.',
  },
  {
    id: 'note_economics_demand',
    subjectId: 'economics',
    titleSi: 'ව්‍යාපාර පසුබිම හා ගිණුම්කරණ සමීකරණය',
    subtitleEn: 'Business Background & Accounting Equation',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, කුඩා පොත් කඩයක් පටන් ගත්තා කියලා හිතන්න. කඩේට දාපු මුදල්, පොත්, රාක්ක ඔක්කොම වත්කම් (Assets). අයිතිකරු යෙදූ මුදල හිමිකම (Equity), බැංකුවෙන් ගත්ත ණය වගකීම් (Liabilities). මේ තුන හැමවෙලේම සමබරව තියෙනවා!',
    keyPoints: [
      'ව්‍යාපාරය (Business): මිනිස් අවශ්‍යතා හා වුවමනා සපුරාලීමෙන් ලාභ අපේක්ෂාවෙන් කරන ආර්ථික ක්‍රියාවලියකි.',
      'අවශ්‍යතා (Needs): ජීවත් වීමට අත්‍යවශ්‍ය දේ (ආහාර, ඇඳුම්, නිවාස). වුවමනා (Wants): අවශ්‍යතා සපුරා ගන්නා විවිධ ආකාර.',
      'මූලික ගිණුම්කරණ සමීකරණය: වත්කම් (Assets) = හිමිකම (Equity) + වගකීම් (Liabilities).',
      'ද්විත්ව බලපෑම (Double Effect): සෑම ව්‍යාපාරික ගනුදෙනුවක් ම ගිණුම්කරණ සමීකරණයට අවම වශයෙන් බලපෑම් දෙකක් ඇති කරයි.',
    ],
    formulas: ['Assets = Equity + Liabilities', 'Equity = Assets − Liabilities'],
    memoryTrick:
      'A = E + L මතක තියාගන්න "All Entrepreneurs Learn" කියලා — වම් පැත්තේ වත්කම් (A), දකුණු පැත්තේ හිමිකම (E) සහ වගකීම් (L) සැමවිටම සමානයි!',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර: ගිණුම්කරණ සමීකරණය ගණනය කිරීම',
    modelAnswerBody:
      'ගැටලුව: අයිතිකරු රු. 100,000ක් මුදලින් යොදා ව්‍යාපාරයක් අරඹා රු. 40,000ක බැංකු ණයක් ලබා ගත්තේ නම් වත්කම්, වගකීම් හා හිමිකම දක්වන්න.\nපිළිතුර: වත්කම් (මුදල්) = රු. 140,000 | හිමිකම = රු. 100,000 | වගකීම් (ණය) = රු. 40,000 (140,000 = 100,000 + 40,000).',
    examTip:
      'O/L විභාගයේ ගිණුම්කරණ සමීකරණ වගුවේ සෑම ගනුදෙනුවකින් පසුවම වම් පැත්ත (Assets) සහ දකුණු පැත්ත (Equity + Liabilities) සමාන දැයි පරීක්ෂා කරන්න!',
  },
  {
    id: 'note_entrepreneurship_4ps',
    subjectId: 'entrepreneurship',
    titleSi: 'අලෙවිකරණ මිශ්‍රය (4Ps) සහ ලාභ ගණනය',
    subtitleEn: 'Marketing Mix & Profit Calculation',
    languageMode: 'sinhala',
    storyIntro:
      'පුතේ, ඔබ පාසලේ කුඩා කේක් ව්‍යාපාරයක් පටන් ගන්නවා කියලා හිතන්න. රස කේක් එකක් (Product) හදලා, සාධාරණ මිලක් (Price) දාලා, හොඳ තැනක (Place) විකුණලා, යාළුවන්ට කියලා (Promotion) ප්‍රචාරය කරන එක තමයි 4Ps!',
    keyPoints: [
      'Product (භාණ්ඩය): ගුණාත්මක බව, ඇසුරුම්කරණය, වෙළඳ නාමය.',
      'Price (මිල): පිරිවැය සහ තරඟකාරීත්වය සලකා තීරණය කරන විකුණුම් මිල.',
      'Place (ස්ථානය): භාණ්ඩය පාරිභෝගිකයා අතට පත්කරන බෙදාහැරීමේ මාර්ග.',
      'Promotion (ප්‍රවර්ධනය): දැන්වීම්, වට්ටම්, සමාජ මාධ්‍ය ප්‍රචාරණය.',
    ],
    formulas: ['ආදායම (Revenue) = ඒකක මිල × විකුණූ ප්‍රමාණය', 'ලාභය (Profit) = Revenue − Total Cost'],
    memoryTrick:
      '4Ps මතක තබා ගන්න: "P-P-P-P → Product (දේ), Price (මිල), Place (තැන), Promotion (ප්‍රචාරය)".',
    modelAnswerTitle: 'ආදර්ශ පිළිතුර: ලාභය හා පාඩුව සෙවීම',
    modelAnswerBody:
      'ගැටලුව: පැළ 20ක් නිපදවීමට වියදම රු. 3,000කි. එක් පැළයක් රු. 220 බැගින් විකුණුවේ නම් ලාභය සොයන්න.\nපියවර 1: මුළු ආදායම = 20 × 220 = රු. 4,400\nපියවර 2: ලාභය = 4,400 − 3,000 = රු. 1,400 ලාභයක් ✓',
    examTip:
      'විභාගෙට අනිවාර්යයෙන් අහන වැරැද්ද: මුළු ආදායම (Revenue) ලාභය ලෙස නොලියා, මුළු පිරිවැය (Total Cost) අඩු කරන්න!',
  },
];

export const INTERACTIVE_DIAGRAMS: InteractiveDiagramData[] = [
  {
    id: 'diag_plant_cell',
    subjectId: 'science',
    titleSi: 'ශාක සෛලය (Plant Cell)',
    subtitleEn: 'Tap any numbered marker to hear Sinhala explanation',
    imageUrl: '/images/science/u06_plant_cell.webp',
    aspectClass: 'aspect-[4/3]',
    hotspots: [
      {
        id: 'pc_nucleus',
        x: 62,
        y: 36,
        labelSi: 'න්‍යෂ්ටිය (Nucleus)',
        labelEn: 'Control Center',
        explanationSi:
          'සෛලයේ සියලුම ජීව ක්‍රියා පාලනය කරන මධ්‍යස්ථානයයි. ප්‍රවේණි ද්‍රව්‍ය (DNA) මෙහි තැන්පත්ව ඇත.',
        accentHex: '#A78BFA',
      },
      {
        id: 'pc_vacuole',
        x: 45,
        y: 49,
        labelSi: 'මධ්‍ය රික්තකය (Central Vacuole)',
        labelEn: 'Water & Cell Sap',
        explanationSi:
          'සෛල යුෂය ගබඩා කර ශාක සෛලයට දැඩි බව (ශූනතාවය / Turgidity) ලබා දෙයි.',
        accentHex: '#38BDF8',
      },
      {
        id: 'pc_chloroplast',
        x: 49,
        y: 20,
        labelSi: 'හරිතලවය (Chloroplast)',
        labelEn: 'Photosynthesis',
        explanationSi:
          'හරිතප්‍රද (Chlorophyll) අඩංගු වන අතර සූර්යාලෝකය භාවිතයෙන් ප්‍රභාසංශ්ලේෂණය සිදු කර ආහාර සාදයි.',
        accentHex: '#34D399',
      },
      {
        id: 'pc_mito',
        x: 52,
        y: 78,
        labelSi: 'මයිටොකොන්ඩ්‍රියාව (Mitochondria)',
        labelEn: 'Powerhouse (ATP)',
        explanationSi:
          'සෛලීය ශ්වසනය මගින් ශාක සෛලයට අවශ්‍ය ශක්තිය (ATP) නිපදවන බලාගාරයයි.',
        accentHex: '#FB923C',
      },
      {
        id: 'pc_wall',
        x: 75,
        y: 50,
        labelSi: 'සෛල බිත්තිය (Cell Wall)',
        labelEn: 'Cellulose Layer',
        explanationSi:
          'සෙලියුලෝස් වලින් සෑදුණු පිටත ඝන ආවරණයයි. ශාක සෛලයට ස්ථිර හැඩය සහ ශක්තිය දෙයි.',
        accentHex: '#4ADE80',
      },
      {
        id: 'pc_membrane',
        x: 27,
        y: 35,
        labelSi: 'සෛල පටලය (Cell Membrane)',
        labelEn: 'Selectively Permeable',
        explanationSi:
          'සෛලය ඇතුළට හා පිටතට යන ද්‍රව්‍ය පාලනය කරන වරණීය පාරගම්‍ය පටලයයි.',
        accentHex: '#FBBF24',
      },
    ],
  },
  {
    id: 'diag_digestive',
    subjectId: 'science',
    titleSi: 'ආහාර ජීර්ණ පද්ධතිය (Digestive System)',
    subtitleEn: 'Interactive anatomical map — Grade 10 Science',
    imageUrl: '/images/science/u12_digestive_system.webp',
    aspectClass: 'aspect-[3/4]',
    hotspots: [
      {
        id: 'dg_esophagus',
        x: 50,
        y: 26,
        labelSi: 'ගලනාලය (Esophagus)',
        labelEn: 'Peristalsis Tube',
        explanationSi:
          'මුඛයෙන් ගිලින ආහාර ක්‍රමාකුංචන (Peristalsis) චලනය මගින් ආමාශය කරා ගෙන යයි.',
        accentHex: '#A78BFA',
      },
      {
        id: 'dg_liver',
        x: 40,
        y: 47,
        labelSi: 'අක්මාව (Liver)',
        labelEn: 'Bile Producer',
        explanationSi:
          'පිත (Bile) නිපදවා මේද බිඳ දැමීමට (ඉමල්සිකරණය) සහ විෂ හරණයට උපකාරී වේ.',
        accentHex: '#F59E0B',
      },
      {
        id: 'dg_stomach',
        x: 57,
        y: 51,
        labelSi: 'ආමාශය (Stomach)',
        labelEn: 'Acid & Pepsin',
        explanationSi:
          'HCl අම්ලය හා පෙප්සින් එන්සයිමය මගින් ප්‍රෝටීන ජීර්ණය ආරම්භ කර ආහාර රසායනිකව අඹරයි.',
        accentHex: '#FB7185',
      },
      {
        id: 'dg_small',
        x: 50,
        y: 71,
        labelSi: 'කුඩා අන්ත්‍රය (Small Intestine)',
        labelEn: 'Nutrient Absorption',
        explanationSi:
          'ජීර්ණය සම්පූර්ණ වී අංගුලිකා (Villi) හරහා පෝෂක රුධිරයට අවශෝෂණය වන ප්‍රධාන ස්ථානයයි.',
        accentHex: '#FBBF24',
      },
      {
        id: 'dg_large',
        x: 35,
        y: 65,
        labelSi: 'මහා අන්ත්‍රය (Large Intestine)',
        labelEn: 'Water Absorption',
        explanationSi:
          'අවශෝෂණය නොවූ අපද්‍රව්‍යවලින් ජලය හා ඛනිජ ලවණ උරා ගනී.',
        accentHex: '#2DD4BF',
      },
    ],
  },
  {
    id: 'diag_srilanka',
    subjectId: 'geography',
    titleSi: 'ශ්‍රී ලංකාවේ භූගෝලීය සිතියම',
    subtitleEn: 'Sri Lanka Relief & River Map — Geography',
    imageUrl: '/images/geography/u02_sri_lanka_relief_map.webp',
    aspectClass: 'aspect-[3/4]',
    hotspots: [
      {
        id: 'sl_jaffna',
        x: 37,
        y: 12,
        labelSi: 'යාපනය අර්ධද්වීපය (Jaffna)',
        labelEn: 'Limestone Plains',
        explanationSi:
          'මයෝසීන හුණුගල් (Limestone) පස නිසා භූගත ජලය බහුල අතර වියළි කලාපයට අයත් වේ.',
        accentHex: '#38BDF8',
      },
      {
        id: 'sl_dryzone',
        x: 44,
        y: 38,
        labelSi: 'වියළි කලාපීය තැනිතලාව',
        labelEn: 'Dry Zone Lowlands',
        explanationSi:
          'වී වගාව සහ පුරාණ වැව් පද්ධති (රජරට) පිහිටි ඊසානදිග මෝසම් වැසි ලබන ප්‍රදේශයයි.',
        accentHex: '#FBBF24',
      },
      {
        id: 'sl_mahaweli',
        x: 62,
        y: 54,
        labelSi: 'මහවැලි ගංගා ද්‍රෝණිය',
        labelEn: 'Longest River (335 km)',
        explanationSi:
          'ශ්‍රී ලංකාවේ දිගම ගඟ වන මහවැලි ගඟ ජල විදුලිය සහ වාරිමාර්ග ව්‍යාපෘති සඳහා ප්‍රධාන වේ.',
        accentHex: '#22D3EE',
      },
      {
        id: 'sl_highlands',
        x: 54,
        y: 73,
        labelSi: 'මධ්‍යම කඳුකරය (Central Highlands)',
        labelEn: 'Tea & Water Towers',
        explanationSi:
          'පිදුරුතලාගල (2524 m) ඇතුළු කඳු පන්ති සහ සිසිල් දේශගුණය නිසා තේ වගාවට ඉතා සුදුසුය.',
        accentHex: '#4ADE80',
      },
      {
        id: 'sl_west',
        x: 28,
        y: 62,
        labelSi: 'බටහිර වෙරළ තීරය',
        labelEn: 'Commercial Hub',
        explanationSi:
          'කොළඹ වරාය සහ ඉහළ ජන ඝනත්වය පිහිටි තෙත් කලාපීය ආර්ථික මධ්‍යස්ථානයයි.',
        accentHex: '#FB923C',
      },
      {
        id: 'sl_south',
        x: 52,
        y: 92,
        labelSi: 'දකුණු වෙරළ තීරය',
        labelEn: 'Coastal & Tourism',
        explanationSi:
          'ගාල්ල, මාතර සහ හම්බන්තොට ඇතුළත් ධීවර කර්මාන්තය හා සංචාරක ව්‍යාපාරය දියුණු කලාපයයි.',
        accentHex: '#F472B6',
      },
    ],
  },
  {
    id: 'diag_soil_profile',
    subjectId: 'agriculture',
    titleSi: 'පාංශු පැතිකඩ (Soil Profile)',
    subtitleEn: 'Interactive soil layers — Agriculture Unit 02',
    imageUrl: '/images/agriculture/u02_soil_profile.webp',
    aspectClass: 'aspect-[3/4]',
    hotspots: [
      {
        id: 'sp_grass',
        x: 50,
        y: 14,
        labelSi: 'කාබනික ආවරණය (O-Horizon)',
        labelEn: 'Organic Litter & Grass',
        explanationSi:
          'වැටුණු කොළ සහ තෘණ කොටස් දිරාපත් වී හියුමස් (Humus) සෑදෙන ඉහළම තට්ටුවයි.',
        accentHex: '#A3E635',
      },
      {
        id: 'sp_topsoil',
        x: 50,
        y: 28,
        labelSi: 'මතුපිට පස (Topsoil / A-Horizon)',
        labelEn: 'Fertile Root Zone',
        explanationSi:
          'හියුමස් සහ පෝෂක බහුල, බෝග වගාවට වඩාත්ම සුදුසු තද දුඹුරු ස්තරයයි.',
        accentHex: '#F59E0B',
      },
      {
        id: 'sp_subsoil',
        x: 50,
        y: 47,
        labelSi: 'යටි පස (Subsoil / B-Horizon)',
        labelEn: 'Clay & Minerals',
        explanationSi:
          'මැටි සහ ඛනිජ ලවණ තැන්පත් වී ඇති ගැඹුරු මුල් විහිදෙන කහ/තැඹිලි පැහැති ස්තරයයි.',
        accentHex: '#FB923C',
      },
      {
        id: 'sp_parent',
        x: 50,
        y: 66,
        labelSi: 'ජීර්ණ පාෂාණ (Weathered Rock / C)',
        labelEn: 'Parent Material',
        explanationSi:
          'මව් පාෂාණය කුඩා කැබලි වලට කැඩී පස නිර්මාණය වීමට ආරම්භ වන ස්තරයයි.',
        accentHex: '#94A3B8',
      },
      {
        id: 'sp_bedrock',
        x: 50,
        y: 84,
        labelSi: 'මව් පාෂාණය (Bedrock / R)',
        labelEn: 'Solid Granite Base',
        explanationSi:
          'සියලුම පස් ස්තරවලට පහළින් පිහිටි ජලය නොබසින දැඩි පාෂාණ ස්තරයයි.',
        accentHex: '#64748B',
      },
    ],
  },
];

export const AUDIO_LESSON_TRACKS: AudioLessonTrack[] = [
  {
    id: 'aud_ict_binary',
    subjectId: 'ict',
    titleSi: 'ද්විමය සංඛ්‍යා (Binary) සරල පැහැදිලි කිරීම',
    subtitleEn: 'ICT · Grade 10 Unit 01',
    voice: 'si-LK-ThiliniNeural',
    languageMode: 'sinhala',
    audioUrl: '/audio/ict_binary.mp3',
    durationSec: 42,
    transcript:
      'ආයුබෝවන් පුතේ! මේක සරලව තේරුම් ගන්න. ද්විමය සංඛ්‍යා (Binary) කියන්නේ 0 සහ 1 කියන ඉලක්කම් දෙක විතරක් පාවිච්චි කරන සංඛ්‍යා පද්ධතියක්. දශමය 10 ද්විමයෙන් 1010 ලෙස ලියනවා.',
  },
  {
    id: 'aud_maths_perimeter',
    subjectId: 'mathematics',
    titleSi: 'පරිමිතිය සහ වෘත්ත චාප දිග',
    subtitleEn: 'Mathematics · Book 1',
    voice: 'si-LK-ThiliniNeural',
    languageMode: 'sinhala',
    audioUrl: '/audio/maths_perimeter.mp3',
    durationSec: 36,
    transcript:
      'පුතේ, ඕනෑම ජ්‍යාමිතික රූපයක පරිමිතිය (Perimeter) කියන්නේ ඒ රූපය වටේ ඇවිදගෙන යන සම්පූර්ණ දුර. සමචතුරස්‍රයක පැත්තක් 7 cm නම්, පරිමිතිය 4 × 7 = 28 cm.',
  },
  {
    id: 'aud_science_cell',
    subjectId: 'science',
    titleSi: 'ශාක සෛලයේ ඉන්ද්‍රියිකා',
    subtitleEn: 'Science · Biology Unit',
    voice: 'si-LK-ThiliniNeural',
    languageMode: 'sinhala',
    audioUrl: '/audio/science_plant_cell.mp3',
    durationSec: 48,
    transcript:
      'ශාක සෛලයක් කියන්නේ පුංචි කර්මාන්තශාලාවක් වගේ. න්‍යෂ්ටිය ප්‍රධාන පාලක මැදිරිය, හරිතලව ආහාර නිපදවනවා, සෛල බිත්තිය හැඩය දෙනවා, මයිටොකොන්ඩ්‍රියාව ශක්තිය නිපදවනවා.',
  },
  {
    id: 'aud_science_digest',
    subjectId: 'science',
    titleSi: 'ආහාර ජීර්ණ පද්ධතිය',
    subtitleEn: 'Science · Human Body',
    voice: 'si-LK-ThiliniNeural',
    languageMode: 'sinhala',
    audioUrl: '/audio/science_digestive.mp3',
    durationSec: 40,
    transcript:
      'මුඛයෙන් පටන් ගන්නා ආහාර ගලනාලය දිගේ ආමාශයට යනවා. අක්මාව පිත නිපදවා මේද ජීර්ණයට උදව් වෙනවා. පෝෂක අවශෝෂණය කුඩා අන්ත්‍රයේදී සිදුවේ.',
  },
  {
    id: 'aud_geo_sl',
    subjectId: 'geography',
    titleSi: 'ශ්‍රී ලංකාවේ භූ විෂමතාවය හා මහවැලි',
    subtitleEn: 'Geography · Relief Map',
    voice: 'si-LK-ThiliniNeural',
    languageMode: 'sinhala',
    audioUrl: '/audio/geography_sri_lanka.mp3',
    durationSec: 34,
    transcript:
      'ශ්‍රී ලංකාව මධ්‍යම කඳුකරය, අතරමැදි උස්බිම් සහ වෙරළබඩ තැනිතලාව ලෙස කලාප 3කට බෙදෙනවා. දිගම ගඟ මහවැලි ගඟයි.',
  },
  {
    id: 'aud_en_unit1',
    subjectId: 'english',
    titleSi: 'Unit 1: Perseverance (Reading & Vocab)',
    subtitleEn: 'English · Bilingual Audio',
    voice: 'en-GB-SoniaNeural',
    languageMode: 'bilingual',
    audioUrl: '/audio/english_reading_unit1.mp3',
    durationSec: 32,
    transcript:
      'Perseverance. Success in your O-Level examination comes from steady daily habits. Key words: Perseverance, Comprehend, Consistent, Elaborate, Achieve.',
  },
];

// Expanded MCQ bank supporting Quick Drill (10), Speed Round (5), and Full Term Paper (cycled/expanded to 40)
export const FULL_EXAM_BANK: QuickQuizQuestion[] = [
  {
    id: 'q_maths_1',
    subjectId: 'mathematics',
    languageMode: 'sinhala',
    prompt: 'රූපයේ දැක්වෙන සෘජුකෝණී ත්‍රිකෝණයේ පාද 6 cm සහ 8 cm නම්, කර්ණය (Hypotenuse) කීයද?',
    questionImage: '/images/mathematics/u01_right_triangle_semicircle.webp',
    questionImageAltSi: 'සෘජුකෝණී ත්‍රිකෝණයක හා අර්ධ වෘත්තයක ජ්‍යාමිතික රූප සටහන',
    explanationImage: '/images/mathematics/u01_right_triangle_semicircle.webp',
    options: ['9 cm', '10 cm', '12 cm', '14 cm'],
    correctIndex: 1,
    explanationSi: 'පයිතගරස් සම්බන්ධය: c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.',
  },
  {
    id: 'q_maths_2',
    subjectId: 'mathematics',
    languageMode: 'sinhala',
    prompt: 'x² − 9 ප්‍රකාශනයේ සාධක (Factors) මොනවාද?',
    options: ['(x − 3)(x − 3)', '(x + 3)(x − 3)', '(x + 9)(x − 1)', '(x + 3)²'],
    correctIndex: 1,
    explanationSi: 'වර්ග දෙකක අන්තරය: a² − b² = (a + b)(a − b). එම නිසා x² − 3² = (x + 3)(x − 3).',
  },
  {
    id: 'q_science_1',
    subjectId: 'science',
    languageMode: 'sinhala',
    prompt: 'රූපයේ දැක්වෙන ශාක සෛලයේ ප්‍රභාසංශ්ලේෂණය සිදු කරන කොළ පැහැති ඉන්ද්‍රියිකාව කුමක්ද?',
    questionImage: '/images/science/u06_plant_cell.webp',
    questionImageAltSi: 'ශාක සෛලයේ හරිතලව සහ ඉන්ද්‍රියිකා පෙන්වන රූපය',
    explanationImage: '/images/science/u06_plant_cell.webp',
    options: ['න්‍යෂ්ටිය', 'හරිතලවය (Chloroplast)', 'රික්තකය', 'මයිටොකොන්ඩ්‍රියාව'],
    correctIndex: 1,
    explanationSi: 'හරිතප්‍රද (Chlorophyll) අඩංගු හරිතලවය ප්‍රභාසංශ්ලේෂණයෙන් ආහාර සාදයි.',
  },
  {
    id: 'q_science_2',
    subjectId: 'science',
    languageMode: 'sinhala',
    prompt: 'ආහාර ජීර්ණ පද්ධතියේ පෝෂක රුධිරයට අවශෝෂණය වන ප්‍රධාන ස්ථානය කුමක්ද?',
    questionImage: '/images/science/u12_digestive_system.webp',
    questionImageAltSi: 'මිනිස් ආහාර ජීර්ණ පද්ධතියේ රූප සටහන',
    explanationImage: '/images/science/u12_digestive_system.webp',
    options: ['ගලනාලය', 'ආමාශය', 'කුඩා අන්ත්‍රය (Small Intestine)', 'මහා අන්ත්‍රය'],
    correctIndex: 2,
    explanationSi: 'අංගුලිකා (Villi) පිහිටි කුඩා අන්ත්‍රය පෝෂක අවශෝෂණය කරන ප්‍රධාන ඉන්ද්‍රියයි.',
  },
  {
    id: 'q_ict_1',
    subjectId: 'ict',
    languageMode: 'sinhala',
    prompt: 'දශමය සංඛ්‍යා 10 ද්විමය සංඛ්‍යාවක් (Binary) ලෙස ලියූ විට ලැබෙන්නේ කුමක්ද?',
    options: ['1001₂', '1010₂', '1100₂', '1011₂'],
    correctIndex: 1,
    explanationSi: '8 + 2 = 10 වන බැවින් 10₁₀ = 1010₂ ලෙස දක්වයි.',
  },
  {
    id: 'q_ict_2',
    subjectId: 'ict',
    languageMode: 'sinhala',
    prompt: 'රූපයේ පරිපථයේ AND ආදාන (1, 0) සහ OR අනෙක් ආදානය 1 නම් LED ප්‍රතිදානය කීයද?',
    questionImage: '/images/ict/u04_logic_gate_circuit.webp',
    questionImageAltSi: 'AND සහ OR තර්ක ද්වාර සම්බන්ධ කර ඇති LED පරිපථය',
    explanationImage: '/images/ict/u04_logic_gate_circuit.webp',
    options: ['0 (OFF)', '1 (ON)', 'Error', 'Undefined'],
    correctIndex: 1,
    explanationSi: '1 AND 0 = 0. ඉන්පසු 0 OR 1 = 1 නිසා LED බල්බය දැල්වේ (ON)!',
  },
  {
    id: 'q_english_1',
    subjectId: 'english',
    languageMode: 'bilingual',
    prompt: 'Choose the closest Sinhala meaning for "Perseverance":',
    subPromptEn: 'Example: Perseverance helps students succeed.',
    options: ['ඉක්මන් කෝපය', 'නොපසුබට උත්සාහය', 'විවේකය', 'අමතක වීම'],
    correctIndex: 1,
    explanationSi: '"Perseverance" යන්නෙහි තේරුම "නොපසුබට උත්සාහය" යන්නයි.',
  },
  {
    id: 'q_english_2',
    subjectId: 'english',
    languageMode: 'bilingual',
    prompt: 'She _______ three essays so far.',
    subPromptEn: 'Signal phrase: "so far" (Present Perfect)',
    options: ['wrote', 'has written', 'writes', 'is writing'],
    correctIndex: 1,
    explanationSi: '"so far" (මේ වන තෙක්) යෙදී ඇති බැවින් Present Perfect (has written) නිවැරදියි.',
  },
  {
    id: 'q_buddhism_1',
    subjectId: 'buddhism',
    languageMode: 'sinhala',
    prompt: 'ත්‍රිලක්ෂණයට අයත් නොවන ලක්ෂණය කුමක්ද?',
    options: ['අනිච්ච', 'දුක්ඛ', 'අනත්ත', 'නිත්‍ය'],
    correctIndex: 3,
    explanationSi: 'අනිච්ච, දුක්ඛ සහ අනත්ත යන තුන ත්‍රිලක්ෂණයයි. "නිත්‍ය" යන්න එයට අයත් නොවේ.',
  },
  {
    id: 'q_geography_1',
    subjectId: 'geography',
    languageMode: 'sinhala',
    prompt: 'සිතියමේ දැක්වෙන ශ්‍රී ලංකාවේ දිගම ගංගා ද්‍රෝණිය කුමක්ද?',
    questionImage: '/images/geography/u02_sri_lanka_relief_map.webp',
    questionImageAltSi: 'ශ්‍රී ලංකාවේ භූ විෂමතාවය හා ගංගා දැක්වෙන සිතියම',
    explanationImage: '/images/geography/u02_sri_lanka_relief_map.webp',
    options: ['කැලණි ගඟ', 'මහවැලි ගඟ (335 km)', 'කළු ගඟ', 'වලවේ ගඟ'],
    correctIndex: 1,
    explanationSi: 'මධ්‍යම කඳුකරයෙන් ආරම්භ වී ත්‍රිකුණාමලයෙන් මුහුදට වැටෙන මහවැලි ගඟ දිගම ගඟයි.',
  },
  {
    id: 'q_civic_1',
    subjectId: 'civic',
    languageMode: 'sinhala',
    prompt: 'රූපයේ පෙන්වන ප්‍රජාතන්ත්‍රවාදී රාජ්‍යයේ ප්‍රධාන බලතල වෙන්කර ඇත්තේ ආයතන කීයකටද?',
    questionImage: '/images/civic/u01_three_branches.webp',
    questionImageAltSi: 'ව්‍යවස්ථාදායකය, විධායකය සහ අධිකරණය දක්වන රූප සටහන',
    explanationImage: '/images/civic/u01_three_branches.webp',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    explanationSi: 'ව්‍යවස්ථාදායකය, විධායකය සහ අධිකරණය ලෙස බලතල ආයතන 3කට වෙන් කර ඇත.',
  },
  {
    id: 'q_econ_1',
    subjectId: 'economics',
    languageMode: 'sinhala',
    prompt: 'මූලික ගිණුම්කරණ සමීකරණය (Accounting Equation) නිවැරදිව දැක්වෙන්නේ කුමන ප්‍රකාශයෙන්ද?',
    options: ['වත්කම් = හිමිකම + වගකීම් (Assets = Equity + Liabilities)', 'වත්කම් = ආදායම් + වියදම්', 'හිමිකම = වත්කම් + වගකීම්', 'වගකීම් = වත්කම් + හිමිකම'],
    correctIndex: 0,
    explanationSi: 'ව්‍යාපාරයක මුළු වත්කම් සැමවිටම අයිතිකරුගේ හිමිකම සහ බාහිර වගකීම්වල එකතුවට සමාන වේ (Assets = Equity + Liabilities).',
  },
  {
    id: 'q_agri_1',
    subjectId: 'agriculture',
    languageMode: 'sinhala',
    prompt: 'රූපයේ පාංශු පැතිකඩේ බෝග වගාවට වඩාත්ම සරු හියුමස් බහුල තද දුඹුරු ස්තරය කුමක්ද?',
    questionImage: '/images/agriculture/u02_soil_profile.webp',
    questionImageAltSi: 'පාංශු පැතිකඩේ විවිධ ස්තර දැක්වෙන රූප සටහන',
    explanationImage: '/images/agriculture/u02_soil_profile.webp',
    options: ['මතුපිට පස (Topsoil)', 'යටි පස (Subsoil)', 'ජීර්ණ පාෂාණ', 'මව් පාෂාණය'],
    correctIndex: 0,
    explanationSi: 'කාබනික ද්‍රව්‍ය (Humus) හා මුල් බහුල මතුපිට පස (A-Horizon) වඩාත්ම සරුය.',
  },
  {
    id: 'q_ent_1',
    subjectId: 'entrepreneurship',
    languageMode: 'sinhala',
    prompt: 'රූපයේ දැක්වෙන අලෙවිකරණ මිශ්‍රයේ (4Ps) අඩංගු නොවන මූලිකාංගය කුමක්ද?',
    questionImage: '/images/entrepreneurship/u03_marketing_4ps.webp',
    questionImageAltSi: 'අලෙවිකරණ මිශ්‍රයේ 4Ps චක්‍රීය රූප සටහන',
    explanationImage: '/images/entrepreneurship/u03_marketing_4ps.webp',
    options: ['Product', 'Price', 'Place', 'Passport'],
    correctIndex: 3,
    explanationSi: '4Ps වන්නේ Product (භාණ්ඩය), Price (මිල), Place (ස්ථානය) සහ Promotion (ප්‍රවර්ධනය) වේ.',
  },
  {
    id: 'q_sinhala_1',
    subjectId: 'sinhala',
    languageMode: 'sinhala',
    term: 1,
    prompt: 'සිංහල ව්‍යාකරණයේ "උක්ත-ආඛ්‍යාත සම්බන්ධය" තීරණය වන්නේ කුමක් මතද?',
    options: ['කර්මය මත', 'උක්ත පදය මත', 'නිපාත පදය මත', 'විභක්තිය මත පමණි'],
    correctIndex: 1,
    explanationSi: 'වාක්‍යයක ක්‍රියා පදය (ආඛ්‍යාතය) සෑම විටම උක්ත පදයේ පුරුෂය, ලිංගය සහ වචනය අනුව ගැළපේ.',
  },
  {
    id: 'q_maths_t2_1',
    subjectId: 'mathematics',
    languageMode: 'sinhala',
    term: 2,
    prompt: 'අරය 7 cm වූ අර්ධ වෘත්තාකාර තහඩුවක වක්‍ර චාපයේ දිග (π = 22/7) කීයද?',
    options: ['14 cm', '22 cm', '44 cm', '36 cm'],
    correctIndex: 1,
    explanationSi: 'අර්ධ වෘත්ත චාපය = ½ × 2πr = (22/7) × 7 = 22 cm. (මුළු පරිමිතිය නම් 22 + 14 = 36 cm).',
  },
  {
    id: 'q_maths_t3_1',
    subjectId: 'mathematics',
    languageMode: 'sinhala',
    term: 3,
    prompt: '3x − 5 = 10 නම්, x හි අගය කීයද?',
    options: ['3', '5', '6', '15'],
    correctIndex: 1,
    explanationSi: '3x = 10 + 5 = 15 → x = 15 ÷ 3 = 5 වේ.',
  },
  {
    id: 'q_science_t2_1',
    subjectId: 'science',
    languageMode: 'sinhala',
    term: 2,
    prompt: 'මිනිස් ආහාර ජීර්ණයේදී මේදය ඉමල්සිකරණය කරන පිත (Bile) නිපදවන්නේ කුමන අවයවයෙන්ද?',
    questionImage: '/images/science/u12_digestive_system.webp',
    questionImageAltSi: 'මිනිස් ආහාර ජීර්ණ පද්ධතිය',
    options: ['ආමාශය', 'අක්මාව (Liver)', 'ගලනාලය', 'මහා අන්ත්‍රය'],
    correctIndex: 1,
    explanationSi: 'අක්මාව පිත නිපදවන අතර එය මේදය කුඩා බිංදු බවට කඩා (Emulsification) ජීර්ණය පහසු කරයි.',
  },
  {
    id: 'q_science_t3_1',
    subjectId: 'science',
    languageMode: 'sinhala',
    term: 3,
    prompt: 'ප්‍රභාසංශ්ලේෂණයේදී ශාක මගින් වායුගෝලයට මුදාහරින වායුව කුමක්ද?',
    questionImage: '/images/science/u06_plant_cell.webp',
    questionImageAltSi: 'ශාක සෛලයේ හරිතලවය',
    options: ['කාබන් ඩයොක්සයිඩ් (CO₂)', 'ඔක්සිජන් (O₂)', 'නයිට්‍රජන් (N₂)', 'මීතේන්'],
    correctIndex: 1,
    explanationSi: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ නිසා ඔක්සිජන් (O₂) නිදහස් වේ.',
  },
  {
    id: 'q_ict_t2_1',
    subjectId: 'ict',
    languageMode: 'sinhala',
    term: 2,
    prompt: 'ද්විමය සංඛ්‍යා 1101₂ හි දශමය (Decimal) අගය කීයද?',
    options: ['11', '12', '13', '15'],
    correctIndex: 2,
    explanationSi: '8 + 4 + 0 + 1 = 13₁₀ වේ.',
  },
  {
    id: 'q_english_t2_1',
    subjectId: 'english',
    languageMode: 'bilingual',
    term: 2,
    prompt: 'Select the correct tense: We _______ our O/L revision already.',
    subPromptEn: 'Signal word: "already" (Present Perfect)',
    options: ['start', 'started', 'have started', 'starting'],
    correctIndex: 2,
    explanationSi: '"already" යනු Present Perfect කාල ලකුණක් නිසා "have started" නිවැරදියි.',
  },
  {
    id: 'q_buddhism_t2_1',
    subjectId: 'buddhism',
    languageMode: 'sinhala',
    term: 2,
    prompt: 'ආර්ය අෂ්ටාංගික මාර්ගයේ "සීල" ශික්ෂාවට අයත් අංග 3 කුමක්ද?',
    options: [
      'සම්මා වාචා · කම්මන්ත · ආජීව',
      'සම්මා දිට්ඨි · සංකප්ප · සති',
      'සම්මා වායාම · සති · සමාධි',
      'සම්මා සමාධි · දිට්ඨි · ආජීව',
    ],
    correctIndex: 0,
    explanationSi: 'සීල ශික්ෂාවට සම්මා වාචා (යහපත් වචන), කම්මන්ත (ක්‍රියා), සහ ආජීව (ජීවිකාව) අයත් වේ.',
  },
  {
    id: 'q_geo_t2_1',
    subjectId: 'geography',
    languageMode: 'sinhala',
    term: 2,
    prompt: 'ශ්‍රී ලංකාවේ උසම කන්ද වන පිදුරුතලාගලෙහි උස කීයද?',
    questionImage: '/images/geography/u02_sri_lanka_relief_map.webp',
    questionImageAltSi: 'ශ්‍රී ලංකාවේ මධ්‍යම කඳුකරය සහ භූ විෂමතාවය',
    options: ['2,243 m', '2,524 m', '1,800 m', '3,120 m'],
    correctIndex: 1,
    explanationSi: 'මධ්‍යම කඳුකරයේ පිහිටි පිදුරුතලාගල කන්දේ උස මීටර 2,524 කි.',
  },
  {
    id: 'q_civic_t2_1',
    subjectId: 'civic',
    languageMode: 'sinhala',
    term: 2,
    prompt: 'නීති අර්ථ නිරූපණය කර සාධාරණ යුක්තිය පසිඳලීම කුමන ආයතනයේ කාර්යයද?',
    questionImage: '/images/civic/u01_three_branches.webp',
    questionImageAltSi: 'බලතල බෙදීමේ ආයතන 3',
    options: ['ව්‍යවස්ථාදායකය', 'විධායකය', 'අධිකරණය (Judiciary)', 'මැතිවරණ කොමිසම'],
    correctIndex: 2,
    explanationSi: 'ස්වාධීන අධිකරණය මගින් නීතිය අර්ථ නිරූපණය කර යුක්තිය පසිඳලනු ලැබේ.',
  },
  {
    id: 'q_econ_t2_1',
    subjectId: 'economics',
    languageMode: 'sinhala',
    term: 2,
    prompt: 'ව්‍යාපාරයක් රු. 25,000කට ණයට භාණ්ඩ මිලදී ගත් විට ගිණුම්කරණ සමීකරණයට සිදු වන ද්විත්ව බලපෑම කුමක්ද?',
    options: ['වත්කම් (+25,000) හා හිමිකම (+25,000)', 'වත්කම් (+25,000) හා වගකීම් (+25,000)', 'වත්කම් (−25,000) හා වගකීම් (−25,000)', 'හිමිකම (+25,000) හා වගකීම් (−25,000)'],
    correctIndex: 1,
    explanationSi: 'තොග (වත්කම්) රු. 25,000කින් වැඩි වන අතර වෙළඳ ණයහිමියන් (වගකීම්) රු. 25,000කින් වැඩි වේ.',
  },
  {
    id: 'q_agri_t2_1',
    subjectId: 'agriculture',
    languageMode: 'sinhala',
    term: 2,
    prompt: 'ශාක මුල් වර්ධනයට වැඩිපුරම උපකාරී වන ප්‍රධාන පෝෂකය කුමක්ද?',
    options: ['නයිට්‍රජන් (N)', 'පොස්පරස් (P)', 'පොටෑසියම් (K)', 'කාබන්'],
    correctIndex: 1,
    explanationSi: 'N = කොළ, P = මුල් වර්ධනය, K = මල්/ඵල හා රෝග ප්‍රතිරෝධය.',
  },
  {
    id: 'q_ent_t2_1',
    subjectId: 'entrepreneurship',
    languageMode: 'sinhala',
    term: 2,
    prompt: 'වියදම රු. 3,000ක් වූ පැළ 20ක් රු. 220 බැගින් විකුණූ විට මුළු ලාභය කීයද?',
    options: ['රු. 4,400', 'රු. 1,400', 'රු. 2,200', 'රු. 600'],
    correctIndex: 1,
    explanationSi: 'ආදායම = 20 × 220 = රු. 4,400. ලාභය = 4,400 − 3,000 = රු. 1,400.',
  },
  {
    id: 'q_sinhala_t2_1',
    subjectId: 'sinhala',
    languageMode: 'sinhala',
    term: 2,
    prompt: '"අපි හෙට විද්‍යාලයට ____." නිවැරදි ආඛ්‍යාතය තෝරන්න:',
    options: ['යමි', 'යමු', 'යති', 'යයි'],
    correctIndex: 1,
    explanationSi: '"අපි" යනු උත්තම පුරුෂ බහුවචන උක්තයක් නිසා "-මු" (යමු) නිවැරදියි.',
  },
];

export function shuffleQuestionOptions(q: QuickQuizQuestion): QuickQuizQuestion {
  // Keep optionImages aligned if present
  const indices = q.options.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  const newOptions = indices.map((idx) => q.options[idx]);
  const newCorrect = indices.indexOf(q.correctIndex);
  const newOptionImages =
    q.optionImages && q.optionImages.length === q.options.length
      ? indices.map((idx) => q.optionImages![idx])
      : undefined;
  return {
    ...q,
    options: newOptions,
    correctIndex: newCorrect,
    ...(newOptionImages ? { optionImages: newOptionImages } : {}),
  };
}

export function getUnifiedQuestionPool(): QuickQuizQuestion[] {
  const fromSeeds: QuickQuizQuestion[] = [];
  ALL_SUBJECT_SEEDS.forEach((subj, sIdx) => {
    (subj.mcqs || []).forEach((q, qIdx) => {
      fromSeeds.push({
        ...(q as QuickQuizQuestion),
        term: ((((sIdx + qIdx) % 3) + 1) as 1 | 2 | 3),
      });
    });
  });

  const taggedFull = FULL_EXAM_BANK.map((q, idx) => ({
    ...q,
    term: q.term ?? (((idx % 3) + 1) as 1 | 2 | 3),
  }));

  const fromUnits: QuickQuizQuestion[] = getAllUnitMcqsAsQuizQuestions().map((q) => ({
    ...q,
    term: q.term,
  }));

  const seen = new Set<string>();
  const combined: QuickQuizQuestion[] = [];
  [...fromUnits, ...taggedFull, ...fromSeeds].forEach((q) => {
    if (!seen.has(q.prompt)) {
      seen.add(q.prompt);
      combined.push(q);
    }
  });
  return combined;
}

export function buildTermTestPaper(options: {
  subjectId?: string;
  term?: 0 | 1 | 2 | 3;
  count?: number;
}): QuickQuizQuestion[] {
  const { subjectId = 'all', term = 0, count = 10 } = options;
  const pool = getUnifiedQuestionPool();

  let filtered = pool.filter((q) => {
    if (subjectId !== 'all' && q.subjectId !== subjectId) return false;
    if (term !== 0 && q.term !== term) return false;
    return true;
  });

  // Fallback gracefully so Unlimited Practice / Term Test never returns empty
  if (filtered.length === 0 && subjectId !== 'all') {
    filtered = pool.filter((q) => q.subjectId === subjectId);
  }
  if (filtered.length === 0) {
    filtered = pool;
  }

  // Fisher-Yates shuffle
  const shuffled = [...filtered];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const out: QuickQuizQuestion[] = [];
  const total = Math.min(count, Math.max(filtered.length, Math.min(count, 20)));
  for (let i = 0; i < total; i++) {
    const base = shuffled[i % shuffled.length];
    out.push(
      shuffleQuestionOptions({
        ...base,
        id: `${base.id}_tt_${Date.now()}_${i}`,
      })
    );
  }
  return out;
}

export function buildExamPaper(mode: 'quick' | 'speed' | 'full' | 'term'): QuickQuizQuestion[] {
  const pool = getUnifiedQuestionPool();
  const targetCount = mode === 'speed' ? 5 : mode === 'quick' ? 10 : mode === 'term' ? 20 : 40;
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const result: QuickQuizQuestion[] = [];
  for (let i = 0; i < targetCount; i++) {
    const base = shuffled[i % shuffled.length];
    result.push(
      shuffleQuestionOptions({
        ...base,
        id: `${base.id}_${i + 1}`,
      })
    );
  }
  return result;
}

export function computeBadges(
  profile: UserProgressState,
  reviewedMistakesCount: number,
  speedRoundPassed: boolean
): BadgeItem[] {
  const isNight = new Date().getHours() >= 20 || new Date().getHours() < 5;
  return [
    {
      id: 'b_3d',
      name: '3-Day Spark',
      titleSi: 'දින 3ක ආරම්භය',
      descriptionSi: 'අඛණ්ඩව දින 3ක් පාඩම් කරන්න',
      icon: 'Sparkles',
      colorHex: '#38BDF8',
      unlocked: profile.longestStreak >= 3,
    },
    {
      id: 'b_7d',
      name: '7-Day Fire',
      titleSi: 'සතියේ ගිනිසිළුව',
      descriptionSi: 'අඛණ්ඩව දින 7ක් Streak පවත්වා ගන්න',
      icon: 'Flame',
      colorHex: '#F97316',
      unlocked: profile.longestStreak >= 7,
    },
    {
      id: 'b_30d',
      name: '30-Day Unstoppable',
      titleSi: 'මාසයේ විශිෂ්ටයා',
      descriptionSi: 'අඛණ්ඩව දින 30ක් පාඩම් කරන්න',
      icon: 'Crown',
      colorHex: '#FBBF24',
      unlocked: profile.longestStreak >= 30,
    },
    {
      id: 'b_math',
      name: 'Math Wizard',
      titleSi: 'ගණිත ශූරයා',
      descriptionSi: 'XP 200+ ලබා ගණිත පාඩම් සම්පූර්ණ කරන්න',
      icon: 'Calculator',
      colorHex: '#60A5FA',
      unlocked: profile.xp >= 200,
    },
    {
      id: 'b_ict',
      name: 'ICT Hacker',
      titleSi: 'ICT ප්‍රවීණයා',
      descriptionSi: 'Binary සහ Logic Gates සම්පූර්ණ කරන්න',
      icon: 'Cpu',
      colorHex: '#22D3EE',
      unlocked: profile.completedLessonsCount >= 3,
    },
    {
      id: 'b_grammar',
      name: 'Grammar Guru',
      titleSi: 'ඉංග්‍රීසි දක්ෂයා',
      descriptionSi: 'Bilingual English වචන 5 පුහුණු වන්න',
      icon: 'Languages',
      colorHex: '#A78BFA',
      unlocked: profile.completedLessonsCount >= 5,
    },
    {
      id: 'b_science',
      name: 'Science Explorer',
      titleSi: 'විද්‍යා ගවේෂකයා',
      descriptionSi: 'Interactive Science diagrams ගවේෂණය කරන්න',
      icon: 'FlaskConical',
      colorHex: '#34D399',
      unlocked: profile.xp >= 120,
    },
    {
      id: 'b_night',
      name: 'Night Owl',
      titleSi: 'රාත්‍රී අධ්‍යයන තරුව',
      descriptionSi: 'රාත්‍රී 8න් පසු පාඩම් කිරීම',
      icon: 'Moon',
      colorHex: '#818CF8',
      unlocked: isNight || profile.studyMinutesToday >= 40,
    },
    {
      id: 'b_crusher',
      name: 'Mistake Crusher',
      titleSi: 'වැරදි ජයග්‍රාහකයා',
      descriptionSi: 'Mistake Bank ප්‍රශ්න 1ක් හෝ පුනරීක්ෂණය කරන්න',
      icon: 'ShieldCheck',
      colorHex: '#10B981',
      unlocked: reviewedMistakesCount >= 1,
    },
    {
      id: 'b_speed',
      name: 'Speed Demon',
      titleSi: 'වේගවත් ශූරයා',
      descriptionSi: '2-Minute Speed Round ජයග්‍රහණය කරන්න',
      icon: 'Zap',
      colorHex: '#F472B6',
      unlocked: speedRoundPassed || profile.quizAvgScore >= 85,
    },
  ];
}
