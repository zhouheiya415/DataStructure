import type { ReactNode } from 'react';
import { MousePointerClick } from 'lucide-react';

export function VizFrame({
  title,
  hint,
  controls,
  children,
  status,
  footer,
}: {
  title: string;
  hint?: string;
  controls?: ReactNode;
  children: ReactNode;
  status?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <section className="viz-shell" aria-label={`交互演示：${title}`}>
      <div className="px-4 pb-3.5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div
              className="font-mono text-[9px] uppercase tracking-[0.18em]"
              style={{ color: 'var(--accent)' }}
            >
              交互演示
            </div>
            <h3 className="mt-1.5 text-[13px] font-semibold text-mist-100">{title}</h3>
          </div>
          <span className="chip chip-accent !text-[9px]">
            <span className="h-1 w-1 rounded-full" style={{ background: 'var(--accent)' }} />
            LIVE
          </span>
        </div>
        {hint && <p className="mt-1.5 text-[10.5px] leading-relaxed text-mist-500">{hint}</p>}
        {controls && <div className="mt-3 flex flex-wrap items-center gap-1.5">{controls}</div>}
      </div>
      <div className="viz-canvas px-4 py-5">{children}</div>
      {status && <div className="px-4 py-3 viz-status">{status}</div>}
      {footer && <div className="border-t border-white/[0.06] px-4 py-2.5">{footer}</div>}
    </section>
  );
}

export function VizHint({ children }: { children: ReactNode }) {
  return (
    <div className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-mist-500">
      <MousePointerClick size={11} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
