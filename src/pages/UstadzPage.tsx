import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2, Send, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getFullBrandTitle } from '../lib/branding';

const USTADZ_AVATAR = '/src/assets/images/ustadz_avatar_1797825889018.jpg';

interface ChatMsg {
  role: 'user' | 'assistant';
  text: string;
}

const SUGGESTIONS = [
  'Jelaskan perbedaan Izhar Halqi dan Ikhfa Haqiqi secara sederhana.',
  'Kapan huruf Ra (ر) dibaca tebal dan tipis?',
  'Berikan 2 latihan tebak hukum Mad dari surat pendek.',
  'Bagaimana cara melatih huruf ح dan ع agar tidak tertukar?',
];

export function UstadzPage() {
  const { ustadzContextTopic, logStudyActivity, branding } = useApp();
  const [messages, setMessages] = useState<ChatMsg[]>(() => [
    {
      role: 'assistant',
      text: `Assalamu'alaikum warahmatullahi wabarakatuh. Saya Ustadz AI, pendamping belajar mengaji di ${getFullBrandTitle(branding)}. Silakan tanyakan materi Hijaiyah, harakat, tajwid, makharijul huruf, atau minta latihan singkat. Untuk verifikasi bacaan lisan (talaqqi), tetap disarankan belajar langsung bersama guru Al-Qur'an yang kompeten.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [geminiReady, setGeminiReady] = useState<boolean | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const usedContextRef = useRef<string | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then(async (r) => {
        const ct = r.headers.get('content-type') || '';
        if (!r.ok || !ct.includes('application/json')) return { geminiConfigured: false };
        return (await r.json()) as { geminiConfigured?: boolean };
      })
      .then((d) => setGeminiReady(Boolean(d.geminiConfigured)))
      .catch(() => setGeminiReady(false));
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || sending) return;
    setErrorMsg(null);
    setInput('');
    const nextHistory = [...messages, { role: 'user' as const, text: trimmed }];
    setMessages(nextHistory);
    setSending(true);

    try {
      const res = await fetch('/api/ustadz/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages.slice(-6),
          contextLesson: ustadzContextTopic || undefined,
        }),
      });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        setErrorMsg('Layanan Ustadz AI membutuhkan server aktif (tidak tersedia di hosting statis).');
        return;
      }
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || 'Ustadz AI belum dapat merespons saat ini.');
        return;
      }
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply || '' }]);
      logStudyActivity('Berdiskusi dengan Ustadz AI', 'ustadz', 5);
    } catch {
      setErrorMsg('Gagal terhubung ke server Ustadz AI. Periksa koneksi Anda.');
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (ustadzContextTopic && usedContextRef.current !== ustadzContextTopic && geminiReady) {
      usedContextRef.current = ustadzContextTopic;
      setInput(ustadzContextTopic);
    }
  }, [ustadzContextTopic, geminiReady]);

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={USTADZ_AVATAR}
            alt="Ustadz AI"
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-xl object-cover border border-[#E5DFD3] dark:border-[#243B32] shrink-0"
          />
          <div>
            <h1 className="font-display text-2xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
              Ustadz AI · Guru Ngaji Virtual
            </h1>
            <p className="text-xs sm:text-sm text-[#4A5E56] dark:text-[#A8B8B0] mt-0.5">
              Standar Riwayat Hafs 'an Ashim · Penjelasan tajwid sederhana & latihan interaktif
            </p>
          </div>
        </div>
        <div className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] flex items-center gap-1.5 shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#047857]" />
          <span>{geminiReady === null ? 'Memeriksa layanan...' : geminiReady ? 'Layanan AI siap' : 'Menunggu konfigurasi server'}</span>
        </div>
      </div>

      {geminiReady === false && (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p>
            Integrasi Ustadz AI memerlukan konfigurasi kunci API Gemini pada server (<code className="font-mono">GEMINI_API_KEY</code>) di panel <strong>Settings &gt; Secrets</strong>. Setelah terpasang, muat ulang halaman ini.
          </p>
        </div>
      )}

      {/* Chat Thread */}
      <div className="rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] flex flex-col min-h-[430px] max-h-[60vh]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-[#047857] text-white rounded-br-sm'
                    : 'bg-[#FAF8F3] dark:bg-[#0B1411] text-[#13221C] dark:text-[#F1EFE9] border border-[#E5DFD3] dark:border-[#1E332B] rounded-bl-sm'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {sending && (
            <div className="flex justify-start">
              <div className="px-4 py-3 rounded-2xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B] flex items-center gap-2 text-xs text-[#4A5E56]">
                <Loader2 className="w-4 h-4 animate-spin text-[#047857]" />
                Ustadz AI sedang menyusun penjelasan...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {errorMsg && (
          <div className="mx-5 mb-3 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-3.5 border-t border-[#E5DFD3] dark:border-[#1E332B] flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tulis pertanyaan tajwid, makhraj, atau minta latihan..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B] text-sm focus:outline-none focus:border-[#047857]"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] disabled:opacity-45 text-white text-sm font-medium cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Kirim</span>
          </button>
        </form>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => sendMessage(s)}
            className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] hover:border-[#047857] text-xs text-[#3C5048] dark:text-[#C5D2CC] transition-colors cursor-pointer text-left"
          >
            {s}
          </button>
        ))}
      </div>

      <p className="text-xs text-[#6A7F76] dark:text-[#869B92] leading-relaxed">
        Catatan ketepatan: Ustadz AI tidak diperkenankan mengarang ayat, hadis, atau hukum tajwid. Bila terdapat keraguan atau perbedaan pendapat qira’at, silakan periksa kembali kepada guru Al-Qur’an yang kompeten.
      </p>
    </div>
  );
}
