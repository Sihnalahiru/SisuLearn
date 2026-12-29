import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  BookOpen,
  Briefcase,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  Feather,
  FlaskConical,
  Gamepad2,
  Globe2,
  GraduationCap,
  Headphones,
  Languages,
  Layers,
  ListChecks,
  Maximize2,
  RotateCcw,
  Scale,
  Search,
  Sparkles,
  Sprout,
  Sun,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';
import { CATALOG_META, SUBJECTS } from '../data/curriculum';
import imageManifest from '../data/imageManifest.json';
import {
  AUDIO_LESSON_TRACKS,
  FULL_EXAM_BANK,
  shuffleQuestionOptions,
  STUDY_NOTES,
} from '../data/learningContent';
import { ALL_SUBJECT_SEEDS } from '../data/seedData';
import {
  calculateSubjectReadiness,
  SYLLABUS_TARGETS,
} from '../data/syllabusTargets';
import {
  ALL_UNIT_LESSONS,
  getAllSubjectUnitFlashcards,
  getAllUnitMcqsForSubject,
  getUnitLesson,
  getUnitMcqsAsQuizQuestions,
  unitToStudyNote,
} from '../data/unitContent';
import type {
  AudioLessonTrack,
  QuickQuizQuestion,
  SubjectItem,
  SubjectSyllabusProgress,
} from '../types';
import { ImageLightbox } from './ImageLightbox';
import { TeacherNote } from './TeacherNote';

const ICON_MAP: Record<string, typeof BookOpen> = {
  Calculator,
  FlaskConical,
  Languages,
  Feather,
  Sun,
  Cpu,
  Globe2,
  Scale,
  Sprout,
  TrendingUp,
  Briefcase,
};

interface SyllabusUnit {
  id: string;
  title: string;
  bookIdx: number;
  page: number;
}

interface SyllabusTerm {
  term: number;
  labelSi: string;
  months: string;
  units: SyllabusUnit[];
}

interface SyllabusEntry {
  subjectId: string;
  nameSi: string;
  nameEn: string;
  languageMode: string;
  accentHex: string;
  books: { partLabel: string; fileName: string; pdfPath: string }[];
  totalUnits: number;
  targetMcqs: number;
  targetCards: number;
  cardsLabelSi?: string;
  cardsLabelEn?: string;
  specialFeature?: string | null;
  specialFeatureRoute?: { tab: string; section: string; lab?: string } | null;
  gamesCount: number;
  gamesLabel: string;
  terms: SyllabusTerm[];
}

const TARGETS = SYLLABUS_TARGETS as Record<string, SyllabusEntry>;

interface SubjectLibraryProps {
  soundMuted?: boolean;
  offlineBooks: Record<string, boolean>;
  subjectProgress: Record<string, SubjectSyllabusProgress>;
  onToggleOfflineDownload: (fileName: string, sizeMB: number) => void;
  onToggleSyllabusUnit: (
    subjectId: string,
    unitId: string,
    clientX: number,
    clientY: number
  ) => void;
  onAnswerQuestion: (
    q: QuickQuizQuestion,
    chosenIndex: number,
    isCorrect: boolean,
    clientX: number,
    clientY: number
  ) => void;
  onStopGlobalAudio?: () => void;
  onBookmarkPage: (
    subjectId: string,
    topic: string,
    pdfFile: string,
    page: number
  ) => void;
  onPlayTrack: (track: AudioLessonTrack) => void;
  onOpenStudio: (target: {
    tab: 'teacher' | 'exam';
    section?: 'labs' | 'audio' | 'notes' | 'diagrams' | 'exam' | 'term' | 'arcade';
    lab?: 'maths' | 'ict' | 'english';
    subjectId?: string;
  }) => void;
}

