export type AppPage =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'hijaiyah'
  | 'iqro'
  | 'harakat'
  | 'sambung'
  | 'mad'
  | 'tajwid'
  | 'makharij'
  | 'mushaf'
  | 'games'
  | 'quiz'
  | 'ustadz'
  | 'profile'
  | 'admin';

export type LearnerTier = 'Pemula' | 'Berkembang' | 'Menengah' | 'Mahir';
export type Difficulty = 'Pemula' | 'Menengah' | 'Mahir';

export interface UserProfile {
  uid: string;
  displayName: string;
  email?: string;
  role: 'student' | 'admin';
  levelName: LearnerTier;
  xp: number;
  stars: number;
  dailyGoalMinutes: number;
  todayMinutes: number;
  streakDays: number;
  completedLessonsCount: number;
  lastLessonId?: string;
  lastLessonTitle?: string;
  preferredSpeed?: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface LessonProgress {
  lessonId: string;
  level: number;
  completed: boolean;
  stars: number;
  bestQuizScore: number;
}

export interface QuizResultRecord {
  id?: string;
  quizId: string;
  title: string;
  level: number;
  score: number;
  totalQuestions: number;
  passed: boolean;
  createdAtText?: string;
}

export interface GameScoreRecord {
  gameId: string;
  title: string;
  bestScore: number;
  plays: number;
  bestDifficulty: Difficulty;
}

export interface ActivityRecord {
  id?: string;
  title: string;
  category: 'materi' | 'game' | 'kuis' | 'mushaf' | 'ustadz';
  xpEarned: number;
  timestamp: string;
}

export interface HijaiyahLetter {
  id: string;
  order: number;
  arabic: string;
  name: string;
  latin: string;
  isolated: string;
  initial: string;
  medial: string;
  final: string;
  connectsLeft: boolean;
  makhraj: string;
  makhrajGroup: 'Al-Jauf' | 'Al-Halq' | 'Al-Lisan' | 'Asy-Syafatain' | 'Al-Khaisyum';
  tip: string;
  exampleWord: string;
  exampleLatin: string;
  exampleMeaning: string;
}

export interface HarakatItem {
  id: string;
  name: string;
  arabicMark: string;
  symbolDisplay: string;
  soundLabel: string;
  explanation: string;
  examples: Array<{ arabic: string; latin: string; meaning?: string }>;
  commonMistake: string;
}

export interface TajwidChapter {
  id: string;
  level: 4 | 5;
  sectionCode: string;
  sectionTitle: string;
  title: string;
  objective: string;
  explanation: string;
  letters?: string[];
  lengthRule?: string;
  howToRead: string;
  commonMistake: string;
  reference: string;
  khilafNote?: string;
  examples: Array<{
    arabic: string;
    latin: string;
    surahRef: string;
    surahNumber?: number;
    ayahNumber?: number;
    note: string;
  }>;
  summary: string;
}

export interface MakhrajRegion {
  id: 'jauf' | 'halq' | 'lisan' | 'syafatain' | 'khaisyum';
  name: string;
  arabicName: string;
  meaning: string;
  pinX: number; // % from left
  pinY: number; // % from top
  letters: string[];
  subPositions: Array<{ name: string; letters: string; detail: string }>;
  description: string;
  tip: string;
}

export interface SifatHuruf {
  id: string;
  category: 'berlawanan' | 'tidak-berlawanan';
  name: string;
  arabicName: string;
  opposite?: string;
  meaning: string;
  letters: string;
  example: string;
}

export interface SurahMeta {
  number: number;
  name: string;
  latinName: string;
  meaning: string;
  ayahCount: number;
  type: 'Makkiyah' | 'Madaniyah';
  focusTajwid: string;
}

export interface SurahAyah {
  number: number;
  numberInSurah: number;
  text: string;
  audio: string | null;
  translation: string;
  juz: number;
  page: number;
}

export interface LoadedSurah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
  riwayat: string;
  reciter: string;
  ayahs: SurahAyah[];
}

export interface QuizQuestion {
  id: string;
  level: number;
  type: 'mcq' | 'boolean' | 'order' | 'match';
  prompt: string;
  arabicPrompt?: string;
  options?: string[];
  correctIndex?: number;
  correctBoolean?: boolean;
  sequenceItems?: string[]; // in correct order
  matchPairs?: Array<{ left: string; right: string }>;
  explanation: string;
}

export interface QuizDefinition {
  id: string;
  level: number;
  title: string;
  subtitle: string;
  passingScore: number; // %
  questions: QuizQuestion[];
}

export type GameEngineKind =
  | 'quiz-choice'
  | 'pair-match'
  | 'sequence-order'
  | 'memory-flip'
  | 'spot-grid'
  | 'wheel-spin'
  | 'word-build'
  | 'adventure'
  | 'blitz-timer';

export interface GameConfig {
  id: string;
  number: number;
  title: string;
  shortDesc: string;
  category: 'Hijaiyah' | 'Harakat' | 'Kata' | 'Tajwid' | 'Makharij' | 'Mushaf';
  engine: GameEngineKind;
  rules: string[];
  accentTone: 'emerald' | 'gold' | 'teal';
  isGuessHijaiyah?: boolean;
}

export interface CustomLesson {
  id: string;
  authorId: string;
  title: string;
  level: number;
  category: string;
  arabicText?: string;
  transliteration?: string;
  explanation: string;
  audioUrl?: string;
  reference: string;
}

export interface CustomQuestion {
  id: string;
  authorId: string;
  level: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GameCategoryDoc {
  id: string;
  authorId: string;
  name: string;
  description: string;
  active: boolean;
}

export interface ReferenceSourceDoc {
  id: string;
  authorId: string;
  title: string;
  author: string;
  riwayat: string;
  notes?: string;
}
