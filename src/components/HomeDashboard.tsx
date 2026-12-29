import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  CalendarClock,
  Check,
  Clock,
  Flame,
  Plus,
  RefreshCw,
  Trash2,
  Trophy,
} from 'lucide-react';
import {
  DASHBOARD_HERO_URL,
  getRankFromXp,
  SUBJECTS,
  TWELVE_MONTH_MILESTONES,
} from '../data/curriculum';
import type { BookmarkItem, DailyTargetItem, TabId, UserProgressState } from '../types';

interface HomeDashboardProps {
  profile: UserProgressState;
  dailyTargets: DailyTargetItem[];
  bookmarks: BookmarkItem[];
  onToggleTarget: (targetId: string, clientX: number, clientY: number) => void;
  onToggleCatchUp: () => void;
  onAddBookmark: (subjectId: string, topic: string) => void;
  onRemoveBookmark: (id: string) => void;
  onNavigate: (tab: TabId) => void;
  onAskTeacher: (subjectId: string) => void;
}

export function HomeDashboard({
  profile,
  dailyTargets,
  bookmarks,
  onToggleTarget,
  onToggleCatchUp,
  onAddBookmark,
  onRemoveBookmark,
  onNavigate,
  onAskTeacher,
}: HomeDashboardProps) {
  const [newBookmarkTopic, setNewBookmarkTopic] = useState('');
  const [newBookmarkSubject, setNewBookmarkSubject] = useState(SUBJECTS[0].id);

  const rankInfo = useMemo(() => getRankFromXp(profile.xp), [profile.xp]);

  const completedToday = dailyTargets.filter((t) => t.completed).length;
  const totalToday = dailyTargets.length;
  const totalMinutes = dailyTargets.reduce((sum, t) => sum + t.minutes, 0);
  const donePct = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;

  const daysToExam = useMemo(() => {
    const target = new Date(profile.examDate).getTime();
    const diff = target - Date.now();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, [profile.examDate]);

  const nextTarget = dailyTargets.find((t) => !t.completed) || dailyTargets[0];

  const handleAddBookmarkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newBookmarkTopic.trim();
    if (!clean) return;
    onAddBookmark(newBookmarkSubject, clean);
    setNewBookmarkTopic('');
  };

  return (
    <div className="space-y-6">
      {/* Top Hero Card */}
      <section className="relative overflow-hidden rounded-3xl glass-panel shadow-sm">
        <div className="absolute inset-0">
          <img
            src={DASHBOARD_HERO_URL}
            alt="Evening student study desk"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-30 dark:opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/60 dark:from-[#0F172A]/95 dark:via-[#0F172A]/85 dark:to-[#0F172A]/50" />
        </div>

        <div className="relative z-10 p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
              Grade 10 · Sri Lanka G.C.E. O/L Study Plan
            </p>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              ආයුබෝවන් පුතේ!
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              අද දිනයේ විෂයයන් {totalToday}ම ආවරණය වන කෙටි ඉලක්ක සම්පූර්ණ කිරීමට ගතවන්නේ මිනිත්තු{' '}
              <span className="font-semibold tabular-nums text-slate-900 dark:text-white">
                {totalMinutes}
              </span>{' '}
              ක් පමණි.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onNavigate('subjects')}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold px-5 py-2.5 text-sm shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Continue Learning</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
              <button
                type="button"
                onClick={() => onAskTeacher(nextTarget?.subjectId || 'mathematics')}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900/5 hover:bg-slate-900/10 dark:bg-white/10 dark:hover:bg-white/15 text-slate-800 dark:text-slate-100 font-medium px-4 py-2.5 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>ගුරුතුමියගෙන් අහන්න</span>
              </button>
            </div>
          </div>

          {/* Right compact Rank / Progress card */}
          <div className="w-full lg:w-72 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700/60 p-4 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Current Rank
              </span>
              <Trophy className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {rankInfo.rank}
              </span>
              <span className="text-xs font-mono font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                {profile.xp} XP
              </span>
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${rankInfo.progressPercent}%` }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-amber-400"
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              {rankInfo.nextRank
                ? `${rankInfo.xpToNext} XP to reach ${rankInfo.nextRank}`
                : 'Maximum O/L Champion rank unlocked!'}
            </p>
          </div>
        </div>
      </section>

      {/* Full-width 4-KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl glass-panel p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">O/L Countdown</span>
            <CalendarClock className="h-4 w-4 text-sky-500" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {daysToExam} <span className="text-sm font-normal text-slate-500">days</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            Exam: {profile.examDate}
          </div>
        </div>

        <div className="rounded-2xl glass-panel p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">Daily Streak</span>
            <Flame className="h-5 w-5 text-orange-500 fill-orange-500 streak-flame-glow" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {profile.streak} <span className="text-sm font-normal text-slate-500">days</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            Best: {profile.longestStreak} days
          </div>
        </div>

        <div className="rounded-2xl glass-panel p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">Today&apos;s Targets</span>
            <Check className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {completedToday}/{totalToday}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {donePct}% complete
          </div>
        </div>

        <div className="rounded-2xl glass-panel p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">Study Time Today</span>
            <Clock className="h-4 w-4 text-violet-500" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {profile.studyMinutesToday} <span className="text-sm font-normal text-slate-500">min</span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            Goal: 45–60 min/day
          </div>
        </div>
      </section>

      {/* Main Split: All-Subject Daily Target Engine + 12-Month Milestones & Bookmarks */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* All-Subject Daily Targets */}
        <section className="lg:col-span-7 rounded-3xl glass-panel p-5 lg:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-700/60">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                අද දිනයේ සියලු විෂයයන් සඳහා ඉලක්ක
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {totalToday} subjects · ~{totalMinutes} min total · achievable daily micro-tasks
              </p>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={onToggleCatchUp}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                profile.catchUpMode
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{profile.catchUpMode ? 'Catch-Up Active' : 'Catch-Up Mode'}</span>
            </motion.button>
          </div>

          <ul className="mt-3 divide-y divide-slate-200/70 dark:divide-slate-800/80">
            {dailyTargets.map((target) => (
              <li key={target.id} className="py-3 flex items-center gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={(e) => onToggleTarget(target.id, e.clientX, e.clientY)}
                  className={`h-7 w-7 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                    target.completed
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-slate-300 dark:border-slate-600 hover:border-sky-400'
                  }`}
                  aria-label={`Mark ${target.subjectNameEn} complete`}
                >
                  {target.completed && <Check className="h-4 w-4 stroke-[2.5]" />}
                </motion.button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span
                      className={`text-sm font-semibold truncate ${
                        target.completed
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {target.subjectNameSi}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {target.subjectNameEn}
                      {target.languageMode === 'bilingual' ? ' · Bilingual' : ''}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 truncate">
                    {target.taskLabel} · {target.lessonTitle}
                  </p>
                </div>

                <div className="text-right shrink-0 tabular-nums">
                  <div
                    className="text-xs font-semibold"
                    style={{ color: target.completed ? '#10B981' : target.accentHex }}
                  >
                    +{target.xpReward} XP
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {target.minutes} min
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Right column: 12-Month Milestones + Ask Later Bookmarks */}
        <div className="lg:col-span-5 space-y-6">
          {/* 12-Month Milestone Tracker */}
          <section className="rounded-3xl glass-panel p-5 lg:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              මාස 12 O/L සැලැස්ම
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              12-Month Milestone Tracker · Smart reschedule ready
            </p>

            <div className="mt-4 space-y-3.5">
              {TWELVE_MONTH_MILESTONES.map((ms) => (
                <div
                  key={ms.id}
                  className="pb-3.5 border-b last:border-b-0 last:pb-0 border-slate-200/70 dark:border-slate-800/80"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {ms.termLabel} · {ms.monthsLabel}
                    </span>
                    <span
                      className={`tabular-nums font-medium ${
                        ms.status === 'active'
                          ? 'text-sky-600 dark:text-sky-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {ms.status === 'active' ? `${ms.progressPct}%` : 'Upcoming'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-200">
                    {ms.titleSi}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {ms.focusSi}
                  </p>
                  {ms.status === 'active' && (
                    <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-sky-500"
                        style={{ width: `${ms.progressPct}%` }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Ask Later Bookmarks */}
          <section className="rounded-3xl glass-panel p-5 lg:p-6">
            <div className="flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-amber-500" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                පසුව අහන්න (Ask Later)
              </h2>
            </div>

            <form onSubmit={handleAddBookmarkSubmit} className="mt-3 flex flex-col gap-2">
              <div className="flex gap-2">
                <select
                  value={newBookmarkSubject}
                  onChange={(e) => setNewBookmarkSubject(e.target.value)}
                  className="rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-sky-400 max-w-[130px]"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nameEn}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={newBookmarkTopic}
                  onChange={(e) => setNewBookmarkTopic(e.target.value)}
                  placeholder="අමාරු පාඩම් කොටස ලියන්න..."
                  maxLength={160}
                  className="flex-1 min-w-0 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-3 py-2 flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Add bookmark"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </form>

            {bookmarks.length === 0 ? (
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                තවම පසුව අහන්න සුරැකි පාඩම් නැත. ගුරුතුමියගෙන් හෝ පෙළපොතෙන් සුරකින්න.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-slate-200/70 dark:divide-slate-800/80">
                {bookmarks.map((item) => (
                  <li key={item.id} className="py-2.5 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-900 dark:text-white truncate">
                        {item.topic}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                        {item.subjectId}
                        {item.pdfFile ? ` · ${item.pdfFile}` : ''}
                        {item.page ? ` · p.${item.page}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveBookmark(item.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 shrink-0 cursor-pointer"
                      aria-label="Remove bookmark"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
