/**
 * Official Sri Lankan Grade 10 National Syllabus (14 Textbooks · 11 Subjects · 162 Chapters)
 * Term 1: 56 units | Term 2: 57 units | Term 3: 49 units
 * Every pdfPath points directly to the uploaded PDFs in /public/assets/aistudio/.
 */

export const SYLLABUS_TARGETS = {
  mathematics: {
    subjectId: 'mathematics',
    nameSi: 'ගණිතය',
    nameEn: 'Mathematics',
    languageMode: 'sinhala',
    accentHex: '#38BDF8',
    books: [
      {
        partLabel: 'Book 1',
        partLabelSi: '1 වන පොත',
        fileName: 'Maths_Book_1_-_Grade_10_5d9ce2b4.pdf',
        pdfPath: '/assets/aistudio/Maths_Book_1_-_Grade_10_5d9ce2b4.pdf',
        sizeMB: 8.4,
        pages: 188,
      },
      {
        partLabel: 'Book 2',
        partLabelSi: '2 වන පොත',
        fileName: 'Maths_Book_2_-_Grade_10_ba0b1885.pdf',
        pdfPath: '/assets/aistudio/Maths_Book_2_-_Grade_10_ba0b1885.pdf',
        sizeMB: 7.9,
        pages: 205,
      },
    ],
    totalUnits: 32,
    targetMcqs: 290,
    targetCards: 80,
    gamesCount: 2,
    gamesLabel: 'Equation Dash · Angle Hunter',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'math_t1_1', title: 'පරිමිතිය (Perimeter)', bookIdx: 0, page: 1 },
          { id: 'math_t1_2', title: 'වර්ගමූලය (Square Root)', bookIdx: 0, page: 14 },
          { id: 'math_t1_3', title: 'භාග (Fractions)', bookIdx: 0, page: 23 },
          { id: 'math_t1_4', title: 'ද්විපද ප්‍රකාශන (Binomial Expressions)', bookIdx: 0, page: 38 },
          { id: 'math_t1_5', title: 'ත්‍රිකෝණ අංගසාම්‍යය (Congruence of Triangles)', bookIdx: 0, page: 46 },
          { id: 'math_t1_6', title: 'වර්ගඵලය (Area)', bookIdx: 0, page: 64 },
          { id: 'math_t1_7', title: 'වර්ගජ ප්‍රකාශනවල සාධක (Factors of Quadratic Expressions)', bookIdx: 0, page: 73 },
          { id: 'math_t1_8', title: 'ත්‍රිකෝණ I (Triangles I)', bookIdx: 0, page: 84 },
          { id: 'math_t1_9', title: 'ත්‍රිකෝණ II (Triangles II)', bookIdx: 0, page: 97 },
          { id: 'math_t1_10', title: 'ප්‍රතිලෝම සමානුපාත (Inverse Proportions)', bookIdx: 0, page: 111 },
          { id: 'math_t1_11', title: 'දත්ත නිරූපණය (Data Representation)', bookIdx: 0, page: 119 },
          { id: 'math_t1_12', title: 'වීජීය ප්‍රකාශනවල කුඩා ම පොදු ගුණාකාරය (LCM of Algebraic Expressions)', bookIdx: 0, page: 129 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'math_t2_1', title: 'වීජීය භාග (Algebraic Fractions)', bookIdx: 0, page: 133 },
          { id: 'math_t2_2', title: 'ප්‍රතිශත (Percentages)', bookIdx: 0, page: 137 },
          { id: 'math_t2_3', title: 'සමීකරණ (Equations)', bookIdx: 0, page: 149 },
          { id: 'math_t2_4', title: 'සමාන්තරාස්‍ර I (Parallelograms I)', bookIdx: 0, page: 159 },
          { id: 'math_t2_5', title: 'සමාන්තරාස්‍ර II (Parallelograms II)', bookIdx: 0, page: 168 },
          { id: 'math_t2_6', title: 'කුලක (Sets)', bookIdx: 0, page: 176 },
          { id: 'math_t2_7', title: 'ලඝුගණක I (Logarithms I)', bookIdx: 1, page: 1 },
          { id: 'math_t2_8', title: 'ලඝුගණක II (Logarithms II)', bookIdx: 1, page: 9 },
          { id: 'math_t2_9', title: 'ප්‍රස්තාර (Graphs)', bookIdx: 1, page: 20 },
          { id: 'math_t2_10', title: 'ශීඝ්‍රතාව (Rate)', bookIdx: 1, page: 42 },
          { id: 'math_t2_11', title: 'සූත්‍ර (Formulae)', bookIdx: 1, page: 55 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'math_t3_1', title: 'සමාන්තර ශ්‍රේඪි (Arithmetic Progressions)', bookIdx: 1, page: 60 },
          { id: 'math_t3_2', title: 'වීජීය අසමානතා (Algebraic Inequalities)', bookIdx: 1, page: 77 },
          { id: 'math_t3_3', title: 'සංඛ්‍යාත ව්‍යාප්ති (Frequency Distributions)', bookIdx: 1, page: 86 },
          { id: 'math_t3_4', title: 'වෘත්තයක ජ්‍යා (Chords of a Circle)', bookIdx: 1, page: 98 },
          { id: 'math_t3_5', title: 'නිර්මාණ (Constructions)', bookIdx: 1, page: 110 },
          { id: 'math_t3_6', title: 'පෘෂ්ඨ වර්ගඵලය හා පරිමාව (Surface Area & Volume)', bookIdx: 1, page: 124 },
          { id: 'math_t3_7', title: 'සම්භාවිතාව (Probability)', bookIdx: 1, page: 139 },
          { id: 'math_t3_8', title: 'වෘත්තයක කෝණ (Angles in a Circle)', bookIdx: 1, page: 162 },
          { id: 'math_t3_9', title: 'පරිමාණ රූප (Scale Diagrams)', bookIdx: 1, page: 188 },
        ],
      },
    ],
  },

  science: {
    subjectId: 'science',
    nameSi: 'විද්‍යාව',
    nameEn: 'Science',
    languageMode: 'sinhala',
    accentHex: '#34D399',
    books: [
      {
        partLabel: 'Book 1',
        partLabelSi: '1 වන පොත',
        fileName: 'Science_Book_1_-_Grade_10_8f069628.pdf',
        pdfPath: '/assets/aistudio/Science_Book_1_-_Grade_10_8f069628.pdf',
        sizeMB: 8.6,
        pages: 208,
      },
      {
        partLabel: 'Book 2',
        partLabelSi: '2 වන පොත',
        fileName: 'Science_Book_2_-_Grade_10_912bc111.pdf',
        pdfPath: '/assets/aistudio/Science_Book_2_-_Grade_10_912bc111.pdf',
        sizeMB: 8.1,
        pages: 194,
      },
    ],
    totalUnits: 20,
    targetMcqs: 220,
    targetCards: 100,
    gamesCount: 2,
    gamesLabel: 'Cell Lab Quiz · Circuit Builder',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'sci_t1_1', title: 'ජීවයේ රසායනික පදනම (Chemical Basis of Life)', bookIdx: 0, page: 1 },
          { id: 'sci_t1_2', title: 'සරල රේඛීය චලිතය (Motion in a Straight Line)', bookIdx: 0, page: 23 },
          { id: 'sci_t1_3', title: 'පදාර්ථයේ ව්‍යුහය (Structure of Matter)', bookIdx: 0, page: 52 },
          { id: 'sci_t1_4', title: "චලිතය පිළිබඳ නිව්ටන් නියම (Newton's Laws of Motion)", bookIdx: 0, page: 82 },
          { id: 'sci_t1_5', title: 'ඝර්ෂණය (Friction)', bookIdx: 0, page: 97 },
          { id: 'sci_t1_6', title: 'ශාක හා සත්ත්ව සෛලවල ව්‍යුහය හා කාර්ය (Structure & Functions of Cells)', bookIdx: 0, page: 108 },
          { id: 'sci_t1_7', title: 'මූලද්‍රව්‍ය හා සංයෝග ප්‍රමාණනය (Quantification of Elements & Compounds)', bookIdx: 0, page: 121 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'sci_t2_1', title: 'ජීවීන්ගේ ලාක්ෂණික (Characteristics of Organisms)', bookIdx: 0, page: 135 },
          { id: 'sci_t2_2', title: 'සම්ප්‍රයුක්ත බලය (Resultant Force)', bookIdx: 0, page: 153 },
          { id: 'sci_t2_3', title: 'රසායනික බන්ධන (Chemical Bonds)', bookIdx: 0, page: 164 },
          { id: 'sci_t2_4', title: 'බලයක භ්‍රමණ ආවර්ණය (Turning Effect of a Force)', bookIdx: 0, page: 185 },
          { id: 'sci_t2_5', title: 'බල සමතුලිතතාව (Equilibrium of Forces)', bookIdx: 0, page: 198 },
          { id: 'sci_t2_6', title: 'ජෛව ලෝකය (World of Life)', bookIdx: 1, page: 1 },
          { id: 'sci_t2_7', title: 'ජීවයේ අඛණ්ඩතාව (Continuity of Life)', bookIdx: 1, page: 28 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'sci_t3_1', title: 'ද්‍රවස්ථිති පීඩනය හා එහි යෙදීම් (Hydrostatic Pressure & Applications)', bookIdx: 1, page: 65 },
          { id: 'sci_t3_2', title: 'පදාර්ථයේ වෙනස් වීම් (Changes in Matter)', bookIdx: 1, page: 87 },
          { id: 'sci_t3_3', title: 'ප්‍රතික්‍රියා ශීඝ්‍රතාව (Rate of Reaction)', bookIdx: 1, page: 116 },
          { id: 'sci_t3_4', title: 'කාර්යය, ශක්තිය හා ජවය (Work, Energy & Power)', bookIdx: 1, page: 126 },
          { id: 'sci_t3_5', title: 'ධාරා විද්‍යුතය (Current Electricity)', bookIdx: 1, page: 141 },
          { id: 'sci_t3_6', title: 'ප්‍රවේණිය (Inheritance / Genetics)', bookIdx: 1, page: 170 },
        ],
      },
    ],
  },

  english: {
    subjectId: 'english',
    nameSi: 'ඉංග්‍රීසි (ද්විභාෂා)',
    nameEn: 'English · Bilingual',
    languageMode: 'bilingual',
    accentHex: '#A78BFA',
    books: [
      {
        partLabel: "Pupil's Book",
        partLabelSi: 'පාඨමාලා පොත',
        fileName: 'English_Book_-_Grade_10_72d8a069.pdf',
        pdfPath: '/assets/aistudio/English_Book_-_Grade_10_72d8a069.pdf',
        sizeMB: 5.2,
        pages: 148,
      },
      {
        partLabel: 'Work Book',
        partLabelSi: 'වැඩ පොත',
        fileName: 'English_Work_Book_-_Grade_10_1766cb7a.pdf',
        pdfPath: '/assets/aistudio/English_Work_Book_-_Grade_10_1766cb7a.pdf',
        sizeMB: 3.8,
        pages: 77,
      },
    ],
    totalUnits: 14,
    targetMcqs: 150,
    targetCards: 210,
    gamesCount: 2,
    gamesLabel: 'Vocab Sprint · Grammar Builder',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'eng_t1_1', title: 'Unit 01: People (පුද්ගලයින්)', bookIdx: 0, page: 1 },
          { id: 'eng_t1_2', title: 'Unit 02: On Your Way (ඔබේ ගමන් මග)', bookIdx: 0, page: 13 },
          { id: 'eng_t1_3', title: 'Unit 03: Travel (සංචාරය)', bookIdx: 0, page: 21 },
          { id: 'eng_t1_4', title: "Unit 04: Let's Talk (කතා කරමු)", bookIdx: 0, page: 34 },
          { id: 'eng_t1_5', title: 'Unit 05: Best Practices (හොඳ පුරුදු)', bookIdx: 0, page: 42 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'eng_t2_1', title: 'Unit 06: Information (තොරතුරු)', bookIdx: 0, page: 51 },
          { id: 'eng_t2_2', title: 'Unit 07: Learning Is Fun (ඉගෙනීම සතුටකි)', bookIdx: 0, page: 64 },
          { id: 'eng_t2_3', title: 'Unit 08: Healthy Food (සෞඛ්‍ය සම්පන්න ආහාර)', bookIdx: 0, page: 82 },
          { id: 'eng_t2_4', title: 'Unit 09: Nature (සොබාදහම)', bookIdx: 0, page: 91 },
          { id: 'eng_t2_5', title: 'Unit 10: Personality (පෞරුෂත්වය)', bookIdx: 0, page: 101 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'eng_t3_1', title: 'Unit 11: The Right Career (නිවැරදි වෘත්තිය)', bookIdx: 0, page: 112 },
          { id: 'eng_t3_2', title: 'Unit 12: Success (සාර්ථකත්වය)', bookIdx: 0, page: 121 },
          { id: 'eng_t3_3', title: 'Unit 13: Future (අනාගතය)', bookIdx: 0, page: 128 },
          { id: 'eng_t3_4', title: 'Unit 14: Sports (ක්‍රීඩා)', bookIdx: 0, page: 139 },
        ],
      },
    ],
  },

  ict: {
    subjectId: 'ict',
    nameSi: 'තොරතුරු හා සන්නිවේදන තාක්ෂණය',
    nameEn: 'ICT',
    languageMode: 'sinhala',
    accentHex: '#22D3EE',
    books: [
      {
        partLabel: 'Textbook',
        partLabelSi: 'පෙළපොත',
        fileName: 'ICT_-_Grade_10_1819c08d.pdf',
        pdfPath: '/assets/aistudio/ICT_-_Grade_10_1819c08d.pdf',
        sizeMB: 4.8,
        pages: 304,
      },
    ],
    totalUnits: 9,
    targetMcqs: 135,
    targetCards: 60,
    gamesCount: 2,
    gamesLabel: 'Base Converter · Logic Gate Lab',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'ict_t1_1', title: 'තොරතුරු හා සන්නිවේදන තාක්ෂණය (ICT Fundamentals)', bookIdx: 0, page: 1 },
          { id: 'ict_t1_2', title: 'පරිගණකය හඳුනා ගනිමු (Getting to Know the Computer)', bookIdx: 0, page: 32 },
          { id: 'ict_t1_3', title: 'පරිගණක පද්ධතියේ දත්ත නිරූපණයට භාවිතා කරන ක්‍රම (Data Representation)', bookIdx: 0, page: 71 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'ict_t2_1', title: 'තාර්කික ද්වාර සමඟ බූලීය වීජ තර්කය (Logic Gates & Boolean Logic)', bookIdx: 0, page: 115 },
          { id: 'ict_t2_2', title: 'මෙහෙයුම් පද්ධති (Operating Systems)', bookIdx: 0, page: 137 },
          { id: 'ict_t2_3', title: 'වදන් සැකසීම (Word Processing)', bookIdx: 0, page: 163 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'ict_t3_1', title: 'විද්‍යුත් පැතුරුම්පත් (Electronic Spreadsheets)', bookIdx: 0, page: 199 },
          { id: 'ict_t3_2', title: 'ඉලෙක්ට්‍රොනික සමර්පණ (Electronic Presentations)', bookIdx: 0, page: 239 },
          { id: 'ict_t3_3', title: 'දත්ත සමුදාය (Databases)', bookIdx: 0, page: 263 },
        ],
      },
    ],
  },

  sinhala: {
    subjectId: 'sinhala',
    nameSi: 'සිංහල භාෂාව හා සාහිත්‍යය',
    nameEn: 'Sinhala',
    languageMode: 'sinhala',
    accentHex: '#FBBF24',
    books: [
      {
        partLabel: 'Textbook',
        partLabelSi: 'පෙළපොත',
        fileName: 'Sinhala_-_Grade_10_f314bd18.pdf',
        pdfPath: '/assets/aistudio/Sinhala_-_Grade_10_f314bd18.pdf',
        sizeMB: 5.6,
        pages: 213,
      },
    ],
    totalUnits: 23,
    targetMcqs: 150,
    targetCards: 100,
    gamesCount: 2,
    gamesLabel: 'Sandhi Sprint · Proverb Match',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'sin_t1_1', title: 'අතීතයෙන් කතාවක්', bookIdx: 0, page: 1 },
          { id: 'sin_t1_2', title: 'සිංහල අක්ෂර මාලාව', bookIdx: 0, page: 6 },
          { id: 'sin_t1_3', title: 'ප්‍රාදේශීය ව්‍යවහාර (නාම/ධාතු ප්‍රකෘති)', bookIdx: 0, page: 16 },
          { id: 'sin_t1_4', title: 'ආරාමයේ නිර්මාණය (රූඪි/පිරුළු/යුගල පද)', bookIdx: 0, page: 23 },
          { id: 'sin_t1_5', title: 'ආචාර්ය සී. ඩබ්ලිව්. ඩබ්ලිව්. කන්නන්ගර', bookIdx: 0, page: 32 },
          { id: 'sin_t1_6', title: 'මං තනන්නෝ', bookIdx: 0, page: 38 },
          { id: 'sin_t1_7', title: 'බසින් රස මවන සාහිත්‍යය', bookIdx: 0, page: 44 },
          { id: 'sin_t1_8', title: 'මේ අපේ උදාර වූ මාතෘ භූමියයි', bookIdx: 0, page: 52 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'sin_t2_1', title: 'කර්තෘ කාරක වාක්‍ය සහ කර්ම කාරක වාක්‍ය', bookIdx: 0, page: 60 },
          { id: 'sin_t2_2', title: 'පුවත්පත් විශේෂාංග ලිපි', bookIdx: 0, page: 73 },
          { id: 'sin_t2_3', title: 'පැරණි ජීවනෝපාය ක්‍රම හා බැඳුණු සිරිත් විරිත්', bookIdx: 0, page: 81 },
          { id: 'sin_t2_4', title: 'කාව්‍ය නිර්මාණකරණය', bookIdx: 0, page: 89 },
          { id: 'sin_t2_5', title: 'ආචාර්ය ටී. බී. ජායා', bookIdx: 0, page: 97 },
          { id: 'sin_t2_6', title: 'තොරොක්කෝව (නාට්‍ය පිටපත් රචනය)', bookIdx: 0, page: 103 },
          { id: 'sin_t2_7', title: 'ළඳේ නිසරු නො කරන් අප සියලා', bookIdx: 0, page: 132 },
          { id: 'sin_t2_8', title: 'එතෙපුල් අමා හැල්ලෙන්', bookIdx: 0, page: 136 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'sin_t3_1', title: 'මහාචාර්ය සේනක බිබිලේ', bookIdx: 0, page: 152 },
          { id: 'sin_t3_2', title: 'ආපදා කළමනාකරණය', bookIdx: 0, page: 160 },
          { id: 'sin_t3_3', title: 'සන්ධි', bookIdx: 0, page: 169 },
          { id: 'sin_t3_4', title: 'ශ්‍රී ලංකාවේ පැරණි නිවාස (අව්‍යය පද)', bookIdx: 0, page: 183 },
          { id: 'sin_t3_5', title: 'මිණි ගණ සඳෙස් වැනුමින්', bookIdx: 0, page: 190 },
          { id: 'sin_t3_6', title: 'දීපාවලි උත්සවය (අත්පත්‍රිකා/දැන්වීම්/Memo)', bookIdx: 0, page: 198 },
          { id: 'sin_t3_7', title: 'සාහිත්‍ය නිර්මාණ විචාරය', bookIdx: 0, page: 210 },
        ],
      },
    ],
  },

  buddhism: {
    subjectId: 'buddhism',
    nameSi: 'බුද්ධ ධර්මය',
    nameEn: 'Buddhism',
    languageMode: 'sinhala',
    accentHex: '#FB923C',
    books: [
      {
        partLabel: 'Textbook',
        partLabelSi: 'පෙළපොත',
        fileName: 'Buddhism_-_Grade_10_da2dfb1e.pdf',
        pdfPath: '/assets/aistudio/Buddhism_-_Grade_10_da2dfb1e.pdf',
        sizeMB: 4.1,
        pages: 134,
      },
    ],
    totalUnits: 23,
    targetMcqs: 150,
    targetCards: 80,
    gamesCount: 2,
    gamesLabel: 'Gatha Recall · Dhamma Match',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'bud_t1_1', title: 'අභියෝග ජය ගත් සිදුහත් බෝසතාණෝ', bookIdx: 0, page: 1 },
          { id: 'bud_t1_2', title: 'නමදිමු අගයමු මහ සඟරුවනා', bookIdx: 0, page: 7 },
          { id: 'bud_t1_3', title: 'තෙරුවන් ගුණ හැඳින ගනිමු', bookIdx: 0, page: 13 },
          { id: 'bud_t1_4', title: 'කුසල් සිත් වැඩි දියුණු කරමු', bookIdx: 0, page: 22 },
          { id: 'bud_t1_5', title: 'විදසුන් වඩන්නෝ ඇති තතු දකින්නෝ', bookIdx: 0, page: 28 },
          { id: 'bud_t1_6', title: 'සසුන් කෙත සරු කළ, උතුමෝ ගුණැති පෙර කල', bookIdx: 0, page: 34 },
          { id: 'bud_t1_7', title: 'මහලු වියෙහි දුක් නොවන්න තුරුණු දිවිය ගොඩනගන්න', bookIdx: 0, page: 41 },
          { id: 'bud_t1_8', title: 'අනුසස් දැක සිල්වත් වෙමු', bookIdx: 0, page: 45 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'bud_t2_1', title: 'සබඳතා රකින මිනිස් යුතුකම්', bookIdx: 0, page: 50 },
          { id: 'bud_t2_2', title: 'රුදුරු මිනිසුන් අතර වෙමු අපි සොඳුරු මිනිසුන්', bookIdx: 0, page: 58 },
          { id: 'bud_t2_3', title: 'අපේකම සහ සහජීවනය', bookIdx: 0, page: 62 },
          { id: 'bud_t2_4', title: 'කර්මය සහ එහි ප්‍රභේද හැඳින ගනිමු', bookIdx: 0, page: 67 },
          { id: 'bud_t2_5', title: 'ඇති තතු කියන තිලකුණු දහම', bookIdx: 0, page: 74 },
          { id: 'bud_t2_6', title: 'පටිච්ච සමුප්පාද න්‍යාය හැඳින ගනිමු', bookIdx: 0, page: 78 },
          { id: 'bud_t2_7', title: 'සිව්සස් හැඳින සැනසුම ලබමු', bookIdx: 0, page: 82 },
          { id: 'bud_t2_8', title: 'බුදු සිරිතයි - පරිසරයයි', bookIdx: 0, page: 88 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'bud_t3_1', title: 'නිරෝගී බව උතුම් ලාභයයි', bookIdx: 0, page: 94 },
          { id: 'bud_t3_2', title: 'නිවැරදි ආහාර පරිභෝජනයෙන් සුව සේ වෙසෙමු', bookIdx: 0, page: 98 },
          { id: 'bud_t3_3', title: 'සසුන සුරැකි සංගායනා', bookIdx: 0, page: 102 },
          { id: 'bud_t3_4', title: 'හෙළ කලාවන් සුරකිමු', bookIdx: 0, page: 108 },
          { id: 'bud_t3_5', title: 'බෞද්ධ සාහිත්‍යය රස විඳිමු', bookIdx: 0, page: 118 },
          { id: 'bud_t3_6', title: 'රාජ්‍ය පාලනය පිළිබඳ බෞද්ධ ඉගැන්වීම්', bookIdx: 0, page: 124 },
          { id: 'bud_t3_7', title: 'ශ්‍රද්ධාව නිවන් මඟෙහි පිවිසුමයි', bookIdx: 0, page: 131 },
        ],
      },
    ],
  },

  geography: {
    subjectId: 'geography',
    nameSi: 'භූගෝල විද්‍යාව',
    nameEn: 'Geography',
    languageMode: 'sinhala',
    accentHex: '#4ADE80',
    books: [
      {
        partLabel: 'Textbook',
        partLabelSi: 'පෙළපොත',
        fileName: 'Geography_-_Grade_10_8855e678.pdf',
        pdfPath: '/assets/aistudio/Geography_-_Grade_10_8855e678.pdf',
        sizeMB: 3.4,
        pages: 157,
      },
    ],
    totalUnits: 7,
    targetMcqs: 100,
    targetCards: 50,
    gamesCount: 2,
    gamesLabel: 'Map Pin Quest · Landform Match',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'geo_t1_1', title: 'පෘථිවියේ සංයුතිය (Structure of the Earth)', bookIdx: 0, page: 1 },
          { id: 'geo_t1_2', title: 'පෘථිවියේ ප්‍රධාන භෞතික ලක්ෂණ (Major Physical Features)', bookIdx: 0, page: 17 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'geo_t2_1', title: 'ලෝකයේ ප්‍රධාන කෘෂිකාර්මික භූමි පරිභෝග වර්ග (World Agricultural Land Use)', bookIdx: 0, page: 33 },
          { id: 'geo_t2_2', title: 'ශ්‍රී ලංකාවේ කෘෂිකර්මාන්තය (Agriculture of Sri Lanka)', bookIdx: 0, page: 49 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'geo_t3_1', title: 'නිෂ්පාදන කර්මාන්ත (Manufacturing Industries)', bookIdx: 0, page: 87 },
          { id: 'geo_t3_2', title: 'ශ්‍රී ලංකාවේ කර්මාන්ත කිහිපයක ව්‍යාප්තිය, ගැටලු හා ප්‍රවණතා (Industries of Sri Lanka)', bookIdx: 0, page: 114 },
          { id: 'geo_t3_3', title: 'සිතියම් හැඳින්වීම (Introduction to Maps)', bookIdx: 0, page: 139 },
        ],
      },
    ],
  },

  civic: {
    subjectId: 'civic',
    nameSi: 'පුරවැසි අධ්‍යාපනය',
    nameEn: 'Civic Education',
    languageMode: 'sinhala',
    accentHex: '#60A5FA',
    books: [
      {
        partLabel: 'Textbook',
        partLabelSi: 'පෙළපොත',
        fileName: 'Civic_-_Grade_10_6bd55acc.pdf',
        pdfPath: '/assets/aistudio/Civic_-_Grade_10_6bd55acc.pdf',
        sizeMB: 2.3,
        pages: 108,
      },
    ],
    totalUnits: 5,
    targetMcqs: 90,
    targetCards: 40,
    gamesCount: 2,
    gamesLabel: 'Rights Match · Democracy Quiz',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'civ_t1_1', title: 'ප්‍රජාතන්ත්‍රවාදී පාලනය (Democratic Governance)', bookIdx: 0, page: 1 },
          { id: 'civ_t1_2', title: 'බලය විමධ්‍යගත කිරීම හා බලය බෙදාහැරීම (Decentralization & Devolution)', bookIdx: 0, page: 33 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'civ_t2_1', title: 'බහු සංස්කෘතික සමාජය (Multicultural Society)', bookIdx: 0, page: 57 },
          { id: 'civ_t2_2', title: 'ආර්ථික ක්‍රම හා ආර්ථික සබඳතා (Economic Systems & Relations)', bookIdx: 0, page: 68 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'civ_t3_1', title: 'ප්‍රජාතන්ත්‍රවාදී සමාජයක ගැටුම් නිරාකරණය (Conflict Resolution)', bookIdx: 0, page: 92 },
        ],
      },
    ],
  },

  agriculture: {
    subjectId: 'agriculture',
    nameSi: 'කෘෂිකර්මය හා ආහාර තාක්ෂණය',
    nameEn: 'Agriculture',
    languageMode: 'sinhala',
    accentHex: '#A3E635',
    books: [
      {
        partLabel: 'Textbook',
        partLabelSi: 'පෙළපොත',
        fileName: 'Agriculture_-_Grade_10_fbea2cb8.pdf',
        pdfPath: '/assets/aistudio/Agriculture_-_Grade_10_fbea2cb8.pdf',
        sizeMB: 2.6,
        pages: 190,
      },
    ],
    totalUnits: 10,
    targetMcqs: 100,
    targetCards: 50,
    gamesCount: 2,
    gamesLabel: 'Soil Profile Lab · Crop Match',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'agr_t1_1', title: 'ශ්‍රී ලංකාවේ සංවර්ධනයට කෘෂිකර්මාන්තයේ දායකත්වය (Contribution of Agriculture)', bookIdx: 0, page: 1 },
          { id: 'agr_t1_2', title: 'කෘෂිකාර්මික කටයුතු කෙරෙහි දේශගුණික සාධකවල බලපෑම (Climatic Factors)', bookIdx: 0, page: 14 },
          { id: 'agr_t1_3', title: 'පස (Soil)', bookIdx: 0, page: 36 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'agr_t2_1', title: 'බෝග වර්ගීකරණය (Crop Classification)', bookIdx: 0, page: 60 },
          { id: 'agr_t2_2', title: 'බිම් සැකසීම (Land Preparation)', bookIdx: 0, page: 67 },
          { id: 'agr_t2_3', title: 'උස් බිම් බෝග සඳහා තවාන් ශිල්ප ක්‍රම (Nursery Techniques)', bookIdx: 0, page: 78 },
          { id: 'agr_t2_4', title: 'බෝග වගාවේ ජල කළමනාකරණය (Water Management)', bookIdx: 0, page: 95 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'agr_t3_1', title: 'ශාක පෝෂණය (Plant Nutrition)', bookIdx: 0, page: 113 },
          { id: 'agr_t3_2', title: 'පළිබෝධ පාලනය (Pest Control)', bookIdx: 0, page: 130 },
          { id: 'agr_t3_3', title: 'වී වගාව (Paddy Cultivation)', bookIdx: 0, page: 169 },
        ],
      },
    ],
  },

  economics: {
    subjectId: 'economics',
    nameSi: 'ව්‍යාපාර හා ගිණුම්කරණ අධ්‍යයනය',
    nameEn: 'Business & Accounting',
    languageMode: 'sinhala',
    accentHex: '#F472B6',
    books: [
      {
        partLabel: 'Textbook',
        partLabelSi: 'පෙළපොත',
        fileName: 'Econ_-_Grade_10_ac7c4d9e.pdf',
        pdfPath: '/assets/aistudio/Econ_-_Grade_10_ac7c4d9e.pdf',
        sizeMB: 2.1,
        pages: 178,
      },
    ],
    totalUnits: 12,
    targetMcqs: 120,
    targetCards: 60,
    gamesCount: 2,
    gamesLabel: 'Equation Balance · Double-Entry Match',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'eco_t1_1', title: 'ව්‍යාපාර පසුබිම (Business Background)', bookIdx: 0, page: 1 },
          { id: 'eco_t1_2', title: 'ව්‍යාපාර පරිසරය (Business Environment)', bookIdx: 0, page: 13 },
          { id: 'eco_t1_3', title: 'ව්‍යාපාර සංවිධාන (Business Organizations)', bookIdx: 0, page: 23 },
          { id: 'eco_t1_4', title: 'ගිණුම්කරණය හැඳින්වීම (Introduction to Accounting)', bookIdx: 0, page: 47 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'eco_t2_1', title: 'ගිණුම්කරණ සමීකරණය (Accounting Equation)', bookIdx: 0, page: 57 },
          { id: 'eco_t2_2', title: 'ගනුදෙනුවල ද්විත්ව බලපෑම (Double Effect of Transactions)', bookIdx: 0, page: 69 },
          { id: 'eco_t2_3', title: 'මූලික සටහන් පොත් (Books of Prime Entry)', bookIdx: 0, page: 77 },
          { id: 'eco_t2_4', title: 'මුදල් පොත සහ සුළු මුදල් පොත (Cash Book & Petty Cash Book)', bookIdx: 0, page: 83 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'eco_t3_1', title: 'බැංකු ගිණුම සහ බැංකු සැසඳුම් විස්තරය (Bank Account & Reconciliation)', bookIdx: 0, page: 111 },
          { id: 'eco_t3_2', title: "ගැනුම් ජ'නලය, විකුණුම් ජ'නලය සහ පොදු ජ'නලය (Journals)", bookIdx: 0, page: 133 },
          { id: 'eco_t3_3', title: 'ශේෂ පිරික්සුම (Trial Balance)', bookIdx: 0, page: 147 },
          { id: 'eco_t3_4', title: 'ගිණුම්කරණ වැරදි නිවැරදි කිරීම (Correction of Errors)', bookIdx: 0, page: 157 },
        ],
      },
    ],
  },

  entrepreneurship: {
    subjectId: 'entrepreneurship',
    nameSi: 'ව්‍යවසායකත්ව අධ්‍යයනය',
    nameEn: 'Entrepreneurship',
    languageMode: 'sinhala',
    accentHex: '#FCD34D',
    books: [
      {
        partLabel: 'Textbook',
        partLabelSi: 'පෙළපොත',
        fileName: 'Entrepenius_-_Grade_10_3871ed90.pdf',
        pdfPath: '/assets/aistudio/Entrepenius_-_Grade_10_3871ed90.pdf',
        sizeMB: 1.8,
        pages: 108,
      },
    ],
    totalUnits: 7,
    targetMcqs: 90,
    targetCards: 40,
    gamesCount: 2,
    gamesLabel: 'Profit/Loss Game · Venture Match',
    terms: [
      {
        term: 1,
        labelSi: 'පළමු වාරය (Term 1)',
        months: 'Months 1–3',
        units: [
          { id: 'ent_t1_1', title: 'ව්‍යවසායකත්වය (Entrepreneurship)', bookIdx: 0, page: 1 },
          { id: 'ent_t1_2', title: 'ව්‍යවසායකත්වය හා ව්‍යාපාර අතර අන්‍යෝන්ය සම්බන්ධතාව (Entrepreneurship & Business)', bookIdx: 0, page: 25 },
        ],
      },
      {
        term: 2,
        labelSi: 'දෙවන වාරය (Term 2)',
        months: 'Months 4–6',
        units: [
          { id: 'ent_t2_1', title: 'ව්‍යවසායකත්ව ප්‍රතිලාභ (Benefits of Entrepreneurship)', bookIdx: 0, page: 37 },
          { id: 'ent_t2_2', title: 'ව්‍යවසායකත්වය සහ කුඩා පරිමාණ ව්‍යාපාර (Small Scale Businesses)', bookIdx: 0, page: 45 },
          { id: 'ent_t2_3', title: 'ව්‍යාපාර පරිසරය (Business Environment)', bookIdx: 0, page: 59 },
        ],
      },
      {
        term: 3,
        labelSi: 'තෙවන වාරය (Term 3)',
        months: 'Months 7–9',
        units: [
          { id: 'ent_t3_1', title: 'ව්‍යාපාර ආරම්භයට ප්‍රවේශයක් (Starting a Business)', bookIdx: 0, page: 77 },
          { id: 'ent_t3_2', title: 'ව්‍යාපාර අදහස් හා අවස්ථා (Business Ideas & Opportunities)', bookIdx: 0, page: 91 },
        ],
      },
    ],
  },
};

