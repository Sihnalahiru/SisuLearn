import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookMarked,
  BookmarkPlus,
  BookOpenText,
  FlaskConical,
  Headphones,
  MapPin,
  Mic,
  Play,
  Timer,
  Volume2,
} from 'lucide-react';
import { ENGLISH_DAILY_VOCAB, TEACHER_PORTRAIT_URL } from '../data/curriculum';
import {
  AUDIO_LESSON_TRACKS,
  INTERACTIVE_DIAGRAMS,
  STUDY_NOTES,
} from '../data/learningContent';
import type { AudioLessonTrack } from '../types';
import { EnglishTapReader } from './EnglishTapReader';
import { IctLogicLab } from './IctLogicLab';
import { InteractiveHotspotViewer } from './InteractiveHotspotViewer';
import { MathStepSolver } from './MathStepSolver';
import { PocketSheet } from './PocketSheet';
import { PomodoroTimer } from './PomodoroTimer';
import { TeacherNote } from './TeacherNote';
import { VoiceRecallLab } from './VoiceRecallLab';

interface TeacherAudioHubProps {
  soundMuted: boolean;
  activeTrackId?: string | null;
  initialSection?: 'audio' | 'notes' | 'diagrams' | 'labs' | 'voice' | 'pocket' | 'pomodoro';
  initialLab?: 'maths' | 'ict' | 'english';
  onSelectTrack: (track: AudioLessonTrack) => void;
  onStopGlobalAudio?: () => void;
  onBookmarkTopic: (subjectId: string, topic: string, note: string) => void;
  onAskTeacher: (subjectId: string, customPrompt?: string) => void;
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}

