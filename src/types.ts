export type TabId = 'home' | 'subjects' | 'teacher' | 'exam' | 'settings';

export type RankTitle = 'Beginner' | 'Scholar' | 'O/L Champion';

export interface SubjectBook {
  partLabel: string;
  partLabelSi: string;
  fileName: string;
  pdfPath?: string;
  sizeMB: number;
  pages: number;
  chapters: string[];
}

export interface SubjectSyllabusProgress {
  subjectId: string;
  completedUnitIds: string[];
  mcqsDone: number;
  updatedAtMs: number;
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
  unitId?: string;
  taskLabel: string;
  kind: 'lesson' | 'quiz' | 'vocab';
  minutes: number;
  xpReward: number;
  dailyMcqQuota?: number;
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
  questionImage?: string;
  questionImageAltSi?: string;
  explanationImage?: string;
  chosenAnswer: string;
  correctAnswer: string;
  explanationSi: string;
  reviewed: boolean;
  intervalDays: number;
  streakCorrect: number;
  nextReviewAtMs: number;
  createdAtMs: number;
}

export interface QuickQuizQuestion {
  id: string;
  subjectId: string;
  languageMode: 'sinhala' | 'bilingual';
  prompt: string;
  subPromptEn?: string;
  questionImage?: string;
  questionImageAltSi?: string;
  optionImages?: string[];
  explanationImage?: string;
  options: string[];
  correctIndex: number;
  explanationSi: string;
  term?: 1 | 2 | 3;
}

export interface EnglishVocabWord {
  word: string;
  pronunciation: string;
  meaningSi: string;
  exampleEn: string;
}

export interface StudyNoteContent {
  id: string;
  subjectId: string;
  titleSi: string;
  subtitleEn: string;
  languageMode: 'sinhala' | 'bilingual';
  storyIntro: string;
  keyPoints: string[];
  formulas?: string[];
  memoryTrick: string;
  modelAnswerTitle: string;
  modelAnswerBody: string;
  examTip: string;
}

export interface DiagramHotspot {
  id: string;
  x: number;
  y: number;
  labelSi: string;
  labelEn: string;
  explanationSi: string;
  accentHex: string;
}

export interface InteractiveDiagramData {
  id: string;
  subjectId: string;
  titleSi: string;
  subtitleEn: string;
  imageUrl: string;
  aspectClass: string;
  hotspots: DiagramHotspot[];
}

export interface AudioLessonTrack {
  id: string;
  subjectId: string;
  titleSi: string;
  subtitleEn: string;
  voice: string;
  languageMode: 'sinhala' | 'bilingual';
  audioUrl: string;
  durationSec: number;
  transcript: string;
}

export type ExamModeType = 'quick' | 'speed' | 'full' | 'term';

export interface BadgeItem {
  id: string;
  name: string;
  titleSi: string;
  descriptionSi: string;
  icon: string;
  colorHex: string;
  unlocked: boolean;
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
