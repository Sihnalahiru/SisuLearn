import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Clock, FileText, RotateCcw, TrendingUp, Trophy } from 'lucide-react';
import { PAST_PAPER_YEARS } from '../data/advancedLearningData';
import { buildTermTestPaper } from '../data/learningContent';
import type { QuickQuizQuestion } from '../types';

interface PastPaperArchiveProps {
  onAnswerQuestion: (
    q: QuickQuizQuestion,
    chosenIndex: number,
    isCorrect: boolean,
    clientX: number,
    clientY: number
  ) => void;
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}

const SCORE_KEY = 'sisulearn_past_paper_scores_v1';

export function PastPaperArchive({ onAnswerQuestion, onAwardXp }: PastPaperArchiveProps) {
  const [scores, setScores] = useState<Record<number, number>>({});
  const [activeYear, setActiveYear] = useState<number | null>(null);
  const [questions, setQuestions] = useState<QuickQuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [qIdx, setQIdx] = useState(0);
  const [done, setDone] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SCORE_KEY);
      if (raw) setScores(JSON.parse(raw));
    } catch {
      // Ignore
    }
  }, []);

  useEffect(() => {
    if (!activeYear || done) return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          finishPaper(answers, questions, activeYear);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeYear, done, answers, questions]);

  const startYear = (year: number) => {
    const paper = buildTermTestPaper({ subjectId: 'all', term: 0, count: 10 });
    setActiveYear(year);
    setQuestions(paper);
    setAnswers({});
    setQIdx(0);
    setDone(false);
    setTimeLeft(15 * 60);
  };

  const finishPaper = (
    ansMap: Record<number, number>,
    qs: QuickQuizQuestion[],
    year: number
  ) => {
    setDone(true);
    const right = qs.reduce((sum, q, i) => sum + (ansMap[i] === q.correctIndex ? 1 : 0), 0);
    const pct = qs.length > 0 ? Math.round((right / qs.length) * 100) : 0;
    const nextScores = { ...scores, [year]: pct };
    setScores(nextScores);
    try {
      window.localStorage.setItem(SCORE_KEY, JSON.stringify(nextScores));
    } catch {
      // Ignore
    }
    onAwardXp(pct >= 70 ? 40 : 20, `${year} Past Paper Complete!`, pct >= 70);
  };

  if (activeYear) {
    const curQ = questions[qIdx];
    const picked = answers[qIdx] ?? null;
    const rightCount = questions.reduce(
      (sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0),
      0
    );

    if (done) {
      const pct = Math.round((rightCount / questions.length) * 100);
      return (
        <section className="rounded-3xl glass-panel p-6 space-y-5 text-center">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
            <Trophy className="h-7 w-7" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {activeYear} Past Paper · {pct}%
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {rightCount}/{questions.length} correct · Marking scheme unlocked below
            </p>
          </div>

          <div className="text-left space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {questions.map((q, i) => {
              const ok = answers[i] === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-3 text-xs space-y-1 ${
                    ok
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'bg-rose-500/10 border-rose-500/30'
                  }`}
                >
                  <p className="font-bold text-slate-900 dark:text-white">
                    Q{i + 1}. {q.prompt}
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-300 font-semibold">
                    Marking Scheme: {q.options[q.correctIndex]}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">{q.explanationSi}</p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => startYear(activeYear)}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-sky-500 text-white px-5 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retry {activeYear}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveYear(null)}
              className="min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-5 text-xs font-semibold cursor-pointer"
            >
              Back to Archive
            </button>
          </div>
        </section>
      );
    }

    return (
      <section className="rounded-3xl glass-panel p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
          <span className="font-bold text-slate-900 dark:text-white">
            {activeYear} O/L Paper · Q{qIdx + 1}/{questions.length}
          </span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400 inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
          </span>
        </div>

        <p className="text-base font-bold text-slate-900 dark:text-white leading-relaxed">
          {curQ.prompt}
        </p>

        <div className="grid gap-2.5">
          {curQ.options.map((opt, optIdx) => {
            const isSel = picked === optIdx;
            const isRight = optIdx === curQ.correctIndex;
            let cls =
              'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:border-sky-400 text-slate-900 dark:text-slate-100';
            if (picked !== null) {
              cls = isRight
                ? 'bg-emerald-500/15 border-emerald-500/60 text-emerald-700 dark:text-emerald-300'
                : isSel
                  ? 'bg-rose-500/15 border-rose-500/60 text-rose-700 dark:text-rose-300'
                  : 'opacity-60 border-slate-200 dark:border-slate-800';
            }
            return (
              <button
                key={`${curQ.id}_${optIdx}`}
                type="button"
                disabled={picked !== null}
                onClick={(e) => {
                  setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
                  onAnswerQuestion(curQ, optIdx, isRight, e.clientX, e.clientY);
                }}
                className={`min-h-[44px] w-full text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-medium flex items-center justify-between gap-2 cursor-pointer ${cls}`}
              >
                <span>{opt}</span>
                {picked !== null && isRight && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                {picked !== null && isSel && !isRight && <AlertCircle className="h-4 w-4 text-rose-500 shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => setActiveYear(null)}
            className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
          >
            Exit Paper
          </button>
          <button
            type="button"
            onClick={() => {
              if (qIdx + 1 >= questions.length) finishPaper(answers, questions, activeYear);
              else setQIdx((i) => i + 1);
            }}
            className="min-h-[42px] rounded-xl bg-sky-500 text-white px-5 text-xs font-bold cursor-pointer"
          >
            {qIdx + 1 >= questions.length ? 'Finish & View Marking Scheme' : 'Next Question →'}
          </button>
        </div>
      </section>
    );
  }

  const orderedYears = [...PAST_PAPER_YEARS].reverse();

  return (
    <section className="space-y-5 w-full min-w-0">
      {/* Year-by-Year Score Trend Chart */}
      <div className="rounded-3xl glass-panel p-5 space-y-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-sky-500" />
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            O/L Past Paper Archive (2018–2025) Score Trend
          </h2>
        </div>
        <div className="h-32 flex items-end justify-between gap-2 pt-3">
          {orderedYears.map((p) => {
            const val = scores[p.year];
            const hPct = val !== undefined ? Math.max(12, val) : 8;
            return (
              <div key={p.year} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <span className="text-[10px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {val !== undefined ? `${val}%` : '—'}
                </span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${hPct}%` }}
                  className={`w-full max-w-[34px] rounded-t-lg ${
                    val === undefined
                      ? 'bg-slate-200 dark:bg-slate-800'
                      : val >= 75
                        ? 'bg-emerald-500'
                        : val >= 50
                          ? 'bg-sky-500'
                          : 'bg-amber-500'
                  }`}
                />
                <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                  {p.year}
                </span>
              </div>
            );
          })}
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          සටහන: සම්පූර්ණ නිල PDF ප්‍රශ්න පත්‍ර `public/past-papers/` වෙත දැමූ පසු සෘජුවම විවෘත කළ හැක. දැනට සෑම වසරකම කාලසීමිත පුහුණු පත්‍රයක් සූදානම්!
        </p>
      </div>

      {/* Year Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {PAST_PAPER_YEARS.map((item) => {
          const prevScore = scores[item.year];
          return (
            <button
              key={item.year}
              type="button"
              onClick={() => startYear(item.year)}
              className="text-left rounded-2xl glass-panel p-4 flex flex-col justify-between gap-3 hover:border-sky-400/60 transition-colors cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-lg font-bold text-sky-600 dark:text-sky-400">
                    {item.year}
                  </span>
                  <FileText className="h-4 w-4 text-slate-400" />
                </div>
                <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white leading-snug">
                  {item.labelSi}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {item.paperFocusSi}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-slate-800 text-[11px] tabular-nums">
                <span className="text-slate-500 dark:text-slate-400">
                  {item.questionCount} MCQs · {item.durationMin}m
                </span>
                <span
                  className={`font-bold ${
                    prevScore !== undefined
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-sky-500'
                  }`}
                >
                  {prevScore !== undefined ? `Best: ${prevScore}%` : 'Start →'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
