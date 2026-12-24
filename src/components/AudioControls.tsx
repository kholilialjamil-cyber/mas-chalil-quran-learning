import { useState } from 'react';
import { Mic, MicOff, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { playAudioUrl, speakArabic, stopAllAudio } from '../lib/audio';
import { useApp } from '../context/AppContext';

interface AudioControlProps {
  audioUrl?: string | null;
  arabicText: string;
  label?: string;
  compact?: boolean;
}

export function AudioPlayControls({ audioUrl, arabicText, label = 'Dengar', compact = false }: AudioControlProps) {
  const { playbackSpeed, setPlaybackSpeed } = useApp();
  const [playing, setPlaying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handlePlay = () => {
    setErrorMsg(null);
    if (playing) {
      stopAllAudio();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    if (audioUrl) {
      playAudioUrl(
        audioUrl,
        playbackSpeed,
        () => setPlaying(false),
        () => {
          // Graceful fallback to Arabic speech synthesis when CDN audio cannot be reached
          const ok = speakArabic(arabicText, playbackSpeed, () => setPlaying(false));
          if (!ok) {
            setPlaying(false);
            setErrorMsg('Audio tidak tersedia di perangkat ini.');
          }
        }
      );
    } else {
      const ok = speakArabic(arabicText, playbackSpeed, () => setPlaying(false));
      if (!ok) {
        setPlaying(false);
        setErrorMsg('Browser belum mendukung pembacaan audio Arab.');
      }
    }
  };

  const handleReplay = () => {
    stopAllAudio();
    setPlaying(false);
    setTimeout(handlePlay, 60);
  };

  const speeds = [0.75, 1, 1.25, 1.5];

  if (compact) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={handlePlay}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          aria-label={playing ? 'Hentikan audio' : 'Putar audio'}
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span>{playing ? 'Berhenti' : label}</span>
        </button>
        <button
          type="button"
          onClick={handleReplay}
          title="Ulangi"
          className="p-1.5 rounded-lg border border-[#DCD5C7] dark:border-[#243B32] text-[#4A5E56] dark:text-[#A8B8B0] hover:text-[#047857] dark:hover:text-emerald-400 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handlePlay}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        <span>{playing ? 'Hentikan Audio' : label}</span>
      </button>
      <button
        type="button"
        onClick={handleReplay}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCD5C7] dark:border-[#243B32] text-[#13221C] dark:text-[#E5E7EB] hover:bg-[#F3EFE6] dark:hover:bg-[#182A23] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        Ulangi
      </button>
      <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3EFE6] dark:bg-[#182A23] border border-[#E5DFD3] dark:border-[#243B32]">
        {speeds.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setPlaybackSpeed(s)}
            className={`px-2 py-1 rounded text-xs font-mono tabular-nums transition-colors cursor-pointer ${
              playbackSpeed === s
                ? 'bg-white dark:bg-[#047857] text-[#047857] dark:text-white font-semibold'
                : 'text-[#4A5E56] dark:text-[#A8B8B0] hover:text-[#13221C] dark:hover:text-white'
            }`}
          >
            {s}x
          </button>
        ))}
      </div>
      {errorMsg && <span className="text-xs text-amber-700 dark:text-amber-400">{errorMsg}</span>}
    </div>
  );
}

interface VoicePracticeProps {
  targetArabic: string;
  targetLatin: string;
  ruleNote?: string;
}

export function VoicePracticePanel({ targetArabic, targetLatin, ruleNote }: VoicePracticeProps) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState('');
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  const startRecording = () => {
    const Win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
    };

    const Rec = Win.SpeechRecognition || Win.webkitSpeechRecognition;
    if (!Rec) {
      setUnsupported(true);
      return;
    }

    setFeedback('');
    setTranscript('');
    const recognition = new Rec();
    recognition.lang = 'ar-SA';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = async (event) => {
      const captured = event.results?.[0]?.[0]?.transcript || '';
      setTranscript(captured);
      setListening(false);
      if (!captured) return;
      setLoadingFeedback(true);
      try {
        const res = await fetch('/api/ustadz/practice-feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ targetArabic, targetLatin, spokenText: captured, ruleNote }),
        });
        const ct = res.headers.get('content-type') || '';
        if (!ct.includes('application/json')) {
          setFeedback('Evaluasi otomatis membutuhkan server aktif. Dengarkan kembali audio qari dan ulangi perlahan.');
          return;
        }
        const data = (await res.json()) as { feedback?: string; error?: string };
        setFeedback(data.feedback || data.error || 'Terus berlatih dengan tenang dan simak audio qari sebagai pembanding.');
      } catch {
        setFeedback('Evaluasi otomatis sedang tidak tersedia. Dengarkan kembali audio qari dan ulangi perlahan.');
      } finally {
        setLoadingFeedback(false);
      }
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    setListening(true);
    recognition.start();
  };

  return (
    <div className="pt-4 border-t border-[#E5DFD3] dark:border-[#243B32] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[#13221C] dark:text-[#F1EFE9]">
            Latihan Pelafalan Mikrofon
          </p>
          <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">
            Bantuan latihan mandiri — bukan pengganti bimbingan langsung guru ngaji.
          </p>
        </div>
        <button
          type="button"
          onClick={startRecording}
          disabled={listening}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            listening
              ? 'bg-amber-600 text-white'
              : 'bg-[#F3EFE6] dark:bg-[#182A23] text-[#13221C] dark:text-[#F1EFE9] border border-[#DCD5C7] dark:border-[#2B473D] hover:border-[#047857]'
          }`}
        >
          {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-[#047857] dark:text-emerald-400" />}
          {listening ? 'Mendengarkan...' : 'Rekam Latihan'}
        </button>
      </div>
      {unsupported && (
        <p className="text-xs text-amber-700 dark:text-amber-400">
          Browser ini belum mendukung pengenalan suara Arab. Gunakan Chrome/Edge atau dengarkan audio qari untuk latihan talaqqi mandiri.
        </p>
      )}
      {transcript && (
        <div className="p-3 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#243B32] space-y-1">
          <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">Tangkapan mikrofon:</p>
          <p className="font-arabic text-2xl text-right text-[#13221C] dark:text-[#F1EFE9]">{transcript}</p>
        </div>
      )}
      {loadingFeedback && <p className="text-xs text-[#047857] dark:text-emerald-400">Meminta catatan latihan Ustadz AI...</p>}
      {feedback && (
        <div className="p-3.5 rounded-lg bg-[#ECFDF5] dark:bg-[#0E2B22] border border-[#BBF7D0] dark:border-[#1E4D3D] text-sm text-[#13221C] dark:text-[#E7F3EE] leading-relaxed">
          {feedback}
        </div>
      )}
    </div>
  );
}
