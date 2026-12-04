import { cn } from '../../lib/utils';

export function LogoMark({ size = 34, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="62" height="62" rx="16" fill="#0b1119" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="16"
        stroke="rgba(116,242,192,0.24)"
        strokeWidth="1.5"
      />
      <path
        d="M20 20v24M20 20h9a6 6 0 0 1 0 12h-9"
        stroke="#74f2c0"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="42" cy="20" r="3.6" fill="#ffcf7a" />
      <circle cx="42" cy="32" r="3.6" fill="#8ab8ff" />
      <circle cx="42" cy="44" r="3.6" fill="#c3a6ff" />
      <path
        d="M29 24h9M29 32h9M29 40h9"
        stroke="rgba(116,242,192,0.42)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark size={compact ? 30 : 34} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-semibold tracking-[0.16em] text-mist-50',
            compact ? 'text-[12px]' : 'text-[13px]',
          )}
        >
          PYSTRUCT
        </span>
        <span className="mt-1.5 font-mono text-[8px] tracking-[0.18em] text-mist-500">
          DATA STRUCTURES · PYTHON
        </span>
      </span>
    </span>
  );
}
