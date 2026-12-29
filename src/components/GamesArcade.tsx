import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Gamepad2, RotateCcw, Sparkles, Timer, Zap } from 'lucide-react';
import {
  CATEGORY_SORTER_SETS,
  MEMORY_FLIP_PAIRS,
  PAIR_MATCH_ITEMS,
  SCENARIO_CHALLENGES,
  TRUE_FALSE_BLITZ,
} from '../data/seedData';

type GameId = 'match' | 'sorter' | 'blitz' | 'memory' | 'scenario';

interface GamesArcadeProps {
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}

export function GamesArcade({ onAwardXp }: GamesArcadeProps) {
  const [activeGame, setActiveGame] = useState<GameId>('match');

  return (
    <div className="space-y-5">
      {/* Game Selector Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {[
          { id: 'match', label: 'Pair Match' },
          { id: 'sorter', label: 'Category Sorter' },
          { id: 'blitz', label: 'T/F Speed Blitz' },
          { id: 'memory', label: 'Memory Flip' },
          { id: 'scenario', label: 'Real-Life Scenario' },
        ].map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActiveGame(g.id as GameId)}
            className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeGame === g.id
                ? 'bg-amber-500 text-slate-950'
                : 'bg-white/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {activeGame === 'match' && <PairMatchGame onAwardXp={onAwardXp} />}
      {activeGame === 'sorter' && <CategorySorterGame onAwardXp={onAwardXp} />}
      {activeGame === 'blitz' && <TrueFalseBlitzGame onAwardXp={onAwardXp} />}
      {activeGame === 'memory' && <MemoryFlipGame onAwardXp={onAwardXp} />}
      {activeGame === 'scenario' && <ScenarioChallengeGame onAwardXp={onAwardXp} />}
    </div>
  );
}

/* 1. Pair Match Game */
function PairMatchGame({
  onAwardXp,
}: {
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const rights = useMemo(
    () => [...PAIR_MATCH_ITEMS].reverse(),
    []
  );

  const tryMatch = (rightId: string) => {
    if (!selectedLeft || matched.includes(rightId)) return;
    if (selectedLeft === rightId) {
      const next = [...matched, rightId];
      setMatched(next);
      setSelectedLeft(null);
      if (next.length === PAIR_MATCH_ITEMS.length) {
        onAwardXp(30, 'Pair Match Complete!', true);
      } else {
        onAwardXp(10, 'Matched!');
      }
    } else {
      setSelectedLeft(null);
    }
  };

  return (
    <section className="rounded-3xl glass-panel p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Gamepad2 className="h-4 w-4 text-sky-500" />
          Tap-to-Match ({matched.length}/{PAIR_MATCH_ITEMS.length})
        </h3>
        <button
          type="button"
          onClick={() => {
            setMatched([]);
            setSelectedLeft(null);
          }}
          className="text-xs text-slate-500 hover:text-white cursor-pointer"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2.5">
          {PAIR_MATCH_ITEMS.map((item) => {
            const done = matched.includes(item.id);
            const active = selectedLeft === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                disabled={done}
                onClick={() => setSelectedLeft(item.id)}
                className={`min-h-[48px] w-full rounded-xl px-3 text-xs font-semibold border transition-colors cursor-pointer ${
                  done
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500 opacity-70'
                    : active
                      ? 'bg-sky-500 border-sky-400 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white'
                }`}
              >
                {item.left}
              </motion.button>
            );
          })}
        </div>
        <div className="space-y-2.5">
          {rights.map((item) => {
            const done = matched.includes(item.id);
            return (
              <motion.button
                key={`r_${item.id}`}
                type="button"
                whileTap={{ scale: 0.96 }}
                disabled={done}
                onClick={() => tryMatch(item.id)}
                className={`min-h-[48px] w-full rounded-xl px-3 text-xs font-medium border transition-colors cursor-pointer ${
                  done
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500 opacity-70'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:border-sky-400'
                }`}
              >
                {item.right}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 2. Category Sorter Game (Mobile Tap-to-Sort) */
function CategorySorterGame({
  onAwardXp,
}: {
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}) {
  const [setIdx, setSetIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const currentSet = CATEGORY_SORTER_SETS[setIdx];
  const currentItem = currentSet.items[itemIdx];
  const done = itemIdx >= currentSet.items.length;

  const chooseBucket = (bucket: 'A' | 'B') => {
    if (done) return;
    const ok = currentItem.answer === bucket;
    if (ok) {
      setScore((s) => s + 1);
      setFeedback('නිවැරදියි! (+10 XP)');
      onAwardXp(10, 'Sorted!');
    } else {
      setFeedback('වැරදියි! ඊළඟ එකට යමු.');
    }
    if (itemIdx + 1 >= currentSet.items.length) {
      onAwardXp(20, 'Sorter Complete!', true);
    }
    setItemIdx((i) => i + 1);
  };

  return (
    <section className="rounded-3xl glass-panel p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          {currentSet.title}
        </h3>
        <button
          type="button"
          onClick={() => {
            setSetIdx((i) => (i + 1) % CATEGORY_SORTER_SETS.length);
            setItemIdx(0);
            setScore(0);
            setFeedback(null);
          }}
          className="text-xs font-medium text-sky-500 cursor-pointer"
        >
          Switch Topic
        </button>
      </div>

      {done ? (
        <div className="py-6 text-center space-y-3">
          <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-500" />
          <p className="text-sm font-bold text-slate-900 dark:text-white tabular-nums">
            Score: {score}/{currentSet.items.length}
          </p>
          <button
            type="button"
            onClick={() => {
              setItemIdx(0);
              setScore(0);
              setFeedback(null);
            }}
            className="min-h-[44px] px-5 rounded-xl bg-sky-500 text-white text-xs font-semibold cursor-pointer"
          >
            Play Again
          </button>
        </div>
      ) : (
        <div className="space-y-4 text-center">
          <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 py-8 px-4">
            <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              Item {itemIdx + 1} / {currentSet.items.length}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {currentItem.label}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => chooseBucket('A')}
              className="min-h-[52px] rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm cursor-pointer"
            >
              {currentSet.catA}
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => chooseBucket('B')}
              className="min-h-[52px] rounded-2xl bg-violet-500 hover:bg-violet-400 text-white font-semibold text-sm cursor-pointer"
            >
              {currentSet.catB}
            </motion.button>
          </div>
          {feedback && (
            <p className="text-xs font-medium text-emerald-500">{feedback}</p>
          )}
        </div>
      )}
    </section>
  );
}

/* 3. True/False Speed Blitz (5s per question + Combo XP) */
function TrueFalseBlitzGame({
  onAwardXp,
}: {
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [combo, setCombo] = useState(0);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!started || done) return;
    const t = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setCombo(0);
          setNote('Time up!');
          if (idx + 1 >= TRUE_FALSE_BLITZ.length) setDone(true);
          else setIdx((i) => i + 1);
          return 5;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [started, done, idx]);

  const answer = (val: boolean) => {
    const cur = TRUE_FALSE_BLITZ[idx];
    if (val === cur.answer) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      const pts = 10 + (nextCombo >= 3 ? 5 : 0);
      onAwardXp(pts, nextCombo >= 3 ? `Combo x${nextCombo}!` : 'Correct!');
      setNote(`✓ ${cur.explainSi}`);
    } else {
      setCombo(0);
      setNote(`✗ ${cur.explainSi}`);
    }

    if (idx + 1 >= TRUE_FALSE_BLITZ.length) {
      setDone(true);
      onAwardXp(20, 'Speed Blitz Finished!', true);
    } else {
      setIdx((i) => i + 1);
      setTimeLeft(5);
    }
  };

  if (!started) {
    return (
      <section className="rounded-3xl glass-panel p-8 text-center space-y-4">
        <Zap className="mx-auto h-10 w-10 text-amber-500" />
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          True / False Speed Blitz
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          5 seconds per question · Build Combo x3 for bonus XP!
        </p>
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            setDone(false);
            setIdx(0);
            setCombo(0);
            setTimeLeft(5);
          }}
          className="min-h-[48px] px-6 rounded-2xl bg-amber-500 text-slate-950 font-bold text-sm cursor-pointer"
        >
          Start Blitz
        </button>
      </section>
    );
  }

  if (done) {
    return (
      <section className="rounded-3xl glass-panel p-8 text-center space-y-3">
        <Sparkles className="mx-auto h-9 w-9 text-amber-400" />
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Blitz Complete!
        </h3>
        <p className="text-xs text-slate-500">{note}</p>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setCombo(0);
            setTimeLeft(5);
            setDone(false);
          }}
          className="min-h-[44px] px-5 rounded-xl bg-sky-500 text-white text-xs font-semibold cursor-pointer"
        >
          Play Again
        </button>
      </section>
    );
  }

  const cur = TRUE_FALSE_BLITZ[idx];
  return (
    <section className="rounded-3xl glass-panel p-5 space-y-4 text-center">
      <div className="flex items-center justify-between text-xs tabular-nums">
        <span className="font-semibold text-amber-500">Combo x{combo}</span>
        <span className="inline-flex items-center gap-1 font-mono font-bold text-rose-500">
          <Timer className="h-3.5 w-3.5" />
          {timeLeft}s
        </span>
      </div>
      <p className="font-display text-lg font-bold text-slate-900 dark:text-white py-4">
        {cur.q}
      </p>
      <div className="grid grid-cols-2 gap-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => answer(true)}
          className="min-h-[52px] rounded-2xl bg-emerald-500 text-slate-950 font-bold text-sm cursor-pointer"
        >
          TRUE (සත්‍ය)
        </motion.button>
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => answer(false)}
          className="min-h-[52px] rounded-2xl bg-rose-500 text-white font-bold text-sm cursor-pointer"
        >
          FALSE (අසත්‍ය)
        </motion.button>
      </div>
      {note && <p className="text-xs text-slate-500 dark:text-slate-300">{note}</p>}
    </section>
  );
}

/* 4. Memory Flip Cards (3x4 Mobile Grid) */
function MemoryFlipGame({
  onAwardXp,
}: {
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}) {
  const [cards, setCards] = useState(() =>
    [...MEMORY_FLIP_PAIRS]
      .map((c, i) => ({ ...c, uid: `${c.pairId}_${i}`, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
  );
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);

  const handleFlip = (uid: string, pairId: string) => {
    if (flipped.length >= 2 || flipped.includes(uid) || matchedPairs.includes(pairId)) {
      return;
    }
    const nextFlipped = [...flipped, uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const first = cards.find((c) => c.uid === nextFlipped[0]);
      if (first && first.pairId === pairId) {
        const nextMatched = [...matchedPairs, pairId];
        setMatchedPairs(nextMatched);
        setFlipped([]);
        if (nextMatched.length === 6) {
          onAwardXp(35, 'Memory Master!', true);
        } else {
          onAwardXp(10, 'Pair Found!');
        }
      } else {
        window.setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  const reset = () => {
    setCards(
      [...MEMORY_FLIP_PAIRS]
        .map((c, i) => ({ ...c, uid: `${c.pairId}_${i}`, sort: Math.random() }))
        .sort((a, b) => a.sort - b.sort)
    );
    setFlipped([]);
    setMatchedPairs([]);
  };

  return (
    <section className="rounded-3xl glass-panel p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white tabular-nums">
          Memory Flip ({matchedPairs.length}/6 pairs)
        </h3>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 text-xs font-medium text-sky-500 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {cards.map((card) => {
          const revealed =
            flipped.includes(card.uid) || matchedPairs.includes(card.pairId);
          return (
            <motion.button
              key={card.uid}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => handleFlip(card.uid, card.pairId)}
              className={`min-h-[68px] rounded-2xl border p-2 text-xs font-semibold flex items-center justify-center text-center transition-colors cursor-pointer ${
                matchedPairs.includes(card.pairId)
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                  : revealed
                    ? 'bg-sky-500 text-white border-sky-400'
                    : 'bg-slate-200/80 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400'
              }`}
            >
              {revealed ? card.text : '?'}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

/* 5. Real-Life Scenario Challenges */
function ScenarioChallengeGame({
  onAwardXp,
}: {
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}) {
  const [chosen, setChosen] = useState<Record<string, number>>({});

  return (
    <div className="space-y-4">
      {SCENARIO_CHALLENGES.map((sc) => {
        const picked = chosen[sc.id];
        return (
          <section key={sc.id} className="rounded-3xl glass-panel p-5 space-y-3">
            <p className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
              {sc.subject}
            </p>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {sc.titleSi}
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {sc.storySi}
            </p>

            <div className="grid gap-2.5 pt-1">
              {sc.options.map((opt, idx) => {
                const isPicked = picked === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      setChosen((prev) => ({ ...prev, [sc.id]: idx }));
                      if (opt.correct) {
                        onAwardXp(25, 'Scenario Solved!', true);
                      }
                    }}
                    className={`min-h-[48px] text-left rounded-xl border px-4 text-sm font-medium transition-colors cursor-pointer ${
                      isPicked
                        ? opt.correct
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-500/20 border-rose-500 text-rose-600 dark:text-rose-300'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {picked !== undefined && (
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300 pt-1">
                {sc.options[picked].feedbackSi}
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
