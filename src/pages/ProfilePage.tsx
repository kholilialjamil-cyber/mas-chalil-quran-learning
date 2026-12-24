import { useState } from 'react';
import { Award, CheckCircle2, Palette, Save, Star, Trophy } from 'lucide-react';
import { BrandingSettingsForm } from '../components/BrandingModal';
import { TOTAL_CORE_LESSONS, useApp } from '../context/AppContext';

export function ProfilePage() {
  const { profile, user, progressMap, quizResults, gameScores, activities, updateDisplayName, updateDailyGoal, setPage } = useApp();
  const [nameDraft, setNameDraft] = useState(profile.displayName);
  const [goalDraft, setGoalDraft] = useState(profile.dailyGoalMinutes);

  const completedCount = Object.values(progressMap).filter((p) => p.completed).length;
  const gamesPlayed = Object.values(gameScores).reduce((sum, g) => sum + g.plays, 0);

  const badges = [
    { id: 'mulai', title: 'Langkah Pertama', desc: 'Menyelesaikan 1 materi pertama', unlocked: completedCount >= 1 },
    { id: 'hijaiyah', title: 'Sahabat Hijaiyah', desc: 'Menuntaskan Level 1 Huruf Hijaiyah', unlocked: Boolean(progressMap['hijaiyah-core']?.completed) },
    { id: 'tajwid', title: 'Penjelajah Tajwid', desc: 'Menyelesaikan 5+ materi kurikulum', unlocked: completedCount >= 5 },
    { id: 'gamer', title: 'Belajar Sambil Bermain', desc: 'Memainkan minimal 3 sesi game', unlocked: gamesPlayed >= 3 },
    { id: 'ujian', title: 'Lulus Evaluasi', desc: 'Lulus minimal 1 ujian kenaikan level', unlocked: quizResults.some((q) => q.passed) },
    { id: 'mahir', title: 'Tekun Menuntut Ilmu', desc: 'Mengumpulkan 500+ XP belajar', unlocked: profile.xp >= 500 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-mono text-[#B48A3E] mb-1">Akun & Pencapaian</p>
        <h1 className="font-display text-3xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
          Profil & Progres Belajar
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Form */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-5">
          <div>
            <h2 className="font-semibold text-base text-[#13221C] dark:text-[#F1EFE9]">Pengaturan Profil</h2>
            <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] mt-0.5">
              {user ? `Masuk sebagai ${user.email}` : 'Mode lokal — masuk dengan Google untuk sinkronisasi cloud.'}
            </p>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-[#4A5E56] dark:text-[#A8B8B0] mb-1">Nama Tampilan</label>
              <input
                type="text"
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                maxLength={100}
                className="w-full px-3.5 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A5E56] dark:text-[#A8B8B0] mb-1">Target Belajar Harian (menit)</label>
              <input
                type="number"
                min={5}
                max={180}
                value={goalDraft}
                onChange={(e) => setGoalDraft(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm tabular-nums"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                updateDisplayName(nameDraft);
                updateDailyGoal(goalDraft);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Simpan Perubahan
            </button>
          </div>

          <div className="pt-4 border-t border-[#E5DFD3] dark:border-[#1E332B] grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="font-display text-xl font-semibold text-[#047857] dark:text-emerald-400 tabular-nums">{completedCount}/{TOTAL_CORE_LESSONS}</p>
              <p className="text-[11px] text-[#4A5E56] dark:text-[#A8B8B0]">Materi</p>
            </div>
            <div>
              <p className="font-display text-xl font-semibold text-[#B48A3E] tabular-nums">{profile.stars}</p>
              <p className="text-[11px] text-[#4A5E56] dark:text-[#A8B8B0]">Bintang</p>
            </div>
            <div>
              <p className="font-display text-xl font-semibold tabular-nums">{profile.xp}</p>
              <p className="text-[11px] text-[#4A5E56] dark:text-[#A8B8B0]">Poin XP</p>
            </div>
          </div>
          {!user && (
            <button
              type="button"
              onClick={() => setPage('auth')}
              className="w-full py-2.5 rounded-lg border border-[#047857] text-[#047857] dark:text-emerald-400 text-xs font-medium cursor-pointer"
            >
              Masuk dengan Google
            </button>
          )}
        </div>

        {/* Badges */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-base text-[#13221C] dark:text-[#F1EFE9]">Lencana Pencapaian</h2>
            <span className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] tabular-nums">
              {badges.filter((b) => b.unlocked).length} / {badges.length} terbuka
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {badges.map((b) => (
              <div
                key={b.id}
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  b.unlocked
                    ? 'bg-[#ECFDF5] dark:bg-[#0E2B22] border-[#BBF7D0] dark:border-[#1E4D3D]'
                    : 'bg-[#FAF8F3] dark:bg-[#0B1411] border-[#E5DFD3] dark:border-[#1E332B] opacity-70'
                }`}
              >
                <Award className={`w-5 h-5 shrink-0 mt-0.5 ${b.unlocked ? 'text-[#B48A3E]' : 'text-[#889992]'}`} />
                <div>
                  <p className="text-sm font-semibold text-[#13221C] dark:text-[#F1EFE9]">{b.title}</p>
                  <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Branding & Color Theme Card */}
      <div className="p-6 rounded-3xl glass-cream-panel space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold app-accent-text mb-1">
              <Palette className="w-4 h-4" />
              Kustomisasi Pembeli & Tema
            </div>
            <h2 className="font-display text-xl font-bold text-[#13221C] dark:text-[#F1EFE9]">
              Nama Aplikasi & Warna Tema
            </h2>
            <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] mt-0.5">
              Ubah nama lembaga/pengguna serta warna tampilan aplikasi sesuai selera Anda. Label karya asli tetap terjaga di pojok kiri bawah.
            </p>
          </div>
        </div>
        <BrandingSettingsForm compact />
      </div>

      {/* Quiz & Game Records */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#047857]" /> Riwayat Nilai Kuis
          </h3>
          {quizResults.length === 0 ? (
            <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] py-4">Belum ada riwayat kuis.</p>
          ) : (
            <div className="divide-y divide-[#EFEAE0] dark:divide-[#1E332B]">
              {quizResults.slice(0, 10).map((q, i) => (
                <div key={q.id || i} className="py-2.5 flex items-center justify-between text-xs gap-3">
                  <span className="truncate font-medium">{q.title}</span>
                  <span className={`font-mono tabular-nums shrink-0 ${q.passed ? 'text-[#047857] dark:text-emerald-400' : 'text-[#B48A3E]'}`}>
                    {q.score}% · {q.passed ? 'Lulus' : 'Latihan'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#B48A3E]" /> Skor Terbaik Game
          </h3>
          {Object.keys(gameScores).length === 0 ? (
            <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] py-4">Belum ada skor game tercatat.</p>
          ) : (
            <div className="divide-y divide-[#EFEAE0] dark:divide-[#1E332B]">
              {Object.values(gameScores)
                .sort((a, b) => b.bestScore - a.bestScore)
                .slice(0, 10)
                .map((g) => (
                  <div key={g.gameId} className="py-2.5 flex items-center justify-between text-xs gap-3">
                    <span className="truncate font-medium">{g.title}</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#047857] dark:text-emerald-400 shrink-0">
                      <Star className="w-3 h-3 fill-[#D4AF37] text-[#B48A3E]" />
                      {g.bestScore} ({g.plays}×)
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {activities.length > 0 && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3">
          <h3 className="font-semibold text-sm">Log Aktivitas Terbaru</h3>
          <div className="divide-y divide-[#EFEAE0] dark:divide-[#1E332B]">
            {activities.slice(0, 8).map((a, i) => (
              <div key={a.id || i} className="py-2 flex items-center justify-between text-xs gap-3">
                <span className="truncate">{a.title}</span>
                <span className="text-[#6A7F76] dark:text-[#869B92] tabular-nums shrink-0">{a.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
