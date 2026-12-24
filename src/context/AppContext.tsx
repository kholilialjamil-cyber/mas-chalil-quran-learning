import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isBootstrappedAdmin,
  OperationType,
} from '../lib/firebase';
import type {
  ActivityRecord,
  AppPage,
  Difficulty,
  GameScoreRecord,
  LearnerTier,
  LessonProgress,
  QuizResultRecord,
  UserProfile,
} from '../types';
import {
  DEFAULT_BRANDING,
  getFullBrandTitle,
  loadBranding,
  sanitizeBranding,
  saveBranding,
  type AppBranding,
} from '../lib/branding';

const LOCAL_STATE_KEY = 'mas_chalil_quran_local_v1';
const THEME_KEY = 'mas_chalil_theme';
export const TOTAL_CORE_LESSONS = 33; // 6 tahap Pengenalan Huruf + 6 Hijaiyah + 8 Harakat + 4 Sambung + 8 Mad/Tajwid summary groups + Makharij + Mushaf milestones

function computeTier(xp: number): LearnerTier {
  if (xp >= 1500) return 'Mahir';
  if (xp >= 700) return 'Menengah';
  if (xp >= 250) return 'Berkembang';
  return 'Pemula';
}

interface LocalSnapshot {
  profile: UserProfile;
  progress: Record<string, LessonProgress>;
  quizResults: QuizResultRecord[];
  gameScores: Record<string, GameScoreRecord>;
  activities: ActivityRecord[];
}

const DEFAULT_GUEST_PROFILE: UserProfile = {
  uid: 'guest',
  displayName: 'Penuntut Ilmu',
  role: 'student',
  levelName: 'Pemula',
  xp: 0,
  stars: 0,
  dailyGoalMinutes: 15,
  todayMinutes: 0,
  streakDays: 1,
  completedLessonsCount: 0,
  lastLessonId: 'hijaiyah-1',
  lastLessonTitle: 'Level 1: Mengenal Huruf Hijaiyah',
  preferredSpeed: 1,
};

