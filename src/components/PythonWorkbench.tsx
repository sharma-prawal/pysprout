import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CodeMirror, { type ReactCodeMirrorRef } from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { Play, RotateCcw, Download, Sparkles, AlertCircle, Terminal, CheckCircle2 } from 'lucide-react';
import { runPythonCode, subscribeEngineStatus } from '../lib/pythonRunner';
import type { PythonRunResult } from '../types';

interface PythonWorkbenchProps {
  title: string;
  subtitle?: string;
  initialCode: string;
  /** Changing this key resets editor code to initialCode cleanly */
  resetKey: string;
  filename?: string;
  presetInputs?: string[];
  allowDownload?: boolean;
  minHeight?: string;
  onRunComplete?: (result: PythonRunResult, currentCode: string) => void;
  validationBadge?: { passed: boolean; feedback: string } | null;
}

const MOBILE_SNIPPETS = [
  { label: '4 spaces', insert: '    ' },
  { label: ':', insert: ':' },
  { label: '()', insert: '()' },
  { label: '""', insert: '""' },
  { label: 'f""', insert: 'f""' },
  { label: '=', insert: ' = ' },
  { label: '#', insert: '# ' },
];

export function PythonWorkbench({
  title,
  subtitle,
  initialCode,
  resetKey,
  filename = 'my_script.py',
  presetInputs,
  allowDownload = false,
  minHeight = '210px',
  onRunComplete,
  validationBadge,
}: PythonWorkbenchProps) {
  const [code, setCode] = useState(initialCode);
  const [running, setRunning] = useState(false);
  const [engineStatus, setEngineStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [result, setResult] = useState<PythonRunResult | null>(null);
  const [customInputsText, setCustomInputsText] = useState((presetInputs ?? []).join(', '));
  const [showRawTraceback, setShowRawTraceback] = useState(false);
  const editorRef = useRef<ReactCodeMirrorRef>(null);

  useEffect(() => {
    setCode(initialCode);
    setResult(null);
    setShowRawTraceback(false);
    setCustomInputsText((presetInputs ?? []).join(', '));
  }, [resetKey, initialCode, presetInputs]);

  useEffect(() => {
    return subscribeEngineStatus(setEngineStatus);
  }, []);

  const usesInput = useMemo(() => /\binput\s*\(/.test(code), [code]);

  const handleRun = useCallback(async () => {
    setRunning(true);
    setShowRawTraceback(false);
    const parsedInputs = customInputsText
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const runResult = await runPythonCode(code, {
      presetInputs: parsedInputs.length > 0 ? parsedInputs : undefined,
    });
    setResult(runResult);
    setRunning(false);
    onRunComplete?.(runResult, code);
  }, [code, customInputsText, onRunComplete]);

  const handleReset = () => {
    setCode(initialCode);
    setResult(null);
    setShowRawTraceback(false);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/x-python;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const insertSnippet = (snippet: string) => {
    const view = editorRef.current?.view;
    if (!view) {
      setCode((prev) => prev + snippet);
      return;
    }
    const { from, to } = view.state.selection.main;
    view.dispatch({
      changes: { from, to, insert: snippet },
      selection: {
        anchor:
          snippet === '()' || snippet === '""'
            ? from + 1
            : snippet === 'f""'
              ? from + 2
              : from + snippet.length,
      },
    });
    view.focus();
  };

  return (
    <div className="panel" style={{ overflow: 'hidden' }}>
      {/* Workbench Header */}
      <div
        style={{
          padding: '12px 16px',
          background: '#F5F7F5',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--ink-primary)' }}>{title}</div>
          {subtitle && (
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginTop: 2 }}>{subtitle}</div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {allowDownload && (
            <button type="button" className="btn-subtle" onClick={handleDownload} title="Download as .py file">
              <Download size={15} />
              <span>Save .py</span>
            </button>
          )}
          <button type="button" className="btn-subtle" onClick={handleReset} title="Reset starter code">
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>
          <button type="button" className="btn-primary" onClick={handleRun} disabled={running}>
            <Play size={15} fill="currentColor" />
            <span>
              {running
                ? engineStatus === 'loading'
                  ? 'Starting Python…'
                  : 'Running…'
                : 'Run Code'}
            </span>
          </button>
        </div>
      </div>

      {/* Optional Sample Input Bar when code uses input() */}
      {usesInput && (
        <div
          style={{
            padding: '10px 16px',
            background: 'var(--accent-marigold-soft)',
            borderBottom: '1px solid #F3DFB6',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#8A5600' }}>
            Answers for <code>input()</code> (optional, comma-separated):
          </span>
          <input
            type="text"
            className="text-input"
            value={customInputsText}
            onChange={(e) => setCustomInputsText(e.target.value)}
            placeholder="Leave empty to type in a popup, or enter e.g. cozy"
            style={{ flex: '1 1 200px', padding: '6px 10px', fontSize: '0.86rem' }}
          />
        </div>
      )}

      {/* Code Editor */}
      <div
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault();
            void handleRun();
          }
        }}
      >
        <CodeMirror
          ref={editorRef}
          value={code}
          minHeight={minHeight}
          maxHeight="420px"
          theme={oneDark}
          extensions={[python()]}
          onChange={(val) => setCode(val)}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLine: true,
            autocompletion: false,
            foldGutter: false,
          }}
        />
      </div>

      {/* Quick Symbol Toolbar (especially helpful on phones/tablets) */}
      <div
        style={{
          padding: '8px 12px',
          background: '#161C22',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          overflowX: 'auto',
        }}
      >
        <span style={{ fontSize: '0.72rem', color: '#8C99A6', marginRight: 4, whiteSpace: 'nowrap' }}>
          Quick keys:
        </span>
        {MOBILE_SNIPPETS.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => insertSnippet(s.insert)}
            style={{
              padding: '4px 10px',
              borderRadius: '6px',
              background: '#27313B',
              color: '#E7EEF5',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              whiteSpace: 'nowrap',
            }}
          >
            {s.label}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: '0.72rem', color: '#8C99A6', whiteSpace: 'nowrap' }}>
          Tip: ⌘/Ctrl + Enter runs
        </span>
      </div>

      {/* Output Console */}
      <div style={{ padding: '14px 16px', background: '#FAFBF9', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--ink-secondary)',
            }}
          >
            <Terminal size={14} />
            Output
          </span>
          {result && (
            <span className="tabular" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
              Ran in {result.durationMs} ms
            </span>
          )}
        </div>

        {!result && (
          <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', padding: '6px 0' }}>
            Press <strong>Run Code</strong> to see what Python prints here.
          </div>
        )}

        {result && !result.hasError && (
          <pre
            style={{
              margin: 0,
              padding: '12px 14px',
              borderRadius: '10px',
              background: '#FFFFFF',
              border: '1px solid var(--border-subtle)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              lineHeight: 1.5,
              color: 'var(--ink-primary)',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {result.stdout.trim().length > 0
              ? result.stdout
              : '(Python finished quietly with no printed output — try adding print(...).)'}
          </pre>
        )}

        {result && result.hasError && result.friendlyError && (
          <div
            style={{
              padding: '14px 16px',
              borderRadius: '12px',
              background: 'var(--accent-coral-soft)',
              border: '1px solid #F2C4C8',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-coral)' }}>
              <AlertCircle size={18} />
              <strong style={{ fontSize: '0.95rem' }}>
                {result.friendlyError.headline}
                {result.friendlyError.lineNumber ? ` (Line ${result.friendlyError.lineNumber})` : ''}
              </strong>
            </div>

            {result.friendlyError.lineContent !== null && (
              <pre
                style={{
                  margin: 0,
                  padding: '8px 10px',
                  borderRadius: '8px',
                  background: '#FFFFFF',
                  border: '1px solid #F0D2D5',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.84rem',
                  color: 'var(--ink-primary)',
                  overflowX: 'auto',
                }}
              >
                {result.friendlyError.lineNumber}: {result.friendlyError.lineContent}
              </pre>
            )}

            <p style={{ fontSize: '0.88rem', color: 'var(--ink-primary)' }}>
              <strong>What happened:</strong> {result.friendlyError.plainEnglish}
            </p>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-primary)' }}>
              <strong>How to fix it:</strong> {result.friendlyError.howToFix}
            </p>

            <div>
              <button
                type="button"
                onClick={() => setShowRawTraceback((v) => !v)}
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--accent-coral)',
                }}
              >
                {showRawTraceback ? 'Hide original Python error' : 'Peek at original Python error'}
              </button>
              {showRawTraceback && (
                <pre
                  style={{
                    marginTop: 8,
                    marginBottom: 0,
                    padding: '10px',
                    borderRadius: '8px',
                    background: '#1D242B',
                    color: '#F6CED2',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    overflowX: 'auto',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {result.friendlyError.rawTraceback}
                </pre>
              )}
            </div>
          </div>
        )}

        {/* Challenge feedback banner */}
        {validationBadge && (
          <div
            style={{
              marginTop: 12,
              padding: '12px 14px',
              borderRadius: '10px',
              background: validationBadge.passed ? 'var(--accent-emerald-soft)' : 'var(--accent-marigold-soft)',
              border: validationBadge.passed ? '1px solid #B6DFC8' : '1px solid #F2D79B',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
            }}
          >
            {validationBadge.passed ? (
              <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <Sparkles size={18} style={{ color: 'var(--accent-marigold)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.88rem', color: 'var(--ink-primary)' }}>
              <strong>{validationBadge.passed ? 'Challenge complete! ' : 'Keep going: '}</strong>
              {validationBadge.feedback}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
