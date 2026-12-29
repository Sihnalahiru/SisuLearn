import {
  getUnifiedQuestionPool,
  shuffleQuestionOptions,
} from '../data/learningContent';
import type {
  MistakeItem,
  QuickQuizQuestion,
  SubjectSyllabusProgress,
} from '../types';

export interface SmartReviewEntry {
  questionId: string;
  basePrompt: string;
  subjectId: string;
  seenCount: number;
  correctCount: number;
  wrongCount: number;
  box: 1 | 2 | 3 | 4; // Leitner spaced-repetition box
  lastAnsweredAt: number;
  nextReviewAt: number;
}

export type SmartReasonTag = 'mistake' | 'overdue' | 'learned' | 'starter';

export interface SmartReviewQuestion extends QuickQuizQuestion {
  reasonTag: SmartReasonTag;
  reasonLabelSi: string;
  currentBox: 1 | 2 | 3 | 4;
}

export interface SmartReviewStats {
  studiedSubjectIds: string[];
  dueNowCount: number;
  masteredCount: number;
  totalTracked: number;
  retentionPct: number;
  weakestSubjectId: string | null;
}

const STORAGE_KEY = 'sisulearn_smart_review_v1';

// Leitner review intervals (Box 1 = immediate / 5 min, Box 2 = 1d, Box 3 = 3d, Box 4 = 7d)
const BOX_INTERVAL_MS: Record<1 | 2 | 3 | 4, number> = {
  1: 5 * 60 * 1000,
  2: 24 * 60 * 60 * 1000,
  3: 3 * 24 * 60 * 60 * 1000,
  4: 7 * 24 * 60 * 60 * 1000,
};

function normalizePromptKey(prompt: string): string {
  return prompt.trim().toLowerCase().slice(0, 180);
}

export function loadSmartReviewMap(): Record<string, SmartReviewEntry> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveSmartReviewMap(map: Record<string, SmartReviewEntry>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota issues
  }
}

