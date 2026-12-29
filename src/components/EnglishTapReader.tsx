import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Volume2, X } from 'lucide-react';
import { ENGLISH_READER_PASSAGE } from '../data/seedData';

interface GlossaryEntry {
  word: string;
  ipa: string;
  meaningSi: string;
  exampleEn: string;
}

interface EnglishTapReaderProps {
  soundMuted: boolean;
  onAwardXp: (amount: number, label: string) => void;
}

export function EnglishTapReader({ soundMuted, onAwardXp }: EnglishTapReaderProps) {
  const [selectedWord, setSelectedWord] = useState<GlossaryEntry | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const speakWord = (text: string) => {
    if (soundMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = 0.88;
    window.speechSynthesis.speak(u);
  };

  const handleBlankChoice = (id: string, choice: string, correct: string) => {
    setAnswers((prev) => ({ ...prev, [id]: choice }));
    if (choice === correct) {
      onAwardXp(10, 'Grammar Correct!');
    }
  };

  return (
    <div className="space-y-5">
      {/* Tap-to-Translate Passage */}
      <section className="rounded-3xl glass-panel p-5 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium text-violet-600 dark:text-violet-400">
              English Studio · Bilingual Tap-to-Translate (en-GB-SoniaNeural)
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
              {ENGLISH_READER_PASSAGE.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() =>
              speakWord(
                ENGLISH_READER_PASSAGE.paragraphs
                  .map((p) => p.map((w) => w.text).join(' '))
                  .join(' ')
              )
            }
            className="touch-target rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400 flex items-center justify-center px-3 shrink-0 cursor-pointer"
            aria-label="Read passage aloud"
          >
            <Volume2 className="h-5 w-5" />
          </button>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Tap any highlighted word below to open its Sinhala meaning & pronunciation:
        </p>

        <div className="space-y-3 text-base leading-loose text-slate-800 dark:text-slate-100">
          {ENGLISH_READER_PASSAGE.paragraphs.map((para, pIdx) => (
            <p key={pIdx} className="flex flex-wrap gap-x-1.5 gap-y-1">
              {para.map((token, tIdx) => {
                if (!token.key) {
                  return <span key={tIdx}>{token.text}</span>;
                }
                const entry =
                  ENGLISH_READER_PASSAGE.glossary[
                    token.key as keyof typeof ENGLISH_READER_PASSAGE.glossary
                  ];
                return (
                  <button
                    key={tIdx}
                    type="button"
                    onClick={() => {
                      setSelectedWord(entry);
                      speakWord(entry.word);
                    }}
                    className="rounded-lg bg-violet-500/20 text-violet-700 dark:text-violet-200 underline decoration-dotted underline-offset-4 px-1.5 py-0.5 font-medium hover:bg-violet-500/30 cursor-pointer"
                  >
                    {token.text}
                  </button>
                );
              })}
            </p>
          ))}
        </div>
      </section>

      {/* Interactive Workbook Fill-in-the-blanks */}
      <section className="rounded-3xl glass-panel p-5 space-y-4">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Workbook Exercise · Fill in the Blanks
        </h3>

        <div className="space-y-4">
          {ENGLISH_READER_PASSAGE.fillBlanks.map((fb) => {
            const chosen = answers[fb.id];
            const isCorrect = chosen === fb.answer;
            return (
              <div
                key={fb.id}
                className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 p-4 space-y-3"
              >
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {fb.before}{' '}
                  <span className="inline-block min-w-[78px] text-center border-b-2 border-violet-500 font-bold text-violet-600 dark:text-violet-300 px-1">
                    {chosen || '______'}
                  </span>{' '}
                  {fb.after}
                </p>
                <div className="flex flex-wrap gap-2">
                  {fb.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleBlankChoice(fb.id, opt, fb.answer)}
                      className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        chosen === opt
                          ? opt === fb.answer
                            ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                            : 'bg-rose-500 border-rose-400 text-white'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {chosen && (
                  <p
                    className={`text-xs flex items-center gap-1.5 ${
                      isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
                    }`}
                  >
                    {isCorrect && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                    <span>{fb.hintSi}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Word Translation Bottom Sheet Drawer */}
      <AnimatePresence>
        {selectedWord && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setSelectedWord(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-6 pb-8 shadow-2xl"
            >
              <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-4 sm:hidden" />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white capitalize">
                    {selectedWord.word}
                  </h4>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {selectedWord.ipa} · en-GB-SoniaNeural
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedWord(null)}
                  className="touch-target rounded-xl flex items-center justify-center hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-base font-semibold text-violet-600 dark:text-violet-300">
                {selectedWord.meaningSi}
              </p>
              <p className="mt-2 text-xs italic text-slate-600 dark:text-slate-300 leading-relaxed">
                &ldquo;{selectedWord.exampleEn}&rdquo;
              </p>

              <button
                type="button"
                onClick={() => speakWord(selectedWord.word)}
                className="mt-5 min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-sm font-semibold cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
                <span>Hear Pronunciation</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
