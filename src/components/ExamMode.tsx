import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, RotateCcw, Trophy } from 'lucide-react';
import { QUICK_QUIZ_BANK } from '../data/curriculum';
import type { MistakeItem, QuickQuizQuestion } from '../types';

interface ExamModeProps {
  mistakes: MistakeItem[];
  onAnswerQuestion: (
    q: QuickQuizQuestion,
    chosenIndex: number,
    isCorrect: boolean,
    clientX: number,
    clientY: number
  ) => void;
  onFinishQuiz: (scorePct: number) => void;
  onMarkMistakeReviewed: (id: string) => void;
}

export function ExamMode({
  mistakes,
  onAnswerQuestion,
  onFinishQuiz,
  onMarkMistakeReviewed,
}: ExamModeProps) {
  const [subTab, setSubTab] = useState<'quiz' | 'mistakes'>('quiz');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = QUICK_QUIZ_BANK[currentIdx];

  const handleSelectOption = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    const ok = idx === currentQ.correctIndex;
    if (ok) setCorrectCount((c) => c + 1);
    onAnswerQuestion(currentQ, idx, ok, e.clientX, e.clientY);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= QUICK_QUIZ_BANK.length) {
      const pct = Math.round((correctCount / QUICK_QUIZ_BANK.length) * 100);
      setFinished(true);
      onFinishQuiz(pct);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const unreviewedCount = mistakes.filter((m) => !m.reviewed).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            විභාග මාදිලිය (Exam Mode)
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            ක්ෂණික ප්‍රශ්නාවලි සහ වැරදි පිළිතුරු බැංකුව (Mistake Bank · Offline Synced)
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 self-start">
          <button
            type="button"
            onClick={() => setSubTab('quiz')}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'quiz'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Quick Quiz ({QUICK_QUIZ_BANK.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('mistakes')}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'mistakes'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Mistake Bank ({unreviewedCount})
          </button>
        </div>
      </div>

      {subTab === 'quiz' ? (
        finished ? (
          <motion.section
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto rounded-3xl glass-panel p-8 text-center"
          >
            <div className="mx-auto h-16 w-16 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
              <Trophy className="h-8 w-8" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
              ප්‍රශ්නාවලිය අවසන්!
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              Score: <strong className="text-slate-900 dark:text-white">{correctCount}/{QUICK_QUIZ_BANK.length}</strong> (
              {Math.round((correctCount / QUICK_QUIZ_BANK.length) * 100)}%)
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              වැරදුණු ප්‍රශ්න ස්වයංක්‍රීයව Mistake Bank වෙත සුරැකුණා.
            </p>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleRestart}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>යළි කරමු (Retry)</span>
            </motion.button>
          </motion.section>
        ) : (
          <section className="max-w-2xl mx-auto rounded-3xl glass-panel p-6 sm:p-8">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span>
                Question {currentIdx + 1} of {QUICK_QUIZ_BANK.length} · {currentQ.subjectId}
              </span>
              <span>
                {currentQ.languageMode === 'bilingual' ? 'Bilingual' : '100% සිංහල'}
              </span>
            </div>

            <div className="mt-3 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-sky-500 transition-all duration-300"
                style={{
                  width: `${Math.round(((currentIdx + 1) / QUICK_QUIZ_BANK.length) * 100)}%`,
                }}
              />
            </div>

            <h2 className="mt-6 font-display text-xl font-bold text-slate-900 dark:text-white leading-snug">
              {currentQ.prompt}
            </h2>
            {currentQ.subPromptEn && (
              <p className="mt-1.5 text-xs italic text-violet-600 dark:text-violet-300">
                {currentQ.subPromptEn}
              </p>
            )}

            <div className="mt-6 grid gap-3">
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedIdx === idx;
                const isRight = idx === currentQ.correctIndex;
                let stateClass =
                  'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/70 hover:border-sky-400 text-slate-900 dark:text-slate-100';
                if (selectedIdx !== null) {
                  if (isRight) {
                    stateClass =
                      'bg-emerald-500/15 border-emerald-500/60 text-emerald-700 dark:text-emerald-300';
                  } else if (isSelected && !isRight) {
                    stateClass =
                      'bg-rose-500/15 border-rose-500/60 text-rose-700 dark:text-rose-300';
                  } else {
                    stateClass =
                      'bg-slate-50/50 dark:bg-slate-800/30 border-slate-200/60 dark:border-slate-800 opacity-60 text-slate-500';
                  }
                }
                return (
                  <motion.button
                    key={option}
                    type="button"
                    whileTap={selectedIdx === null ? { scale: 0.985 } : undefined}
                    onClick={(e) => handleSelectOption(idx, e)}
                    disabled={selectedIdx !== null}
                    className={`w-full text-left rounded-2xl border px-4 py-3.5 text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer ${stateClass}`}
                  >
                    <span>{option}</span>
                    {selectedIdx !== null && isRight && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    )}
                    {selectedIdx !== null && isSelected && !isRight && (
                      <AlertCircle className="h-4 w-4 text-rose-500 shrink-0" />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {selectedIdx !== null && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 rounded-2xl bg-slate-100/90 dark:bg-slate-800/80 p-4"
              >
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  {selectedIdx === currentQ.correctIndex
                    ? 'නිවැරදියි! (+15 XP)'
                    : 'වැරදි පිළිතුරක් — Mistake Bank වෙත එක් කළා'}
                </p>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {currentQ.explanationSi}
                </p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handleNext}
                  className="mt-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  {currentIdx + 1 >= QUICK_QUIZ_BANK.length ? 'Finish Quiz' : 'Next Question'}
                </motion.button>
              </motion.div>
            )}
          </section>
        )
      ) : (
        <section className="rounded-3xl glass-panel p-5 lg:p-6">
          {mistakes.length === 0 ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500/80" />
              <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                Mistake Bank හිස්ව ඇත
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                ප්‍රශ්නාවලි කරන විට වැරදුණු ප්‍රශ්න ස්වයංක්‍රීයව මෙහි පුනරීක්ෂණය සඳහා සුරැකේ.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
              {mistakes.map((m) => (
                <li key={m.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {m.subjectId} · {m.reviewed ? 'Reviewed' : 'Needs Review'}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {m.question}
                    </p>
                    <p className="text-xs text-rose-500">
                      ඔබේ පිළිතුර: {m.chosenAnswer}
                    </p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                      නිවැරදි පිළිතුර: {m.correctAnswer}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                      {m.explanationSi}
                    </p>
                  </div>
                  {!m.reviewed && (
                    <button
                      type="button"
                      onClick={() => onMarkMistakeReviewed(m.id)}
                      className="rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 self-start cursor-pointer"
                    >
                      Mark Reviewed
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
