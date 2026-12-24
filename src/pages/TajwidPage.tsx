import { useState } from 'react';
import { BookOpen, CheckCircle2, MessageCircle } from 'lucide-react';
import { MAD_CHAPTERS, TAJWID_CHAPTERS } from '../data/tajwid';
import { AudioPlayControls, VoicePracticePanel } from '../components/AudioControls';
import { getEveryAyahUrl } from '../lib/audio';
import { useApp } from '../context/AppContext';
import type { TajwidChapter } from '../types';

export function TajwidPage({ mode }: { mode: 'mad' | 'tajwid' }) {
  const { completeLesson, progressMap, openUstadzWithTopic } = useApp();
  const chapters: TajwidChapter[] = mode === 'mad' ? MAD_CHAPTERS : TAJWID_CHAPTERS;
  const [activeId, setActiveId] = useState(chapters[0].id);

  const active = chapters.find((c) => c.id === activeId) || chapters[0];
  const isDone = Boolean(progressMap[active.id]?.completed);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-mono text-[#B48A3E] mb-1">
          {mode === 'mad' ? 'Level 4 · Panjang & Pendek' : 'Level 5 · Kaidah Bacaan Lengkap'}
        </p>
        <h1 className="font-display text-3xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
          {mode === 'mad' ? 'Mad dan Panjang Pendek' : 'Ilmu Tajwid Lengkap'}
        </h1>
        <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] mt-1 max-w-2xl">
          {mode === 'mad'
            ? "Pelajari hukum panjang 2, 4–5, dan 6 harakat lengkap dengan contoh ayat mushaf Riwayat Hafs 'an Ashim."
            : 'Panduan sistematis Nun Sukun, Mim Sukun, Ghunnah, Qalqalah, Lam, Ra, serta Waqaf dan Ibtida.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chapter List */}
        <div className="lg:col-span-4 space-y-2">
          {chapters.map((ch) => {
            const selected = ch.id === active.id;
            const completed = Boolean(progressMap[ch.id]?.completed);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveId(ch.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                  selected
                    ? 'bg-[#047857] border-[#047857] text-white'
                    : 'bg-white dark:bg-[#12201B] border-[#E5DFD3] dark:border-[#1E332B] hover:border-[#047857]'
                }`}
              >
                <div className="min-w-0">
                  <p className={`text-[11px] font-mono ${selected ? 'text-emerald-200' : 'text-[#B48A3E]'}`}>
                    {ch.sectionCode} · {ch.sectionTitle}
                  </p>
                  <p className={`text-sm font-semibold mt-0.5 truncate ${selected ? 'text-white' : 'text-[#13221C] dark:text-[#F1EFE9]'}`}>
                    {ch.title}
                  </p>
                </div>
                {completed && (
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${selected ? 'text-[#F3D999]' : 'text-[#047857] dark:text-emerald-400'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Chapter Detail */}
        <div className="lg:col-span-8 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E5DFD3] dark:border-[#1E332B] pb-5">
            <div>
              <p className="text-xs text-[#B48A3E] font-medium mb-1">
                {active.sectionCode} · {active.sectionTitle}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
                {active.title}
              </h2>
              <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] mt-2">
                <strong className="text-[#13221C] dark:text-[#F1EFE9]">Tujuan:</strong> {active.objective}
              </p>
            </div>
            <button
              type="button"
              onClick={() => completeLesson(active.id, active.level, active.title, 3)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              {isDone ? 'Selesai' : 'Tandai Selesai'}
            </button>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-[#2C3F37] dark:text-[#C5D2CC]">
            <h3 className="text-base font-semibold text-[#13221C] dark:text-[#F1EFE9]">Penjelasan</h3>
            <p>{active.explanation}</p>
          </div>

          {(active.letters || active.lengthRule) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {active.letters && (
                <div className="p-4 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B]">
                  <p className="text-xs font-medium text-[#4A5E56] dark:text-[#A8B8B0] mb-2">Huruf Terkait</p>
                  <div className="flex flex-wrap gap-2" dir="rtl">
                    {active.letters.map((l) => (
                      <span key={l} className="min-w-[38px] h-10 px-2 rounded-lg bg-white dark:bg-[#12201B] border border-[#DCD5C7] dark:border-[#243B32] flex items-center justify-center font-arabic text-2xl text-[#047857] dark:text-emerald-300">
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {active.lengthRule && (
                <div className="p-4 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B]">
                  <p className="text-xs font-medium text-[#4A5E56] dark:text-[#A8B8B0] mb-1">Ukuran Panjang / Dengung</p>
                  <p className="font-semibold text-[#047857] dark:text-emerald-300 text-base">{active.lengthRule}</p>
                </div>
              )}
            </div>
          )}

          {/* Examples */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#13221C] dark:text-[#F1EFE9]">Contoh Ayat Al-Qur’an</h3>
            {active.examples.map((ex, idx) => {
              const audioUrl = ex.surahNumber && ex.ayahNumber ? getEveryAyahUrl(ex.surahNumber, ex.ayahNumber) : null;
              return (
                <div key={idx} className="p-5 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#4A5E56] dark:text-[#A8B8B0]">
                    <span className="font-medium text-[#B48A3E]">{ex.surahRef}</span>
                    <span>{audioUrl ? 'Audio: Mishary Alafasy' : 'Audio sintesis Arab'}</span>
                  </div>
                  <p className="font-mushaf text-3xl sm:text-4xl text-right text-[#13221C] dark:text-[#F1EFE9] leading-loose">
                    {ex.arabic}
                  </p>
                  <p className="text-sm font-medium text-[#047857] dark:text-emerald-400">{ex.latin}</p>
                  <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">{ex.note}</p>
                  <AudioPlayControls audioUrl={audioUrl} arabicText={ex.arabic} label="Putar Ayat" />
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-[#ECFDF5] dark:bg-[#0E2B22] border border-[#BBF7D0] dark:border-[#1E4D3D]">
              <p className="font-semibold text-[#065F46] dark:text-emerald-300 mb-1">Cara Membaca</p>
              <p className="text-[#1D352B] dark:text-[#D5EAE1] leading-relaxed">{active.howToRead}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FBF6EB] dark:bg-[#1D2118] border border-[#E4CFA0] dark:border-[#4F4326]">
              <p className="font-semibold text-[#8B6722] dark:text-[#E6C574] mb-1">Kesalahan Umum</p>
              <p className="text-[#3C4642] dark:text-[#DDD4BF] leading-relaxed">{active.commonMistake}</p>
            </div>
          </div>

          {active.khilafNote && (
            <div className="p-4 rounded-xl border border-[#DCD5C7] dark:border-[#243B32] text-xs text-[#4A5E56] dark:text-[#A8B8B0] leading-relaxed">
              <strong className="text-[#13221C] dark:text-[#F1EFE9]">Catatan Perbedaan Jalur / Khilaf:</strong> {active.khilafNote}
            </div>
          )}

          {active.examples[0] && (
            <VoicePracticePanel
              targetArabic={active.examples[0].arabic}
              targetLatin={active.examples[0].latin}
              ruleNote={active.title}
            />
          )}

          <div className="pt-4 border-t border-[#E5DFD3] dark:border-[#1E332B] flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#B48A3E] shrink-0" />
              <span>Referensi: {active.reference}</span>
            </div>
            <button
              type="button"
              onClick={() => openUstadzWithTopic(`Tolong jelaskan lebih dalam dan beri 2 latihan tentang ${active.title}`)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#047857] dark:text-emerald-400 hover:underline cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Tanya Ustadz AI tentang materi ini
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
