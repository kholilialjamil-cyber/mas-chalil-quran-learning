import type { LoadedSurah, SurahAyah } from '../types';

const surahMemoryCache = new Map<number, LoadedSurah>();

function isValidSurahNumber(num: number): boolean {
  return Number.isInteger(num) && num >= 1 && num <= 114;
}

async function fetchJsonSafe<T>(url: string, timeoutMs = 12000): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error(`Respons bukan JSON valid (${res.status}).`);
    }
    if (!res.ok) {
      throw new Error(`Gagal menghubungi server Al-Qur'an (HTTP ${res.status}).`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}

interface AlQuranCloudResponse {
  code: number;
  data?: Array<{
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    numberOfAyahs: number;
    revelationType: string;
    ayahs: Array<{
      number: number;
      numberInSurah: number;
      text: string;
      audio?: string;
      juz: number;
      page: number;
    }>;
  }>;
}

interface EquranIdV2Response {
  code: number;
  data?: {
    nomor: number;
    nama: string;
    namaLatin: string;
    arti: string;
    jumlahAyat: number;
    tempatTurun: string;
    ayat: Array<{
      nomorAyat: number;
      teksArab: string;
      teksIndonesia: string;
      audio?: Record<string, string>;
    }>;
  };
}

async function fetchFromAlQuranCloud(surahNum: number): Promise<LoadedSurah> {
  const url = `https://api.alquran.cloud/v1/surah/${surahNum}/editions/quran-uthmani,ar.alafasy,id.indonesian`;
  const json = await fetchJsonSafe<AlQuranCloudResponse>(url);

  if (json.code !== 200 || !Array.isArray(json.data) || json.data.length < 3) {
    throw new Error('Format data dari api.alquran.cloud tidak lengkap.');
  }

  const [uthmani, audioEd, idEd] = json.data;
  const ayahs: SurahAyah[] = uthmani.ayahs.map((ayah, idx) => ({
    number: ayah.number,
    numberInSurah: ayah.numberInSurah,
    text: ayah.text,
    audio: audioEd.ayahs[idx]?.audio || null,
    translation: idEd.ayahs[idx]?.text || '',
    juz: ayah.juz,
    page: ayah.page,
  }));

  return {
    number: uthmani.number,
    name: uthmani.name,
    englishName: uthmani.englishName,
    englishNameTranslation: uthmani.englishNameTranslation,
    numberOfAyahs: uthmani.numberOfAyahs,
    revelationType: uthmani.revelationType,
    riwayat: "Hafs 'an Ashim",
    reciter: 'Mishary Rashid Alafasy',
    ayahs,
  };
}

async function fetchFromEquranId(surahNum: number): Promise<LoadedSurah> {
  const url = `https://equran.id/api/v2/surat/${surahNum}`;
  const json = await fetchJsonSafe<EquranIdV2Response>(url);

  if (json.code !== 200 || !json.data || !Array.isArray(json.data.ayat)) {
    throw new Error('Format data dari equran.id tidak lengkap.');
  }

  const d = json.data;
  const ayahs: SurahAyah[] = d.ayat.map((ayah) => ({
    number: d.nomor * 1000 + ayah.nomorAyat,
    numberInSurah: ayah.nomorAyat,
    text: ayah.teksArab,
    // '05' on equran.id v2 is Misyari Rasyid Al-Afasy
    audio: ayah.audio?.['05'] || ayah.audio?.['01'] || null,
    translation: ayah.teksIndonesia || '',
    juz: surahNum >= 78 ? 30 : 1,
    page: 1,
  }));

  return {
    number: d.nomor,
    name: d.nama,
    englishName: d.namaLatin,
    englishNameTranslation: d.arti,
    numberOfAyahs: d.jumlahAyat,
    revelationType: d.tempatTurun === 'Mekah' ? 'Meccan' : 'Medinan',
    riwayat: "Hafs 'an Ashim",
    reciter: 'Mishary Rashid Alafasy',
    ayahs,
  };
}

/**
 * Fetches authentic Quran surah text, translation, and audio directly
 * from public HTTPS APIs (no internal /api backend required).
 * Primary: api.alquran.cloud | Fallback: equran.id v2.
 */
export async function fetchSurahDirect(surahNum: number): Promise<LoadedSurah> {
  if (!isValidSurahNumber(surahNum)) {
    throw new Error('Nomor surat tidak valid (harus antara 1–114).');
  }

  const cached = surahMemoryCache.get(surahNum);
  if (cached) {
    return cached;
  }

  try {
    const primary = await fetchFromAlQuranCloud(surahNum);
    surahMemoryCache.set(surahNum, primary);
    return primary;
  } catch {
    try {
      const fallback = await fetchFromEquranId(surahNum);
      surahMemoryCache.set(surahNum, fallback);
      return fallback;
    } catch {
      throw new Error(
        'Tidak dapat memuat teks dan audio Al-Qur’an saat ini. Pastikan koneksi internet aktif lalu coba muat ulang.'
      );
    }
  }
}