export const SYLLABUS_TOTALS = Object.values(SYLLABUS_TARGETS).reduce(
  (acc, subj) => {
    acc.subjects += 1;
    acc.books += subj.books.length;
    acc.units += subj.totalUnits;
    acc.mcqs += subj.targetMcqs;
    acc.cards += subj.targetCards;
    acc.games += subj.gamesCount;
    return acc;
  },
  { subjects: 0, books: 0, units: 0, mcqs: 0, cards: 0, games: 0 },
);

export function getFlatUnitsForSubject(subjectId) {
  const s = SYLLABUS_TARGETS[subjectId];
  if (!s) return [];
  const out = [];
  for (const t of s.terms) {
    for (const u of t.units) {
      out.push({
        ...u,
        term: t.term,
        termLabelSi: t.labelSi,
        book: s.books[u.bookIdx] || s.books[0],
      });
    }
  }
  return out;
}

export function calculateSubjectReadiness(completedUnits, totalUnits, mcqsDone, targetMcqs) {
  const uRatio = totalUnits > 0 ? Math.min(1, completedUnits / totalUnits) : 0;
  const mRatio = targetMcqs > 0 ? Math.min(1, mcqsDone / targetMcqs) : 0;
  return Math.round((uRatio * 0.55 + mRatio * 0.45) * 100);
}

