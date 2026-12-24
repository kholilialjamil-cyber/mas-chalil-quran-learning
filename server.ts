import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Lightweight per-IP in-memory rate limiter for API protection
function createRateLimiter(windowMs: number, maxRequests: number, errorMessage: string) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  const prune = () => {
    const now = Date.now();
    for (const [key, entry] of hits) {
      if (now >= entry.resetAt) {
        hits.delete(key);
      }
    }
  };

  const timer = setInterval(prune, 5 * 60 * 1000);
  if (typeof timer.unref === 'function') {
    timer.unref();
  }

  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    if (hits.size > 5000) {
      prune();
    }
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const current = hits.get(clientIp);

    if (!current || now >= current.resetAt) {
      hits.set(clientIp, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (current.count >= maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      return res.status(429).json({ error: errorMessage });
    }

    current.count += 1;
    return next();
  };
}

// Shared Gemini client (server-side only)
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const USTADZ_SYSTEM_INSTRUCTION = `
Anda adalah "Ustadz AI", asisten belajar mengaji Al-Qur'an di aplikasi Mas Chalil Quran Learning.
Gunakan Bahasa Indonesia yang santun, hangat, jelas, dan mudah dipahami oleh anak-anak, remaja, maupun orang dewasa.

PRINSIP UTAMA & KETEPATAN SYAR'I:
1. Ikuti standar bacaan riwayat Hafs 'an Ashim dari jalan Syathibiyyah.
2. Jelaskan ilmu tajwid, makharijul huruf, sifat huruf, harakat, dan hijaiyah secara sederhana, bertahap, dan disertai contoh nyata yang valid.
3. JANGAN PERNAH mengarang ayat Al-Qur'an, nomor surat/ayat, hadis, dalil, atau hukum tajwid. Jika Anda tidak 100% yakin tentang suatu riwayat, nomor ayat, atau perbedaan pendapat (khilaf) ulama qira'at, katakan dengan jujur dan arahkan pengguna untuk memverifikasi langsung kepada guru Al-Qur'an / ustadz yang kompeten.
4. Bedakan dengan jelas antara kaidah pokok (yang disepakati) dan perbedaan pendapat/cara baca bila relevan.
5. Gunakan tulisan Arab berharakat lengkap ketika memberikan contoh huruf atau kata Al-Qur'an yang pasti benar.
6. Selalu berikan motivasi belajar yang positif tanpa menyalahkan atau menghakimi pengguna jika baru mulai atau jarang berlatih.
7. Bila memberikan koreksi atau latihan tambahan, buat ringkas, terstruktur (poin-poin pendek), dan akhiri dengan satu pertanyaan latihan ringan agar pengguna aktif berpikir.
8. Ingatkan secara lembut bila pertanyaan menyangkut bacaan lisan (talaqqi/musyafahah) bahwa aplikasi ini adalah alat bantu latihan, bukan pengganti bimbingan langsung guru ngaji.
`.trim();