export function TeacherAudioHub({
  soundMuted,
  activeTrackId,
  initialSection,
  initialLab,
  onSelectTrack,
  onStopGlobalAudio,
  onBookmarkTopic,
  onAskTeacher,
  onAwardXp,
}: TeacherAudioHubProps) {
  const [section, setSection] = useState<
    'audio' | 'notes' | 'diagrams' | 'labs' | 'voice' | 'pocket' | 'pomodoro'
  >(initialSection || 'labs');
  const [labTab, setLabTab] = useState<'maths' | 'ict' | 'english'>(
    initialLab || 'maths'
  );
  const [noteIdx, setNoteIdx] = useState(0);

  useEffect(() => {
    if (initialSection) setSection(initialSection);
  }, [initialSection]);

  useEffect(() => {
    if (initialLab) setLabTab(initialLab);
  }, [initialLab]);

  const activeTrack =
    AUDIO_LESSON_TRACKS.find((t) => t.id === activeTrackId) || AUDIO_LESSON_TRACKS[0];

  const speakVocab = (word: string) => {
    if (soundMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-GB';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="space-y-5 w-full max-w-full min-w-0">
      <div className="flex flex-col gap-3 min-w-0">
        <div className="min-w-0">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug break-words">
            AI ගුරුතුමිය · Learning Studio
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed break-words">
            Interactive Labs, Audio Lessons, 5-Part Study Notes & Diagrams
          </p>
        </div>

        {/* Swipeable Touch Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto max-w-full">
          {[
            { id: 'labs', label: 'Labs', icon: FlaskConical },
            { id: 'audio', label: 'Audio', icon: Headphones },
            { id: 'notes', label: 'Notes', icon: BookOpenText },
            { id: 'diagrams', label: 'Diagrams', icon: MapPin },
            { id: 'voice', label: 'Voice', icon: Mic },
            { id: 'pocket', label: 'Pocket Sheet', icon: BookMarked },
            { id: 'pomodoro', label: 'Focus Timer', icon: Timer },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id as typeof section)}
                className={`min-h-[44px] flex-1 inline-flex items-center justify-center gap-1.5 px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  section === tab.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {section === 'labs' && (
        <div className="space-y-4 w-full min-w-0">
          <div className="flex gap-2 overflow-x-auto pb-1 max-w-full">
            {[
              { id: 'maths', label: 'Mathematics Lab' },
              { id: 'ict', label: 'ICT Logic Lab' },
              { id: 'english', label: 'English Studio' },
            ].map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLabTab(l.id as typeof labTab)}
                className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  labTab === l.id
                    ? 'bg-sky-500 text-white'
                    : 'bg-white/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {labTab === 'maths' && <MathStepSolver onAwardXp={onAwardXp} />}
          {labTab === 'ict' && <IctLogicLab />}
          {labTab === 'english' && (
            <EnglishTapReader soundMuted={soundMuted} onAwardXp={onAwardXp} />
          )}
        </div>
      )}

      {section === 'audio' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch w-full min-w-0">
            <section className="lg:col-span-5 relative rounded-3xl overflow-hidden bg-slate-900 min-h-[280px] shadow-lg min-w-0">
              <img
                src={TEACHER_PORTRAIT_URL}
                alt="Photorealistic Sri Lankan female teacher"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-top teacher-breathe"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-5 text-white">
                <p className="text-[11px] font-medium text-sky-300">
                  edge-tts Pipeline · Screen-off Media Session Ready
                </p>
                <h2 className="mt-1 font-display text-lg font-bold">
                  {activeTrack.titleSi}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSelectTrack(activeTrack)}
                    className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-4 text-xs font-semibold cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Play Audio</span>
                  </motion.button>
                  <button
                    type="button"
                    onClick={() =>
                      onBookmarkTopic(
                        activeTrack.subjectId,
                        activeTrack.titleSi,
                        activeTrack.transcript
                      )
                    }
                    className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 px-3.5 text-xs font-medium text-white cursor-pointer"
                  >
                    <BookmarkPlus className="h-3.5 w-3.5" />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            </section>

            <section className="lg:col-span-7 rounded-3xl glass-panel p-5">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800">
                <Headphones className="h-4 w-4 text-sky-500" />
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Audio Lessons ({AUDIO_LESSON_TRACKS.length})
                </h3>
              </div>
              <div className="mt-2 divide-y divide-slate-200/70 dark:divide-slate-800">
                {AUDIO_LESSON_TRACKS.map((track) => {
                  const isCurrent = track.id === activeTrackId;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => onSelectTrack(track)}
                      className={`w-full min-h-[56px] text-left py-2.5 px-3 rounded-xl flex items-center justify-between gap-3 cursor-pointer ${
                        isCurrent ? 'bg-sky-500/10' : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {track.titleSi}
                        </p>
                        <p className="text-[11px] font-mono text-slate-500 truncate tabular-nums">
                          {track.voice} · {track.durationSec}s
                        </p>
                      </div>
                      <span className="shrink-0 h-9 w-9 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-sky-500 flex items-center justify-center">
                        {isCurrent ? <Volume2 className="h-4 w-4" /> : <Play className="h-3.5 w-3.5 fill-current ml-0.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          <section className="rounded-3xl glass-panel p-5">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-200/80 dark:border-slate-800">
              English Daily 5 Vocabulary
            </h2>
            <div className="mt-3 grid sm:grid-cols-2 xl:grid-cols-5 gap-3">
              {ENGLISH_DAILY_VOCAB.map((entry) => (
                <div
                  key={entry.word}
                  className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {entry.word}
                    </h4>
                    <button
                      type="button"
                      onClick={() => speakVocab(entry.word)}
                      className="touch-target rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-400 flex items-center justify-center cursor-pointer"
                      aria-label={`Pronounce ${entry.word}`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-[10px] font-mono text-slate-500">{entry.pronunciation}</p>
                  <p className="mt-1.5 text-xs font-medium text-slate-800 dark:text-slate-200">
                    {entry.meaningSi}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {section === 'notes' && (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {STUDY_NOTES.map((note, idx) => (
              <button
                key={note.id}
                type="button"
                onClick={() => setNoteIdx(idx)}
                className={`min-h-[44px] px-3.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  noteIdx === idx
                    ? 'bg-sky-500 text-white'
                    : 'bg-white/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {note.subjectId} · {note.titleSi.split('(')[0].trim()}
              </button>
            ))}
          </div>

          <TeacherNote
            note={STUDY_NOTES[noteIdx]}
            soundMuted={soundMuted}
            onStopGlobalAudio={onStopGlobalAudio}
            onAskTeacher={(sid) => onAskTeacher(sid)}
            onBookmark={onBookmarkTopic}
          />
        </div>
      )}

      {section === 'diagrams' && (
        <InteractiveHotspotViewer
          diagrams={INTERACTIVE_DIAGRAMS}
          onAskTeacher={(sid, prompt) => onAskTeacher(sid, prompt)}
        />
      )}

      {section === 'voice' && (
        <VoiceRecallLab soundMuted={soundMuted} onAwardXp={onAwardXp} />
      )}

      {section === 'pocket' && <PocketSheet soundMuted={soundMuted} />}

      {section === 'pomodoro' && (
        <PomodoroTimer soundMuted={soundMuted} onAwardXp={onAwardXp} />
      )}
    </div>
  );
}
