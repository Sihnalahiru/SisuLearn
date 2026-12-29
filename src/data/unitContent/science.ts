import type { UnitLessonData } from './types';

export const SCIENCE_UNITS: UnitLessonData[] = [
  // Term 1 (Science Book 1, pp. 1–134)
  {
    unitId: 'sci_t1_1',
    subjectId: 'science',
    term: 1,
    pageRange: '1–22',
    titleSi: 'ජීවයේ රසායනික පදනම',
    subtitleEn: 'Chemical Basis of Life',
    languageMode: 'sinhala',
    storyIntro: 'අපේ ශරීරය සෑදී ඇත්තේ C, H, O, N වැනි මූලද්‍රව්‍යවලින් තැනුණු ජෛව අණු වලිනි. කාබෝහයිඩ්‍රේට, ප්‍රෝටීන, ලිපිඩ, න්‍යෂ්ටික අම්ල හා ජලයේ කාර්යභාරය මෙහිදී හදාරමු.',
    keyPoints: [
      'ප්‍රධාන කාබනික සංයෝග 4: කාබෝහයිඩ්‍රේට, ප්‍රෝටීන, ලිපිඩ, න්‍යෂ්ටික අම්ල.',
      'ප්‍රධාන මූලද්‍රව්‍ය 4 (96%): C, H, O, N.',
      'ප්‍රෝටීනවල තැනුම් ඒකකය ඇමයිනෝ අම්ල; එන්සයිම සියල්ල ප්‍රෝටීන වේ.',
      'රසායනික පරීක්ෂණ: පිෂ්ඨය = අයඩින් (තද නිල්), ග්ලූකෝස් = බෙනඩික්ට් (ගඩොල් රතු), ප්‍රෝටීන = බයියුරෙට් (දම්).'
    ],
    formulas: ['C₆H₁₂O₆', 'පිෂ්ඨය + I₂ → තද නිල්'],
    memoryTrick: 'අයඩින්-පිෂ්ඨය (නිල්), බෙනඩික්ට්-සීනි (ගඩොල් රතු), බයියුරෙට්-ප්‍රෝටීන (දම්).',
    modelAnswerTitle: 'ජෛව පද්ධති සඳහා ජලයේ වැදගත්කම',
    modelAnswerBody: 'ජලය විශ්වීය ද්‍රාවකයක් ලෙස ද්‍රව්‍ය පරිවහනය කරයි, ඉහළ විශිෂ්ට තාප ධාරිතාව නිසා දේහ උෂ්ණත්වය නියතව තබයි, ප්‍රතික්‍රියා මාධ්‍යයක් ලෙස ක්‍රියා කරයි.',
    examTip: 'DNA (ද්විත්ව හෙලික්ස) හා RNA (තනි පටය) වෙනස්කම් වගුවක් ලෙස පාඩම් කරන්න.',
    flashcards: [
      { front: 'ප්‍රෝටීන හඳුනා ගන්නා පරීක්ෂණය කුමක්ද?', back: 'බයියුරෙට් (Biuret) — දම් පැහැය.' },
      { front: 'විටමින් A ඌනතාවයෙන් වැළඳෙන රෝගය?', back: 'රාත්‍රී අන්ධතාව.' }
    ],
    mcqs: [
      {
        prompt: 'ග්ලූකෝස් බෙනඩික්ට් ද්‍රාවණය සමඟ රත් කළ විට ලැබෙන වර්ණය?',
        options: ['තද නිල්', 'දම්', 'ගඩොල් රතු අවක්ෂේපය', 'කොළ'],
        correctIndex: 2,
        explanationSi: 'ඔක්සිහාරක සීනි බෙනඩික්ට් සමඟ ගඩොල් රතු අවක්ෂේපයක් සාදයි.'
      },
      {
        prompt: 'ලිපිඩවල තැනුම් ඒකක මොනවාද?',
        options: ['ඇමයිනෝ අම්ල', 'මේද අම්ල හා ග්ලිසරෝල්', 'ග්ලූකෝස්', 'නියුක්ලියෝටයිඩ'],
        correctIndex: 1,
        explanationSi: 'ලිපිඩ ජල විච්ඡේදනයෙන් මේද අම්ල හා ග්ලිසරෝල් ලැබේ.'
      }
    ]
  },
  {
    unitId: 'sci_t1_2',
    subjectId: 'science',
    term: 1,
    pageRange: '23–51',
    titleSi: 'සරල රේඛීය චලිතය',
    subtitleEn: 'Motion in a Straight Line',
    languageMode: 'sinhala',
    storyIntro: 'දුම්රියක් ගමන් කිරීම හෝ බෝලයක් වැටීම විද්‍යාත්මකව විස්තර කිරීමට දුර, විස්ථාපනය, ප්‍රවේගය හා ත්වරණය භාවිත කෙරේ.',
    keyPoints: [
      'දුර අදිශයකි; විස්ථාපනය දෛශිකයකි (විශාලත්වය + දිශාව).',
      'ප්‍රවේගය = විස්ථාපනය / කාලය; ත්වරණය a = (v − u) / t.',
      'v-t ප්‍රස්තාරයේ අනුක්‍රමණය = ත්වරණය; යට වර්ගඵලය = විස්ථාපනය.'
    ],
    formulas: ['a = (v − u) / t', 'g ≈ 10 m s⁻²'],
    memoryTrick: 'v-t ප්‍රස්තාරයේ "බෑවුම = ත්වරණය, යට වර්ගඵලය = විස්ථාපනය".',
    modelAnswerTitle: 'ඒකාකාර ත්වරණයෙන් චලනය වන රථයක්',
    modelAnswerBody: 'u = 0 සිට 5 s කින් v = 20 m s⁻¹ වූ විට a = (20−0)/5 = 4 m s⁻². දුර = ½ × 5 × 20 = 50 m.',
    examTip: 'මුල් ස්ථානයටම ආපසු ආ විට විස්ථාපනය 0 යි.',
    flashcards: [
      { front: 'v-t ප්‍රස්තාරයක තිරස් රේඛාවකින් දැක්වෙන්නේ?', back: 'ඒකාකාර ප්‍රවේගය (a = 0).' },
      { front: 'මන්දනය යනු කුමක්ද?', back: 'සෘණ ත්වරණය (ප්‍රවේගය අඩු වීම).' }
    ],
    mcqs: [
      {
        prompt: '10 m s⁻¹ සිට 4 s කින් 26 m s⁻¹ දක්වා ත්වරණය වූ රථයක ත්වරණය?',
        options: ['2 m s⁻²', '4 m s⁻²', '6 m s⁻²', '16 m s⁻²'],
        correctIndex: 1,
        explanationSi: 'a = (26 − 10) / 4 = 4 m s⁻².'
      },
      {
        prompt: 'පහත ඒවායින් දෛශික රාශිය?',
        options: ['දුර', 'වේගය', 'විස්ථාපනය', 'කාලය'],
        correctIndex: 2,
        explanationSi: 'විස්ථාපනයට දිශාවක් ඇත.'
      }
    ]
  },
  {
    unitId: 'sci_t1_3',
    subjectId: 'science',
    term: 1,
    pageRange: '52–81',
    titleSi: 'පදාර්ථයේ ව්‍යුහය',
    subtitleEn: 'Structure of Matter',
    languageMode: 'sinhala',
    storyIntro: 'පරමාණුවක න්‍යෂ්ටිය තුළ ප්‍රෝටෝන හා නියුට්‍රෝන ද වටා ඉලෙක්ට්‍රෝන ද පවතී. ආවර්තිතා වගුව මගින් මූලද්‍රව්‍ය ගුණ පුරෝකථනය කරමු.',
    keyPoints: [
      'Z = ප්‍රෝටෝන ගණන; A = ප්‍රෝටෝන + නියුට්‍රෝන.',
      'සමස්ථානික: සමාන Z, වෙනස් N.',
      'ආවර්තය = කවච ගණන; කාණ්ඩය = අවසාන කවචයේ e⁻ ගණන.'
    ],
    formulas: ['A = Z + N', 'Na = 2, 8, 1'],
    memoryTrick: 'ආවර්තය = කවච ගණන; කාණ්ඩය = අවසන් කවචයේ ඉලෙක්ට්‍රෝන ගණන.',
    modelAnswerTitle: 'Mg (Z=12, A=24) වින්‍යාසය',
    modelAnswerBody: 'p = 12, e = 12, n = 12. වින්‍යාසය 2, 8, 2 → 3 වන ආවර්තය, II කාණ්ඩය.',
    examTip: 'මූලද්‍රව්‍ය 1–20 (H සිට Ca) සංකේත පිළිවෙළින් පාඩම් කරන්න.',
    flashcards: [
      { front: 'විද්‍යුත් ඍණතාව වැඩිම මූලද්‍රව්‍යය?', back: 'ෆ්ලුවෝරීන් (F).' },
      { front: 'Cl (Z=17) වින්‍යාසය?', back: '2, 8, 7 (VII කාණ්ඩය).' }
    ],
    mcqs: [
      {
        prompt: 'Z=11, A=23 වන Na පරමාණුවක නියුට්‍රෝන ගණන?',
        options: ['11', '12', '23', '34'],
        correctIndex: 1,
        explanationSi: 'N = 23 − 11 = 12.'
      },
      {
        prompt: 'වින්‍යාසය 2, 8, 6 වන මූලද්‍රව්‍යයේ ආවර්තය හා කාණ්ඩය?',
        options: ['3, VI', '6, III', '2, VI', '3, II'],
        correctIndex: 0,
        explanationSi: 'කවච 3, අවසන් කවචයේ e⁻ 6 → 3 වන ආවර්තය, VI කාණ්ඩය.'
      }
    ]
  },
  {
    unitId: 'sci_t1_4',
    subjectId: 'science',
    term: 1,
    pageRange: '82–96',
    titleSi: 'චලිතය පිළිබඳ නිව්ටන් නියම',
    subtitleEn: "Newton's Laws of Motion",
    languageMode: 'sinhala',
    storyIntro: 'බස් රථයක් තිරිංග තද කළ විට ඉදිරියට විසි වීම හා රොකට්ටුවක් ඉහළ නැගීම නිව්ටන් නියම තුනෙන් පැහැදිලි වේ.',
    keyPoints: [
      '1 වන නියමය: අවස්ථිතිය (බාහිර බල නැතිව ප්‍රවේගය නියතයි).',
      '2 වන නියමය: F = ma (ඒකකය N).',
      '3 වන නියමය: සමාන හා ප්‍රතිවිරුද්ධ ක්‍රියා-ප්‍රතික්‍රියා.',
      'බර W = mg; ගම්‍යතාව p = mv.'
    ],
    formulas: ['F = ma', 'W = mg', 'p = mv'],
    memoryTrick: '1 = අවස්ථිතිය, 2 = F=ma, 3 = ක්‍රියා ↔ ප්‍රතික්‍රියා.',
    modelAnswerTitle: 'F = ma ගණනය',
    modelAnswerBody: '4 kg ස්කන්ධයකට 20 N බලයක් යෙදූ විට a = 20 / 4 = 5 m s⁻². බර W = 4 × 10 = 40 N.',
    examTip: 'ක්‍රියා-ප්‍රතික්‍රියා ක්‍රියා කරන්නේ වෙනස් වස්තු දෙකක් මතය.',
    flashcards: [
      { front: 'ගම්‍යතාවයේ SI ඒකකය?', back: 'kg m s⁻¹.' },
      { front: '2 kg වස්තුවක බර (g=10)?', back: '20 N.' }
    ],
    mcqs: [
      {
        prompt: '5 kg ස්කන්ධයකට 3 m s⁻² ත්වරණයක් දීමට අවශ්‍ය බලය?',
        options: ['8 N', '15 N', '1.6 N', '50 N'],
        correctIndex: 1,
        explanationSi: 'F = 5 × 3 = 15 N.'
      },
      {
        prompt: 'රොකට් චලිතය පැහැදිලි කරන නියමය?',
        options: ['නිව්ටන් 1', 'නිව්ටන් 2', 'නිව්ටන් 3', 'පැස්කල්'],
        correctIndex: 2,
        explanationSi: 'වායු පිටකිරීමේ ප්‍රතික්‍රියාව (තෙවන නියමය).'
      }
    ]
  },
  {
    unitId: 'sci_t1_5',
    subjectId: 'science',
    term: 1,
    pageRange: '97–107',
    titleSi: 'ඝර්ෂණය',
    subtitleEn: 'Friction',
    languageMode: 'sinhala',
    storyIntro: 'ඇවිදීමට හා තිරිංග තද කිරීමට ඝර්ෂණය අවශ්‍ය වුවත් යන්ත්‍රවල ශක්ති හානියට එය හේතු වේ.',
    keyPoints: [
      'වර්ග 3: ස්ථිතික, සීමාකාරී සහ ගතික ඝර්ෂණය.',
      'ස්පර්ශ පෘෂ්ඨ වර්ගඵලය මත රඳා නොපවතී; රළුකම හා අභිලම්බ ප්‍රතික්‍රියාව මත රඳා පවතී.',
      'වැඩි කිරීමට ටයර් කට්ට ද අඩු කිරීමට ලිහිසි තෙල් හා බෝල බෙයාරිං ද යොදයි.'
    ],
    formulas: ['f ∝ R'],
    memoryTrick: 'ඝර්ෂණය වර්ගඵලයට අදාළ නැත — බරට හා රළුකමට පමණි!',
    modelAnswerTitle: 'සීමාකාරී හා ගතික ඝර්ෂණය',
    modelAnswerBody: 'චලනය ආරම්භ වීමට මොහොතකට පෙර ඇති උපරිම ඝර්ෂණය සීමාකාරී ඝර්ෂණයයි. චලනය වන විට ගතික ඝර්ෂණය ඊට මඳක් අඩුය.',
    examTip: 'ගඩොලක කුමන පැත්ත තැබුවත් ඝර්ෂණය සමානය.',
    flashcards: [
      { front: 'ඝර්ෂණය අඩු කරන ක්‍රම 2?', back: 'ලිහිසි තෙල්, බෝල බෙයාරිං.' },
      { front: 'ඝර්ෂණය රඳා නොපවතින සාධකය?', back: 'ස්පර්ශ පෘෂ්ඨ වර්ගඵලය.' }
    ],
    mcqs: [
      {
        prompt: 'ඝර්ෂණය වැඩි කිරීමට යොදන ක්‍රමය?',
        options: ['තෙල් දැමීම', 'බෙයාරිං යෙදීම', 'ටයර් කට්ට කැපීම', 'ඔප දැමීම'],
        correctIndex: 2,
        explanationSi: 'ටයර් කට්ට ලිස්සීම වළක්වයි.'
      },
      {
        prompt: 'වස්තුවක් ලිස්සා යන විට පවතින ඝර්ෂණය?',
        options: ['ස්ථිතික', 'ගතික', 'ශූන්‍ය', 'අනන්ත'],
        correctIndex: 1,
        explanationSi: 'චලිතයේදී ක්‍රියා කරන්නේ ගතික ඝර්ෂණයයි.'
      }
    ]
  },
  {
    unitId: 'sci_t1_6',
    subjectId: 'science',
    term: 1,
    pageRange: '108–120',
    titleSi: 'ශාක හා සත්ත්ව සෛලවල ව්‍යුහය හා කාර්ය',
    subtitleEn: 'Plant & Animal Cells',
    languageMode: 'sinhala',
    storyIntro: 'ජීවයේ මූලික ඒකකය වන සෛලයේ ඉන්ද්‍රියිකා සහ ශාක-සත්ත්ව සෛල අතර වෙනස්කම් හඳුනාගනිමු.',
    keyPoints: [
      'ශාක සෛලවල පමණක්: සෛල බිත්තිය, හරිතලව, විශාල මධ්‍ය රික්තකය.',
      'මයිටොකොන්ඩ්‍රියා = ATP ශක්තිය; රයිබොසෝම = ප්‍රෝටීන.',
      'න්‍යෂ්ටිය = DNA හා සෛල පාලනය.'
    ],
    formulas: ['සෛලය → පටකය → ඉන්ද්‍රිය → පද්ධතිය'],
    memoryTrick: 'ශාක සෛලයට විශේෂ 3: බිත්තිය + හරිතලව + විශාල රික්තකය.',
    modelAnswerTitle: 'සෛල බිත්තිය හා ප්ලාස්ම පටලය',
    modelAnswerBody: 'සෛල බිත්තිය සෙලියුලෝස්මය අජීවී පාරගම්‍ය ආවරණයකි. ප්ලාස්ම පටලය ජීවී වරණීය පාරගම්‍ය පටලයකි.',
    examTip: 'වර්ණක (අයඩින්/මෙතිලීන් බ්ලූ) භාවිතය අන්වීක්ෂ පරීක්ෂණයේදී පැහැදිලි බව වැඩි කරයි.',
    flashcards: [
      { front: 'සෛලයේ බලාගාරය?', back: 'මයිටොකොන්ඩ්‍රියා.' },
      { front: 'ප්‍රෝටීන සංශ්ලේෂණ ස්ථානය?', back: 'රයිබොසෝම.' }
    ],
    mcqs: [
      {
        prompt: 'සත්ත්ව සෛලයේ නැති කොටස?',
        options: ['න්‍යෂ්ටිය', 'මයිටොකොන්ඩ්‍රියා', 'හරිතලව', 'රයිබොසෝම'],
        correctIndex: 2,
        explanationSi: 'හරිතලව ශාක සෛලවල පමණි.'
      },
      {
        prompt: 'ප්‍රභාසංශ්ලේෂණය සිදුවන්නේ?',
        options: ['හරිතලවය', 'ගොල්ගි දේහය', 'රික්තකය', 'න්‍යෂ්ටිය'],
        correctIndex: 0,
        explanationSi: 'හරිතප්‍රද අඩංගු හරිතලවය තුළයි.'
      }
    ]
  },
  {
    unitId: 'sci_t1_7',
    subjectId: 'science',
    term: 1,
    pageRange: '121–134',
    titleSi: 'මූලද්‍රව්‍ය හා සංයෝග ප්‍රමාණනය',
    subtitleEn: 'Quantification of Elements & Compounds',
    languageMode: 'sinhala',
    storyIntro: 'පරමාණු හා අණු ගණන් කිරීමට රසායන විද්‍යාවේ භාවිත කරන මවුලය (Mole) සහ ඇවගාඩ්‍රෝ නියතය මෙහිදී ඉගෙන ගනිමු.',
    keyPoints: [
      'L = 6.022 × 10²³ mol⁻¹.',
      'මවුල ගණන n = m / M.',
      'සාපේක්ෂ පරමාණුක ස්කන්ධයේ පදනම ¹²C සමස්ථානිකයයි.'
    ],
    formulas: ['n = m / M', 'L = 6.022 × 10²³'],
    memoryTrick: 'n = m / M — ස්කන්ධය මවුලික ස්කන්ධයෙන් බෙදන්න.',
    modelAnswerTitle: 'CO₂ 22 g හි මවුල ගණන',
    modelAnswerBody: 'M(CO₂) = 12 + 32 = 44 g mol⁻¹. n = 22 / 44 = 0.5 mol.',
    examTip: 'අණු ගණන = n × L.',
    flashcards: [
      { front: 'H₂O මවුලික ස්කන්ධය?', back: '18 g mol⁻¹.' },
      { front: 'ඇවගාඩ්‍රෝ නියතයේ අගය?', back: '6.022 × 10²³ mol⁻¹.' }
    ],
    mcqs: [
      {
        prompt: 'ජලය (H₂O) 36 g හි මවුල ගණන?',
        options: ['0.5', '1', '2', '4'],
        correctIndex: 2,
        explanationSi: '36 / 18 = 2 mol.'
      },
      {
        prompt: 'CaCO₃ හි Mᵣ (Ca=40, C=12, O=16)?',
        options: ['68', '84', '100', '112'],
        correctIndex: 2,
        explanationSi: '40 + 12 + 48 = 100.'
      }
    ]
  },

  // Term 2
  {
    unitId: 'sci_t2_1',
    subjectId: 'science',
    term: 2,
    pageRange: '135–152',
    titleSi: 'ජීවීන්ගේ ලාක්ෂණික',
    subtitleEn: 'Characteristics of Living Organisms',
    languageMode: 'sinhala',
    storyIntro: 'වෛරස් සිට පෘෂ්ඨවංශීන් දක්වා ජීව ලෝකයේ වර්ගීකරණය හා ද්විපද නාමකරණය මෙම පාඩමෙන් අධ්‍යයනය කරමු.',
    keyPoints: [
      'ඩොමේන 3: Archaea, Bacteria, Eukarya.',
      'ඒකබීජපත්‍රී: තන්තු මූල, සමාන්තර නාරටි; ද්විබීජපත්‍රී: මුදුන් මූල, ජාලාකාර නාරටි.',
      'පෘෂ්ඨවංශීන් 5: මත්ස්‍ය, උභයජීවී, උරග, පක්ෂි, ක්ෂීරපායී.'
    ],
    formulas: ['Homo sapiens'],
    memoryTrick: 'වෛරස් ජීව-අජීව මායිමේ පවතී (සෛලීය සංවිධානය නැත).',
    modelAnswerTitle: 'ඒකබීජපත්‍රී vs ද්විබීජපත්‍රී',
    modelAnswerBody: 'ඒකබීජපත්‍රී (වී, පොල්): තන්තු මූල, සමාන්තර නාරටි. ද්විබීජපත්‍රී (අඹ, කොස්): මුදුන් මූල, ජාලාකාර නාරටි.',
    examTip: 'ද්විපද නාමය අතින් ලියන විට වෙන වෙනම යටින් ඉරි අඳින්න.',
    flashcards: [
      { front: 'කයිටින් සෛල බිත්තිය ඇති රාජධානිය?', back: 'දිලීර (Fungi).' },
      { front: 'සන්ධිපාදිකයන්ගේ ප්‍රධාන ලක්ෂණය?', back: 'සන්ධි සහිත උපාංග හා බාහිර සැකිල්ල.' }
    ],
    mcqs: [
      {
        prompt: 'තන්තු මූල පද්ධතිය ඇති ශාකය?',
        options: ['අඹ', 'කොස්', 'වී', 'රඹුටන්'],
        correctIndex: 2,
        explanationSi: 'වී ඒකබීජපත්‍රී ශාකයකි.'
      },
      {
        prompt: 'වියළි කොරපොතු සහිත චලතාපී ගොඩබිම පෘෂ්ඨවංශීන්?',
        options: ['උභයජීවී', 'උරග', 'පක්ෂි', 'ක්ෂීරපායී'],
        correctIndex: 1,
        explanationSi: 'උරගයින් (Reptilia) වියළි කොරපොතු සහිතය.'
      }
    ]
  },
  {
    unitId: 'sci_t2_2',
    subjectId: 'science',
    term: 2,
    pageRange: '153–163',
    titleSi: 'සම්ප්‍රයුක්ත බලය',
    subtitleEn: 'Resultant Force',
    languageMode: 'sinhala',
    storyIntro: 'බල කිහිපයක් එක්ව වස්තුවක් මත ඇති කරන තනි සමක බලය සම්ප්‍රයුක්ත බලයයි.',
    keyPoints: [
      'එකම දිශාවට: R = F₁ + F₂.',
      'ප්‍රතිවිරුද්ධ දිශාවට: R = F₁ − F₂ (වැඩි බලයේ දිශාවට).',
      'සමාන හා ප්‍රතිවිරුද්ධ බල දෙකක සම්ප්‍රයුක්තය 0.'
    ],
    formulas: ['R = F₁ ± F₂'],
    memoryTrick: 'එකම පැත්ත → එකතු; දෙපැත්ත → අඩු.',
    modelAnswerTitle: 'ප්‍රතිවිරුද්ධ බල සම්ප්‍රයුක්තය',
    modelAnswerBody: 'නැගෙනහිරට 15 N හා බටහිරට 9 N → 15 − 9 = 6 N නැගෙනහිරට.',
    examTip: 'දිශාව ද ලිවීමට අමතක නොකරන්න.',
    flashcards: [
      { front: 'එකම දිශාවට 12 N හා 8 N?', back: '20 N එම දිශාවට.' },
      { front: 'R = 0 නම් චලිතය?', back: 'නිශ්චල හෝ ඒකාකාර ප්‍රවේගය.' }
    ],
    mcqs: [
      {
        prompt: 'උතුරට 25 N හා දකුණට 10 N බලවල සම්ප්‍රයුක්තය?',
        options: ['35 N උතුරට', '15 N උතුරට', '15 N දකුණට', '0 N'],
        correctIndex: 1,
        explanationSi: '25 − 10 = 15 N උතුරට.'
      },
      {
        prompt: 'ප්‍රතිවිරුද්ධ සමාන 10 N බල දෙකක සම්ප්‍රයුක්තය?',
        options: ['20 N', '10 N', '5 N', '0 N'],
        correctIndex: 3,
        explanationSi: '10 − 10 = 0 N.'
      }
    ]
  },
  {
    unitId: 'sci_t2_3',
    subjectId: 'science',
    term: 2,
    pageRange: '164–184',
    titleSi: 'රසායනික බන්ධන',
    subtitleEn: 'Chemical Bonds',
    languageMode: 'sinhala',
    storyIntro: 'ඉලෙක්ට්‍රෝන හුවමාරුවෙන් හා හවුල් කර ගැනීමෙන් අයනික සහ සහසංයුජ බන්ධන සෑදෙන ආකාරය ඉගෙන ගනිමු.',
    keyPoints: [
      'අයනික: ලෝහ + අලෝහ (e⁻ හුවමාරුව, උදා: NaCl).',
      'සහසංයුජ: අලෝහ + අලෝහ (e⁻ හවුල් කිරීම, උදා: H₂O, CO₂).',
      'අයනික ද්‍රාවණ විදුලිය සන්නයනය කරයි.'
    ],
    formulas: ['Na⁺ + Cl⁻ → NaCl', 'N≡N'],
    memoryTrick: 'අයනික = දීම/ගැනීම; සහසංයුජ = හවුල් කිරීම.',
    modelAnswerTitle: 'NaCl vs H₂O බන්ධන',
    modelAnswerBody: 'NaCl අයනික වන අතර ඉහළ ද්‍රවාංක ඇත. H₂O ධ්‍රැවීය සහසංයුජ අණුවකි.',
    examTip: 'O₂ (ද්විත්ව), N₂ (ත්‍රිත්ව) බන්ධන සටහන් පුහුණු වන්න.',
    flashcards: [
      { front: 'CO₂ බන්ධන වර්ගය?', back: 'සහසංයුජ ද්විත්ව බන්ධන.' },
      { front: 'MgCl₂ බන්ධන වර්ගය?', back: 'අයනික.' }
    ],
    mcqs: [
      {
        prompt: 'ජලීය ද්‍රාවණයේ විදුලිය සන්නයනය කරන්නේ?',
        options: ['සීනි', 'CH₄', 'NaCl', 'CO₂'],
        correctIndex: 2,
        explanationSi: 'NaCl ජලයේදී නිදහස් අයන සාදයි.'
      },
      {
        prompt: 'ත්‍රිත්ව බන්ධනයක් ඇති අණුව?',
        options: ['O₂', 'N₂', 'H₂', 'Cl₂'],
        correctIndex: 1,
        explanationSi: 'N≡N ත්‍රිත්ව බන්ධනයකි.'
      }
    ]
  },
  {
    unitId: 'sci_t2_4',
    subjectId: 'science',
    term: 2,
    pageRange: '185–197',
    titleSi: 'බලයක භ්‍රමණ ආවර්ණය',
    subtitleEn: 'Turning Effect of a Force',
    languageMode: 'sinhala',
    storyIntro: 'දොර හැන්ඩලය සරනේරුවලින් ඈතින් සවි කිරීම බල ඝූර්ණයේ ප්‍රායෝගික යෙදුමකි.',
    keyPoints: [
      'බල ඝූර්ණය M = F × d (SI ඒකකය N m).',
      'සමතුලිතතාවයේදී දක්ෂිණාවර්ත ඝූර්ණ = වාමාවර්ත ඝූර්ණ.',
      'බල යුග්මයකින් භ්‍රමණය පමණක් ඇති වේ.'
    ],
    formulas: ['M = F × d', 'F₁d₁ = F₂d₂'],
    memoryTrick: 'වැඩි d → අඩු F එකකින් වැඩි භ්‍රමණයක්!',
    modelAnswerTitle: 'සීසෝ සමතුලිතතාව',
    modelAnswerBody: '300 N × 2 m = 600 N m. එබැවින් 200 N බර තැබිය යුතු දුර = 600 / 200 = 3 m.',
    examTip: 'දුර සැමවිටම මීටර් (m) වලට හරවන්න.',
    flashcards: [
      { front: 'ඝූර්ණයේ ඒකකය?', back: 'N m.' },
      { front: 'බල යුග්මයක උදාහරණයක්?', back: 'වාහන සුක්කානම.' }
    ],
    mcqs: [
      {
        prompt: '0.5 m දුරින් 40 N බලයක ඝූර්ණය?',
        options: ['10 N m', '20 N m', '40 N m', '80 N m'],
        correctIndex: 1,
        explanationSi: 'M = 40 × 0.5 = 20 N m.'
      },
      {
        prompt: 'දොර හැන්ඩලය ඈතින් සවි කරන්නේ ඇයි?',
        options: ['ලස්සනට', 'ඝූර්ණය වැඩි කිරීමට', 'බර අඩු කිරීමට', 'ඝර්ෂණයට'],
        correctIndex: 1,
        explanationSi: 'ලම්බක දුර වැඩි කර ඝූර්ණය වැඩි කරයි.'
      }
    ]
  },
  {
    unitId: 'sci_t2_5',
    subjectId: 'science',
    term: 2,
    pageRange: '198–208',
    titleSi: 'බල සමතුලිතතාව',
    subtitleEn: 'Equilibrium of Forces',
    languageMode: 'sinhala',
    storyIntro: 'පාලම් හා ගොඩනැගිලි ස්ථාවරව පවතින්නේ ඒවා මත ක්‍රියා කරන බල සමතුලිත වන නිසාය.',
    keyPoints: [
      'බල 2 ක් සමතුලිත වීමට: සමාන, ප්‍රතිවිරුද්ධ, ඒක රේඛීය.',
      'සමාන්තර බල 3 ක්: ΣF = 0 සහ ΣM = 0.',
      'ඒක රේඛීය නොවන බල 3 ක් සමතුලිත වීමට ඒක ලක්ෂ්‍ය විය යුතුය.'
    ],
    formulas: ['ΣF = 0', 'ΣM = 0'],
    memoryTrick: 'සමතුලිතතාව = බලය 0 + ඝූර්ණය 0.',
    modelAnswerTitle: 'ලෑල්ලක ආධාරක ප්‍රතික්‍රියා',
    modelAnswerBody: '500 N ඒකාකාර ලෑල්ලක දෙකෙළවර ආධාරක 2 ක් තැබූ විට එක් ආධාරකයකට = 500/2 = 250 N.',
    examTip: 'අඥාත බලයක් ඇති ලක්ෂ්‍යයක් වටා ඝූර්ණ ගැනීමෙන් ගැටලුව කෙටි වේ.',
    flashcards: [
      { front: 'බල 2 ක් සමතුලිත වන කොන්දේසි?', back: 'සමාන, ප්‍රතිවිරුද්ධ, ඒක රේඛීය.' },
      { front: 'ස්ථායීතාව වැඩි කරන සාධක?', back: 'පහළ ගුරුත්ව කේන්ද්‍රය හා පළල් පාදම.' }
    ],
    mcqs: [
      {
        prompt: '10 N පොතක් මේසයේ නිශ්චලව ඇත. අභිලම්බ ප්‍රතික්‍රියාව?',
        options: ['0 N', '5 N', '10 N ඉහළට', '20 N'],
        correctIndex: 2,
        explanationSi: 'බරට සමාන හා ප්‍රතිවිරුද්ධ වේ.'
      },
      {
        prompt: 'සමාන්තර නොවන බල 3 ක් සමතුලිත වීමට?',
        options: ['ඒක ලක්ෂ්‍ය විය යුතුය', 'බර 0 විය යුතුය', 'එකම දිශාව', 'අසමාන තල'],
        correctIndex: 0,
        explanationSi: 'බල 3 ම එකම ලක්ෂ්‍යයකින් යා යුතුය.'
      }
    ]
  },
  {
    unitId: 'sci_t2_6',
    subjectId: 'science',
    term: 2,
    pageRange: '1–27',
    titleSi: 'ජෛව ලෝකය',
    subtitleEn: 'World of Life',
    languageMode: 'sinhala',
    storyIntro: 'ප්‍රභාසංශ්ලේෂණය, ශ්වසනය, ආහාර ජීර්ණය, රුධිර සංසරණය හා බහිස්ස්‍රාවය යන මූලික ජීව ක්‍රියාවලි මෙහිදී විමසමු.',
    keyPoints: [
      'ප්‍රභාසංශ්ලේෂණය: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.',
      'එන්සයිම: ඇමයිලේස් (පිෂ්ඨය), පෙප්සින් (ප්‍රෝටීන), ලයිපේස් (ලිපිඩ).',
      'හදවත කුටීර 4 ක ද්විත්ව සංසරණ පද්ධතියකි.',
      'බහිස්ස්‍රාවී අවයව: වෘක්ක, පෙනහළු, සම.'
    ],
    formulas: ['6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂'],
    memoryTrick: 'A-M (ඇමයිලේස්), P-P (පෙප්සින්), L-F (ලයිපේස්).',
    modelAnswerTitle: 'ස්වායු vs නිර්වායු ශ්වසනය',
    modelAnswerBody: 'ස්වායු (O₂ ඇති): ATP 38. නිර්වායු (O₂ නැති): ATP 2 (ලැක්ටික් අම්ලය / එතනෝල්).',
    examTip: 'O රුධිරය සර්ව දායකයා; AB සර්ව ප්‍රතිග්‍රාහකයා.',
    flashcards: [
      { front: 'වකුගඩුවේ කෘත්‍යමය ඒකකය?', back: 'වෘක්කාණුව (Nephron).' },
      { front: 'වායු හුවමාරුව සිදුවන ස්ථානය?', back: 'ගර්ත (Alveoli).' }
    ],
    mcqs: [
      {
        prompt: 'ලිපිඩ ජීර්ණය කරන එන්සයිමය?',
        options: ['ඇමයිලේස්', 'පෙප්සින්', 'ලයිපේස්', 'මෝල්ටේස්'],
        correctIndex: 2,
        explanationSi: 'ලයිපේස් ලිපිඩ ජීර්ණය කරයි.'
      },
      {
        prompt: 'ඔක්සිජන් පරිවහන වර්ණකය?',
        options: ['හිමොග්ලොබින්', 'ප්ලාස්මා', 'පට්ටිකා', 'ඉන්සියුලින්'],
        correctIndex: 0,
        explanationSi: 'රතු රුධිරාණුවල හිමොග්ලොබින් O₂ ගෙනයයි.'
      }
    ]
  },
  {
    unitId: 'sci_t2_7',
    subjectId: 'science',
    term: 2,
    pageRange: '28–64',
    titleSi: 'ජීවයේ අඛණ්ඩතාව',
    subtitleEn: 'Continuity of Life',
    languageMode: 'sinhala',
    storyIntro: 'සෛල විභාජනය, ශාක ප්‍රජනනය හා මිනිස් ප්‍රජනන පද්ධතිය මගින් ජීවය අඛණ්ඩව පවත්වා ගනී.',
    keyPoints: [
      'අනූනනය (Mitosis): 2n → 2n (සෛල 2, වර්ධනය).',
      'ඌනනය (Meiosis): 2n → n (සෛල 4, ජන්මාණු).',
      'ඩිම්බකෝෂය → ඵලය; ඩිම්බය → බීජය.',
      'මිනිස් සංසේචනය පැලෝපීය නාලයේ සිදු වේ.'
    ],
    formulas: ['Mitosis: 2n → 2n', 'Meiosis: 2n → n'],
    memoryTrick: 'අනූනනය = සමාන 2; ඌනනය = අඩකින් අඩු 4.',
    modelAnswerTitle: 'පරාගණය හා සංසේචනය',
    modelAnswerBody: 'පරාගණය යනු පරාග කලංකය මත තැන්පත් වීමයි. සංසේචනය යනු ජන්මාණු න්‍යෂ්ටි දෙක එක් වී යුක්තාණුව සෑදීමයි.',
    examTip: 'මිනිස් ජන්මාණුවල වර්ණදේහ 23 ක් (n) පවතී.',
    flashcards: [
      { front: 'මිනිස් සංසේචන ස්ථානය?', back: 'පැලෝපීය නාලය.' },
      { front: 'ඩිම්බකෝෂය පත් වන්නේ?', back: 'ඵලය බවට.' }
    ],
    mcqs: [
      {
        prompt: 'ජන්මාණු සෑදෙන විභාජනය?',
        options: ['අනූනනය', 'ඌනනය', 'ද්විඛණ්ඩනය', 'අංකුරණය'],
        correctIndex: 1,
        explanationSi: 'ඌනන විභාජනයෙන් හැප්ලොයිඩ් ජන්මාණු සෑදේ.'
      },
      {
        prompt: 'බීජය බවට පත් වන කොටස?',
        options: ['ඩිම්බකෝෂය', 'ඩිම්බය', 'කලංකය', 'රේණු'],
        correctIndex: 1,
        explanationSi: 'සංසේචනයෙන් පසු ඩිම්බය බීජය වේ.'
      }
    ]
  },

  // Term 3
  {
    unitId: 'sci_t3_1',
    subjectId: 'science',
    term: 3,
    pageRange: '65–86',
    titleSi: 'ද්‍රවස්ථිති පීඩනය හා එහි යෙදීම්',
    subtitleEn: 'Hydrostatic Pressure & Applications',
    languageMode: 'sinhala',
    storyIntro: 'වේල්ලක පතුල ඝනකම් වීම හා හයිඩ්‍රොලික් ජැක් ක්‍රියාකාරිත්වය ද්‍රව පීඩන නියම මත පදනම් වේ.',
    keyPoints: [
      'P = hρg (Pa). භාජනයේ හැඩය මත රඳා නොපවතී.',
      'පැස්කල් නියමය: F₁/A₁ = F₂/A₂.',
      'මුහුදු මට්ටමේ වායුගෝලීය පීඩනය = 76 cm Hg.'
    ],
    formulas: ['P = hρg', 'F₁/A₁ = F₂/A₂'],
    memoryTrick: 'P = hρg — ගැඹුර, ඝනත්වය, ගුරුත්වය.',
    modelAnswerTitle: '2 m ගැඹුරේ ජල පීඩනය',
    modelAnswerBody: 'P = 2 × 1000 × 10 = 20,000 Pa (20 kPa).',
    examTip: 'ගැඹුර m වලට හරවන්න.',
    flashcards: [
      { front: 'පීඩනයේ SI ඒකකය?', back: 'පැස්කල් (Pa).' },
      { front: 'හයිඩ්‍රොලික් ජැක් මූලධර්මය?', back: 'පැස්කල් නියමය.' }
    ],
    mcqs: [
      {
        prompt: 'ජලයේ (ρ=1000) 5 m ගැඹුරක පීඩනය (g=10)?',
        options: ['5,000 Pa', '50,000 Pa', '500 Pa', '1,000 Pa'],
        correctIndex: 1,
        explanationSi: '5 × 1000 × 10 = 50,000 Pa.'
      },
      {
        prompt: 'ද්‍රව පීඩනය රඳා නොපවතින සාධකය?',
        options: ['ගැඹුර', 'ඝනත්වය', 'භාජනයේ හැඩය', 'g'],
        correctIndex: 2,
        explanationSi: 'P = hρg නිසා හැඩය මත රඳා නොපවතී.'
      }
    ]
  },
  {
    unitId: 'sci_t3_2',
    subjectId: 'science',
    term: 3,
    pageRange: '87–115',
    titleSi: 'පදාර්ථයේ වෙනස් වීම්',
    subtitleEn: 'Changes of Matter',
    languageMode: 'sinhala',
    storyIntro: 'සක්‍රියතා ශ්‍රේණිය, ප්‍රතික්‍රියා වර්ග සහ සමතුලිත රසායනික සමීකරණ මෙහිදී ඉගෙන ගනිමු.',
    keyPoints: [
      'සංයෝජන, වියෝජන, ඒක විස්ථාපන, ද්විත්ව විස්ථාපන ප්‍රතික්‍රියා.',
      'ඉහළ සක්‍රිය ලෝහය පහළ ලෝහය විස්ථාපනය කරයි.',
      'වායු පරීක්ෂණ: O₂ (දිලිසෙන කූර දැල්වේ), CO₂ (හුණු වතුර කිරි වේ), H₂ (පොප් ශබ්දය).'
    ],
    formulas: ['Zn + CuSO₄ → ZnSO₄ + Cu'],
    memoryTrick: 'උඩ ලෝහය පහළ ලෝහය විස්ථාපනය කරයි.',
    modelAnswerTitle: 'Zn + H₂SO₄ ප්‍රතික්‍රියාව',
    modelAnswerBody: 'Zn + H₂SO₄ → ZnSO₄ + H₂↑ (ඒක විස්ථාපන).',
    examTip: 'වායු හඳුනා ගැනීමේ පරීක්ෂණ 3 නිතරම අසයි.',
    flashcards: [
      { front: 'CO₂ පරීක්ෂණය?', back: 'හුණු වතුර කිරි පැහැ වීම.' },
      { front: 'CaCO₃ → CaO + CO₂ ප්‍රතික්‍රියා වර්ගය?', back: 'තාප වියෝජනය.' }
    ],
    mcqs: [
      {
        prompt: 'CuSO₄ වලට Fe දැමූ විට ලා කොළ වන්නේ?',
        options: ['Fe > Cu සක්‍රිය නිසා', 'Cu > Fe නිසා', 'වාෂ්ප නිසා', 'උදාසීන නිසා'],
        correctIndex: 0,
        explanationSi: 'Fe විසින් Cu විස්ථාපනය කර FeSO₄ සාදයි.'
      },
      {
        prompt: '"පොප්" ශබ්දයෙන් දැවෙන වායුව?',
        options: ['O₂', 'CO₂', 'H₂', 'N₂'],
        correctIndex: 2,
        explanationSi: 'හයිඩ්‍රජන් (H₂).'
      }
    ]
  },
  {
    unitId: 'sci_t3_3',
    subjectId: 'science',
    term: 3,
    pageRange: '116–125',
    titleSi: 'ප්‍රතික්‍රියා ශීඝ්‍රතාව',
    subtitleEn: 'Rate of Reaction',
    languageMode: 'sinhala',
    storyIntro: 'පෘෂ්ඨ වර්ගඵලය, උෂ්ණත්වය, සාන්ද්‍රණය හා උත්ප්‍රේරක මගින් රසායනික ප්‍රතික්‍රියා වේගය පාලනය කරයි.',
    keyPoints: [
      'සාධක 4: පෘෂ්ඨ වර්ගඵලය, උෂ්ණත්වය, සාන්ද්‍රණය, උත්ප්‍රේරක.',
      'උත්ප්‍රේරකය තමා වැය නොවී වේගය වැඩි කරයි (උදා: MnO₂).'
    ],
    formulas: ['ශීඝ්‍රතාව = ප්‍රතිඵල / කාලය'],
    memoryTrick: 'කුඩු + උණුසුම + සාන්ද්‍රණය + උත්ප්‍රේරක = වැඩි වේගය!',
    modelAnswerTitle: 'MnO₂ උත්ප්‍රේරකය',
    modelAnswerBody: '2H₂O₂ → 2H₂O + O₂ ප්‍රතික්‍රියාව MnO₂ මගින් වේගවත් වේ; MnO₂ අවසානයේ ඉතිරි වේ.',
    examTip: 'වේගය වැඩි කළාට මුළු ප්‍රතිඵල ප්‍රමාණය වෙනස් නොවේ.',
    flashcards: [
      { front: 'H₂O₂ වියෝජන උත්ප්‍රේරකය?', back: 'MnO₂.' },
      { front: 'ශීතකරණයේ ආහාර රැකෙන්නේ?', back: 'අඩු උෂ්ණත්වයේ ශීඝ්‍රතාව අඩු නිසා.' }
    ],
    mcqs: [
      {
        prompt: 'HCl සමඟ වේගවත්ම ප්‍රතික්‍රියාව?',
        options: ['CaCO₃ විශාල කැට', 'කුඩා කැබලි', 'සියුම් කුඩු', 'සමානයි'],
        correctIndex: 2,
        explanationSi: 'වැඩිම පෘෂ්ඨ වර්ගඵලය කුඩුවල ඇත.'
      },
      {
        prompt: 'උත්ප්‍රේරකයක් ගැන සත්‍යය?',
        options: ['සම්පූර්ණයෙන් වැය වේ', 'ඵල වැඩි කරයි', 'වැය නොවී වේගය වෙනස් කරයි', 'සිසිල් කරයි'],
        correctIndex: 2,
        explanationSi: 'රසායනිකව වෙනස් නොවී වේගය වැඩි කරයි.'
      }
    ]
  },
  {
    unitId: 'sci_t3_4',
    subjectId: 'science',
    term: 3,
    pageRange: '126–140',
    titleSi: 'කාර්යය, ශක්තිය හා ජවය',
    subtitleEn: 'Work, Energy and Power',
    languageMode: 'sinhala',
    storyIntro: 'විභව හා චාලක ශක්ති පරිවර්තන සහ ජවය මැනීම දෛනික යන්ත්‍රවල පදනමයි.',
    keyPoints: [
      'W = F × d (J); Ep = mgh; Ek = ½mv².',
      'ජවය P = W / t (W = J s⁻¹).'
    ],
    formulas: ['Ep = mgh', 'Ek = ½mv²', 'P = W / t'],
    memoryTrick: '1 W = 1 J s⁻¹.',
    modelAnswerTitle: 'කාර්යය හා ජවය',
    modelAnswerBody: '2 kg, 5 m උසට: W = 2×10×5 = 100 J. 4 s කින් නම් P = 100/4 = 25 W.',
    examTip: 'චලනයක් නැත්නම් කළ කාර්යය 0.',
    flashcards: [
      { front: 'චාලක ශක්ති සූත්‍රය?', back: 'Ek = ½mv².' },
      { front: 'ජවයේ SI ඒකකය?', back: 'වොට් (W).' }
    ],
    mcqs: [
      {
        prompt: '4 kg වස්තුවක් 3 m s⁻¹ වේගයෙන් යන විට Ek?',
        options: ['6 J', '12 J', '18 J', '36 J'],
        correctIndex: 2,
        explanationSi: '½ × 4 × 9 = 18 J.'
      },
      {
        prompt: '10 s කින් 500 J කළ විට ජවය?',
        options: ['5 W', '50 W', '500 W', '5000 W'],
        correctIndex: 1,
        explanationSi: '500 / 10 = 50 W.'
      }
    ]
  },
  {
    unitId: 'sci_t3_5',
    subjectId: 'science',
    term: 3,
    pageRange: '141–169',
    titleSi: 'ධාරා විද්‍යුතය',
    subtitleEn: 'Current Electricity',
    languageMode: 'sinhala',
    storyIntro: 'ඕම්ගේ නියමය, ශ්‍රේණිගත හා සමාන්තරගත ප්‍රතිරෝධ සහ විදුලි ජවය මෙහිදී අධ්‍යයනය කරමු.',
    keyPoints: [
      'V = IR; P = VI; E = VIt.',
      'ශ්‍රේණි: R = R₁ + R₂; සමාන්තර: 1/R = 1/R₁ + 1/R₂.',
      'ඇමීටරය ශ්‍රේණිගතව, වෝල්ට්මීටරය සමාන්තරගතව.'
    ],
    formulas: ['V = IR', 'P = VI'],
    memoryTrick: 'V උඩ, I සහ R යට!',
    modelAnswerTitle: 'සමාන්තර ප්‍රතිරෝධ',
    modelAnswerBody: '6 Ω || 3 Ω → 1/R = 1/6 + 1/3 = 1/2 → R = 2 Ω. 6 V නම් I = 6/2 = 3 A.',
    examTip: 'සමාන්තර සමක ප්‍රතිරෝධය කුඩාම එකටත් වඩා කුඩාය.',
    flashcards: [
      { front: 'වෝල්ට්මීටරය සවි කරන ආකාරය?', back: 'සමාන්තරගතව.' },
      { front: '230 V, 2 A ජවය?', back: '460 W.' }
    ],
    mcqs: [
      {
        prompt: '12 V, 4 Ω ධාරාව?',
        options: ['0.33 A', '3 A', '8 A', '48 A'],
        correctIndex: 1,
        explanationSi: 'I = 12 / 4 = 3 A.'
      },
      {
        prompt: '4 Ω ප්‍රතිරෝධ 2 ක් සමාන්තරව?',
        options: ['8 Ω', '4 Ω', '2 Ω', '1 Ω'],
        correctIndex: 2,
        explanationSi: '1/4 + 1/4 = 1/2 → 2 Ω.'
      }
    ]
  },
  {
    unitId: 'sci_t3_6',
    subjectId: 'science',
    term: 3,
    pageRange: '170–194',
    titleSi: 'ප්‍රවේණිය',
    subtitleEn: 'Heredity',
    languageMode: 'sinhala',
    storyIntro: 'මෙන්ඩල්ගේ ප්‍රවේණි නියම, රූපානුදර්ශ අනුපාත සහ මිනිස් ලිංග නිර්ණය මෙම ඒකකයෙන් ඉගෙන ගනිමු.',
    keyPoints: [
      'Tt × Tt → ප්‍රවේණි 1:2:1, රූපානුදර්ශ 3:1.',
      'ස්ත්‍රී XX, පුරුෂ XY (ලිංගය තීරණය වන්නේ පියාගෙනි).',
      'X-ප්‍රතිබද්ධ රෝග: හීමොෆීලියාව, වර්ණ අන්ධතාව.'
    ],
    formulas: ['Tt × Tt → 3:1'],
    memoryTrick: 'F₂ රූප 3:1, ජාන 1:2:1!',
    modelAnswerTitle: 'මිනිස් ලිංග නිර්ණය',
    modelAnswerBody: 'මව X පමණක් දෙයි. පියා X දුන්නොත් දැරියක් (XX), Y දුන්නොත් පිරිමි දරුවෙක් (XY).',
    examTip: 'පනට් කොටුවේ ජන්මාණු කව ඇතුළේ ලියන්න.',
    flashcards: [
      { front: 'Tt × tt අනුපාතය?', back: '1 : 1.' },
      { front: 'ලිංග ප්‍රතිබද්ධ රෝග 2?', back: 'හීමොෆීලියාව, වර්ණ අන්ධතාව.' }
    ],
    mcqs: [
      {
        prompt: 'Tt × Tt මුහුමක F₂ රූපානුදර්ශ අනුපාතය?',
        options: ['1:1', '3:1', '1:2:1', '2:1'],
        correctIndex: 1,
        explanationSi: '3 උස : 1 මිටි.'
      },
      {
        prompt: 'දරුවාගේ ලිංගය තීරණය වන්නේ?',
        options: ['මවගෙන්', 'පියාගෙන් (X හෝ Y)', 'වයසින්', 'ආහාරයෙන්'],
        correctIndex: 1,
        explanationSi: 'පියාගේ ශුක්‍රාණුවේ X හෝ Y අනුවයි.'
      }
    ]
  }
];
