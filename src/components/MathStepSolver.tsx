import { useMemo, useState } from 'react';
import katex from 'katex';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Maximize2,
  RotateCcw,
  X,
} from 'lucide-react';
import imageManifest from '../data/imageManifest.json';
import { MATH_FORMULA_SHEET, MATH_SOLVER_PROBLEMS } from '../data/seedData';
import { ImageLightbox } from './ImageLightbox';

function KatexFormula({ tex, display = true }: { tex: string; display?: boolean }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  return (
    <span
      className={display ? 'block overflow-x-auto max-w-full py-1' : 'inline-block max-w-full overflow-x-auto'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

interface MathStepSolverProps {
  onAwardXp: (amount: number, label: string) => void;
}

export function MathStepSolver({ onAwardXp }: MathStepSolverProps) {
  const [probIdx, setProbIdx] = useState(0);
  const [revealedSteps, setRevealedSteps] = useState(0);
  const [showFormulas, setShowFormulas] = useState(false);
  const [practiceInput, setPracticeInput] = useState('');
  const [practiceResult, setPracticeResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [zoomOpen, setZoomOpen] = useState(false);

  const problem = MATH_SOLVER_PROBLEMS[probIdx];
  const mathAsset = useMemo(
    () => imageManifest.assets.find((a) => a.subjectId === 'mathematics'),
    []
  );

  const switchProblem = (idx: number) => {
    setProbIdx(idx);
    setRevealedSteps(0);
    setPracticeInput('');
    setPracticeResult('idle');
  };

  const checkPractice = (e: React.FormEvent) => {
    e.preventDefault();
    if (practiceInput.trim() === problem.practiceAnswer) {
      setPracticeResult('correct');
      onAwardXp(20, 'Maths Lab Solved!');
    } else {
      setPracticeResult('wrong');
    }
  };

  return (
    <div className="space-y-5 w-full max-w-full overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex gap-1.5 overflow-x-auto max-w-full pb-1">
          {MATH_SOLVER_PROBLEMS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => switchProblem(idx)}
              className={`min-h-[44px] px-3.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                probIdx === idx
                  ? 'bg-sky-500 text-white'
                  : 'bg-white/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              Problem {idx + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowFormulas(true)}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-amber-500/15 border border-amber-500/35 px-3.5 text-xs font-semibold text-amber-700 dark:text-amber-300 cursor-pointer whitespace-nowrap"
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>Formula Sheet</span>
        </button>
      </div>

      {/* Main Problem Card */}
      <section className="rounded-3xl glass-panel p-4 sm:p-6 space-y-5 overflow-hidden">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-sky-600 dark:text-sky-400">
            Mathematics Step-by-Step Solver · KaTeX
          </p>
          <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed break-words">
            {problem.titleSi}
          </h3>
          <div className="mt-3 rounded-2xl bg-slate-100/90 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3.5 sm:p-4 text-center overflow-x-auto max-w-full">
            <KatexFormula tex={problem.latexProblem} />
          </div>

          {mathAsset && (
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="mt-3 relative w-full rounded-2xl overflow-hidden bg-[#0F172A] border border-slate-700/70 hover:border-sky-400 text-left cursor-pointer"
            >
              <img
                src={mathAsset.path}
                alt={mathAsset.captionSi}
                loading="lazy"
                className="w-full h-44 sm:h-52 object-contain"
              />
              <span className="absolute top-2 right-2 h-8 w-8 rounded-lg bg-slate-950/80 text-white flex items-center justify-center">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
              <div className="px-3 py-2 bg-slate-900/95 border-t border-slate-800">
                <p className="text-[11px] text-slate-200 leading-relaxed break-words">
                  {mathAsset.captionSi} · Tap to zoom
                </p>
              </div>
            </button>
          )}
        </div>

        {/* Step-by-step Reveal */}
        <div className="space-y-3">
          {problem.steps.slice(0, revealedSteps).map((step, i) => (
            <motion.div
              key={step.latex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-3.5 sm:p-4 overflow-hidden"
            >
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300 leading-relaxed break-words">
                {step.hintSi}
              </p>
              <div className="mt-1.5 text-slate-900 dark:text-white overflow-x-auto max-w-full">
                <KatexFormula tex={step.latex} />
              </div>
              {i === problem.steps.length - 1 && (
                <div className="mt-1 text-right text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                  Solved!
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5">
          {revealedSteps < problem.steps.length ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setRevealedSteps((s) => s + 1)}
              className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-5 text-sm font-semibold cursor-pointer"
            >
              <span>Next Step ({revealedSteps + 1}/{problem.steps.length})</span>
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          ) : (
            <button
              type="button"
              onClick={() => setRevealedSteps(0)}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 px-4 text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Restart Steps</span>
            </button>
          )}
        </div>

        {/* Red Common Mistakes Alert */}
        <div className="rounded-2xl bg-rose-500/10 border border-rose-500/35 p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-rose-700 dark:text-rose-300">
              සුලභ වැරැද්ද (Common Mistake Alert)
            </h4>
            <p className="mt-1 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
              {problem.commonMistakeSi}
            </p>
          </div>
        </div>
      </section>

      {/* Practice Problem */}
      <section className="rounded-3xl glass-panel p-5 space-y-3">
        <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
          ඔබත් උත්සාහ කරන්න (Practice Problem)
        </h4>
        <div className="rounded-2xl bg-slate-100 dark:bg-slate-950/70 p-3 text-center">
          <KatexFormula tex={problem.practiceLatex} />
        </div>
        <form onSubmit={checkPractice} className="flex gap-2">
          <input
            type="text"
            inputMode="numeric"
            value={practiceInput}
            onChange={(e) => {
              setPracticeInput(e.target.value);
              setPracticeResult('idle');
            }}
            placeholder="Answer (e.g. 5)"
            className="min-h-[44px] flex-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-sky-400"
          />
          <button
            type="submit"
            className="min-h-[44px] rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-5 text-xs cursor-pointer"
          >
            Check
          </button>
        </form>
        {practiceResult === 'correct' && (
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4" />
            නිවැරදියි! (+20 XP) — {problem.practiceExplainSi}
          </p>
        )}
        {practiceResult === 'wrong' && (
          <p className="text-xs font-medium text-rose-500">
            යළි උත්සාහ කරන්න! ඉඟිය: {problem.practiceExplainSi}
          </p>
        )}
      </section>

      {/* Formula Sheet Bottom Sheet Drawer */}
      <AnimatePresence>
        {showFormulas && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setShowFormulas(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-5 pb-8 shadow-2xl"
            >
              <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-4 sm:hidden" />
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Grade 10 Formula Sheet
                </h3>
                <button
                  type="button"
                  onClick={() => setShowFormulas(false)}
                  className="touch-target flex items-center justify-center rounded-xl hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 space-y-3">
                {MATH_FORMULA_SHEET.map((f) => (
                  <div
                    key={f.name}
                    className="rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {f.name}
                    </span>
                    <KatexFormula tex={f.latex} display={false} />
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ImageLightbox
        src={zoomOpen && mathAsset ? mathAsset.path : null}
        alt={mathAsset?.captionSi || 'Geometry Diagram'}
        captionSi={mathAsset?.captionSi}
        onClose={() => setZoomOpen(false)}
      />
    </div>
  );
}
