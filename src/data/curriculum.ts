import subjectsJson from './subjects.json';
import type {
  DailyTargetItem,
  EnglishVocabWord,
  QuickQuizQuestion,
  RankTitle,
  SubjectItem,
} from '../types';

export const SUBJECTS: SubjectItem[] = subjectsJson.subjects as SubjectItem[];
export const CATALOG_META = {
  totalBooks: subjectsJson.totalBooks,
  totalSizeMB: subjectsJson.totalSizeMB,
  grade: subjectsJson.grade,
};

export const TEACHER_PORTRAIT_URL =
  '/src/assets/images/sinhala_teacher_portrait_1798524267206.jpg';
export const DASHBOARD_HERO_URL =
  '/src/assets/images/dashboard_study_hero_1798524267971.jpg';

export function getRankFromXp(xp: number): {
  rank: RankTitle;
  nextRank: RankTitle | null;
  progressPercent: number;
  xpToNext: number;
} {
  if (xp >= 1500) {
    return { rank: 'O/L Champion', nextRank: null, progressPercent: 100, xpToNext: 0 };
  }
  if (xp >= 500) {
    return {
      rank: 'Scholar',
      nextRank: 'O/L Champion',
      progressPercent: Math.min(100, Math.round(((xp - 500) / 1000) * 100)),
      xpToNext: 1500 - xp,
    };
  }
  return {
    rank: 'Beginner',
    nextRank: 'Scholar',
    progressPercent: Math.min(100, Math.round((xp / 500) * 100)),
    xpToNext: 500 - xp,
  };
}

export interface TermMilestone {
  id: string;
  termLabel: string;
  monthsLabel: string;
  titleSi: string;
  focusSi: string;
  progressPct: number;
  status: 'active' | 'upcoming' | 'completed';
}

export const TWELVE_MONTH_MILESTONES: TermMilestone[] = [
  {
    id: 'term-1',
    termLabel: 'Months 1–3',
    monthsLabel: 'Term 1',
    titleSi: 'මූලික සංකල්ප ශක්තිමත් කිරීම',
    focusSi: 'පළමු වාරයේ සියලුම මූලික පාඩම් (Core + Optional) සහ කෙටි සටහන්',
    progressPct: 48,
    status: 'active',
  },
  {
    id: 'term-2',
    termLabel: 'Months 4–6',
    monthsLabel: 'Term 2',
    titleSi: 'ව්‍යුහගත ප්‍රශ්න සහ ගැඹුරු අධ්‍යයනය',
    focusSi: 'දෙවන වාරයේ පාඩම්, ගණිත අභ්‍යාස සහ ඉංග්‍රීසි වචන මාලාව',
    progressPct: 0,
    status: 'upcoming',
  },
  {
    id: 'term-3',
    termLabel: 'Months 7–9',
    monthsLabel: 'Term 3',
    titleSi: 'විෂය නිර්දේශය අවසන් කිරීම',
    focusSi: 'තෙවන වාරයේ සියලුම ඒකක සහ ආදර්ශ පරීක්ෂණ',
    progressPct: 0,
    status: 'upcoming',
  },
  {
    id: 'revision',
    termLabel: 'Months 10–12',
    monthsLabel: 'Revision & Past Papers',
    titleSi: 'පුනරීක්ෂණ සහ පසුගිය විභාග ප්‍රශ්න පත්‍ර',
    focusSi: 'කාල කළමනාකරණය, Mistake Bank පුනරීක්ෂණය සහ O/L අනුමාන ප්‍රශ්න',
    progressPct: 0,
    status: 'upcoming',
  },
];

export function buildDailyTargets(catchUpMode: boolean): DailyTargetItem[] {
  return SUBJECTS.map((s) => {
    const firstChapter = s.books[0]?.chapters[0] || s.nameSi;
    const isEnglish = s.id === 'english';
    const isMaths = s.id === 'mathematics';
    return {
      id: `target_${s.id}`,
      subjectId: s.id,
      subjectNameSi: s.nameSi,
      subjectNameEn: s.nameEn,
      languageMode: s.languageMode,
      accentHex: s.accentHex,
      lessonTitle: isEnglish
        ? `Unit 1: ${firstChapter} (Reading & Audio)`
        : `${firstChapter} — කුඩා පාඩම`,
      taskLabel: catchUpMode
        ? isEnglish
          ? 'Catch-Up: 3 Core Words + Audio'
          : 'Catch-Up: කෙටි සාරාංශය + ප්‍රශ්න 1ක්'
        : isEnglish
          ? 'Audio reading + 5 vocab words'
          : isMaths
            ? 'කුඩා පාඩම + ගණන් 1ක්'
            : 'කුඩා පාඩම + බහුවරණ 2ක්',
      kind: isEnglish ? 'vocab' : isMaths ? 'lesson' : 'quiz',
      minutes: catchUpMode ? Math.max(2, s.estimatedMinutesPerDay - 2) : s.estimatedMinutesPerDay,
      xpReward: isEnglish ? 20 : isMaths ? 25 : 15,
      completed: false,
    };
  });
}

