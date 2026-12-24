import { useEffect, useRef, useState } from 'react';
import { BookOpen, CheckCircle2, Headphones, Loader2, Pause, Play, RotateCcw, Search, Star, Volume2 } from 'lucide-react';
import { JUZ_AMMA_SURAHS } from '../data/makharij';
import { playAudioUrl, stopAllAudio } from '../lib/audio';
import { fetchSurahDirect } from '../lib/quranApi';
import { VoicePracticePanel } from '../components/AudioControls';
import { useApp } from '../context/AppContext';
import type { LoadedSurah, SurahAyah } from '../types';

export function MushafPage() {
  const { completeLesson, progressMap, playbackSpeed, setPlaybackSpeed, logStudyActivity } = useApp();
  const [selectedNumber, setSelectedNumber] = useState(1);
  const [surahSearch, setSurahSearch] = useState('');
  const [surahData, setSurahData] = useState<LoadedSurah | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [autoSequence, setAutoSequence] = useState(false);
  const [practiceAyah, setPracticeAyah] = useState<SurahAyah | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const autoSeqRef = useRef(false);

  useEffect(() => {
    autoSeqRef.current = autoSequence;
  }, [autoSequence]);

  useEffect(() => {
    let cancelled = false;
    stopAllAudio();
    setPlayingAyah(null);
    setAutoSequence(false);
    setLoading(true);
    setErrorMsg(null);
    setPracticeAyah(null);

    fetchSurahDirect(selectedNumber)
      .then((data) => {
        if (!cancelled) setSurahData(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setSurahData(null);
          setErrorMsg(err instanceof Error ? err.message : 'Gagal memuat teks Al-Qur’an.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      stopAllAudio();
    };
  }, [selectedNumber, reloadKey]);

  const playSingleAyah = (idx: number, continueAfter: boolean) => {
    if (!surahData) return;
    const ayah = surahData.ayahs[idx];
    if (!ayah || !ayah.audio) return;

    setPlayingAyah(ayah.numberInSurah);
    playAudioUrl(
      ayah.audio,
      playbackSpeed,
      () => {
        if (continueAfter && autoSeqRef.current && idx + 1 < surahData.ayahs.length) {
          playSingleAyah(idx + 1, true);
        } else {
          setPlayingAyah(null);
          setAutoSequence(false);
        }
      },
      () => {
        setPlayingAyah(null);
        setAutoSequence(false);
      }
    );
  };

  const togglePlayAll = () => {
    if (autoSequence) {
      stopAllAudio();
      setAutoSequence(false);
      setPlayingAyah(null);
    } else if (surahData && surahData.ayahs.length > 0) {
      setAutoSequence(true);
      autoSeqRef.current = true;
      playSingleAyah(0, true);
      logStudyActivity(`Menyimak QS. ${surahData.englishName}`, 'mushaf', 15);
    }
  };

  const currentMeta = JUZ_AMMA_SURAHS.find((s) => s.number === selectedNumber) || JUZ_AMMA_SURAHS[0];
  const filteredSurahs = JUZ_AMMA_SURAHS.filter(
    (s) =>
      s.latinName.toLowerCase().includes(surahSearch.toLowerCase()) ||
      String(s.number).includes(surahSearch) ||
      s.meaning.toLowerCase().includes(surahSearch.toLowerCase())
  );
  const done = Boolean(progressMap[`mushaf-${selectedNumber}`]?.completed);

  return (
    <div className="space-y-6">
      {/* Cheerful Purple-Emerald Mushaf Header */}
      <div className="candy-card candy-card-purple p-6 sm:p-7 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-purple-100">
            <Headphones className="w-4 h-4" />
            Level 7 · Mushaf Digital Riwayat Hafs ‘an Ashim
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-shadow-pop">
            Belajar Membaca Al-Qur’an & Juz Amma
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-purple-100">
            Teks Utsmani resmi dengan tilawah Syaikh Mishary Rashid Alafasy (tanpa musik).
          </p>
        </div>
        <button
          type="button"
          onClick={() => completeLesson(`mushaf-${selectedNumber}`, 7, `Mushaf: QS. ${currentMeta.latinName}`, 3)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-purple-700 hover:bg-amber-50 font-display font-bold text-sm shadow-md cursor-pointer whitespace-nowrap shrink-0"
        >
          {done ? <Star className="w-4 h-4 fill-amber-400 text-amber-500" /> : <CheckCircle2 className="w-4 h-4" />}
          {done ? 'Surat Selesai!' : 'Tandai Selesai'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Surah Navigator */}
        <div className="lg:col-span-4 p-4 rounded-3xl bg-white/95 dark:bg-[#112624]/95 border-2 border-sky-200 dark:border-emerald-800/60 shadow-[0_6px_0_rgba(20,90,110,0.08)] space-y-3 lg:sticky lg:top-24">
          <div className="relative">
            <Search className="w-4 h-4 text-sky-600 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={surahSearch}
              onChange={(e) => setSurahSearch(e.target.value)}
              placeholder="Cari surat (mis. Al-Ikhlas)..."
              className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-sky-50/70 dark:bg-[#0B191E] border-2 border-sky-200 dark:border-emerald-800 text-sm font-semibold text-[#17332A] dark:text-[#F1EFE9] placeholder:text-[#6B8B82] focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div className="max-h-[460px] overflow-y-auto space-y-1.5 pr-1">
            {filteredSurahs.map((s) => {
              const active = s.number === selectedNumber;
              const isRead = Boolean(progressMap[`mushaf-${s.number}`]?.completed);
              return (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => setSelectedNumber(s.number)}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-left transition-all cursor-pointer border-2 ${
                    active
                      ? 'bg-gradient-to-b from-[#4FE04A] to-[#1A942B] border-[#B9FA9E] text-white shadow-[0_3px_0_#136E20]'
                      : 'bg-[#FFFCF4] dark:bg-[#0F201D] border-transparent hover:border-sky-200 dark:hover:border-emerald-700 text-[#17332A] dark:text-[#F1EFE9]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold truncate flex items-center gap-1.5">
                      <span className={`font-mono text-xs tabular-nums ${active ? 'text-lime-100' : 'text-[#C78212]'}`}>
                        {s.number}.
                      </span>
                      <span>{s.latinName}</span>
                      {isRead && <Star className={`w-3.5 h-3.5 shrink-0 ${active ? 'fill-[#FFE36E] text-[#FFE36E]' : 'fill-amber-400 text-amber-500'}`} />}
                    </p>
                    <p className={`text-[11px] font-semibold truncate ${active ? 'text-white/90' : 'text-[#5A7B70] dark:text-[#8FB0A6]'}`}>
                      {s.meaning} · {s.ayahCount} ayat
                    </p>
                  </div>
                  <span className={`font-arabic text-2xl shrink-0 ${active ? 'text-white' : 'text-emerald-700 dark:text-emerald-300'}`}>
                    {s.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mushaf Reader */}
        <div className="lg:col-span-8 space-y-4">
          <div className="glass-cream-panel p-6 rounded-3xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold text-[#C78212]">
                  Surat ke-{currentMeta.number} · {currentMeta.type} · {currentMeta.ayahCount} ayat
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#17332A] dark:text-[#F1EFE9]">
                  {currentMeta.latinName} — <span className="font-arabic text-3xl font-normal text-emerald-700 dark:text-emerald-300">{currentMeta.name}</span>
                </h2>
                <p className="text-xs font-semibold text-[#456157] dark:text-[#B4C9C1] mt-1">
                  Fokus tajwid & waqaf: <strong className="text-[#126829] dark:text-[#FFD940]">{currentMeta.focusTajwid}</strong>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlayAll}
                  disabled={loading || !surahData}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#4FE04A] to-[#1A942B] border-2 border-[#B9FA9E] shadow-[0_3px_0_#136E20] text-white text-sm font-bold cursor-pointer disabled:opacity-50"
                >
                  {autoSequence ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {autoSequence ? 'Hentikan' : 'Putar Surat'}
                </button>
                <div className="flex items-center gap-1 p-1 rounded-full bg-white dark:bg-[#0D1E1B] border-2 border-amber-200 dark:border-emerald-800">
                  {[0.75, 1, 1.25].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setPlaybackSpeed(s)}
                      className={`px-2.5 py-1 rounded-full text-xs font-bold tabular-nums cursor-pointer ${
                        playbackSpeed === s
                          ? 'bg-amber-400 text-[#4D2E0E]'
                          : 'text-[#456157] dark:text-[#A8B8B0]'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="p-16 rounded-3xl bg-white/95 dark:bg-[#112624]/95 border-2 border-sky-200 dark:border-emerald-800/60 flex flex-col items-center gap-3 text-sm font-bold text-[#456157] dark:text-[#A8B8B0]">
              <Loader2 className="w-7 h-7 animate-spin text-emerald-600" />
              <span>Memuat teks Utsmani dan audio qari...</span>
            </div>
          ) : errorMsg ? (
            <div className="p-8 rounded-3xl bg-white/95 dark:bg-[#112624]/95 border-2 border-red-200 dark:border-red-900 text-center space-y-3">
              <BookOpen className="w-8 h-8 text-red-500 mx-auto" />
              <p className="text-sm font-bold text-[#17332A] dark:text-[#F1EFE9]">{errorMsg}</p>
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Coba Muat Ulang
              </button>
            </div>
          ) : (
            <div className="divide-y-2 divide-amber-100 dark:divide-emerald-900/60 rounded-3xl bg-[#FFFDF7]/98 dark:bg-[#112624]/98 border-2 border-amber-300/80 dark:border-emerald-700/60 shadow-[0_8px_0_rgba(180,128,32,0.12)] overflow-hidden">
              {surahData?.ayahs.map((ayah, idx) => {
                const isPlaying = playingAyah === ayah.numberInSurah;
                return (
                  <div
                    key={ayah.number}
                    className={`p-5 sm:p-6 transition-colors space-y-3 ${
                      isPlaying ? 'bg-emerald-50/90 dark:bg-emerald-950/60' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-[#5A7B70] dark:text-[#9CBAB0]">
                      <span className="tabular-nums text-[#B86B27] dark:text-[#FFD940]">
                        Ayat {ayah.numberInSurah} · Hal. {ayah.page} · Juz {ayah.juz}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (isPlaying) {
                              stopAllAudio();
                              setPlayingAyah(null);
                              setAutoSequence(false);
                            } else {
                              setAutoSequence(false);
                              playSingleAyah(idx, false);
                            }
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 cursor-pointer"
                        >
                          {isPlaying ? <Pause className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                          <span>{isPlaying ? 'Stop' : 'Putar'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPracticeAyah(practiceAyah?.number === ayah.number ? null : ayah)}
                          className="px-3 py-1 rounded-full text-sky-700 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-white/10 cursor-pointer"
                        >
                          Latih Baca
                        </button>
                      </div>
                    </div>

                    <p className="font-mushaf text-3xl sm:text-[36px] text-right text-[#17332A] dark:text-[#FDF9EF] leading-[2.35]">
                      {ayah.text}{' '}
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-b from-[#FFE899] to-[#F5C042] border-2 border-[#D49217] text-sm font-sans font-extrabold text-[#5E3204] align-middle mx-1 tabular-nums shadow-sm">
                        {ayah.numberInSurah}
                      </span>
                    </p>
                    <p className="text-sm font-semibold text-[#3C5C52] dark:text-[#BBD2C8] leading-relaxed">
                      {ayah.translation}
                    </p>
                    {practiceAyah?.number === ayah.number && (
                      <VoicePracticePanel
                        targetArabic={ayah.text}
                        targetLatin={`QS. ${currentMeta.latinName}: ${ayah.numberInSurah}`}
                        ruleNote={currentMeta.focusTajwid}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