export function getYearPacingPhase(dayNumber) {
  if (dayNumber <= 90) {
    return {
      day: dayNumber,
      term: 1,
      phase: 1,
      labelEn: 'Term 1 Syllabus',
      labelSi: 'පළමු වාරය (Term 1 · මාස 1–3)',
      targetTerm: 1,
      noteSi: 'පළමු වාරයේ සියලු පාඩම් (ඒකක 56) හා මූලික ප්‍රශ්නාවලි',
    };
  }
  if (dayNumber <= 180) {
    return {
      day: dayNumber,
      term: 2,
      phase: 2,
      labelEn: 'Term 2 Syllabus',
      labelSi: 'දෙවන වාරය (Term 2 · මාස 4–6)',
      targetTerm: 2,
      noteSi: 'දෙවන වාරයේ ඒකක 57, සටහන් හා MCQ පුහුණුව',
    };
  }
  if (dayNumber <= 270) {
    return {
      day: dayNumber,
      term: 3,
      phase: 3,
      labelEn: 'Term 3 Syllabus',
      labelSi: 'තෙවන වාරය (Term 3 · මාස 7–9)',
      targetTerm: 3,
      noteSi: 'තෙවන වාරයේ ඉතිරි ඒකක 49 සම්පූර්ණ කරමු',
    };
  }
  return {
    day: dayNumber,
    term: 0,
    phase: 4,
    labelEn: 'Revision & Past Papers',
    labelSi: 'පුනරීක්ෂණ හා පසුගිය විභාග ප්‍රශ්න (මාස 10–12)',
    targetTerm: 0,
    noteSi: 'සම්පූර්ණ විෂය නිර්දේශය නැවත පුනරීක්ෂණය හා O/L පෙරහුරු',
  };
}

