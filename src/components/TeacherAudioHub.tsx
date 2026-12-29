import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookmarkPlus, Headphones, Pause, Play, Volume2 } from 'lucide-react';
import {
  ENGLISH_DAILY_VOCAB,
  TEACHER_PORTRAIT_URL,
  TEACHER_SAMPLE_TOPICS,
} from '../data/curriculum';

interface TeacherAudioHubProps {
  soundMuted: boolean;
  onBookmarkTopic: (subjectId: string, topic: string, note: string) => void;
}

export function TeacherAudioHub({ soundMuted, onBookmarkTopic }: TeacherAudioHubProps) {
  const [selectedId, setSelectedId] = useState(TEACHER_SAMPLE_TOPICS[0].id);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const selected =
    TEACHER_SAMPLE_TOPICS.find((t) => t.id === selectedId) || TEACHER_SAMPLE_TOPICS[0];

  const speakText = (id: string, text: string, lang: 'si-LK' | 'en-GB') => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (playingId === id) {
      setPlayingId(null);
      return;
    }
    setPlayingId(id);
    if (!soundMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = 0.92;
        u.onend = () => setPlayingId(null);
        u.onerror = () => setPlayingId(null);
        window.speechSynthesis.speak(u);
      } catch {
        window.setTimeout(() => setPlayingId(null), 4000);
      }
    } else {
      window.setTimeout(() => setPlayingId(null), 3500);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          AI ගුරුතුමිය · Audio Hub
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          සිංහල විෂයයන්: si-LK-ThiliniNeural (100% සිංහල) · English පමණක්: en-GB-SoniaNeural (Bilingual)
        </p>
      </div>

      {/* Main Studio Split */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-5 relative rounded-3xl overflow-hidden bg-slate-900 min-h-[320px] shadow-lg">
          <img
            src={TEACHER_PORTRAIT_URL}
            alt="Photorealistic Sri Lankan female teacher in studio"
            referrerPolicy="no-referrer"
            className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ${
              playingId === selected.id ? 'scale-[1.03]' : 'teacher-breathe'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
            <p className="text-[11px] font-medium text-sky-300">
              Photorealistic Human Teacher Slot · MP4 Lip-Sync Ready
            </p>
            <h2 className="mt-1 font-display text-xl font-bold">{selected.label}</h2>
            <p className="mt-1.5 text-xs text-slate-200/90 leading-relaxed line-clamp-3">
              {selected.text}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  speakText(
                    selected.id,
                    selected.text,
                    selected.languageMode === 'bilingual' ? 'en-GB' : 'si-LK'
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
              >
                {playingId === selected.id ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Stop Audio</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>පැහැදිලි කිරීම අහන්න</span>
                  </>
                )}
              </motion.button>
              <button
                type="button"
                onClick={() =>
                  onBookmarkTopic(selected.subjectId, selected.label, selected.text)
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm cursor-pointer"
              >
                <BookmarkPlus className="h-3.5 w-3.5" />
                <span>Ask Later</span>
              </button>
            </div>
          </div>
        </section>

        {/* Lesson Audio Tracks */}
        <section className="lg:col-span-7 rounded-3xl glass-panel p-5 lg:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-4 border-b border-slate-200/80 dark:border-slate-700/60">
              <Headphones className="h-4 w-4 text-sky-500" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                අද දිනයේ Audio පාඩම්
              </h3>
            </div>

            <div className="mt-3 divide-y divide-slate-200/70 dark:divide-slate-800/80">
              {TEACHER_SAMPLE_TOPICS.map((item) => {
                const isActive = item.id === selected.id;
                const isPlaying = playingId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left py-3.5 px-3 rounded-xl flex items-start justify-between gap-4 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-sky-500/10'
                        : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {item.label}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                        {item.text}
                      </p>
                      <p className="mt-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {item.voice} ·{' '}
                        {item.languageMode === 'bilingual' ? 'Bilingual' : '100% Sinhala'}
                      </p>
                    </div>
                    <span className="shrink-0 p-2 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-sky-600 dark:text-sky-400">
                      {isPlaying ? (
                        <Volume2 className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
            Ready to connect pre-rendered SadTalker/LivePortrait MP4 loops + Azure Neural TTS (`si-LK-ThiliniNeural` / `en-GB-SoniaNeural`) in Part 2.
          </p>
        </section>
      </div>

      {/* English Daily 5 Vocab Words (Bilingual Mode) */}
      <section className="rounded-3xl glass-panel p-5 lg:p-6">
        <div className="pb-4 border-b border-slate-200/80 dark:border-slate-700/60">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            English Daily 5 Vocabulary · Bilingual Mode
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            en-GB-SoniaNeural pronunciation paired with Sinhala explanations
          </p>
        </div>

        <div className="mt-4 grid sm:grid-cols-2 xl:grid-cols-5 gap-4">
          {ENGLISH_DAILY_VOCAB.map((entry) => (
            <div
              key={entry.word}
              className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {entry.word}
                  </h4>
                  <button
                    type="button"
                    onClick={() => speakText(`vocab_${entry.word}`, entry.word, 'en-GB')}
                    className="p-1.5 rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-400 hover:bg-violet-500/25 shrink-0 cursor-pointer"
                    aria-label={`Pronounce ${entry.word}`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                  {entry.pronunciation}
                </p>
                <p className="mt-2.5 text-xs font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                  {entry.meaningSi}
                </p>
              </div>
              <p className="mt-3 text-[11px] italic text-slate-500 dark:text-slate-400 leading-relaxed">
                &ldquo;{entry.exampleEn}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
