import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileEdit,
  FileText,
  Flag,
  Flame,
  GraduationCap,
  History,
  Infinity as InfinityIcon,
  Maximize2,
  MessageCircle,
  RotateCcw,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import { buildExamPaper, buildTermTestPaper } from '../data/learningContent';
import type { ExamModeType, MistakeItem, QuickQuizQuestion } from '../types';
import { EssayPracticeLab } from './EssayPracticeLab';
import { GamesArcade } from './GamesArcade';
import { ImageLightbox } from './ImageLightbox';
import { MistakeBank } from './MistakeBank';
import { PastPaperArchive } from './PastPaperArchive';

interface ExamEngineProps {
  mistakes: MistakeItem[];
  soundMuted?: boolean;
  initialSubTab?: 'exam' | 'term' | 'essays' | 'pastpapers' | 'arcade' | 'mistakes';
  initialSubjectId?: string;
  onAnswerQuestion: (
    q: QuickQuizQuestion,
    chosenIndex: number,
    isCorrect: boolean,
    clientX: number,
    clientY: number
  ) => void;
  onFinishQuiz: (scorePct: number, mode: ExamModeType) => void;
  onReviewMistake: (id: string, remembered: boolean) => void;
  onAskTeacher: (subjectId: string, promptText?: string) => void;
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}

const MODE_CONFIG: Record<
  ExamModeType,
  { title: string; titleSi: string; count: number; seconds: number; icon: typeof Zap }
> = {
  quick: {
    title: 'Quick Drill',
    titleSi: 'ක්ෂණික පුහුණුව',
    count: 10,
    seconds: 10 * 60,
    icon: Flame,
  },
  speed: {
    title: '2-Minute Speed Round',
    titleSi: 'මිනිත්තු 2ක වේගවත් වටය',
    count: 5,
    seconds: 2 * 60,
    icon: Zap,
  },
  full: {
    title: 'Full Term Paper',
    titleSi: 'සම්පූර්ණ වාර ප්‍රශ්න පත්‍රය',
    count: 40,
    seconds: 60 * 60,
    icon: FileText,
  },
  term: {
    title: 'Term Test',
    titleSi: 'වාර විභාග පුහුණුව',
    count: 10,
    seconds: 10 * 60,
    icon: GraduationCap,
  },
};

