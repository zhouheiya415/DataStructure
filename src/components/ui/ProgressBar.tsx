import { cn } from '../../lib/utils';

export function ProgressBar({
  value,
  total,
  accent = 'var(--mint)',
  className,
  height = 4,
}: {
  value: number;
  total: number;
  accent?: string;
  className?: string;
  height?: number;
}) {
  const pct = total > 0 ? Math.min(100, Math.round((value / total) * 100)) : 0;
  return (
    <div
      className={cn('w-full overflow-hidden rounded-full bg-white/[0.07]', className)}
      style={{ height }}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={total}
    >
      <div
        className="h-full rounded-full transition-[width] duration-500 ease-out"
        style={{
          width: `${pct}%`,
          background: accent,
          boxShadow: `0 0 14px ${accent}55`,
        }}
      />
    </div>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: 1 | 2 | 3 }) {
  const labels = { 1: '热身', 2: '进阶', 3: '挑战' };
  const colors = { 1: '#8ab8ff', 2: '#ffcf7a', 3: '#ff9a9a' };
  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono text-[10px]"
      style={{ color: colors[difficulty] }}
    >
      <span className="flex items-end gap-[2px]" aria-hidden="true">
        {[1, 2, 3].map((level) => (
          <span
            key={level}
            className="w-[3px] rounded-sm"
            style={{
              height: 4 + level * 2,
              background: level <= difficulty ? colors[difficulty] : 'rgba(255,255,255,0.14)',
            }}
          />
        ))}
      </span>
      {labels[difficulty]}
    </span>
  );
}
