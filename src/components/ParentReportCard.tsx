import { FileDown, MessageCircle } from 'lucide-react';
import { CATALOG_META, SUBJECTS } from '../data/curriculum';
import type { MistakeItem, SubjectSyllabusProgress, UserProgressState } from '../types';
import { getSmartReviewStats } from '../utils/smartReview';

interface ParentReportCardProps {
  profile: UserProgressState;
  subjectProgress: Record<string, SubjectSyllabusProgress>;
  mistakes: MistakeItem[];
}

export function ParentReportCard({
  profile,
  subjectProgress,
  mistakes,
}: ParentReportCardProps) {
  const stats = getSmartReviewStats(subjectProgress, mistakes);
  const totalUnitsDone = SUBJECTS.reduce(
    (sum, s) => sum + (subjectProgress[s.id]?.completedUnitIds?.length || 0),
    0
  );
  const totalMcqsDone = SUBJECTS.reduce(
    (sum, s) => sum + (subjectProgress[s.id]?.mcqsDone || 0),
    0
  );
  const dueMistakes = mistakes.filter((m) => !m.reviewed).length;
  const dateStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(
    new Date()
  );

  const reportText = [
    '📘 *SisuLearn 10 — සතිපතා ප්‍රගති වාර්තාව (Parent Report Card)*',
    `📅 දිනය: ${dateStr}`,
    `👤 ශිෂ්‍යයා: ${profile.displayName}`,
    `🔥 Streak: ${profile.streak} දින · XP: ${profile.xp} (${profile.rank})`,
    `✅ සම්පූර්ණ කළ ඒකක: ${totalUnitsDone}/${CATALOG_META.totalUnits}`,
    `📝 කළ MCQs ගණන: ${totalMcqsDone}`,
    `🎯 ප්‍රශ්නාවලි සාමාන්‍යය: ${profile.quizAvgScore}%`,
    `🧠 Smart Review Retention: ${stats.retentionPct}% (Mastered: ${stats.masteredCount})`,
    `⚠️ නැවත බැලිය යුතු වැරදි: ${dueMistakes}`,
    `📌 වැඩි අවධානයක් අවශ්‍ය විෂයය: ${stats.weakestSubjectId || profile.weakestSubject}`,
  ].join('\n');

  const phoneDigits = (profile.whatsappPhone || '+94712500564').replace(/\D/g, '');
  const waUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(reportText)}`;

  return (
    <section className="rounded-3xl glass-panel p-5 sm:p-6 space-y-4 w-full min-w-0 print:border print:border-slate-300 print:bg-white print:text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white print:text-slate-900">
            Parent Weekly Report Card (PDF / WhatsApp)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            One-tap printable PDF summary or direct WhatsApp share for parents
          </p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 text-xs font-semibold cursor-pointer"
          >
            <FileDown className="h-4 w-4" />
            <span>Save / Print PDF</span>
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 text-xs font-bold"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Share on WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
        <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 p-3.5">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Units Completed</p>
          <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
            {totalUnitsDone}/{CATALOG_META.totalUnits}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 p-3.5">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Quiz Accuracy</p>
          <p className="mt-1 font-display text-lg font-bold text-sky-600 dark:text-sky-400">
            {profile.quizAvgScore}%
          </p>
        </div>
        <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 p-3.5">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Memory Retention</p>
          <p className="mt-1 font-display text-lg font-bold text-emerald-600 dark:text-emerald-400">
            {stats.retentionPct}%
          </p>
        </div>
        <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 p-3.5">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Weak Area</p>
          <p className="mt-1 font-display text-sm font-bold text-rose-500 truncate capitalize">
            {stats.weakestSubjectId || profile.weakestSubject}
          </p>
        </div>
      </div>
    </section>
  );
}