function formatTime(sec: number): string {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function ExamEngine({
  mistakes,
  soundMuted = false,
  initialSubTab,
  initialSubjectId,
  onAnswerQuestion,
  onFinishQuiz,
  onReviewMistake,
  onAskTeacher,
  onAwardXp,
}: ExamEngineProps) {
  const [subTab, setSubTab] = useState<
    'exam' | 'term' | 'essays' | 'pastpapers' | 'arcade' | 'mistakes'
  >(initialSubTab || 'exam');
  const [termSubjectId, setTermSubjectId] = useState<string>(initialSubjectId || 'all');
  const [termFilter, setTermFilter] = useState<0 | 1 | 2 | 3>(0);
  const [termCount, setTermCount] = useState<5 | 10 | 20>(10);
  const [isUnlimited, setIsUnlimited] = useState(false);

  useEffect(() => {
    if (initialSubTab) setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    if (initialSubjectId) setTermSubjectId(initialSubjectId);
  }, [initialSubjectId]);

  const [mode, setMode] = useState<ExamModeType | null>(null);
  const [questions, setQuestions] = useState<QuickQuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [inspectIdx, setInspectIdx] = useState<number | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [questionElapsed, setQuestionElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    captionSi?: string;
  } | null>(null);

  const startExam = (chosenMode: ExamModeType) => {
    const paper = buildExamPaper(chosenMode);
    setIsUnlimited(false);
    setMode(chosenMode);
    setQuestions(paper);
    setAnswers({});
    setFlagged({});
    setInspectIdx(null);
    setCurrentIdx(0);
    setTimeLeft(MODE_CONFIG[chosenMode].seconds);
    setQuestionElapsed(0);
    setFinished(false);
  };

  const startTermTest = (unlimited: boolean) => {
    const paper = buildTermTestPaper({
      subjectId: termSubjectId,
      term: termFilter,
      count: termCount,
    });
    setIsUnlimited(unlimited);
    setMode('term');
    setQuestions(paper);
    setAnswers({});
    setFlagged({});
    setInspectIdx(null);
    setCurrentIdx(0);
    setTimeLeft(unlimited ? 0 : Math.max(5 * 60, paper.length * 60));
    setQuestionElapsed(0);
    setFinished(false);
  };

  const startFullSimulation = () => {
    const paper = buildExamPaper('full');
    setIsUnlimited(false);
    setMode('full');
    setQuestions(paper);
    setAnswers({});
    setFlagged({});
    setInspectIdx(null);
    setCurrentIdx(0);
    setTimeLeft(MODE_CONFIG.full.seconds);
    setQuestionElapsed(0);
    setFinished(false);
  };

  const finishExam = (ansMap: Record<number, number>, qs: QuickQuizQuestion[], activeMode: ExamModeType) => {
    setFinished(true);
    let right = 0;
    qs.forEach((q, idx) => {
      if (ansMap[idx] === q.correctIndex) right++;
    });
    const pct = qs.length > 0 ? Math.round((right / qs.length) * 100) : 0;
    onFinishQuiz(pct, activeMode);
  };

  // Strict countdown timer + per-question pacing tracker (skipped in Unlimited Practice)
  useEffect(() => {
    if (!mode || finished || isUnlimited) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          finishExam(answers, questions, mode);
          return 0;
        }
        return prev - 1;
      });
      setQuestionElapsed((e) => e + 1);
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, finished, isUnlimited, answers, questions]);

  const currentQ = questions[currentIdx];
  const selectedIdx = answers[currentIdx] ?? null;
  const dueMistakes = mistakes.filter((m) => !m.reviewed).length;

  const handleSelectOption = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (selectedIdx !== null || !currentQ) return;
    const nextAnswers = { ...answers, [currentIdx]: idx };
    setAnswers(nextAnswers);
    const ok = idx === currentQ.correctIndex;
    if (!ok) {
      setShakeKey((k) => k + 1);
    }
    onAnswerQuestion(currentQ, idx, ok, e.clientX, e.clientY);
  };

  const handleNext = () => {
    if (!mode) return;
    if (currentIdx + 1 >= questions.length) {
      finishExam(answers, questions, mode);
    } else {
      setCurrentIdx((i) => i + 1);
      setQuestionElapsed(0);
    }
  };

  const resetToLobby = () => {
    setMode(null);
    setFinished(false);
    setIsUnlimited(false);
    setQuestions([]);
    setAnswers({});
    setFlagged({});
    setInspectIdx(null);
  };

  const toggleFlag = (idx: number) => {
    setFlagged((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Traffic Light Results calculation
  const stats = questions.reduce(
    (acc, q, idx) => {
      const a = answers[idx];
      if (a === undefined) acc.unanswered++;
      else if (a === q.correctIndex) acc.correct++;
      else acc.wrong++;
      return acc;
    },
    { correct: 0, wrong: 0, unanswered: 0 }
  );

  // Subject-by-subject breakdown for completed tests
  const subjectBreakdown = Object.entries(
    questions.reduce<Record<string, { total: number; correct: number }>>((acc, q, idx) => {
      const sid = q.subjectId || 'general';
      if (!acc[sid]) acc[sid] = { total: 0, correct: 0 };
      acc[sid].total += 1;
      if (answers[idx] === q.correctIndex) acc[sid].correct += 1;
      return acc;
    }, {})
  )
    .map(([sid, data]) => {
      const meta = SUBJECTS.find((s) => s.id === sid);
      return {
        sid,
        name: meta ? `${meta.nameSi} (${meta.nameEn})` : sid,
        total: data.total,
        correct: data.correct,
        pct: Math.round((data.correct / Math.max(1, data.total)) * 100),
      };
    })
    .sort((a, b) => a.pct - b.pct);

  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const answeredCount = Object.keys(answers).length;
  const isPacingSlow = !isUnlimited && questionElapsed >= 60 && selectedIdx === null;

  return (
    <div className="space-y-6 w-full max-w-full min-w-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 min-w-0">
        <div className="min-w-0">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug break-words">
            විභාග මාදිලිය (Smart Exam Mode)
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed break-words">
            Timed countdown drills, visual image MCQs, pacing alerts & spaced-repetition Mistake Bank
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => {
              resetToLobby();
              setSubTab('exam');
            }}
            className={`min-h-[44px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'exam'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Timed Exams
          </button>
          <button
            type="button"
            onClick={() => {
              resetToLobby();
              setSubTab('term');
            }}
            className={`min-h-[44px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
              subTab === 'term'
                ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Term Test</span>
          </button>
          <button
            type="button"
            onClick={() => {
              resetToLobby();
              setSubTab('essays');
            }}
            className={`min-h-[44px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
              subTab === 'essays'
                ? 'bg-white dark:bg-slate-900 text-violet-600 dark:text-violet-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <FileEdit className="h-3.5 w-3.5" />
            <span>Part II Essays</span>
          </button>
          <button
            type="button"
            onClick={() => {
              resetToLobby();
              setSubTab('pastpapers');
            }}
            className={`min-h-[44px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
              subTab === 'pastpapers'
                ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <History className="h-3.5 w-3.5" />
            <span>Past Papers</span>
          </button>
          <button
            type="button"
            onClick={() => {
              resetToLobby();
              setSubTab('arcade');
            }}
            className={`min-h-[44px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'arcade'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Games Arcade
          </button>
          <button
            type="button"
            onClick={() => {
              resetToLobby();
              setSubTab('mistakes');
            }}
            className={`min-h-[44px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'mistakes'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Mistakes ({dueMistakes})
          </button>
        </div>
      </div>

      {subTab === 'arcade' ? (
        <GamesArcade onAwardXp={onAwardXp} />
      ) : subTab === 'essays' ? (
        <EssayPracticeLab soundMuted={soundMuted} onAwardXp={onAwardXp} />
      ) : subTab === 'pastpapers' ? (
        <PastPaperArchive onAnswerQuestion={onAnswerQuestion} onAwardXp={onAwardXp} />
      ) : subTab === 'mistakes' ? (
        <MistakeBank
          mistakes={mistakes}
          onReviewOutcome={onReviewMistake}
          onAskTeacher={(sid, text) => onAskTeacher(sid, text)}
        />
      ) : !mode && subTab === 'term' ? (
        /* Term Test & Unlimited Practice Lobby */
        <section className="rounded-3xl glass-panel p-5 sm:p-7 space-y-6 w-full min-w-0">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400">
              <GraduationCap className="h-4 w-4" />
              <span>Term Test & Unlimited Practice</span>
            </div>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug break-words">
              වාර විභාග සහ අසීමිත පුහුණුව
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed break-words">
              විෂය හා වාරය (Term 1–3) තෝරා කාලසීමා රහිත අසීමිත පුහුණුවක් හෝ කාලසීමිත වාර විභාගයක් ආරම්භ කරන්න.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Subject Filter */}
            <label className="space-y-1.5 block min-w-0">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Subject (විෂය)
              </span>
              <select
                value={termSubjectId}
                onChange={(e) => setTermSubjectId(e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 px-3 text-xs sm:text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:border-sky-400"
              >
                <option value="all">All 11 Subjects (සියලු විෂයයන්)</option>
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nameSi} ({s.nameEn})
                  </option>
                ))}
              </select>
            </label>

            {/* Term Filter */}
            <div className="space-y-1.5 min-w-0">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Term (වාරය)
              </span>
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                {([0, 1, 2, 3] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTermFilter(t)}
                    className={`min-h-[38px] rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      termFilter === t
                        ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {t === 0 ? 'All' : `T${t}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Batch Size */}
            <div className="space-y-1.5 min-w-0">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Questions per Round
              </span>
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                {([5, 10, 20] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setTermCount(cnt)}
                    className={`min-h-[38px] rounded-lg text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                      termCount === cnt
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {cnt} MCQs
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Three Launch Modes: Unlimited Practice, Timed Term Test & 40-MCQ Full Simulation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => startTermTest(true)}
              className="text-left rounded-2xl border border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500/15 p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer"
            >
              <div>
                <div className="h-11 w-11 rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <InfinityIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                  Unlimited Practice
                </h3>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 mt-0.5">
                  අසීමිත පුහුණුව · කාලසීමා රහිතයි
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                  පිළිතුරු සැඟවී ඇත. සෑම වටයකම ප්‍රශ්න සහ පිළිතුරු Shuffle වේ. අවසානයේ නැවත නැවත පුහුණු වන්න!
                </p>
              </div>
              <span className="inline-flex items-center justify-center min-h-[42px] rounded-xl bg-emerald-500 text-white text-xs font-bold px-4">
                Start Unlimited ({termCount} MCQs) →
              </span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => startTermTest(false)}
              className="text-left rounded-2xl border border-sky-500/35 bg-sky-500/10 hover:bg-sky-500/15 p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer"
            >
              <div>
                <div className="h-11 w-11 rounded-2xl bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                  <Timer className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                  Timed Term Test
                </h3>
                <p className="text-xs font-semibold text-sky-700 dark:text-sky-300 mt-0.5">
                  කාලසීමිත වාර විභාගය · {termCount} min
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                  සැබෑ විභාග කාලසීමාවක් සමඟ Traffic Light Report සහ Mistake Bank එකට ස්වයංක්‍රීයව සුරැකේ.
                </p>
              </div>
              <span className="inline-flex items-center justify-center min-h-[42px] rounded-xl bg-sky-500 text-white text-xs font-bold px-4">
                Start Timed ({termCount} min) →
              </span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={startFullSimulation}
              className="text-left rounded-2xl border border-violet-500/40 bg-violet-500/10 hover:bg-violet-500/15 p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer"
            >
              <div>
                <div className="h-11 w-11 rounded-2xl bg-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                  40-MCQ Full Simulation
                </h3>
                <p className="text-xs font-semibold text-violet-700 dark:text-violet-300 mt-0.5">
                  සියලු විෂයයන් · මිනිත්තු 60 · Flag & Jump
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                  සැබෑ O/L විභාග පත්‍රයක් මෙන් Q1–Q40 Question Palette, Review Flag සහ Subject Performance Report.
                </p>
              </div>
              <span className="inline-flex items-center justify-center min-h-[42px] rounded-xl bg-violet-500 text-white text-xs font-bold px-4">
                Launch 40-MCQ Paper →
              </span>
            </motion.button>
          </div>
        </section>
      ) : !mode ? (
        /* Exam Mode Selector Lobby */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {(['quick', 'speed', 'full'] as ExamModeType[]).map((key) => {
            const cfg = MODE_CONFIG[key];
            const Icon = cfg.icon;
            return (
              <motion.button
                key={key}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => startExam(key)}
                className="text-left rounded-3xl glass-panel p-6 flex flex-col justify-between gap-5 hover:border-sky-400/60 transition-colors cursor-pointer"
              >
                <div>
                  <div className="h-11 w-11 rounded-2xl bg-sky-500/15 text-sky-500 flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {cfg.title}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {cfg.titleSi}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs tabular-nums">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {cfg.count} MCQs
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {Math.round(cfg.seconds / 60)} min
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      ) : finished ? (
        /* Traffic Light Results Report */
        <motion.section
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl glass-panel p-6 sm:p-8 space-y-6"
        >
          <div className="text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
              <Trophy className="h-7 w-7" />
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {isUnlimited
                ? 'Unlimited Practice Complete'
                : `Traffic Light Report · ${MODE_CONFIG[mode].title}`}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              Final Score:{' '}
              <strong className="text-slate-900 dark:text-white">
                {stats.correct}/{questions.length}
              </strong>{' '}
              ({Math.round((stats.correct / questions.length) * 100)}%)
            </p>
          </div>

          {/* Green / Red / Amber Breakdown */}
          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
            <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/35 p-4 text-center">
              <div className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {stats.correct}
              </div>
              <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300 mt-0.5">
                Correct (Green)
              </div>
            </div>
            <div className="rounded-2xl bg-rose-500/15 border border-rose-500/35 p-4 text-center">
              <div className="font-display text-2xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                {stats.wrong}
              </div>
              <div className="text-[11px] font-medium text-rose-700 dark:text-rose-300 mt-0.5">
                Wrong (Red)
              </div>
            </div>
            <div className="rounded-2xl bg-amber-500/15 border border-amber-500/35 p-4 text-center">
              <div className="font-display text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                {stats.unanswered}
              </div>
              <div className="text-[11px] font-medium text-amber-700 dark:text-amber-300 mt-0.5">
                Skipped (Amber)
              </div>
            </div>
          </div>

          {/* Subject-by-Subject Performance Review */}
          {subjectBreakdown.length > 0 && (
            <div className="rounded-2xl bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800 p-4 space-y-3">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                විෂය අනුව කාර්ය සාධනය (Subject Performance Review)
              </p>
              <div className="space-y-2.5">
                {subjectBreakdown.map((row) => {
                  const barColor =
                    row.pct >= 75
                      ? 'bg-emerald-500'
                      : row.pct >= 50
                        ? 'bg-amber-500'
                        : 'bg-rose-500';
                  return (
                    <div key={row.sid} className="space-y-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                          {row.name}
                        </span>
                        <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-white shrink-0">
                          {row.correct}/{row.total} ({row.pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Per-Question Traffic Light Grid (Tap to inspect explanation) */}
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
              Question Map (ප්‍රශ්නයක් මත ඔබා පිළිතුර සහ පැහැදිලි කිරීම බලන්න)
            </p>
            <div className="flex flex-wrap gap-2">
              {questions.map((q, idx) => {
                const a = answers[idx];
                const isSelected = inspectIdx === idx;
                const bg =
                  a === undefined
                    ? 'bg-amber-500 text-slate-950'
                    : a === q.correctIndex
                      ? 'bg-emerald-500 text-white'
                      : 'bg-rose-500 text-white';
                return (
                  <button
                    key={`${q.id}-${idx}`}
                    type="button"
                    onClick={() => setInspectIdx(isSelected ? null : idx)}
                    className={`h-9 w-9 rounded-lg text-xs font-bold tabular-nums flex items-center justify-center cursor-pointer transition-transform ${bg} ${
                      isSelected ? 'ring-2 ring-sky-400 ring-offset-2 ring-offset-slate-950 scale-105' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {inspectIdx !== null && questions[inspectIdx] && (() => {
              const q = questions[inspectIdx];
              const chosen = answers[inspectIdx];
              const isOk = chosen === q.correctIndex;
              return (
                <div className="mt-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">
                      Q{inspectIdx + 1} · {q.subjectId}
                    </span>
                    <span
                      className={`font-semibold ${
                        chosen === undefined
                          ? 'text-amber-500'
                          : isOk
                            ? 'text-emerald-500'
                            : 'text-rose-500'
                      }`}
                    >
                      {chosen === undefined ? 'Skipped' : isOk ? 'Correct' : 'Incorrect'}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed break-words">
                    {q.prompt}
                  </p>
                  {chosen !== undefined && (
                    <p className="text-slate-600 dark:text-slate-300">
                      ඔබගේ පිළිතුර:{' '}
                      <strong className={isOk ? 'text-emerald-500' : 'text-rose-500'}>
                        {q.options[chosen]}
                      </strong>
                    </p>
                  )}
                  <p className="text-slate-700 dark:text-slate-200">
                    නිවැරදි පිළිතුර:{' '}
                    <strong className="text-emerald-500">{q.options[q.correctIndex]}</strong>
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed break-words pt-1 border-t border-slate-200/70 dark:border-slate-800">
                    {q.explanationSi}
                  </p>
                </div>
              );
            })()}
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {mode === 'term' && (
              <button
                type="button"
                onClick={() => startTermTest(isUnlimited)}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
              >
                {isUnlimited ? (
                  <InfinityIcon className="h-4 w-4" />
                ) : (
                  <RotateCcw className="h-4 w-4" />
                )}
                <span>
                  {isUnlimited ? 'Next Shuffled Round →' : 'Retry Term Test'}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={resetToLobby}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{mode === 'term' ? 'Change Filters' : 'Choose Another Mode'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                resetToLobby();
                setSubTab('mistakes');
              }}
              className="min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 px-5 py-2.5 text-sm font-medium cursor-pointer"
            >
              Review Mistake Bank ({dueMistakes})
            </button>
          </div>
        </motion.section>
      ) : (
        /* Active Timed Question Card */
        <motion.section
          key={shakeKey}
          animate={
            selectedIdx !== null && selectedIdx !== currentQ.correctIndex
              ? { x: [0, -8, 8, -5, 5, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.35 }}
          className="max-w-2xl mx-auto w-full min-w-0 rounded-3xl glass-panel p-4 sm:p-8"
        >
          {/* Timer & Pacing Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums min-w-0">
            <span className="text-slate-500 dark:text-slate-400 font-medium break-words min-w-0">
              {isUnlimited ? 'Unlimited Practice' : MODE_CONFIG[mode].title} · Q{currentIdx + 1}/
              {questions.length} · {currentQ.subjectId}
            </span>
            {isUnlimited ? (
              <span className="inline-flex items-center gap-1.5 font-semibold px-2.5 py-1 rounded-lg shrink-0 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <InfinityIcon className="h-3.5 w-3.5" />
                <span>Untimed</span>
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1.5 font-mono font-bold px-2.5 py-1 rounded-lg shrink-0 ${
                  timeLeft <= 30
                    ? 'bg-rose-500/15 text-rose-500'
                    : isPacingSlow
                      ? 'bg-amber-500/15 text-amber-500'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                }`}
              >
                <Timer className="h-3.5 w-3.5" />
                {formatTime(timeLeft)}
              </span>
            )}
          </div>

          {isPacingSlow && (
            <div className="mt-3 rounded-xl bg-amber-500/15 border border-amber-500/30 px-3.5 py-2 text-xs text-amber-700 dark:text-amber-300 leading-relaxed break-words">
              පුතේ, මේ ප්‍රශ්නයට තත්පර {questionElapsed}ක් ගතවුණා. හොඳම අනුමානය තෝරා ඉදිරියට යමු!
            </div>
          )}

          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-sky-500 transition-all duration-300"
              style={{
                width: `${Math.round(((currentIdx + 1) / questions.length) * 100)}%`,
              }}
            />
          </div>

          {/* Question Palette Navigator (Flag & Jump Q1–QN) */}
          <div className="mt-3 rounded-2xl bg-slate-100/70 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800 p-2.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] tabular-nums">
              <span className="text-slate-600 dark:text-slate-300">
                Answered: <strong>{answeredCount}/{questions.length}</strong> · Flagged:{' '}
                <strong className="text-amber-500">{flaggedCount}</strong>
              </span>
              <button
                type="button"
                onClick={() => toggleFlag(currentIdx)}
                className={`min-h-[32px] inline-flex items-center gap-1 rounded-lg px-2.5 text-[11px] font-semibold cursor-pointer transition-colors ${
                  flagged[currentIdx]
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <Flag className="h-3 w-3" />
                <span>{flagged[currentIdx] ? 'Flagged' : 'Mark for Review'}</span>
              </button>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {questions.map((q, idx) => {
                const isCur = idx === currentIdx;
                const isFlg = !!flagged[idx];
                const isAns = answers[idx] !== undefined;
                const cls = isCur
                  ? 'bg-sky-500 text-white ring-2 ring-sky-300/60'
                  : isFlg
                    ? 'bg-amber-500 text-slate-950'
                    : isAns
                      ? 'bg-emerald-500/85 text-white'
                      : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400';
                return (
                  <button
                    key={`${q.id}-nav-${idx}`}
                    type="button"
                    onClick={() => {
                      setCurrentIdx(idx);
                      setQuestionElapsed(0);
                    }}
                    className={`h-7 min-w-[28px] px-1.5 rounded-md text-[11px] font-bold tabular-nums shrink-0 cursor-pointer transition-colors ${cls}`}
                    aria-label={`Jump to question ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <h2 className="mt-5 font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed break-words">
            {currentQ.prompt}
          </h2>
          {currentQ.subPromptEn && (
            <p className="mt-1.5 text-xs italic text-violet-600 dark:text-violet-300 leading-relaxed break-words">
              {currentQ.subPromptEn}
            </p>
          )}

          {/* Optional Visual Question Diagram (Tap-to-Zoom) */}
          {currentQ.questionImage && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: currentQ.questionImage!,
                    alt: currentQ.questionImageAltSi || currentQ.prompt,
                    captionSi: currentQ.questionImageAltSi || currentQ.prompt,
                  })
                }
                className="group relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-[#0F172A] cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-400"
                aria-label="රූපය විශාල කර බලන්න"
              >
                <img
                  src={currentQ.questionImage}
                  alt={currentQ.questionImageAltSi || currentQ.prompt}
                  className="w-full max-h-56 sm:max-h-64 object-contain mx-auto"
                  loading="lazy"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-950/80 text-white px-2.5 py-1.5 text-[11px] font-medium backdrop-blur-sm">
                  <Maximize2 className="h-3 w-3" />
                  <span>විශාල කරන්න</span>
                </span>
              </button>
              {currentQ.questionImageAltSi && (
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed break-words">
                  {currentQ.questionImageAltSi}
                </p>
              )}
            </div>
          )}

          {/* Options Grid (supports optional 2x2 image options) */}
          {currentQ.optionImages && currentQ.optionImages.length === currentQ.options.length ? (
            <div className="mt-5 grid grid-cols-2 gap-3">
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedIdx === idx;
                const isRight = idx === currentQ.correctIndex;
                let cls =
                  'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/70 hover:border-sky-400 text-slate-900 dark:text-slate-100';
                if (selectedIdx !== null) {
                  if (isRight) {
                    cls =
                      'bg-emerald-500/15 border-emerald-500/60 text-emerald-700 dark:text-emerald-300';
                  } else if (isSelected && !isRight) {
                    cls =
                      'bg-rose-500/15 border-rose-500/60 text-rose-700 dark:text-rose-300';
                  } else {
                    cls =
                      'bg-slate-50/40 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800 opacity-60 text-slate-500';
                  }
                }
                return (
                  <motion.button
                    key={option}
                    type="button"
                    whileTap={selectedIdx === null ? { scale: 0.98 } : undefined}
                    onClick={(e) => handleSelectOption(idx, e)}
                    disabled={selectedIdx !== null}
                    className={`min-w-0 rounded-2xl border p-2.5 flex flex-col gap-2 text-left transition-colors cursor-pointer ${cls}`}
                  >
                    <img
                      src={currentQ.optionImages![idx]}
                      alt={option}
                      className="w-full h-24 sm:h-28 rounded-xl object-contain bg-[#0F172A]"
                      loading="lazy"
                    />
                    <div className="flex items-center justify-between gap-1.5 min-w-0">
                      <span className="text-xs font-medium break-words leading-relaxed min-w-0">
                        {option}
                      </span>
                      {selectedIdx !== null && isRight && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      )}
                      {selectedIdx !== null && isSelected && !isRight && (
                        <AlertCircle className="h-4 w-4 text-rose-500 shrink-0" />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <div className="mt-5 grid gap-3">
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedIdx === idx;
                const isRight = idx === currentQ.correctIndex;
                let cls =
                  'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/70 hover:border-sky-400 text-slate-900 dark:text-slate-100';
                if (selectedIdx !== null) {
                  if (isRight) {
                    cls =
                      'bg-emerald-500/15 border-emerald-500/60 text-emerald-700 dark:text-emerald-300';
                  } else if (isSelected && !isRight) {
                    cls =
                      'bg-rose-500/15 border-rose-500/60 text-rose-700 dark:text-rose-300';
                  } else {
                    cls =
                      'bg-slate-50/40 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800 opacity-60 text-slate-500';
                  }
                }
                return (
                  <motion.button
                    key={option}
                    type="button"
                    whileTap={selectedIdx === null ? { scale: 0.985 } : undefined}
                    onClick={(e) => handleSelectOption(idx, e)}
                    disabled={selectedIdx !== null}
                    className={`w-full min-h-[44px] min-w-0 text-left rounded-2xl border px-4 py-3 text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer ${cls}`}
                  >
                    <span className="break-words leading-relaxed min-w-0">{option}</span>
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
          )}

          {/* Slide-up Why It's Wrong / Right Explainer */}
          <AnimatePresence>
            {selectedIdx !== null && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className={`mt-5 rounded-2xl border p-4 ${
                  selectedIdx === currentQ.correctIndex
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-rose-500/10 border-rose-500/30'
                }`}
              >
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {selectedIdx === currentQ.correctIndex
                    ? 'නිවැරදියි! (+15 XP)'
                    : 'ඇයි මේක වැරදිද? (Saved to Mistake Bank)'}
                </p>
                <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed break-words">
                  නිවැරදි පිළිතුර: <strong>{currentQ.options[currentQ.correctIndex]}</strong> —{' '}
                  {currentQ.explanationSi}
                </p>
                {currentQ.explanationImage && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: currentQ.explanationImage!,
                        alt: currentQ.questionImageAltSi || 'පැහැදිලි කිරීමේ රූප සටහන',
                        captionSi: currentQ.explanationSi,
                      })
                    }
                    className="mt-3 group relative w-full rounded-xl overflow-hidden border border-slate-200/70 dark:border-slate-700/70 bg-[#0F172A] cursor-pointer"
                  >
                    <img
                      src={currentQ.explanationImage}
                      alt="පැහැදිලි කිරීමේ රූප සටහන"
                      className="w-full max-h-40 object-contain mx-auto"
                      loading="lazy"
                    />
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-slate-950/80 text-white px-2 py-1 text-[10px] font-medium">
                      <Maximize2 className="h-3 w-3" />
                      <span>Zoom</span>
                    </span>
                  </button>
                )}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onAskTeacher(currentQ.subjectId, `${currentQ.prompt} ${currentQ.explanationSi}`)
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Ask Sinhala Teacher</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    {currentIdx + 1 >= questions.length ? 'Finish & View Report' : 'Next Question'}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-5 pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={resetToLobby}
              className="text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
            >
              Exit Exam
            </button>
            <button
              type="button"
              onClick={() => finishExam(answers, questions, mode)}
              className="text-amber-600 dark:text-amber-400 font-medium hover:underline cursor-pointer"
            >
              Submit Early
            </button>
          </div>
        </motion.section>
      )}

      <ImageLightbox
        src={lightboxImage?.src ?? null}
        alt={lightboxImage?.alt ?? ''}
        captionSi={lightboxImage?.captionSi}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
