// Audio engine: authentic AlQuran Cloud playback and Arabic pronunciation speech synthesis only (no music / tonal SFX).

let activeHtmlAudio: HTMLAudioElement | null = null;

export function stopAllAudio() {
  if (activeHtmlAudio) {
    activeHtmlAudio.pause();
    activeHtmlAudio.currentTime = 0;
    activeHtmlAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function playAudioUrl(
  url: string,
  rate = 1,
  onEnd?: () => void,
  onError?: () => void
): HTMLAudioElement | null {
  stopAllAudio();
  try {
    const el = new Audio(url);
    el.playbackRate = Math.min(2, Math.max(0.5, rate));
    el.onended = () => {
      if (activeHtmlAudio === el) activeHtmlAudio = null;
      onEnd?.();
    };
    el.onerror = () => {
      if (activeHtmlAudio === el) activeHtmlAudio = null;
      onError?.();
    };
    activeHtmlAudio = el;
    el.play().catch(() => {
      onError?.();
    });
    return el;
  } catch {
    onError?.();
    return null;
  }
}

/**
 * Pronounces an Arabic letter, syllable, or short phrase using the browser's Arabic SpeechSynthesis voice.
 * Note: For actual Qur'an ayahs, always prefer playAudioUrl() with authentic AlQuran Cloud Mishary Alafasy audio.
 */
export function speakArabic(text: string, rate = 0.85, onEnd?: () => void): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  stopAllAudio();
  try {
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const arabicVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
    if (arabicVoice) {
      utter.voice = arabicVoice;
    }
    utter.lang = arabicVoice?.lang || 'ar-SA';
    utter.rate = Math.min(1.5, Math.max(0.5, rate * 0.9));
    utter.pitch = 1;
    utter.onend = () => onEnd?.();
    utter.onerror = () => onEnd?.();
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

/** Build authentic single-ayah CDN URL from Islamic Network (Hafs 'an Ashim, Mishary Rashid Alafasy) */
export function getAyahAudioUrl(surahNumber: number, ayahNumberInGlobal?: number): string {
  if (ayahNumberInGlobal) {
    return `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayahNumberInGlobal}.mp3`;
  }
  // Fallback to EveryAyah zero-padded format if needed
  const s = String(surahNumber).padStart(3, '0');
  return `https://everyayah.com/data/Alafasy_128kbps/${s}001.mp3`;
}

export function getEveryAyahUrl(surahNumber: number, ayahNumberInSurah: number): string {
  const s = String(surahNumber).padStart(3, '0');
  const a = String(ayahNumberInSurah).padStart(3, '0');
  return `https://everyayah.com/data/Alafasy_128kbps/${s}${a}.mp3`;
}
