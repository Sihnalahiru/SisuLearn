import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mic, MicOff, RotateCcw, Volume2 } from 'lucide-react';
import { VOICE_RECALL_CARDS } from '../data/advancedLearningData';
import { playCorrectSound, playWrongSound } from '../lib/sound';
import { findPreferredVoice } from '../utils/noteAudio';

interface VoiceRecallLabProps {
  soundMuted: boolean;
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionInstance) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function scoreMatch(spoken: string, expected: string, aliases: string[]): number {
  const clean = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').trim();
  const s = clean(spoken);
  if (!s) return 0;
  const candidates = [clean(expected), ...aliases.map(clean)];
  if (candidates.some((c) => s === c || s.includes(c) || c.includes(s))) return 100;
  const sWords = new Set(s.split(/\s+/));
  let best = 0;
  candidates.forEach((c) => {
    const cWords = c.split(/\s+/).filter(Boolean);
    if (!cWords.length) return;
    const hit = cWords.filter((w) => sWords.has(w)).length;
    best = Math.max(best, Math.round((hit / cWords.length) * 100));
  });
  return best;
}

export function VoiceRecallLab({ soundMuted, onAwardXp }: VoiceRecallLabProps) {
  const [idx, setIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [typedFallback, setTypedFallback] = useState('');
  const [matchScore, setMatchScore] = useState<number | null>(null);
  const [micUnsupported, setMicUnsupported] = useState(false);
  const recRef = useRef<SpeechRecognitionInstance | null>(null);

  const card = VOICE_RECALL_CARDS[idx];

  const speakTarget = () => {
    if (soundMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(card.expectedText);
    u.lang = card.lang;
    u.rate = 0.88;
    const v = findPreferredVoice(window.speechSynthesis.getVoices(), card.lang);
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  };

  const evaluate = (spokenText: string) => {
    setTranscript(spokenText);
    const pct = scoreMatch(spokenText, card.expectedText, card.acceptedAliases);
    setMatchScore(pct);
    if (pct >= 80) {
      if (!soundMuted) playCorrectSound();
      onAwardXp(15, 'Great Pronunciation!');
    } else if (!soundMuted) {
      playWrongSound();
    }
  };

  const toggleMic = () => {
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setMicUnsupported(true);
      return;
    }
    try {
      const rec = new Ctor();
      rec.lang = card.lang;
      rec.interimResults = false;
      rec.maxAlternatives = 2;
      rec.onresult = (e) => {
        const text = e.results?.[0]?.[0]?.transcript || '';
        evaluate(text);
      };
      rec.onerror = () => {
        setListening(false);
        setMicUnsupported(true);
      };
      rec.onend = () => setListening(false);
      recRef.current = rec;
      setMatchScore(null);
      setTranscript('');
      setListening(true);
      rec.start();
    } catch {
      setMicUnsupported(true);
      setListening(false);
    }
  };

  const nextCard = () => {
    recRef.current?.stop();
    setListening(false);
    setTranscript('');
    setTypedFallback('');
    setMatchScore(null);
    setIdx((i) => (i + 1) % VOICE_RECALL_CARDS.length);
  };

  return (
    <section className="rounded-3xl glass-panel p-5 sm:p-7 space-y-5 w-full min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold text-violet-600 dark:text-violet-400">
            {card.categorySi} · {card.lang}
          </span>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Voice Q&A · වාචික පුහුණුව
          </h2>
        </div>
        <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
          {idx + 1}/{VOICE_RECALL_CARDS.length}
        </span>
      </div>

      <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 p-5 text-center space-y-3">
        <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed break-words">
          {card.promptSi}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={toggleMic}
            className={`min-h-[56px] px-6 rounded-2xl font-bold text-sm inline-flex items-center gap-2 cursor-pointer transition-colors ${
              listening
                ? 'bg-rose-500 text-white animate-pulse'
                : 'bg-sky-500 hover:bg-sky-400 text-white'
            }`}
          >
            {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            <span>{listening ? 'Listening... (කතා කරන්න)' : 'Tap to Speak Answer'}</span>
          </motion.button>

          <button
            type="button"
            onClick={speakTarget}
            className="min-h-[44px] px-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="h-4 w-4 text-sky-500" />
            <span>Hear Answer</span>
          </button>
        </div>

        {micUnsupported && (
          <p className="text-[11px] text-amber-700 dark:text-amber-300">
            මෙම බ්‍රව්සරයේ මයික් හඬ හඳුනාගැනීම නැත — පහතින් ටයිප් කර පරීක්ෂා කරන්න.
          </p>
        )}

        {/* Typed fallback always available */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            evaluate(typedFallback);
          }}
          className="pt-2 flex gap-2 max-w-md mx-auto"
        >
          <input
            type="text"
            value={typedFallback}
            onChange={(e) => setTypedFallback(e.target.value)}
            placeholder="Or type answer to check..."
            className="flex-1 min-w-0 min-h-[42px] rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 text-xs text-slate-900 dark:text-white"
          />
          <button
            type="submit"
            className="min-h-[42px] px-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold cursor-pointer shrink-0"
          >
            Check
          </button>
        </form>
      </div>

      {matchScore !== null && (
        <div
          className={`rounded-2xl border p-4 space-y-1.5 ${
            matchScore >= 80
              ? 'bg-emerald-500/10 border-emerald-500/35'
              : 'bg-amber-500/10 border-amber-500/35'
          }`}
        >
          <p className="text-xs font-bold flex items-center gap-1.5 text-slate-900 dark:text-white">
            <CheckCircle2
              className={`h-4 w-4 ${matchScore >= 80 ? 'text-emerald-500' : 'text-amber-500'}`}
            />
            <span>
              {matchScore >= 80
                ? `නිවැරදියි! (${matchScore}% match · +15 XP)`
                : `ආසන්නයි (${matchScore}% match) — නැවත උත්සාහ කරන්න`}
            </span>
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            You said: <strong>{transcript || '—'}</strong> · Target:{' '}
            <strong>{card.expectedText}</strong> ({card.meaningSi})
          </p>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={nextCard}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-4 text-xs font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Next Spoken Card →</span>
        </button>
      </div>
    </section>
  );
}
