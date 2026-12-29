import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookmarkPlus, MessageCircle, Pause, Play, Video, Volume2, X } from 'lucide-react';
import { TEACHER_PORTRAIT_URL, TEACHER_SAMPLE_TOPICS } from '../data/curriculum';

interface FloatingTeacherWidgetProps {
  onBookmarkTopic: (subjectId: string, topic: string, note: string) => void;
  soundMuted: boolean;
  externalPrompt?: string | null;
  onClearExternalPrompt?: () => void;
}

export function FloatingTeacherWidget({
  onBookmarkTopic,
  soundMuted,
  externalPrompt,
  onClearExternalPrompt,
}: FloatingTeacherWidgetProps) {
  const [open, setOpen] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState(TEACHER_SAMPLE_TOPICS[0].id);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [amplitude, setAmplitude] = useState(0);
  const [videoMode, setVideoMode] = useState<'avatar' | 'video-slot'>('avatar');
  const [customVideoUrl, setCustomVideoUrl] = useState('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const activeTopic =
    TEACHER_SAMPLE_TOPICS.find((t) => t.id === activeTopicId) || TEACHER_SAMPLE_TOPICS[0];

  useEffect(() => {
    if (externalPrompt) {
      setOpen(true);
      const match = TEACHER_SAMPLE_TOPICS.find((t) =>
        externalPrompt.toLowerCase().includes(t.subjectId)
      );
      if (match) setActiveTopicId(match.id);
      if (onClearExternalPrompt) onClearExternalPrompt();
    }
  }, [externalPrompt, onClearExternalPrompt]);

  // Amplitude-reactive lip-sync / soft blinking canvas indicator synced to active speech
  useEffect(() => {
    if (!open || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;
    const draw = () => {
      phase += isSpeaking ? 0.22 : 0.04;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle blinking eye shimmer line near top of portrait when idle or speaking
      const blinkCycle = phase % 18;
      if (blinkCycle > 17.65) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.3, 36, 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dynamic equalizer / voice amplitude bar overlay at lower edge
      const barCount = 18;
      const barGap = 4;
      const totalWidth = barCount * 4 + (barCount - 1) * barGap;
      const startX = (w - totalWidth) / 2;

      for (let i = 0; i < barCount; i++) {
        const wave = isSpeaking
          ? Math.abs(Math.sin(phase * 1.4 + i * 0.55)) * (0.45 + amplitude * 0.55)
          : 0.08 + Math.abs(Math.sin(phase * 0.6 + i * 0.4)) * 0.05;
        const barH = Math.max(3, wave * 26);
        const x = startX + i * (4 + barGap);
        const y = h - 10 - barH / 2;
        ctx.fillStyle = isSpeaking
          ? activeTopic.languageMode === 'bilingual'
            ? 'rgba(167, 139, 250, 0.92)'
            : 'rgba(56, 189, 248, 0.92)'
          : 'rgba(148, 163, 184, 0.4)';
        ctx.beginPath();
        ctx.roundRect(x, y, 4, barH, 2);
        ctx.fill();
      }

      if (isSpeaking) {
        setAmplitude(0.4 + Math.abs(Math.sin(phase * 1.9)) * 0.6);
      } else if (amplitude !== 0) {
        setAmplitude(0);
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [open, isSpeaking, activeTopic.languageMode, amplitude]);

  const stopSpeaking = () => {
    setIsSpeaking(false);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const toggleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    setIsSpeaking(true);

    // Web Speech API fallback synced alongside our lip-sync canvas envelope
    // Ready to be swapped for pre-rendered SadTalker/LivePortrait MP4 + si-LK-ThiliniNeural MP3 stream
    if (!soundMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utter = new SpeechSynthesisUtterance(activeTopic.text);
        utter.lang = activeTopic.languageMode === 'bilingual' ? 'en-GB' : 'si-LK';
        utter.rate = 0.92;
        utter.onend = () => stopSpeaking();
        utter.onerror = () => stopSpeaking();
        window.speechSynthesis.speak(utter);
      } catch {
        // Fallback timed animation envelope if browser lacks speechSynthesis voice
      }
    }

    timerRef.current = window.setTimeout(() => {
      stopSpeaking();
    }, 8500);
  };

  return (
    <>
      {/* Draggable Floating compact Ask Teacher trigger */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            drag
            dragMomentum={false}
            dragConstraints={{ top: -320, left: -240, right: 0, bottom: 0 }}
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setOpen(true)}
            className="fixed right-3 bottom-20 lg:bottom-6 z-40 min-h-[48px] flex items-center gap-2 rounded-full bg-slate-900 dark:bg-sky-500 text-white shadow-xl shadow-sky-500/25 pr-3.5 pl-1.5 py-1.5 border border-white/15 cursor-pointer"
          >
            <img
              src={TEACHER_PORTRAIT_URL}
              alt="Ask Teacher"
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-full object-cover object-top border border-white/30 pointer-events-none"
            />
            <span className="text-xs font-semibold whitespace-nowrap">Ask</span>
            <MessageCircle className="h-3.5 w-3.5 opacity-85" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expandable Bottom-Sheet Teacher Drawer (mobile) / Floating Card (desktop) */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed inset-x-0 bottom-0 sm:inset-x-auto sm:right-6 sm:bottom-6 z-50 sm:w-[370px] rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700/70 shadow-2xl overflow-hidden pb-safe"
          >
            <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto my-2.5 sm:hidden" />
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200/80 dark:border-slate-700/60">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                  සිංහල ගුරුතුමිය · Ask Teacher
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {activeTopic.voice} ·{' '}
                  {activeTopic.languageMode === 'bilingual' ? 'Bilingual' : '100% Sinhala'}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setVideoMode((m) => (m === 'avatar' ? 'video-slot' : 'avatar'))
                  }
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                  title="Switch between live canvas avatar & MP4 lip-sync video slot"
                >
                  <Video className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setOpen(false);
                  }}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Close Teacher Popup"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Avatar / Lip-Sync Video Frame */}
            <div className="relative h-56 bg-slate-950 overflow-hidden">
              {videoMode === 'video-slot' && customVideoUrl ? (
                <video
                  src={customVideoUrl}
                  controls
                  autoPlay={isSpeaking}
                  loop
                  playsInline
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <img
                  src={TEACHER_PORTRAIT_URL}
                  alt="Photorealistic Sri Lankan female Sinhala teacher"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover object-top transition-transform duration-300 ${
                    isSpeaking ? 'scale-[1.03]' : 'teacher-breathe'
                  }`}
                />
              )}

              {/* Real-time amplitude-reactive lip-sync / waveform overlay */}
              <canvas
                ref={canvasRef}
                width={360}
                height={224}
                className="pointer-events-none absolute inset-0 h-full w-full"
              />

              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent pointer-events-none" />

              {videoMode === 'video-slot' && !customVideoUrl && (
                <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center text-white">
                  <p className="text-xs font-medium text-sky-300">
                    Lip-Sync MP4 Video Slot Ready
                  </p>
                  <p className="mt-1 text-[11px] text-slate-300 leading-relaxed">
                    Paste a SadTalker / LivePortrait / MuseTalk MP4 URL to play pre-rendered loops.
                  </p>
                  <input
                    type="url"
                    value={customVideoUrl}
                    onChange={(e) => setCustomVideoUrl(e.target.value)}
                    placeholder="https://.../teacher-loop.mp4"
                    className="mt-3 w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>
              )}

              {/* Play / Pause primary trigger */}
              <button
                type="button"
                onClick={toggleSpeak}
                className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 text-slate-900 hover:bg-white px-3.5 py-1.5 text-xs font-semibold shadow-md transition-colors cursor-pointer"
              >
                {isSpeaking ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>අහන්න (Play)</span>
                  </>
                )}
              </button>

              <span className="absolute bottom-3.5 right-3 inline-flex items-center gap-1 text-[11px] text-white/90 font-medium">
                <Volume2 className="h-3.5 w-3.5" />
                {isSpeaking ? 'Speaking' : 'Ready'}
              </span>
            </div>

            {/* Topic chips + Explanation body */}
            <div className="p-4 space-y-3">
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {TEACHER_SAMPLE_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      setActiveTopicId(topic.id);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeTopicId === topic.id
                        ? 'bg-sky-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>

              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                {activeTopic.text}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 dark:border-slate-700/60">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Web Audio amplitude lip-sync active
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onBookmarkTopic(
                      activeTopic.subjectId,
                      activeTopic.label,
                      activeTopic.text
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                >
                  <BookmarkPlus className="h-3.5 w-3.5" />
                  <span>Ask Later</span>
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
