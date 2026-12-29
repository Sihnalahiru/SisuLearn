import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  BookOpen,
  Flame,
  GraduationCap,
  Home,
  Moon,
  Settings,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import { AudioMiniPlayer } from './components/AudioMiniPlayer';
import { AuthGate } from './components/AuthGate';
import { DailyRewardModal } from './components/DailyRewardModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExamEngine } from './components/ExamEngine';
import { FloatingTeacherWidget } from './components/FloatingTeacherWidget';
import { HomeDashboard } from './components/HomeDashboard';
import { ParentPinModal } from './components/ParentPinModal';
import { ParentSettingsView } from './components/ParentSettingsView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { SubjectLibrary } from './components/SubjectLibrary';
import { TeacherAudioHub } from './components/TeacherAudioHub';
import { ToastStack } from './components/ToastStack';
import { buildDailyTargets, getRankFromXp } from './data/curriculum';
import { computeBadges, SPACED_REPETITION_INTERVALS } from './data/learningContent';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import {
  auth,
  authPersistenceReady,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  testConnection,
} from './lib/firebase';
import {
  DEFAULT_PARENT_PIN,
  DEFAULT_WHATSAPP_PHONE,
  hashParentPin,
} from './lib/security';
import {
  playCorrectSound,
  playFanfareSound,
  playTapSound,
  playWrongSound,
  setSoundMuted,
} from './lib/sound';
import type {
  AudioLessonTrack,
  BookmarkItem,
  DailyTargetItem,
  ExamModeType,
  FloatingXpItem,
  MistakeItem,
  QuickQuizQuestion,
  SubjectSyllabusProgress,
  TabId,
  ToastMessage,
  UserProgressState,
} from './types';
import { clearSmartReviewMap, recordSmartAnswer } from './utils/smartReview';

const LOCAL_STATE_KEY = 'sisulearn10_local_state_v1';

function todayIso(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(
    new Date()
  );
}

const DEFAULT_PROFILE: UserProgressState = {
  displayName: 'පුතා',
  xp: 120,
  streak: 3,
  longestStreak: 5,
  rank: 'Beginner',
  examDate: '2027-12-06',
  lastLoginDate: todayIso(),
  lastDailyRewardDate: '',
  studyMinutesToday: 18,
  completedLessonsCount: 4,
  quizAvgScore: 80,
  weakestSubject: 'ගණිතය (Mathematics)',
  theme: 'dark',
  soundMuted: false,
  whatsappPhone: DEFAULT_WHATSAPP_PHONE,
  dailyReportTime: '20:30',
  reportEnabled: true,
  parentPinHash: '',
  catchUpMode: false,
  offlineBooks: {},
};

const NAV_ITEMS: { id: TabId; label: string; shortLabel: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', icon: Home },
  { id: 'subjects', label: 'Subjects', shortLabel: 'Books', icon: BookOpen },
  { id: 'teacher', label: 'AI Teacher', shortLabel: 'Teacher', icon: GraduationCap },
  { id: 'exam', label: 'Exam Mode', shortLabel: 'Exam', icon: Trophy },
  { id: 'settings', label: 'Progress & Parent', shortLabel: 'Parent', icon: Settings },
];

