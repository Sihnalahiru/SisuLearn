import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Coffee, Flame, Pause, Play, RotateCcw } from 'lucide-react';
import { playCorrectSound, playFanfareSound } from '../lib/sound';

interface PomodoroTimerProps {
  soundMuted: boolean;
  onAwardXp: (amount: number, label: string, celebrate?: boolean) => void;
}

type TimerPhase = 'focus' | 'short' | 'long';

const PHASE_CONFIG: Record<TimerPhase, { labelSi: string; minutes: number; color: string }> = {
  focus: { labelSi: '25 min Focus (අවධානය)', minutes: 25, color: '#38BDF8' },
  short: { labelSi: '5 min Break (කෙටි විවේකය)', minutes: 5, color: '#34D399' },
  long: { labelSi: '15 min Break (දිගු විවේකය)', minutes: 15, color: '#A78BFA' },
};

const STORAGE_KEY = 'sisulearn_pomodoro_v1';

export function PomodoroTimer({ soundMuted, onAwardXp }: PomodoroTimerProps) {
  const [phase, setPhase] = useState<TimerPhase>('focus');
  const [secondsLeft, setSecondsLeft] = useState(PHASE_CONFIG.focus.minutes * 60);
  const [running, setRunning] = useState(false);
  const [sessionsToday, setSessionsToday] = useState(0);
  const [alarmTime, setAlarmTime] = useState('19:30');
  const [alarmEnabled, setAlarmEnabled] = useState(false);
  const [alarmBanner, setAlarmBanner] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.date === new Date().toISOString().slice(0, 10)) {
          setSessionsToday(Number(parsed.sessions || 0));
        }
        if (parsed.alarmTime) setAlarmTime(parsed.alarmTime);
        if (typeof parsed.alarmEnabled === 'boolean') setAlarmEnabled(parsed.alarmEnabled);
      }
    } catch {
      // Ignore
    }
  }, []);

  const persist = (sessions: number, nextAlarmTime: string, nextAlarmEnabled: boolean) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          date: new Date().toISOString().slice(0, 10),
          sessions,
          alarmTime: nextAlarmTime,
          alarmEnabled: nextAlarmEnabled,
        })
      );
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (!soundMuted) {
            if (phase === 'focus') playFanfareSound();
            else playCorrectSound();
          }
          if (phase === 'focus') {
            setSessionsToday((c) => {
              const next = c + 1;
              persist(next, alarmTime, alarmEnabled);
              return next;
            });
            onAwardXp(20, '25m Focus Complete!', true);
            setPhase('short');
            return PHASE_CONFIG.short.minutes * 60;
          }
          setPhase('focus');
          return PHASE_CONFIG.focus.minutes * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase, soundMuted, alarmTime, alarmEnabled, onAwardXp]);

  // Offline daily study alarm check every 20s
  useEffect(() => {
    if (!alarmEnabled) return;
    const id = window.setInterval(() => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      if (hhmm === alarmTime) {
        setAlarmBanner(true);
        if (!soundMuted) playCorrectSound();
      }
    }, 20000);
    return () => window.clearInterval(id);
  }, [alarmEnabled, alarmTime, soundMuted]);

  const switchPhase = (next: TimerPhase) => {
    setRunning(false);
    setPhase(next);
    setSecondsLeft(PHASE_CONFIG[next].minutes * 60);
  };

  const totalSec = PHASE_CONFIG[phase].minutes * 60;
  const pct = Math.min(100, ((totalSec - secondsLeft) / totalSec) * 100);
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const radius = 82;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <section className="rounded-3xl glass-panel p-5 sm:p-7 space-y-6 w-full min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Pomodoro ටයිමරය සහ පාඩම් එලාමය
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Offline 25-min Focus Timer · Break Chimes · +20 XP per session
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-300 px-3 py-1.5 text-xs font-bold tabular-nums">
          <Flame className="h-4 w-4" />
          <span>{sessionsToday} Focus Today</span>
        </div>
      </div>

      {alarmBanner && (
        <div className="rounded-2xl bg-sky-500/15 border border-sky-500/35 p-3.5 flex items-center justify-between gap-3 text-xs">
          <span className="font-semibold text-sky-700 dark:text-sky-300">
            🔔 පුතේ, ඔබේ දෛනික පාඩම් වේලාව ({alarmTime}) පැමිණියා!
          </span>
          <button
            type="button"
            onClick={() => setAlarmBanner(false)}
            className="px-3 py-1 rounded-lg bg-sky-500 text-white font-semibold cursor-pointer shrink-0"
          >
            OK
          </button>
        </div>
      )}

      {/* Phase Tabs */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 max-w-md mx-auto">
        {(['focus', 'short', 'long'] as TimerPhase[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => switchPhase(p)}
            className={`min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              phase === p
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {p === 'focus' ? 'Focus 25m' : p === 'short' ? 'Break 5m' : 'Long 15m'}
          </button>
        ))}
      </div>

      {/* SVG Ring Countdown */}
      <div className="relative mx-auto h-52 w-52 flex items-center justify-center">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-slate-200 dark:text-slate-800"
          />
          <motion.circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={PHASE_CONFIG[phase].color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 0.4 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-4xl font-bold text-slate-900 dark:text-white tabular-nums">
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </span>
          <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {phase === 'focus' ? (
              <Flame className="h-3.5 w-3.5 text-sky-400" />
            ) : (
              <Coffee className="h-3.5 w-3.5 text-emerald-400" />
            )}
            <span>{phase === 'focus' ? 'Focus Time' : 'Rest Time'}</span>
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => setRunning((r) => !r)}
          className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white px-6 text-sm font-bold cursor-pointer"
        >
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
          <span>{running ? 'Pause' : 'Start Focus'}</span>
        </motion.button>
        <button
          type="button"
          onClick={() => switchPhase(phase)}
          className="min-h-[46px] px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 inline-flex items-center justify-center cursor-pointer"
          aria-label="Reset timer"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Offline Study Alarm */}
      <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <Bell className="h-4 w-4 text-amber-500 shrink-0" />
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            Daily Study Alarm
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <input
            type="time"
            value={alarmTime}
            onChange={(e) => {
              setAlarmTime(e.target.value);
              persist(sessionsToday, e.target.value, alarmEnabled);
            }}
            className="min-h-[40px] rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 text-xs font-mono text-slate-900 dark:text-white"
          />
          <button
            type="button"
            onClick={() => {
              const next = !alarmEnabled;
              setAlarmEnabled(next);
              persist(sessionsToday, alarmTime, next);
            }}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
              alarmEnabled
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {alarmEnabled ? 'Alarm ON' : 'Alarm OFF'}
          </button>
        </div>
      </div>
    </section>
  );
}
