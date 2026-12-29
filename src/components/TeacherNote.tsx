import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookmarkPlus,
  CheckCircle2,
  Lightbulb,
  Maximize2,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Volume2,
  VolumeX,
} from 'lucide-react';
import imageManifest from '../data/imageManifest.json';
import type { StudyNoteContent } from '../types';
import {
  buildNoteSpeechSegments,
  findPreferredVoice,
  getNoteAudioMp3Url,
  getNoteAutoPlayPref,
  setNoteAutoPlayPref,
  type NoteSectionKey,
} from '../utils/noteAudio';
import { ImageLightbox } from './ImageLightbox';

interface TeacherNoteProps {
  note: StudyNoteContent;
  soundMuted?: boolean;
  onStopGlobalAudio?: () => void;
  onAskTeacher: (subjectId: string) => void;
  onBookmark: (subjectId: string, topic: string, body: string) => void;
}

const SPEEDS = [0.85, 1.0, 1.2] as const;

export function TeacherNote({
  note,
  soundMuted = false,
  onStopGlobalAudio,
  onAskTeacher,
  onBookmark,
}: TeacherNoteProps) {
  const [zoomImg, setZoomImg] = useState<{
    src: string;
    alt: string;
    captionSi: string;
  } | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const runIdRef = useRef(0);
  const speechActiveRef = useRef(false);
  const segIndexRef = useRef(0);

  const [autoPlay, setAutoPlay] = useState<boolean>(() => getNoteAutoPlayPref());
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingMp3, setUsingMp3] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1); // default 1.0x
  const [activeSection, setActiveSection] = useState<NoteSectionKey | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [hasSinhalaVoice, setHasSinhalaVoice] = useState<boolean>(true);
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);

  const speed = SPEEDS[speedIdx];

  const segments = useMemo(() => buildNoteSpeechSegments(note), [note]);
  const mappedAssets = useMemo(
    () => imageManifest.assets.filter((a) => a.subjectId === note.subjectId),
    [note.subjectId]
  );

  // Monitor available voices (Chrome loads voices asynchronously)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechSupported(false);
      setHasSinhalaVoice(false);
      return;
    }
    const updateVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) {
        setHasSinhalaVoice(
          list.some(
            (v) =>
              v.lang.toLowerCase().startsWith('si') ||
              v.name.toLowerCase().includes('sinhala')
          )
        );
      }
    };
    updateVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', updateVoices);
    };
  }, []);

  const stopAllAudio = () => {
    runIdRef.current += 1;
    speechActiveRef.current = false;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel edge cases
      }
    }
    setIsPlaying(false);
    setActiveSection(null);
  };

  const speakSegmentsFrom = (startIndex: number, rateOverride?: number) => {
    if (soundMuted) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechSupported(false);
      setIsPlaying(false);
      return;
    }

    stopAllAudio();
    onStopGlobalAudio?.();

    const myRunId = runIdRef.current;
    speechActiveRef.current = true;
    setUsingMp3(false);
    setAutoplayBlocked(false);
    setIsPlaying(true);

    const voices = window.speechSynthesis.getVoices();
    const rate = (rateOverride ?? speed) * 0.95; // slightly calm Sinhala teacher pace

    const playAt = (idx: number) => {
      if (runIdRef.current !== myRunId || !speechActiveRef.current) return;
      if (idx >= segments.length) {
        speechActiveRef.current = false;
        setIsPlaying(false);
        setActiveSection(null);
        segIndexRef.current = 0;
        return;
      }

      const seg = segments[idx];
      segIndexRef.current = idx;
      setActiveSection(seg.key);

      try {
        const utter = new SpeechSynthesisUtterance(seg.text);
        utter.lang = seg.lang;
        utter.rate = rate;
        utter.pitch = 1.04;
        const matched = findPreferredVoice(voices, seg.lang);
        if (matched) {
          utter.voice = matched;
        }
        utter.onend = () => {
          if (runIdRef.current !== myRunId) return;
          window.setTimeout(() => playAt(idx + 1), 180);
        };
        utter.onerror = (ev) => {
          if (runIdRef.current !== myRunId) return;
          if (ev.error === 'not-allowed') {
            speechActiveRef.current = false;
            setIsPlaying(false);
            setActiveSection(null);
            setAutoplayBlocked(true);
            return;
          }
          // Skip broken utterance cleanly to avoid hanging
          if (ev.error !== 'interrupted' && ev.error !== 'canceled') {
            window.setTimeout(() => playAt(idx + 1), 120);
          }
        };
        window.speechSynthesis.speak(utter);
      } catch {
        setIsPlaying(false);
        setAutoplayBlocked(true);
      }
    };

    playAt(startIndex);
  };

  const startNotePlayback = (fromStart = true) => {
    if (soundMuted) return;
    onStopGlobalAudio?.();

    const startIdx = fromStart ? 0 : segIndexRef.current;
    const mp3Url = getNoteAudioMp3Url(note.id);
    const el = audioRef.current;

    // If user jumps to a specific middle section, use section-aware TTS directly
    if (!fromStart && startIdx > 0) {
      speakSegmentsFrom(startIdx);
      return;
    }

    stopAllAudio();
    const myRunId = runIdRef.current;

    if (!el) {
      speakSegmentsFrom(0);
      return;
    }

    el.src = mp3Url;
    el.playbackRate = speed;
    el.muted = soundMuted;

    el.play()
      .then(() => {
        if (runIdRef.current !== myRunId) {
          el.pause();
          return;
        }
        setUsingMp3(true);
        setAutoplayBlocked(false);
        setIsPlaying(true);
        setActiveSection('intro');
      })
      .catch((err) => {
        if (runIdRef.current !== myRunId) return;
        // Browser autoplay blocked vs missing MP3 file
        if (err?.name === 'NotAllowedError') {
          setAutoplayBlocked(true);
          setIsPlaying(false);
          return;
        }
        // Studio MP3 not generated locally yet -> fallback immediately to Sinhala TTS
        speakSegmentsFrom(0);
      });
  };

  // Auto-play whenever a note opens or switches
  useEffect(() => {
    segIndexRef.current = 0;
    setActiveSection(null);
    setAutoplayBlocked(false);
    setUsingMp3(false);

    if (!autoPlay || soundMuted) {
      stopAllAudio();
      return () => {
        stopAllAudio();
      };
    }

    // Small delay lets slide-in animation & voices initialize cleanly
    const timer = window.setTimeout(() => {
      startNotePlayback(true);
    }, 260);

    return () => {
      window.clearTimeout(timer);
      stopAllAudio();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note.id, autoPlay, soundMuted]);

  // Apply playback speed change live for MP3
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const togglePlayPause = () => {
    if (soundMuted) return;
    if (isPlaying) {
      stopAllAudio();
    } else if (usingMp3 && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => speakSegmentsFrom(segIndexRef.current));
    } else {
      startNotePlayback(segIndexRef.current === 0);
    }
  };

  const toggleAutoPlay = () => {
    const next = !autoPlay;
    setAutoPlay(next);
    setNoteAutoPlayPref(next);
  };

  const cycleSpeed = () => {
    const nextIdx = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(nextIdx);
    if (isPlaying && !usingMp3) {
      speakSegmentsFrom(segIndexRef.current, SPEEDS[nextIdx]);
    }
  };

  const jumpToSection = (key: NoteSectionKey) => {
    if (soundMuted) return;
    const idx = segments.findIndex((s) => s.key === key);
    if (idx >= 0) {
      speakSegmentsFrom(idx);
    }
  };

  const activeSeg = segments.find((s) => s.key === activeSection) || null;

  const sectionHighlightClass = (key: NoteSectionKey) =>
    activeSection === key
      ? 'ring-2 ring-sky-400/80 shadow-md shadow-sky-500/10 transition-shadow'
      : 'transition-shadow';

  return (
    <>
      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => {
          setIsPlaying(false);
          setActiveSection(null);
        }}
      />

      <motion.article
        key={note.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-full rounded-3xl glass-panel p-4 sm:p-7 space-y-5 overflow-hidden"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium text-sky-600 dark:text-sky-400 break-words">
              {note.subjectId} ·{' '}
              {note.languageMode === 'bilingual' ? 'Bilingual Note' : '100% සිංහල සටහන'}
            </p>
            <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed break-words">
              {note.titleSi}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 break-words">
              {note.subtitleEn}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onBookmark(note.subjectId, note.titleSi, note.storyIntro)}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <BookmarkPlus className="h-3.5 w-3.5 shrink-0" />
              <span>Save</span>
            </button>
            <button
              type="button"
              onClick={() => onAskTeacher(note.subjectId)}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 px-3.5 text-xs font-semibold text-white cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>Ask Teacher</span>
            </button>
          </div>
        </div>

        {/* Inline Sinhala Audio Teacher Bar (Auto-plays when any note opens) */}
        <section className="rounded-2xl bg-gradient-to-r from-sky-500/15 via-indigo-500/10 to-sky-500/15 border border-sky-500/30 p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <button
                type="button"
                onClick={togglePlayPause}
                disabled={soundMuted}
                className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  soundMuted
                    ? 'bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-not-allowed'
                    : isPlaying
                      ? 'bg-sky-500 text-white'
                      : 'bg-sky-500/20 text-sky-600 dark:text-sky-300 hover:bg-sky-500 hover:text-white'
                }`}
                aria-label={isPlaying ? 'Pause Sinhala audio' : 'Play Sinhala audio'}
              >
                {soundMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                )}
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 min-w-0">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {soundMuted
                      ? 'Audio Muted (ශබ්දය වසා ඇත)'
                      : isPlaying
                        ? note.languageMode === 'bilingual'
                          ? 'Teaching Bilingual Audio...'
                          : 'සිංහල ගුරුතුමිය කියලා දෙනවා...'
                        : autoplayBlocked
                          ? 'ශ්‍රවණය ආරම්භ කිරීමට Play තට්ටු කරන්න'
                          : note.languageMode === 'bilingual'
                            ? 'Bilingual Audio Teacher'
                            : 'සිංහල Audio Teacher'}
                  </p>
                  {isPlaying && (
                    <span className="inline-flex items-end gap-[2px] h-3 shrink-0" aria-hidden="true">
                      {[0, 1, 2].map((bar) => (
                        <motion.span
                          key={bar}
                          animate={{ height: ['35%', '100%', '45%'] }}
                          transition={{
                            duration: 0.65,
                            repeat: Infinity,
                            delay: bar * 0.14,
                            ease: 'easeInOut',
                          }}
                          className="w-[3px] rounded-full bg-sky-500"
                        />
                      ))}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                  {activeSeg
                    ? activeSeg.labelSi
                    : usingMp3
                      ? 'si-LK-ThiliniNeural MP3'
                      : 'සටහන විවෘත කරන විට ස්වයංක්‍රීයව වාදනය වේ'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => startNotePlayback(true)}
                disabled={soundMuted}
                className="min-h-[38px] px-2.5 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-400 inline-flex items-center justify-center cursor-pointer disabled:opacity-50"
                aria-label="Replay note audio"
                title="Replay from start"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={cycleSpeed}
                className="min-h-[38px] px-2.5 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-[11px] font-mono font-bold text-slate-700 dark:text-slate-200 tabular-nums cursor-pointer"
                aria-label="Audio speed"
              >
                {speed}x
              </button>
              <button
                type="button"
                onClick={toggleAutoPlay}
                className={`min-h-[38px] px-2.5 rounded-xl border text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                  autoPlay
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500'
                }`}
                aria-label="Toggle auto-play audio"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Auto {autoPlay ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>

          {!usingMp3 && (!speechSupported || !hasSinhalaVoice) && !soundMuted && (
            <p className="text-[11px] text-amber-700 dark:text-amber-300 leading-relaxed break-words">
              {!speechSupported
                ? 'මෙම බ්‍රව්සරයේ Live Audio සහය නැත — Studio MP3 සඳහා scripts/generate_audio.py ධාවනය කරන්න.'
                : 'මෙම උපාංගයේ සිංහල (si-LK) හඬ නොමැති නම් Studio Thilini හඬ සඳහා scripts/generate_audio.py ධාවනය කරන්න.'}
            </p>
          )}
        </section>

        {/* 1. Simple Story / Example Intro */}
        <section
          className={`rounded-2xl bg-sky-500/10 border border-sky-500/25 p-3.5 sm:p-4 ${sectionHighlightClass('intro')}`}
        >
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-semibold text-sky-700 dark:text-sky-300 leading-relaxed">
              01. සරල උදාහරණය (Story Intro)
            </h4>
            <button
              type="button"
              onClick={() => jumpToSection('intro')}
              className="p-1.5 rounded-lg text-sky-600 dark:text-sky-300 hover:bg-sky-500/15 cursor-pointer"
              aria-label="Read Story Intro"
            >
              <Volume2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-100 leading-relaxed break-words">
            {note.storyIntro}
          </p>
        </section>

        {/* Mapped Visual Diagrams from imageManifest.json (Tap-to-Zoom) */}
        {mappedAssets.length > 0 && (
          <section className="space-y-2.5">
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white leading-relaxed">
              රූප සටහන (Textbook Visual — Tap to Zoom)
            </h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {mappedAssets.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() =>
                    setZoomImg({
                      src: asset.path,
                      alt: asset.captionSi,
                      captionSi: `${asset.captionSi} · ${asset.sourcePdf} (p.${asset.pageNumber})`,
                    })
                  }
                  className="group relative w-full text-left rounded-2xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-slate-700/70 hover:border-sky-400 transition-colors cursor-pointer"
                >
                  <img
                    src={asset.path}
                    alt={asset.captionSi}
                    loading="lazy"
                    className="w-full h-48 sm:h-52 object-contain bg-[#0F172A]"
                  />
                  <span className="absolute top-2 right-2 h-8 w-8 rounded-lg bg-slate-950/75 text-white flex items-center justify-center">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                  <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200/70 dark:border-slate-800">
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-100 leading-relaxed break-words">
                      {asset.captionSi}
                    </p>
                    <p className="mt-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-400 break-words">
                      Unit {asset.unitNo} · p.{asset.pageNumber}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 2. Key Points & Formulas */}
        <section
          className={`space-y-3 rounded-2xl p-3 -mx-1 ${sectionHighlightClass('keypoints')}`}
        >
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5 leading-relaxed">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>02. ප්‍රධාන කරුණු සහ සූත්‍ර (Key Points & Formulas)</span>
            </h4>
            <button
              type="button"
              onClick={() => jumpToSection('keypoints')}
              className="p-1.5 rounded-lg text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/15 cursor-pointer"
              aria-label="Read Key Points"
            >
              <Volume2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <ul className="space-y-2">
            {note.keyPoints.map((pt) => (
              <li
                key={pt}
                className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed pl-3.5 relative break-words before:content-['•'] before:absolute before:left-0 before:text-emerald-500"
              >
                {pt}
              </li>
            ))}
          </ul>
          {note.formulas && note.formulas.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1 max-w-full">
              {note.formulas.map((f) => (
                <code
                  key={f}
                  className="max-w-full overflow-x-auto rounded-xl bg-slate-900 text-sky-300 dark:bg-slate-950/90 border border-slate-700/80 px-3 py-1.5 text-xs font-mono break-words"
                >
                  {f}
                </code>
              ))}
            </div>
          )}
        </section>

        {/* 3. Memory Trick */}
        <section
          className={`rounded-2xl bg-amber-500/10 border border-amber-500/30 p-3.5 sm:p-4 flex items-start gap-3 ${sectionHighlightClass('memory')}`}
        >
          <Lightbulb className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-semibold text-amber-700 dark:text-amber-300 leading-relaxed">
                03. මතක තබා ගැනීමේ රහස (Memory Trick)
              </h4>
              <button
                type="button"
                onClick={() => jumpToSection('memory')}
                className="p-1.5 rounded-lg text-amber-600 dark:text-amber-300 hover:bg-amber-500/15 cursor-pointer"
                aria-label="Read Memory Trick"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed break-words">
              {note.memoryTrick}
            </p>
          </div>
        </section>

        {/* 4. Worked Model Answer */}
        <section
          className={`rounded-2xl bg-slate-100/85 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/60 p-3.5 sm:p-4 overflow-hidden ${sectionHighlightClass('model')}`}
        >
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5 leading-relaxed break-words">
              <Sparkles className="h-4 w-4 text-violet-500 shrink-0" />
              <span>04. {note.modelAnswerTitle}</span>
            </h4>
            <button
              type="button"
              onClick={() => jumpToSection('model')}
              className="p-1.5 rounded-lg text-violet-600 dark:text-violet-300 hover:bg-violet-500/15 cursor-pointer shrink-0"
              aria-label="Read Model Answer"
            >
              <Volume2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed overflow-x-auto max-w-full">
            {note.modelAnswerBody}
          </pre>
        </section>

        {/* 5. Exam Tip */}
        <section
          className={`rounded-2xl bg-rose-500/10 border border-rose-500/25 p-3.5 sm:p-4 flex items-start gap-3 ${sectionHighlightClass('exam')}`}
        >
          <Target className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-semibold text-rose-700 dark:text-rose-300 leading-relaxed">
                05. විභාග ඉඟිය (Exam Tip)
              </h4>
              <button
                type="button"
                onClick={() => jumpToSection('exam')}
                className="p-1.5 rounded-lg text-rose-600 dark:text-rose-300 hover:bg-rose-500/15 cursor-pointer"
                aria-label="Read Exam Tip"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed break-words">
              {note.examTip}
            </p>
          </div>
        </section>
      </motion.article>

      <ImageLightbox
        src={zoomImg?.src || null}
        alt={zoomImg?.alt || ''}
        captionSi={zoomImg?.captionSi}
        onClose={() => setZoomImg(null)}
      />
    </>
  );
}
