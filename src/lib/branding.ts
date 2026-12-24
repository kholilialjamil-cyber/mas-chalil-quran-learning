export type AppColorPaletteId =
  | 'sky-meadow'
  | 'emerald-classic'
  | 'ocean-blue'
  | 'lavender-joy'
  | 'sunset-gold'
  | 'rose-blossom';

export interface AppColorPalette {
  id: AppColorPaletteId;
  name: string;
  description: string;
  swatches: [string, string, string];
}

export interface AppBranding {
  brandName: string;
  brandSubtitle: string;
  brandTagline: string;
  palette: AppColorPaletteId;
}

export const ORIGINAL_BRAND_OWNER = 'Mas Chalil';

export const DEFAULT_BRANDING: AppBranding = {
  brandName: 'Mas Chalil',
  brandSubtitle: 'Quran Learning',
  brandTagline: 'Belajar Al-Qur’an jadi lebih mudah, menyenangkan, dan interaktif!',
  palette: 'sky-meadow',
};

export const COLOR_PALETTES: AppColorPalette[] = [
  {
    id: 'sky-meadow',
    name: 'Langit & Taman',
    description: 'Biru langit cerah & hijau padang rumput ceria',
    swatches: ['#6FD0FF', '#3AC738', '#FFC82C'],
  },
  {
    id: 'emerald-classic',
    name: 'Zamrud Islami',
    description: 'Hijau zamrud teduh dipadu emas hangat klasik',
    swatches: ['#059669', '#10B981', '#D99B26'],
  },
  {
    id: 'ocean-blue',
    name: 'Samudra Biru',
    description: 'Biru laut segar & aksen kuning matahari cerah',
    swatches: ['#0284C7', '#38BDF8', '#F59E0B'],
  },
  {
    id: 'lavender-joy',
    name: 'Lavender Ceria',
    description: 'Ungu pastel lembut & pink ceria ramah anak',
    swatches: ['#7C3AED', '#C084FC', '#F472B6'],
  },
  {
    id: 'sunset-gold',
    name: 'Senja Emas',
    description: 'Oranye keemasan hangat & sentuhan krem nyaman',
    swatches: ['#EA580C', '#F59E0B', '#FCD34D'],
  },
  {
    id: 'rose-blossom',
    name: 'Mawar Pastel',
    description: 'Merah muda lembut & aksen emas berkilau',
    swatches: ['#E11D48', '#FB7185', '#FBBF24'],
  },
];

const BRANDING_STORAGE_KEY = 'mas_chalil_branding_v1';
const VALID_PALETTE_IDS = new Set<AppColorPaletteId>(COLOR_PALETTES.map((p) => p.id));

export function isValidPaletteId(value: unknown): value is AppColorPaletteId {
  return typeof value === 'string' && VALID_PALETTE_IDS.has(value as AppColorPaletteId);
}

export function sanitizeBranding(input: Partial<AppBranding>): AppBranding {
  const cleanName = typeof input.brandName === 'string' ? input.brandName.trim().slice(0, 36) : '';
  const cleanSubtitle = typeof input.brandSubtitle === 'string' ? input.brandSubtitle.trim().slice(0, 42) : '';
  const cleanTagline = typeof input.brandTagline === 'string' ? input.brandTagline.trim().slice(0, 120) : '';
  const cleanPalette = isValidPaletteId(input.palette) ? input.palette : DEFAULT_BRANDING.palette;

  return {
    brandName: cleanName || DEFAULT_BRANDING.brandName,
    brandSubtitle: cleanSubtitle || DEFAULT_BRANDING.brandSubtitle,
    brandTagline: cleanTagline || DEFAULT_BRANDING.brandTagline,
    palette: cleanPalette,
  };
}

export function loadBranding(): AppBranding {
  try {
    const raw = localStorage.getItem(BRANDING_STORAGE_KEY);
    if (!raw) return DEFAULT_BRANDING;
    const parsed = JSON.parse(raw) as Partial<AppBranding>;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_BRANDING;
    return sanitizeBranding(parsed);
  } catch {
    return DEFAULT_BRANDING;
  }
}

export function saveBranding(branding: AppBranding): void {
  try {
    localStorage.setItem(BRANDING_STORAGE_KEY, JSON.stringify(sanitizeBranding(branding)));
  } catch {
    // Ignore storage quota errors
  }
}

export function getFullBrandTitle(branding: AppBranding): string {
  const name = branding.brandName.trim();
  const sub = branding.brandSubtitle.trim();
  return sub ? `${name} ${sub}` : name;
}
