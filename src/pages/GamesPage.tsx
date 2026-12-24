import { useState } from 'react';
import { Gamepad2, Play, Star, Sparkles } from 'lucide-react';
import { GAMES_LIST } from '../data/gamesData';
import { GamePlayer } from '../components/GamePlayer';
import { useApp } from '../context/AppContext';
import type { GameConfig } from '../types';

const GAMES_BANNER = '/src/assets/images/games_banner_1797825889919.jpg';
const CATEGORIES = ['Semua', 'Tebak Hijaiyah', 'Hijaiyah', 'Harakat', 'Kata', 'Tajwid', 'Makharij', 'Mushaf'] as const;

const CATEGORY_ACCENT: Record<string, { chip: string; badge: string; border: string; button: string }> = {
  Hijaiyah: {
    chip: 'from-emerald-400 to-green-600 text-white',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
    border: 'border-emerald-200/90 hover:border-emerald-500 dark:border-emerald-800/70 dark:hover:border-emerald-400',
    button: 'bg-gradient-to-b from-emerald-500 to-emerald-600 text-white',
  },
  Harakat: {
    chip: 'from-sky-400 to-blue-600 text-white',
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200',
    border: 'border-sky-200/90 hover:border-sky-500 dark:border-sky-800/70 dark:hover:border-sky-400',
    button: 'bg-gradient-to-b from-sky-500 to-blue-600 text-white',
  },
  Kata: {
    chip: 'from-amber-400 to-orange-500 text-white',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200',
    border: 'border-amber-200/90 hover:border-amber-500 dark:border-amber-800/70 dark:hover:border-amber-400',
    button: 'bg-gradient-to-b from-amber-500 to-orange-500 text-white',
  },
  Tajwid: {
    chip: 'from-pink-400 to-rose-500 text-white',
    badge: 'bg-pink-100 text-pink-800 dark:bg-pink-900/50 dark:text-pink-200',
    border: 'border-pink-200/90 hover:border-pink-500 dark:border-pink-800/70 dark:hover:border-pink-400',
    button: 'bg-gradient-to-b from-pink-500 to-rose-500 text-white',
  },
  Makharij: {
    chip: 'from-teal-400 to-cyan-600 text-white',
    badge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-200',
    border: 'border-teal-200/90 hover:border-teal-500 dark:border-teal-800/70 dark:hover:border-teal-400',
    button: 'bg-gradient-to-b from-teal-500 to-cyan-600 text-white',
  },
  Mushaf: {
    chip: 'from-violet-400 to-purple-600 text-white',
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200',
    border: 'border-violet-200/90 hover:border-violet-500 dark:border-violet-800/70 dark:hover:border-violet-400',
    button: 'bg-gradient-to-b from-violet-500 to-purple-600 text-white',
  },
};

export function GamesPage() {
  const { gameScores } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [selectedGame, setSelectedGame] = useState<GameConfig | null>(null);

  if (selectedGame) {
    return <GamePlayer game={selectedGame} onExit={() => setSelectedGame(null)} />;
  }

  const filtered =
    activeCategory === 'Semua'
      ? GAMES_LIST
      : activeCategory === 'Tebak Hijaiyah'
      ? GAMES_LIST.filter((g) => g.isGuessHijaiyah)
      : GAMES_LIST.filter((g) => g.category === activeCategory);

  const totalPlays = Object.values(gameScores).reduce((sum, g) => sum + g.plays, 0);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="relative rounded-[28px] overflow-hidden border-[3px] border-white/90 dark:border-emerald-800/70 shadow-xl min-h-[200px] flex items-center bg-gradient-to-r from-amber-300 via-orange-400 to-pink-400">
        <img
          src={GAMES_BANNER}
          alt="Permainan edukatif Islami"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/90 via-orange-400/75 to-transparent dark:from-[#122620]/95 dark:via-[#122620]/85 dark:to-transparent" />
        <div className="relative z-10 p-6 sm:p-8 max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-emerald-900/70 text-amber-700 dark:text-amber-300 text-xs font-extrabold shadow-sm tabular-nums">
            <Sparkles className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            {GAMES_LIST.length} Game Seru · 8 Tebak Hijaiyah · {totalPlays}x dimainkan
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white text-shadow-pop leading-tight">
            Arena Game Belajar Mengaji
          </h1>
          <p className="text-sm font-semibold text-white/95 drop-shadow-sm max-w-xl">
            Latih hafalan huruf lewat 8 variasi Tebak Huruf Hijaiyah, serta game harakat, tajwid, makharijul huruf, dan Juz Amma tanpa musik agar lebih fokus belajar.
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="glass-cream-panel rounded-2xl p-2 flex flex-wrap gap-1.5 w-fit">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-gradient-to-b from-emerald-400 to-green-600 text-white shadow-md scale-[1.02]'
                : 'text-[#1b4a3e] dark:text-[#cde7dc] hover:bg-emerald-50 dark:hover:bg-emerald-900/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((game) => {
          const rec = gameScores[game.id];
          const accent = CATEGORY_ACCENT[game.category] || CATEGORY_ACCENT.Hijaiyah;
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => setSelectedGame(game)}
              className={`text-left p-5 rounded-[24px] bg-white/95 dark:bg-[#11241d]/95 border-2 ${accent.border} shadow-md hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group cursor-pointer`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold tabular-nums ${accent.badge}`}>
                    #{String(game.number).padStart(2, '0')} · {game.category}
                  </span>
                  {rec ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-xs font-extrabold tabular-nums">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                      {rec.bestScore}
                    </span>
                  ) : (
                    <span className={`w-7 h-7 rounded-xl bg-gradient-to-br ${accent.chip} flex items-center justify-center shadow-sm`}>
                      <Gamepad2 className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <h2 className="font-display text-lg font-bold text-[#143d32] dark:text-[#f2faf6] group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors leading-snug">
                  {game.title}
                </h2>
                <p className="text-xs font-medium text-[#3b5e51] dark:text-[#b2d1c4] leading-relaxed">
                  {game.shortDesc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-emerald-100 dark:border-emerald-900/50 flex items-center justify-between">
                <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-sm ${accent.button}`}>
                  <Play className="w-3 h-3 fill-current" />
                  Mainkan
                </span>
                {game.isGuessHijaiyah && (
                  <span className="text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300">
                    Tebak Huruf
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

