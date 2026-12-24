import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MAKHARIJ_REGIONS, SIFAT_HURUF, SIMILAR_LETTER_PAIRS } from '../data/makharij';
import { AudioPlayControls } from '../components/AudioControls';
import { useApp } from '../context/AppContext';

const MAKHARIJ_IMAGE = '/src/assets/images/makharij_guide_1797825889320.jpg';

export function MakharijPage() {
  const { completeLesson, progressMap } = useApp();
  const [selectedId, setSelectedId] = useState<'jauf' | 'halq' | 'lisan' | 'syafatain' | 'khaisyum'>('lisan');
  const [sifatTab, setSifatTab] = useState<'berlawanan' | 'tidak-berlawanan'>('berlawanan');

  const region = MAKHARIJ_REGIONS.find((r) => r.id === selectedId) || MAKHARIJ_REGIONS[0];
  const filteredSifat = SIFAT_HURUF.filter((s) => s.category === sifatTab);
  const done = Boolean(progressMap['makharij-core']?.completed);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#B48A3E] mb-1">Level 6 · Tempat Keluar & Karakter Huruf</p>
          <h1 className="font-display text-3xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
            Makharijul Huruf & Sifat Huruf
          </h1>
          <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] mt-1 max-w-2xl">
            Klik titik pada ilustrasi rongga bicara untuk mempelajari posisi keluarnya huruf Arab secara tepat.
          </p>
        </div>
        <button
          type="button"
          onClick={() => completeLesson('makharij-core', 6, 'Level 6: Makharijul Huruf & Sifat Huruf', 3)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <CheckCircle2 className="w-4 h-4" />
          {done ? 'Selesai' : 'Tandai Selesai'}
        </button>
      </div>

      {/* Interactive Anatomical Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 p-4 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3">
          <div className="relative rounded-xl overflow-hidden bg-[#F7F1E3] aspect-[4/3]">
            <img
              src={MAKHARIJ_IMAGE}
              alt="Diagram penampang saluran bicara manusia untuk belajar makharijul huruf"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {MAKHARIJ_REGIONS.map((m) => {
              const active = m.id === selectedId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  style={{ left: `${m.pinX}%`, top: `${m.pinY}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-xs font-semibold shadow-md border transition-transform cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#047857] text-white border-[#FDF9EF] scale-110 z-20'
                      : 'bg-white/95 text-[#13221C] border-[#B48A3E] hover:scale-105 z-10'
                  }`}
                >
                  {m.name}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {MAKHARIJ_REGIONS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  selectedId === m.id
                    ? 'bg-[#047857] text-white border-[#047857]'
                    : 'bg-[#FAF8F3] dark:bg-[#0B1411] text-[#13221C] dark:text-[#F1EFE9] border-[#E5DFD3] dark:border-[#1E332B]'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>

        {/* Region Detail */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-[#B48A3E] font-medium">{region.meaning}</p>
              <h2 className="font-display text-2xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
                {region.name}
              </h2>
            </div>
            <span className="font-arabic text-3xl text-[#047857] dark:text-emerald-300">{region.arabicName}</span>
          </div>
          <p className="text-sm text-[#4A5E56] dark:text-[#B4C2BC] leading-relaxed">{region.description}</p>

          <div className="space-y-3">
            {region.subPositions.map((sub, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="text-sm font-semibold text-[#13221C] dark:text-[#F1EFE9]">{sub.name}</p>
                  <span className="font-arabic text-xl text-[#047857] dark:text-emerald-300">{sub.letters}</span>
                </div>
                <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">{sub.detail}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#ECFDF5] dark:bg-[#0E2B22] border border-[#BBF7D0] dark:border-[#1E4D3D] text-sm text-[#1D352B] dark:text-[#D5EAE1]">
            <strong>Tips Latihan:</strong> {region.tip}
          </div>
        </div>
      </div>

      {/* Sifat Huruf */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
            Sifat-Sifat Huruf
          </h2>
          <div className="flex gap-1 p-1 bg-[#F3EFE6] dark:bg-[#182A23] rounded-lg">
            <button
              type="button"
              onClick={() => setSifatTab('berlawanan')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                sifatTab === 'berlawanan' ? 'bg-white dark:bg-[#047857] text-[#13221C] dark:text-white shadow-sm' : 'text-[#4A5E56] dark:text-[#A8B8B0]'
              }`}
            >
              Sifat Berlawanan
            </button>
            <button
              type="button"
              onClick={() => setSifatTab('tidak-berlawanan')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                sifatTab === 'tidak-berlawanan' ? 'bg-white dark:bg-[#047857] text-[#13221C] dark:text-white shadow-sm' : 'text-[#4A5E56] dark:text-[#A8B8B0]'
              }`}
            >
              Tidak Berlawanan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSifat.map((s) => (
            <div key={s.id} className="p-4 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#13221C] dark:text-[#F1EFE9]">{s.name}</h3>
                <span className="font-arabic text-xl text-[#047857] dark:text-emerald-300">{s.arabicName}</span>
              </div>
              {s.opposite && <p className="text-[11px] text-[#B48A3E]">Lawan: {s.opposite}</p>}
              <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] leading-relaxed">{s.meaning}</p>
              <p className="text-xs text-[#13221C] dark:text-[#E5E7EB]">
                Huruf: <span className="font-arabic text-lg ml-1">{s.letters}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Similar Letter Pairs */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
          Latihan Membedakan Huruf yang Mirip
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SIMILAR_LETTER_PAIRS.map((pair, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3">
              <div className="flex items-center justify-around gap-4">
                <div className="text-center space-y-1">
                  <span className="font-mushaf text-4xl text-[#047857] dark:text-emerald-300 block">{pair.a}</span>
                  <span className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">{pair.aName}</span>
                  <div><AudioPlayControls arabicText={`${pair.a}َ ${pair.a}ِ ${pair.a}ُ`} compact label="Bunyi" /></div>
                </div>
                <span className="text-xs text-[#B48A3E] font-medium">vs</span>
                <div className="text-center space-y-1">
                  <span className="font-mushaf text-4xl text-[#B48A3E] block">{pair.b}</span>
                  <span className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">{pair.bName}</span>
                  <div><AudioPlayControls arabicText={`${pair.b}َ ${pair.b}ِ ${pair.b}ُ`} compact label="Bunyi" /></div>
                </div>
              </div>
              <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] text-center">{pair.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
