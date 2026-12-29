import { motion } from 'framer-motion';
import { BookOpen, Cloud, Lock, Shield, Sparkles } from 'lucide-react';
import { DASHBOARD_HERO_URL } from '../data/curriculum';

interface AuthGateProps {
  loading: boolean;
  errorMessage: string | null;
  onGoogleSignIn: () => void;
}

export function AuthGate({ loading, errorMessage, onGoogleSignIn }: AuthGateProps) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] text-slate-900 dark:text-slate-100 flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-5xl rounded-3xl overflow-hidden glass-panel shadow-2xl grid lg:grid-cols-12 items-stretch">
        {/* Left editorial hero */}
        <div className="relative lg:col-span-7 min-h-[260px] lg:min-h-[540px] bg-slate-900 overflow-hidden">
          <img
            src={DASHBOARD_HERO_URL}
            alt="Quiet evening student study desk with warm lamp"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/60 to-[#0F172A]/25" />
          <div className="relative z-10 h-full flex flex-col justify-between p-6 lg:p-10 text-white">
            <div className="flex items-center gap-3">
              <img
                src="/pwa-192x192.png"
                alt="SisuLearn 10 icon"
                className="h-10 w-10 rounded-xl shadow-lg"
              />
              <span className="font-display text-xl font-bold tracking-tight whitespace-nowrap">
                SisuLearn 10
              </span>
            </div>

            <div className="max-w-lg mt-16 lg:mt-0">
              <p className="text-xs font-medium text-sky-300 tracking-wide">
                Sri Lanka G.C.E. O/L · Grade 10
              </p>
              <h1 className="mt-2 font-display text-3xl lg:text-4xl font-bold leading-tight text-white">
                ආයුබෝවන්! අදත් පියවරෙන් පියවර O/L ජයගමු.
              </h1>
              <p className="mt-3 text-sm text-slate-200/90 leading-relaxed">
                පෙළපොත් 14ම එකම තැනකින්, offline ක්‍රියාකරන ස්මාර්ට් අධ්‍යයන සැලැස්මක්, සිංහල ගුරුතුමියගේ හඬ පැහැදිලි කිරීම් සහ දෙමාපිය ආරක්ෂාව සමඟින්.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-sky-400" />
                  14 Textbooks (68.7 MB)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Cloud className="h-3.5 w-3.5 text-emerald-400" />
                  Offline + Cloud Sync
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-amber-400" />
                  Parent PIN Lock
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right sign-in panel */}
        <div className="lg:col-span-5 p-7 lg:p-10 flex flex-col justify-center bg-white dark:bg-slate-900/90">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-500">
            <Shield className="h-5 w-5" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-white">
            පිවිසෙන්න (Sign In)
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Google ගිණුමෙන් එක් වරක් පිවිසුණු පසු බ්‍රව්සරය වසා දැමුවත් ස්වයංක්‍රීයව Logout නොවේ (Persistent Session).
          </p>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={onGoogleSignIn}
            disabled={loading}
            className="mt-7 w-full inline-flex items-center justify-center gap-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 px-5 py-3.5 text-sm font-semibold shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
          >
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>{loading ? 'පිවිසෙමින් පවතී...' : 'Continue with Google'}</span>
          </motion.button>

          {errorMessage && (
            <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300 leading-relaxed">
              {errorMessage}
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-sky-500 shrink-0" />
              <span>English පමණක් Bilingual; අනෙක් සියලු විෂයයන් 100% සිංහල.</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              Logout, Reset සහ Parent Settings සඳහා Parent PIN අවශ්‍ය වේ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
