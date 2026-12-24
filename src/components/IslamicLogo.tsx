import { BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function IslamicStarIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="8.5"
        y="8.5"
        width="23"
        height="23"
        rx="3"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <rect
        x="8.5"
        y="8.5"
        width="23"
        height="23"
        rx="3"
        transform="rotate(45 20 20)"
        stroke="#F5A623"
        strokeWidth="2.5"
      />
      <circle cx="20" cy="20" r="4" fill="#FFC82C" />
    </svg>
  );
}

export function BrandWordmark({ compact = false }: { compact?: boolean }) {
  const { branding } = useApp();
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 min-w-0">
      <span className="w-9 h-9 rounded-xl app-primary-btn border-2 flex items-center justify-center shrink-0">
        <BookOpen className="w-5 h-5 text-white drop-shadow-sm" />
      </span>
      <span className="flex flex-col leading-none text-left min-w-0">
        <span className="font-display font-bold tracking-tight app-accent-text text-base sm:text-lg truncate max-w-[165px]">
          {branding.brandName}
        </span>
        <span className="text-[10px] font-extrabold tracking-wide text-[#B86B27] dark:text-[#FFD940] truncate max-w-[165px]">
          {compact ? branding.brandSubtitle : `${branding.brandSubtitle} Ceria`}
        </span>
      </span>
    </span>
  );
}
