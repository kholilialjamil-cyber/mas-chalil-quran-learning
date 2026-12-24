import { useMemo, useState } from 'react';
import { CheckCircle2, Shuffle } from 'lucide-react';
import { HIJAIYAH_LETTERS } from '../data/hijaiyah';
import { AudioPlayControls, VoicePracticePanel } from '../components/AudioControls';
import { useApp } from '../context/AppContext';
import type { HijaiyahLetter } from '../types';

export function HijaiyahPage() {
  const { completeLesson, progressMap, openUstadzWithTopic } = useApp();
  const [filter, setFilter] = useState<'semua' | 'sambung' | 'putus'>('semua');
  const [selected, setSelected] = useState<HijaiyahLetter>(HIJAIYAH_LETTERS[0]);
  const [quizMode, setQuizMode] = useState(false);
  const [quizTarget, setQuizTarget] = useState<HijaiyahLetter>(() => HIJAIYAH_LETTERS[1]);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);

  const filteredLetters = useMemo(() => {
    if (filter === 'sambung') return HIJAIYAH_LETTERS.filter((l) => l.connectsLeft);
    if (filter === 'putus') return HIJAIYAH_LETTERS.filter((l) => !l.connectsLeft);
    return HIJAIYAH_LETTERS;
  }, [filter]);

  const quizOptions = useMemo(() => {
    const others = HIJAIYAH_LETTERS.filter((l) => l.id !== quizTarget.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [quizTarget, ...others].sort((a, b) => a.name.localeCompare(b.name));
  }, [quizTarget]);

  const nextRandomQuiz = () => {
    const next = HIJAIYAH_LETTERS[Math.floor(Math.random() * HIJAIYAH_LETTERS.length)];
    setQuizTarget(next);
    setQuizChoice(null);
  };

  const handleQuizPick = (id: string) => {
    if (quizChoice) return;
    setQuizChoice(id);
    if (id === quizTarget.id) setQuizCorrect((c) => c + 1);
  };

  const done = Boolean(progressMap['hijaiyah-core']?.completed);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#B48A3E] mb-1">Level 1 · Fondasi Membaca</p>
          <h1 className="font-display text-3xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
            Mengenal 28 Huruf Hijaiyah
          </h1>
          <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] mt-1 max-w-2xl">
            Pelajari bentuk tunggal, awal, tengah, dan akhir setiap huruf beserta aturan huruf yang bisa dan tidak bisa disambung ke kiri.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setQuizMode((q) => !q)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              quizMode
                ? 'bg-[#B48A3E] text-white border-[#B48A3E]'
                : 'bg-white dark:bg-[#12201B] text-[#13221C] dark:text-[#F1EFE9] border-[#DCD5C7] dark:border-[#243B32] hover:border-[#047857]'
            }`}
          >
            <Shuffle className="w-4 h-4" />
            {quizMode ? 'Kembali ke Daftar' : 'Latihan Huruf Acak'}
          </button>
          <button
            type="button"
            onClick={() => completeLesson('hijaiyah-core', 1, 'Level 1: Mengenal 28 Huruf Hijaiyah', 3)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <CheckCircle2 className="w-4 h-4" />
            {done ? 'Selesai' : 'Tandai Selesai'}
          </button>
        </div>
      </div>

      {quizMode ? (
        <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] text-center space-y-6">
          <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] tabular-nums">
            Tebak nama huruf berikut · Skor benar: <strong className="text-[#047857] dark:text-emerald-400">{quizCorrect}</strong>
          </p>
          <div className="py-6 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B]">
            <span className="font-mushaf text-8xl text-[#047857] dark:text-emerald-300 select-none">
              {quizTarget.arabic}
            </span>
          </div>
          <AudioPlayControls arabicText={quizTarget.name} label="Dengar Petunjuk" compact />
          <div className="grid grid-cols-2 gap-3">
            {quizOptions.map((opt) => {
              const isPicked = quizChoice === opt.id;
              const isRight = opt.id === quizTarget.id;
              let style = 'bg-white dark:bg-[#162721] border-[#DCD5C7] dark:border-[#243B32] hover:border-[#047857]';
              if (quizChoice) {
                if (isRight) style = 'bg-emerald-50 dark:bg-emerald-950/60 border-[#047857] text-[#065F46] dark:text-emerald-300';
                else if (isPicked) style = 'bg-red-50 dark:bg-red-950/50 border-red-500 text-red-700 dark:text-red-300';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleQuizPick(opt.id)}
                  className={`py-3.5 px-4 rounded-xl border text-base font-medium transition-colors cursor-pointer ${style}`}
                >
                  {opt.name}
                </button>
              );
            })}
          </div>
          {quizChoice && (
            <div className="space-y-3 pt-2">
              <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0]">
                {quizChoice === quizTarget.id ? 'Benar! ' : `Jawaban tepat: ${quizTarget.name}. `}
                {quizTarget.tip}
              </p>
              <button
                type="button"
                onClick={nextRandomQuiz}
                className="px-5 py-2.5 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium cursor-pointer"
              >
                Huruf Berikutnya
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Letters Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-1 p-1 bg-[#F3EFE6] dark:bg-[#182A23] rounded-lg w-fit">
              {[
                { key: 'semua', label: 'Semua (28)' },
                { key: 'sambung', label: 'Bisa Disambung (22)' },
                { key: 'putus', label: 'Tidak Sambung Kiri (6)' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key as 'semua' | 'sambung' | 'putus')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab.key
                      ? 'bg-white dark:bg-[#047857] text-[#13221C] dark:text-white shadow-sm'
                      : 'text-[#4A5E56] dark:text-[#A8B8B0] hover:text-[#13221C] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
              {filteredLetters.map((letter) => {
                const active = selected.id === letter.id;
                return (
                  <button
                    key={letter.id}
                    type="button"
                    onClick={() => setSelected(letter)}
                    className={`min-h-[78px] p-2 rounded-xl border flex flex-col items-center justify-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#047857] border-[#047857] text-white'
                        : letter.connectsLeft
                        ? 'bg-white dark:bg-[#12201B] border-[#E5DFD3] dark:border-[#1E332B] hover:border-[#047857]'
                        : 'bg-[#FBF6EB] dark:bg-[#1B2219] border-[#E4CFA0] dark:border-[#4F4326] hover:border-[#B48A3E]'
                    }`}
                  >
                    <span className={`font-arabic text-3xl leading-none ${active ? 'text-white' : 'text-[#13221C] dark:text-[#F1EFE9]'}`}>
                      {letter.arabic}
                    </span>
                    <span className={`text-[11px] mt-1 font-medium ${active ? 'text-emerald-100' : 'text-[#4A5E56] dark:text-[#A8B8B0]'}`}>
                      {letter.name}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">
              Kotak bernuansa emas lembut menandai 6 huruf yang tidak bisa disambung ke kiri: <span className="font-arabic text-lg mx-1">ا د ذ ر ز و</span>
            </p>
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-5 sticky top-24">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono tabular-nums text-[#B48A3E]">Huruf ke-{selected.order} · {selected.makhrajGroup}</p>
                <h2 className="font-display text-2xl font-semibold text-[#13221C] dark:text-[#F1EFE9] mt-0.5">
                  {selected.name} ({selected.latin})
                </h2>
                <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] mt-1">
                  {selected.connectsLeft ? 'Dapat disambung ke kanan & kiri' : 'Hanya dapat disambung dari kanan (putus ke kiri)'}
                </p>
              </div>
              <div className="w-20 h-20 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B] flex items-center justify-center shrink-0">
                <span className="font-mushaf text-5xl text-[#047857] dark:text-emerald-300 leading-none">
                  {selected.arabic}
                </span>
              </div>
            </div>

            <AudioPlayControls arabicText={`${selected.arabic}َ ${selected.arabic}ِ ${selected.arabic}ُ`} label="Putar Pelafalan" />

            <div>
              <p className="text-xs font-medium text-[#4A5E56] dark:text-[#A8B8B0] mb-2">Perubahan Bentuk dalam Kata</p>
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { label: 'Terpisah', glyph: selected.isolated },
                  { label: 'Awal', glyph: selected.initial },
                  { label: 'Tengah', glyph: selected.medial },
                  { label: 'Akhir', glyph: selected.final },
                ].map((pos) => (
                  <div key={pos.label} className="p-2.5 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B]">
                    <p className="font-arabic text-3xl text-[#13221C] dark:text-[#F1EFE9] leading-tight">{pos.glyph}</p>
                    <p className="text-[11px] text-[#4A5E56] dark:text-[#A8B8B0] mt-1">{pos.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <p className="text-[#13221C] dark:text-[#F1EFE9]">
                <strong className="font-semibold">Makhraj:</strong> {selected.makhraj}
              </p>
              <p className="text-[#4A5E56] dark:text-[#B4C2BC]">{selected.tip}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B] flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">Contoh kata</p>
                <p className="text-sm font-medium text-[#13221C] dark:text-[#F1EFE9]">
                  {selected.exampleLatin} · {selected.exampleMeaning}
                </p>
              </div>
              <span className="font-arabic text-3xl text-[#047857] dark:text-emerald-300">{selected.exampleWord}</span>
            </div>

            <VoicePracticePanel
              targetArabic={selected.exampleWord}
              targetLatin={selected.exampleLatin}
              ruleNote={selected.makhraj}
            />

            <button
              type="button"
              onClick={() => openUstadzWithTopic(`Cara melafalkan huruf ${selected.name} (${selected.arabic}) yang benar dan perbedaannya dengan huruf mirip`)}
              className="w-full py-2 text-xs font-medium text-[#047857] dark:text-emerald-400 hover:underline cursor-pointer"
            >
              Tanya Ustadz AI tentang huruf {selected.name}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
