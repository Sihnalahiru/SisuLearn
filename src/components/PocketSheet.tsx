import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Search, Volume2 } from 'lucide-react';
import { POCKET_SHEET_ITEMS, type PocketSheetItem } from '../data/advancedLearningData';
import { findPreferredVoice } from '../utils/noteAudio';

interface PocketSheetProps {
  soundMuted: boolean;
}

const PIN_KEY = 'sisulearn_pocket_pins_v1';

const CATS: Array<{ id: 'all' | 'pinned' | PocketSheetItem['category']; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'maths', label: 'Maths Formulas' },
  { id: 'science', label: 'Science Eqs' },
  { id: 'gatha', label: 'Gathas' },
  { id: 'proverb', label: 'Proverbs' },
  { id: 'pinned', label: 'Pinned' },
];

export function PocketSheet({ soundMuted }: PocketSheetProps) {
  const [cat, setCat] = useState<'all' | 'pinned' | PocketSheetItem['category']>('all');
  const [query, setQuery] = useState('');
  const [pinned, setPinned] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PIN_KEY);
      if (raw) setPinned(JSON.parse(raw));
    } catch {
      // Ignore
    }
  }, []);

  const togglePin = (id: string) => {
    const next = pinned.includes(id) ? pinned.filter((x) => x !== id) : [...pinned, id];
    setPinned(next);
    try {
      window.localStorage.setItem(PIN_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const speak = (item: PocketSheetItem) => {
    if (soundMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(item.audioText);
    u.lang = item.audioLang;
    u.rate = 0.92;
    const v = findPreferredVoice(window.speechSynthesis.getVoices(), item.audioLang);
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POCKET_SHEET_ITEMS.filter((item) => {
      if (cat === 'pinned' && !pinned.includes(item.id)) return false;
      if (cat !== 'all' && cat !== 'pinned' && item.category !== cat) return false;
      if (!q) return true;
      return (
        item.titleSi.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.meaningSi.toLowerCase().includes(q)
      );
    });
  }, [cat, query, pinned]);

  return (
    <section className="space-y-4 w-full min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            සූත්‍ර සහ ගාථා පොකට් සටහන
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Quick one-tap revision for Maths, Science, Buddhism Gathas & Sinhala Proverbs
          </p>
        </div>

        <div className="relative sm:w-56">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formula or gatha..."
            className="w-full min-h-[42px] rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 pl-9 pr-3 text-xs text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full">
        {CATS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              cat === c.id
                ? 'bg-sky-500 text-white'
                : 'bg-white/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {c.label}
            {c.id === 'pinned' ? ` (${pinned.length})` : ''}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.map((item) => {
          const isPinned = pinned.includes(item.id);
          return (
            <article
              key={item.id}
              className="rounded-2xl glass-panel p-4 flex flex-col justify-between gap-3 min-w-0"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug break-words">
                    {item.titleSi}
                  </h3>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => togglePin(item.id)}
                      className={`p-2 rounded-lg cursor-pointer ${
                        isPinned
                          ? 'text-amber-500 bg-amber-500/15'
                          : 'text-slate-400 hover:text-amber-500'
                      }`}
                      aria-label="Pin card"
                    >
                      <Bookmark className={`h-4 w-4 ${isPinned ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => speak(item)}
                      className="p-2 rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-300 hover:bg-sky-500 hover:text-white cursor-pointer"
                      aria-label={`Play audio for ${item.titleSi}`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="rounded-xl bg-slate-900 text-sky-300 dark:bg-slate-950/90 border border-slate-700/70 px-3 py-2 text-xs font-mono leading-relaxed break-words">
                  {item.content}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                  {item.meaningSi}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
