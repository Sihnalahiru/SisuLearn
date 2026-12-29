import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FastForward, Pause, Play, Rewind, X } from 'lucide-react';
import { TEACHER_PORTRAIT_URL } from '../data/curriculum';
import type { AudioLessonTrack } from '../types';

interface AudioMiniPlayerProps {
  track: AudioLessonTrack | null;
  soundMuted: boolean;
  onClose: () => void;
}

const SPEEDS = [1.0, 1.25, 1.5] as const;

function formatSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function AudioMiniPlayer({ track, soundMuted, onClose }: AudioMiniPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(40);
  const [usingSpeechFallback, setUsingSpeechFallback] = useState(false);

  const speed = SPEEDS[speedIdx];

  const stopSpeech = () => {
    if (fallbackTimerRef.current) {
      window.clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const startSpeechFallback = (t: AudioLessonTrack) => {
    stopSpeech();
    setUsingSpeechFallback(true);
    setDuration(t.durationSec);
    setIsPlaying(true);

    if (!soundMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const u = new SpeechSynthesisUtterance(t.transcript);
        u.lang = t.languageMode === 'bilingual' ? 'en-GB' : 'si-LK';
        u.rate = 0.92 * speed;
        u.onend = () => {
          setIsPlaying(false);
          stopSpeech();
        };
        window.speechSynthesis.speak(u);
      } catch {
        // Timer still drives visual scrubber cleanly
      }
    }

    fallbackTimerRef.current = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.5 * speed >= t.durationSec) {
          stopSpeech();
          setIsPlaying(false);
          return t.durationSec;
        }
        return prev + 0.5 * speed;
      });
    }, 500);
  };

  // Load new track & register Media Session metadata
  useEffect(() => {
    if (!track) {
      stopSpeech();
      setIsPlaying(false);
      return;
    }
    stopSpeech();
    setCurrentTime(0);
    setDuration(track.durationSec);
    setUsingSpeechFallback(false);

    const el = audioRef.current;
    if (el) {
      el.src = track.audioUrl;
      el.playbackRate = speed;
      el.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // MP3 not generated locally yet → graceful SpeechSynthesis fallback
          startSpeechFallback(track);
        });
    }

    if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.titleSi,
        artist: `SisuLearn 10 · ${track.voice}`,
        album: 'Grade 10 O/L Audio Hub',
        artwork: [{ src: TEACHER_PORTRAIT_URL, sizes: '512x512', type: 'image/jpeg' }],
      });
    }

    return () => {
      stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track?.id]);

  // Apply playback speed change
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const togglePlay = () => {
    if (!track) return;
    if (isPlaying) {
      audioRef.current?.pause();
      stopSpeech();
      setIsPlaying(false);
    } else if (usingSpeechFallback) {
      startSpeechFallback(track);
    } else if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => startSpeechFallback(track));
    }
  };

  const skip = (deltaSec: number) => {
    if (usingSpeechFallback) {
      setCurrentTime((t) => Math.max(0, Math.min(duration, t + deltaSec)));
    } else if (audioRef.current) {
      audioRef.current.currentTime = Math.max(
        0,
        Math.min(duration, audioRef.current.currentTime + deltaSec)
      );
    }
  };

  // Wire Media Session hardware / lock-screen controls
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.setActionHandler('play', togglePlay);
      navigator.mediaSession.setActionHandler('pause', togglePlay);
      navigator.mediaSession.setActionHandler('seekbackward', () => skip(-15));
      navigator.mediaSession.setActionHandler('seekforward', () => skip(15));
    } catch {
      // Unsupported handlers ignored
    }
  });

  const cycleSpeed = () => {
    setSpeedIdx((i) => (i + 1) % SPEEDS.length);
  };

  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <>
      <audio
        ref={audioRef}
        muted={soundMuted}
        onTimeUpdate={(e) => {
          if (!usingSpeechFallback) {
            setCurrentTime(e.currentTarget.currentTime);
          }
        }}
        onLoadedMetadata={(e) => {
          if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
            setDuration(e.currentTarget.duration);
          }
        }}
        onEnded={() => setIsPlaying(false)}
      />

      <AnimatePresence>
        {track && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            className="fixed bottom-16 lg:bottom-4 left-3 right-3 lg:left-[17rem] lg:right-24 z-30 max-w-2xl rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700/80 shadow-xl backdrop-blur-xl overflow-hidden"
          >
            {/* Top progress bar */}
            <div className="h-1 w-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full bg-sky-500 transition-[width] duration-150"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="px-3.5 py-2.5 flex items-center gap-3">
              <img
                src={TEACHER_PORTRAIT_URL}
                alt="Teacher"
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-xl object-cover object-top shrink-0"
              />

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                  {track.titleSi}
                </p>
                <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate tabular-nums">
                  {formatSec(currentTime)} / {formatSec(duration)} · {track.voice}
                  {usingSpeechFallback ? ' · Live TTS' : ''}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => skip(-15)}
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Rewind 15 seconds"
                >
                  <Rewind className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="h-9 w-9 rounded-full bg-sky-500 hover:bg-sky-400 text-white flex items-center justify-center cursor-pointer"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => skip(15)}
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Forward 15 seconds"
                >
                  <FastForward className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={cycleSpeed}
                  className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums cursor-pointer"
                  aria-label="Playback speed"
                >
                  {speed}x
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    onClose();
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                  aria-label="Close player"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
