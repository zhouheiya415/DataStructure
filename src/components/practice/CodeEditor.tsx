import { useEffect, useRef } from 'react';
import { basicSetup } from 'codemirror';
import { EditorState, Prec } from '@codemirror/state';
import { EditorView, keymap } from '@codemirror/view';
import { insertNewlineAndIndent } from '@codemirror/commands';
import {
  HighlightStyle,
  indentOnInput,
  indentUnit,
  syntaxHighlighting,
} from '@codemirror/language';
import { python } from '@codemirror/lang-python';
import { tags } from '@lezer/highlight';

const highlightStyle = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.moduleKeyword], color: '#c3a6ff' },
  { tag: [tags.string, tags.special(tags.string)], color: '#74f2c0' },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: '#526170', fontStyle: 'italic' },
  { tag: [tags.number, tags.bool, tags.null], color: '#ffcf7a' },
  {
    tag: [tags.function(tags.variableName), tags.definition(tags.function(tags.variableName))],
    color: '#8ab8ff',
  },
  { tag: [tags.className, tags.typeName], color: '#8ab8ff' },
  { tag: tags.meta, color: '#ff9a9a' },
  { tag: tags.operator, color: '#7f8fa0' },
  { tag: tags.variableName, color: '#dbe7f3' },
  { tag: tags.propertyName, color: '#a9d6ff' },
  { tag: tags.punctuation, color: '#7f8fa0' },
  { tag: tags.bracket, color: '#8798aa' },
  { tag: tags.invalid, color: '#ff9a9a' },
]);

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  onRun?: () => void;
  onTest?: () => void;
  ariaLabel?: string;
}

export function CodeEditor({ value, onChange, onRun, onTest, ariaLabel }: CodeEditorProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const callbacksRef = useRef({ onChange, onRun, onTest });

  callbacksRef.current = { onChange, onRun, onTest };

  useEffect(() => {
    if (!hostRef.current) return;

    const view = new EditorView({
      parent: hostRef.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          basicSetup,
          python(),
          indentUnit.of('    '),
          indentOnInput(),
          EditorView.lineWrapping,
          EditorView.contentAttributes.of({
            'aria-label': ariaLabel ?? 'Python 代码编辑器',
            spellcheck: 'false',
            autocapitalize: 'off',
            autocorrect: 'off',
          }),
          syntaxHighlighting(highlightStyle),
          Prec.highest(
            keymap.of([
              {
                key: 'Enter',
                run: insertNewlineAndIndent,
              },
              {
                key: 'Mod-Enter',
                preventDefault: true,
                run: () => {
                  callbacksRef.current.onRun?.();
                  return true;
                },
              },
              {
                key: 'Mod-Shift-Enter',
                preventDefault: true,
                run: () => {
                  callbacksRef.current.onTest?.();
                  return true;
                },
              },
            ]),
          ),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              callbacksRef.current.onChange(update.state.doc.toString());
            }
          }),
        ],
      }),
    });

    viewRef.current = view;
    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // The editor is intentionally created once. External value updates are synced below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== value) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value },
      });
    }
  }, [value]);

  return <div ref={hostRef} className="editor-host" />;
}