export function clearSmartReviewMap(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function recordSmartAnswer(
  q: QuickQuizQuestion,
  isCorrect: boolean
): SmartReviewEntry {
  const map = loadSmartReviewMap();
  const key = normalizePromptKey(q.prompt);
  const now = Date.now();
  const existing = map[key];

  const prevBox: 1 | 2 | 3 | 4 = existing?.box ?? 1;
  const nextBox: 1 | 2 | 3 | 4 = isCorrect
    ? (Math.min(4, prevBox + 1) as 1 | 2 | 3 | 4)
    : 1;

  const entry: SmartReviewEntry = {
    questionId: existing?.questionId || q.id,
    basePrompt: q.prompt,
    subjectId: q.subjectId,
    seenCount: (existing?.seenCount || 0) + 1,
    correctCount: (existing?.correctCount || 0) + (isCorrect ? 1 : 0),
    wrongCount: (existing?.wrongCount || 0) + (isCorrect ? 0 : 1),
    box: nextBox,
    lastAnsweredAt: now,
    nextReviewAt: now + (isCorrect ? BOX_INTERVAL_MS[nextBox] : 0),
  };

  map[key] = entry;
  saveSmartReviewMap(map);
  return entry;
}

export function getSmartReviewStats(
  subjectProgress: Record<string, SubjectSyllabusProgress>,
  mistakes: MistakeItem[]
): SmartReviewStats {
  const map = loadSmartReviewMap();
  const entries = Object.values(map);
  const now = Date.now();

  const studiedSet = new Set<string>();
  Object.entries(subjectProgress).forEach(([sid, prog]) => {
    if ((prog?.completedUnitIds?.length || 0) > 0 || (prog?.mcqsDone || 0) > 0) {
      studiedSet.add(sid);
    }
  });
  entries.forEach((e) => studiedSet.add(e.subjectId));

  const dueMistakesCount = mistakes.filter((m) => !m.reviewed).length;
  const overdueEntries = entries.filter((e) => e.nextReviewAt <= now).length;
  const masteredCount = entries.filter(
    (e) => e.box >= 3 && e.correctCount / Math.max(1, e.seenCount) >= 0.7
  ).length;

  let totalAttempts = 0;
  let totalCorrect = 0;
  const bySubject: Record<string, { ok: number; total: number }> = {};
  entries.forEach((e) => {
    totalAttempts += e.seenCount;
    totalCorrect += e.correctCount;
    if (!bySubject[e.subjectId]) bySubject[e.subjectId] = { ok: 0, total: 0 };
    bySubject[e.subjectId].ok += e.correctCount;
    bySubject[e.subjectId].total += e.seenCount;
  });

  let weakestSubjectId: string | null = null;
  let lowestAcc = 2;
  Object.entries(bySubject).forEach(([sid, stat]) => {
    if (stat.total >= 1) {
      const acc = stat.ok / stat.total;
      if (acc < lowestAcc) {
        lowestAcc = acc;
        weakestSubjectId = sid;
      }
    }
  });

  return {
    studiedSubjectIds: Array.from(studiedSet),
    dueNowCount: Math.max(dueMistakesCount, overdueEntries),
    masteredCount,
    totalTracked: entries.length,
    retentionPct:
      totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0,
    weakestSubjectId,
  };
}

function shuffleArray<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function buildSmartReviewSession(
  subjectProgress: Record<string, SubjectSyllabusProgress>,
  mistakes: MistakeItem[],
  count = 6
): SmartReviewQuestion[] {
  const pool = getUnifiedQuestionPool();
  const map = loadSmartReviewMap();
  const now = Date.now();

  const studiedSubjectIds = new Set<string>();
  Object.entries(subjectProgress).forEach(([sid, prog]) => {
    if ((prog?.completedUnitIds?.length || 0) > 0 || (prog?.mcqsDone || 0) > 0) {
      studiedSubjectIds.add(sid);
    }
  });
  Object.values(map).forEach((e) => studiedSubjectIds.add(e.subjectId));

  const mistakePrompts = new Set(
    mistakes.filter((m) => !m.reviewed).map((m) => normalizePromptKey(m.question))
  );

  const p1Mistake: SmartReviewQuestion[] = [];
  const p2Overdue: SmartReviewQuestion[] = [];
  const p3Learned: SmartReviewQuestion[] = [];
  const p4Starter: SmartReviewQuestion[] = [];

  pool.forEach((baseQ) => {
    const key = normalizePromptKey(baseQ.prompt);
    const entry = map[key];
    const currentBox: 1 | 2 | 3 | 4 = entry?.box ?? 1;

    if (mistakePrompts.has(key) || (entry && entry.wrongCount > 0 && entry.box === 1)) {
      p1Mistake.push({
        ...shuffleQuestionOptions(baseQ),
        id: `${baseQ.id}_sr_${Date.now()}`,
        reasonTag: 'mistake',
        reasonLabelSi: 'වැරදුණු ප්‍රශ්නය · නැවත පුහුණු වන්න',
        currentBox,
      });
    } else if (entry && entry.nextReviewAt <= now) {
      p2Overdue.push({
        ...shuffleQuestionOptions(baseQ),
        id: `${baseQ.id}_sr_${Date.now()}`,
        reasonTag: 'overdue',
        reasonLabelSi: `Box ${currentBox} · මතකය අලුත් කරමු`,
        currentBox,
      });
    } else if (studiedSubjectIds.has(baseQ.subjectId) || entry) {
      p3Learned.push({
        ...shuffleQuestionOptions(baseQ),
        id: `${baseQ.id}_sr_${Date.now()}`,
        reasonTag: 'learned',
        reasonLabelSi: 'ඔබ ඉගෙනගත් විෂයයකින්',
        currentBox,
      });
    } else {
      p4Starter.push({
        ...shuffleQuestionOptions(baseQ),
        id: `${baseQ.id}_sr_${Date.now()}`,
        reasonTag: 'starter',
        reasonLabelSi: 'පුනරීක්ෂණ ආරම්භක ප්‍රශ්නය',
        currentBox: 1,
      });
    }
  });

  const ordered = [
    ...shuffleArray(p1Mistake),
    ...shuffleArray(p2Overdue),
    ...shuffleArray(p3Learned),
    ...shuffleArray(p4Starter),
  ];

  // Guarantee no duplicate prompts inside one session
  const seen = new Set<string>();
  const picked: SmartReviewQuestion[] = [];
  for (const q of ordered) {
    const k = normalizePromptKey(q.prompt);
    if (seen.has(k)) continue;
    seen.add(k);
    picked.push(q);
    if (picked.length >= count) break;
  }
  return picked;
}
