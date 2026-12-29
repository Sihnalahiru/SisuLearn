export type TabId = 'home' | 'subjects' | 'teacher' | 'exam' | 'settings';

export type RankTitle = 'Beginner' | 'Scholar' | 'O/L Champion';

export interface SubjectBook {
  partLabel: string;
  partLabelSi: string;
  fileName: string;
  sizeMB: number;
  pages: number;
  chapters: string[];
}

export interface SubjectItem {
  id: string;
  category: 'core' | 'optional';
  nameSi: string;
  nameEn: string;
  languageMode: 'sinhala' | 'bilingual';
  voice: string;
  accentHex: string;
  accentClass: string;
  icon: string;
  descriptionSi: string;
  chaptersCount: number;
  estimatedMinutesPerDay: number;
  dailyGoalLabelSi: string;
  books: SubjectBook[];
}

export interface DailyTargetItem {
  id: string;
  subjectId: string;
  subjectNameSi: string;
  subjectNameEn: string;
  languageMode: 'sinhala' | 'bilingual';
  accentHex: string;
  lessonTitle: string;
  taskLabel: string;
  kind: 'lesson' | 'quiz' | 'vocab';
  minutes: number;
  xpReward: number;
  completed: boolean;
}

export interface BookmarkItem {
  id: string;
  subjectId: string;
  topic: string;
  note?: string;
  pdfFile?: string;
  page?: number;
  createdAtMs: number;
}

export interface MistakeItem {
  id: string;
  subjectId: string;
  question: string;
  chosenAnswer: string;
  correctAnswer: string;
  explanationSi: string;
  reviewed: boolean;
  createdAtMs: number;
}

export interface QuickQuizQuestion {
  id: string;
  subjectId: string;
  languageMode: 'sinhala' | 'bilingual';
  prompt: string;
  subPromptEn?: string;
  options: string[];
  correctIndex: number;
  explanationSi: string;
}

export interface EnglishVocabWord {
  word: string;
  pronunciation: string;
  meaningSi: string;
  exampleEn: string;
}

export interface UserProgressState {
  displayName: string;
  xp: number;
  streak: number;
  longestStreak: number;
  rank: RankTitle;
  examDate: string;
  lastLoginDate: string;
  lastDailyRewardDate: string;
  studyMinutesToday: number;
  completedLessonsCount: number;
  quizAvgScore: number;
  weakestSubject: string;
  theme: 'dark' | 'light';
  soundMuted: boolean;
  whatsappPhone: string;
  dailyReportTime: string;
  reportEnabled: boolean;
  parentPinHash: string;
  catchUpMode: boolean;
  offlineBooks: Record<string, boolean>;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'warning';
}

export interface FloatingXpItem {
  id: string;
  amount: number;
  x: number;
  y: number;
}