function SisuLearnApp() {
  const isOnline = useOnlineStatus();
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [profile, setProfile] = useState<UserProgressState>(DEFAULT_PROFILE);
  const [dailyTargets, setDailyTargets] = useState<DailyTargetItem[]>(() =>
    buildDailyTargets(false)
  );
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [mistakes, setMistakes] = useState<MistakeItem[]>([]);
  const [subjectProgress, setSubjectProgress] = useState<
    Record<string, SubjectSyllabusProgress>
  >({});
  const [teacherSection, setTeacherSection] = useState<
    'audio' | 'notes' | 'diagrams' | 'labs' | 'voice' | 'pocket' | 'pomodoro'
  >('labs');
  const [teacherLab, setTeacherLab] = useState<'maths' | 'ict' | 'english'>('maths');
  const [examSubTab, setExamSubTab] = useState<
    'exam' | 'term' | 'essays' | 'pastpapers' | 'arcade' | 'mistakes'
  >('exam');
  const [examSubjectId, setExamSubjectId] = useState<string>('all');

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [xpPopups, setXpPopups] = useState<FloatingXpItem[]>([]);
  const [showDailyReward, setShowDailyReward] = useState(false);
  const [teacherPrompt, setTeacherPrompt] = useState<string | null>(null);
  const [activeAudioTrack, setActiveAudioTrack] = useState<AudioLessonTrack | null>(null);
  const [speedRoundPassed, setSpeedRoundPassed] = useState(false);
  const [pinModal, setPinModal] = useState<{
    open: boolean;
    title: string;
    description: string;
    action: (() => void) | null;
  }>({ open: false, title: '', description: '', action: null });

  const prevOnlineRef = useRef(isOnline);

  const addToast = useCallback(
    (text: string, tone: 'success' | 'info' | 'warning' = 'success') => {
      const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3200);
    },
    []
  );

  const spawnXp = useCallback((amount: number, x: number, y: number) => {
    const id = `xp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setXpPopups((prev) => [...prev, { id, amount, x, y }]);
    window.setTimeout(() => {
      setXpPopups((prev) => prev.filter((p) => p.id !== id));
    }, 1250);
  }, []);

  const fireConfetti = useCallback(() => {
    confetti({
      particleCount: 55,
      spread: 62,
      origin: { y: 0.7 },
    });
  }, []);

  // Ensure default PIN hash is initialized once
  useEffect(() => {
    hashParentPin(DEFAULT_PARENT_PIN).then((hash) => {
      setProfile((prev) => (prev.parentPinHash ? prev : { ...prev, parentPinHash: hash }));
    });
  }, []);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (profile.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [profile.theme]);

  // Sync audio mute state
  useEffect(() => {
    setSoundMuted(profile.soundMuted);
  }, [profile.soundMuted]);

  // Save compact local cache for instant offline boot
  useEffect(() => {
    if (!authReady) return;
    try {
      localStorage.setItem(
        LOCAL_STATE_KEY,
        JSON.stringify({
          profile,
          dailyTargets,
          bookmarks,
          mistakes,
          subjectProgress,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [authReady, profile, dailyTargets, bookmarks, mistakes, subjectProgress]);

  // Connectivity toast notifications
  useEffect(() => {
    if (prevOnlineRef.current !== isOnline) {
      addToast(isOnline ? 'Synced ✅' : 'Offline Ready', isOnline ? 'success' : 'warning');
      prevOnlineRef.current = isOnline;
    }
  }, [isOnline, addToast]);

  // Startup connection validation
  useEffect(() => {
    testConnection();
  }, []);

  // Persistent Auth Readiness Gate
  useEffect(() => {
    let unsub = () => {};
    authPersistenceReady.finally(() => {
      unsub = onAuthStateChanged(auth, (firebaseUser) => {
        setUser(firebaseUser);
        setAuthReady(true);
      });
    });
    return () => unsub();
  }, []);

  // Load user data from Firestore when authenticated (with local offline hydration)
  useEffect(() => {
    if (!authReady || !user) return;
    const uid = user.uid;

    try {
      const cached = localStorage.getItem(LOCAL_STATE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.profile) setProfile((p) => ({ ...p, ...parsed.profile }));
        if (Array.isArray(parsed.dailyTargets)) setDailyTargets(parsed.dailyTargets);
        if (Array.isArray(parsed.bookmarks)) setBookmarks(parsed.bookmarks);
        if (Array.isArray(parsed.mistakes)) setMistakes(parsed.mistakes);
        if (parsed.subjectProgress && typeof parsed.subjectProgress === 'object') {
          setSubjectProgress(parsed.subjectProgress);
        }
      }
    } catch {
      // Ignore corrupt cache
    }

    const hydrate = async () => {
      const defaultHash = await hashParentPin(DEFAULT_PARENT_PIN);
      const userPath = `users/${uid}`;
      const today = todayIso();

      try {
        const snap = await getDoc(doc(db, 'users', uid));
        if (snap.exists()) {
          const data = snap.data();
          const loadedProfile: UserProgressState = {
            ...DEFAULT_PROFILE,
            displayName: data.displayName || user.displayName || 'පුතා',
            xp: Number(data.xp ?? 120),
            streak: Number(data.streak ?? 1),
            longestStreak: Number(data.longestStreak ?? data.streak ?? 1),
            rank: getRankFromXp(Number(data.xp ?? 120)).rank,
            examDate: data.examDate || DEFAULT_PROFILE.examDate,
            lastLoginDate: data.lastLoginDate || today,
            lastDailyRewardDate: data.lastDailyRewardDate || '',
            studyMinutesToday: Number(data.studyMinutesToday ?? 0),
            completedLessonsCount: Number(data.completedLessonsCount ?? 0),
            quizAvgScore: Number(data.quizAvgScore ?? 0),
            weakestSubject: data.weakestSubject || DEFAULT_PROFILE.weakestSubject,
            theme: data.theme === 'light' ? 'light' : 'dark',
            soundMuted: Boolean(data.soundMuted),
            parentPinHash: defaultHash,
          };

          // Load PII-isolated parent security doc (quietly migrate legacy default hash to new default)
          try {
            const secSnap = await getDoc(doc(db, 'users', uid, 'private', 'security'));
            if (secSnap.exists()) {
              const sec = secSnap.data();
              const legacyDefaultHash = await hashParentPin('1234');
              if (!sec.parentPinHash || sec.parentPinHash === legacyDefaultHash) {
                loadedProfile.parentPinHash = defaultHash;
                updateDoc(doc(db, 'users', uid, 'private', 'security'), {
                  parentPinHash: defaultHash,
                  updatedAt: serverTimestamp(),
                }).catch(() => {});
              } else {
                loadedProfile.parentPinHash = sec.parentPinHash;
              }
              loadedProfile.whatsappPhone = sec.whatsappPhone || DEFAULT_WHATSAPP_PHONE;
              loadedProfile.dailyReportTime = sec.dailyReportTime || '20:30';
              loadedProfile.reportEnabled = Boolean(sec.reportEnabled);
            }
          } catch {
            // Keep defaults if offline
          }

          setProfile(loadedProfile);
          if (loadedProfile.lastDailyRewardDate !== today) {
            setShowDailyReward(true);
          }
        } else {
          // Initialize new student profile once
          const initialName = (user.displayName || 'පුතා').slice(0, 100);
          await setDoc(doc(db, 'users', uid), {
            ownerUid: uid,
            displayName: initialName,
            xp: DEFAULT_PROFILE.xp,
            streak: 1,
            longestStreak: 1,
            rank: 'Beginner',
            examDate: DEFAULT_PROFILE.examDate,
            lastLoginDate: today,
            lastDailyRewardDate: '',
            studyMinutesToday: 0,
            completedLessonsCount: 0,
            quizAvgScore: 0,
            weakestSubject: DEFAULT_PROFILE.weakestSubject,
            theme: 'dark',
            soundMuted: false,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          await setDoc(doc(db, 'users', uid, 'private', 'security'), {
            ownerUid: uid,
            parentPinHash: defaultHash,
            whatsappPhone: DEFAULT_WHATSAPP_PHONE,
            dailyReportTime: '20:30',
            reportEnabled: true,
            updatedAt: serverTimestamp(),
          });

          setProfile((prev) => ({
            ...prev,
            displayName: initialName,
            parentPinHash: defaultHash,
            streak: 1,
          }));
          setShowDailyReward(true);
        }

        // Load Bookmarks
        const bmSnap = await getDocs(
          query(
            collection(db, 'users', uid, 'bookmarks'),
            where('ownerUid', '==', uid),
            limit(30)
          )
        );
        setBookmarks(
          bmSnap.docs.map((d) => {
            const val = d.data();
            return {
              id: d.id,
              subjectId: val.subjectId,
              topic: val.topic,
              note: val.note,
              pdfFile: val.pdfFile,
              page: val.page,
              createdAtMs: val.createdAt?.toMillis?.() || Date.now(),
            };
          })
        );

        // Load Mistake Bank (with spaced-repetition defaults for legacy entries)
        const mkSnap = await getDocs(
          query(
            collection(db, 'users', uid, 'mistakeBank'),
            where('ownerUid', '==', uid),
            limit(40)
          )
        );
        setMistakes(
          mkSnap.docs.map((d) => {
            const val = d.data();
            return {
              id: d.id,
              subjectId: val.subjectId,
              question: val.question,
              chosenAnswer: val.chosenAnswer || '',
              correctAnswer: val.correctAnswer,
              explanationSi: val.explanationSi || '',
              questionImage: typeof val.questionImage === 'string' ? val.questionImage : undefined,
              questionImageAltSi:
                typeof val.questionImageAltSi === 'string' ? val.questionImageAltSi : undefined,
              explanationImage:
                typeof val.explanationImage === 'string' ? val.explanationImage : undefined,
              reviewed: Boolean(val.reviewed),
              intervalDays: Number(val.intervalDays ?? 1),
              streakCorrect: Number(val.streakCorrect ?? 0),
              nextReviewAtMs: val.nextReviewAt?.toMillis?.() || Date.now(),
              createdAtMs: val.createdAt?.toMillis?.() || Date.now(),
            };
          })
        );

        // Load Subject Syllabus Progress (offline-first sync)
        try {
          const spSnap = await getDocs(
            query(
              collection(db, 'users', uid, 'subjectProgress'),
              where('ownerUid', '==', uid),
              limit(20)
            )
          );
          if (!spSnap.empty) {
            const loaded: Record<string, SubjectSyllabusProgress> = {};
            spSnap.docs.forEach((d) => {
              const val = d.data();
              loaded[d.id] = {
                subjectId: d.id,
                completedUnitIds: Array.isArray(val.completedUnitIds)
                  ? val.completedUnitIds
                  : [],
                mcqsDone: Number(val.mcqsDone ?? 0),
                updatedAtMs: val.updatedAt?.toMillis?.() || Date.now(),
              };
            });
            setSubjectProgress(loaded);
          }
        } catch {
          // Keep offline localStorage copy if rules/network unavailable
        }
      } catch (err) {
        if (err instanceof Error && err.message.includes('permission')) {
          handleFirestoreError(err, OperationType.GET, userPath);
        } else {
          addToast('Offline Ready', 'info');
        }
      }
    };

    hydrate();
  }, [authReady, user, addToast]);

  const syncProfileFields = useCallback(
    async (partial: Partial<UserProgressState>) => {
      if (!user) return;
      const uid = user.uid;
      const allowed: Record<string, unknown> = { updatedAt: serverTimestamp() };
      const keys: (keyof UserProgressState)[] = [
        'displayName',
        'xp',
        'streak',
        'longestStreak',
        'rank',
        'examDate',
        'lastLoginDate',
        'lastDailyRewardDate',
        'studyMinutesToday',
        'completedLessonsCount',
        'quizAvgScore',
        'weakestSubject',
        'theme',
        'soundMuted',
      ];
      keys.forEach((k) => {
        if (partial[k] !== undefined) allowed[k] = partial[k];
      });
      try {
        await updateDoc(doc(db, 'users', uid), allowed);
        if (isOnline) addToast('Synced ✅', 'success');
      } catch (err) {
        if (err instanceof Error && err.message.includes('permission')) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
        }
      }
    },
    [user, isOnline, addToast]
  );

  const syncDailyMetric = useCallback(
    async (next: UserProgressState) => {
      if (!user) return;
      const dateId = todayIso();
      try {
        await setDoc(
          doc(db, 'users', user.uid, 'dailyMetrics', dateId),
          {
            ownerUid: user.uid,
            date: dateId,
            studyMinutes: Math.min(1440, next.studyMinutesToday),
            lessonsCompleted: Math.min(200, next.completedLessonsCount),
            quizScore: Math.min(100, Math.max(0, next.quizAvgScore)),
            streak: next.streak,
            weakestSubject: next.weakestSubject.slice(0, 80),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      } catch {
        // Offline queue will sync later
      }
    },
    [user]
  );

  const syncSubjectProgressDoc = useCallback(
    async (subjectId: string, nextEntry: SubjectSyllabusProgress) => {
      if (!user) return;
      try {
        await setDoc(doc(db, 'users', user.uid, 'subjectProgress', subjectId), {
          ownerUid: user.uid,
          subjectId,
          completedUnitIds: nextEntry.completedUnitIds.slice(0, 40),
          mcqsDone: Math.min(1000, Math.max(0, nextEntry.mcqsDone)),
          updatedAt: serverTimestamp(),
        });
      } catch {
        // Offline queue will retry when online
      }
    },
    [user]
  );

  const handleToggleSyllabusUnit = useCallback(
    (subjectId: string, unitId: string, clientX: number, clientY: number) => {
      let added = false;
      setSubjectProgress((prev) => {
        const cur: SubjectSyllabusProgress = prev[subjectId] || {
          subjectId,
          completedUnitIds: [],
          mcqsDone: 0,
          updatedAtMs: Date.now(),
        };
        const exists = cur.completedUnitIds.includes(unitId);
        added = !exists;
        const nextIds = exists
          ? cur.completedUnitIds.filter((id) => id !== unitId)
          : [...cur.completedUnitIds, unitId];
        const nextEntry: SubjectSyllabusProgress = {
          ...cur,
          completedUnitIds: nextIds,
          updatedAtMs: Date.now(),
        };
        syncSubjectProgressDoc(subjectId, nextEntry);
        return { ...prev, [subjectId]: nextEntry };
      });

      if (added) {
        playCorrectSound();
        spawnXp(15, clientX, clientY);
        setProfile((p) => {
          const nextXp = p.xp + 15;
          const nextRank = getRankFromXp(nextXp).rank;
          const nextState = {
            ...p,
            xp: nextXp,
            rank: nextRank,
            completedLessonsCount: p.completedLessonsCount + 1,
          };
          syncProfileFields({
            xp: nextXp,
            rank: nextRank,
            completedLessonsCount: nextState.completedLessonsCount,
          });
          syncDailyMetric(nextState);
          return nextState;
        });
        addToast('Unit saved (+15 XP)', 'success');
      } else {
        playTapSound();
      }
    },
    [addToast, spawnXp, syncDailyMetric, syncProfileFields, syncSubjectProgressDoc]
  );

  const bumpSubjectMcqCount = useCallback(
    (subjectId: string, delta: number) => {
      setSubjectProgress((prev) => {
        const cur: SubjectSyllabusProgress = prev[subjectId] || {
          subjectId,
          completedUnitIds: [],
          mcqsDone: 0,
          updatedAtMs: Date.now(),
        };
        const nextEntry: SubjectSyllabusProgress = {
          ...cur,
          mcqsDone: Math.min(1000, cur.mcqsDone + delta),
          updatedAtMs: Date.now(),
        };
        syncSubjectProgressDoc(subjectId, nextEntry);
        return { ...prev, [subjectId]: nextEntry };
      });
    },
    [syncSubjectProgressDoc]
  );

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      addToast('Signed in successfully', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled or blocked.';
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleClaimDailyReward = () => {
    const today = todayIso();
    const bonus = 30;
    playFanfareSound();
    fireConfetti();
    setShowDailyReward(false);
    setProfile((prev) => {
      const nextXp = prev.xp + bonus;
      const nextRank = getRankFromXp(nextXp).rank;
      const nextState: UserProgressState = {
        ...prev,
        xp: nextXp,
        rank: nextRank,
        lastDailyRewardDate: today,
        lastLoginDate: today,
      };
      syncProfileFields({
        xp: nextXp,
        rank: nextRank,
        lastDailyRewardDate: today,
        lastLoginDate: today,
      });
      return nextState;
    });
    spawnXp(bonus, window.innerWidth / 2, window.innerHeight * 0.4);
    addToast(`+${bonus} Daily Bonus XP!`, 'success');
  };

  const handleToggleTarget = (targetId: string, clientX: number, clientY: number) => {
    setDailyTargets((prev) =>
      prev.map((t) => {
        if (t.id !== targetId) return t;
        const nextCompleted = !t.completed;
        if (nextCompleted) {
          playCorrectSound();
          spawnXp(t.xpReward, clientX, clientY);
          if (t.dailyMcqQuota && t.dailyMcqQuota > 0) {
            bumpSubjectMcqCount(t.subjectId, t.dailyMcqQuota);
          }
          setProfile((p) => {
            const nextXp = p.xp + t.xpReward;
            const prevRank = p.rank;
            const nextRank = getRankFromXp(nextXp).rank;
            if (nextRank !== prevRank) {
              playFanfareSound();
              fireConfetti();
              addToast(`Level Up: ${nextRank}!`, 'success');
            }
            const nextState: UserProgressState = {
              ...p,
              xp: nextXp,
              rank: nextRank,
              studyMinutesToday: p.studyMinutesToday + t.minutes,
              completedLessonsCount: p.completedLessonsCount + 1,
            };
            syncProfileFields({
              xp: nextXp,
              rank: nextRank,
              studyMinutesToday: nextState.studyMinutesToday,
              completedLessonsCount: nextState.completedLessonsCount,
            });
            syncDailyMetric(nextState);
            return nextState;
          });
        } else {
          playTapSound();
        }
        return { ...t, completed: nextCompleted };
      })
    );
  };

  const handleToggleCatchUp = () => {
    playTapSound();
    setProfile((prev) => {
      const nextMode = !prev.catchUpMode;
      const completedIds = new Set(dailyTargets.filter((d) => d.completed).map((d) => d.id));
      const rebuilt = buildDailyTargets(nextMode, subjectProgress).map((item) => ({
        ...item,
        completed: completedIds.has(item.id),
      }));
      setDailyTargets(rebuilt);
      addToast(nextMode ? 'Catch-Up Mode enabled' : 'Standard plan restored', 'info');
      return { ...prev, catchUpMode: nextMode };
    });
  };

  const handleAddBookmark = async (
    subjectId: string,
    topic: string,
    note?: string,
    pdfFile?: string,
    page?: number
  ) => {
    const id = `bm_${Date.now()}`;
    const item: BookmarkItem = {
      id,
      subjectId,
      topic: topic.slice(0, 180),
      note: note?.slice(0, 500),
      pdfFile,
      page,
      createdAtMs: Date.now(),
    };
    setBookmarks((prev) => [item, ...prev]);
    addToast('Saved', 'success');
    playTapSound();

    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'bookmarks', id), {
          ownerUid: user.uid,
          subjectId: item.subjectId,
          topic: item.topic,
          ...(item.note ? { note: item.note } : {}),
          ...(item.pdfFile ? { pdfFile: item.pdfFile } : {}),
          ...(item.page ? { page: item.page } : {}),
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        if (err instanceof Error && err.message.includes('permission')) {
          handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/bookmarks/${id}`);
        }
      }
    }
  };

  const handleRemoveBookmark = async (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
    playTapSound();
    if (user) {
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'bookmarks', id));
      } catch {
        // Offline delete cached
      }
    }
  };

  const handleToggleOfflineBook = (fileName: string, sizeMB: number) => {
    setProfile((prev) => {
      const nextVal = !prev.offlineBooks[fileName];
      addToast(
        nextVal ? `${fileName} saved (${sizeMB} MB)` : `Removed offline copy`,
        nextVal ? 'success' : 'info'
      );
      playTapSound();
      return {
        ...prev,
        offlineBooks: {
          ...prev.offlineBooks,
          [fileName]: nextVal,
        },
      };
    });
  };

  const handleAnswerQuizQuestion = async (
    q: QuickQuizQuestion,
    chosenIndex: number,
    isCorrect: boolean,
    clientX: number,
    clientY: number
  ) => {
    recordSmartAnswer(q, isCorrect);
    bumpSubjectMcqCount(q.subjectId, 1);
    if (isCorrect) {
      playCorrectSound();
      spawnXp(15, clientX, clientY);
      setProfile((prev) => {
        const nextXp = prev.xp + 15;
        const nextRank = getRankFromXp(nextXp).rank;
        const nextState = { ...prev, xp: nextXp, rank: nextRank };
        syncProfileFields({ xp: nextXp, rank: nextRank });
        return nextState;
      });
    } else {
      playWrongSound();
      const id = `mk_${Date.now()}`;
      const nextReviewMs = Date.now() + 24 * 60 * 60 * 1000;
      const newMistake: MistakeItem = {
        id,
        subjectId: q.subjectId,
        question: q.prompt,
        chosenAnswer: q.options[chosenIndex] || '',
        correctAnswer: q.options[q.correctIndex] || '',
        explanationSi: q.explanationSi,
        questionImage: q.questionImage,
        questionImageAltSi: q.questionImageAltSi,
        explanationImage: q.explanationImage,
        reviewed: false,
        intervalDays: 1,
        streakCorrect: 0,
        nextReviewAtMs: nextReviewMs,
        createdAtMs: Date.now(),
      };
      setMistakes((prev) => [newMistake, ...prev]);

      if (user) {
        try {
          const payload: Record<string, unknown> = {
            ownerUid: user.uid,
            subjectId: newMistake.subjectId,
            question: newMistake.question.slice(0, 500),
            chosenAnswer: newMistake.chosenAnswer.slice(0, 200),
            correctAnswer: newMistake.correctAnswer.slice(0, 200),
            explanationSi: newMistake.explanationSi.slice(0, 800),
            reviewed: false,
            intervalDays: 1,
            streakCorrect: 0,
            nextReviewAt: Timestamp.fromMillis(nextReviewMs),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (newMistake.questionImage?.startsWith('/images/')) {
            payload.questionImage = newMistake.questionImage.slice(0, 200);
          }
          if (newMistake.questionImageAltSi) {
            payload.questionImageAltSi = newMistake.questionImageAltSi.slice(0, 300);
          }
          if (newMistake.explanationImage?.startsWith('/images/')) {
            payload.explanationImage = newMistake.explanationImage.slice(0, 200);
          }
          await setDoc(doc(db, 'users', user.uid, 'mistakeBank', id), payload);
        } catch {
          // Offline safe
        }
      }
    }
  };

  const handleFinishQuiz = (scorePct: number, mode: ExamModeType) => {
    if (scorePct >= 80) {
      playFanfareSound();
      fireConfetti();
      if (mode === 'speed') {
        setSpeedRoundPassed(true);
        addToast('Badge unlocked: Speed Demon!', 'success');
      }
    }
    setProfile((prev) => {
      const avg = prev.quizAvgScore > 0 ? Math.round((prev.quizAvgScore + scorePct) / 2) : scorePct;
      const nextState = { ...prev, quizAvgScore: avg };
      syncProfileFields({ quizAvgScore: avg });
      syncDailyMetric(nextState);
      return nextState;
    });
  };

  const handleReviewMistake = async (id: string, remembered: boolean) => {
    let nextInterval = 1;
    let nextStreak = 0;
    let mastered = false;
    let nextReviewMs = Date.now() + 24 * 60 * 60 * 1000;

    setMistakes((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        if (remembered) {
          nextStreak = m.streakCorrect + 1;
          const idx = Math.min(SPACED_REPETITION_INTERVALS.length - 1, nextStreak);
          nextInterval = SPACED_REPETITION_INTERVALS[idx];
          mastered = nextStreak >= SPACED_REPETITION_INTERVALS.length;
        } else {
          nextStreak = 0;
          nextInterval = 1;
          mastered = false;
        }
        nextReviewMs = Date.now() + nextInterval * 24 * 60 * 60 * 1000;
        return {
          ...m,
          streakCorrect: nextStreak,
          intervalDays: nextInterval,
          reviewed: mastered,
          nextReviewAtMs: nextReviewMs,
        };
      })
    );

    if (remembered) {
      playCorrectSound();
      addToast(mastered ? 'Mastered!' : `Scheduled in ${nextInterval}d`, 'success');
    } else {
      playTapSound();
      addToast('Repeat scheduled tomorrow (1d)', 'info');
    }

    if (user) {
      try {
        await updateDoc(doc(db, 'users', user.uid, 'mistakeBank', id), {
          reviewed: mastered,
          intervalDays: nextInterval,
          streakCorrect: nextStreak,
          nextReviewAt: Timestamp.fromMillis(nextReviewMs),
          updatedAt: serverTimestamp(),
        });
      } catch {
        // Offline safe
      }
    }
  };

  const handleClearOfflineCache = () => {
    setProfile((prev) => ({ ...prev, offlineBooks: {} }));
  };

  const handleAwardXp = useCallback(
    (amount: number, label: string, celebrate = false) => {
      if (celebrate) {
        playFanfareSound();
        fireConfetti();
      } else {
        playCorrectSound();
      }
      spawnXp(amount, window.innerWidth / 2, window.innerHeight * 0.45);
      addToast(`${label} (+${amount} XP)`, 'success');
      setProfile((prev) => {
        const nextXp = prev.xp + amount;
        const nextRank = getRankFromXp(nextXp).rank;
        const nextState = { ...prev, xp: nextXp, rank: nextRank };
        syncProfileFields({ xp: nextXp, rank: nextRank });
        syncDailyMetric(nextState);
        return nextState;
      });
    },
    [addToast, fireConfetti, spawnXp, syncDailyMetric, syncProfileFields]
  );

  const requestParentAction = (
    title: string,
    description: string,
    action: () => void
  ) => {
    setPinModal({ open: true, title, description, action });
  };

  const handleUpdateParentSettings = async (updates: {
    whatsappPhone?: string;
    dailyReportTime?: string;
    reportEnabled?: boolean;
    parentPinHash?: string;
  }) => {
    setProfile((prev) => {
      const nextState = {
        ...prev,
        ...updates,
      };
      if (user) {
        setDoc(
          doc(db, 'users', user.uid, 'private', 'security'),
          {
            ownerUid: user.uid,
            parentPinHash: nextState.parentPinHash,
            whatsappPhone: nextState.whatsappPhone,
            dailyReportTime: nextState.dailyReportTime,
            reportEnabled: nextState.reportEnabled,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        ).catch(() => {});
      }
      return nextState;
    });
  };

  const handleResetProgress = async () => {
    clearSmartReviewMap();
    setDailyTargets(buildDailyTargets(false, {}));
    setMistakes([]);
    setSubjectProgress({});
    setProfile((prev) => {
      const nextState: UserProgressState = {
        ...prev,
        xp: 0,
        streak: 1,
        rank: 'Beginner',
        studyMinutesToday: 0,
        completedLessonsCount: 0,
        quizAvgScore: 0,
      };
      syncProfileFields({
        xp: 0,
        streak: 1,
        rank: 'Beginner',
        studyMinutesToday: 0,
        completedLessonsCount: 0,
        quizAvgScore: 0,
      });
      syncDailyMetric(nextState);
      return nextState;
    });
    addToast('Progress reset', 'info');
  };

  const handleLogout = async () => {
    await signOut(auth);
    addToast('Signed out', 'info');
  };

  const toggleTheme = () => {
    playTapSound();
    setProfile((prev) => {
      const nextTheme = prev.theme === 'dark' ? 'light' : 'dark';
      syncProfileFields({ theme: nextTheme });
      return { ...prev, theme: nextTheme };
    });
  };

  const toggleMute = () => {
    setProfile((prev) => {
      const nextMuted = !prev.soundMuted;
      syncProfileFields({ soundMuted: nextMuted });
      return { ...prev, soundMuted: nextMuted };
    });
  };

  // Loading shimmer while restoring persistent auth state
  if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0F172A] flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-4">
          <div className="h-12 w-48 rounded-2xl skeleton-shimmer mx-auto" />
          <div className="h-44 w-full rounded-3xl skeleton-shimmer" />
          <div className="grid grid-cols-2 gap-3">
            <div className="h-24 rounded-2xl skeleton-shimmer" />
            <div className="h-24 rounded-2xl skeleton-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <AuthGate
          loading={authLoading}
          errorMessage={authError}
          onGoogleSignIn={handleGoogleSignIn}
        />
        <ToastStack toasts={toasts} xpPopups={xpPopups} />
      </>
    );
  }

  return (
    <div className="min-h-[100dvh] w-full max-w-full overflow-x-clip bg-slate-50 text-slate-900 dark:bg-[#0F172A] dark:text-slate-100 flex pt-safe">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200/80 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 backdrop-blur-xl px-4 py-6 z-30">
        <div className="flex items-center gap-3 px-2">
          <img
            src="/pwa-192x192.png"
            alt="SisuLearn 10"
            className="h-9 w-9 rounded-xl shadow-sm shrink-0"
          />
          <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap text-slate-900 dark:text-white">
            SisuLearn 10
          </span>
        </div>

        <nav className="mt-8 flex-1 space-y-1.5" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  playTapSound();
                  setActiveTab(item.id);
                }}
                className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/25'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>

        <div className="mt-6 space-y-3 pt-4 border-t border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between px-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-medium text-orange-500">
              <Flame className="h-4 w-4 fill-orange-500 streak-flame-glow" />
              {profile.streak}d Streak
            </span>
            <span className="font-mono font-semibold text-amber-500">{profile.xp} XP</span>
          </div>

          <PWAInstallButton
            compact
            onInstalledToast={() => addToast('SisuLearn 10 installed!', 'success')}
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              aria-label="Toggle Light/Dark theme"
            >
              {profile.theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-sky-500" />
              )}
              <span>{profile.theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="px-3 inline-flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              aria-label="Toggle sound effects"
            >
              {profile.soundMuted ? (
                <VolumeX className="h-3.5 w-3.5 text-slate-400" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-emerald-500" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col w-full max-w-full min-w-0">
        {/* Compact Mobile Header */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-3 sm:px-4 flex items-center justify-between bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-lg border-b border-slate-200/80 dark:border-slate-800 w-full max-w-full">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src="/pwa-192x192.png" alt="SisuLearn 10" className="h-7 w-7 rounded-lg shrink-0" />
            <span className="font-display text-base font-bold truncate">
              SisuLearn 10
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {!isOnline && (
              <WifiOff className="h-4 w-4 text-amber-500" aria-label="Offline Mode" />
            )}
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-500 tabular-nums">
              <Flame className="h-4 w-4 fill-orange-500 streak-flame-glow" />
              {profile.streak}
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Toggle theme"
            >
              {profile.theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-sky-500" />
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl min-w-0 mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-28 lg:pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-full min-w-0"
            >
              {activeTab === 'home' && (
                <HomeDashboard
                  profile={profile}
                  dailyTargets={dailyTargets}
                  bookmarks={bookmarks}
                  mistakes={mistakes}
                  subjectProgress={subjectProgress}
                  onToggleTarget={handleToggleTarget}
                  onAnswerQuestion={handleAnswerQuizQuestion}
                  onToggleCatchUp={handleToggleCatchUp}
                  onAddBookmark={(sid, topic) => handleAddBookmark(sid, topic)}
                  onRemoveBookmark={handleRemoveBookmark}
                  onNavigate={setActiveTab}
                  onAskTeacher={(sid) => setTeacherPrompt(sid)}
                />
              )}

              {activeTab === 'subjects' && (
                <SubjectLibrary
                  soundMuted={profile.soundMuted}
                  offlineBooks={profile.offlineBooks}
                  subjectProgress={subjectProgress}
                  onToggleOfflineDownload={handleToggleOfflineBook}
                  onToggleSyllabusUnit={handleToggleSyllabusUnit}
                  onAnswerQuestion={handleAnswerQuizQuestion}
                  onStopGlobalAudio={() => setActiveAudioTrack(null)}
                  onBookmarkPage={(sid, topic, file, page) =>
                    handleAddBookmark(sid, topic, undefined, file, page)
                  }
                  onPlayTrack={(track) => {
                    setActiveAudioTrack(track);
                    addToast(`Playing: ${track.titleSi.slice(0, 26)}`, 'info');
                  }}
                  onOpenStudio={(target) => {
                    if (target.tab === 'teacher') {
                      if (
                        target.section === 'labs' ||
                        target.section === 'audio' ||
                        target.section === 'notes' ||
                        target.section === 'diagrams'
                      ) {
                        setTeacherSection(target.section);
                      }
                      if (target.lab) setTeacherLab(target.lab);
                      setActiveTab('teacher');
                    } else {
                      if (
                        target.section === 'arcade' ||
                        target.section === 'exam' ||
                        target.section === 'term'
                      ) {
                        setExamSubTab(target.section);
                      }
                      setExamSubjectId(target.subjectId || 'all');
                      setActiveTab('exam');
                    }
                  }}
                />
              )}

              {activeTab === 'teacher' && (
                <TeacherAudioHub
                  soundMuted={profile.soundMuted}
                  activeTrackId={activeAudioTrack?.id}
                  initialSection={teacherSection}
                  initialLab={teacherLab}
                  onSelectTrack={(track) => {
                    setActiveAudioTrack(track);
                    addToast(`Playing: ${track.titleSi.slice(0, 26)}`, 'info');
                  }}
                  onStopGlobalAudio={() => setActiveAudioTrack(null)}
                  onBookmarkTopic={(sid, topic, note) =>
                    handleAddBookmark(sid, topic, note)
                  }
                  onAskTeacher={(sid) => setTeacherPrompt(sid)}
                  onAwardXp={handleAwardXp}
                />
              )}

              {activeTab === 'exam' && (
                <ExamEngine
                  mistakes={mistakes}
                  soundMuted={profile.soundMuted}
                  initialSubTab={examSubTab}
                  initialSubjectId={examSubjectId}
                  onAnswerQuestion={handleAnswerQuizQuestion}
                  onFinishQuiz={handleFinishQuiz}
                  onReviewMistake={handleReviewMistake}
                  onAskTeacher={(sid) => setTeacherPrompt(sid)}
                  onAwardXp={handleAwardXp}
                />
              )}

              {activeTab === 'settings' && (
                <ParentSettingsView
                  profile={profile}
                  subjectProgress={subjectProgress}
                  mistakes={mistakes}
                  badges={computeBadges(
                    profile,
                    mistakes.filter((m) => m.streakCorrect > 0 || m.reviewed).length,
                    speedRoundPassed
                  )}
                  userEmail={user.email}
                  isOnline={isOnline}
                  onStartFocusPractice={(sid) => {
                    setExamSubjectId(sid);
                    setExamSubTab('term');
                    setActiveTab('exam');
                  }}
                  onToggleTheme={toggleTheme}
                  onToggleMute={toggleMute}
                  onRequestParentAction={requestParentAction}
                  onUpdateParentSettings={handleUpdateParentSettings}
                  onClearOfflineCache={handleClearOfflineCache}
                  onResetProgress={handleResetProgress}
                  onLogout={handleLogout}
                  onToast={addToast}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar with active spring pill */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 pb-safe bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 grid grid-cols-5 items-center px-1"
        aria-label="Mobile Navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                playTapSound();
                setActiveTab(item.id);
              }}
              className={`relative flex flex-col items-center justify-center h-full min-h-[44px] transition-colors cursor-pointer ${
                active
                  ? 'text-sky-600 dark:text-sky-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-x-1.5 top-1.5 bottom-1.5 rounded-2xl bg-sky-500/12 dark:bg-sky-500/18 -z-10"
                />
              )}
              <Icon className="h-5 w-5 shrink-0" />
              <span className="text-[10px] font-semibold mt-0.5 leading-tight truncate max-w-full px-0.5">
                {item.shortLabel}
              </span>
            </motion.button>
          );
        })}
      </nav>

      {/* Sticky Audio Mini-Player (Media Session API) */}
      <AudioMiniPlayer
        track={activeAudioTrack}
        soundMuted={profile.soundMuted}
        onClose={() => setActiveAudioTrack(null)}
      />

      {/* Floating Realistic Human Sinhala Teacher Widget */}
      <FloatingTeacherWidget
        soundMuted={profile.soundMuted}
        externalPrompt={teacherPrompt}
        onClearExternalPrompt={() => setTeacherPrompt(null)}
        onBookmarkTopic={(sid, topic, note) => handleAddBookmark(sid, topic, note)}
      />

      {/* Daily Login Reward Modal */}
      <DailyRewardModal
        open={showDailyReward}
        streak={profile.streak}
        bonusXp={30}
        onClaim={handleClaimDailyReward}
        onClose={() => setShowDailyReward(false)}
      />

      {/* Parent PIN Protection Modal */}
      <ParentPinModal
        open={pinModal.open}
        actionTitle={pinModal.title}
        actionDescription={pinModal.description}
        expectedPinHash={profile.parentPinHash}
        onSuccess={() => {
          if (pinModal.action) pinModal.action();
        }}
        onClose={() => setPinModal({ open: false, title: '', description: '', action: null })}
      />

      {/* Toasts & Floating +XP Popups */}
      <ToastStack toasts={toasts} xpPopups={xpPopups} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SisuLearnApp />
    </ErrorBoundary>
  );
}
