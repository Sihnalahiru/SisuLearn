import type { StudyNoteContent } from '../../types';

export interface UnitFlashcard {
  front: string;
  back: string;
}

export interface UnitMcqSeed {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationSi: string;
  subPromptEn?: string;
}

export interface UnitLessonData {
  unitId: string;
  subjectId: string;
  term: 1 | 2 | 3;
  pageRange: string;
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
  flashcards: UnitFlashcard[];
  mcqs: UnitMcqSeed[];
}

export function unitToStudyNote(u: UnitLessonData): StudyNoteContent {
  return {
    id: `note_${u.unitId}`,
    subjectId: u.subjectId,
    titleSi: u.titleSi,
    subtitleEn: `${u.subtitleEn} · Term ${u.term} (${u.pageRange})`,
    languageMode: u.languageMode,
    storyIntro: u.storyIntro,
    keyPoints: u.keyPoints,
    formulas: u.formulas,
    memoryTrick: u.memoryTrick,
    modelAnswerTitle: u.modelAnswerTitle,
    modelAnswerBody: u.modelAnswerBody,
    examTip: u.examTip,
  };
}
