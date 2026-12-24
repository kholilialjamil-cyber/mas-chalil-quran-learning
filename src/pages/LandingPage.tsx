import {
  ArrowRight,
  BookOpen,
  Gamepad2,
  GraduationCap,
  Headphones,
  Heart,
  Home,
  MessageCircle,
  Palette,
  Sparkles,
  Star,
  Trophy,
  User,
} from 'lucide-react';
import { TOTAL_CORE_LESSONS, useApp } from '../context/AppContext';
import { BrandWordmark } from '../components/IslamicLogo';
import { getFullBrandTitle } from '../lib/branding';
import type { AppPage } from '../types';

const KIDS_SCENE_BG = '/src/assets/images/iqro_kids_bg_1797833327913.jpg';

const PRIMARY_CARDS: Array<{
  page: AppPage;
  title: string;
  subtitle: string;
  cls: string;
  icon: React.ReactNode;
  arrowColor: string;
}> = [
  {
    page: 'iqro',
    title: 'Pengenalan Huruf',
    subtitle: '6 Tahap Ceria',
    cls: 'candy-card-green',
    icon: <BookOpen className="w-9 h-9 text-emerald-600" />,
    arrowColor: 'text-emerald-700',
  },
  {
    page: 'hijaiyah',
    title: 'Huruf Hijaiyah',
    subtitle: '28 Huruf Dasar',
    cls: 'candy-card-blue',
    icon: <span className="font-arabic text-4xl font-bold text-sky-600 leading-none">ا ب</span>,
    arrowColor: 'text-sky-700',
  },
  {
    page: 'mushaf',
    title: 'Murattal Al-Qur’an',
    subtitle: 'Al-Fatihah & Juz 30',
    cls: 'candy-card-purple',
    icon: <Headphones className="w-9 h-9 text-purple-600" />,
    arrowColor: 'text-purple-700',
  },
  {
    page: 'games',
    title: 'Game Edukasi',
    subtitle: '27 Game Tanpa Musik',
    cls: 'candy-card-amber',
    icon: <Gamepad2 className="w-9 h-9 text-amber-600" />,
    arrowColor: 'text-amber-700',
  },
  {
    page: 'quiz',
    title: 'Tantangan Kuis',
    subtitle: 'Ujian & Sertifikat',
    cls: 'candy-card-pink',
    icon: <Trophy className="w-9 h-9 text-rose-500" />,
    arrowColor: 'text-rose-600',
  },
];

const FEATURE_TILES: Array<{
  page: AppPage;
  title: string;
  color: string;
  emoji: string;
}> = [
  { page: 'tajwid', title: 'Ilmu Tajwid', color: 'from-emerald-100 to-teal-100 border-emerald-300', emoji: '📖' },
  { page: 'harakat', title: 'Belajar Harakat', color: 'from-amber-100 to-yellow-100 border-amber-300', emoji: '✨' },
  { page: 'makharij', title: 'Makharijul Huruf', color: 'from-sky-100 to-cyan-100 border-sky-300', emoji: '🌟' },
  { page: 'ustadz', title: 'Ustadz AI', color: 'from-purple-100 to-pink-100 border-purple-300', emoji: '🎓' },
];

