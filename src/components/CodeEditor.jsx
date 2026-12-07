import React, { useEffect, useRef } from 'react';
import { EditorState, Compartment } from '@codemirror/state';
import { EditorView, keymap } from '@codemirror/view';
import { basicSetup } from 'codemirror';
import { indentWithTab } from '@codemirror/commands';
import { cpp } from '@codemirror/lang-cpp';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { oneDark } from '@codemirror/theme-one-dark';

function getLangExt(language) {
  if (language === 'python3') return python();
  if (language === 'java') return java();
  return cpp();
}

export default function CodeEditor({
  value,
  onChange,
  language = 'cpp17',
  darkMode = false,
  fontSize = 14,
  onRunShortcut,
  onSubmitShortcut,
  readOnly = false,
}) {
  const hostRef = useRef(null);
  const viewRef = useRef(null);
  const langComp = useRef(new Compartment());
  const themeComp = useRef(new Compartment());
  const fontComp = useRef(new Compartment());
  const callbacksRef = useRef({ onChange, onRunShortcut, onSubmitShortcut });
  callbacksRef.current = { onChange, onRunShortcut, onSubmitShortcut };

  useEffect(() => {
    if (!hostRef.current) return;

    const customKeys = keymap.of([
      indentWithTab,
      {
        key: 'Mod-Enter',
        run: () => {
          callbacksRef.current.onRunShortcut?.();
          return true;
        },
      },
      {
        key: 'Mod-Shift-Enter',
        run: () => {
          callbacksRef.current.onSubmitShortcut?.();
          return true;
        },
      },
    ]);

    const state = EditorState.create({
      doc: value || '',
      extensions: [
        basicSetup,
        customKeys,
        langComp.current.of(getLangExt(language)),
        themeComp.current.of(darkMode ? oneDark : []),
        fontComp.current.of(
          EditorView.theme({
            '&': { fontSize: `${fontSize}px` },
            '.cm-scroller': { fontFamily: 'var(--font-mono)' },
          })
        ),
        EditorState.readOnly.of(readOnly),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            callbacksRef.current.onChange?.(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({ state, parent: hostRef.current });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [readOnly]);

  // Sync external value changes (e.g. switching problems or loading file/template)
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (value !== current) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value || '' },
      });
    }
  }, [value]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: langComp.current.reconfigure(getLangExt(language)),
    });
  }, [language]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: themeComp.current.reconfigure(darkMode ? oneDark : []),
    });
  }, [darkMode]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: fontComp.current.reconfigure(
        EditorView.theme({
          '&': { fontSize: `${fontSize}px` },
          '.cm-scroller': { fontFamily: 'var(--font-mono)' },
        })
      ),
    });
  }, [fontSize]);

  return <div className="cm-host" ref={hostRef} />;
}
