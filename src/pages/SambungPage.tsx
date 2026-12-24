import { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { CONNECTING_LESSONS } from '../data/hijaiyah';
import { AudioPlayControls } from '../components/AudioControls';
import { useApp } from '../context/AppContext';

export function SambungPage() {
  const { completeLesson, progressMap } = useApp();
  const [stageIdx, setStageIdx] = useState(0);
  const [showJoined, setShowJoined] = useState<Record<string, boolean>>({});

  const lesson = CONNECTING_LESSONS[stageIdx];
  const done = Boolean(progressMap['sambung-core']?.completed);

  const toggleJoin = (key: string) => {
    setShowJoined((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#B48A3E] mb-1">Level 3 · Merangkai Kata</p>
          <h1 className="font-display text-3xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
            Belajar Menyambung Huruf
          </h1>
          <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] mt-1 max-w-2xl">
            Latih mata membaca huruf terpisah lalu merangkainya dari kanan ke kiri hingga lancar membaca kata Al-Qur’an berharakat.
          </p>
        </div>
        <button
          type="button"
          onClick={() => completeLesson('sambung-core', 3, 'Level 3: Menyambung Huruf', 3)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <CheckCircle2 className="w-4 h-4" />
          {done ? 'Selesai' : 'Tandai Selesai'}
        </button>
      </div>

      {/* Stage Selector */}
      <div className="flex flex-wrap gap-2">
        {CONNECTING_LESSONS.map((l, idx) => (
          <button
            key={l.id}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              idx === stageIdx
                ? 'bg-[#047857] border-[#047857] text-white'
                : 'bg-white dark:bg-[#12201B] border-[#E5DFD3] dark:border-[#1E332B] text-[#13221C] dark:text-[#F1EFE9] hover:border-[#047857]'
            }`}
          >
            {l.stage}: {l.title.replace('Membaca ', '').replace('Waspada ', '')}
          </button>
        ))}
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-5">
        <div>
          <p className="text-xs font-mono text-[#B48A3E]">{lesson.stage}</p>
          <h2 className="font-display text-2xl font-semibold text-[#13221C] dark:text-[#F1EFE9] mt-0.5">
            {lesson.title}
          </h2>
          <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] mt-1">{lesson.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lesson.items.map((item, i) => {
            const key = `${lesson.id}-${i}`;
            const joinedMode = Boolean(showJoined[key]);
            return (
              <div
                key={key}
                className="p-5 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B] space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#4A5E56] dark:text-[#A8B8B0]">
                  <span>{item.latin} · {item.meaning}</span>
                  <button
                    type="button"
                    onClick={() => toggleJoin(key)}
                    className="text-[#047857] dark:text-emerald-400 font-medium hover:underline cursor-pointer"
                  >
                    {joinedMode ? 'Lihat Terpisah' : 'Sambungkan'}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 py-2">
                  {/* Separated parts (RTL display order) */}
                  <div className="flex items-center gap-2 flex-row-reverse">
                    {item.parts.map((part, pIdx) => (
                      <span
                        key={pIdx}
                        className="w-12 h-12 rounded-lg bg-white dark:bg-[#12201B] border border-[#DCD5C7] dark:border-[#243B32] flex items-center justify-center font-arabic text-3xl text-[#13221C] dark:text-[#F1EFE9]"
                      >
                        {part}
                      </span>
                    ))}
                  </div>
                  <ArrowLeft className="w-5 h-5 text-[#B48A3E] shrink-0" />
                  <div className={`px-4 py-2 rounded-xl border transition-all ${
                    joinedMode
                      ? 'bg-[#047857] border-[#047857] text-white'
                      : 'bg-white dark:bg-[#12201B] border-[#DCD5C7] dark:border-[#243B32] text-[#047857] dark:text-emerald-300'
                  }`}>
                    <span className="font-mushaf text-4xl leading-none">{item.joined}</span>
                  </div>
                </div>

                {item.note && (
                  <p className="text-xs text-[#8B6722] dark:text-[#E6C574]">{item.note}</p>
                )}

                <AudioPlayControls arabicText={item.joined} label="Putar Kata" compact />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