export function build365DayTargets(dayOfYear, catchUpMode = false, subjectProgressMap = {}) {
  const phase = getYearPacingPhase(dayOfYear);
  const subjectIds = Object.keys(SYLLABUS_TARGETS);

  const dailyPlanMinutes = {
    mathematics: 12,
    science: 8,
    english: 6,
    ict: 5,
    sinhala: 5,
    buddhism: 4,
    geography: 4,
    civic: 4,
    agriculture: 4,
    economics: 4,
    entrepreneurship: 4,
  };

  return subjectIds.map((subjectId) => {
    const subj = SYLLABUS_TARGETS[subjectId];
    const flatUnits = getFlatUnitsForSubject(subjectId);
    const prog = subjectProgressMap[subjectId] || { completedUnitIds: [], mcqsDone: 0 };
    const completedSet = new Set(prog.completedUnitIds || []);

    const nextUnit =
      flatUnits.find((u) => !completedSet.has(u.id)) ||
      flatUnits[(dayOfYear - 1) % Math.max(1, flatUnits.length)];

    const baseQuota = Math.max(2, Math.round(subj.targetMcqs / 270));
    const quota = catchUpMode ? Math.ceil(baseQuota * 1.5) : baseQuota;

    let kind = 'quiz';
    let taskLabel = '';
    if (phase.phase === 4) {
      kind = 'quiz';
      taskLabel = `පුනරීක්ෂණ: ${quota * 2} MCQs + පසුගිය ප්‍රශ්න`;
    } else if (dayOfYear % 3 === 1) {
      kind = 'note';
      taskLabel = `සටහන් + හඬ පාඩම (${nextUnit ? nextUnit.title.split('(')[0].trim() : subj.nameSi})`;
    } else if (dayOfYear % 3 === 2) {
      kind = 'flashcard';
      taskLabel = `කාඩ්පත් + ${quota} MCQs`;
    } else {
      kind = 'quiz';
      taskLabel = `${quota} MCQs පුහුණුව`;
    }

    const minutes = Math.round((dailyPlanMinutes[subjectId] || 4) * (catchUpMode ? 1.25 : 1));
    const xpReward = minutes * 6;

    return {
      id: `target_${subjectId}`,
      subjectId,
      subjectNameSi: subj.nameSi,
      subjectNameEn: subj.nameEn,
      languageMode: subj.languageMode,
      accentHex: subj.accentHex,
      lessonTitle: nextUnit ? nextUnit.title : subj.nameSi,
      unitId: nextUnit ? nextUnit.id : '',
      taskLabel,
      kind,
      minutes,
      xpReward,
      dailyMcqQuota: quota,
      completed: false,
    };
  });
}
