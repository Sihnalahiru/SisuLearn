import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarClock, CheckCircle2, Maximize2, MessageCircle, RotateCcw } from 'lucide-react';
import { SPACED_REPETITION_INTERVALS } from '../data/learningContent';
import type { MistakeItem } from '../types';
import { ImageLightbox } from './ImageLightbox';

interface MistakeBankProps {
  mistakes: MistakeItem[];
  onReviewOutcome: (id: string, remembered: boolean) => void;
  onAskTeacher: (subjectId: string, promptText: string) => void;
}

export function MistakeBank({
  mistakes,
  onReviewOutcome,
  onAskTeacher,
}: MistakeBankProps) {
  const now = Date.now();
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    captionSi?: string;
  } | null>(null);
  const dueCount = mistakes.filter((m) => !m.reviewed && m.nextReviewAtMs <= now).length;

  const formatIntervalLabel = (days: number) => {
    if (days >= 30) return '30d';
    if (days >= 7) return '7d';
    if (days >= 3) return '3d';
    return '1d';
  };

  if (mistakes.length === 0) {
    return (
      <section className="rounded-3xl glass-panel p-10 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500/80" />
        <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
          Mistake Bank හිස්ව ඇත
        </h3>
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          ප්‍රශ්නාවලියේ වැරදුණු සෑම ප්‍රශ්නයක්ම ස්වයංක්‍රීයව මෙහි සුරැකී 1d → 3d → 7d → 30d කාල පරතරයන්ගෙන් පුනරීක්ෂණයට නැවත පැමිණේ.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="rounded-2xl glass-panel px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
          <CalendarClock className="h-4 w-4 text-amber-500" />
          <span className="font-medium">
            Spaced Repetition Schedule: 1d → 3d → 7d → 30d
          </span>
        </div>
        <span className="font-mono font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
          {dueCount} due now · {mistakes.length} total
        </span>
      </div>

      <div className="grid gap-4">
        {mistakes.map((item) => {
          const isDue = !item.reviewed && item.nextReviewAtMs <= now;
          const nextDays = Math.max(
            0,
            Math.ceil((item.nextReviewAtMs - now) / (1000 * 60 * 60 * 24))
          );

          return (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl glass-panel p-4 sm:p-5 space-y-3 min-w-0"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] min-w-0">
                <span className="text-slate-500 dark:text-slate-400 font-medium break-words min-w-0">
                  {item.subjectId} · Interval: {formatIntervalLabel(item.intervalDays)} · Streak:{' '}
                  <span className="tabular-nums">{item.streakCorrect}</span>/{SPACED_REPETITION_INTERVALS.length}
                </span>
                <span
                  className={`font-semibold shrink-0 ${
                    item.reviewed
                      ? 'text-emerald-500'
                      : isDue
                        ? 'text-amber-500'
                        : 'text-sky-500'
                  }`}
                >
                  {item.reviewed
                    ? 'Mastered'
                    : isDue
                      ? 'Due Today'
                      : `Next review in ${nextDays}d`}
                </span>
              </div>

              <h4 className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed break-words">
                {item.question}
              </h4>

              {item.questionImage && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: item.questionImage!,
                      alt: item.questionImageAltSi || item.question,
                      captionSi: item.questionImageAltSi || item.question,
                    })
                  }
                  className="group relative w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-[#0F172A] cursor-pointer"
                >
                  <img
                    src={item.questionImage}
                    alt={item.questionImageAltSi || item.question}
                    className="w-full max-h-48 object-contain mx-auto"
                    loading="lazy"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-slate-950/80 text-white px-2 py-1 text-[10px] font-medium">
                    <Maximize2 className="h-3 w-3" />
                    <span>විශාල කරන්න</span>
                  </span>
                </button>
              )}

              <div className="grid sm:grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 px-3 py-2 text-rose-600 dark:text-rose-300 leading-relaxed break-words min-w-0">
                  ඔබේ පිළිතුර: {item.chosenAnswer || 'Unanswered'}
                </div>
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 text-emerald-700 dark:text-emerald-300 font-medium leading-relaxed break-words min-w-0">
                  නිවැරදි පිළිතුර: {item.correctAnswer}
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                {item.explanationSi}
              </p>

              {item.explanationImage && item.explanationImage !== item.questionImage && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: item.explanationImage!,
                      alt: 'පැහැදිලි කිරීමේ රූපය',
                      captionSi: item.explanationSi,
                    })
                  }
                  className="group relative w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-[#0F172A] cursor-pointer"
                >
                  <img
                    src={item.explanationImage}
                    alt="පැහැදිලි කිරීමේ රූපය"
                    className="w-full max-h-40 object-contain mx-auto"
                    loading="lazy"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-slate-950/80 text-white px-2 py-1 text-[10px] font-medium">
                    <Maximize2 className="h-3 w-3" />
                    <span>Zoom</span>
                  </span>
                </button>
              )}

              <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onAskTeacher(item.subjectId, `${item.question} — ${item.explanationSi}`)
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Ask Sinhala Teacher</span>
                </button>

                {!item.reviewed && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onReviewOutcome(item.id, false)}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Repeat (1d)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onReviewOutcome(item.id, true)}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-slate-950 cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>
                        Got It →{' '}
                        {
                          SPACED_REPETITION_INTERVALS[
                            Math.min(
                              SPACED_REPETITION_INTERVALS.length - 1,
                              item.streakCorrect + 1
                            )
                          ]
                        }
                        d
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      <ImageLightbox
        src={lightboxImage?.src ?? null}
        alt={lightboxImage?.alt ?? ''}
        captionSi={lightboxImage?.captionSi}
        onClose={() => setLightboxImage(null)}
      />
    </section>
  );
}