export const ENGLISH_DAILY_VOCAB: EnglishVocabWord[] = [
  {
    word: 'Perseverance',
    pronunciation: '/ˌpɜː.sɪˈvɪə.rəns/',
    meaningSi: 'නොපසුබට උත්සාහය / දිගටම උත්සාහ කිරීම',
    exampleEn: 'Success in O/L comes from steady daily perseverance.',
  },
  {
    word: 'Comprehend',
    pronunciation: '/ˌkɒm.prɪˈhend/',
    meaningSi: 'හොඳින් තේරුම් ගැනීම',
    exampleEn: 'Read the passage twice to comprehend the main idea.',
  },
  {
    word: 'Consistent',
    pronunciation: '/kənˈsɪs.tənt/',
    meaningSi: 'අඛණ්ඩ / එකසේ පවත්වාගෙන යන',
    exampleEn: 'Consistent short study sessions build strong memory.',
  },
  {
    word: 'Elaborate',
    pronunciation: '/ɪˈlæb.ə.reɪt/',
    meaningSi: 'විස්තරාත්මකව පැහැදිලි කිරීම',
    exampleEn: 'Please elaborate your answer with one clear example.',
  },
  {
    word: 'Achieve',
    pronunciation: '/əˈtʃiːv/',
    meaningSi: 'ළඟා කර ගැනීම / ජය ගැනීම',
    exampleEn: 'You can achieve nine A passes with a calm plan.',
  },
];

export const QUICK_QUIZ_BANK: QuickQuizQuestion[] = [
  {
    id: 'q_maths_1',
    subjectId: 'mathematics',
    languageMode: 'sinhala',
    prompt: 'සමචතුරස්‍රයක පැත්තක දිග 7 cm නම්, එහි පරිමිතිය (Perimeter) කීයද?',
    options: ['14 cm', '28 cm', '49 cm', '21 cm'],
    correctIndex: 1,
    explanationSi: 'සමචතුරස්‍රයක පැති 4ම සමාන වේ. පරිමිතිය = 4 × 7 cm = 28 cm.',
  },
  {
    id: 'q_science_1',
    subjectId: 'science',
    languageMode: 'sinhala',
    prompt: 'ප්‍රෝටීන තැනීමට මූලික වන රසායනික ඒකකය (Monomer) කුමක්ද?',
    options: ['ග්ලූකෝස්', 'ඇමයිනෝ අම්ල (Amino Acids)', 'මේද අම්ල', 'නියුක්ලියෝටයිඩ'],
    correctIndex: 1,
    explanationSi: 'ඇමයිනෝ අම්ල එකතු වී පෙප්ටයිඩ බන්ධන හරහා ප්‍රෝටීන සෑදේ.',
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
    prompt: 'පෘථිවියේ පිටතම ඝන ස්තරය හඳුන්වන්නේ කුමන නමින්ද?',
    options: ['ප්‍රාවරණය (Mantle)', 'කබොල (Crust)', 'පිටත හරය', 'අභ්‍යන්තර හරය'],
    correctIndex: 1,
    explanationSi: 'අප ජීවත් වන පෘථිවියේ පිටතම ඝන ස්තරය කබොල (Crust) ලෙස හැඳින්වේ.',
  },
];

export const TEACHER_SAMPLE_TOPICS = [
  {
    id: 't_binary',
    subjectId: 'ict',
    label: 'ද්විමය සංඛ්‍යා (Binary)',
    voice: 'si-LK-ThiliniNeural',
    languageMode: 'sinhala' as const,
    text: 'ආයුබෝවන් පුතේ! ද්විමය සංඛ්‍යා (Binary) කියන්නේ 0 සහ 1 කියන ඉලක්කම් දෙක විතරක් පාවිච්චි කරන සංඛ්‍යා පද්ධතියක්. පරිගණකයේ සෑම දත්තයක්ම ගබඩා වෙන්නේ මේ ආකාරයෙන්.',
  },
  {
    id: 't_perimeter',
    subjectId: 'mathematics',
    label: 'පරිමිතිය (Perimeter)',
    voice: 'si-LK-ThiliniNeural',
    languageMode: 'sinhala' as const,
    text: 'පුතේ, ඕනෑම රූපයක පරිමිතිය හොයන්න එහි සියලුම පිටත පැතිවල දිග එකතු කරන්න. උදාහරණයක් ලෙස සමචතුරස්‍රයක පැත්තක් 7 cm නම්, පරිමිතිය 4 ගුණ කිරීම 7 = 28 cm වෙනවා.',
  },
  {
    id: 't_science',
    subjectId: 'science',
    label: 'ප්‍රභාසංශ්ලේෂණය',
    voice: 'si-LK-ThiliniNeural',
    languageMode: 'sinhala' as const,
    text: 'හරිත ශාක හිරු එළිය, ජලය සහ කාබන් ඩයොක්සයිඩ් (Carbon Dioxide) යොදාගෙන තමන්ගේම ආහාර සාදා ගන්නා ක්‍රියාවලියට ප්‍රභාසංශ්ලේෂණය (Photosynthesis) කියලා කියනවා.',
  },
  {
    id: 't_english',
    subjectId: 'english',
    label: 'English Vocab (Bilingual)',
    voice: 'en-GB-SoniaNeural',
    languageMode: 'bilingual' as const,
    text: 'Perseverance means continuing to try even when something is difficult. සිංහලෙන් එයට කියන්නේ නොපසුබට උත්සාහය කියලා. Repeat after me: Per-se-ver-ance.',
  },
];
