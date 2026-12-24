import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { HARAKAT_ITEMS, HIJAIYAH_LETTERS } from '../data/hijaiyah';
import { AudioPlayControls } from '../components/AudioControls';
import { useApp } from '../context/AppContext';

export function HarakatPage() {
  const { completeLesson, progressMap } = useApp();
  const [selectedHarakat, setSelectedHarakat] = useState(HARAKAT_ITEMS[0]);
  const [sandboxLetter, setSandboxLetter] = useState(HIJAIYAH_LETTERS[1]); // Ba'

  const sandboxLetters = HIJAIYAH_LETTERS.filter((l) => l.id !== 'alif').slice(0, 12);
  const combinedArabic =
    selectedHarakat.id === 'sukun'
      ? `أَ${sandboxLetter.arabic}${selectedHarakat.arabicMark}`
      : selectedHarakat.id === 'tasydid'
      ? `أَ${sandboxLetter.arabic}${selectedHarakat.arabicMark}`
      : `${sandboxLetter.arabic}${selectedHarakat.arabicMark}`;

  const done = Boolean(progressMap['harakat-core']?.completed);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#B48A3E] mb-1">Level 2 · Tanda Baca Arab</p>
          <h1 className="font-display text-3xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
            Belajar 8 Harakat Dasar
          </h1>
          <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] mt-1 max-w-2xl">
            Pahami bunyi vokal pendek (fathah, kasrah, dhammah), tanwin, huruf mati (sukun), serta huruf ganda (tasydid).
          </p>
        </div>
        <button
          type="button"
          onClick={() => completeLesson('harakat-core', 2, 'Level 2: Belajar 8 Harakat Dasar', 3)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <CheckCircle2 className="w-4 h-4" />
          {done ? 'Selesai' : 'Tandai Selesai'}
        </button>
      </div>

      {/* 8 Harakat Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {HARAKAT_ITEMS.map((item) => {
          const active = selectedHarakat.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedHarakat(item)}
              className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                active
                  ? 'bg-[#047857] border-[#047857] text-white'
                  : 'bg-white dark:bg-[#12201B] border-[#E5DFD3] dark:border-[#1E332B] hover:border-[#047857]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-sm font-semibold ${active ? 'text-white' : 'text-[#13221C] dark:text-[#F1EFE9]'}`}>
                  {item.name.split(' ')[0]}
                </span>
                <span className={`font-arabic text-3xl leading-none ${active ? 'text-[#FDF9EF]' : 'text-[#047857] dark:text-emerald-300'}`}>
                  {item.symbolDisplay}
                </span>
              </div>
              <p className={`text-xs mt-1.5 ${active ? 'text-emerald-100' : 'text-[#4A5E56] dark:text-[#A8B8B0]'}`}>
                {item.soundLabel}
              </p>
            </button>
          );
        })}
      </div>

      {/* Detail + Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-5">
          <div>
            <p className="text-xs text-[#B48A3E] font-medium mb-1">{selectedHarakat.soundLabel}</p>
            <h2 className="font-display text-2xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
              {selectedHarakat.name}
            </h2>
            <p className="text-sm text-[#4A5E56] dark:text-[#B4C2BC] mt-2 leading-relaxed">
              {selectedHarakat.explanation}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#4A5E56] dark:text-[#A8B8B0] mb-3">Contoh Huruf & Kata</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {selectedHarakat.examples.map((ex, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B] text-center space-y-2"
                >
                  <p className="font-mushaf text-4xl text-[#047857] dark:text-emerald-300 leading-tight">{ex.arabic}</p>
                  <p className="text-xs font-medium text-[#13221C] dark:text-[#F1EFE9]">{ex.latin}</p>
                  {ex.meaning && <p className="text-[11px] text-[#4A5E56] dark:text-[#A8B8B0]">{ex.meaning}</p>}
                  <AudioPlayControls arabicText={ex.arabic} compact label="Bunyi" />
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FBF6EB] dark:bg-[#1D2118] border border-[#E4CFA0] dark:border-[#4F4326] text-sm">
            <strong className="text-[#8B6722] dark:text-[#E6C574]">Kesalahan yang sering terjadi:</strong>{' '}
            <span className="text-[#3C4642] dark:text-[#D5D1C4]">{selectedHarakat.commonMistake}</span>
          </div>
        </div>

        {/* Interactive Letter + Harakat Sandbox */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-5">
          <div>
            <p className="text-xs font-medium text-[#047857] dark:text-emerald-400">Simulator Harakat</p>
            <h3 className="font-display text-xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
              Coba pada Huruf Lain
            </h3>
          </div>

          <div className="py-8 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B] text-center space-y-3">
            <p className="font-mushaf text-7xl text-[#047857] dark:text-emerald-300">{combinedArabic}</p>
            <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">
              {sandboxLetter.name} + {selectedHarakat.name.split(' ')[0]}
            </p>
            <div className="flex justify-center pt-1">
              <AudioPlayControls arabicText={combinedArabic} label="Dengarkan Bunyi" />
            </div>
          </div>

          <div>
            <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] mb-2">Pilih huruf dasar:</p>
            <div className="grid grid-cols-6 gap-2">
              {sandboxLetters.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setSandboxLetter(l)}
                  className={`h-11 rounded-lg border font-arabic text-2xl transition-colors cursor-pointer ${
                    sandboxLetter.id === l.id
                      ? 'bg-[#047857] border-[#047857] text-white'
                      : 'bg-[#FAF8F3] dark:bg-[#0B1411] border-[#E5DFD3] dark:border-[#1E332B] text-[#13221C] dark:text-[#F1EFE9] hover:border-[#047857]'
                  }`}
                >
                  {l.arabic}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
