import { Lock } from 'lucide-react';
import { ORIGINAL_BRAND_OWNER } from '../lib/branding';

/**
 * Permanent corner badge identifying the original creator (Mas Chalil).
 * Intentionally non-editable and always visible regardless of custom branding or color palette.
 */
export function MasChalilCornerBadge() {
  return (
    <div
      aria-label={`Label karya asli ${ORIGINAL_BRAND_OWNER}`}
      className="fixed bottom-3 left-3 z-40 pointer-events-none select-none print:static print:mt-3 print:flex print:justify-center"
    >
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#0D211B]/90 backdrop-blur-sm border border-emerald-300/90 dark:border-emerald-700/80 shadow-md text-[11px] font-extrabold text-[#125A2A] dark:text-[#9AF2A7]">
        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
        <span className="tracking-tight">{ORIGINAL_BRAND_OWNER}</span>
        <Lock className="w-2.5 h-2.5 opacity-60 shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
}