export function SubjectLibrary({
  soundMuted = false,
  offlineBooks,
  subjectProgress,
  onToggleOfflineDownload,
  onToggleSyllabusUnit,
  onAnswerQuestion,
  onStopGlobalAudio,
  onBookmarkPage,
  onPlayTrack,
  onOpenStudio,
}: SubjectLibraryProps) {
  const [filter, setFilter] = useState<'all' | 'core' | 'optional'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPart, setSelectedPart] = useState<Record<string, number>>({});
  const [activeSubject, setActiveSubject] = useState<SubjectItem | null>(null);
  const [drawerTab, setDrawerTab] = useState<'syllabus' | 'notes' | 'cards' | 'mcqs'>(
    'syllabus'
  );
  const [activeTerm, setActiveTerm] = useState<1 | 2 | 3>(1);
  const [expandedUnitId, setExpandedUnitId] = useState<string | null>(null);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [cardsScope, setCardsScope] = useState<'unit' | 'all'>('unit');
  const [quizScope, setQuizScope] = useState<'unit' | 'all'>('unit');
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [quizQs, setQuizQs] = useState<QuickQuizQuestion[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizDone, setQuizDone] = useState(false);
  const [zoomImg, setZoomImg] = useState<{
    src: string;
    alt: string;
    captionSi?: string;
  } | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUBJECTS.filter((s) => {
      if (filter !== 'all' && s.category !== filter) return false;
      if (!q) return true;
      return (
        s.nameEn.toLowerCase().includes(q) ||
        s.nameSi.toLowerCase().includes(q) ||
        s.books.some((b) => b.fileName.toLowerCase().includes(q))
      );
    });
  }, [filter, searchQuery]);

  const downloadedCount = Object.values(offlineBooks).filter(Boolean).length;

  const buildShuffledQuiz = (
    subjectId: string,
    unitId?: string | null,
    scope: 'unit' | 'all' = 'all'
  ) => {
    const unitQs = scope === 'unit' && unitId ? getUnitMcqsAsQuizQuestions(unitId) : [];
    const merged: QuickQuizQuestion[] = (() => {
      if (unitQs.length > 0) return unitQs as QuickQuizQuestion[];
      const seed = ALL_SUBJECT_SEEDS.find((s) => s.id === subjectId);
      const fromUnits = getAllUnitMcqsForSubject(subjectId) as QuickQuizQuestion[];
      const fromFull = FULL_EXAM_BANK.filter((q) => q.subjectId === subjectId);
      const fromSeed = (seed?.mcqs || []) as QuickQuizQuestion[];
      const seen = new Set<string>();
      const out: QuickQuizQuestion[] = [];
      [...fromUnits, ...fromFull, ...fromSeed].forEach((q) => {
        if (!seen.has(q.prompt)) {
          seen.add(q.prompt);
          out.push(q);
        }
      });
      return out;
    })();
    const shuffled = [...merged];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.map((q) => shuffleQuestionOptions(q));
  };

  const resetSubjectQuiz = (
    subjectId: string,
    unitId?: string | null,
    scope: 'unit' | 'all' = 'all'
  ) => {
    setQuizQs(buildShuffledQuiz(subjectId, unitId, scope));
    setQuizIdx(0);
    setQuizAnswers({});
    setQuizDone(false);
  };

  const openSubjectSheet = (subject: SubjectItem, initialTab: typeof drawerTab = 'syllabus') => {
    const entry = TARGETS[subject.id];
    const completedIds = new Set(subjectProgress[subject.id]?.completedUnitIds || []);
    const allUnits = entry ? entry.terms.flatMap((t) => t.units) : [];
    const defaultUnit = allUnits.find((u) => !completedIds.has(u.id)) || allUnits[0] || null;
    const defaultTerm =
      entry?.terms.find((t) => t.units.some((u) => u.id === defaultUnit?.id))?.term || 1;
    const scope: 'unit' | 'all' = initialTab === 'syllabus' ? 'unit' : 'all';

    setActiveSubject(subject);
    setDrawerTab(initialTab);
    setActiveTerm(defaultTerm as 1 | 2 | 3);
    setExpandedUnitId(defaultUnit?.id || null);
    setSelectedUnitId(defaultUnit?.id || null);
    setCardsScope(scope);
    setQuizScope(scope);
    setRevealedCards({});
    resetSubjectQuiz(subject.id, defaultUnit?.id || null, scope);
  };

  const openUnitAction = (
    subjectId: string,
    unitId: string,
    tab: 'notes' | 'cards' | 'mcqs'
  ) => {
    setSelectedUnitId(unitId);
    setRevealedCards({});
    if (tab === 'cards') {
      setCardsScope('unit');
    } else if (tab === 'mcqs') {
      setQuizScope('unit');
      resetSubjectQuiz(subjectId, unitId, 'unit');
    }
    setDrawerTab(tab);
  };

  const activeEntry = activeSubject ? TARGETS[activeSubject.id] : null;
  const activeFlatUnits = activeEntry
    ? activeEntry.terms.flatMap((t) =>
        t.units.map((u) => ({
          ...u,
          term: t.term as 1 | 2 | 3,
          book: activeEntry.books[u.bookIdx] || activeEntry.books[0],
        }))
      )
    : [];
  const activeUnitMeta =
    activeFlatUnits.find((u) => u.id === selectedUnitId) || activeFlatUnits[0] || null;
  const activeUnitIdx = activeUnitMeta
    ? activeFlatUnits.findIndex((u) => u.id === activeUnitMeta.id)
    : -1;
  const activeUnitLesson = activeUnitMeta ? getUnitLesson(activeUnitMeta.id) : undefined;

  const activeSeed = activeSubject
    ? ALL_SUBJECT_SEEDS.find((s) => s.id === activeSubject.id)
    : null;
  const activeNotes = activeSubject
    ? STUDY_NOTES.filter((n) => n.subjectId === activeSubject.id)
    : [];
  const activeNote = activeUnitLesson
    ? unitToStudyNote(activeUnitLesson)
    : activeNotes[0] || null;

  const activeFlashcards = useMemo(() => {
    if (!activeSubject) return [];
    if (cardsScope === 'unit' && activeUnitLesson) {
      return activeUnitLesson.flashcards.map((c) => ({
        ...c,
        tag: activeUnitLesson.titleSi,
      }));
    }
    const fromUnits = getAllSubjectUnitFlashcards(activeSubject.id).map((c) => ({
      front: c.front,
      back: c.back,
      tag: `T${c.term} · ${c.unitTitle}`,
    }));
    const seen = new Set(fromUnits.map((c) => c.front));
    const fromSeed = (activeSeed?.flashcards || [])
      .filter((c) => !seen.has(c.front))
      .map((c) => ({ ...c, tag: activeSubject.nameEn }));
    return [...fromUnits, ...fromSeed];
  }, [activeSubject, activeUnitLesson, activeSeed, cardsScope]);

  const activeSubjectMcqs: QuickQuizQuestion[] = quizQs;
  const currentQuizQ = activeSubjectMcqs[quizIdx] || null;
  const currentQuizSelected = quizAnswers[quizIdx] ?? null;
  const activeAudio = activeSubject
    ? AUDIO_LESSON_TRACKS.find((a) => a.subjectId === activeSubject.id)
    : null;
  const activeProg = activeSubject ? subjectProgress[activeSubject.id] : null;
  const activeCompletedSet = new Set(activeProg?.completedUnitIds || []);

  const overallUnitsDone = SUBJECTS.reduce((sum, s) => {
    return sum + (subjectProgress[s.id]?.completedUnitIds?.length || 0);
  }, 0);
  const overallMcqsDone = SUBJECTS.reduce((sum, s) => {
    return sum + (subjectProgress[s.id]?.mcqsDone || 0);
  }, 0);
  const overallReadiness = calculateSubjectReadiness(
    overallUnitsDone,
    CATALOG_META.totalUnits,
    overallMcqsDone,
    CATALOG_META.totalMcqs
  );

  return (
    <div className="space-y-6 w-full max-w-full min-w-0">
      {/* Header & Overall Syllabus Summary */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 min-w-0">
        <div className="min-w-0">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug break-words">
            පෙළපොත් සහ විෂය නිර්දේශය
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 tabular-nums leading-relaxed break-words">
            {CATALOG_META.totalBooks} textbooks · {CATALOG_META.totalUnits} units ·{' '}
            {ALL_UNIT_LESSONS.length} unique notes · {imageManifest.totalAssets} diagrams ·{' '}
            {downloadedCount}/{CATALOG_META.totalBooks} offline
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80">
            {(['all', 'core', 'optional'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`min-h-[40px] px-3 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab === 'all' ? 'All (11)' : tab === 'core' ? 'Core (5)' : 'Bucket (6)'}
              </button>
            ))}
          </div>

          <div className="relative flex-1 sm:flex-none sm:w-52">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subject or PDF..."
              className="w-full min-h-[44px] rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/80 pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
            />
          </div>
        </div>
      </div>

      {/* Overall Readiness Compact Strip */}
      <div className="rounded-2xl glass-panel p-4 grid grid-cols-3 gap-4 tabular-nums">
        <div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Units Completed</p>
          <p className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
            {overallUnitsDone}
            <span className="text-xs font-normal text-slate-400">
              /{CATALOG_META.totalUnits}
            </span>
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">MCQs Done</p>
          <p className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
            {overallMcqsDone}
            <span className="text-xs font-normal text-slate-400">
              /{CATALOG_META.totalMcqs}
            </span>
          </p>
        </div>
        <div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Readiness</p>
          <p className="mt-0.5 font-display text-lg font-bold text-sky-600 dark:text-sky-400">
            {overallReadiness}%
          </p>
        </div>
      </div>

      {/* Subject Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 w-full min-w-0">
        {filtered.map((subject) => {
          const Icon = ICON_MAP[subject.icon] || BookOpen;
          const entry = TARGETS[subject.id];
          const activePartIdx = selectedPart[subject.id] || 0;
          const activeBook = subject.books[activePartIdx] || subject.books[0];
          const pdfPath = activeBook.pdfPath || `/assets/aistudio/${activeBook.fileName}`;
          const isOffline = Boolean(offlineBooks[activeBook.fileName]);

          const prog = subjectProgress[subject.id];
          const unitsDone = prog?.completedUnitIds?.length || 0;
          const mcqsDone = prog?.mcqsDone || 0;
          const totalUnits = entry?.totalUnits || subject.chaptersCount;
          const targetMcqs = entry?.targetMcqs || 100;
          const unitsPct = Math.min(100, Math.round((unitsDone / totalUnits) * 100));
          const mcqsPct = Math.min(100, Math.round((mcqsDone / targetMcqs) * 100));
          const readinessPct = calculateSubjectReadiness(
            unitsDone,
            totalUnits,
            mcqsDone,
            targetMcqs
          );

          return (
            <motion.article
              key={subject.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl glass-panel p-4 sm:p-5 flex flex-col justify-between transition-colors w-full max-w-full min-w-0 overflow-hidden"
              style={{ borderColor: `${subject.accentHex}38` }}
            >
              <div>
                {/* Top Icon + Language Meta */}
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="h-11 w-11 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${subject.accentHex}1F`,
                      color: subject.accentHex,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {subject.category === 'core' ? 'Core' : 'Bucket'} ·{' '}
                    {subject.languageMode === 'bilingual' ? 'Bilingual' : '100% සිංහල'}
                  </span>
                </div>

                {/* Title & Built-in Syllabus Summary */}
                <h3 className="mt-3.5 font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {subject.nameSi}
                </h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                  {subject.nameEn} · {totalUnits} units · {targetMcqs} MCQs ·{' '}
                  {entry?.targetCards || 40} {entry?.cardsLabelEn || 'cards'}
                </p>

                {entry?.specialFeature && (
                  <p
                    className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold"
                    style={{ color: subject.accentHex }}
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{entry.specialFeature}</span>
                  </p>
                )}

                {/* Merged Part 1 / Part 2 tabs inside ONE card */}
                {subject.books.length > 1 && (
                  <div className="mt-3.5 flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                    {subject.books.map((book, idx) => (
                      <button
                        key={book.fileName}
                        type="button"
                        onClick={() =>
                          setSelectedPart((prev) => ({ ...prev, [subject.id]: idx }))
                        }
                        className={`flex-1 min-h-[38px] px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
                          activePartIdx === idx
                            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {book.partLabel}
                      </button>
                    ))}
                  </div>
                )}

                {/* Mapped PDF Path */}
                <a
                  href={encodeURI(pdfPath)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 hover:bg-slate-200/70 dark:hover:bg-slate-800 px-3 py-2 text-[11px] font-mono text-slate-600 dark:text-slate-300 transition-colors"
                >
                  <span className="truncate">{pdfPath}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </a>

                {/* Syllabus Progress Bars (Synced Offline-First with Firestore) */}
                <div className="mt-4 space-y-2.5 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] tabular-nums">
                      <span className="text-slate-500 dark:text-slate-400">
                        Units (Term 1–3)
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {unitsDone}/{totalUnits}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${unitsPct}%` }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: subject.accentHex }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] tabular-nums">
                      <span className="text-slate-500 dark:text-slate-400">MCQs Done</span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {mcqsDone}/{targetMcqs}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mcqsPct}%` }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-amber-400"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] tabular-nums pt-0.5">
                    <span className="font-medium text-slate-500 dark:text-slate-400">
                      Readiness Score
                    </span>
                    <span
                      className="font-mono font-bold"
                      style={{ color: subject.accentHex }}
                    >
                      {readinessPct}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Links to Syllabus, Notes, Audio, MCQs & Offline PDF */}
              <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-2">
                <div className="flex items-center gap-2 min-w-0">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => openSubjectSheet(subject, 'syllabus')}
                    className="flex-1 min-w-0 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 px-3 text-xs font-semibold transition-opacity cursor-pointer"
                  >
                    <ListChecks className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">Open Syllabus</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() =>
                      onToggleOfflineDownload(activeBook.fileName, activeBook.sizeMB)
                    }
                    className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isOffline
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {isOffline ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Offline</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5" />
                        <span>Save</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Quick Jump Row: Notes / Audio / Cards / MCQs */}
                <div className="grid grid-cols-4 gap-1.5 text-[10px] font-semibold">
                  <button
                    type="button"
                    onClick={() => openSubjectSheet(subject, 'notes')}
                    className="min-h-[38px] rounded-lg bg-slate-100/90 dark:bg-slate-800/80 hover:bg-sky-500/15 text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const track = AUDIO_LESSON_TRACKS.find(
                        (a) => a.subjectId === subject.id
                      );
                      if (track) {
                        onPlayTrack(track);
                      } else {
                        onOpenStudio({ tab: 'teacher', section: 'audio' });
                      }
                    }}
                    className="min-h-[38px] rounded-lg bg-slate-100/90 dark:bg-slate-800/80 hover:bg-sky-500/15 text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    Audio
                  </button>
                  <button
                    type="button"
                    onClick={() => openSubjectSheet(subject, 'cards')}
                    className="min-h-[38px] rounded-lg bg-slate-100/90 dark:bg-slate-800/80 hover:bg-sky-500/15 text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    Cards
                  </button>
                  <button
                    type="button"
                    onClick={() => openSubjectSheet(subject, 'mcqs')}
                    className="min-h-[38px] rounded-lg bg-slate-100/90 dark:bg-slate-800/80 hover:bg-sky-500/15 text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    MCQs
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Mobile-First Bottom Sheet Drawer for Built-In Subject Syllabus */}
      <AnimatePresence>
        {activeSubject && activeEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/75 backdrop-blur-sm sm:p-6"
            onClick={() => setActiveSubject(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[88dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden pb-safe"
            >
              {/* Drag handle on mobile */}
              <div className="sm:hidden flex justify-center pt-2.5">
                <div className="h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />
              </div>

              {/* Header */}
              <div className="flex items-start justify-between gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white truncate">
                    {activeSubject.nameSi}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {activeEntry.nameEn} · {activeCompletedSet.size}/{activeEntry.totalUnits} units ·{' '}
                    {activeProg?.mcqsDone || 0}/{activeEntry.targetMcqs} MCQs
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSubject(null)}
                  className="touch-target rounded-xl hover:bg-slate-200/70 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
                  aria-label="Close syllabus drawer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Guided 4-Step Learning Flow Tabs */}
              <div className="flex gap-1.5 px-4 pt-3 pb-2 overflow-x-auto border-b border-slate-200/70 dark:border-slate-800">
                {[
                  { id: 'syllabus', label: '1. Syllabus' },
                  { id: 'notes', label: '2. Note' },
                  { id: 'cards', label: '3. Cards' },
                  { id: 'mcqs', label: `4. Quiz (${activeSubjectMcqs.length})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDrawerTab(t.id as typeof drawerTab)}
                    className={`min-h-[42px] px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      drawerTab === t.id
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {/* Mapped Textbook Links + Quick Studio Launchers */}
                <div className="flex flex-wrap gap-2">
                  {activeEntry.books.map((b) => (
                    <a
                      key={b.fileName}
                      href={encodeURI(b.pdfPath)}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 text-xs font-medium text-slate-800 dark:text-slate-100 hover:border-sky-400"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-sky-500" />
                      <span>Open {b.partLabel} PDF</span>
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </a>
                  ))}
                  {activeAudio && (
                    <button
                      type="button"
                      onClick={() => onPlayTrack(activeAudio)}
                      className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-sky-500/15 border border-sky-500/35 px-3 text-xs font-semibold text-sky-600 dark:text-sky-300 cursor-pointer"
                    >
                      <Headphones className="h-3.5 w-3.5" />
                      <span>Play Audio Lesson</span>
                    </button>
                  )}
                  {activeEntry.specialFeature && activeEntry.specialFeatureRoute && (
                    <button
                      type="button"
                      onClick={() => {
                        const r = activeEntry.specialFeatureRoute!;
                        setActiveSubject(null);
                        onOpenStudio({
                          tab: r.tab as 'teacher' | 'exam',
                          section: r.section as 'labs' | 'diagrams' | 'arcade',
                          lab: r.lab as 'maths' | 'ict' | 'english' | undefined,
                        });
                      }}
                      className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300 cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{activeEntry.specialFeature}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSubject(null);
                      onOpenStudio({ tab: 'exam', section: 'arcade' });
                    }}
                    className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-amber-500/15 border border-amber-500/35 px-3 text-xs font-semibold text-amber-700 dark:text-amber-300 cursor-pointer"
                  >
                    <Gamepad2 className="h-3.5 w-3.5" />
                    <span>{activeEntry.gamesLabel}</span>
                  </button>
                </div>

                {drawerTab === 'syllabus' && (
                  <div className="space-y-4">
                    {/* Term 1 / Term 2 / Term 3 Selector */}
                    <div className="flex gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                      {activeEntry.terms.map((t) => {
                        const doneInTerm = t.units.filter((u) =>
                          activeCompletedSet.has(u.id)
                        ).length;
                        return (
                          <button
                            key={t.term}
                            type="button"
                            onClick={() => setActiveTerm(t.term as 1 | 2 | 3)}
                            className={`flex-1 min-h-[40px] px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                              activeTerm === t.term
                                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                                : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            Term {t.term} ({doneInTerm}/{t.units.length})
                          </button>
                        );
                      })}
                    </div>

                    {/* Unit Checklist */}
                    {activeEntry.terms
                      .filter((t) => t.term === activeTerm)
                      .map((termObj) => (
                        <div key={termObj.term} className="space-y-2">
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {termObj.labelSi} · {termObj.months}
                          </p>
                          <ul className="divide-y divide-slate-200/70 dark:divide-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden">
                            {termObj.units.map((unit) => {
                              const done = activeCompletedSet.has(unit.id);
                              const isExpanded = expandedUnitId === unit.id;
                              const book =
                                activeEntry.books[unit.bookIdx] || activeEntry.books[0];
                              return (
                                <li
                                  key={unit.id}
                                  className="bg-white/60 dark:bg-slate-900/40"
                                >
                                  <div className="px-3.5 py-3 flex items-center gap-3 min-w-0">
                                    <motion.button
                                      type="button"
                                      whileTap={{ scale: 0.88 }}
                                      onClick={(e) =>
                                        onToggleSyllabusUnit(
                                          activeSubject.id,
                                          unit.id,
                                          e.clientX,
                                          e.clientY
                                        )
                                      }
                                      className={`h-8 w-8 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                                        done
                                          ? 'bg-emerald-500 border-emerald-500 text-white'
                                          : 'border-slate-300 dark:border-slate-600 hover:border-sky-400'
                                      }`}
                                      aria-label={`Mark ${unit.title} complete`}
                                    >
                                      {done && <Check className="h-4 w-4 stroke-[2.5]" />}
                                    </motion.button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedUnitId(isExpanded ? null : unit.id)
                                      }
                                      className="min-w-0 flex-1 text-left cursor-pointer"
                                    >
                                      <p
                                        className={`text-xs sm:text-sm font-medium leading-relaxed break-words ${
                                          done
                                            ? 'line-through text-slate-400'
                                            : 'text-slate-900 dark:text-white'
                                        }`}
                                      >
                                        {unit.title}
                                      </p>
                                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                        {book.partLabel} · p.{unit.page}
                                      </p>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedUnitId(isExpanded ? null : unit.id)
                                      }
                                      className="touch-target rounded-lg text-slate-400 hover:text-sky-500 flex items-center justify-center shrink-0 cursor-pointer"
                                      aria-label={`Show actions for ${unit.title}`}
                                    >
                                      <ChevronDown
                                        className={`h-4 w-4 transition-transform ${
                                          isExpanded ? 'rotate-180 text-sky-500' : ''
                                        }`}
                                      />
                                    </button>
                                  </div>

                                  <AnimatePresence>
                                    {isExpanded && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                      >
                                        <div className="px-3.5 pb-3 pt-1 flex flex-wrap gap-2 border-t border-slate-200/50 dark:border-slate-800/70 bg-slate-50/70 dark:bg-slate-800/35">
                                          <button
                                            type="button"
                                            onClick={() =>
                                              openUnitAction(activeSubject.id, unit.id, 'notes')
                                            }
                                            className="min-h-[38px] inline-flex items-center gap-1 rounded-xl bg-sky-500 text-white px-3 text-xs font-semibold cursor-pointer"
                                          >
                                            <BookOpen className="h-3.5 w-3.5" />
                                            <span>
                                              {activeSubject.languageMode === 'bilingual'
                                                ? 'Read Note →'
                                                : 'සටහන කියවන්න →'}
                                            </span>
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              openUnitAction(activeSubject.id, unit.id, 'cards')
                                            }
                                            className="min-h-[38px] inline-flex items-center gap-1 rounded-xl bg-violet-500/15 text-violet-700 dark:text-violet-300 px-3 text-xs font-semibold cursor-pointer"
                                          >
                                            <Layers className="h-3.5 w-3.5" />
                                            <span>
                                              Flashcards ({getUnitLesson(unit.id)?.flashcards.length || 0})
                                            </span>
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              openUnitAction(activeSubject.id, unit.id, 'mcqs')
                                            }
                                            className="min-h-[38px] inline-flex items-center gap-1 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 px-3 text-xs font-semibold cursor-pointer"
                                          >
                                            <ListChecks className="h-3.5 w-3.5" />
                                            <span>
                                              MCQs ({getUnitLesson(unit.id)?.mcqs.length || 0})
                                            </span>
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              onBookmarkPage(
                                                activeSubject.id,
                                                unit.title,
                                                book.fileName,
                                                unit.page
                                              )
                                            }
                                            className="min-h-[38px] inline-flex items-center gap-1 rounded-xl bg-slate-200/80 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 px-3 text-xs font-medium cursor-pointer"
                                          >
                                            <BookmarkPlus className="h-3.5 w-3.5" />
                                            <span>Bookmark</span>
                                          </button>
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                  </div>
                )}

                {drawerTab === 'notes' && (
                  <div className="space-y-4 w-full min-w-0">
                    {/* Unit Switcher Bar across ALL units in this subject */}
                    {activeFlatUnits.length > 0 && (
                      <div className="rounded-2xl bg-slate-100/90 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 p-2 flex items-center gap-2 min-w-0">
                        <button
                          type="button"
                          disabled={activeUnitIdx <= 0}
                          onClick={() => {
                            const prev = activeFlatUnits[activeUnitIdx - 1];
                            if (prev) {
                              setSelectedUnitId(prev.id);
                              setActiveTerm(prev.term);
                              setRevealedCards({});
                              resetSubjectQuiz(activeSubject.id, prev.id, quizScope);
                            }
                          }}
                          className="min-h-[40px] min-w-[40px] rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer shrink-0"
                          aria-label="Previous unit note"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </button>
                        <select
                          value={activeUnitMeta?.id || ''}
                          onChange={(e) => {
                            const picked = activeFlatUnits.find((u) => u.id === e.target.value);
                            if (picked) {
                              setSelectedUnitId(picked.id);
                              setActiveTerm(picked.term);
                              setRevealedCards({});
                              resetSubjectQuiz(activeSubject.id, picked.id, quizScope);
                            }
                          }}
                          className="flex-1 min-w-0 min-h-[40px] rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2.5 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-sky-400"
                          aria-label="Select unit note"
                        >
                          {activeEntry.terms.map((t) => (
                            <optgroup key={t.term} label={`Term ${t.term} · ${t.labelSi}`}>
                              {t.units.map((u) => (
                                <option key={u.id} value={u.id}>
                                  {u.title} (p.{u.page})
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                        <button
                          type="button"
                          disabled={activeUnitIdx < 0 || activeUnitIdx >= activeFlatUnits.length - 1}
                          onClick={() => {
                            const next = activeFlatUnits[activeUnitIdx + 1];
                            if (next) {
                              setSelectedUnitId(next.id);
                              setActiveTerm(next.term);
                              setRevealedCards({});
                              resetSubjectQuiz(activeSubject.id, next.id, quizScope);
                            }
                          }}
                          className="min-h-[40px] min-w-[40px] rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer shrink-0"
                          aria-label="Next unit note"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}

                    {activeNote ? (
                      <TeacherNote
                        key={activeNote.id}
                        note={activeNote}
                        soundMuted={soundMuted}
                        onStopGlobalAudio={onStopGlobalAudio}
                        onAskTeacher={(sid) => {
                          setActiveSubject(null);
                          onOpenStudio({
                            tab: 'teacher',
                            section: 'notes',
                            lab:
                              sid === 'mathematics'
                                ? 'maths'
                                : sid === 'ict' || sid === 'english'
                                  ? sid
                                  : undefined,
                          });
                        }}
                        onBookmark={(sid, topic, _body) => {
                          const book = activeUnitMeta?.book || activeEntry.books[0];
                          onBookmarkPage(sid, topic, book.fileName, activeUnitMeta?.page || 1);
                        }}
                      />
                    ) : (
                      <TeacherNote
                        note={{
                          id: `note_seed_${activeSubject.id}`,
                          subjectId: activeSubject.id,
                          titleSi: activeSeed?.unitTitle || activeSubject.nameSi,
                          subtitleEn: activeSubject.nameEn,
                          languageMode:
                            activeSubject.languageMode === 'bilingual'
                              ? 'bilingual'
                              : 'sinhala',
                          storyIntro:
                            activeSeed?.noteSummary || activeSubject.descriptionSi,
                          keyPoints: [
                            activeSeed?.noteSummary || activeSubject.descriptionSi,
                          ],
                          memoryTrick:
                            activeSubject.languageMode === 'bilingual'
                              ? 'Review the flashcards next to lock key terms in memory.'
                              : 'පාඩමේ ප්‍රධාන කරුණු මතක තබා ගැනීමට Flashcards පුහුණු වන්න.',
                          modelAnswerTitle:
                            activeSubject.languageMode === 'bilingual'
                              ? 'Quick Revision Tip'
                              : 'කෙටි පුනරීක්ෂණ ඉඟිය',
                          modelAnswerBody:
                            activeSeed?.noteSummary || activeSubject.descriptionSi,
                          examTip:
                            activeSubject.languageMode === 'bilingual'
                              ? 'Complete the interactive MCQs after reading this note.'
                              : 'මෙම සටහන කියවා අවසන් වූ පසු MCQs සහ Term Test පුහුණු වන්න.',
                        }}
                        soundMuted={soundMuted}
                        onStopGlobalAudio={onStopGlobalAudio}
                        onAskTeacher={(sid) => {
                          setActiveSubject(null);
                          onOpenStudio({
                            tab: 'teacher',
                            section: 'notes',
                            lab:
                              sid === 'mathematics'
                                ? 'maths'
                                : sid === 'ict' || sid === 'english'
                                  ? sid
                                  : undefined,
                          });
                        }}
                        onBookmark={(sid, topic, _body) => {
                          const book = activeEntry.books[0];
                          onBookmarkPage(sid, topic, book.fileName, 1);
                        }}
                      />
                    )}
                  </div>
                )}

                {drawerTab === 'cards' && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setCardsScope('unit');
                            setRevealedCards({});
                          }}
                          className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                            cardsScope === 'unit'
                              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          This Unit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setCardsScope('all');
                            setRevealedCards({});
                          }}
                          className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                            cardsScope === 'all'
                              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          All Subject Units
                        </button>
                      </div>
                      {activeFlashcards.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            const allOpen = activeFlashcards.every((fc) => revealedCards[fc.front]);
                            if (allOpen) {
                              setRevealedCards({});
                            } else {
                              const next: Record<string, boolean> = {};
                              activeFlashcards.forEach((fc) => {
                                next[fc.front] = true;
                              });
                              setRevealedCards(next);
                            }
                          }}
                          className="min-h-[36px] inline-flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 px-3 text-[11px] font-semibold text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>
                            {activeFlashcards.every((fc) => revealedCards[fc.front])
                              ? 'Hide All'
                              : 'Reveal All'}
                          </span>
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed break-words">
                      {cardsScope === 'unit' && activeUnitMeta
                        ? `${activeUnitMeta.title} · ${activeFlashcards.length} cards`
                        : `${activeSubject.nameSi} · ${activeFlashcards.length} cards (Target: ${activeEntry.targetCards})`}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeFlashcards.map((fc) => {
                        const isRevealed = Boolean(revealedCards[fc.front]);
                        return (
                          <motion.button
                            key={fc.front}
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            onClick={() =>
                              setRevealedCards((prev) => ({
                                ...prev,
                                [fc.front]: !prev[fc.front],
                              }))
                            }
                            className={`text-left rounded-2xl border p-4 min-w-0 min-h-[108px] flex flex-col justify-between transition-colors cursor-pointer ${
                              isRevealed
                                ? 'bg-emerald-500/10 border-emerald-500/35'
                                : 'bg-sky-500/10 border-sky-500/25 hover:border-sky-400'
                            }`}
                          >
                            <div className="space-y-1">
                              <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 truncate">
                                {fc.tag}
                              </p>
                              <div className="flex items-start gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 leading-relaxed break-words">
                                <Layers className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                                <span>{fc.front}</span>
                              </div>
                            </div>
                            {isRevealed ? (
                              <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white leading-relaxed break-words">
                                {fc.back}
                              </p>
                            ) : (
                              <p className="mt-2 text-xs italic text-slate-500 dark:text-slate-400">
                                {activeSubject.languageMode === 'bilingual'
                                  ? 'Tap to reveal answer...'
                                  : 'පිළිතුර බැලීමට තට්ටු කරන්න...'}
                              </p>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {drawerTab === 'mcqs' && (
                  <div className="space-y-4 min-w-0">
                    {/* This Unit vs Full Subject Quiz Toggle */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setQuizScope('unit');
                            resetSubjectQuiz(activeSubject.id, activeUnitMeta?.id, 'unit');
                          }}
                          className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                            quizScope === 'unit'
                              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          This Unit Quiz
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setQuizScope('all');
                            resetSubjectQuiz(activeSubject.id, activeUnitMeta?.id, 'all');
                          }}
                          className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                            quizScope === 'all'
                              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                              : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          Full Subject Quiz
                        </button>
                      </div>
                      {quizScope === 'unit' && activeUnitMeta && (
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                          {activeUnitMeta.title}
                        </span>
                      )}
                    </div>

                    {activeSubjectMcqs.length === 0 ? (
                      <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-5 text-center space-y-3">
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {activeSubject.languageMode === 'bilingual'
                            ? 'Open Term Test to practice randomized questions.'
                            : 'අහඹු ප්‍රශ්න පුහුණුව සඳහා Term Test විවෘත කරන්න.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveSubject(null);
                            onOpenStudio({
                              tab: 'exam',
                              section: 'term',
                              subjectId: activeSubject.id,
                            });
                          }}
                          className="min-h-[44px] rounded-xl bg-sky-500 text-white px-5 text-xs font-semibold cursor-pointer"
                        >
                          Start Term Test →
                        </button>
                      </div>
                    ) : quizDone ? (
                      (() => {
                        const rightCount = activeSubjectMcqs.reduce(
                          (sum, q, i) => sum + (quizAnswers[i] === q.correctIndex ? 1 : 0),
                          0
                        );
                        const pct = Math.round((rightCount / activeSubjectMcqs.length) * 100);
                        return (
                          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70 p-6 text-center space-y-4">
                            <div className="mx-auto h-14 w-14 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
                              <Trophy className="h-7 w-7" />
                            </div>
                            <div>
                              <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                                {rightCount}/{activeSubjectMcqs.length} ({pct}%)
                              </h4>
                              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                {pct >= 75
                                  ? 'විශිෂ්ටයි පුතේ! දැන් Full Subject Quiz හෝ Term Test එකකට යමු.'
                                  : 'හොඳ උත්සාහයක්! නැවත Shuffle කර පුහුණු වෙමු.'}
                              </p>
                            </div>
                            <div className="flex flex-wrap justify-center gap-2.5">
                              <button
                                type="button"
                                onClick={() =>
                                  resetSubjectQuiz(activeSubject.id, activeUnitMeta?.id, quizScope)
                                }
                                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 text-xs font-semibold cursor-pointer"
                              >
                                <RotateCcw className="h-4 w-4" />
                                <span>Practice Again (Shuffle)</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveSubject(null);
                                  onOpenStudio({
                                    tab: 'exam',
                                    section: 'term',
                                    subjectId: activeSubject.id,
                                  });
                                }}
                                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-4 text-xs font-semibold cursor-pointer"
                              >
                                <GraduationCap className="h-4 w-4" />
                                <span>Start Term Test →</span>
                              </button>
                            </div>
                          </div>
                        );
                      })()
                    ) : (
                      currentQuizQ && (
                        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 p-4 sm:p-5 space-y-4 min-w-0">
                          {/* Quiz Progress Header */}
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                            <span className="font-semibold text-slate-600 dark:text-slate-300">
                              Q{quizIdx + 1}/{activeSubjectMcqs.length} · Subject:{' '}
                              {activeProg?.mcqsDone || 0}/{activeEntry.targetMcqs}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                resetSubjectQuiz(activeSubject.id, activeUnitMeta?.id, quizScope)
                              }
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                            >
                              <RotateCcw className="h-3 w-3" />
                              <span>Shuffle</span>
                            </button>
                          </div>

                          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-sky-500 transition-all duration-300"
                              style={{
                                width: `${Math.round(
                                  ((quizIdx + 1) / activeSubjectMcqs.length) * 100
                                )}%`,
                              }}
                            />
                          </div>

                          <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed break-words">
                            {currentQuizQ.prompt}
                          </p>
                          {currentQuizQ.subPromptEn && (
                            <p className="text-xs italic text-violet-600 dark:text-violet-300 leading-relaxed break-words">
                              {currentQuizQ.subPromptEn}
                            </p>
                          )}

                          {currentQuizQ.questionImage && (
                            <button
                              type="button"
                              onClick={() =>
                                setZoomImg({
                                  src: currentQuizQ.questionImage!,
                                  alt: currentQuizQ.questionImageAltSi || currentQuizQ.prompt,
                                  captionSi: currentQuizQ.questionImageAltSi || currentQuizQ.prompt,
                                })
                              }
                              className="relative w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[#0F172A] cursor-pointer"
                            >
                              <img
                                src={currentQuizQ.questionImage}
                                alt={currentQuizQ.questionImageAltSi || currentQuizQ.prompt}
                                className="w-full max-h-48 object-contain mx-auto"
                                loading="lazy"
                              />
                              <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-slate-950/80 text-white px-2 py-1 text-[10px] font-medium">
                                <Maximize2 className="h-3 w-3" />
                                <span>Zoom</span>
                              </span>
                            </button>
                          )}

                          {/* Interactive Options — Answers Hidden Until Student Picks */}
                          <div className="grid gap-2.5">
                            {currentQuizQ.options.map((option, optIdx) => {
                              const isSelected = currentQuizSelected === optIdx;
                              const isRight = optIdx === currentQuizQ.correctIndex;
                              let cls =
                                'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-700 hover:border-sky-400 text-slate-900 dark:text-slate-100';
                              if (currentQuizSelected !== null) {
                                if (isRight) {
                                  cls =
                                    'bg-emerald-500/15 border-emerald-500/60 text-emerald-700 dark:text-emerald-300';
                                } else if (isSelected && !isRight) {
                                  cls =
                                    'bg-rose-500/15 border-rose-500/60 text-rose-700 dark:text-rose-300';
                                } else {
                                  cls =
                                    'bg-slate-100/50 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800 opacity-60 text-slate-500';
                                }
                              }
                              return (
                                <motion.button
                                  key={`${currentQuizQ.id}_${optIdx}`}
                                  type="button"
                                  whileTap={currentQuizSelected === null ? { scale: 0.985 } : undefined}
                                  disabled={currentQuizSelected !== null}
                                  onClick={(e) => {
                                    if (currentQuizSelected !== null) return;
                                    setQuizAnswers((prev) => ({ ...prev, [quizIdx]: optIdx }));
                                    onAnswerQuestion(
                                      currentQuizQ,
                                      optIdx,
                                      isRight,
                                      e.clientX,
                                      e.clientY
                                    );
                                  }}
                                  className={`w-full min-h-[44px] min-w-0 text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-colors flex items-center justify-between gap-2.5 cursor-pointer ${cls}`}
                                >
                                  <span className="break-words leading-relaxed min-w-0">
                                    {option}
                                  </span>
                                  {currentQuizSelected !== null && isRight && (
                                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                                  )}
                                  {currentQuizSelected !== null && isSelected && !isRight && (
                                    <AlertCircle className="h-4 w-4 text-rose-500 shrink-0" />
                                  )}
                                </motion.button>
                              );
                            })}
                          </div>

                          {/* Explanation Revealed ONLY After Answering */}
                          <AnimatePresence>
                            {currentQuizSelected !== null && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className={`rounded-xl border p-3.5 space-y-2.5 ${
                                  currentQuizSelected === currentQuizQ.correctIndex
                                    ? 'bg-emerald-500/10 border-emerald-500/35'
                                    : 'bg-rose-500/10 border-rose-500/35'
                                }`}
                              >
                                <p className="text-xs font-bold text-slate-900 dark:text-white">
                                  {currentQuizSelected === currentQuizQ.correctIndex
                                    ? 'නිවැරදියි! (+15 XP)'
                                    : 'වැරදියි — Mistake Bank එකට සුරැකුණා'}
                                </p>
                                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed break-words">
                                  නිවැරදි පිළිතුර:{' '}
                                  <strong>{currentQuizQ.options[currentQuizQ.correctIndex]}</strong> —{' '}
                                  {currentQuizQ.explanationSi}
                                </p>
                                {currentQuizQ.explanationImage && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setZoomImg({
                                        src: currentQuizQ.explanationImage!,
                                        alt: currentQuizQ.questionImageAltSi || 'පැහැදිලි කිරීමේ රූපය',
                                        captionSi: currentQuizQ.explanationSi,
                                      })
                                    }
                                    className="relative w-full rounded-xl overflow-hidden border border-slate-200/70 dark:border-slate-700 bg-[#0F172A] cursor-pointer"
                                  >
                                    <img
                                      src={currentQuizQ.explanationImage}
                                      alt="පැහැදිලි කිරීමේ රූපය"
                                      className="w-full max-h-36 object-contain mx-auto"
                                      loading="lazy"
                                    />
                                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-slate-950/80 text-white px-2 py-1 text-[10px] font-medium">
                                      <Maximize2 className="h-3 w-3" />
                                      <span>Zoom</span>
                                    </span>
                                  </button>
                                )}
                                <div className="flex justify-end">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (quizIdx + 1 >= activeSubjectMcqs.length) {
                                        setQuizDone(true);
                                      } else {
                                        setQuizIdx((i) => i + 1);
                                      }
                                    }}
                                    className="min-h-[40px] rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-4 text-xs font-semibold cursor-pointer"
                                  >
                                    {quizIdx + 1 >= activeSubjectMcqs.length
                                      ? 'See Score →'
                                      : 'Next Question →'}
                                  </button>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>

              {/* Sticky Bottom Guided Learning Step Bar */}
              <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md flex items-center justify-between gap-2.5">
                {drawerTab === 'syllabus' ? (
                  <button
                    type="button"
                    onClick={() => setActiveSubject(null)}
                    className="min-h-[44px] px-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
                  >
                    Close
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setDrawerTab(
                        drawerTab === 'mcqs'
                          ? 'cards'
                          : drawerTab === 'cards'
                            ? 'notes'
                            : 'syllabus'
                      )
                    }
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                )}

                {drawerTab === 'mcqs' ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSubject(null);
                      onOpenStudio({
                        tab: 'exam',
                        section: 'term',
                        subjectId: activeSubject.id,
                      });
                    }}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white px-4 text-xs font-bold cursor-pointer"
                  >
                    <GraduationCap className="h-4 w-4 shrink-0" />
                    <span className="truncate">
                      {activeSubject.languageMode === 'bilingual'
                        ? 'Start Term Test →'
                        : 'Term Test පටන් ගන්න →'}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const nextTab =
                        drawerTab === 'syllabus'
                          ? 'notes'
                          : drawerTab === 'notes'
                            ? 'cards'
                            : 'mcqs';
                      if (nextTab === 'mcqs') {
                        setQuizScope('unit');
                        resetSubjectQuiz(activeSubject.id, activeUnitMeta?.id, 'unit');
                      }
                      setDrawerTab(nextTab);
                    }}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-4 text-xs font-bold cursor-pointer"
                  >
                    <span className="truncate">
                      {drawerTab === 'syllabus'
                        ? activeSubject.languageMode === 'bilingual'
                          ? 'Next: Read Study Note'
                          : 'ඊළඟට: සටහන ඉගෙනගන්න'
                        : drawerTab === 'notes'
                          ? activeSubject.languageMode === 'bilingual'
                            ? 'Next: Flashcards'
                            : 'ඊළඟට: Flashcards'
                          : activeSubject.languageMode === 'bilingual'
                            ? 'Next: Practice MCQs'
                            : 'ඊළඟට: MCQs කරන්න'}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ImageLightbox
        src={zoomImg?.src ?? null}
        alt={zoomImg?.alt ?? ''}
        captionSi={zoomImg?.captionSi}
        onClose={() => setZoomImg(null)}
      />
    </div>
  );
}
