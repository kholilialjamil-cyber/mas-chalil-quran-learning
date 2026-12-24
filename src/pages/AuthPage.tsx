import { ArrowLeft, CheckCircle2, Cloud, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandWordmark } from '../components/IslamicLogo';
import { getFullBrandTitle } from '../lib/branding';

const HERO_IMAGE = '/src/assets/images/hero_quran_desk_1797825887385.jpg';

export function AuthPage() {
  const { setPage, signInWithGoogle, signInError, user, branding } = useApp();

  const handleGoogleSignIn = async () => {
    const ok = await signInWithGoogle();
    if (ok) {
      setPage('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B1411] grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-6 relative hidden lg:block overflow-hidden bg-[#064E3B]">
        <img
          src={HERO_IMAGE}
          alt="Perpustakaan belajar Al-Qur'an"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04241B]/90 via-[#04241B]/40 to-[#04241B]/30" />
        <div className="absolute inset-x-12 bottom-12 text-white space-y-4">
          <p className="font-mushaf text-4xl text-right leading-relaxed text-[#FDF9EF]">
            وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
          </p>
          <p className="text-sm text-emerald-100 leading-relaxed max-w-md">
            “Dan bacalah Al-Qur’an itu dengan perlahan-lahan (tartil).” · QS. Al-Muzzammil: 4
          </p>
        </div>
      </div>

      <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-12">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setPage('landing')}
            className="inline-flex items-center gap-2 text-sm text-[#4A5E56] dark:text-[#A8B8B0] hover:text-[#047857] dark:hover:text-emerald-400 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Beranda
          </button>
          <BrandWordmark compact />
        </div>

        <div className="max-w-md w-full mx-auto py-12 space-y-7">
          <div>
            <p className="text-sm font-medium text-[#B48A3E] mb-2">Masuk & Registrasi Akun</p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#13221C] dark:text-[#F1EFE9] mb-3">
              {user ? 'Anda sudah masuk' : 'Simpan perjalanan mengaji Anda'}
            </h1>
            <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] leading-relaxed">
              Masuk atau daftar secara otomatis menggunakan akun Google agar progres 7 level, bintang, nilai kuis, dan skor 20 game tersimpan aman di cloud lintas perangkat.
            </p>
          </div>

          {user ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#ECFDF5] dark:bg-[#0E2B22] border border-[#BBF7D0] dark:border-[#1E4D3D] flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#047857] dark:text-emerald-400 shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-[#13221C] dark:text-[#F1EFE9]">{user.displayName || 'Pengguna'}</p>
                  <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">{user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPage('dashboard')}
                className="w-full py-3 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white font-medium text-sm transition-colors cursor-pointer"
              >
                Lanjut ke Dashboard Belajar
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full flex items-center justify-center gap-3 py-3.5 px-5 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white font-medium text-sm transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#FFFFFF"
                    d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
                  />
                </svg>
                <span>Lanjutkan dengan Google</span>
              </button>

              {signInError && (
                <p className="text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-lg p-3">
                  {signInError}
                </p>
              )}

              <button
                type="button"
                onClick={() => setPage('dashboard')}
                className="w-full py-3 px-5 rounded-lg border border-[#DCD5C7] dark:border-[#243B32] text-[#13221C] dark:text-[#F1EFE9] hover:bg-[#F3EFE6] dark:hover:bg-[#182A23] text-sm font-medium transition-colors cursor-pointer"
              >
                Coba Dulu Tanpa Login (Simpan di Perangkat Ini)
              </button>
            </div>
          )}

          <div className="pt-4 border-t border-[#E5DFD3] dark:border-[#1E332B] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#4A5E56] dark:text-[#A8B8B0]">
            <div className="flex items-start gap-2.5">
              <Cloud className="w-4 h-4 text-[#047857] dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>Sinkronisasi progres belajar, kuis, dan skor game otomatis di cloud.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#B48A3E] shrink-0 mt-0.5" />
              <span>Autentikasi Google aman tanpa menyimpan kata sandi di aplikasi.</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] text-center">
          {getFullBrandTitle(branding)} · Akses Admin dilindungi hak akses akun terverifikasi.
        </p>
      </div>
    </div>
  );
}
