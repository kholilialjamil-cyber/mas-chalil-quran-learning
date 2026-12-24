import React, { useState } from 'react';
import {
  Award,
  BookMarked,
  BookOpen,
  Gamepad2,
  GraduationCap,
  Home,
  LayoutDashboard,
  Link2,
  LogIn,
  LogOut,
  Menu,
  MessageCircle,
  Moon,
  Palette,
  Shield,
  Sparkles,
  Star,
  Sun,
  Type,
  User,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandWordmark } from './IslamicLogo';
import type { AppPage } from '../types';

interface NavGroup {
  heading: string;
  items: Array<{ page: AppPage; label: string; icon: React.ReactNode; chip: string; adminOnly?: boolean }>;
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'Utama',
    items: [
      { page: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, chip: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300' },
      { page: 'landing', label: 'Beranda', icon: <Home className="w-4 h-4" />, chip: 'bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300' },
    ],
  },
  {
    heading: 'Kelas Al-Qur’an',
    items: [
      { page: 'iqro', label: 'Pengenalan Huruf', icon: <BookOpen className="w-4 h-4" />, chip: 'bg-lime-100 text-lime-700 dark:bg-lime-900/60 dark:text-lime-300' },
      { page: 'hijaiyah', label: '1. Huruf Hijaiyah', icon: <Type className="w-4 h-4" />, chip: 'bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300' },
      { page: 'harakat', label: '2. Belajar Harakat', icon: <Volume2 className="w-4 h-4" />, chip: 'bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300' },
      { page: 'sambung', label: '3. Menyambung Huruf', icon: <Link2 className="w-4 h-4" />, chip: 'bg-teal-100 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300' },
      { page: 'mad', label: '4. Mad & Panjang', icon: <BookMarked className="w-4 h-4" />, chip: 'bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300' },
      { page: 'tajwid', label: '5. Ilmu Tajwid', icon: <BookOpen className="w-4 h-4" />, chip: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300' },
      { page: 'makharij', label: '6. Makharijul Huruf', icon: <Sparkles className="w-4 h-4" />, chip: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/60 dark:text-cyan-300' },
      { page: 'mushaf', label: '7. Mushaf Juz Amma', icon: <Award className="w-4 h-4" />, chip: 'bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-300' },
    ],
  },
  {
    heading: 'Latihan & Bimbingan',
    items: [
      { page: 'games', label: '27 Game Edukasi', icon: <Gamepad2 className="w-4 h-4" />, chip: 'bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300' },
      { page: 'quiz', label: 'Kuis & Ujian', icon: <GraduationCap className="w-4 h-4" />, chip: 'bg-pink-100 text-pink-700 dark:bg-pink-900/60 dark:text-pink-300' },
      { page: 'ustadz', label: 'Ustadz AI', icon: <MessageCircle className="w-4 h-4" />, chip: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300' },
      { page: 'profile', label: 'Profil & Progres', icon: <User className="w-4 h-4" />, chip: 'bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300' },
      { page: 'admin', label: 'Dashboard Admin', icon: <Shield className="w-4 h-4" />, chip: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300', adminOnly: true },
    ],
  },
];

const PAGE_TITLES: Record<AppPage, string> = {
  landing: 'Beranda',
  auth: 'Masuk / Daftar',
  dashboard: 'Dashboard Belajar',
  hijaiyah: 'Level 1 · Huruf Hijaiyah',
  iqro: 'Pengenalan Huruf · 6 Tahap Ceria',
  harakat: 'Level 2 · Belajar Harakat',
  sambung: 'Level 3 · Menyambung Huruf',
  mad: 'Level 4 · Mad & Panjang Pendek',
  tajwid: 'Level 5 · Ilmu Tajwid Lengkap',
  makharij: 'Level 6 · Makharijul Huruf & Sifat',
  mushaf: 'Level 7 · Mushaf Digital Juz Amma',
  games: '27 Game Edukasi',
  quiz: 'Kuis, Ujian & Sertifikat',
  ustadz: 'Ustadz AI · Guru Ngaji Virtual',
  profile: 'Profil, Lencana & Progres',
  admin: 'Dashboard Admin',
};

export function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const { page, setPage, darkMode, toggleDarkMode, user, profile, isAdmin, logout, toastMessage, setBrandingModalOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (p: AppPage) => {
    setPage(p);
    setMobileOpen(false);
  };

  const SidebarContent = (
    <div className="flex flex-col h-full bg-white/95 dark:bg-[#0F211E]/95 backdrop-blur-md border-r-2 border-sky-200/90 dark:border-emerald-800/60">
      <div className="h-16 px-4 flex items-center justify-between border-b-2 border-sky-100 dark:border-emerald-900/60 shrink-0">
        <button type="button" onClick={() => handleNav('dashboard')} className="cursor-pointer">
          <BrandWordmark compact />
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-xl text-[#456157] dark:text-[#A8B8B0] cursor-pointer"
          aria-label="Tutup menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.heading}>
            <p className="px-3 mb-2 text-[11px] font-extrabold tracking-wider text-[#5A7B70] dark:text-[#86ABA0] uppercase">
              {group.heading}
            </p>
            <div className="space-y-1">
              {group.items
                .filter((item) => !item.adminOnly || isAdmin)
                .map((item) => {
                  const active = page === item.page;
                  return (
                    <button
                      key={item.page}
                      type="button"
                      onClick={() => handleNav(item.page)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-2xl text-sm font-bold transition-all text-left cursor-pointer whitespace-nowrap truncate ${
                        active
                          ? 'app-primary-btn text-white'
                          : 'text-[#214237] dark:text-[#CEE0D9] hover:bg-sky-50 dark:hover:bg-[#17302A]'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                          active ? 'bg-white/25 text-white' : item.chip
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 pb-12 border-t-2 app-border-soft dark:border-emerald-900/60 space-y-2 shrink-0">
        <div className="px-3 py-2.5 rounded-2xl bg-[#FFF8E6] dark:bg-[#162924] border border-amber-200 dark:border-emerald-800/60">
          <p className="text-sm font-bold text-[#17332A] dark:text-[#F1EFE9] truncate">{profile.displayName}</p>
          <p className="text-xs font-bold text-[#9E5209] dark:text-[#FFD940] tabular-nums">
            {profile.levelName} · {profile.xp} XP · {profile.stars} ★
          </p>
        </div>
        {user ? (
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-[#456157] dark:text-[#A8B8B0] hover:bg-sky-50 dark:hover:bg-[#182A23] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Keluar Akun
          </button>
        ) : (
          <button
            type="button"
            onClick={() => handleNav('auth')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl app-primary-btn text-white text-xs font-bold cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            Masuk untuk Sinkron Cloud
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen sky-meadow-bg text-[#17332A] dark:text-[#F1EFE9] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="relative w-72 max-w-[85vw] h-full z-10">{SidebarContent}</div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 bg-white/85 dark:bg-[#0D1E1C]/90 backdrop-blur-md border-b-2 app-border-soft dark:border-emerald-900/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl border-2 app-border-soft dark:border-emerald-800 bg-white dark:bg-[#122622] text-[#17332A] dark:text-[#F1EFE9] cursor-pointer"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-4 h-4" />
            </button>
            <p className="font-display text-base sm:text-lg font-bold app-accent-text truncate">
              {PAGE_TITLES[page]}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPage('profile')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF8E6] dark:bg-[#182B24] border-2 border-amber-300 dark:border-amber-700/60 text-xs font-extrabold text-[#9E5209] dark:text-[#FFD940] tabular-nums cursor-pointer whitespace-nowrap"
              title="Bintang Anda"
            >
              <Star className="w-3.5 h-3.5 fill-[#FFC82C] text-[#D9820B]" />
              {profile.stars}
            </button>
            <button
              type="button"
              onClick={() => setBrandingModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 app-border-soft dark:border-emerald-800 bg-white dark:bg-[#122622] text-[#17332A] dark:text-[#F1EFE9] hover:border-amber-400 text-xs font-bold whitespace-nowrap cursor-pointer"
              title="Ganti nama & warna aplikasi"
              aria-label="Ganti nama dan warna aplikasi"
            >
              <Palette className="w-3.5 h-3.5 app-accent-text" />
              <span className="hidden md:inline">Warna & Nama</span>
            </button>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 app-border-soft dark:border-emerald-800 bg-white dark:bg-[#122622] text-[#17332A] dark:text-[#F1EFE9] hover:border-emerald-400 text-xs font-bold whitespace-nowrap cursor-pointer"
              aria-label="Ganti tema terang atau gelap"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-[#FFD940]" /> : <Moon className="w-3.5 h-3.5 text-sky-600" />}
              <span className="hidden sm:inline">{darkMode ? 'Terang' : 'Gelap'}</span>
            </button>
            <button
              type="button"
              onClick={() => setPage('ustadz')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full app-primary-btn text-white text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ustadz AI</span>
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-16">
          {children}
        </main>
      </div>

      {/* Subtle Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 px-5 py-3 rounded-2xl app-primary-btn text-white text-sm font-bold shadow-xl border-2 animate-gentle-pop"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
