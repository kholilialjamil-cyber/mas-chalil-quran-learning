import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Gamepad2,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Star,
} from 'lucide-react';
import { IQRO_VOLUMES } from '../data/iqro';
import { useApp } from '../context/AppContext';

const IQRO_BG_IMAGE = '/src/assets/images/iqro_kids_bg_1797833327913.jpg';

type FontScale = 'normal' | 'large' | 'xlarge';

const SCALE_CLASS: Record<FontScale, string> = {
  normal: 'text-2xl sm:text-3xl',
  large: 'text-3xl sm:text-4xl',
  xlarge: 'text-4xl sm:text-5xl',
};

interface JilidTheme {
  tabActive: string;
  tabIdle: string;
  badgeText: string;
  panelBg: string;
  panelBorder: string;
  rowBg: string;
  rowBorder: string;
  rowBadge: string;
  tileHover: string;
  tileDone: string;
  tileDoneText: string;
  latinText: string;
  btnPrimary: string;
  progressFill: string;
  starFill: string;
  tipBg: string;
}

const JILID_THEMES: Record<number, JilidTheme> = {
  1: {
    tabActive: 'bg-gradient-to-br from-emerald-500 to-teal-600 border-emerald-500 text-white shadow-md',
    tabIdle: 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70 hover:border-emerald-400 text-emerald-950 dark:text-emerald-100',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    panelBg: 'bg-gradient-to-b from-emerald-50/80 via-[#FFFCF5] to-teal-50/70 dark:from-[#0E241E] dark:via-[#12201B] dark:to-[#0F2422]',
    panelBorder: 'border-emerald-200/90 dark:border-emerald-800/60',
    rowBg: 'bg-white/80 dark:bg-[#0E1D18]/80',
    rowBorder: 'border-emerald-200/80 dark:border-emerald-800/50',
    rowBadge: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200',
    tileHover: 'hover:border-emerald-400 hover:bg-emerald-50/60 dark:hover:bg-emerald-950/40',
    tileDone: 'bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/60 dark:to-teal-900/50 border-emerald-500',
    tileDoneText: 'text-emerald-900 dark:text-emerald-200',
    latinText: 'text-emerald-700 dark:text-emerald-400',
    btnPrimary: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    progressFill: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    starFill: 'fill-amber-400 text-amber-500',
    tipBg: 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60',
  },
  2: {
    tabActive: 'bg-gradient-to-br from-amber-500 to-orange-500 border-amber-500 text-white shadow-md',
    tabIdle: 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70 hover:border-amber-400 text-amber-950 dark:text-amber-100',
    badgeText: 'text-amber-700 dark:text-amber-300',
    panelBg: 'bg-gradient-to-b from-amber-50/85 via-[#FFFDF7] to-orange-50/70 dark:from-[#241E11] dark:via-[#191B15] dark:to-[#241911]',
    panelBorder: 'border-amber-200/90 dark:border-amber-800/60',
    rowBg: 'bg-white/85 dark:bg-[#1A1A14]/80',
    rowBorder: 'border-amber-200/80 dark:border-amber-800/50',
    rowBadge: 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200',
    tileHover: 'hover:border-amber-400 hover:bg-amber-50/70 dark:hover:bg-amber-950/40',
    tileDone: 'bg-gradient-to-br from-amber-100 to-yellow-100 dark:from-amber-900/60 dark:to-orange-900/40 border-amber-500',
    tileDoneText: 'text-amber-950 dark:text-amber-200',
    latinText: 'text-amber-700 dark:text-amber-400',
    btnPrimary: 'bg-amber-600 hover:bg-amber-700 text-white',
    progressFill: 'bg-gradient-to-r from-amber-500 to-orange-400',
    starFill: 'fill-amber-400 text-amber-500',
    tipBg: 'bg-amber-50/90 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/60',
  },
  3: {
    tabActive: 'bg-gradient-to-br from-sky-500 to-teal-500 border-sky-500 text-white shadow-md',
    tabIdle: 'bg-sky-50/80 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800/70 hover:border-sky-400 text-sky-950 dark:text-sky-100',
    badgeText: 'text-sky-700 dark:text-sky-300',
    panelBg: 'bg-gradient-to-b from-sky-50/85 via-[#F9FEFF] to-teal-50/75 dark:from-[#0E2028] dark:via-[#111E22] dark:to-[#0E2422]',
    panelBorder: 'border-sky-200/90 dark:border-sky-800/60',
    rowBg: 'bg-white/85 dark:bg-[#0D1B20]/80',
    rowBorder: 'border-sky-200/80 dark:border-sky-800/50',
    rowBadge: 'bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200',
    tileHover: 'hover:border-sky-400 hover:bg-sky-50/70 dark:hover:bg-sky-950/40',
    tileDone: 'bg-gradient-to-br from-sky-100 to-teal-100 dark:from-sky-900/60 dark:to-teal-900/50 border-sky-500',
    tileDoneText: 'text-sky-950 dark:text-sky-200',
    latinText: 'text-sky-700 dark:text-sky-400',
    btnPrimary: 'bg-sky-600 hover:bg-sky-700 text-white',
    progressFill: 'bg-gradient-to-r from-sky-500 to-teal-400',
    starFill: 'fill-amber-400 text-amber-500',
    tipBg: 'bg-sky-50/90 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800/60',
  },
  4: {
    tabActive: 'bg-gradient-to-br from-rose-500 to-orange-400 border-rose-500 text-white shadow-md',
    tabIdle: 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/70 hover:border-rose-400 text-rose-950 dark:text-rose-100',
    badgeText: 'text-rose-700 dark:text-rose-300',
    panelBg: 'bg-gradient-to-b from-rose-50/80 via-[#FFFAF7] to-amber-50/70 dark:from-[#261419] dark:via-[#1B1719] dark:to-[#241B12]',
    panelBorder: 'border-rose-200/90 dark:border-rose-800/60',
    rowBg: 'bg-white/85 dark:bg-[#1C1417]/80',
    rowBorder: 'border-rose-200/80 dark:border-rose-800/50',
    rowBadge: 'bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200',
    tileHover: 'hover:border-rose-400 hover:bg-rose-50/70 dark:hover:bg-rose-950/40',
    tileDone: 'bg-gradient-to-br from-rose-100 to-amber-100 dark:from-rose-900/60 dark:to-amber-900/40 border-rose-500',
    tileDoneText: 'text-rose-950 dark:text-rose-200',
    latinText: 'text-rose-700 dark:text-rose-400',
    btnPrimary: 'bg-rose-600 hover:bg-rose-700 text-white',
    progressFill: 'bg-gradient-to-r from-rose-500 to-orange-400',
    starFill: 'fill-amber-400 text-amber-500',
    tipBg: 'bg-rose-50/90 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/60',
  },
  5: {
    tabActive: 'bg-gradient-to-br from-indigo-500 to-violet-500 border-indigo-500 text-white shadow-md',
    tabIdle: 'bg-indigo-50/80 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/70 hover:border-indigo-400 text-indigo-950 dark:text-indigo-100',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
    panelBg: 'bg-gradient-to-b from-indigo-50/80 via-[#FBFBFF] to-violet-50/70 dark:from-[#16172B] dark:via-[#151822] dark:to-[#1E162B]',
    panelBorder: 'border-indigo-200/90 dark:border-indigo-800/60',
    rowBg: 'bg-white/85 dark:bg-[#141624]/80',
    rowBorder: 'border-indigo-200/80 dark:border-indigo-800/50',
    rowBadge: 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200',
    tileHover: 'hover:border-indigo-400 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40',
    tileDone: 'bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/60 dark:to-violet-900/50 border-indigo-500',
    tileDoneText: 'text-indigo-950 dark:text-indigo-200',
    latinText: 'text-indigo-700 dark:text-indigo-400',
    btnPrimary: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    progressFill: 'bg-gradient-to-r from-indigo-500 to-violet-400',
    starFill: 'fill-amber-400 text-amber-500',
    tipBg: 'bg-indigo-50/90 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800/60',
  },
  6: {
    tabActive: 'bg-gradient-to-br from-emerald-600 via-teal-600 to-amber-500 border-emerald-600 text-white shadow-md',
    tabIdle: 'bg-teal-50/80 dark:bg-teal-950/30 border-teal-200 dark:border-teal-800/70 hover:border-amber-400 text-teal-950 dark:text-teal-100',
    badgeText: 'text-teal-700 dark:text-teal-300',
    panelBg: 'bg-gradient-to-b from-teal-50/80 via-[#FFFDF5] to-amber-50/80 dark:from-[#0E2420] dark:via-[#14201C] dark:to-[#241E10]',
    panelBorder: 'border-amber-300/80 dark:border-amber-700/50',
    rowBg: 'bg-white/85 dark:bg-[#101E1A]/80',
    rowBorder: 'border-teal-200/80 dark:border-teal-800/50',
    rowBadge: 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200',
    tileHover: 'hover:border-amber-400 hover:bg-amber-50/60 dark:hover:bg-amber-950/30',
    tileDone: 'bg-gradient-to-br from-emerald-100 to-amber-100 dark:from-emerald-900/60 dark:to-amber-900/40 border-emerald-500',
    tileDoneText: 'text-emerald-950 dark:text-emerald-200',
    latinText: 'text-teal-700 dark:text-teal-400',
    btnPrimary: 'bg-emerald-700 hover:bg-emerald-800 text-white',
    progressFill: 'bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400',
    starFill: 'fill-amber-400 text-amber-500',
    tipBg: 'bg-amber-50/90 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800/60',
  },
};

export function IqroPage() {
  const {
    progressMap,
    completeLesson,
    setPage,
    openUstadzWithTopic,
  } = useApp();

  const [selectedJilid, setSelectedJilid] = useState<number>(1);
  const [pageIdx, setPageIdx] = useState<number>(0);
  const [showLatin, setShowLatin] = useState<boolean>(true);
  const [fontScale, setFontScale] = useState<FontScale>('large');
  const [readTiles, setReadTiles] = useState<Record<string, boolean>>({});

  const volume = IQRO_VOLUMES.find((v) => v.jilid === selectedJilid) || IQRO_VOLUMES[0];
  const currentPage = volume.pages[pageIdx] || volume.pages[0];
  const theme = JILID_THEMES[volume.jilid] || JILID_THEMES[1];
  const isCompleted = Boolean(progressMap[volume.lessonId]?.completed);

  const makeTileKey = (rIdx: number, cIdx: number) => `${selectedJilid}-${pageIdx}-${rIdx}-${cIdx}`;

  const handleToggleTile = (key: string) => {
    setReadTiles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleRow = (rIdx: number) => {
    const row = currentPage.rows[rIdx];
    const allChecked = row.every((_, cIdx) => Boolean(readTiles[makeTileKey(rIdx, cIdx)]));
    setReadTiles((prev) => {
      const next = { ...prev };
      row.forEach((_, cIdx) => {
        next[makeTileKey(rIdx, cIdx)] = !allChecked;
      });
      return next;
    });
  };

  const handleResetPageMarks = () => {
    setReadTiles((prev) => {
      const next = { ...prev };
      currentPage.rows.forEach((row, rIdx) => {
        row.forEach((_, cIdx) => {
          delete next[makeTileKey(rIdx, cIdx)];
        });
      });
      return next;
    });
  };

  let pageTotal = 0;
  let pageReadCount = 0;
  currentPage.rows.forEach((row, rIdx) => {
    row.forEach((_, cIdx) => {
      pageTotal++;
      if (readTiles[makeTileKey(rIdx, cIdx)]) pageReadCount++;
    });
  });
  const pagePercent = pageTotal > 0 ? Math.round((pageReadCount / pageTotal) * 100) : 0;
  const completedJilidCount = IQRO_VOLUMES.filter((v) => progressMap[v.lessonId]?.completed).length;

  return (
    <div className="space-y-6">
      {/* Cheerful Illustrated Banner for Kids */}
      <div className="relative rounded-3xl overflow-hidden border-2 border-amber-200/80 dark:border-emerald-800/70 min-h-[210px] sm:min-h-[230px] flex items-center bg-[#FFFDF5] dark:bg-[#0D1E18] shadow-sm">
        <img
          src={IQRO_BG_IMAGE}
          alt="Latar ilustrasi ceria Islami dengan lentera, bulan sabit, bintang, dan Al-Qur'an"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF7]/85 via-[#FFFDF7]/65 to-transparent dark:from-[#0A1914]/92 dark:via-[#0A1914]/80 dark:to-[#0A1914]/45" />

        <div className="relative z-10 w-full p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-amber-300 tabular-nums">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Kelas Pengenalan Huruf Ceria · {completedJilidCount}/6 Tahap Selesai
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#103528] dark:text-[#FDFBF5]">
              Pengenalan Huruf
            </h1>
            <p className="text-sm sm:text-base text-[#2D4F42] dark:text-[#CFE0D8] leading-relaxed">
              Tampilan penuh warna yang nyaman untuk anak-anak belajar mengaji bersama orang tua atau guru. Ketuk setiap kotak huruf setelah selesai dibaca untuk memberi bintang!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setPage('games')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-orange-500 text-[#1B2B24] font-semibold text-xs sm:text-sm shadow-sm transition-all cursor-pointer whitespace-nowrap"
            >
              <Gamepad2 className="w-4 h-4" />
              Main Game Hijaiyah
            </button>
            <button
              type="button"
              onClick={() =>
                openUstadzWithTopic(
                  `Saya sedang belajar ${volume.title} halaman ${currentPage.pageNum}: ${currentPage.title}. Mohon bimbingan tips membacanya untuk anak.`
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/90 dark:bg-[#122620]/90 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 hover:border-emerald-500 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              Tanya Ustadz AI
            </button>
          </div>
        </div>
      </div>

      {/* Colorful Stage Selector Tabs (Tahap 1 - 6) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {IQRO_VOLUMES.map((vol) => {
          const active = vol.jilid === selectedJilid;
          const done = Boolean(progressMap[vol.lessonId]?.completed);
          const vTheme = JILID_THEMES[vol.jilid] || JILID_THEMES[1];
          return (
            <button
              key={vol.lessonId}
              type="button"
              onClick={() => {
                setSelectedJilid(vol.jilid);
                setPageIdx(0);
              }}
              className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                active ? vTheme.tabActive : vTheme.tabIdle
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-bold">{vol.title}</span>
                {done && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${active ? 'text-amber-200' : vTheme.badgeText}`}
                  />
                )}
              </div>
              <p
                className={`text-[11px] mt-1 line-clamp-2 ${
                  active ? 'text-white/90' : 'text-[#4A5E56] dark:text-[#B4C2BC]'
                }`}
              >
                {vol.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Colorful Reading Board with Soft Illustrated Backdrop */}
      <div
        className={`relative rounded-3xl overflow-hidden border-2 p-5 sm:p-7 space-y-5 shadow-sm ${theme.panelBg} ${theme.panelBorder}`}
      >
        {/* Subtle decorative background wash */}
        <img
          src={IQRO_BG_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.16] dark:opacity-[0.09] pointer-events-none select-none"
        />

        <div className="relative z-10 space-y-5">
          {/* Header & Complete Jilid Action */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/5 dark:border-white/10 pb-4">
            <div className="space-y-1">
              <p className={`text-xs font-mono font-semibold tabular-nums ${theme.badgeText}`}>
                {volume.title} · Halaman {currentPage.pageNum} dari {volume.pages.length} · Bintang baca: {pageReadCount}/{pageTotal}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
                {currentPage.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#42584F] dark:text-[#B4C2BC]">
                Target {volume.title}: {volume.goal}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                completeLesson(volume.lessonId, volume.jilid, `${volume.title}: ${volume.subtitle}`, 3)
              }
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-sm ${
                isCompleted
                  ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border border-emerald-400/60'
                  : theme.btnPrimary
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? `${volume.title} Selesai` : `Tandai ${volume.title} Selesai`}
            </button>
          </div>

          {/* Colorful Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-[#3C5048] dark:text-[#C5D2CC] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Star className={`w-3.5 h-3.5 ${theme.starFill}`} />
                Semangat membaca halaman ini
              </span>
              <span>{pagePercent}%</span>
            </div>
            <div className="h-3 w-full rounded-full bg-white/80 dark:bg-[#0B1411]/70 border border-black/5 dark:border-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${theme.progressFill}`}
                style={{ width: `${pagePercent}%` }}
              />
            </div>
          </div>

          {/* Sub-page Tabs & Utility Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/80 dark:bg-[#0E1B16]/80 border border-black/5 dark:border-white/10">
              {volume.pages.map((p, idx) => (
                <button
                  key={p.pageNum}
                  type="button"
                  onClick={() => setPageIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    idx === pageIdx
                      ? `${theme.btnPrimary} shadow-sm`
                      : 'text-[#4A5E56] dark:text-[#A8B8B0] hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  Hal. {p.pageNum}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleResetPageMarks}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#12201B]/90 hover:border-emerald-500 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Bintang
              </button>

              <button
                type="button"
                onClick={() => setShowLatin((s) => !s)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#12201B]/90 hover:border-emerald-500 cursor-pointer whitespace-nowrap"
              >
                {showLatin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showLatin ? 'Sembunyikan Latin' : 'Tampilkan Latin'}
              </button>

              <select
                aria-label="Ukuran huruf Arab"
                value={fontScale}
                onChange={(e) => setFontScale(e.target.value as FontScale)}
                className="px-3 py-1.5 rounded-xl text-xs font-medium border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#12201B]/90 text-[#13221C] dark:text-[#F1EFE9]"
              >
                <option value="normal">Huruf Normal</option>
                <option value="large">Huruf Besar</option>
                <option value="xlarge">Huruf Sangat Besar</option>
              </select>
            </div>
          </div>

          {/* Instruction & Ustadz Tip */}
          <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center gap-3 ${theme.tipBg}`}>
            <BookOpen className={`w-5 h-5 shrink-0 ${theme.badgeText}`} />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#13221C] dark:text-[#F1EFE9]">
                {currentPage.instruction}
              </p>
              <p className="text-xs text-[#42584F] dark:text-[#B4C2BC]">
                Tips Guru: {currentPage.tip}
              </p>
            </div>
          </div>

          {/* Colorful Interactive Reading Rows (Right-to-Left per row) */}
          <div className="space-y-3.5">
            {currentPage.rows.map((row, rIdx) => {
              const colsClass =
                row.length <= 2
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-2 lg:grid-cols-4';
              const rowAllDone = row.every((_, cIdx) => Boolean(readTiles[makeTileKey(rIdx, cIdx)]));
              return (
                <div
                  key={rIdx}
                  className={`flex flex-col sm:flex-row items-stretch gap-3 p-3.5 rounded-2xl border ${theme.rowBg} ${theme.rowBorder} backdrop-blur-[2px]`}
                >
                  <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-2 sm:w-16 shrink-0 sm:border-r border-b sm:border-b-0 border-black/5 dark:border-white/10 pb-2 sm:pb-0 sm:pr-2.5">
                    <span className={`px-2 py-0.5 rounded-lg text-[11px] font-bold tabular-nums ${theme.rowBadge}`}>
                      {rIdx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleRow(rIdx)}
                      className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
                        rowAllDone
                          ? 'bg-amber-400 border-amber-500 text-white'
                          : 'bg-white dark:bg-[#12201B] border-black/10 dark:border-white/15 text-[#4A5E56] dark:text-[#A8B8B0] hover:border-amber-400'
                      }`}
                      aria-label={`Tandai baris ${rIdx + 1} selesai`}
                      title={rowAllDone ? 'Batalkan tanda baris' : 'Tandai seluruh baris sudah dibaca'}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className={`flex-1 grid ${colsClass} gap-3`} dir="rtl">
                    {row.map((tile, cIdx) => {
                      const key = makeTileKey(rIdx, cIdx);
                      const isDone = Boolean(readTiles[key]);

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleToggleTile(key)}
                          className={`relative min-h-[108px] px-4 py-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 text-center shadow-[0_2px_0_rgba(0,0,0,0.03)] active:scale-[0.98] ${
                            isDone
                              ? theme.tileDone
                              : `bg-white/95 dark:bg-[#12201B]/95 border-black/10 dark:border-white/10 ${theme.tileHover}`
                          }`}
                        >
                          {/* Corner Star Mark */}
                          <span className="absolute top-2.5 left-2.5" dir="ltr">
                            <Star
                              className={`w-4 h-4 transition-transform ${
                                isDone
                                  ? `${theme.starFill} scale-110`
                                  : 'text-black/15 dark:text-white/15'
                              }`}
                            />
                          </span>

                          <span
                            className={`font-mushaf leading-relaxed ${SCALE_CLASS[fontScale]} ${
                              isDone ? theme.tileDoneText : 'text-[#13221C] dark:text-[#F1EFE9]'
                            }`}
                          >
                            {tile.arabic}
                          </span>

                          {showLatin && (
                            <span dir="ltr" className={`text-xs font-semibold ${theme.latinText}`}>
                              {tile.latin}
                            </span>
                          )}

                          {tile.note && (
                            <span dir="ltr" className="text-[11px] text-[#5B7067] dark:text-[#96ABA2]">
                              {tile.note}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Page Navigation */}
          <div className="pt-4 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={pageIdx === 0 && selectedJilid === 1}
              onClick={() => {
                if (pageIdx > 0) setPageIdx(pageIdx - 1);
                else if (selectedJilid > 1) {
                  const prevVol = IQRO_VOLUMES[selectedJilid - 2];
                  setSelectedJilid(prevVol.jilid);
                  setPageIdx(prevVol.pages.length - 1);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#12201B]/90 text-xs sm:text-sm font-medium disabled:opacity-40 hover:border-emerald-500 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Halaman Sebelumnya
            </button>

            <p className="text-xs font-medium text-[#42584F] dark:text-[#B4C2BC] text-center">
              Ketuk kotak huruf setelah dibaca untuk menyalakan bintang!
            </p>

            <button
              type="button"
              onClick={() => {
                if (pageIdx < volume.pages.length - 1) setPageIdx(pageIdx + 1);
                else if (selectedJilid < 6) {
                  setSelectedJilid(selectedJilid + 1);
                  setPageIdx(0);
                } else {
                  setPage('mushaf');
                }
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-sm cursor-pointer ${theme.btnPrimary}`}
            >
              {pageIdx < volume.pages.length - 1
                ? 'Halaman Berikutnya'
                : selectedJilid < 6
                ? `Lanjut ke Tahap ${selectedJilid + 1}`
                : 'Lanjut ke Mushaf Juz Amma'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Gentle Reminder */}
      <p className="text-xs text-center text-[#5B7067] dark:text-[#8DA399] px-4">
        Belajar pengenalan huruf paling baik dilakukan dengan bimbingan langsung orang tua atau guru mengaji agar pelafalan huruf dan panjang-pendeknya tepat.
      </p>
    </div>
  );
}
