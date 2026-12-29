import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import {
  calculateSubjectReadiness,
  SYLLABUS_TARGETS,
} from '../data/syllabusTargets';
import type { SubjectSyllabusProgress, UserProgressState } from '../types';

interface ProgressAnalyticsProps {
  profile: UserProgressState;
  subjectProgress?: Record<string, SubjectSyllabusProgress>;
  unlockedBadgesCount: number;
  totalBadgesCount: number;
  onOpenBadges: () => void;
}

const TARGET_MAP = SYLLABUS_TARGETS as Record<
  string,
  { totalUnits: number; targetMcqs: number }
>;

export function ProgressAnalytics({
  profile,
  subjectProgress = {},
  unlockedBadgesCount,
  totalBadgesCount,
  onOpenBadges,
}: ProgressAnalyticsProps) {
  const subjectReadiness = useMemo(() => {
    return SUBJECTS.map((s) => {
      const target = TARGET_MAP[s.id];
      const prog = subjectProgress[s.id];
      const unitsDone = prog?.completedUnitIds?.length || 0;
      const mcqsDone = prog?.mcqsDone || 0;
      const totalUnits = target?.totalUnits || s.chaptersCount;
      const targetMcqs = target?.targetMcqs || 100;
      const score = calculateSubjectReadiness(
        unitsDone,
        totalUnits,
        mcqsDone,
        targetMcqs
      );
      return {
        id: s.id,
        nameEn: s.nameEn,
        nameSi: s.nameSi,
        color: s.accentHex,
        score,
        unitsDone,
        totalUnits,
      };
    });
  }, [subjectProgress]);

  const avgReadiness = Math.round(
    subjectReadiness.reduce((sum, s) => sum + s.score, 0) / subjectReadiness.length
  );

  // SVG Donut ring math
  const r = 42;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (avgReadiness / 100) * circ;

  return (
    <section className="rounded-3xl glass-panel p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-4">
          {/* Lightweight SVG Overall Readiness Ring */}
          <div className="relative h-24 w-24 shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-200 dark:text-slate-800"
              />
              <motion.circle
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circ}
                initial={{ strokeDashoffset: circ }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                {avgReadiness}%
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">Ready</span>
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              O/L Readiness Score (0–100%)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              Across all 11 Grade 10 subjects · Weakest: {profile.weakestSubject}
            </p>
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={onOpenBadges}
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500/15 border border-amber-500/35 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 px-4 py-2 text-xs font-semibold cursor-pointer tabular-nums"
        >
          <Award className="h-4 w-4" />
          <span>
            Badges ({unlockedBadgesCount}/{totalBadgesCount})
          </span>
        </motion.button>
      </div>

      {/* Per-Subject Readiness Bars */}
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
        {subjectReadiness.map((item) => (
          <div key={item.id} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                {item.nameEn}
              </span>
              <span className="font-mono font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                {item.score}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.score}%` }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
