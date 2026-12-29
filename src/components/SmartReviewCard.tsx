import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Brain,
  CheckCircle2,
  Maximize2,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import type {
  MistakeItem,
  QuickQuizQuestion,
  SubjectSyllabusProgress,
} from '../types';
import {
  buildSmartReviewSession,
  getSmartReviewStats,
  type SmartReviewQuestion,
} from '../utils/smartReview';
import { ImageLightbox } from './ImageLightbox';

interface SmartReviewCardProps {
  subjectProgress: Record<string, SubjectSyllabusProgress>;
  mistakes: MistakeItem[];
  onAnswerQuestion: (
    q: QuickQuizQuestion,
    chosenIndex: number,
    isCorrect: boolean,
    clientX: number,
    clientY: number
  ) => void;
}

export function SmartReviewCard({
  subjectProgress,
  mistakes,
  onAnswerQuestion,
}: SmartReviewCardProps) {
  const [refreshTick, setRefreshTick] = useState(0);
  const [open, setOpen] = useState(false);
  const [sessionQs, setSessionQs] = useState<SmartReviewQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);
  const [zoomImg, setZoomImg] = useState<{
    src: string;
    alt: string;
    captionSi?: string;
  } | null>(null);

  const stats = useMemo(
    () => getSmartReviewStats(subjectProgress, mistakes),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [subjectProgress, mistakes, refreshTick]
  );

  const startSession = () => {
    const qs = buildSmartReviewSession(subjectProgress, mistakes, 6);
    setSessionQs(qs);
    setIdx(0);
    setAnswers({});
    setDone(false);
    setOpen(true);
  };

  const closeSession = () => {
    setOpen(false);
    setRefreshTick((t) => t + 1);
  };

  const currentQ = sessionQs[idx] || null;
  const chosenIdx = answers[idx] ?? null;

  const rightCount = sessionQs.reduce(
    (sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0),
    0
  );

  const tagStyle = (tag: SmartReviewQuestion['reasonTag']) => {
    if (tag === 'mistake') return 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30';
    if (tag === 'overdue') return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
    if (tag === 'learned') return 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30';
    return 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30';
  };

  return (
    <>
      <section className="rounded-3xl glass-panel p-4 sm:p-5 border border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-transparent to-violet-500/10 w-full max-w-full min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-w-0">
          <div className="flex items-start gap-3 min-w-0">
            <div className="h-11 w-11 rounded-2xl bg-sky-500/20 text-sky-500 flex items-center justify-center shrink-0">
              <Brain className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug break-words">
                  ස්මාර්ට් පුනරීක්ෂණය (Smart Review)
                </h2>
                {stats.dueNowCount > 0 && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-amber-500/20 text-amber-700 dark:text-amber-300 tabular-nums">
                    {stats.dueNowCount} Due
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                ඔබ දැනට ඉගෙනගත් පාඩම් සහ වැරදුණු ප්‍රශ්න නිතර නිතර මතක් කර දෙන බුද්ධිමත් පුහුණුව.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                <span>
                  Mastered: <strong className="text-emerald-600 dark:text-emerald-400">{stats.masteredCount}</strong>
                </span>
                <span>
                  Retention: <strong className="text-sky-600 dark:text-sky-400">{stats.retentionPct}%</strong>
                </span>
                <span>
                  Studied Subjects: <strong className="text-slate-900 dark:text-white">{stats.studiedSubjectIds.length}/11</strong>
                </span>
                {stats.weakestSubjectId && (
                  <span>
                    Focus: <strong className="text-rose-500 capitalize">{stats.weakestSubjectId}</strong>
                  </span>
                )}
              </div>
            </div>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={startSession}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold px-4 sm:px-5 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>Start Smart Review</span>
          </motion.button>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/75 backdrop-blur-sm sm:p-6"
            onClick={closeSession}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden pb-safe"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 min-w-0">
                  <Brain className="h-5 w-5 text-sky-500 shrink-0" />
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                    Smart Review · Spaced Repetition
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeSession}
                  className="touch-target rounded-xl hover:bg-slate-200/70 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
                  aria-label="Close Smart Review"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {done ? (
                  <div className="text-center py-4 space-y-4">
                    <div className="mx-auto h-14 w-14 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
                      <Trophy className="h-7 w-7" />
                    </div>
                    <div>
                      <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                        {rightCount}/{sessionQs.length}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        නිවැරදි පිළිතුරු ඊළඟ Leitner Box එකට උසස් කර ඇත. වැරදුණු ප්‍රශ්න නැවත ඉක්මනින් අහනු ඇත!
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={startSession}
                        className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-5 text-xs font-semibold cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>Next Smart Round</span>
                      </button>
                      <button
                        type="button"
                        onClick={closeSession}
                        className="min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-5 text-xs font-semibold cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  currentQ && (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                        <span
                          className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${tagStyle(currentQ.reasonTag)}`}
                        >
                          {currentQ.reasonLabelSi}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 font-semibold">
                          Q{idx + 1}/{sessionQs.length} · Box {currentQ.currentBox}
                        </span>
                      </div>

                      <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-sky-500 transition-all duration-300"
                          style={{
                            width: `${Math.round(((idx + 1) / sessionQs.length) * 100)}%`,
                          }}
                        />
                      </div>

                      <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed break-words">
                        {currentQ.prompt}
                      </p>
                      {currentQ.subPromptEn && (
                        <p className="text-xs italic text-violet-600 dark:text-violet-300 leading-relaxed break-words">
                          {currentQ.subPromptEn}
                        </p>
                      )}

                      {currentQ.questionImage && (
                        <button
                          type="button"
                          onClick={() =>
                            setZoomImg({
                              src: currentQ.questionImage!,
                              alt: currentQ.questionImageAltSi || currentQ.prompt,
                              captionSi: currentQ.questionImageAltSi || currentQ.prompt,
                            })
                          }
                          className="relative w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[#0F172A] cursor-pointer"
                        >
                          <img
                            src={currentQ.questionImage}
                            alt={currentQ.questionImageAltSi || currentQ.prompt}
                            className="w-full max-h-48 object-contain mx-auto"
                            loading="lazy"
                          />
                          <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-slate-950/80 text-white px-2 py-1 text-[10px] font-medium">
                            <Maximize2 className="h-3 w-3" />
                            <span>Zoom</span>
                          </span>
                        </button>
                      )}

                      <div className="grid gap-2.5">
                        {currentQ.options.map((opt, optIdx) => {
                          const isSelected = chosenIdx === optIdx;
                          const isRight = optIdx === currentQ.correctIndex;
                          let cls =
                            'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:border-sky-400 text-slate-900 dark:text-slate-100';
                          if (chosenIdx !== null) {
                            if (isRight) {
                              cls =
                                'bg-emerald-500/15 border-emerald-500/60 text-emerald-700 dark:text-emerald-300';
                            } else if (isSelected && !isRight) {
                              cls =
                                'bg-rose-500/15 border-rose-500/60 text-rose-700 dark:text-rose-300';
                            } else {
                              cls =
                                'bg-slate-100/50 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800 opacity-60 text-slate-500';
                            }
                          }
                          return (
                            <motion.button
                              key={`${currentQ.id}_${optIdx}`}
                              type="button"
                              whileTap={chosenIdx === null ? { scale: 0.985 } : undefined}
                              disabled={chosenIdx !== null}
                              onClick={(e) => {
                                if (chosenIdx !== null) return;
                                setAnswers((prev) => ({ ...prev, [idx]: optIdx }));
                                onAnswerQuestion(
                                  currentQ,
                                  optIdx,
                                  isRight,
                                  e.clientX,
                                  e.clientY
                                );
                              }}
                              className={`w-full min-h-[44px] min-w-0 text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-colors flex items-center justify-between gap-2.5 cursor-pointer ${cls}`}
                            >
                              <span className="break-words leading-relaxed min-w-0">{opt}</span>
                              {chosenIdx !== null && isRight && (
                                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                              )}
                              {chosenIdx !== null && isSelected && !isRight && (
                                <AlertCircle className="h-4 w-4 text-rose-500 shrink-0" />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>

                      <AnimatePresence>
                        {chosenIdx !== null && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className={`rounded-xl border p-3.5 space-y-2.5 ${
                              chosenIdx === currentQ.correctIndex
                                ? 'bg-emerald-500/10 border-emerald-500/35'
                                : 'bg-rose-500/10 border-rose-500/35'
                            }`}
                          >
                            <p className="text-xs font-bold text-slate-900 dark:text-white">
                              {chosenIdx === currentQ.correctIndex
                                ? `නිවැරදියි! (+15 XP) · Box ${Math.min(4, currentQ.currentBox + 1)} වෙත උසස් වුණා`
                                : 'වැරදියි · නැවත පුහුණුව සඳහා Box 1 වෙත එකතු වුණා'}
                            </p>
                            <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed break-words">
                              නිවැරදි පිළිතුර:{' '}
                              <strong>{currentQ.options[currentQ.correctIndex]}</strong> —{' '}
                              {currentQ.explanationSi}
                            </p>
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => {
                                  if (idx + 1 >= sessionQs.length) {
                                    setDone(true);
                                    setRefreshTick((t) => t + 1);
                                  } else {
                                    setIdx((i) => i + 1);
                                  }
                                }}
                                className="min-h-[40px] rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-4 text-xs font-semibold cursor-pointer"
                              >
                                {idx + 1 >= sessionQs.length ? 'Finish Round →' : 'Next →'}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  )
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ImageLightbox
        src={zoomImg?.src ?? null}
        alt={zoomImg?.alt ?? ''}
        captionSi={zoomImg?.captionSi}
        onClose={() => setZoomImg(null)}
      />
    </>
  );
}
