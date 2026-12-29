import { useMemo } from 'react';
import { CalendarDays, Sparkles, TrendingUp } from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import { SYLLABUS_TARGETS } from '../data/syllabusTargets';
import type { MistakeItem, SubjectSyllabusProgress } from '../types';
import { loadSmartReviewMap } from '../utils/smartReview';

interface SmartPredictorProps {
  subjectProgress: Record<string, SubjectSyllabusProgress>;
  mistakes: MistakeItem[];
  onStartFocusPractice?: (subjectId: string) => void;
}

const DAYS_SI = [
  'සඳුදා (Mon)',
  'අඟහරුවාදා (Tue)',
  'බදාදා (Wed)',
  'බ්‍රහස්පතින්දා (Thu)',
  'සිකුරාදා (Fri)',
  'සෙනසුරාදා (Sat)',
  'ඉරිදා (Sun)',
];

function predictedGrade(score: number): { grade: string; color: string } {
  if (score >= 75) return { grade: 'A', color: 'text-emerald-500 bg-emerald-500/15' };
  if (score >= 60) return { grade: 'B', color: 'text-sky-500 bg-sky-500/15' };
  if (score >= 45) return { grade: 'C', color: 'text-amber-500 bg-amber-500/15' };
  if (score >= 30) return { grade: 'S', color: 'text-orange-500 bg-orange-500/15' };
  return { grade: 'W', color: 'text-rose-500 bg-rose-500/15' };
}

export function SmartPredictor({
  subjectProgress,
  mistakes,
  onStartFocusPractice,
}: SmartPredictorProps) {
  const analysis = useMemo(() => {
    const reviewEntries = Object.values(loadSmartReviewMap());

    const rows = SUBJECTS.map((s) => {
      const target = (SYLLABUS_TARGETS as Record<string, { totalUnits: number; targetMcqs: number }>)[s.id];
      const prog = subjectProgress[s.id];
      const unitsDone = prog?.completedUnitIds?.length || 0;
      const unitsPct = target?.totalUnits ? Math.min(100, (unitsDone / target.totalUnits) * 100) : 0;

      const sEntries = reviewEntries.filter((e) => e.subjectId === s.id);
      const totalAns = sEntries.reduce((sum, e) => sum + e.seenCount, 0);
      const rightAns = sEntries.reduce((sum, e) => sum + e.correctCount, 0);
      const accuracyPct = totalAns > 0 ? Math.round((rightAns / totalAns) * 100) : null;

      const pendingMistakes = mistakes.filter((m) => !m.reviewed && m.subjectId === s.id).length;

      // Weighted readiness score (prioritizes accuracy when available)
      const score =
        accuracyPct !== null
          ? Math.round(accuracyPct * 0.7 + unitsPct * 0.3)
          : Math.round(unitsPct * 0.8 + (prog?.mcqsDone ? 20 : 12));

      return {
        id: s.id,
        nameSi: s.nameSi,
        nameEn: s.nameEn,
        accentHex: s.accentHex,
        score: Math.max(0, Math.min(100, score)),
        accuracyPct,
        pendingMistakes,
        unitsDone,
      };
    });

    const sortedWeakest = [...rows].sort((a, b) => a.score - b.score);
    const weeklyPlan = DAYS_SI.map((day, i) => ({
      day,
      subject: sortedWeakest[i % sortedWeakest.length],
    }));

    return { rows, weeklyPlan, weakest: sortedWeakest.slice(0, 3) };
  }, [subjectProgress, mistakes]);

  return (
    <section className="rounded-3xl glass-panel p-5 sm:p-6 space-y-5 w-full min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-violet-600 dark:text-violet-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Smart O/L Predictor</span>
          </span>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            විභාග ප්‍රතිඵල පුරෝකථනය සහ සතිපතා 15-min සැලැස්ම
          </h2>
        </div>
      </div>

      {/* Top 3 Weakest Focus Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {analysis.weakest.map((sub) => {
          const g = predictedGrade(sub.score);
          return (
            <div
              key={sub.id}
              className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 p-3.5 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {sub.nameSi}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {sub.score}% ready
                  {sub.pendingMistakes > 0 ? ` · ${sub.pendingMistakes} mistakes` : ''}
                </p>
              </div>
              <span className={`h-9 w-9 rounded-xl font-display text-base font-bold flex items-center justify-center shrink-0 ${g.color}`}>
                {g.grade}
              </span>
            </div>
          );
        })}
      </div>

      {/* Auto-generated Weekly 15-Minute Revision Schedule */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
          <CalendarDays className="h-4 w-4 text-sky-500" />
          <span>Auto Weekly 15-Minute Weak-Topic Plan</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {analysis.weeklyPlan.map((slot) => (
            <button
              key={slot.day}
              type="button"
              onClick={() => onStartFocusPractice?.(slot.subject.id)}
              className="text-left rounded-2xl bg-white/70 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 hover:border-sky-400 p-3 space-y-1 transition-colors cursor-pointer"
            >
              <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                {slot.day} · 15 min
              </p>
              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {slot.subject.nameSi}
              </p>
              <p className="text-[11px] text-sky-600 dark:text-sky-400 inline-flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                <span>Practice MCQs →</span>
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
