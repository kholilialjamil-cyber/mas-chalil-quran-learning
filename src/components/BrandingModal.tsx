import { useEffect, useState } from 'react';
import { Check, Lock, Palette, RotateCcw, Save, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  COLOR_PALETTES,
  DEFAULT_BRANDING,
  ORIGINAL_BRAND_OWNER,
  type AppColorPaletteId,
} from '../lib/branding';

interface BrandingSettingsFormProps {
  onSaved?: () => void;
  compact?: boolean;
}

export function BrandingSettingsForm({ onSaved, compact = false }: BrandingSettingsFormProps) {
  const { branding, updateBranding, resetBranding } = useApp();
  const [nameDraft, setNameDraft] = useState(branding.brandName);
  const [subtitleDraft, setSubtitleDraft] = useState(branding.brandSubtitle);
  const [taglineDraft, setTaglineDraft] = useState(branding.brandTagline);
  const [paletteDraft, setPaletteDraft] = useState<AppColorPaletteId>(branding.palette);

  useEffect(() => {
    setNameDraft(branding.brandName);
    setSubtitleDraft(branding.brandSubtitle);
    setTaglineDraft(branding.brandTagline);
    setPaletteDraft(branding.palette);
  }, [branding]);

  const handlePaletteSelect = (id: AppColorPaletteId) => {
    setPaletteDraft(id);
    // Apply palette instantly so user can preview colors live across the entire app
    updateBranding({
      brandName: nameDraft,
      brandSubtitle: subtitleDraft,
      brandTagline: taglineDraft,
      palette: id,
    }, { silent: true });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBranding({
      brandName: nameDraft,
      brandSubtitle: subtitleDraft,
      brandTagline: taglineDraft,
      palette: paletteDraft,
    });
    onSaved?.();
  };

  const handleReset = () => {
    resetBranding();
    setNameDraft(DEFAULT_BRANDING.brandName);
    setSubtitleDraft(DEFAULT_BRANDING.brandSubtitle);
    setTaglineDraft(DEFAULT_BRANDING.brandTagline);
    setPaletteDraft(DEFAULT_BRANDING.palette);
  };

  return (
    <form onSubmit={handleSave} className={compact ? 'space-y-4' : 'space-y-5'}>
      {/* Live Preview Header */}
      <div className="rounded-2xl p-4 border-2 app-border-soft bg-white/80 dark:bg-[#0D1E19]/80 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#5A7B70] dark:text-[#86ABA0]">
            Pratinjau Nama Aplikasi
          </p>
          <p className="font-display text-lg font-bold app-accent-text truncate">
            {nameDraft.trim() || DEFAULT_BRANDING.brandName}
          </p>
          <p className="text-xs font-bold text-[#9E5209] dark:text-[#FFD940] truncate">
            {subtitleDraft.trim() || DEFAULT_BRANDING.brandSubtitle}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 text-[10px] font-extrabold text-emerald-800 dark:text-emerald-200 shrink-0">
          <Lock className="w-3 h-3" />
          Pojok: {ORIGINAL_BRAND_OWNER}
        </span>
      </div>

      {/* Text Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-xs font-extrabold text-[#17332A] dark:text-[#DCECE5] mb-1">
            Nama Utama Aplikasi / Lembaga
          </label>
          <input
            type="text"
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            maxLength={36}
            placeholder="Contoh: TPQ Al-Ikhlas"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDF7] dark:bg-[#0B1411] border-2 app-border-soft text-sm font-semibold text-[#17332A] dark:text-[#F1EFE9] focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <p className="text-[11px] text-[#5B776D] dark:text-[#8CA89D] mt-1">
            Maks. 36 karakter (tampil di judul & sertifikat)
          </p>
        </div>

        <div>
          <label className="block text-xs font-extrabold text-[#17332A] dark:text-[#DCECE5] mb-1">
            Subjudul
          </label>
          <input
            type="text"
            value={subtitleDraft}
            onChange={(e) => setSubtitleDraft(e.target.value)}
            maxLength={42}
            placeholder="Contoh: Quran Learning"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDF7] dark:bg-[#0B1411] border-2 app-border-soft text-sm font-semibold text-[#17332A] dark:text-[#F1EFE9] focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <p className="text-[11px] text-[#5B776D] dark:text-[#8CA89D] mt-1">
            Maks. 42 karakter
          </p>
        </div>
      </div>

      <div>
        <label className="block text-xs font-extrabold text-[#17332A] dark:text-[#DCECE5] mb-1">
          Slogan Beranda
        </label>
        <input
          type="text"
          value={taglineDraft}
          onChange={(e) => setTaglineDraft(e.target.value)}
          maxLength={120}
          placeholder={DEFAULT_BRANDING.brandTagline}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDF7] dark:bg-[#0B1411] border-2 app-border-soft text-sm font-semibold text-[#17332A] dark:text-[#F1EFE9] focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      {/* Color Theme Picker */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5">
          <Palette className="w-4 h-4 app-accent-text" />
          <label className="text-xs font-extrabold text-[#17332A] dark:text-[#DCECE5]">
            Pilih Warna Tema Aplikasi (Langsung Berubah)
          </label>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {COLOR_PALETTES.map((pal) => {
            const active = paletteDraft === pal.id;
            return (
              <button
                key={pal.id}
                type="button"
                onClick={() => handlePaletteSelect(pal.id)}
                className={`text-left p-3 rounded-2xl border-2 transition-all cursor-pointer ${
                  active
                    ? 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/60 shadow-md scale-[1.01]'
                    : 'border-slate-200 dark:border-emerald-900/60 bg-white/90 dark:bg-[#0D1E19] hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center -space-x-1">
                    {pal.swatches.map((hex, i) => (
                      <span
                        key={i}
                        className="w-5 h-5 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  {active && (
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                </div>
                <p className="text-xs font-extrabold text-[#17332A] dark:text-[#F1EFE9] leading-tight">
                  {pal.name}
                </p>
                <p className="text-[10px] text-[#5B776D] dark:text-[#8CA89D] leading-snug mt-0.5 line-clamp-2">
                  {pal.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Permanent Creator Label Notice */}
      <div className="rounded-xl p-3 bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-2.5 text-xs text-[#6B3F0E] dark:text-[#F8DC96]">
        <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
        <p className="leading-snug font-semibold">
          Pemilik lisensi bebas memakai nama dan warna sendiri, namun label kecil <strong>{ORIGINAL_BRAND_OWNER}</strong> di pojok kiri bawah selalu tampil tetap sebagai penanda karya asli.
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border-2 border-slate-200 dark:border-emerald-800 bg-white dark:bg-[#0D1E19] text-xs font-extrabold text-[#3C5C52] dark:text-[#BBD2C8] hover:border-amber-400 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Kembalikan Default
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border-2 app-primary-btn text-xs sm:text-sm font-extrabold hover:brightness-105 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          Simpan Nama & Warna
        </button>
      </div>
    </form>
  );
}

export function BrandingModal() {
  const { brandingModalOpen, setBrandingModalOpen } = useApp();

  if (!brandingModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="branding-modal-title"
      onClick={() => setBrandingModalOpen(false)}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] glass-cream-panel p-5 sm:p-7 animate-gentle-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-amber-200/80 dark:border-emerald-800/60">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 text-[11px] font-extrabold">
              <Sparkles className="w-3 h-3" />
              Kustomisasi Pembeli & Tema
            </div>
            <h2
              id="branding-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#17332A] dark:text-[#F1EFE9]"
            >
              Ganti Nama & Warna Aplikasi
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setBrandingModalOpen(false)}
            className="p-2 rounded-full bg-white/90 dark:bg-[#0D1E19] border border-slate-200 dark:border-emerald-800 text-[#456157] dark:text-[#BBD2C8] hover:text-rose-600 cursor-pointer shrink-0"
            aria-label="Tutup jendela kustomisasi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <BrandingSettingsForm onSaved={() => setBrandingModalOpen(false)} />
      </div>
    </div>
  );
}
