import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HardDrive,
  Lock,
  LogOut,
  MessageSquare,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { isAdminEmail } from '../lib/firebase';
import { hashParentPin } from '../lib/security';
import type {
  BadgeItem,
  MistakeItem,
  SubjectSyllabusProgress,
  UserProgressState,
} from '../types';
import { BadgesModal } from './BadgesModal';
import { ParentReportCard } from './ParentReportCard';
import { ProgressAnalytics } from './ProgressAnalytics';
import { PWAInstallButton } from './PWAInstallButton';
import { SmartPredictor } from './SmartPredictor';

interface ParentSettingsViewProps {
  profile: UserProgressState;
  subjectProgress: Record<string, SubjectSyllabusProgress>;
  mistakes: MistakeItem[];
  badges: BadgeItem[];
  userEmail: string | null | undefined;
  isOnline: boolean;
  onStartFocusPractice?: (subjectId: string) => void;
  onToggleTheme: () => void;
  onToggleMute: () => void;
  onRequestParentAction: (
    title: string,
    description: string,
    callback: () => void
  ) => void;
  onUpdateParentSettings: (updates: {
    whatsappPhone?: string;
    dailyReportTime?: string;
    reportEnabled?: boolean;
    parentPinHash?: string;
  }) => void;
  onClearOfflineCache: () => void;
  onResetProgress: () => void;
  onLogout: () => void;
  onToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
}

