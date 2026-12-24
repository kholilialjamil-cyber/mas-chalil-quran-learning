import {
  ArrowRight,
  BookOpen,
  Clock,
  Gamepad2,
  GraduationCap,
  Headphones,
  MessageCircle,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { TOTAL_CORE_LESSONS, useApp } from '../context/AppContext';
import type { AppPage } from '../types';

const PRIMARY_TILES: Array<{ page: AppPage; title: string; subtitle: string; cls: string; icon: React.ReactNode; arrow: string }> = [
  { page: 'iqro', title: 'Pengenalan Huruf', subtitle: '6 Tahap Ceria', cls: 'candy-card-green', icon: <BookOpen className="w-7 h-7 text-emerald-600" />, arrow: 'text-emerald-700' },
  { page: 'hijaiyah', title: 'Huruf Hijaiyah', subtitle: '28 Huruf Dasar', cls: 'candy-card-blue', icon: <span className="font-arabic text-3xl font-bold text-sky-600 leading-none">ا ب</span>, arrow: 'text-sky-700' },
  { page: 'mushaf', title: 'Murattal Al-Qur’an', subtitle: 'Al-Fatihah & Juz 30', cls: 'candy-card-purple', icon: <Headphones className="w-7 h-7 text-purple-600" />, arrow: 'text-purple-700' },
  { page: 'games', title: 'Game Edukasi', subtitle: '27 Game Tanpa Musik', cls: 'candy-card-amber', icon: <Gamepad2 className="w-7 h-7 text-amber-600" />, arrow: 'text-amber-700' },
  { page: 'quiz', title: 'Tantangan Kuis', subtitle: 'Ujian & Sertifikat', cls: 'candy-card-pink', icon: <Trophy className="w-7 h-7 text-rose-500" />, arrow: 'text-rose-600' },
];

const FEATURE_SHORTCUTS: Array<{ page: AppPage; title: string; emoji: string; cls: string }> = [
  { page: 'tajwid', title: 'Ilmu Tajwid', emoji: '📖', cls: 'from-emerald-100 to-teal-100 border-emerald-300' },
  { page: 'harakat', title: 'Harakat', emoji: '✨', cls: 'from-amber-100 to-yellow-100 border-amber-300' },
  { page: 'makharij', title: 'Makharij', emoji: '🌟', cls: 'from-sky-100 to-cyan-100 border-sky-300' },
  { page: 'ustadz', title: 'Ustadz AI', emoji: '🎓', cls: 'from-purple-100 to-pink-100 border-purple-300' },
];

const LEVEL_CARDS: Array<{ level: number; page: AppPage; title: string; subtitle: string; badge: string }> = [
  { level: 1, page: 'hijaiyah', title: 'Huruf Hijaiyah', subtitle: '28 huruf, bentuk & sambung', badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200' },
  { level: 2, page: 'harakat', title: 'Belajar Harakat', subtitle: '8 tanda vokal & mati', badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200' },
  { level: 3, page: 'sambung', title: 'Menyambung Huruf', subtitle: '2 huruf hingga kata sederhana', badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200' },
  { level: 4, page: 'mad', title: 'Mad & Panjang', subtitle: '8 kaidah mad riwayat Hafs', badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200' },
  { level: 5, page: 'tajwid', title: 'Ilmu Tajwid', subtitle: 'Nun, Mim, Ghunnah, Qalqalah, Waqaf', badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200' },
  { level: 6, page: 'makharij', title: 'Makharijul Huruf', subtitle: 'Diagram anatomi & sifat huruf', badge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200' },
  { level: 7, page: 'mushaf', title: 'Mushaf Juz Amma', subtitle: 'Al-Fatihah & 37 surat pendek', badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200' },
];

export function DashboardPage() {
  const { profile, progressMap, quizResults, gameScores, activities, setPage, updateDailyGoal, user } = useApp();

  const completedCount = Object.values(progressMap).filter((p) => p.completed).length;
  const percent = Math.min(100, Math.round((completedCount / TOTAL_CORE_LESSONS) * 100));
  const dailyPercent = Math.min(100, Math.round((profile.todayMinutes / Math.max(1, profile.dailyGoalMinutes)) * 100));
  const pengenalanDone = ['iqro-1', 'iqro-2', 'iqro-3', 'iqro-4', 'iqro-5', 'iqro-6'].filter(
    (id) => progressMap[id]?.completed
  ).length;

  const recommended = (() => {
    if (!progressMap['hijaiyah-core']?.completed) return LEVEL_CARDS[0];
    if (!progressMap['harakat-core']?.completed) return LEVEL_CARDS[1];
    if (!progressMap['sambung-core']?.completed) return LEVEL_CARDS[2];
    if (!progressMap['mad-thabii']?.completed) return LEVEL_CARDS[3];
    if (!progressMap['izhar-halqi']?.completed) return LEVEL_CARDS[4];
    if (!progressMap['makharij-core']?.completed) return LEVEL_CARDS[5];
    return LEVEL_CARDS[6];
  })();

  const gamesPlayedCount = Object.keys(gameScores).length;
  const avgQuiz = quizResults.length
    ? Math.round(quizResults.reduce((sum, q) => sum + q.score, 0) / quizResults.length)
    : 0;

  const weeklyData = [
    { day: 'Sen', menit: Math.max(0, profile.completedLessonsCount > 0 ? 12 : 0) },
    { day: 'Sel', menit: Math.max(0, profile.completedLessonsCount > 1 ? 15 : 0) },
    { day: 'Rab', menit: Math.max(0, profile.completedLessonsCount > 2 ? 10 : 0) },
    { day: 'Kam', menit: Math.max(0, profile.completedLessonsCount > 3 ? 18 : 0) },
    { day: 'Jum', menit: Math.max(0, profile.completedLessonsCount > 4 ? 14 : 0) },
    { day: 'Sab', menit: Math.max(0, profile.completedLessonsCount > 5 ? 16 : 0) },
    { day: 'Hari Ini', menit: profile.todayMinutes },
  ];

  return (
    <div className="space-y-7">
      {/* Playful Greeting Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold text-[#126829] dark:text-[#7CEB54]">
            Assalamu’alaikum · {user ? 'Progres cloud aktif' : 'Mode lokal — masuk untuk menyimpan di cloud'}
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#10382B] dark:text-[#FDFBF5]">
            Selamat Belajar, {profile.displayName}!
          </h1>
          <p className="text-sm font-semibold text-[#3C5C52] dark:text-[#BBD2C8] mt-1">
            Materi terakhir: <span className="text-[#126829] dark:text-[#FFD940]">{profile.lastLessonTitle || 'Pengenalan Huruf'}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPage(recommended.page)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl wood-plaque text-white font-display font-bold text-sm hover:brightness-105 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Ayo Belajar Bersama!</span>
          <span className="w-7 h-7 rounded-full bg-white text-[#9E5209] flex items-center justify-center">
            <ArrowRight className="w-4 h-4 stroke-[2.8]" />
          </span>
        </button>
      </div>

      {/* 5 Glossy Colorful Primary Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {PRIMARY_TILES.map((tile) => (
          <button
            key={tile.page}
            type="button"
            onClick={() => setPage(tile.page)}
            className={`candy-card ${tile.cls} p-4 flex flex-col items-center justify-between text-center min-h-[158px] cursor-pointer text-white`}
          >
            <div className="w-16 h-16 rounded-2xl bg-white/95 shadow-md flex items-center justify-center">
              {tile.icon}
            </div>
            <div className="w-full flex items-end justify-between gap-2 pt-3">
              <div className="text-left">
                <p className="font-display text-base font-bold leading-tight text-shadow-pop">
                  {tile.title}
                </p>
                <p className="text-[11px] font-bold text-white/90">
                  {tile.page === 'iqro' ? `${pengenalanDone}/6 Tahap` : tile.subtitle}
                </p>
              </div>
              <span className={`w-8 h-8 rounded-full bg-white shadow flex items-center justify-center shrink-0 ${tile.arrow}`}>
                <ArrowRight className="w-4 h-4 stroke-[2.8]" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* 3-Panel Highlight Row (matching reference bottom strip) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch pt-2">
        {/* Progres Belajar */}
        <div className="lg:col-span-4 glass-cream-panel rounded-3xl p-5 pt-8 relative flex flex-col justify-between gap-4">
          <span className="absolute -top-3.5 left-5 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-b from-[#FFE36E] to-[#F5A623] border-2 border-[#FFF3B0] shadow-[0_3px_0_#A66206] text-xs font-extrabold text-[#5E3204]">
            <Star className="w-3.5 h-3.5 fill-white text-white" />
            Progres Belajar
          </span>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-b from-[#FFF3C4] to-[#FFD25A] border-2 border-[#F5B027] flex items-center justify-center text-3xl shrink-0">
              🏆
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-bold text-[#17332A] dark:text-[#FDFBF5]">{profile.levelName}</p>
                <span className="text-xs font-extrabold text-[#126829] dark:text-[#7CEB54] tabular-nums">{percent}%</span>
              </div>
              <div className="h-5 w-full rounded-full bg-[#3A6898]/20 dark:bg-black/40 overflow-hidden relative">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FFCC33] to-[#FF9B1A] transition-all"
                  style={{ width: `${Math.max(6, percent)}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-[11px] font-extrabold text-[#1B3A32] dark:text-white tabular-nums">
                  {completedCount}/{TOTAL_CORE_LESSONS} materi
                </span>
              </div>
              <p className="text-[11px] font-bold text-[#4A645B] dark:text-[#A8C2B8] tabular-nums">
                {profile.stars} bintang · {profile.xp} XP · {gamesPlayedCount} game dicoba
              </p>
            </div>
          </div>
          <div className="pt-2 border-t border-black/5 dark:border-white/10 flex items-center justify-between gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-[#3C5C52] dark:text-[#BBD2C8]">
              <Target className="w-3.5 h-3.5 text-emerald-600" />
              Target hari ini: {profile.todayMinutes}/{profile.dailyGoalMinutes} mnt ({dailyPercent}%)
            </span>
            <select
              aria-label="Target belajar harian"
              value={profile.dailyGoalMinutes}
              onChange={(e) => updateDailyGoal(Number(e.target.value))}
              className="bg-white dark:bg-[#0B1411] border border-amber-300 dark:border-emerald-700 rounded-lg px-2 py-1 text-xs font-bold tabular-nums"
            >
              {[10, 15, 20, 30, 45, 60].map((m) => (
                <option key={m} value={m}>{m} mnt</option>
              ))}
            </select>
          </div>
        </div>

        {/* Fitur Unggulan */}
        <div className="lg:col-span-5 glass-cream-panel rounded-3xl p-5 pt-8 relative">
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1 rounded-xl wood-plaque text-xs font-extrabold text-white whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 text-[#FFE36E]" />
            Fitur Unggulan
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            {FEATURE_SHORTCUTS.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => setPage(item.page)}
                className={`p-3 rounded-2xl bg-gradient-to-b ${item.cls} dark:from-[#17302A] dark:to-[#122621] border-2 dark:border-emerald-700/60 hover:-translate-y-1 transition-transform cursor-pointer flex flex-col items-center text-center gap-1.5`}
              >
                <span className="w-11 h-11 rounded-xl bg-white/95 dark:bg-[#0D1E19] flex items-center justify-center text-xl shadow-sm">
                  {item.emoji}
                </span>
                <span className="font-display text-xs font-bold text-[#17332A] dark:text-[#F1EFE9]">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Authentic Hadith Quote */}
        <div className="lg:col-span-3 rounded-3xl bg-[#FFF6DC]/95 dark:bg-[#192820]/95 border-2 border-[#E2BA6A] dark:border-amber-700/50 p-5 shadow-[0_6px_0_rgba(160,115,35,0.16)] flex flex-col justify-center text-center space-y-2">
          <p className="text-xs sm:text-sm font-bold text-[#4D2E0E] dark:text-[#FBE8B8] leading-relaxed">
            “Sebaik-baik kalian adalah yang belajar Al-Qur’an dan mengajarkannya.”
          </p>
          <p className="text-[11px] font-extrabold text-[#9A5D14] dark:text-[#F3CE75]">
            (HR. Bukhari)
          </p>
        </div>
      </div>

      {/* Curriculum Grid & Weekly Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#10382B] dark:text-[#FDFBF5]">
            7 Jenjang Belajar Al-Qur’an
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LEVEL_CARDS.map((card) => {
              const levelDone = Object.values(progressMap).filter((p) => p.level === card.level && p.completed).length;
              return (
                <button
                  key={card.level}
                  type="button"
                  onClick={() => setPage(card.page)}
                  className="text-left p-5 rounded-2xl bg-white/95 dark:bg-[#112624]/95 border-2 border-sky-200/80 dark:border-emerald-800/60 hover:border-emerald-400 shadow-[0_4px_0_rgba(20,90,110,0.08)] transition-all hover:-translate-y-0.5 cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${card.badge}`}>
                      Level {card.level}
                    </span>
                    <span className="text-xs font-bold text-[#4A645B] dark:text-[#A8C2B8] tabular-nums">
                      {levelDone} selesai
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#17332A] dark:text-[#F1EFE9] group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
                    {card.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#4A645B] dark:text-[#A8C2B8] mt-1">{card.subtitle}</p>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setPage('quiz')}
              className="text-left p-5 rounded-2xl bg-gradient-to-br from-[#FFF4D6] to-[#FFE39A] dark:from-[#262012] dark:to-[#1E1A11] border-2 border-amber-300 dark:border-amber-700/60 hover:-translate-y-0.5 transition-all shadow-[0_4px_0_rgba(180,120,20,0.16)] cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-white/80 text-amber-800">
                  Evaluasi
                </span>
                <GraduationCap className="w-5 h-5 text-amber-700 dark:text-amber-300" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#4D2E0E] dark:text-[#FBE8B8]">
                Kuis & Sertifikat
              </h3>
              <p className="text-xs font-bold text-[#7A4B16] dark:text-[#E5C982] mt-1 tabular-nums">
                {quizResults.length > 0 ? `Rata-rata nilai: ${avgQuiz}%` : 'Uji pemahaman tiap level'}
              </p>
            </button>
          </div>
        </div>

        {/* Weekly Chart & History */}
        <div className="lg:col-span-4 space-y-5">
          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#112624]/95 border-2 border-sky-200/80 dark:border-emerald-800/60 shadow-[0_4px_0_rgba(20,90,110,0.08)]">
            <h3 className="font-display text-base font-bold text-[#17332A] dark:text-[#F1EFE9]">
              Waktu Belajar Mingguan
            </h3>
            <p className="text-xs text-[#4A645B] dark:text-[#A8C2B8] mb-3">Sedikit demi sedikit yang penting rutin!</p>
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#456157' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#456157' }} axisLine={false} tickLine={false} width={26} />
                  <Tooltip
                    formatter={(val: unknown) => [`${val} menit`, 'Waktu belajar']}
                    contentStyle={{ borderRadius: 12, border: '2px solid #BAE6FD', fontSize: 12 }}
                  />
                  <Bar dataKey="menit" fill="#22B53D" radius={[8, 8, 0, 0]} maxBarSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-white/95 dark:bg-[#112624]/95 border-2 border-sky-200/80 dark:border-emerald-800/60 shadow-[0_4px_0_rgba(20,90,110,0.08)] space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#17332A] dark:text-[#F1EFE9]">Riwayat Belajar</h3>
              <Clock className="w-4 h-4 text-emerald-600" />
            </div>
            {activities.length === 0 ? (
              <p className="text-xs text-[#4A645B] dark:text-[#A8C2B8] py-2">
                Belum ada riwayat. Mulai satu pelajaran atau game untuk mencatat bintang pertamamu!
              </p>
            ) : (
              <div className="divide-y divide-sky-100 dark:divide-emerald-900/60">
                {activities.slice(0, 5).map((act, i) => (
                  <div key={act.id || i} className="py-2 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#17332A] dark:text-[#F1EFE9] truncate">{act.title}</p>
                      <p className="text-[11px] text-[#5B776D] dark:text-[#96B0A6]">{act.timestamp}</p>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0">
                      +{act.xpEarned} XP
                    </span>
                  </div>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => setPage('ustadz')}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-sky-50 dark:bg-emerald-950/60 border border-sky-200 dark:border-emerald-700 text-xs font-extrabold text-sky-800 dark:text-emerald-200 hover:border-emerald-400 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Tanya Ustadz AI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