function loadLocalSnapshot(): LocalSnapshot {
  try {
    const raw = localStorage.getItem(LOCAL_STATE_KEY);
    if (!raw) {
      return {
        profile: DEFAULT_GUEST_PROFILE,
        progress: {},
        quizResults: [],
        gameScores: {},
        activities: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<LocalSnapshot>;
    return {
      profile: { ...DEFAULT_GUEST_PROFILE, ...(parsed.profile || {}) },
      progress: parsed.progress || {},
      quizResults: Array.isArray(parsed.quizResults) ? parsed.quizResults : [],
      gameScores: parsed.gameScores || {},
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
    };
  } catch {
    return {
      profile: DEFAULT_GUEST_PROFILE,
      progress: {},
      quizResults: [],
      gameScores: {},
      activities: [],
    };
  }
}

interface AppContextValue {
  page: AppPage;
  setPage: (p: AppPage) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signInError: string | null;
  signInWithGoogle: () => Promise<boolean>;
  logout: () => Promise<void>;
  profile: UserProfile;
  progressMap: Record<string, LessonProgress>;
  quizResults: QuizResultRecord[];
  gameScores: Record<string, GameScoreRecord>;
  activities: ActivityRecord[];
  playbackSpeed: number;
  setPlaybackSpeed: (speed: number) => void;
  updateDailyGoal: (minutes: number) => Promise<void>;
  updateDisplayName: (name: string) => Promise<void>;
  completeLesson: (lessonId: string, level: number, title: string, starsEarned?: number) => Promise<void>;
  recordQuizResult: (quizId: string, title: string, level: number, score: number, totalQuestions: number, passed: boolean) => Promise<void>;
  recordGameScore: (gameId: string, title: string, score: number, difficulty: Difficulty) => Promise<void>;
  logStudyActivity: (title: string, category: ActivityRecord['category'], xpEarned?: number) => Promise<void>;
  ustadzContextTopic: string | null;
  openUstadzWithTopic: (topic: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  branding: AppBranding;
  updateBranding: (next: Partial<AppBranding>, opts?: { silent?: boolean }) => void;
  resetBranding: () => void;
  brandingModalOpen: boolean;
  setBrandingModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [page, setPageState] = useState<AppPage>('landing');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);

  const initialLocal = loadLocalSnapshot();
  const [profile, setProfile] = useState<UserProfile>(initialLocal.profile);
  const [progressMap, setProgressMap] = useState<Record<string, LessonProgress>>(initialLocal.progress);
  const [quizResults, setQuizResults] = useState<QuizResultRecord[]>(initialLocal.quizResults);
  const [gameScores, setGameScores] = useState<Record<string, GameScoreRecord>>(initialLocal.gameScores);
  const [activities, setActivities] = useState<ActivityRecord[]>(initialLocal.activities);
  const [playbackSpeed, setPlaybackSpeedState] = useState<number>(initialLocal.profile.preferredSpeed || 1);
  const [ustadzContextTopic, setUstadzContextTopic] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [branding, setBranding] = useState<AppBranding>(() => loadBranding());
  const [brandingModalOpen, setBrandingModalOpen] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const setPage = useCallback((p: AppPage) => {
    setPageState(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      try {
        localStorage.setItem(THEME_KEY, 'dark');
      } catch {}
    } else {
      root.classList.remove('dark');
      try {
        localStorage.setItem(THEME_KEY, 'light');
      } catch {}
    }
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => setDarkMode((d) => !d), []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-palette', branding.palette);
    document.title = `${getFullBrandTitle(branding)} — Belajar Mengaji Bertahap & Interaktif`;
    saveBranding(branding);
  }, [branding]);

  const updateBranding = useCallback(
    (next: Partial<AppBranding>, opts?: { silent?: boolean }) => {
      setBranding((prev) => sanitizeBranding({ ...prev, ...next }));
      if (!opts?.silent) {
        showToast('Nama & warna aplikasi berhasil disimpan.');
      }
    },
    [showToast]
  );

  const resetBranding = useCallback(() => {
    setBranding(DEFAULT_BRANDING);
    showToast('Nama & warna dikembalikan ke tampilan awal.');
  }, [showToast]);

  // Persist guest snapshot locally when not authenticated
  useEffect(() => {
    if (!authReady || user) return;
    try {
      const snap: LocalSnapshot = {
        profile,
        progress: progressMap,
        quizResults: quizResults.slice(0, 30),
        gameScores,
        activities: activities.slice(0, 30),
      };
      localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify(snap));
    } catch {}
  }, [authReady, user, profile, progressMap, quizResults, gameScores, activities]);

  // Listen to Firebase Auth & hydrate Firestore profile
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setIsAdmin(false);
        const local = loadLocalSnapshot();
        setProfile(local.profile);
        setProgressMap(local.progress);
        setQuizResults(local.quizResults);
        setGameScores(local.gameScores);
        setActivities(local.activities);
        setAuthReady(true);
        return;
      }

      // Check admin status: bootstrapped email verified OR /admins/{uid} doc
      let adminFlag = isBootstrappedAdmin(firebaseUser.email, firebaseUser.emailVerified);
      if (!adminFlag) {
        try {
          const adminDoc = await getDoc(doc(db, 'admins', firebaseUser.uid));
          if (adminDoc.exists()) adminFlag = true;
        } catch {
          // Ignore permission denied for non-admins
        }
      }
      setIsAdmin(adminFlag);

      try {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          const data = userSnap.data() as UserProfile;
          setProfile({
            ...DEFAULT_GUEST_PROFILE,
            ...data,
            uid: firebaseUser.uid,
            email: firebaseUser.email || undefined,
          });
          setPlaybackSpeedState(data.preferredSpeed || 1);
        } else {
          const newProfile = {
            uid: firebaseUser.uid,
            displayName: (firebaseUser.displayName || 'Penuntut Ilmu').slice(0, 100),
            role: 'student' as const, // Never self-assign admin
            levelName: 'Pemula' as const,
            xp: 0,
            stars: 0,
            dailyGoalMinutes: 15,
            todayMinutes: 0,
            streakDays: 1,
            completedLessonsCount: 0,
            lastLessonId: 'hijaiyah-1',
            lastLessonTitle: 'Level 1: Mengenal Huruf Hijaiyah',
            preferredSpeed: 1,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, newProfile);
          setProfile({ ...newProfile, email: firebaseUser.email || undefined });
        }

        // Load user subcollections with bounded limits
        const [progSnap, quizSnap, gameSnap, actSnap] = await Promise.all([
          getDocs(query(collection(db, `users/${firebaseUser.uid}/progress`), where('ownerId', '==', firebaseUser.uid), limit(100))),
          getDocs(query(collection(db, `users/${firebaseUser.uid}/quizResults`), where('ownerId', '==', firebaseUser.uid), orderBy('createdAt', 'desc'), limit(30))),
          getDocs(query(collection(db, `users/${firebaseUser.uid}/gameScores`), where('ownerId', '==', firebaseUser.uid), limit(30))),
          getDocs(query(collection(db, `users/${firebaseUser.uid}/activity`), where('ownerId', '==', firebaseUser.uid), orderBy('createdAt', 'desc'), limit(25))),
        ]);

        const loadedProg: Record<string, LessonProgress> = {};
        progSnap.forEach((d) => {
          const p = d.data() as LessonProgress;
          loadedProg[p.lessonId] = p;
        });
        setProgressMap(loadedProg);

        const loadedQuiz: QuizResultRecord[] = [];
        quizSnap.forEach((d) => {
          const q = d.data() as QuizResultRecord & { createdAt?: { toDate?: () => Date } };
          loadedQuiz.push({
            id: d.id,
            quizId: q.quizId,
            title: q.title,
            level: q.level,
            score: q.score,
            totalQuestions: q.totalQuestions,
            passed: q.passed,
            createdAtText: q.createdAt?.toDate ? q.createdAt.toDate().toLocaleDateString('id-ID') : 'Baru saja',
          });
        });
        setQuizResults(loadedQuiz);

        const loadedGames: Record<string, GameScoreRecord> = {};
        gameSnap.forEach((d) => {
          const g = d.data() as GameScoreRecord;
          loadedGames[g.gameId] = g;
        });
        setGameScores(loadedGames);

        const loadedAct: ActivityRecord[] = [];
        actSnap.forEach((d) => {
          const a = d.data() as ActivityRecord & { createdAt?: { toDate?: () => Date } };
          loadedAct.push({
            id: d.id,
            title: a.title,
            category: a.category,
            xpEarned: a.xpEarned,
            timestamp: a.createdAt?.toDate
              ? a.createdAt.toDate().toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
              : 'Baru saja',
          });
        });
        setActivities(loadedAct);
      } catch (err) {
        console.error('Failed loading user data:', err);
        try {
          handleFirestoreError(err, OperationType.GET, `users/${firebaseUser.uid}`);
        } catch {
          // Keep UI running gracefully if Firestore read fails during initial setup
        }
      } finally {
        setAuthReady(true);
      }
    });
    return () => unsub();
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setSignInError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Berhasil masuk dengan akun Google.');
      return true;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal masuk dengan Google.';
      if (msg.includes('popup-closed-by-user')) {
        setSignInError('Jendela login ditutup sebelum selesai.');
      } else {
        setSignInError('Login belum berhasil. Pastikan pop-up diizinkan dan coba kembali.');
      }
      return false;
    }
  }, [showToast]);

  const logout = useCallback(async () => {
    await signOut(auth);
    showToast('Anda telah keluar dari akun.');
    setPageState('landing');
  }, [showToast]);

  const setPlaybackSpeed = useCallback(
    (speed: number) => {
      setPlaybackSpeedState(speed);
      setProfile((prev) => ({ ...prev, preferredSpeed: speed }));
      if (user) {
        updateDoc(doc(db, 'users', user.uid), {
          preferredSpeed: speed,
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    },
    [user]
  );

  const logStudyActivity = useCallback(
    async (title: string, category: ActivityRecord['category'], xpEarned = 10) => {
      const safeTitle = title.slice(0, 160);
      const entry: ActivityRecord = {
        id: `local-${Date.now()}`,
        title: safeTitle,
        category,
        xpEarned,
        timestamp: new Date().toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
      };
      setActivities((prev) => [entry, ...prev].slice(0, 25));

      if (!user) return;
      try {
        await addDoc(collection(db, `users/${user.uid}/activity`), {
          ownerId: user.uid,
          title: safeTitle,
          category,
          xpEarned,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        console.error('Activity log error:', err);
      }
    },
    [user]
  );

  const completeLesson = useCallback(
    async (lessonId: string, level: number, title: string, starsEarned = 3) => {
      const alreadyCompleted = Boolean(progressMap[lessonId]?.completed);
      const prevStars = progressMap[lessonId]?.stars || 0;
      const newStarsForLesson = Math.max(prevStars, starsEarned);
      const starsDelta = Math.max(0, newStarsForLesson - prevStars);
      const xpDelta = alreadyCompleted ? 10 : 50;

      const updatedProgress: LessonProgress = {
        lessonId,
        level,
        completed: true,
        stars: newStarsForLesson,
        bestQuizScore: progressMap[lessonId]?.bestQuizScore || 0,
      };

      const nextProgMap = { ...progressMap, [lessonId]: updatedProgress };
      setProgressMap(nextProgMap);

      const newCompletedCount = Object.values(nextProgMap).filter((p) => p.completed).length;
      const newXp = profile.xp + xpDelta;
      const newStars = profile.stars + starsDelta;
      const newMinutes = Math.min(360, profile.todayMinutes + 4);
      const newTier = computeTier(newXp);

      setProfile((prev) => ({
        ...prev,
        xp: newXp,
        stars: newStars,
        todayMinutes: newMinutes,
        completedLessonsCount: newCompletedCount,
        levelName: newTier,
        lastLessonId: lessonId,
        lastLessonTitle: title.slice(0, 160),
      }));

      showToast(alreadyCompleted ? `Materi diulang · +${xpDelta} XP` : `Alhamdulillah, selesai! +${xpDelta} XP · ${starsEarned} bintang`);

      if (user) {
        try {
          await setDoc(doc(db, `users/${user.uid}/progress`, lessonId), {
            ownerId: user.uid,
            lessonId,
            level,
            completed: true,
            stars: newStarsForLesson,
            bestQuizScore: updatedProgress.bestQuizScore,
            updatedAt: serverTimestamp(),
          });
          await updateDoc(doc(db, 'users', user.uid), {
            xp: newXp,
            stars: newStars,
            todayMinutes: newMinutes,
            completedLessonsCount: newCompletedCount,
            levelName: newTier,
            lastLessonId: lessonId.slice(0, 120),
            lastLessonTitle: title.slice(0, 160),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/progress/${lessonId}`);
        }
      }

      await logStudyActivity(`Menyelesaikan: ${title}`, 'materi', xpDelta);
    },
    [progressMap, profile, user, showToast, logStudyActivity]
  );

  const recordQuizResult = useCallback(
    async (
      quizId: string,
      title: string,
      level: number,
      score: number,
      totalQuestions: number,
      passed: boolean
    ) => {
      const xpEarned = passed ? 80 : 20;
      const starsDelta = passed ? 2 : 0;
      const rec: QuizResultRecord = {
        id: `quiz-${Date.now()}`,
        quizId,
        title,
        level,
        score,
        totalQuestions,
        passed,
        createdAtText: new Date().toLocaleDateString('id-ID'),
      };
      setQuizResults((prev) => [rec, ...prev].slice(0, 30));

      const newXp = profile.xp + xpEarned;
      const newStars = profile.stars + starsDelta;
      const newTier = computeTier(newXp);
      const newMinutes = Math.min(360, profile.todayMinutes + 5);

      setProfile((prev) => ({
        ...prev,
        xp: newXp,
        stars: newStars,
        levelName: newTier,
        todayMinutes: newMinutes,
      }));

      if (user) {
        try {
          await addDoc(collection(db, `users/${user.uid}/quizResults`), {
            ownerId: user.uid,
            quizId,
            title: title.slice(0, 160),
            level,
            score,
            totalQuestions,
            passed,
            createdAt: serverTimestamp(),
          });
          await updateDoc(doc(db, 'users', user.uid), {
            xp: newXp,
            stars: newStars,
            levelName: newTier,
            todayMinutes: newMinutes,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/quizResults`);
        }
      }

      await logStudyActivity(`Kuis: ${title} (${score}%)`, 'kuis', xpEarned);
    },
    [profile, user, logStudyActivity]
  );

  const recordGameScore = useCallback(
    async (gameId: string, title: string, score: number, difficulty: Difficulty) => {
      const existing = gameScores[gameId];
      const bestScore = Math.max(existing?.bestScore || 0, score);
      const plays = (existing?.plays || 0) + 1;
      const updated: GameScoreRecord = {
        gameId,
        title,
        bestScore,
        plays,
        bestDifficulty: score >= (existing?.bestScore || 0) ? difficulty : existing?.bestDifficulty || difficulty,
      };
      setGameScores((prev) => ({ ...prev, [gameId]: updated }));

      const xpEarned = Math.min(60, Math.max(15, Math.round(score / 4)));
      const newXp = profile.xp + xpEarned;
      const newTier = computeTier(newXp);
      const newMinutes = Math.min(360, profile.todayMinutes + 2);
      setProfile((prev) => ({
        ...prev,
        xp: newXp,
        levelName: newTier,
        todayMinutes: newMinutes,
      }));

      if (user) {
        try {
          await setDoc(doc(db, `users/${user.uid}/gameScores`, gameId), {
            ownerId: user.uid,
            gameId,
            title: title.slice(0, 120),
            bestScore,
            plays,
            bestDifficulty: updated.bestDifficulty,
            updatedAt: serverTimestamp(),
          });
          await updateDoc(doc(db, 'users', user.uid), {
            xp: newXp,
            levelName: newTier,
            todayMinutes: newMinutes,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/gameScores/${gameId}`);
        }
      }

      await logStudyActivity(`Game: ${title} (skor ${score})`, 'game', xpEarned);
    },
    [gameScores, profile, user, logStudyActivity]
  );

  const updateDailyGoal = useCallback(
    async (minutes: number) => {
      const safe = Math.min(180, Math.max(5, Math.round(minutes)));
      setProfile((prev) => ({ ...prev, dailyGoalMinutes: safe }));
      showToast(`Target belajar harian diatur ke ${safe} menit.`);
      if (user) {
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            dailyGoalMinutes: safe,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
        }
      }
    },
    [user, showToast]
  );

  const updateDisplayName = useCallback(
    async (name: string) => {
      const safe = name.trim().slice(0, 100);
      if (!safe) return;
      setProfile((prev) => ({ ...prev, displayName: safe }));
      showToast('Nama profil diperbarui.');
      if (user) {
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            displayName: safe,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
        }
      }
    },
    [user, showToast]
  );

  const openUstadzWithTopic = useCallback((topic: string) => {
    setUstadzContextTopic(topic);
    setPageState('ustadz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <AppContext.Provider
      value={{
        page,
        setPage,
        darkMode,
        toggleDarkMode,
        user,
        authReady,
        isAdmin,
        signInError,
        signInWithGoogle,
        logout,
        profile,
        progressMap,
        quizResults,
        gameScores,
        activities,
        playbackSpeed,
        setPlaybackSpeed,
        updateDailyGoal,
        updateDisplayName,
        completeLesson,
        recordQuizResult,
        recordGameScore,
        logStudyActivity,
        ustadzContextTopic,
        openUstadzWithTopic,
        toastMessage,
        showToast,
        branding,
        updateBranding,
        resetBranding,
        brandingModalOpen,
        setBrandingModalOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