export function ParentSettingsView({
  profile,
  subjectProgress,
  mistakes,
  badges,
  userEmail,
  isOnline,
  onStartFocusPractice,
  onToggleTheme,
  onToggleMute,
  onRequestParentAction,
  onUpdateParentSettings,
  onClearOfflineCache,
  onResetProgress,
  onLogout,
  onToast,
}: ParentSettingsViewProps) {
  const [phoneInput, setPhoneInput] = useState(profile.whatsappPhone);
  const [timeInput, setTimeInput] = useState(profile.dailyReportTime);
  const [reportEnabled, setReportEnabled] = useState(profile.reportEnabled);
  const [newPin, setNewPin] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [showBadges, setShowBadges] = useState(false);

  const isAdmin = isAdminEmail(userEmail);
  const offlineBookCount = Object.values(profile.offlineBooks).filter(Boolean).length;
  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;

  const weeklyMinutes = [
    { label: 'Mon', min: 35 },
    { label: 'Tue', min: 48 },
    { label: 'Wed', min: 42 },
    { label: 'Thu', min: 55 },
    { label: 'Fri', min: 30 },
    { label: 'Sat', min: 60 },
    { label: 'Today', min: profile.studyMinutesToday },
  ];

  const handleSaveWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    onRequestParentAction(
      'Save WhatsApp Report Settings',
      'Enter Parent PIN to update the automated daily WhatsApp report configuration.',
      () => {
        onUpdateParentSettings({
          whatsappPhone: phoneInput.trim() || '+94712500564',
          dailyReportTime: timeInput,
          reportEnabled,
        });
        onToast('WhatsApp settings saved', 'success');
      }
    );
  };

  const handleUpdatePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4,6}$/.test(newPin.trim())) {
      onToast('PIN must be 4–6 digits', 'warning');
      return;
    }
    const targetPin = newPin.trim();
    onRequestParentAction(
      'Change Parent PIN',
      'Enter your current Parent PIN first to set a new PIN.',
      async () => {
        const nextHash = await hashParentPin(targetPin);
        onUpdateParentSettings({ parentPinHash: nextHash });
        setNewPin('');
        onToast('Parent PIN updated', 'success');
      }
    );
  };

  const handleClearStorage = async () => {
    if (typeof window !== 'undefined' && 'caches' in window) {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.includes('pdf') || k.includes('audio'))
          .map((k) => caches.delete(k))
      );
    }
    onClearOfflineCache();
    onToast('Offline PDF & audio cache cleared', 'info');
  };

  const sampleMessage = [
    '📘 *SisuLearn 10 — දෛනික ප්‍රගති වාර්තාව*',
    `📅 දිනය: ${new Date().toISOString().slice(0, 10)}`,
    `⏱ අධ්‍යයන කාලය: *${profile.studyMinutesToday} මිනිත්තු*`,
    `✅ සම්පූර්ණ කළ පාඩම්: *${profile.completedLessonsCount}*`,
    `📝 ප්‍රශ්නාවලි සාමාන්‍යය: *${profile.quizAvgScore}%*`,
    `🔥 අඛණ්ඩ දින (Streak): *${profile.streak} දින*`,
    `📌 වැඩි අවධානයක් අවශ්‍ය විෂයය: *${profile.weakestSubject}*`,
  ].join('\n');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          ප්‍රගතිය සහ දෙමාපිය සැකසුම්
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Signed in as {userEmail || 'Student'} · {isOnline ? 'Cloud Sync Active' : 'Offline Mode (IndexedDB)'}
        </p>
      </div>

      {isAdmin && (
        <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
          <div className="text-xs">
            <p className="font-semibold text-emerald-700 dark:text-emerald-300">
              Admin Whitelist Access Verified
            </p>
            <p className="text-slate-600 dark:text-slate-300 mt-0.5">
              Full read/write Firestore rules enabled for {userEmail}.
            </p>
          </div>
        </div>
      )}

      {/* O/L Readiness Score Analytics + Badges Launcher */}
      <ProgressAnalytics
        profile={profile}
        subjectProgress={subjectProgress}
        unlockedBadgesCount={unlockedBadgesCount}
        totalBadgesCount={badges.length}
        onOpenBadges={() => setShowBadges(true)}
      />

      {/* Smart Exam Predictor & Weak-Topic Weekly Plan */}
      <SmartPredictor
        subjectProgress={subjectProgress}
        mistakes={mistakes}
        onStartFocusPractice={onStartFocusPractice}
      />

      {/* Parent Weekly Report Card (PDF Print / WhatsApp Share) */}
      <ParentReportCard
        profile={profile}
        subjectProgress={subjectProgress}
        mistakes={mistakes}
      />

      {/* Weekly Minutes & Preferences */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-3xl glass-panel p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            සතිපතා අධ්‍යයන කාලය (Weekly Study Minutes)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            Weakest subject: {profile.weakestSubject} · Quiz avg: {profile.quizAvgScore}%
          </p>

          <div className="mt-6 h-44 flex items-end justify-between gap-2 sm:gap-4">
            {weeklyMinutes.map((day) => {
              const heightPct = Math.min(100, Math.max(8, Math.round((day.min / 65) * 100)));
              const isToday = day.label === 'Today';
              return (
                <div key={day.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                    {day.min}m
                  </span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${heightPct}%` }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full max-w-[40px] rounded-t-xl ${
                      isToday
                        ? 'bg-sky-500'
                        : 'bg-slate-300/80 dark:bg-slate-700/80'
                    }`}
                  />
                  <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Preferences, Offline Storage Manager & Install */}
        <section className="lg:col-span-5 rounded-3xl glass-panel p-6 space-y-3.5">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Display & Storage
          </h2>

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full flex items-center justify-between rounded-2xl bg-slate-100/80 dark:bg-slate-800/70 px-4 py-3 text-sm font-medium text-slate-900 dark:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              {profile.theme === 'dark' ? (
                <Moon className="h-4 w-4 text-sky-400" />
              ) : (
                <Sun className="h-4 w-4 text-amber-500" />
              )}
              <span>Theme Mode</span>
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 capitalize">
              {profile.theme}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="w-full flex items-center justify-between rounded-2xl bg-slate-100/80 dark:bg-slate-800/70 px-4 py-3 text-sm font-medium text-slate-900 dark:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              {profile.soundMuted ? (
                <VolumeX className="h-4 w-4 text-slate-400" />
              ) : (
                <Volume2 className="h-4 w-4 text-emerald-500" />
              )}
              <span>UI Sound Effects</span>
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {profile.soundMuted ? 'Muted' : 'On'}
            </span>
          </button>

          <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-800/70 p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                <HardDrive className="h-3.5 w-3.5 text-sky-500" />
                Offline Storage Manager
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {offlineBookCount} saved books · PDF & MP3 cache
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onRequestParentAction(
                  'Clear Offline Cache',
                  'Enter Parent PIN to clear downloaded PDF textbooks and cached audio lessons.',
                  handleClearStorage
                )
              }
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 dark:border-slate-600 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-rose-500/10 hover:text-rose-500 hover:border-rose-500/40 shrink-0 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          </div>

          <PWAInstallButton
            compact
            onInstalledToast={() => onToast('SisuLearn 10 installed!', 'success')}
          />
        </section>
      </div>

      {/* Daily WhatsApp Report Config */}
      <section className="rounded-3xl glass-panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <MessageSquare className="h-5 w-5 text-emerald-500" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Automated Daily WhatsApp Report
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Target: +94712500564 via `scripts/daily_whatsapp_report.js`
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
          >
            {showPreview ? 'Hide Preview' : 'Preview Sinhala Message'}
          </button>
        </div>

        <form onSubmit={handleSaveWhatsApp} className="mt-4 grid sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              Parent WhatsApp Number
            </label>
            <input
              type="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="+94712500564"
              className="w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              Daily Send Time (IST)
            </label>
            <input
              type="time"
              value={timeInput}
              onChange={(e) => setTimeInput(e.target.value)}
              className="w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={reportEnabled}
                onChange={(e) => setReportEnabled(e.target.checked)}
                className="rounded accent-emerald-500 h-4 w-4"
              />
              <span>Enabled</span>
            </label>
            <button
              type="submit"
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-4 py-2.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Save (PIN)</span>
            </button>
          </div>
        </form>

        {showPreview && (
          <pre className="mt-4 rounded-2xl bg-slate-950 text-slate-100 p-4 text-xs whitespace-pre-wrap leading-relaxed font-sans border border-slate-800">
            {sampleMessage}
          </pre>
        )}
      </section>

      {/* Parent-Only Protected Controls */}
      <div className="grid md:grid-cols-2 gap-6 min-w-0">
        <section className="rounded-3xl glass-panel p-4 sm:p-6 min-w-0">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="h-4 w-4 text-amber-500 shrink-0" />
            <span className="break-words">Change Parent PIN</span>
          </h3>
          <form onSubmit={handleUpdatePin} className="mt-4 flex flex-wrap sm:flex-nowrap gap-2.5">
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={newPin}
              onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
              placeholder="New 4–6 digit PIN"
              className="flex-1 min-w-0 w-full rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-sky-400"
            />
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-4 py-2.5 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Update PIN
            </button>
          </form>
        </section>

        <section className="rounded-3xl glass-panel p-4 sm:p-6 flex flex-col justify-between min-w-0">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white break-words">
              Protected Account Actions
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed break-words">
              Students cannot logout or reset progress without entering the Parent PIN.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                onRequestParentAction(
                  'Reset Study Progress',
                  'This clears completed daily targets, XP, and Mistake Bank entries. Enter Parent PIN to confirm.',
                  onResetProgress
                )
              }
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-300 px-4 py-2.5 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progress</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onRequestParentAction(
                  'Sign Out (Parent Lock)',
                  'Enter Parent PIN to sign out of this persistent student session.',
                  onLogout
                )
              }
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 px-4 py-2.5 text-xs font-semibold cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </section>
      </div>

      <BadgesModal
        open={showBadges}
        badges={badges}
        onClose={() => setShowBadges(false)}
      />
    </div>
  );
}
