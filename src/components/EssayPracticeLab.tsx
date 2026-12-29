import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Eye, EyeOff, FileEdit, Save, Volume2 } from 'lucide-react';
import { ESSAY_PROMPTS } from '../data/advancedLearningData';
import { findPreferredVoice } from '../utils/noteAudio';

interface EssayPracticeLabProps {
  soundMuted: boolean;
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}

const STORAGE_KEY = 'sisulearn_essay_drafts_v1';

interface SavedEssayState {
  draft: string;
  checkedIds: string[];
  awarded: boolean;
}

export function EssayPracticeLab({ soundMuted, onAwardXp }: EssayPracticeLabProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [savedMap, setSavedMap] = useState<Record<string, SavedEssayState>>({});
  const [showModel, setShowModel] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setSavedMap(JSON.parse(raw));
    } catch {
      // Ignore
    }
  }, []);

  const prompt = ESSAY_PROMPTS[selectedIdx];
  const state: SavedEssayState = savedMap[prompt.id] || {
    draft: '',
    checkedIds: [],
    awarded: false,
  };

  const persist = (nextMap: Record<string, SavedEssayState>) => {
    setSavedMap(nextMap);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // Ignore
    }
  };

  const updateDraft = (draft: string) => {
    persist({ ...savedMap, [prompt.id]: { ...state, draft } });
  };

  const toggleRubric = (rid: string) => {
    const exists = state.checkedIds.includes(rid);
    const nextIds = exists
      ? state.checkedIds.filter((x) => x !== rid)
      : [...state.checkedIds, rid];
    persist({ ...savedMap, [prompt.id]: { ...state, checkedIds: nextIds } });
  };

  const earnedMarks = prompt.rubric
    .filter((r) => state.checkedIds.includes(r.id))
    .reduce((sum, r) => sum + r.marks, 0);

  const wordCount = state.draft.trim()
    ? state.draft.trim().split(/\s+/).length
    : 0;

  const speakText = (text: string, lang: 'si-LK' | 'en-GB') => {
    if (soundMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\n+/g, '. '));
    u.lang = lang;
    u.rate = 0.94;
    const v = findPreferredVoice(window.speechSynthesis.getVoices(), lang);
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  };

  const handleCompleteGrading = () => {
    if (!state.awarded && earnedMarks > 0) {
      persist({ ...savedMap, [prompt.id]: { ...state, awarded: true } });
      onAwardXp(25, 'Part II Practice Saved!', true);
    }
  };

  return (
    <section className="space-y-4 w-full min-w-0">
      <div className="flex gap-2 overflow-x-auto pb-1 max-w-full">
        {ESSAY_PROMPTS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelectedIdx(idx);
              setShowModel(false);
            }}
            className={`min-h-[42px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              idx === selectedIdx
                ? 'bg-sky-500 text-white'
                : 'bg-white/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {item.subjectLabelSi}
          </button>
        ))}
      </div>

      <div className="rounded-3xl glass-panel p-5 sm:p-6 space-y-5 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-600 dark:text-sky-400">
              <FileEdit className="h-3.5 w-3.5" />
              <span>{prompt.partLabel}</span>
            </span>
            <h2 className="mt-1 font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line break-words">
              {prompt.promptSi}
            </h2>
            {prompt.promptEn && (
              <p className="mt-1 text-xs italic text-violet-600 dark:text-violet-300 leading-relaxed">
                {prompt.promptEn}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() =>
              speakText(prompt.promptSi, prompt.languageMode === 'bilingual' ? 'en-GB' : 'si-LK')
            }
            className="min-h-[40px] px-3 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-300 inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer shrink-0"
          >
            <Volume2 className="h-4 w-4" />
            <span>Read Prompt</span>
          </button>
        </div>

        {/* Writing Area */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            <span>ඔබේ පිළිතුර මෙහි ලියන්න (Your Answer)</span>
            <span>{wordCount} words</span>
          </div>
          <textarea
            value={state.draft}
            onChange={(e) => updateDraft(e.target.value)}
            rows={5}
            placeholder={
              prompt.languageMode === 'bilingual'
                ? 'Type your structured answer or notice here...'
                : 'පියවරෙන් පියවර හෝ ඡේද වශයෙන් ඔබේ පිළිතුර ලියන්න...'
            }
            className="w-full rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 p-3.5 text-sm text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:border-sky-400"
          />
        </div>

        {/* Self-Grading Rubric Checklist */}
        <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white">
              Self-Grading Rubric (ලකුණු පරීක්ෂාව)
            </h3>
            <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {earnedMarks} / {prompt.totalMarks} Marks
            </span>
          </div>

          <div className="space-y-2">
            {prompt.rubric.map((item) => {
              const checked = state.checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleRubric(item.id)}
                  className={`w-full min-h-[44px] text-left rounded-xl border px-3 py-2 flex items-center justify-between gap-3 text-xs cursor-pointer transition-colors ${
                    checked
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                      : 'bg-white/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${checked ? 'text-emerald-500' : 'text-slate-400'}`}
                    />
                    <span className="break-words leading-relaxed">{item.criterionSi}</span>
                  </span>
                  <span className="font-mono font-bold shrink-0 tabular-nums">
                    +{item.marks}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => setShowModel((m) => !m)}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-violet-500/15 border border-violet-500/35 text-violet-700 dark:text-violet-300 px-4 text-xs font-semibold cursor-pointer"
          >
            {showModel ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span>{showModel ? 'Hide Model Answer' : 'Show Model Answer'}</span>
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handleCompleteGrading}
            disabled={state.awarded || earnedMarks === 0}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 px-4 text-xs font-bold cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>{state.awarded ? 'Saved (+25 XP ✓)' : 'Save Self-Score (+25 XP)'}</span>
          </motion.button>
        </div>

        {showModel && (
          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                ආදර්ශ පිළිතුර (Official Model Answer)
              </h4>
              <button
                type="button"
                onClick={() =>
                  speakText(
                    prompt.modelAnswer,
                    prompt.languageMode === 'bilingual' ? 'en-GB' : 'si-LK'
                  )
                }
                className="p-1.5 rounded-lg text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 cursor-pointer"
                aria-label="Read model answer"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
            <pre className="whitespace-pre-wrap break-words font-sans text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
              {prompt.modelAnswer}
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}
