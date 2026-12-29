import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookmarkPlus,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  Feather,
  FlaskConical,
  Globe2,
  Languages,
  Scale,
  Search,
  Sprout,
  Sun,
  TrendingUp,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CATALOG_META, SUBJECTS } from '../data/curriculum';
import type { SubjectBook, SubjectItem } from '../types';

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

interface SubjectLibraryProps {
  offlineBooks: Record<string, boolean>;
  onToggleOfflineDownload: (fileName: string, sizeMB: number) => void;
  onBookmarkPage: (subjectId: string, topic: string, pdfFile: string, page: number) => void;
}

export function SubjectLibrary({
  offlineBooks,
  onToggleOfflineDownload,
  onBookmarkPage,
}: SubjectLibraryProps) {
  const [filter, setFilter] = useState<'all' | 'core' | 'optional'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPart, setSelectedPart] = useState<Record<string, number>>({});
  const [activeReader, setActiveReader] = useState<{
    subject: SubjectItem;
    book: SubjectBook;
  } | null>(null);
  const [readerPage, setReaderPage] = useState(1);
  const [readerZoom, setReaderZoom] = useState(100);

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

  const openReader = (subject: SubjectItem, book: SubjectBook) => {
    setActiveReader({ subject, book });
    setReaderPage(1);
    setReaderZoom(100);
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            පෙළපොත් පුස්තකාලය (Textbooks)
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 tabular-nums">
            {CATALOG_META.totalBooks} Grade 10 PDFs · {CATALOG_META.totalSizeMB} MB total ·{' '}
            {downloadedCount}/{CATALOG_META.totalBooks} cached for offline
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Interactive segmented filter */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80">
            {(['all', 'core', 'optional'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              className="w-full rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/80 pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
            />
          </div>
        </div>
      </div>

      {/* Subject Grid */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((subject) => {
          const Icon = ICON_MAP[subject.icon] || BookOpen;
          const activePartIdx = selectedPart[subject.id] || 0;
          const activeBook = subject.books[activePartIdx] || subject.books[0];
          const isOffline = Boolean(offlineBooks[activeBook.fileName]);

          return (
            <motion.article
              key={subject.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl glass-panel p-5 flex flex-col justify-between transition-colors"
              style={{
                borderColor: `${subject.accentHex}38`,
              }}
            >
              <div>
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
                    {subject.category === 'core' ? 'Core' : 'Optional'} ·{' '}
                    {subject.languageMode === 'bilingual' ? 'Bilingual' : '100% සිංහල'}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {subject.nameSi}
                </h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {subject.nameEn} · {subject.chaptersCount} chapters
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {subject.descriptionSi}
                </p>

                {/* Merged Part 1 / Part 2 tabs inside ONE card */}
                {subject.books.length > 1 && (
                  <div className="mt-4 flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                    {subject.books.map((book, idx) => (
                      <button
                        key={book.fileName}
                        type="button"
                        onClick={() =>
                          setSelectedPart((prev) => ({ ...prev, [subject.id]: idx }))
                        }
                        className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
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

                <div className="mt-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate tabular-nums">
                  {activeBook.fileName} · {activeBook.sizeMB} MB · {activeBook.pages}p
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => openReader(subject, activeBook)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 px-3 py-2.5 text-xs font-semibold transition-opacity whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Open PDF</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    onToggleOfflineDownload(activeBook.fileName, activeBook.sizeMB)
                  }
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
            </motion.article>
          );
        })}
      </div>

      {/* In-App PDF Reader Drawer / Placeholder (react-pdf slot) */}
      <AnimatePresence>
        {activeReader && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6"
            onClick={() => setActiveReader(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl glass-panel shadow-2xl overflow-hidden bg-white dark:bg-[#0F172A]"
            >
              {/* Reader toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {activeReader.subject.nameSi} — {activeReader.book.partLabelSi}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                    {activeReader.book.fileName} · {activeReader.subject.voice}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReaderZoom((z) => Math.max(75, z - 15))}
                    className="p-2 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="text-xs font-mono tabular-nums w-11 text-center">
                    {readerZoom}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setReaderZoom((z) => Math.min(150, z + 15))}
                    className="p-2 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onBookmarkPage(
                        activeReader.subject.id,
                        `${activeReader.subject.nameSi} · පිටුව ${readerPage}`,
                        activeReader.book.fileName,
                        readerPage
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400 px-3 py-1.5 text-xs font-medium hover:bg-sky-500/25 cursor-pointer"
                  >
                    <BookmarkPlus className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Ask Later</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveReader(null)}
                    className="p-2 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                    aria-label="Close Reader"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Reader Canvas */}
              <div className="flex-1 overflow-y-auto p-6 bg-slate-100 dark:bg-slate-950/60">
                <div
                  className="mx-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-10 transition-transform origin-top"
                  style={{
                    maxWidth: `${Math.round((680 * readerZoom) / 100)}px`,
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <span>SisuLearn 10 In-App PDF Reader (`react-pdf` ready)</span>
                    <span className="tabular-nums">
                      Page {readerPage} / {activeReader.book.pages}
                    </span>
                  </div>

                  <h4 className="mt-6 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {activeReader.book.chapters[
                      (readerPage - 1) % activeReader.book.chapters.length
                    ] || activeReader.subject.nameSi}
                  </h4>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeReader.subject.languageMode === 'bilingual'
                      ? 'Bilingual English Mode active (en-GB-SoniaNeural): Place the actual PDF file inside /public/books/ to render full textbook pages natively with react-pdf and offline Service Worker caching.'
                      : '100% සිංහල මාධ්‍ය පෙළපොත් කියවනය (si-LK-ThiliniNeural): සම්පූර්ණ PDF පිටු බැලීමට අදාළ PDF ගොනුව /public/books/ වෙත එක් කළ පසු මෙතැනින් offline කියවිය හැකිය.'}
                  </p>

                  <div className="mt-6 grid sm:grid-cols-2 gap-3">
                    {activeReader.book.chapters.map((chapter, idx) => (
                      <button
                        key={chapter}
                        type="button"
                        onClick={() =>
                          setReaderPage(
                            Math.min(
                              activeReader.book.pages,
                              Math.max(1, idx * 24 + 1)
                            )
                          )
                        }
                        className="text-left rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-sky-500/10 border border-slate-200 dark:border-slate-700/60 px-3.5 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                      >
                        <span className="text-slate-400 mr-2 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        {chapter}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Page Controls */}
              <div className="flex items-center justify-between px-5 py-3 border-t border-slate-200 dark:border-slate-800 text-xs">
                <button
                  type="button"
                  onClick={() => setReaderPage((p) => Math.max(1, p - 1))}
                  disabled={readerPage <= 1}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 bg-slate-100 dark:bg-slate-800 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </button>
                <span className="tabular-nums text-slate-500 dark:text-slate-400">
                  Page {readerPage} of {activeReader.book.pages}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setReaderPage((p) => Math.min(activeReader.book.pages, p + 1))
                  }
                  disabled={readerPage >= activeReader.book.pages}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 bg-slate-100 dark:bg-slate-800 disabled:opacity-40 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
