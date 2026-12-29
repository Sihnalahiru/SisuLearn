import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calculator,
  Cpu,
  Crown,
  Flame,
  FlaskConical,
  Languages,
  Lock,
  Moon,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import type { BadgeItem } from '../types';

const BADGE_ICONS: Record<string, typeof Award> = {
  Sparkles,
  Flame,
  Crown,
  Calculator,
  Cpu,
  Languages,
  FlaskConical,
  Moon,
  ShieldCheck,
  Zap,
};

interface BadgesModalProps {
  open: boolean;
  badges: BadgeItem[];
  onClose: () => void;
}

export function BadgesModal({ open, badges, onClose }: BadgesModalProps) {
  const unlockedCount = badges.filter((b) => b.unlocked).length;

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
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl glass-panel p-6 shadow-2xl bg-white dark:bg-[#0F172A]"
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Collectible Badges ({unlockedCount}/{badges.length})
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  අඛණ්ඩ පාඩම් සහ විභාග ජයග්‍රහණ සමඟ නව පදක්කම් විවෘත කරන්න!
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close badges"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {badges.map((badge) => {
                const Icon = BADGE_ICONS[badge.icon] || Award;
                return (
                  <div
                    key={badge.id}
                    className={`rounded-2xl border p-4 text-center transition-all ${
                      badge.unlocked
                        ? 'bg-slate-50 dark:bg-slate-800/70 shadow-sm'
                        : 'bg-slate-100/50 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800 opacity-60'
                    }`}
                    style={
                      badge.unlocked ? { borderColor: `${badge.colorHex}66` } : undefined
                    }
                  >
                    <div
                      className="mx-auto h-12 w-12 rounded-2xl flex items-center justify-center"
                      style={{
                        backgroundColor: badge.unlocked
                          ? `${badge.colorHex}22`
                          : 'rgba(148,163,184,0.12)',
                        color: badge.unlocked ? badge.colorHex : '#64748B',
                      }}
                    >
                      {badge.unlocked ? (
                        <Icon className="h-6 w-6" />
                      ) : (
                        <Lock className="h-5 w-5" />
                      )}
                    </div>
                    <h3 className="mt-2.5 text-xs font-bold text-slate-900 dark:text-white">
                      {badge.name}
                    </h3>
                    <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                      {badge.titleSi}
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                      {badge.descriptionSi}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
