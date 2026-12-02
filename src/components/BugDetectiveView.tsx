import { useMemo, useState } from 'react';
import { Bug, Search, Lightbulb, CheckCircle2, Compass, Sparkles } from 'lucide-react';
import {
  BUG_CASES,
  ERROR_DICTIONARY,
  RESEARCH_STEPS,
  TRACEBACK_ANATOMY,
} from '../data/debugging';
import type { PythonRunResult } from '../types';
import { PythonWorkbench } from './PythonWorkbench';

export function BugDetectiveView() {
  const [selectedPartId, setSelectedPartId] = useState(TRACEBACK_ANATOMY[3].id);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [solvedCases, setSolvedCases] = useState<string[]>([]);
  const [caseFeedback, setCaseFeedback] = useState<{ passed: boolean; feedback: string } | null>(null);
  const [showCaseHint, setShowCaseHint] = useState(false);
  const [errorSearch, setErrorSearch] = useState('');
  const [rawPaste, setRawPaste] = useState(
    'File "/Users/maya/Desktop/my_project/budget.py", line 12\nTypeError: can only concatenate str (not "int") to str'
  );

  const activePart = TRACEBACK_ANATOMY.find((p) => p.id === selectedPartId) ?? TRACEBACK_ANATOMY[0];
  const activeCase = BUG_CASES[activeCaseIdx];

  const filteredErrors = useMemo(() => {
    const q = errorSearch.trim().toLowerCase();
    if (!q) return ERROR_DICTIONARY;
    return ERROR_DICTIONARY.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.nickname.toLowerCase().includes(q) ||
        e.plainEnglish.toLowerCase().includes(q)
    );
  }, [errorSearch]);

  const cleanedSearchQuery = useMemo(() => {
    const lines = rawPaste
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const lastMeaningful = lines[lines.length - 1] ?? '';
    const cleaned = lastMeaningful
      .replace(/File\s+"[^"]+",?/gi, '')
      .replace(/line\s+\d+/gi, '')
      .replace(/['"][^'"]*\/[^'"]*['"]/g, '')
      .trim();
    return cleaned ? `python ${cleaned}` : 'python TypeError';
  }, [rawPaste]);

  const handleBugRun = (result: PythonRunResult, code: string) => {
    const verdict = activeCase.validate({
      stdout: result.stdout,
      code,
      hasError: result.hasError,
    });
    setCaseFeedback(verdict);
    if (verdict.passed && !solvedCases.includes(activeCase.id)) {
      setSolvedCases((prev) => [...prev, activeCase.id]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Friendly Hero */}
      <section className="panel hero-card" style={{ background: '#FFFFFF' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 10px',
              borderRadius: 999,
              background: 'var(--accent-coral-soft)',
              color: 'var(--accent-coral)',
              fontSize: '0.8rem',
              fontWeight: 700,
              width: 'fit-content',
            }}
          >
            <Bug size={14} />
            <span>Bug Detective Lab</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', fontWeight: 800 }}>
            Errors aren’t failures — they’re helpful clues.
          </h1>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Even senior engineers see Python error messages dozens of times a day. Here you’ll learn how to read an error calmly from bottom to top, fix 5 realistic beginner bugs, and research any issue without feeling stuck.
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img
            src="/assets/bug-detective.png"
            alt="Friendly ladybird beetle with a magnifying glass and puzzle notebook"
            style={{ width: '100%', maxWidth: 250, borderRadius: 14, objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* Part 1: Interactive Traceback Anatomy */}
      <section className="panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>1. How to Read an Error Message (Tap Any Line)</h2>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', marginTop: 4 }}>
            Most beginners read errors from top to bottom and panic. Secret trick: always read the <strong>bottom line first</strong>!
          </p>
        </div>

        <div className="two-col-grid" style={{ alignItems: 'start' }}>
          <div
            style={{
              background: '#1D242B',
              borderRadius: '14px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            {TRACEBACK_ANATOMY.map((part) => {
              const active = part.id === selectedPartId;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPartId(part.id)}
                  style={{
                    textAlign: 'left',
                    padding: '9px 12px',
                    borderRadius: '8px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    background: active ? 'rgba(36, 87, 214, 0.35)' : 'rgba(255, 255, 255, 0.04)',
                    border: active ? '1px solid #6E9BFF' : '1px solid transparent',
                    color: part.id === 'bottom' ? '#FFB4BA' : '#E7EEF5',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {part.codeLine}
                </button>
              );
            })}
          </div>

          <div
            style={{
              padding: '18px 20px',
              borderRadius: '14px',
              background: 'var(--bg-mint)',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-cobalt)' }}>
              {activePart.label}
            </span>
            <p style={{ fontSize: '0.94rem', color: 'var(--ink-primary)' }}>{activePart.explanation}</p>
          </div>
        </div>
      </section>

      {/* Part 2: Interactive Bug Hunt Challenges */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>2. Practice Fixing Real Bugs</h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
              Run the broken code first to read the clue, fix it, then run again to close the case.
            </p>
          </div>
          <span className="progress-chip tabular">
            <span className="progress-dot" />
            Solved {solvedCases.length} of {BUG_CASES.length}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: 4 }}>
          {BUG_CASES.map((bc, idx) => {
            const active = idx === activeCaseIdx;
            const solved = solvedCases.includes(bc.id);
            return (
              <button
                key={bc.id}
                type="button"
                onClick={() => {
                  setActiveCaseIdx(idx);
                  setCaseFeedback(null);
                  setShowCaseHint(false);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 14px',
                  borderRadius: 12,
                  border: active ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-subtle)',
                  background: active ? 'var(--accent-cobalt-soft)' : '#FFFFFF',
                  color: active ? 'var(--accent-cobalt)' : 'var(--ink-primary)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                }}
              >
                {solved && <CheckCircle2 size={15} style={{ color: 'var(--accent-emerald)' }} />}
                <span>{bc.title}</span>
              </button>
            );
          })}
        </div>

        <div className="learn-layout">
          <div className="panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: 999,
                  background: 'var(--bg-mint)',
                  color: 'var(--ink-secondary)',
                }}
              >
                {activeCase.difficulty}
              </span>
              <button type="button" className="btn-subtle" onClick={() => setShowCaseHint((v) => !v)}>
                <Lightbulb size={14} />
                <span>{showCaseHint ? 'Hide hint' : 'Show hint'}</span>
              </button>
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{activeCase.title}</h3>
            <p style={{ fontSize: '0.93rem', color: 'var(--ink-secondary)' }}>{activeCase.story}</p>
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 12,
                background: 'var(--bg-mint)',
                fontSize: '0.88rem',
              }}
            >
              <strong>Detective clue:</strong> {activeCase.clue}
            </div>
            {showCaseHint && (
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  background: 'var(--accent-marigold-soft)',
                  border: '1px solid #F2D79B',
                  fontSize: '0.88rem',
                }}
              >
                <strong>Hint:</strong> {activeCase.hint}
              </div>
            )}
          </div>

          <PythonWorkbench
            title="Bug Fix Workbench"
            subtitle="Run first to see the error, then repair the code"
            initialCode={activeCase.brokenCode}
            resetKey={activeCase.id}
            onRunComplete={handleBugRun}
            validationBadge={caseFeedback}
          />
        </div>
      </section>

      {/* Part 3: Common Error Decoder */}
      <section className="panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>3. Beginner Error Decoder</h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
              Search any Python error name (like <code>TypeError</code> or <code>list</code>) for an instant translation.
            </p>
          </div>
          <div style={{ position: 'relative', minWidth: 240, flex: '0 1 300px' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-muted)' }}
            />
            <input
              type="search"
              className="text-input"
              value={errorSearch}
              onChange={(e) => setErrorSearch(e.target.value)}
              placeholder="Search errors (e.g. NameError)…"
              style={{ paddingLeft: 36 }}
            />
          </div>
        </div>

        <div className="two-col-grid">
          {filteredErrors.map((err) => (
            <div
              key={err.name}
              style={{
                padding: '16px 18px',
                borderRadius: 14,
                border: '1px solid var(--border-subtle)',
                background: '#FAFBF9',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <code style={{ fontWeight: 700, fontSize: '0.95rem', background: 'var(--accent-coral-soft)', color: 'var(--accent-coral)' }}>
                  {err.name}
                </code>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-muted)' }}>{err.nickname}</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-primary)' }}>{err.plainEnglish}</p>
              <p style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
                <strong>Fix:</strong> {err.howToFix}
              </p>
              <div className="two-col-grid" style={{ gap: 8, marginTop: 4 }}>
                <pre style={{ margin: 0, padding: '8px 10px', borderRadius: 8, background: '#FFF5F6', border: '1px solid #F3D1D5', fontFamily: 'var(--font-mono)', fontSize: '0.74rem', overflowX: 'auto' }}>
                  {err.brokenSnippet}
                </pre>
                <pre style={{ margin: 0, padding: '8px 10px', borderRadius: 8, background: '#F1FAF5', border: '1px solid #BFE3CE', fontFamily: 'var(--font-mono)', fontSize: '0.74rem', overflowX: 'auto' }}>
                  {err.fixedSnippet}
                </pre>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Part 4: How to Research Any Issue */}
      <section className="panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Compass size={20} style={{ color: 'var(--accent-cobalt)' }} />
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>4. How to Research Any Python Problem Yourself</h2>
        </div>

        <div className="two-col-grid">
          {RESEARCH_STEPS.map((step) => (
            <div
              key={step.number}
              style={{
                padding: '14px 16px',
                borderRadius: 12,
                background: 'var(--bg-mint)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: 4 }}>
                <span className="tabular">{step.number}. </span>
                {step.title}
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>{step.body}</p>
            </div>
          ))}
        </div>

        {/* Interactive Search Query Cleaner */}
        <div
          style={{
            padding: '16px 18px',
            borderRadius: 14,
            background: '#FAFBF9',
            border: '1px solid var(--border-strong)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: '0.92rem' }}>
            <Sparkles size={16} style={{ color: 'var(--accent-cobalt)' }} />
            <span>Try the Search-Query Cleaner</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
            Paste a messy Python error below to see how to turn it into a clean web search (without your personal file paths):
          </p>
          <textarea
            rows={2}
            className="text-input"
            value={rawPaste}
            onChange={(e) => setRawPaste(e.target.value)}
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}
          />
          <div style={{ padding: '10px 12px', borderRadius: 10, background: '#FFFFFF', border: '1px solid var(--border-subtle)', fontSize: '0.88rem' }}>
            <span style={{ color: 'var(--ink-muted)' }}>Clean query to search: </span>
            <code style={{ fontWeight: 600 }}>{cleanedSearchQuery}</code>
          </div>
        </div>
      </section>
    </div>
  );
}
