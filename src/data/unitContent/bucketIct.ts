import type { UnitLessonData } from './types';

export const ICT_UNITS: UnitLessonData[] = [
  {
    unitId: 'ict_t1_1',
    subjectId: 'ict',
    term: 1,
    pageRange: '1–31',
    titleSi: 'තොරතුරු හා සන්නිවේදන තාක්ෂණය',
    subtitleEn: 'Information and Communication Technology',
    languageMode: 'sinhala',
    storyIntro:
      'ඔබ පාසල් විභාග ලකුණු ගණනය කරන විට හෝ ජංගම දුරකථනයෙන් කාලගුණ වාර්තාවක් බලන විට දත්ත තොරතුරු බවට පත්වන ක්‍රියාවලිය දිනපතා සිදුවේ. ගෝලීය තොරතුරු යුගයේ පළමු පියවර මෙයයි.',
    keyPoints: [
      'දත්ත (Data) යනු සකස් නොකළ අමු කරුණු (Raw Facts) වන අතර, තොරතුරු (Information) යනු සකස් කළ අර්ථවත් දත්ත වේ.',
      'දත්ත සැකසුම් චක්‍රය (Data Processing Cycle): ආදානය (Input) → සැකසීම (Process) → ප්‍රතිදානය (Output) සහ ගබඩා කිරීම (Storage).',
      'ගුණාත්මක තොරතුරක ලක්ෂණ: අදාළත්වය (Relevance), සම්පූර්ණත්වය (Completeness), නිරවද්‍යතාවය (Accuracy), කාලීනත්වය (Timeliness) සහ අවම පිරිවැය (Cost effectiveness).',
      'පරිගණක පද්ධතියක මූලික කොටස්: දෘඩාංග (Hardware), මෘදුකාංග (Software), ජීවාංග (Liveware/People), දත්ත (Data) සහ ක්‍රියා පටිපාටි (Procedures).',
      'තොරතුරු හා සන්නිවේදන තාක්ෂණය (ICT) අධ්‍යාපනය (LMS, e-learning), සෞඛ්‍ය (Telemedicine, MRI/CT), කෘෂිකර්මය, බැංකු (ATM, Online Banking) සහ රාජ්‍ය සේවා (e-Government) සඳහා යොදා ගැනේ.',
      'කෘත්‍රිම බුද්ධිය (AI) සහ විද්‍යුත් වාණිජ්‍යය (e-Commerce - B2B, B2C, C2C) නවීන සමාජයට විශාල බලපෑමක් කරයි.',
    ],
    formulas: [
      'තොරතුරු (Information) = දත්ත (Data) + සැකසීම (Processing) + සන්දර්භය (Context)',
      'පද්ධති චක්‍රය: Input → Process → Output (සමඟ Feedback)',
    ],
    memoryTrick:
      'ගුණාත්මක තොරතුරක ලක්ෂණ 5 මතක තබා ගැනීමට: "අ-ස-නි-කා-පි" (අදාළත්වය, සම්පූර්ණත්වය, නිරවද්‍යතාවය, කාලීනත්වය, පිරිවැය).',
    modelAnswerTitle: 'දත්ත සහ තොරතුරු අතර වෙනස උදාහරණ සහිතව පැහැදිලි කරන්න.',
    modelAnswerBody:
      'දත්ත යනු තනිව ගත් විට අර්ථයක් නොදෙන අමු කරුණුය. උදාහරණයක් ලෙස ශිෂ්‍යයෙකුගේ විෂය ලකුණු 75, 82, 68, 90 යනු දත්ත වේ. මෙම ලකුණු එකතු කර සාමාන්‍යය ගණනය කර "අමල්ගේ සාමාන්‍ය ලකුණ 78.75 කි; ඔහු පන්තියේ පළමුවැනියාය" ලෙස ඉදිරිපත් කළ විට එය තීරණ ගැනීමට උපකාරී වන තොරතුරක් බවට පත්වේ.',
    examTip:
      'විභාගයේදී "ICT භාවිත වන ක්ෂේත්‍ර" අසන විට එක් එක් ක්ෂේත්‍රයට අදාළ නිශ්චිත උදාහරණ (උදා: සෞඛ්‍ය - ECG/CAT Scan, රාජ්‍ය - G2C සේවා) ලිවීමෙන් පූර්ණ ලකුණු ලැබේ.',
    flashcards: [
      {
        front: 'දත්ත (Data) සහ තොරතුරු (Information) අතර මූලික වෙනස කුමක්ද?',
        back: 'දත්ත යනු සකස් නොකළ අමු කරුණුය; තොරතුරු යනු අර්ථවත් ලෙස සකස් කළ දත්තය.',
      },
      {
        front: 'විද්‍යුත් වාණිජ්‍යයේ (e-Commerce) B2C යනු කුමක්ද?',
        back: 'Business to Consumer — ව්‍යාපාරයකින් පාරිභෝගිකයාට අන්තර්ජාලය හරහා භාණ්ඩ හෝ සේවා අලෙවි කිරීම.',
      },
      {
        front: 'GIGO (Garbage In, Garbage Out) මගින් කියවෙන්නේ කුමක්ද?',
        back: 'වැරදි දත්ත ආදානය කළහොත් වැරදි තොරතුරු ප්‍රතිදානය වන බවයි.',
      },
    ],
    mcqs: [
      {
        prompt: 'පහත දැක්වෙන කුමන ප්‍රකාශය ගුණාත්මක තොරතුරක ලක්ෂණයක් නොවේද?',
        options: ['නිරවද්‍යතාවය', 'කාලීනත්වය', 'අසම්පූර්ණත්වය', 'අදාළත්වය'],
        correctIndex: 2,
        explanationSi: 'ගුණාත්මක තොරතුරක් සැමවිටම සම්පූර්ණ (Complete) විය යුතුය; අසම්පූර්ණත්වය අඩුපාඩුවකි.',
      },
      {
        prompt: 'දුරස්ථව සිටින රෝගියෙකුට වෛද්‍ය උපදෙස් ලබා දීමට ICT යොදා ගැනීම හඳුන්වන්නේ කුමන නමින්ද?',
        options: ['Telemedicine (ටෙලිමෙඩිසින්)', 'e-Banking', 'CAD', 'e-Governance'],
        correctIndex: 0,
        explanationSi: 'තොරතුරු හා සන්නිවේදන තාක්ෂණය භාවිතයෙන් දුරස්ථ වෛද්‍ය සේවා සැපයීම Telemedicine නම් වේ.',
      },
      {
        prompt: 'පරිගණක පද්ධතියක "සැකසුම් චක්‍රයේ" නිවැරදි අනුපිළිවෙල කුමක්ද?',
        options: [
          'Output → Process → Input',
          'Input → Process → Output',
          'Process → Output → Input',
          'Storage → Output → Process',
        ],
        correctIndex: 1,
        explanationSi: 'දත්ත ආදානය කර (Input), සකසා (Process), තොරතුරු ප්‍රතිදානය (Output) කිරීම නිවැරදි පිළිවෙලයි.',
      },
    ],
  },
  {
    unitId: 'ict_t1_2',
    subjectId: 'ict',
    term: 1,
    pageRange: '32–70',
    titleSi: 'පරිගණකය හඳුනා ගනිමු',
    subtitleEn: 'Introduction to the Computer',
    languageMode: 'sinhala',
    storyIntro:
      'ඇබකසයේ සිට අද භාවිත වන ස්මාර්ට් පරිගණක දක්වා වූ පරිණාමය මානව බුද්ධියේ විස්මිත ගමනකි. මෙම පාඩමෙන් පරිගණකයේ ඇතුළත ක්‍රියාකාරිත්වය සහ උපාංග හඳුනා ගනිමු.',
    keyPoints: [
      'පරිගණක පරම්පරා 5: 1වන (Vacuum Tubes - රික්තක නළ), 2වන (Transistors), 3වන (IC - අනුකලිත පරිපථ), 4වන (Microprocessors / VLSI), 5වන (AI / ULSI).',
      'ප්‍රමාණය අනුව පරිගණක වර්ග: Supercomputer, Mainframe, Minicomputer, Microcomputer (Desktop, Laptop, Tablet, Smartphone).',
      'ක්‍රියාකාරී තාක්ෂණය අනුව: Analog, Digital, Hybrid පරිගණක.',
      'CPU (මධ්‍යම සැකසුම් ඒකකය) හි ප්‍රධාන කොටස්: ALU (අංක ගණිතමය හා තාර්කික ඒකකය), CU (පාලන ඒකකය), Registers (රෙජිස්තර).',
      'මතක ධුරාවලිය (Memory Hierarchy): Registers → Cache → RAM (ප්‍රධාන/අස්ථිර මතකය) → ද්විතීයික ආචයන (HDD, SSD, Optical, Flash).',
      'සම්බන්ධක කවුළු (Ports): USB, HDMI, VGA, RJ-45 (Ethernet), Audio, PS/2 සහ ජාල උපාංග (Router, Switch, Hub, NIC).',
    ],
    formulas: [
      'CPU වේගය මනින ඒකක: Hz, kHz, MHz, GHz',
      'මතක ප්‍රමාණ ඒකක: 8 bits = 1 Byte | 1024 B = 1 KB | 1024 KB = 1 MB | 1024 MB = 1 GB',
    ],
    memoryTrick:
      'පරිගණක පරම්පරා 5 තාක්ෂණයන්: "රි-ට්‍රා-අ-මයි-ඒඅයි" (රික්තක නළ, ට්‍රාන්සිස්ටර, අනුකලිත පරිපථ, මයික්‍රොප්‍රොසෙසර්, AI).',
    modelAnswerTitle: 'RAM සහ ROM අතර ප්‍රධාන වෙනස්කම් තුනක් දක්වන්න.',
    modelAnswerBody:
      '1) RAM (Random Access Memory) යනු විදුලිය විසන්ධි වූ විට දත්ත මැකී යන නශ්‍ය (Volatile) මතකයකි; ROM (Read Only Memory) යනු දත්ත ස්ථිරව රඳවා ගන්නා අනශ්‍ය (Non-volatile) මතකයකි. 2) RAM මත දත්ත කියවීමට හා ලිවීමට හැකි නමුත් ROM හි සාමාන්‍යයෙන් දත්ත කියවීම පමණක් කළ හැක. 3) RAM පරිශීලක වැඩසටහන් ධාවනයට යොදා ගන්නා අතර ROM BIOS/Bootloader වැඩසටහන් ගබඩා කිරීමට යොදා ගනී.',
    examTip:
      'Input, Output සහ Input/Output (Touch Screen, Modem) උපාංග වර්ගීකරණය බොහෝ විට MCQ වලට එයි. OMR, OCR, MICR භාවිත වන අවස්ථා (උදා: MICR - බැංකු චෙක්පත්) නිශ්චිතව මතක තබා ගන්න.',
    flashcards: [
      {
        front: 'බැංකු චෙක්පත්වල අංක කියවීමට භාවිත කරන ආදාන උපාංගය කුමක්ද?',
        back: 'MICR (Magnetic Ink Character Reader) — චුම්භක තීන්ත අක්ෂර කියවනය.',
      },
      {
        front: 'පරිගණකයේ ALU ඒකකයේ කාර්යය කුමක්ද?',
        back: 'ගණිතමය ගණනය කිරීම් (+, -, ×, ÷) සහ තාර්කික සැසඳීම් (<, >, =) සිදු කිරීම.',
      },
      {
        front: 'HDMI සහ VGA කවුළු (Ports) අතර වෙනස කුමක්ද?',
        back: 'HDMI මගින් ඩිජිටල් ශ්‍රව්‍ය හා දෘශ්‍ය සංඥා දෙකම ගෙන යන අතර, VGA මගින් ඇනලොග් දෘශ්‍ය සංඥා පමණක් ගෙන යයි.',
      },
    ],
    mcqs: [
      {
        prompt: 'තෙවන පරම්පරාවේ (3rd Generation) පරිගණකවල භාවිත වූ ප්‍රධාන තාක්ෂණය කුමක්ද?',
        options: ['Vacuum Tubes', 'Transistors', 'Integrated Circuits (IC)', 'Microprocessors'],
        correctIndex: 2,
        explanationSi: '3වන පරම්පරාවේ පරිගණකවල අනුකලිත පරිපථ (Integrated Circuits - IC) භාවිත විය.',
      },
      {
        prompt: 'පහත දැක්වෙන කුමන මතක වර්ගය නශ්‍ය (Volatile) මතකයක් වේද?',
        options: ['ROM', 'SSD', 'RAM', 'Hard Disk'],
        correctIndex: 2,
        explanationSi: 'විදුලිය විසන්ධි වූ විට RAM හි ගබඩා වූ දත්ත මැකී යන නිසා එය නශ්‍ය මතකයකි.',
      },
      {
        prompt: 'වේගය අනුව වැඩිම සිට අඩුම දක්වා නිවැරදි මතක පිළිවෙල කුමක්ද?',
        options: [
          'RAM → Cache → Registers → HDD',
          'Registers → Cache → RAM → HDD',
          'HDD → RAM → Cache → Registers',
          'Cache → Registers → RAM → SSD',
        ],
        correctIndex: 1,
        explanationSi: 'CPU ඇතුළත ඇති Registers වේගවත්ම වන අතර ඉන්පසු Cache, RAM සහ ද්විතීයික ආචයන (HDD) පිළිවෙලින් පිහිටයි.',
      },
    ],
  },
  {
    unitId: 'ict_t1_3',
    subjectId: 'ict',
    term: 1,
    pageRange: '71–114',
    titleSi: 'පරිගණක පද්ධතියේ දත්ත නිරූපණයට භාවිතා කරන ක්‍රම',
    subtitleEn: 'Data Representation in Computer Systems',
    languageMode: 'sinhala',
    storyIntro:
      'පරිගණකයට අප කතා කරන අකුරු හෝ ඉලක්කම් තේරෙන්නේ නැත; එය දන්නේ විදුලි ස්විච් දෙකක (0 සහ 1) භාෂාව පමණි. මෙම පාඩමෙන් සංඛ්‍යා පද්ධති සහ අක්ෂර කේතනය ඉගෙන ගනිමු.',
    keyPoints: [
      'සංඛ්‍යා පද්ධති 4: දශමය (Decimal - පාදම 10), ද්විමය (Binary - පාදම 2), අෂ්ටමය (Octal - පාදම 8), ෂඩ්දශමය (Hexadecimal - පාදම 16: 0–9, A–F).',
      'දශමය සංඛ්‍යාවක් වෙනත් පාදමකට හැරවීමට එම පාදමෙන් අනුක්‍රමිකව බෙදා ශේෂයන් යට සිට උඩට ලියයි.',
      'ද්විමය → අෂ්ටමය: දකුණේ සිට බිටු 3 බැගින් කාණ්ඩ කරන්න. ද්විමය → ෂඩ්දශමය: දකුණේ සිට බිටු 4 බැගින් කාණ්ඩ කරන්න.',
      'MSB (Most Significant Bit - වඩාත් වැදගත් බිටුව) වම් කෙළවරේද, LSB (Least Significant Bit) දකුණු කෙළවරේද පිහිටයි.',
      'අක්ෂර නිරූපණ කේත ක්‍රම: BCD (බිටු 4), ASCII (බිටු 7 - අක්ෂර 128), Extended ASCII (බිටු 8 - අක්ෂර 256), EBCDIC (බිටු 8), Unicode (බිටු 16/32 - සිංහල ඇතුළු සියලු භාෂා).',
      'ධාරිතා ඒකක: Bit, Nibble (4 bits), Byte (8 bits), KB (2¹⁰ B), MB (2²⁰ B), GB (2³⁰ B), TB (2⁴⁰ B).',
    ],
    formulas: [
      'ෂඩ්දශමය අගයන්: A=10, B=11, C=12, D=13, E=14, F=15',
      'ස්ථානීය අගය: Σ (digit × baseⁿ)',
      '1 Byte = 8 bits | 1 Nibble = 4 bits',
    ],
    memoryTrick:
      'අෂ්ටමය = 2³ නිසා බිටු 3 කාණ්ඩ; ෂඩ්දශමය = 2⁴ නිසා බිටු 4 කාණ්ඩ! ("අෂ්ට = තුන, හෙක්සා = හතර").',
    modelAnswerTitle: '25₁₀ දශමය සංඛ්‍යාව ද්විමය (Binary) සහ ෂඩ්දශමය (Hexadecimal) බවට හරවන්න.',
    modelAnswerBody:
      'ද්විමය බවට: 25 ÷ 2 = 12 (ශේෂය 1), 12 ÷ 2 = 6 (ශේෂය 0), 6 ÷ 2 = 3 (ශේෂය 0), 3 ÷ 2 = 1 (ශේෂය 1), 1 ÷ 2 = 0 (ශේෂය 1). යට සිට උඩට ලියූ විට 25₁₀ = 11001₂. ෂඩ්දශමය බවට: බිටු 4 බැගින් කාණ්ඩ කරමු → 0001 1001₂ → 1 9 → 19₁₆ (පරීක්ෂාව: 1×16 + 9×1 = 25).',
    examTip:
      'ද්විමය → ෂඩ්දශමය හරවන විට වම්පසින් බිටු අඩු නම් 0 එකතු කර බිටු 4 කාණ්ඩ සම්පූර්ණ කරන්න. A=10 සිට F=15 දක්වා වැරදීමකින් තොරව ලියන්න.',
    flashcards: [
      {
        front: 'ෂඩ්දශමය (Hexadecimal) සංඛ්‍යා පද්ධතියේ "F" මගින් දැක්වෙන දශමය අගය කුමක්ද?',
        back: '15 (ද්විමය ආකාරය: 1111₂).',
      },
      {
        front: 'සිංහල හා දෙමළ වැනි ලෝකයේ විවිධ භාෂාවල අක්ෂර නිරූපණයට වඩාත් සුදුසු කේත ක්‍රමය කුමක්ද?',
        back: 'Unicode (යුනිකෝඩ්).',
      },
      {
        front: '1 Byte එකකට Nibble කීයක් තිබේද?',
        back: 'Nibble 2 ක් (1 Byte = 8 bits, 1 Nibble = 4 bits).',
      },
    ],
    mcqs: [
      {
        prompt: '10110₂ යන ද්විමය සංඛ්‍යාවේ දශමය (Decimal) අගය කුමක්ද?',
        options: ['18₁₀', '20₁₀', '22₁₀', '26₁₀'],
        correctIndex: 2,
        explanationSi: '1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 16 + 4 + 2 = 22₁₀.',
      },
      {
        prompt: 'සම්මත ASCII කේත ක්‍රමය එක් අක්ෂරයක් නිරූපණය කිරීමට බිටු කීයක් භාවිත කරයිද?',
        options: ['4 bits', '7 bits', '16 bits', '32 bits'],
        correctIndex: 1,
        explanationSi: 'සම්මත ASCII ක්‍රමය බිටු 7ක් (2⁷ = අක්ෂර 128) භාවිත කරයි.',
      },
      {
        prompt: '110101₂ හි අෂ්ටමය (Octal) අගය කුමක්ද?',
        options: ['55₈', '65₈', '75₈', '35₈'],
        correctIndex: 1,
        explanationSi: 'බිටු 3 බැගින් කාණ්ඩ කළ විට: 110 (6) සහ 101 (5) = 65₈.',
      },
    ],
  },
  {
    unitId: 'ict_t2_1',
    subjectId: 'ict',
    term: 2,
    pageRange: '115–136',
    titleSi: 'තාර්කික ද්වාර සමඟ බූලීය වීජ තර්කය',
    subtitleEn: 'Boolean Algebra with Logic Gates',
    languageMode: 'sinhala',
    storyIntro:
      'ඔබේ නිවසේ ආරක්ෂක එලාමය "දොර ඇරී ඇත්නම් හෝ ජනේලය කැඩී ඇත්නම්" නාද වන්නේ කෙසේද? පරිගණක චිපයක් ඇතුළත සියලු තීරණ ගන්නේ මෙවැනි තාර්කික ද්වාර මගිනි.',
    keyPoints: [
      'මූලික තාර්කික ද්වාර 3: AND (A·B - සියල්ල 1 නම් පමණක් 1), OR (A+B - අවම වශයෙන් එකක් 1 නම් 1), NOT (Ā - ප්‍රතිලෝමය).',
      'සංයුක්ත (Derived) තාර්කික ද්වාර: NAND = NOT(A·B) සහ NOR = NOT(A+B).',
      'ආදාන n ගණනක් ඇති සත්‍යතා වගුවක (Truth Table) පේළි ගණන 2ⁿ වේ (ආදාන 2 → පේළි 4, ආදාන 3 → පේළි 8).',
      'බූලීය ප්‍රකාශන අනුව පරිපථ ඇඳීමේදී වරහන් ඇතුළත කොටස් සහ NOT ද්වාර මුලින්ම සලකා බලයි.',
      'සංයුක්ත තාර්කික පරිපථවල සත්‍යතා වගුව පියවරෙන් පියවර අතරමැදි තීරු (Intermediate Columns) යොදා ගොඩනැගිය යුතුය.',
    ],
    formulas: [
      'AND: Q = A · B | OR: Q = A + B | NOT: Q = Ā',
      'NAND: Q = (A · B)′ | NOR: Q = (A + B)′',
      'සත්‍යතා වගුවේ පේළි ගණන = 2ⁿ',
    ],
    memoryTrick:
      'AND = ගුණ කිරීම (1×0=0, 1×1=1), OR = එකතු කිරීම (1+0=1, 0+0=0), NAND/NOR = අගය කණපිට හැරවීම (බුබුලක්/Bubble එකතු වේ).',
    modelAnswerTitle: 'F = (A · B) + C̄ යන බූලීය ප්‍රකාශනය සඳහා A=1, B=0, C=0 විට ප්‍රතිදානය සොයන්න.',
    modelAnswerBody:
      'පියවර 1: A · B = 1 · 0 = 0 (AND මෙහෙයුම). පියවර 2: C̄ = 0′ = 1 (NOT මෙහෙයුම). පියවර 3: F = (A · B) + C̄ = 0 + 1 = 1 (OR මෙහෙයුම). එබැවින් ප්‍රතිදානය F = 1 වේ.',
    examTip:
      'NAND සහ NOR සංකේත අඳින විට ප්‍රතිදාන පැත්තේ කුඩා වෘත්තය (Inversion Bubble) අනිවාර්යයෙන්ම දමන්න. බුබුල නොමැති නම් ලකුණු අහිමි වේ.',
    flashcards: [
      {
        front: 'ආදාන දෙකම 1 වන විට පමණක් ප්‍රතිදානය 0 වන ද්වාරය කුමක්ද?',
        back: 'NAND ද්වාරය (AND හි ප්‍රතිලෝමය).',
      },
      {
        front: 'ආදාන 3ක් ඇති තාර්කික පරිපථයක සත්‍යතා වගුවේ තිබිය යුතු පේළි ගණන කීයද?',
        back: 'පේළි 8 ක් (2³ = 8).',
      },
      {
        front: 'ආදාන දෙකම 0 වන විට පමණක් ප්‍රතිදානය 1 වන ද්වාරය කුමක්ද?',
        back: 'NOR ද්වාරය (OR හි ප්‍රතිලෝමය).',
      },
    ],
    mcqs: [
      {
        prompt: 'A = 1 සහ B = 0 නම්, NOR ද්වාරයක ප්‍රතිදානය (Output) කුමක්ද?',
        options: ['1', '0', '2', 'අර්ථ දැක්විය නොහැක'],
        correctIndex: 1,
        explanationSi: 'A + B = 1 + 0 = 1. එහි ප්‍රතිලෝමය (NOR) = 0 වේ.',
      },
      {
        prompt: 'බූලීය තර්කයේදී A · B = 1 වීමට නම් A සහ B හි අගයන් විය යුත්තේ මොනවාද?',
        options: ['A=0, B=0', 'A=1, B=0', 'A=0, B=1', 'A=1, B=1'],
        correctIndex: 3,
        explanationSi: 'AND ද්වාරයක ප්‍රතිදානය 1 වන්නේ සියලුම ආදාන 1 වූ විට පමණි.',
      },
      {
        prompt: 'තාර්කික පරිපථ සංකේතයක ප්‍රතිදානය අසල ඇති කුඩා වෘත්තය (Bubble) මගින් නිරූපණය කරන්නේ කුමක්ද?',
        options: ['AND මෙහෙයුම', 'OR මෙහෙයුම', 'NOT (ප්‍රතිලෝම) මෙහෙයුම', 'ආදාන සම්බන්ධතාවය'],
        correctIndex: 2,
        explanationSi: 'කුඩා වෘත්තය (Inversion bubble) මගින් ප්‍රතිදානය ප්‍රතිලෝම (NOT) කරන බව පෙන්වයි.',
      },
    ],
  },
  {
    unitId: 'ict_t2_2',
    subjectId: 'ict',
    term: 2,
    pageRange: '137–162',
    titleSi: 'මෙහෙයුම් පද්ධති',
    subtitleEn: 'Operating Systems',
    languageMode: 'sinhala',
    storyIntro:
      'පරිගණකයේ විදුලි බොත්තම එබූ සැණින් දෘඩාංග සහ ඔබ අතර සම්බන්ධතාවය ගොඩනගන්නේ මෙහෙයුම් පද්ධතියයි. එය නොමැතිව කිසිදු යෙදුම් මෘදුකාංගයක් ක්‍රියාත්මක කළ නොහැක.',
    keyPoints: [
      'පරිගණක මෘදුකාංග ප්‍රධාන වර්ග 2: පද්ධති මෘදුකාංග (System Software - OS, Utility, Language Translators) සහ යෙදුම් මෘදුකාංග (Application Software).',
      'මෙහෙයුම් පද්ධති වර්ග: Single-user Single-task, Single-user Multi-task (Windows/macOS), Multi-user Multi-task (Linux/Unix), Real-time (RTOS).',
      'පරිශීලක අතුරුමුහුණත් (Interfaces): CLI (විධාන පේළි අතුරුමුහුණත) සහ GUI (චිත්‍රක පරිශීලක අතුරුමුහුණත - WIMP: Windows, Icons, Menus, Pointer).',
      'මෙහෙයුම් පද්ධතියේ ප්‍රධාන කාර්යයන්: ක්‍රියාවලි කළමනාකරණය (Process), මතක කළමනාකරණය (Memory), උපාංග කළමනාකරණය (Device), ගොනු කළමනාකරණය (File), ආරක්ෂාව (Security).',
      'උපයෝගිතා මෘදුකාංග (Utility Software): Disk Defragmentation (දත්ත පිළිවෙලට සැකසීම), Disk Formatting, Backup, Antivirus.',
    ],
    formulas: [
      'GUI මූලිකාංග 4: WIMP (Windows, Icons, Menus, Pointer)',
      'Booting: BIOS → POST (Power-On Self Test) → OS Load into RAM',
    ],
    memoryTrick:
      'OS එකේ කාර්යයන් 5: "P-M-D-F-S" — Process, Memory, Device, File, Security (ප්‍රොසෙස්, මෙමරි, ඩිවයිස්, ෆයිල්, සිකියුරිටි).',
    modelAnswerTitle: 'CLI සහ GUI අතර ප්‍රධාන වෙනස්කම් තුනක් ලියන්න.',
    modelAnswerBody:
      '1) CLI හිදී විධාන යතුරුපුවරුවෙන් ටයිප් කළ යුතු නමුත් GUI හිදී මූසිකයෙන් Icons/Menus ක්ලික් කිරීමෙන් කටයුතු කළ හැක. 2) CLI භාවිතයට විධාන මතක තබා ගත යුතු නිසා ආධුනිකයන්ට අපහසු නමුත් GUI පරිශීලක-හිතකාමී (User-friendly) වේ. 3) CLI සඳහා අඩු මතක හා සැකසුම් ධාරිතාවක් අවශ්‍ය වන නමුත් GUI සඳහා වැඩි RAM/CPU සම්පත් අවශ්‍ය වේ.',
    examTip:
      'Disk Formatting සහ Disk Defragmentation අතර වෙනස නිතර අසයි: Formatting මගින් සියලු දත්ත මැකී අලුත් ගොනු පද්ධතියක් සෑදේ; Defragmentation මගින් දත්ත නොමැකී විසිරුණු කොටස් එකතු කර වේගය වැඩි කරයි.',
    flashcards: [
      {
        front: 'විවෘත මූලාශ්‍ර (Open Source) මෙහෙයුම් පද්ධති දෙකක් නම් කරන්න.',
        back: 'Linux (Ubuntu/Debian/Fedora) සහ Android (හෝ FreeBSD).',
      },
      {
        front: 'Disk Defragmentation මගින් සිදු වන්නේ කුමක්ද?',
        back: 'දෘඩ තැටියේ විසිරී ඇති ගොනු කොටස් යාබදව සකස් කර දත්ත කියවීමේ වේගය වැඩි කිරීම.',
      },
      {
        front: 'පරිගණකය පණ ගන්වන විට (Booting) සිදුවන POST යන්නෙහි තේරුම කුමක්ද?',
        back: 'Power-On Self Test — මූලික දෘඩාංග නිවැරදිව ක්‍රියා කරන්නේදැයි පරීක්ෂා කිරීම.',
      },
    ],
    mcqs: [
      {
        prompt: 'පහත දැක්වෙන කුමන එකක් පද්ධති මෘදුකාංගයක් (System Software) නොවේද?',
        options: ['Ubuntu Linux', 'Microsoft Windows 11', 'LibreOffice Writer', 'Disk Defragmenter'],
        correctIndex: 2,
        explanationSi: 'LibreOffice Writer යනු වදන් සැකසීමට භාවිත කරන යෙදුම් මෘදුකාංගයකි (Application Software).',
      },
      {
        prompt: 'GUI හි WIMP සංකල්පයට අයත් නොවන අංගය කුමක්ද?',
        options: ['Windows', 'Icons', 'Modem', 'Pointer'],
        correctIndex: 2,
        explanationSi: 'WIMP යනු Windows, Icons, Menus සහ Pointer වේ. Modem යනු දෘඩාංග උපාංගයකි.',
      },
      {
        prompt: 'එක් පරිශීලකයෙකුට එකවර කාර්යයන් කිහිපයක් කිරීමට ඉඩ දෙන මෙහෙයුම් පද්ධති වර්ගය කුමක්ද?',
        options: [
          'Single-user Single-task',
          'Single-user Multi-task',
          'Batch Processing',
          'Real-time only',
        ],
        correctIndex: 1,
        explanationSi: 'සංගීතයට සවන් දෙමින් වදන් සැකසීම වැනි බහු කාර්යයන් සඳහා Single-user Multi-task OS (උදා: Windows) යොදා ගනී.',
      },
    ],
  },
  {
    unitId: 'ict_t2_3',
    subjectId: 'ict',
    term: 2,
    pageRange: '163–198',
    titleSi: 'වදන් සැකසීම',
    subtitleEn: 'Word Processing',
    languageMode: 'sinhala',
    storyIntro:
      'පාසලේ වාර්ෂික වාර්තාවක් හෝ සිසුන් 200කට එකම ආරාධනා පත්‍රය නම් වෙනස් කර මුද්‍රණය කිරීමට අවශ්‍ය වූ විට වදන් සැකසුම් මෘදුකාංග ඔබේ හොඳම සහායකයා වේ.',
    keyPoints: [
      'වදන් සැකසුම් මෘදුකාංග උදාහරණ: MS Word, LibreOffice Writer, Google Docs, WordPerfect.',
      'අක්ෂර හැඩතල (Character Formatting): Font, Size, Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), Superscript (x²), Subscript (H₂O).',
      'ඡේද හැඩතල (Paragraph Formatting): Left, Center, Right, Justify පෙළගැස්ම, Line Spacing, Indentation, Bullets & Numbering.',
      'පිටු සැකසීම (Page Setup): Page Orientation (Portrait/Landscape), Margins, Paper Size (A4, Letter), Header & Footer, Page Numbers.',
      'තැපැල් මුසුව (Mail Merge): ප්‍රධාන ලේඛනයක් (Main Document) සහ දත්ත මූලාශ්‍රයක් (Data Source) ඒකාබද්ධ කර එකවර ලිපි රාශියක් සෑදීම.',
      'Find & Replace (Ctrl+F / Ctrl+H), Spelling & Grammar Check (F7), Undo (Ctrl+Z), Redo (Ctrl+Y).',
    ],
    formulas: [
      'තැපැල් මුසුව (Mail Merge) = ප්‍රධාන ලේඛනය + දත්ත මූලාශ්‍රය → ඒකාබද්ධ ලේඛන',
      'කෙටිමං: Ctrl+S (සුරකින්න), Ctrl+P (මුද්‍රණය), Ctrl+C/V (පිටපත්/අලවන්න)',
    ],
    memoryTrick:
      'x² (උඩට = Super → Superscript), H₂O (පහළට/Submarine වගේ = Sub → Subscript).',
    modelAnswerTitle: 'තැපැල් මුසුව (Mail Merge) යනු කුමක්ද? එහි ප්‍රධාන වාසි දෙකක් සඳහන් කරන්න.',
    modelAnswerBody:
      'තැපැල් මුසුව යනු පොදු අන්තර්ගතයක් සහිත ප්‍රධාන ලේඛනයක් (Main Document) ලබන්නන්ගේ නම් හා ලිපින අඩංගු දත්ත මූලාශ්‍රයක් (Data Source) සමඟ සම්බන්ධ කර පුද්ගලාරෝපිත ලිපි රාශියක් ස්වයංක්‍රීයව නිර්මාණය කිරීමේ පහසුකමයි. වාසි: 1) එක් එක් ලිපිය වෙන වෙනම ටයිප් කිරීමට වඩා විශාල කාලයක් ඉතිරි වේ. 2) දත්ත නැවත නැවත ඇතුළත් කිරීමේදී සිදුවන අක්ෂර වැරදි අවම වේ.',
    examTip:
      'විභාගයේදී Justify පෙළගැස්මේ ලක්ෂණය (වම් සහ දකුණු දාර දෙකම සමාන්තර වීම) සහ Mail Merge හි අවශ්‍ය ගොනු දෙක නිතර අසයි.',
    flashcards: [
      {
        front: 'H₂O හි "2" පහළින් ලිවීමට භාවිත කරන හැඩතල අංගය කුමක්ද?',
        back: 'Subscript (උපලේඛනය).',
      },
      {
        front: 'ඡේදයක වම් සහ දකුණු දාර දෙකම කෙළින් පෙළගස්වන Alignment වර්ගය කුමක්ද?',
        back: 'Justify (සමතල පෙළගැස්ම).',
      },
      {
        front: 'ලේඛනයක සෑම පිටුවකම ඉහළින්ම ස්වයංක්‍රීයව දිස්වන පෙළ හඳුන්වන්නේ කුමන නමින්ද?',
        back: 'Header (ශීර්ෂකය).',
      },
    ],
    mcqs: [
      {
        prompt: 'විශාල පිරිසකට නම් සහ ලිපින වෙනස් කර එකම ආරාධනා පත්‍රය සෑදීමට වඩාත් සුදුසු පහසුකම කුමක්ද?',
        options: ['Find and Replace', 'Spell Check', 'Mail Merge (තැපැල් මුසුව)', 'Word Art'],
        correctIndex: 2,
        explanationSi: 'Mail Merge මගින් ප්‍රධාන ලේඛනය හා දත්ත වගුව ඒකාබද්ධ කර ලිපි රාශියක් ක්ෂණිකව සෑදිය හැක.',
      },
      {
        prompt: 'A4 පිටුවක් දිග අතට (උස වැඩිවන සේ) සැකසීම හඳුන්වන Page Orientation එක කුමක්ද?',
        options: ['Landscape', 'Portrait', 'Justify', 'Margin'],
        correctIndex: 1,
        explanationSi: 'Portrait යනු සිරස් (උස වැඩි) පිහිටීමයි; Landscape යනු තිරස් (පළල වැඩි) පිහිටීමයි.',
      },
      {
        prompt: 'අවසාන වරට කළ වෙනස්කමක් අවලංගු කිරීමට (Undo) භාවිත කරන කෙටිමං යතුරු සංයෝජනය කුමක්ද?',
        options: ['Ctrl + C', 'Ctrl + Y', 'Ctrl + Z', 'Ctrl + X'],
        correctIndex: 2,
        explanationSi: 'Ctrl + Z යනු Undo කෙටිමගයි (Ctrl + Y යනු Redo වේ).',
      },
    ],
  },
  {
    unitId: 'ict_t3_1',
    subjectId: 'ict',
    term: 3,
    pageRange: '199–238',
    titleSi: 'විද්‍යුත් පැතුරුම්පත්',
    subtitleEn: 'Electronic Spreadsheets',
    languageMode: 'sinhala',
    storyIntro:
      'ව්‍යාපාරයක ලාභ-අලාභ ගණනය කිරීමට හෝ පන්තියේ ශිෂ්‍යයන් 40කගේ ලකුණු විශ්ලේෂණය කර ප්‍රස්ථාර ඇඳීමට විද්‍යුත් පැතුරුම්පත් ඉතාම වේගවත් මෙවලමකි.',
    keyPoints: [
      'වැඩපොතක් (Workbook) වැඩපත්‍ර (Worksheets) වලින් සමන්විත වේ. තීරුවක් (Column) සහ පේළියක් (Row) හමුවන කොටුව කෝෂයක් (Cell) වේ (උදා: B3).',
      'සූත්‍ර (Formula) සහ ශ්‍රිත (Function) සැමවිටම "=" සමාන ලකුණෙන් ආරම්භ කළ යුතුය.',
      'ප්‍රධාන ශ්‍රිත: SUM (එකතුව), AVERAGE (සාමාන්‍යය), MAX (උපරිමය), MIN (අවමය), COUNT (සංඛ්‍යා ඇති කෝෂ ගණන), IF (කොන්දේසිය).',
      'කෝෂ යොමු (Cell References): සාපේක්ෂ (Relative - A1), නිරපේක්ෂ (Absolute - $A$1), මිශ්‍ර (Mixed - $A1 හෝ A$1).',
      'ගණනය කිරීමේ ප්‍රමුඛතාවය (Operator Precedence): වරහන් () → බලය ^ → ගුණ කිරීම/බෙදීම (*, /) → එකතු කිරීම/අඩු කිරීම (+, -).',
      'ප්‍රස්ථාර වර්ග: Column/Bar (සැසඳීම්), Pie (ප්‍රතිශත කොටස්), Line (කාලයත් සමඟ වෙනස්වීම්).',
    ],
    formulas: [
      '=SUM(A1:A5) | =AVERAGE(B2:B10) | =MAX(C1:C8) | =MIN(C1:C8)',
      '=COUNT(D1:D10) | =IF(E2>=35,"Pass","Fail")',
    ],
    memoryTrick:
      'කෝෂ යොමුවක "$" ලකුණ යෙදූ විට එම අගය "ලොක්" (Absolute) වේ — පිටපත් කළත් වෙනස් නොවේ!',
    modelAnswerTitle: 'C5 කෝෂයේ ඇති "=B5*$D$1" සූත්‍රය C6 කෝෂයට පිටපත් කළ විට එය වෙනස් වන්නේ කෙසේද?',
    modelAnswerBody:
      'මෙහි B5 යනු සාපේක්ෂ (Relative) කෝෂ යොමුවක් වන නිසා එක් පේළියක් පහළට පිටපත් කරන විට B6 ලෙස වෙනස් වේ. නමුත් $D$1 යනු නිරපේක්ෂ (Absolute) කෝෂ යොමුවක් බැවින් එය වෙනස් නොවී $D$1 ලෙසම පවතී. එබැවින් C6 හි සූත්‍රය "=B6*$D$1" වේ.',
    examTip:
      'COUNT ශ්‍රිතය ගණන් කරන්නේ සංඛ්‍යාත්මක අගයන් (Numbers) ඇති කෝෂ පමණක් බව මතක තබා ගන්න; හිස් කෝෂ හෝ අකුරු ඇති කෝෂ ගණන් නොකරයි.',
    flashcards: [
      {
        front: 'පැතුරුම්පතක සූත්‍රයක් හෝ ශ්‍රිතයක් ආරම්භ කළ යුතු සංකේතය කුමක්ද?',
        back: 'සමාන ලකුණ (=).',
      },
      {
        front: 'කාලයත් සමඟ දත්තවල ප්‍රවණතාව (Trend) පෙන්වීමට වඩාත්ම සුදුසු ප්‍රස්ථාර වර්ගය කුමක්ද?',
        back: 'Line Chart (රේඛීය ප්‍රස්ථාරය).',
      },
      {
        front: '$A$1 යන්නෙන් අදහස් වන්නේ කුමන කෝෂ යොමු වර්ගයද?',
        back: 'Absolute Cell Reference (නිරපේක්ෂ කෝෂ යොමුව).',
      },
    ],
    mcqs: [
      {
        prompt: '=4+6/2*3 යන සූත්‍රයේ ප්‍රතිඵලය කුමක්ද?',
        options: ['15', '13', '5', '10'],
        correctIndex: 1,
        explanationSi: 'ප්‍රමුඛතාවය අනුව: 6/2 = 3, ඉන්පසු 3*3 = 9, අවසානයේ 4+9 = 13.',
      },
      {
        prompt: 'A1:A5 පරාසයේ 10, "A", 20, (හිස්), 30 ඇති විට =COUNT(A1:A5) හි අගය කීයද?',
        options: ['5', '4', '3', '2'],
        correctIndex: 2,
        explanationSi: 'COUNT ගණන් කරන්නේ සංඛ්‍යා ඇති කෝෂ (10, 20, 30) පමණි; එබැවින් පිළිතුර 3 වේ.',
      },
      {
        prompt: 'සමස්තයක එක් එක් කොටසේ ප්‍රතිශතය පෙන්වීමට වඩාත් සුදුසු ප්‍රස්ථාරය කුමක්ද?',
        options: ['Pie Chart (වට ප්‍රස්ථාරය)', 'Line Chart', 'Scatter Plot', 'Radar Chart'],
        correctIndex: 0,
        explanationSi: 'Pie Chart (වට ප්‍රස්ථාරය) සමස්තයක ප්‍රතිශතමය බෙදීම පැහැදිලිව නිරූපණය කරයි.',
      },
    ],
  },
  {
    unitId: 'ict_t3_2',
    subjectId: 'ict',
    term: 3,
    pageRange: '239–262',
    titleSi: 'ඉලෙක්ට්‍රොනික සමර්පණ',
    subtitleEn: 'Electronic Presentations',
    languageMode: 'sinhala',
    storyIntro:
      'ඔබේ විද්‍යා ව්‍යාපෘතිය පන්තිය ඉදිරියේ ආකර්ෂණීයව ඉදිරිපත් කිරීමට ස්ලයිඩ (Slides), චලනයන් සහ බහුමාධ්‍ය එක් කරන්නේ ඉලෙක්ට්‍රොනික සමර්පණ මෘදුකාංග මගිනි.',
    keyPoints: [
      'උදාහරණ: MS PowerPoint, LibreOffice Impress, Google Slides.',
      'දසුන් ආකාර (Views): Normal, Slide Sorter (පිළිවෙල වෙනස් කිරීමට), Slide Show (F5), Notes Page, Slide Master.',
      'Slide Transition යනු එක් ස්ලයිඩයක සිට ඊළඟ ස්ලයිඩයට මාරු වන ආකාරයයි; Animation යනු ස්ලයිඩයක් තුළ ඇති වස්තූන් (පෙළ, රූප) චලනය වන ආකාරයයි.',
      'හොඳ සමර්පණයක ලක්ෂණ: කෙටි කරුණු (6×6 රීතිය: පේළියකට වචන 6, ස්ලයිඩයකට පේළි 6), පැහැදිලි වර්ණ පරතරය (High Contrast), සුදුසු අකුරු ප්‍රමාණය (24pt+), අධික Animation වලින් වැළකීම.',
      'Slide Master මගින් සියලුම ස්ලයිඩවලට පොදු පසුබිමක්, අකුරු රටාවක් හා ලාංඡනයක් එකවර යෙදිය හැක.',
    ],
    formulas: [
      'Slide Transition → ස්ලයිඩ දෙකක් අතර මාරුවීම',
      'Animation → ස්ලයිඩය ඇතුළත වස්තුවක චලනය',
    ],
    memoryTrick:
      'සාර්ථක ස්ලයිඩයක රහස "6×6": එක් ස්ලයිඩයක උපරිම පේළි 6, එක් පේළියක උපරිම වචන 6!',
    modelAnswerTitle: 'Slide Transition සහ Animation අතර වෙනස පැහැදිලි කරන්න.',
    modelAnswerBody:
      'Slide Transition යනු සමර්පණයක එක් ස්ලයිඩයකින් ඊළඟ ස්ලයිඩයට මාරු වන විට පෙනෙන දෘශ්‍ය ආචරණයයි (උදා: Fade, Push, Wipe). Animation යනු තනි ස්ලයිඩයක් ඇතුළත ඇති පෙළ, පින්තූර හෝ ප්‍රස්ථාර වැනි වස්තූන්ට දෙනු ලබන චලන ආචරණයයි (උදා: Appear, Fly In).',
    examTip:
      'Slide Show එක ආරම්භ කිරීමේ කෙටිමං (F5 = මුල සිට, Shift+F5 = දැනට ඇති ස්ලයිඩයේ සිට) නිතරම MCQ ප්‍රශ්නවලට ඇතුළත් වේ.',
    flashcards: [
      {
        front: 'සියලුම ස්ලයිඩ එකවර කුඩා ප්‍රමාණයෙන් (Thumbnails) බලා පිළිවෙල වෙනස් කළ හැකි View එක කුමක්ද?',
        back: 'Slide Sorter View.',
      },
      {
        front: 'සමර්පණය මුල සිට පූර්ණ තිරයේ (Slide Show) පෙන්වීමට ඔබන ක්‍රියා යතුර කුමක්ද?',
        back: 'F5 යතුර.',
      },
      {
        front: 'සමර්පණයේ සෑම ස්ලයිඩයකම එකම ලාංඡනයක් හා අකුරු රටාවක් පහසුවෙන් යෙදීමට භාවිත කරන්නේ කුමක්ද?',
        back: 'Slide Master.',
      },
    ],
    mcqs: [
      {
        prompt: 'ස්ලයිඩයක් තුළ ඇති රූපයක් තිරයට පියාඹා එන ආකාරයට සැකසීම හඳුන්වන්නේ කුමන නමින්ද?',
        options: ['Slide Transition', 'Animation', 'Slide Layout', 'Notes Pane'],
        correctIndex: 1,
        explanationSi: 'ස්ලයිඩයක් තුළ ඇති වස්තුවක චලනය සඳහා Animation භාවිත කරයි.',
      },
      {
        prompt: 'හොඳ සමර්පණයක අනුගමනය කළ යුතු නිවැරදි ප්‍රතිපත්තිය කුමක්ද?',
        options: [
          'දිගු ඡේද ස්ලයිඩයේ ටයිප් කිරීම',
          'විවිධ ඝෝෂාකාරී ශබ්ද රාශියක් දැමීම',
          'පසුබිමට වඩා පැහැදිලිව පෙනෙන වර්ණ සහ කෙටි කරුණු භාවිත කිරීම',
          'කුඩාම අකුරු ප්‍රමාණය (8pt) යෙදීම',
        ],
        correctIndex: 2,
        explanationSi: 'පැහැදිලි වර්ණ පරතරය (High Contrast) සහ කෙටි කරුණු (Bullet points) ප්‍රේක්ෂකයාට කියවීම පහසු කරයි.',
      },
      {
        prompt: 'දැනට තෝරාගෙන ඇති ස්ලයිඩයේ සිට Slide Show එක ආරම්භ කිරීමට යොදන කෙටිමග කුමක්ද?',
        options: ['F5', 'Shift + F5', 'Ctrl + S', 'Ctrl + M'],
        correctIndex: 1,
        explanationSi: 'F5 මුල සිටද, Shift + F5 වත්මන් ස්ලයිඩයේ සිටද Slide Show ආරම්භ කරයි.',
      },
    ],
  },
  {
    unitId: 'ict_t3_3',
    subjectId: 'ict',
    term: 3,
    pageRange: '263–304',
    titleSi: 'දත්ත සමුදාය',
    subtitleEn: 'Database Management Systems',
    languageMode: 'sinhala',
    storyIntro:
      'පාසලක ශිෂ්‍යයන් 1500කගේ තොරතුරු කඩදාසි ලිපිගොනුවල තබා ගැනීම අපහසුය. දත්ත අනුපිටපත් වීම වළක්වා ක්ෂණිකව සොයා ගැනීමට සම්බන්ධිත දත්ත සමුදාය (Relational Database) භාවිත කරයි.',
    keyPoints: [
      'දත්ත සමුදාය (Database) යනු සංවිධානය කළ සම්බන්ධිත දත්ත එකතුවකි. DBMS උදාහරණ: MS Access, LibreOffice Base, MySQL.',
      'වගුවක ව්‍යුහය: ක්ෂේත්‍ර/තීරු (Fields/Attributes), රෙකෝඩ/පේළි (Records/Tuples).',
      'දත්ත වර්ග (Data Types): Text/Varchar, Number/Integer, Date/Time, Boolean/Yes-No, Currency.',
      'යතුරු වර්ග: ප්‍රාථමික යතුර (Primary Key - අනන්‍ය හා හිස් නොවන), සංයුක්ත යතුර (Composite Key - ක්ෂේත්‍ර 2+), ආගන්තුක යතුර (Foreign Key - වගු සම්බන්ධ කරන).',
      'වගු අතර සම්බන්ධතා (Relationships): 1:1 (One-to-One), 1:M (One-to-Many), M:N (Many-to-Many).',
      'DBMS ප්‍රධාන වස්තූන් 4: Tables (ගබඩා කිරීමට), Queries (තොරතුරු පෙරා ගැනීමට), Forms (දත්ත ඇතුළත් කිරීමට), Reports (මුද්‍රිත වාර්තා සෑදීමට).',
    ],
    formulas: [
      'Primary Key = Unique (අනන්‍ය) + NOT NULL (හිස් නොවේ)',
      'DBMS වස්තූන් 4: Table → Query → Form → Report',
    ],
    memoryTrick:
      'PK = "අනන්‍ය හැඳුනුම්පත" (NIC අංකය වගේ); FK = "වෙනත් වගුවකට දමන පාලම"!',
    modelAnswerTitle: 'ප්‍රාථමික යතුර (Primary Key) සහ ආගන්තුක යතුර (Foreign Key) අතර වෙනස පැහැදිලි කරන්න.',
    modelAnswerBody:
      'ප්‍රාථමික යතුර (Primary Key) යනු වගුවක ඇති සෑම රෙකෝඩයක්ම අනන්‍ය ලෙස හඳුනා ගැනීමට යොදා ගන්නා ක්ෂේත්‍රයකි; එය අනුපිටපත් විය නොහැකි අතර හිස් (NULL) විය නොහැක (උදා: Student_ID). ආගන්තුක යතුර (Foreign Key) යනු වෙනත් වගුවක ප්‍රාථමික යතුරක් වෙත යොමු කරමින් වගු දෙකක් අතර සම්බන්ධතාවය ගොඩනගන ක්ෂේත්‍රයකි.',
    examTip:
      'ශිෂ්‍යයාගේ දුරකථන අංකය (0771234567) වැනි ගණනය කිරීමට යොදා නොගන්නා අංක සඳහා Number වෙනුවට Text දත්ත වර්ගය තෝරා ගන්න (මුල් බිංදුව රැක ගැනීමට).',
    flashcards: [
      {
        front: 'දත්ත සමුදායක දත්ත පහසුවෙන් ඇතුළත් කිරීමට සහ සංස්කරණය කිරීමට භාවිත කරන අතුරුමුහුණත කුමක්ද?',
        back: 'Form (පෝරමය).',
      },
      {
        front: 'එක් පන්තියක ශිෂ්‍යයන් බොහෝ දෙනෙක් සිටීම කුමන සම්බන්ධතා වර්ගයට අයත්ද?',
        back: 'One-to-Many (1:M — එකට බොහෝ) සම්බන්ධතාවය.',
      },
      {
        front: 'දත්ත සමුදායක රෙකෝඩයක් (Record) හැඳින්වෙන තවත් නමක් කුමක්ද?',
        back: 'Tuple (ටපල්) හෝ පේළිය (Row).',
      },
    ],
    mcqs: [
      {
        prompt: 'ශිෂ්‍ය වගුවක Primary Key ලෙස තෝරා ගැනීමට වඩාත්ම සුදුසු ක්ෂේත්‍රය කුමක්ද?',
        options: ['නම (Name)', 'ඇතුළත් වීමේ අංකය (Admission_No)', 'උපන් දිනය (DOB)', 'ලිපිනය (Address)'],
        correctIndex: 1,
        explanationSi: 'සෑම ශිෂ්‍යයෙකුටම වෙනස් (අනන්‍ය) වන Admission_No ප්‍රාථමික යතුර සඳහා වඩාත්ම සුදුසුය.',
      },
      {
        prompt: 'වගුවකින් නිශ්චිත කොන්දේසිවලට අනුව දත්ත තෝරා පෙරා ගැනීමට (Retrieve) භාවිත කරන්නේ කුමක්ද?',
        options: ['Query (විමසුම)', 'Form', 'Report', 'Relationship'],
        correctIndex: 0,
        explanationSi: 'Queries මගින් කොන්දේසි (Criteria) ලබා දී අවශ්‍ය දත්ත පෙරා ගත හැක.',
      },
      {
        prompt: 'පහත දැක්වෙන කුමන දත්ත වර්ගය "ගෙවීම් සිදු කර තිබේද / නැද්ද" යන්න ගබඩා කිරීමට සුදුසුද?',
        options: ['Text', 'Date/Time', 'Currency', 'Boolean (Yes/No)'],
        correctIndex: 3,
        explanationSi: 'ඔව්/නැත හෝ සත්‍ය/අසත්‍ය වැනි අගයන් දෙකක් පමණක් ගබඩා කිරීමට Boolean (Yes/No) යොදා ගනී.',
      },
    ],
  },
];
