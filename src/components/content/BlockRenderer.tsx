import type { Block } from '../../data/types';
import { AlertTriangle, KeyRound, Sparkles } from 'lucide-react';
import { CodeBlock } from '../ui/CodeBlock';
import { InlineText } from '../ui/InlineText';

const noteMeta = {
  key: {
    icon: KeyRound,
    label: '关键直觉',
    className: 'callout-key',
    color: 'text-mint',
  },
  tip: {
    icon: Sparkles,
    label: '小技巧',
    className: 'callout-tip',
    color: 'text-sky',
  },
  warn: {
    icon: AlertTriangle,
    label: '别踩坑',
    className: 'callout-warn',
    color: 'text-amber',
  },
};

function renderList(items: string[], ordered?: boolean) {
  if (ordered) {
    return (
      <ol className="study-list study-list-ordered">
        {items.map((item, i) => (
          <li key={i}>
            <InlineText text={item} />
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className="study-list">
      {items.map((item, i) => (
        <li key={i}>
          <InlineText text={item} />
        </li>
      ))}
    </ul>
  );
}

export function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case 'h':
      return (
        <h3 className="study-h3">
          <InlineText text={block.text} />
        </h3>
      );
    case 'p':
      return (
        <p className="study-p">
          <InlineText text={block.text} />
        </p>
      );
    case 'list':
      return renderList(block.items, block.ordered);
    case 'code':
      return <CodeBlock code={block.code} caption={block.caption ?? 'python'} />;
    case 'note': {
      const meta = noteMeta[block.tone];
      const Icon = meta.icon;
      return (
        <div className={`callout ${meta.className}`}>
          <Icon size={16} className={`mt-0.5 shrink-0 ${meta.color}`} aria-hidden="true" />
          <div>
            <div className={`mb-1 font-mono text-[10px] uppercase tracking-[0.14em] ${meta.color}`}>
              {block.title ?? meta.label}
            </div>
            <p className="text-[13px] leading-[1.8] text-mist-300">
              <InlineText text={block.text} />
            </p>
          </div>
        </div>
      );
    }
    case 'table':
      return (
        <div className="overflow-x-auto">
          <table className="study-table">
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'steps':
      return (
        <ol className="space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] font-mono text-[10px] text-mint">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <div className="text-[13.5px] font-medium text-mist-100">{item.title}</div>
                <p className="mt-1 text-[13px] leading-[1.75] text-mist-400">
                  <InlineText text={item.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    default:
      return null;
  }
}