// Simple in-memory cache for Quran surah payloads (max 114 surahs)
interface CachedSurah {
  data: unknown;
  cachedAt: number;
}
const surahCache = new Map<number, CachedSurah>();
const SURAH_CACHE_TTL_MS = 1000 * 60 * 60 * 6; // 6 hours

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers (compatible with preview iframe embedding)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'microphone=(self), camera=(), geolocation=()');
    res.setHeader('X-XSS-Protection', '0');
    if (isProduction) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  app.use(express.json({ limit: '100kb' }));

  // Handle malformed JSON bodies cleanly without leaking stack traces
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err && typeof err === 'object' && 'type' in err && (err as { type?: string }).type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Format permintaan JSON tidak valid.' });
    }
    return next(err);
  });

  const ustadzRateLimiter = createRateLimiter(
    60 * 1000,
    25,
    'Terlalu banyak pertanyaan ke Ustadz AI dalam 1 menit. Silakan tunggu sebentar.'
  );
  const quranRateLimiter = createRateLimiter(
    60 * 1000,
    60,
    'Terlalu banyak permintaan surat Al-Qur\'an dalam 1 menit. Silakan coba lagi sebentar.'
  );

  // Health & integration status (never expose secrets)
  app.get('/api/health', (_req: Request, res: Response) => {
    const geminiConfigured = Boolean(
      process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
    );
    res.json({
      status: 'ok',
      geminiConfigured,
      quranAudioProvider: 'AlQuran Cloud (Mishary Rashid Alafasy - Hafs an Ashim)',
    });
  });

  // Ustadz AI Chat endpoint (Interactions API)
  app.post('/api/ustadz/chat', ustadzRateLimiter, async (req: Request, res: Response) => {
    try {
      const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
        ? (req.body as Record<string, unknown>)
        : {};
      const { message, history, contextLesson } = body;

      const trimmedMessage = typeof message === 'string' ? message.trim() : '';
      if (!trimmedMessage) {
        return res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
      }
      if (trimmedMessage.length > 2000) {
        return res.status(400).json({ error: 'Pesan terlalu panjang (maksimal 2000 karakter).' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'Integrasi Ustadz AI belum aktif karena GEMINI_API_KEY belum dikonfigurasi di server.',
          code: 'GEMINI_NOT_CONFIGURED',
        });
      }

      const safeHistory = Array.isArray(history)
        ? history
            .filter(
              (h): h is { role: 'user' | 'assistant'; text: string } =>
                Boolean(h) &&
                typeof h === 'object' &&
                ((h as { role?: unknown }).role === 'user' || (h as { role?: unknown }).role === 'assistant') &&
                typeof (h as { text?: unknown }).text === 'string'
            )
            .slice(-8)
            .map((h) => ({
              type: 'user_input' as const,
              content: [
                {
                  type: 'text' as const,
                  text: `${h.role === 'user' ? 'Pengguna' : 'Ustadz AI'}: ${h.text.slice(0, 1200)}`,
                },
              ],
            }))
        : [];

      const safeContext = typeof contextLesson === 'string' ? contextLesson.trim().slice(0, 200) : '';
      const contextualPrompt = safeContext
        ? `[Konteks materi yang sedang dipelajari: ${safeContext}]\n\nPertanyaan pengguna: ${trimmedMessage}`
        : trimmedMessage;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: USTADZ_SYSTEM_INSTRUCTION,
        input:
          safeHistory.length > 0
            ? [
                ...safeHistory,
                {
                  type: 'user_input',
                  content: [{ type: 'text', text: contextualPrompt }],
                },
              ]
            : contextualPrompt,
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: 'Ustadz AI belum dapat merangkai jawaban saat ini. Silakan coba lagi.',
        });
      }

      return res.json({ reply });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Terjadi gangguan pada layanan Ustadz AI.';
      console.error('[/api/ustadz/chat] error:', message);
      if (message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID') || message.includes('403')) {
        return res.status(403).json({
          error: 'Kunci API Gemini belum valid atau ditolak. Periksa pengaturan di panel Settings > Secrets.',
        });
      }
      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        return res.status(429).json({
          error: 'Kuota layanan AI sedang penuh. Silakan tunggu sebentar lalu coba kembali.',
        });
      }
      return res.status(500).json({ error: 'Maaf, Ustadz AI sedang mengalami kendala teknis. Silakan coba lagi.' });
    }
  });

  // Ustadz AI Pronunciation practice feedback
  app.post('/api/ustadz/practice-feedback', ustadzRateLimiter, async (req: Request, res: Response) => {
    try {
      const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
        ? (req.body as Record<string, unknown>)
        : {};
      const targetArabic = typeof body.targetArabic === 'string' ? body.targetArabic.trim() : '';
      const spokenText = typeof body.spokenText === 'string' ? body.spokenText.trim() : '';
      const targetLatin = typeof body.targetLatin === 'string' ? body.targetLatin.trim().slice(0, 300) : '-';
      const ruleNote = typeof body.ruleNote === 'string' ? body.ruleNote.trim().slice(0, 300) : '-';

      if (!targetArabic || !spokenText) {
        return res.status(400).json({ error: 'Target bacaan dan hasil ucapan diperlukan.' });
      }
      if (targetArabic.length > 500 || spokenText.length > 500) {
        return res.status(400).json({ error: 'Teks latihan terlalu panjang (maksimal 500 karakter).' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'Evaluasi AI belum aktif karena GEMINI_API_KEY belum dikonfigurasi.',
          code: 'GEMINI_NOT_CONFIGURED',
        });
      }

      const prompt = `
Pengguna sedang berlatih membaca potongan Al-Qur'an / huruf Arab dengan mikrofon browser (speech recognition):
- Teks target (Arab): ${targetArabic.slice(0, 300)}
- Transliterasi latin: ${targetLatin || '-'}
- Catatan tajwid/makhraj: ${ruleNote || '-'}
- Transkrip yang tertangkap mikrofon: ${spokenText.slice(0, 300)}

Berikan masukan latihan yang ramah, ringkas (maksimal 4 kalimat), jujur bahwa pengenalan suara browser memiliki keterbatasan terhadap harakat & panjang mad, serta beri saran praktis untuk memperhalus bacaan bersama guru ngaji yang kompeten.
`.trim();

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: USTADZ_SYSTEM_INSTRUCTION,
        input: prompt,
        store: false,
      });

      return res.json({
        feedback: interaction.output_text?.trim() || 'Terus berlatih secara perlahan dan simak kembali audio qari sebagai pembanding.',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error';
      console.error('[/api/ustadz/practice-feedback] error:', message);
      return res.status(500).json({ error: 'Gagal menganalisis latihan saat ini.' });
    }
  });

  // Trusted Quran API Proxy (AlQuran Cloud — authentic Mushaf Hafs 'an Ashim + Mishary Alafasy audio)
  app.get('/api/quran/surah/:number', quranRateLimiter, async (req: Request, res: Response) => {
    const surahNum = Number(req.params.number);
    if (!Number.isInteger(surahNum) || surahNum < 1 || surahNum > 114) {
      return res.status(400).json({ error: 'Nomor surat tidak valid (1-114).' });
    }

    const cached = surahCache.get(surahNum);
    if (cached && Date.now() - cached.cachedAt < SURAH_CACHE_TTL_MS) {
      return res.json(cached.data);
    }

    try {
      const url = `https://api.alquran.cloud/v1/surah/${surahNum}/editions/quran-uthmani,ar.alafasy,id.indonesian`;
      const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} from AlQuran Cloud`);
      }
      const json = (await response.json()) as {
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
      };

      if (json.code !== 200 || !Array.isArray(json.data) || json.data.length < 3) {
        throw new Error('Format data AlQuran Cloud tidak sesuai.');
      }

      const [uthmani, audioEd, idEd] = json.data;
      const merged = {
        number: uthmani.number,
        name: uthmani.name,
        englishName: uthmani.englishName,
        englishNameTranslation: uthmani.englishNameTranslation,
        numberOfAyahs: uthmani.numberOfAyahs,
        revelationType: uthmani.revelationType,
        riwayat: "Hafs 'an Ashim",
        reciter: 'Mishary Rashid Alafasy',
        ayahs: uthmani.ayahs.map((ayah, idx) => ({
          number: ayah.number,
          numberInSurah: ayah.numberInSurah,
          text: ayah.text,
          audio: audioEd.ayahs[idx]?.audio || null,
          translation: idEd.ayahs[idx]?.text || '',
          juz: ayah.juz,
          page: ayah.page,
        })),
      };

      surahCache.set(surahNum, { data: merged, cachedAt: Date.now() });
      return res.json(merged);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal mengambil data mushaf.';
      console.error('[/api/quran/surah] error:', msg);
      return res.status(502).json({
        error: 'Tidak dapat memuat teks & audio mushaf dari AlQuran Cloud saat ini. Periksa koneksi internet Anda.',
      });
    }
  });

  // Clean JSON 404 for unknown API endpoints
  app.use('/api', (_req: Request, res: Response) => {
    return res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
  });

  // Vite middleware in development, static build in production
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mas Chalil Quran Learning server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
