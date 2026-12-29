import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, CloudOff, Info } from 'lucide-react';
import type { FloatingXpItem, ToastMessage } from '../types';

interface ToastStackProps {
  toasts: ToastMessage[];
  xpPopups: FloatingXpItem[];
}

export function ToastStack({ toasts, xpPopups }: ToastStackProps) {
  return (
    <>
      {/* Sleek corner toast notifications */}
      <div
        className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none max-w-xs"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 30, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 30, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700/80 shadow-lg backdrop-blur-md px-3.5 py-2.5 text-xs font-medium text-slate-900 dark:text-slate-100"
            >
              {toast.tone === 'success' && (
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              )}
              {toast.tone === 'warning' && (
                <CloudOff className="h-4 w-4 text-amber-500 shrink-0" />
              )}
              {toast.tone === 'info' && <Info className="h-4 w-4 text-sky-500 shrink-0" />}
              <span>{toast.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Floating +XP popups */}
      <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
        <AnimatePresence>
          {xpPopups.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 0, scale: 0.85 }}
              animate={{ opacity: 1, y: -56, scale: 1.08 }}
              exit={{ opacity: 0, y: -90, scale: 0.9 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ left: item.x, top: item.y }}
              className="fixed -translate-x-1/2 font-display font-bold text-base text-amber-500 dark:text-amber-400 drop-shadow-[0_2px_10px_rgba(251,191,36,0.45)] tabular-nums"
            >
              +{item.amount} XP
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