export function LandingPage() {
  const { setPage, user, profile, progressMap, branding, setBrandingModalOpen } = useApp();

  const completedCount = Object.values(progressMap).filter((p) => p.completed).length;
  const percent = Math.min(100, Math.round((completedCount / TOTAL_CORE_LESSONS) * 100));

  return (
    <div className="min-h-screen sky-meadow-bg text-[#17332A] dark:text-[#F1EFE9] relative overflow-x-clip">
      {/* Subtle full-bleed joyful sky/mosque backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src={KIDS_SCENE_BG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-55 dark:opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sky-200/35 via-white/25 to-emerald-200/45 dark:from-[#08151D]/85 dark:via-[#0B1E22]/85 dark:to-[#0C211A]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        {/* Top Floating Pill Header */}
        <header className="pt-4 pb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setPage('landing')}
            className="px-3.5 py-2 rounded-2xl bg-white/95 dark:bg-[#102420]/95 border-2 app-border-soft dark:border-emerald-700/60 shadow-[0_4px_0_rgba(20,100,130,0.12)] cursor-pointer shrink-0"
          >
            <BrandWordmark compact />
          </button>

          <nav className="hidden lg:flex items-center gap-1.5 px-2 py-1.5 rounded-full bg-white/95 dark:bg-[#102420]/95 border-2 app-border-soft dark:border-emerald-700/60 shadow-[0_5px_0_rgba(20,100,130,0.12)]">
            <button
              type="button"
              onClick={() => setPage('landing')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full app-primary-btn text-white text-sm font-bold cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              Beranda
            </button>
            <button
              type="button"
              onClick={() => setPage('iqro')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-bold text-[#1B3A32] dark:text-[#D9EBE4] hover:bg-sky-50 dark:hover:bg-white/10 cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-emerald-600" />
              Pengenalan Huruf
            </button>
            <button
              type="button"
              onClick={() => setPage('games')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-bold text-[#1B3A32] dark:text-[#D9EBE4] hover:bg-sky-50 dark:hover:bg-white/10 cursor-pointer whitespace-nowrap"
            >
              <Gamepad2 className="w-4 h-4 text-amber-500" />
              Game
            </button>
            <button
              type="button"
              onClick={() => setPage('mushaf')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-bold text-[#1B3A32] dark:text-[#D9EBE4] hover:bg-sky-50 dark:hover:bg-white/10 cursor-pointer whitespace-nowrap"
            >
              <Headphones className="w-4 h-4 text-purple-600" />
              Mushaf
            </button>
            <button
              type="button"
              onClick={() => setPage('dashboard')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-bold text-[#1B3A32] dark:text-[#D9EBE4] hover:bg-sky-50 dark:hover:bg-white/10 cursor-pointer whitespace-nowrap"
            >
              <GraduationCap className="w-4 h-4 text-sky-600" />
              Dashboard
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setBrandingModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 dark:bg-[#102420]/95 border-2 app-border-soft dark:border-emerald-700/60 shadow-[0_4px_0_rgba(20,100,130,0.12)] text-xs sm:text-sm font-extrabold text-[#1B3A32] dark:text-[#D9EBE4] hover:border-amber-400 cursor-pointer whitespace-nowrap"
              title="Ganti nama & warna aplikasi"
              aria-label="Ganti nama dan warna aplikasi"
            >
              <Palette className="w-4 h-4 app-accent-text" />
              <span className="hidden md:inline">Warna & Nama</span>
            </button>
            <button
              type="button"
              onClick={() => setPage('profile')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 dark:bg-[#102420]/95 border-2 border-amber-300 shadow-[0_4px_0_rgba(180,120,20,0.18)] text-sm font-extrabold text-[#9E5209] dark:text-[#FFD940] tabular-nums cursor-pointer whitespace-nowrap"
              title="Bintang Anda"
            >
              <Star className="w-4 h-4 fill-[#FFC82C] text-[#D9820B]" />
              {profile.stars}
            </button>
            <button
              type="button"
              onClick={() => setPage(user ? 'dashboard' : 'auth')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full app-primary-btn border-2 text-white text-sm font-bold hover:brightness-105 cursor-pointer whitespace-nowrap"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">{user ? 'Dashboard' : 'Masuk'}</span>
            </button>
          </div>
        </header>

        {/* Playful Welcome Hero */}
        <section className="text-center py-6 sm:py-10 space-y-4">
          <div className="inline-block px-5 py-1.5 rounded-xl wood-plaque text-white font-display text-sm sm:text-base font-semibold tracking-wide">
            Selamat Datang di
          </div>

          <h1 className="font-display font-bold leading-[1.06] tracking-tight">
            <span className="block text-5xl sm:text-6xl lg:text-7xl title-3d-green break-words">
              {branding.brandName}
            </span>
            <span className="block text-4xl sm:text-5xl lg:text-6xl title-3d-gold mt-1 break-words">
              {branding.brandSubtitle}
            </span>
          </h1>

          <div className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-2xl bg-[#FFF6D6]/95 dark:bg-[#1A2B24]/95 border-2 border-[#E3B252] shadow-[0_5px_0_rgba(160,110,30,0.22)] max-w-xl mx-auto">
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500 shrink-0" />
            <p className="text-sm sm:text-base font-bold text-[#6E3E12] dark:text-[#FCE7B2]">
              {branding.brandTagline}
            </p>
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500 shrink-0" />
          </div>
        </section>

        {/* 5 Vibrant Glossy Candy Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 pt-2">
          {PRIMARY_CARDS.map((card) => (
            <button
              key={card.page}
              type="button"
              onClick={() => setPage(card.page)}
              className={`candy-card ${card.cls} p-5 flex flex-col items-center justify-between text-center min-h-[188px] cursor-pointer text-white`}
            >
              <div className="w-20 h-20 rounded-2xl bg-white/95 shadow-[inset_0_-3px_0_rgba(0,0,0,0.08),0_4px_10px_rgba(0,0,0,0.12)] flex items-center justify-center">
                {card.icon}
              </div>
              <div className="w-full flex items-end justify-between gap-2 pt-4">
                <div className="text-left">
                  <h2 className="font-display text-lg font-bold leading-tight text-shadow-pop">
                    {card.title}
                  </h2>
                  <p className="text-[11px] font-bold text-white/90 mt-0.5">
                    {card.subtitle}
                  </p>
                </div>
                <span className={`w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center shrink-0 ${card.arrowColor}`}>
                  <ArrowRight className="w-5 h-5 stroke-[2.8]" />
                </span>
              </div>
            </button>
          ))}
        </section>

        {/* Bottom 3-Panel Row: Progres Belajar | Fitur Unggulan | Hadits & CTA */}
        <section className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Progres Belajar Panel */}
          <div className="lg:col-span-3 glass-cream-panel rounded-3xl p-5 flex flex-col justify-between relative pt-8">
            <span className="absolute -top-4 left-5 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-b from-[#FFE36E] to-[#F5A623] border-2 border-[#FFF3B0] shadow-[0_3px_0_#A66206] text-xs font-extrabold text-[#5E3204]">
              <Star className="w-3.5 h-3.5 fill-white text-white" />
              Progres Belajar
            </span>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-b from-[#FFF3C4] to-[#FFD25A] border-2 border-[#F5B027] shadow-inner flex items-center justify-center text-3xl shrink-0">
                🏆
              </div>
              <div className="flex-1 min-w-0 space-y-1.5">
                <p className="font-display text-xl font-bold text-[#17332A] dark:text-[#FDFBF5]">
                  {profile.levelName}
                </p>
                <div className="h-5 w-full rounded-full bg-[#3A6898]/25 dark:bg-black/40 border border-[#3A6898]/25 overflow-hidden relative">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FFCC33] to-[#FF9B1A] transition-all duration-300"
                    style={{ width: `${Math.max(8, percent)}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-[11px] font-extrabold text-[#1D352B] dark:text-white tabular-nums">
                    {completedCount}/{TOTAL_CORE_LESSONS}
                  </span>
                </div>
                <p className="text-[11px] font-bold text-[#4A645B] dark:text-[#A8C2B8] tabular-nums">
                  {profile.xp} XP terkumpul
                </p>
              </div>
            </div>
          </div>

          {/* Fitur Unggulan Panel */}
          <div className="lg:col-span-6 glass-cream-panel rounded-3xl p-5 pt-8 relative">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1 rounded-xl wood-plaque text-xs font-extrabold text-white whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-[#FFE36E]" />
              Fitur Unggulan
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {FEATURE_TILES.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => setPage(item.page)}
                  className={`p-3.5 rounded-2xl bg-gradient-to-b ${item.color} dark:from-[#17302A] dark:to-[#122621] border-2 dark:border-emerald-700/60 hover:-translate-y-1 transition-transform cursor-pointer flex flex-col items-center text-center gap-2 shadow-sm`}
                >
                  <span className="w-12 h-12 rounded-xl bg-white/90 dark:bg-[#0D1E19] flex items-center justify-center text-2xl shadow-sm">
                    {item.emoji}
                  </span>
                  <span className="font-display text-xs sm:text-sm font-bold text-[#17332A] dark:text-[#F1EFE9] leading-tight">
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Authentic Hadith Quote & CTA */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-3">
            <div className="flex-1 rounded-3xl bg-[#FFF6DC]/95 dark:bg-[#192820]/95 border-2 border-[#E2BA6A] dark:border-amber-700/50 p-5 shadow-[0_6px_0_rgba(160,115,35,0.16)] flex flex-col justify-center text-center space-y-2">
              <p className="text-xs sm:text-sm font-bold text-[#4D2E0E] dark:text-[#FBE8B8] leading-relaxed">
                “Sebaik-baik kalian adalah yang belajar Al-Qur’an dan mengajarkannya.”
              </p>
              <p className="text-[11px] font-extrabold text-[#9A5D14] dark:text-[#F3CE75]">
                (HR. Bukhari)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPage('dashboard')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl wood-plaque text-white font-display font-bold text-sm sm:text-base hover:brightness-105 cursor-pointer"
            >
              <span>Ayo Belajar Bersama!</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#9E5209] flex items-center justify-center">
                <ArrowRight className="w-4 h-4 stroke-[2.8]" />
              </span>
            </button>
          </div>
        </section>

        {/* Quick Clean Footer */}
        <footer className="mt-10 pt-5 pb-10 border-t border-black/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-[#2D4D42] dark:text-[#B4C9C1]">
          <p>{getFullBrandTitle(branding)} · Riwayat Hafs ‘an Ashim · Tanpa Musik</p>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => setPage('ustadz')} className="inline-flex items-center gap-1 hover:text-[#126829] cursor-pointer">
              <MessageCircle className="w-3.5 h-3.5" />
              Ustadz AI
            </button>
            <button type="button" onClick={() => setPage('auth')} className="hover:text-[#126829] cursor-pointer">
              Masuk / Daftar
            </button>
            <button type="button" onClick={() => setPage('admin')} className="hover:text-[#126829] cursor-pointer">
              Admin
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
