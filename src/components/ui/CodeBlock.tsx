import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { tokenizePython } from '../../lib/highlight';
import { cn } from '../../lib/utils';

interface CodeBlockProps {
  code: string;
  caption?: string;
  className?: string;
  compact?: boolean;
  showCopy?: boolean;
}

export function CodeBlock({
  code,
  caption = 'python',
  className,
  compact = false,
  showCopy = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const tokens = tokenizePython(code.replace(/\s+$/, ''));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={cn('code-shell group', className)}>
      <div className="code-head">
        <div className="code-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <Terminal size={12} className="text-mist-500" aria-hidden="true" />
        <span className="font-mono text-[10px] tracking-wide text-mist-500">{caption}</span>
        {showCopy && (
          <button
            type="button"
            onClick={copy}
            className="ml-auto flex h-6 items-center gap-1.5 rounded-md px-2 font-mono text-[10px] text-mist-500 opacity-0 transition-all hover:bg-white/5 hover:text-mist-200 group-hover:opacity-100 focus-visible:opacity-100"
            aria-label="复制代码"
          >
            {copied ? <Check size={11} /> : <Copy size={11} />}
            {copied ? '已复制' : '复制'}
          </button>
        )}
      </div>
      <pre className={cn('code-body', compact && 'py-3 text-[11.5px] leading-[1.7]')}>
        <code>
          {tokens.map((token, index) =>
            token.cls ? (
              <span key={index} className={token.cls}>
                {token.text}
              </span>
            ) : (
              <span key={index}>{token.text}</span>
            ),
          )}
        </code>
      </pre>
    </div>
  );
}
