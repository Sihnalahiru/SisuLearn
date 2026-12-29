import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Gift, X } from 'lucide-react';

interface DailyRewardModalProps {
  open: boolean;
  streak: number;
  bonusXp: number;
  onClaim: () => void;
  onClose: () => void;
}

export function DailyRewardModal({
  open,
  streak,
  bonusXp,
  onClaim,
  onClose,
}: DailyRewardModalProps) {
  const days = [1, 2, 3, 4, 5, 6, 7];
  const activeDay = Math.min(7, ((streak - 1) % 7) + 1);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 18 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl glass-panel p-6 shadow-2xl text-center relative overflow-hidden"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <motion.div
              animate={{ rotate: [0, -6, 6, -4, 0], scale: [1, 1.06, 1] }}
              transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 2.5 }}
              className="mx-auto h-16 w-16 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center"
            >
              <Gift className="h-8 w-8" />
            </motion.div>

            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
              දෛනික ත්‍යාගය සූදානම්!
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              අඛණ්ඩව පාඩම් කිරීම වෙනුවෙන් ඔබට <span className="font-semibold text-amber-500 tabular-nums">+{bonusXp} XP</span> හිමිවුණා.
            </p>

            {/* 7-day visual streak strip */}
            <div className="mt-5 grid grid-cols-7 gap-1.5">
              {days.map((d) => {
                const earned = d <= activeDay;
                return (
                  <div
                    key={d}
                    className={`rounded-xl py-2.5 px-1 border text-center transition-colors ${
                      earned
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-500 dark:text-amber-300'
                        : 'bg-slate-100/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/60 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <div className="text-[10px] font-medium">D{d}</div>
                    <Flame className={`mx-auto mt-1 h-3.5 w-3.5 ${earned ? 'fill-amber-400 text-amber-400' : 'opacity-30'}`} />
                  </div>
                );
              })}
            </div>

            <div className="mt-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Current Streak: {streak} {streak === 1 ? 'day' : 'days'}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={onClaim}
              className="mt-5 w-full rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold py-3 text-sm transition-colors cursor-pointer"
            >
              +{bonusXp} XP ලබාගන්න
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
