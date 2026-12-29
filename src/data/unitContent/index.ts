import type { QuickQuizQuestion } from '../../types';
import { MATHEMATICS_UNITS } from './mathematics';
import { SCIENCE_UNITS } from './science';
import { ENGLISH_UNITS } from './english';
import { CORE_HUMANITIES_UNITS } from './coreHumanities';
import { ICT_UNITS } from './bucketIct';
import { GEOGRAPHY_UNITS } from './bucketGeo';
import { CIVIC_UNITS } from './bucketCivic';
import { AGRICULTURE_UNITS } from './bucketAgri';
import { ECON_ENT_UNITS } from './bucketEconEnt';
import { unitToStudyNote, type UnitFlashcard, type UnitLessonData } from './types';

export { unitToStudyNote, type UnitFlashcard, type UnitLessonData };

export const ALL_UNIT_LESSONS: UnitLessonData[] = [
  ...MATHEMATICS_UNITS,
  ...SCIENCE_UNITS,
  ...ENGLISH_UNITS,
  ...CORE_HUMANITIES_UNITS,
  ...ICT_UNITS,
  ...GEOGRAPHY_UNITS,
  ...CIVIC_UNITS,
  ...AGRICULTURE_UNITS,
  ...ECON_ENT_UNITS,
];

export const UNIT_CONTENT_MAP: Record<string, UnitLessonData> = ALL_UNIT_LESSONS.reduce(
  (acc, lesson) => {
    acc[lesson.unitId] = lesson;
    return acc;
  },
  {} as Record<string, UnitLessonData>
);

export function getUnitLesson(unitId?: string | null): UnitLessonData | undefined {
  if (!unitId) return undefined;
  return UNIT_CONTENT_MAP[unitId];
}

export function getUnitLessonsForSubject(subjectId: string): UnitLessonData[] {
  return ALL_UNIT_LESSONS.filter((lesson) => lesson.subjectId === subjectId);
}

export function getUnitMcqsAsQuizQuestions(unitId?: string | null): QuickQuizQuestion[] {
  if (!unitId) return [];
  const lesson = UNIT_CONTENT_MAP[unitId];
  if (!lesson) return [];
  return lesson.mcqs.map((m, idx) => ({
    id: `uq_${lesson.unitId}_${idx + 1}`,
    subjectId: lesson.subjectId,
    languageMode: lesson.languageMode,
    prompt: m.prompt,
    subPromptEn: m.subPromptEn,
    options: [...m.options],
    correctIndex: m.correctIndex,
    explanationSi: m.explanationSi,
    term: lesson.term,
  }));
}

export function getAllUnitMcqsForSubject(subjectId: string): QuickQuizQuestion[] {
  return getUnitLessonsForSubject(subjectId).flatMap((lesson) =>
    getUnitMcqsAsQuizQuestions(lesson.unitId)
  );
}

export function getAllUnitMcqsAsQuizQuestions(): QuickQuizQuestion[] {
  return ALL_UNIT_LESSONS.flatMap((lesson) =>
    getUnitMcqsAsQuizQuestions(lesson.unitId)
  );
}

export function getAllSubjectUnitFlashcards(subjectId: string): Array<UnitFlashcard & { unitId: string; unitTitle: string; term: 1 | 2 | 3 }> {
  return getUnitLessonsForSubject(subjectId).flatMap((lesson) =>
    lesson.flashcards.map((card) => ({
      ...card,
      unitId: lesson.unitId,
      unitTitle: lesson.titleSi,
      term: lesson.term,
    }))
  );
}
