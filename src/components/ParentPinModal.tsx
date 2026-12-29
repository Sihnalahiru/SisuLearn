import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Delete, Lock, ShieldCheck, X } from 'lucide-react';
import { hashParentPin } from '../lib/security';
import { playTapSound, playWrongSound } from '../lib/sound';

interface ParentPinModalProps {
  open: boolean;
  actionTitle: string;
  actionDescription?: string;
  expectedPinHash: string;
  onSuccess: () => void;
  onClose: () => void;
}

export function ParentPinModal({
  open,
  actionTitle,
  actionDescription,
  expectedPinHash,
  onSuccess,
  onClose,
}: ParentPinModalProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    if (open) {
      setPin('');
      setError('');
      setVerifying(false);
    }
  }, [open]);

  const verify = async (candidate: string) => {
    if (candidate.length < 4) return;
    setVerifying(true);
    setError('');
    try {
      const hashed = await hashParentPin(candidate);
      if (hashed === expectedPinHash) {
        onSuccess();
        onClose();
      } else {
        playWrongSound();
        setError('වැරදි PIN අංකයකි. දෙමාපියන්ගෙන් නිවැරදි PIN අංකය ලබා ගන්න.');
        setPin('');
      }
    } finally {
      setVerifying(false);
    }
  };

  const pushDigit = (digit: string) => {
    if (pin.length >= 6 || verifying) return;
    playTapSound();
    const next = pin + digit;
    setPin(next);
    setError('');
    if (next.length === 4 && expectedPinHash.length > 0) {
      // Auto-check at 4 digits for effortless parent UX
      hashParentPin(next).then((hashed) => {
        if (hashed === expectedPinHash) {
          onSuccess();
          onClose();
        }
      });
    }
  };

  const popDigit = () => {
    if (verifying) return;
    playTapSound();
    setPin((prev) => prev.slice(0, -1));
    setError('');
  };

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
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl glass-panel p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Parent Lock
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {actionTitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {actionDescription && (
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {actionDescription}
              </p>
            )}

            {/* PIN dot display */}
            <div className="mt-5 flex items-center justify-center gap-3">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`h-3.5 w-3.5 rounded-full transition-all duration-150 ${
                    idx < pin.length
                      ? 'bg-sky-500 scale-110 shadow-[0_0_12px_rgba(56,189,248,0.6)]'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              ))}
              {pin.length > 4 &&
                Array.from({ length: pin.length - 4 }).map((_, i) => (
                  <div key={`extra_${i}`} className="h-3.5 w-3.5 rounded-full bg-sky-500" />
                ))}
            </div>

            <div className="mt-3 min-h-[20px] text-center text-xs text-rose-500 font-medium">
              {error}
            </div>

            {/* Touch-friendly keypad */}
            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <motion.button
                  key={digit}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => pushDigit(digit)}
                  className="h-12 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 text-lg font-semibold tabular-nums text-slate-900 dark:text-white transition-colors cursor-pointer"
                >
                  {digit}
                </motion.button>
              ))}
              <button
                type="button"
                onClick={popDigit}
                className="h-12 rounded-xl bg-slate-100/70 hover:bg-slate-200 dark:bg-slate-800/50 dark:hover:bg-slate-700/70 flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer"
                aria-label="Backspace"
              >
                <Delete className="h-5 w-5" />
              </button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => pushDigit('0')}
                className="h-12 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 text-lg font-semibold tabular-nums text-slate-900 dark:text-white transition-colors cursor-pointer"
              >
                0
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => verify(pin)}
                disabled={pin.length < 4 || verifying}
                className="h-12 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Verify PIN"
              >
                <ShieldCheck className="h-5 w-5" />
              </motion.button>
            </div>

            <p className="mt-4 text-center text-[11px] text-slate-500 dark:text-slate-400">
              Default setup PIN: <span className="font-mono tabular-nums">1234</span> (changeable in Parent Settings)
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
