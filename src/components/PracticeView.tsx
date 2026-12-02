import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Trophy,
  RotateCcw,
  Code2,
} from 'lucide-react';
import { PRACTICE_EXERCISES, QUIZ_QUESTIONS } from '../data/practice';
import type { PythonRunResult } from '../types';
import { PythonWorkbench } from './PythonWorkbench';

interface PracticeViewProps {
  solvedExercises: string[];
  onSolveExercise: (exerciseId: string) => void;
}

export function PracticeView({ solvedExercises, onSolveExercise }: PracticeViewProps) {
  const [tab, setTab] = useState<'quizzes' | 'exercises'>('quizzes');
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [activeExerciseIdx, setActiveExerciseIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [exerciseFeedback, setExerciseFeedback] = useState<{ passed: boolean; feedback: string } | null>(null);

  const topics = useMemo(() => {
    return ['All', ...Array.from(new Set(QUIZ_QUESTIONS.map((q) => q.topic)))];
  }, []);

  const visibleQuestions = useMemo(() => {
    if (topicFilter === 'All') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.topic === topicFilter);
  }, [topicFilter]);

  const quizStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of QUIZ_QUESTIONS) {
      if (selectedAnswers[q.id] !== undefined) {
        answered += 1;
        if (selectedAnswers[q.id] === q.correctIndex) correct += 1;
      }
    }
    return { answered, correct, total: QUIZ_QUESTIONS.length };
  }, [selectedAnswers]);

  const activeExercise = PRACTICE_EXERCISES[activeExerciseIdx];

  const handleExerciseRun = (result: PythonRunResult, code: string) => {
    const verdict = activeExercise.validate({
      stdout: result.stdout,
      code,
      hasError: result.hasError,
    });
    setExerciseFeedback(verdict);
    if (verdict.passed) {
      onSolveExercise(activeExercise.id);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <section className="panel hero-card" style={{ background: 'rgba(255, 255, 255, 0.94)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 10px',
              borderRadius: 999,
              background: 'var(--accent-marigold-soft)',
              color: '#8A5600',
              fontSize: '0.8rem',
              fontWeight: 700,
              width: 'fit-content',
            }}
          >
            <Trophy size={14} />
            <span>Quizzes &amp; Extra Exercises</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', fontWeight: 800 }}>
            Test your instincts without any pressure
          </h1>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Quick multiple-choice checks and playful mini-projects to help Python concepts click naturally. Every answer explains the “why” right away.
          </p>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <div className="progress-chip tabular">
              <span className="progress-dot" style={{ background: 'var(--accent-cobalt)' }} />
              <span>
                Quiz: {quizStats.correct}/{quizStats.total} right
              </span>
            </div>
            <div className="progress-chip tabular">
              <span className="progress-dot" />
              <span>
                Exercises: {solvedExercises.length}/{PRACTICE_EXERCISES.length} solved
              </span>
            </div>
          </div>

          {/* Mode Switcher */}
          <div
            style={{
              marginTop: 6,
              display: 'inline-grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 6,
              padding: 5,
              borderRadius: 12,
              background: 'var(--bg-mint)',
              border: '1px solid var(--border-subtle)',
              width: '100%',
              maxWidth: '430px',
            }}
          >
            <button
              type="button"
              onClick={() => setTab('quizzes')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                padding: '9px 10px',
                borderRadius: 9,
                fontSize: '0.86rem',
                fontWeight: 700,
                background: tab === 'quizzes' ? '#FFFFFF' : 'transparent',
                color: tab === 'quizzes' ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                boxShadow: tab === 'quizzes' ? '0 1px 4px rgba(22,38,32,0.08)' : 'none',
              }}
            >
              <HelpCircle size={15} />
              <span>Quizzes ({QUIZ_QUESTIONS.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('exercises')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                padding: '9px 10px',
                borderRadius: 9,
                fontSize: '0.86rem',
                fontWeight: 700,
                background: tab === 'exercises' ? '#FFFFFF' : 'transparent',
                color: tab === 'exercises' ? 'var(--accent-cobalt)' : 'var(--ink-secondary)',
                boxShadow: tab === 'exercises' ? '0 1px 4px rgba(22,38,32,0.08)' : 'none',
              }}
            >
              <Code2 size={15} />
              <span>Exercises ({PRACTICE_EXERCISES.length})</span>
            </button>
          </div>
        </div>

        {/* Cute Practice Garden Illustration */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg width="230" height="190" viewBox="0 0 230 190" fill="none" role="img" aria-label="Stepping stone garden with cheerful sprout">
            <rect x="14" y="18" width="202" height="156" rx="22" fill="#EEF4F0" />
            <ellipse cx="115" cy="144" rx="74" ry="18" fill="#D4E8DC" />
            <ellipse cx="64" cy="140" rx="22" ry="9" fill="#FFFFFF" stroke="#C5D1CA" strokeWidth="2" />
            <ellipse cx="115" cy="134" rx="24" ry="10" fill="#FFFFFF" stroke="#C5D1CA" strokeWidth="2" />
            <ellipse cx="166" cy="142" rx="20" ry="8" fill="#FFFFFF" stroke="#C5D1CA" strokeWidth="2" />
            <path d="M115 130V86" stroke="#1B7A4B" strokeWidth="5" strokeLinecap="round" />
            <path d="M115 104C94 102 82 88 84 74C100 72 113 84 115 104Z" fill="#7BC49B" stroke="#162620" strokeWidth="2" />
            <path d="M115 96C136 94 148 80 146 66C130 64 117 76 115 96Z" fill="#9ED8B7" stroke="#162620" strokeWidth="2" />
            <circle cx="115" cy="70" r="14" fill="#E59A1A" stroke="#162620" strokeWidth="2" />
            <circle cx="110" cy="68" r="2" fill="#162620" />
            <circle cx="120" cy="68" r="2" fill="#162620" />
            <path d="M110 73C112.5 76 117.5 76 120 73" stroke="#162620" strokeWidth="2" strokeLinecap="round" />
            <path d="M52 52L55 44L58 52L66 55L58 58L55 66L52 58L44 55L52 52Z" fill="#2457D6" fillOpacity="0.8" />
            <circle cx="176" cy="54" r="7" fill="#F29AA0" />
            <circle cx="164" cy="96" r="5" fill="#E59A1A" fillOpacity="0.7" />
          </svg>
        </div>
      </section>

      {tab === 'quizzes' ? (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Topic Filter & Reset */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {topics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setTopicFilter(topic)}
                  style={{
                    padding: '6px 13px',
                    borderRadius: 999,
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    background: topicFilter === topic ? 'var(--accent-cobalt)' : '#FFFFFF',
                    color: topicFilter === topic ? '#FFFFFF' : 'var(--ink-secondary)',
                    border: topicFilter === topic ? '1px solid var(--accent-cobalt)' : '1px solid var(--border-subtle)',
                  }}
                >
                  {topic}
                </button>
              ))}
            </div>
            {quizStats.answered > 0 && (
              <button
                type="button"
                className="btn-subtle"
                onClick={() => setSelectedAnswers({})}
              >
                <RotateCcw size={14} />
                <span>Clear quiz answers</span>
              </button>
            )}
          </div>

          {/* Quiz Cards */}
          <div className="two-col-grid">
            {visibleQuestions.map((q, index) => {
              const picked = selectedAnswers[q.id];
              const hasAnswered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;

              return (
                <article
                  key={q.id}
                  className="panel"
                  style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        padding: '3px 9px',
                        borderRadius: 999,
                        background: 'var(--bg-mint)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {q.topic}
                    </span>
                    <span className="tabular" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                      Q{index + 1}
                    </span>
                  </div>

                  <h2 style={{ fontSize: '1.02rem', fontWeight: 700 }}>{q.question}</h2>

                  {q.codeSnippet && (
                    <pre
                      style={{
                        margin: 0,
                        padding: '10px 12px',
                        borderRadius: 10,
                        background: '#1D242B',
                        color: '#E8EFF5',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.82rem',
                        overflowX: 'auto',
                      }}
                    >
                      {q.codeSnippet}
                    </pre>
                  )}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {q.options.map((opt, optIdx) => {
                      const isThisPicked = picked === optIdx;
                      const isThisCorrect = optIdx === q.correctIndex;

                      let bg = '#FAFBF9';
                      let border = '1px solid var(--border-subtle)';
                      let color = 'var(--ink-primary)';

                      if (hasAnswered) {
                        if (isThisCorrect) {
                          bg = 'var(--accent-emerald-soft)';
                          border = '1.5px solid var(--accent-emerald)';
                          color = '#125433';
                        } else if (isThisPicked) {
                          bg = 'var(--accent-marigold-soft)';
                          border = '1.5px solid var(--accent-marigold)';
                          color = '#7C4D00';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={!hasAnswered ? 'interactive-row' : ''}
                          style={{
                            textAlign: 'left',
                            padding: '10px 12px',
                            borderRadius: '10px',
                            background: bg,
                            border,
                            color,
                            fontSize: '0.88rem',
                            fontWeight: isThisPicked || (hasAnswered && isThisCorrect) ? 700 : 500,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <span
                            className="tabular"
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: '50%',
                              background: '#FFFFFF',
                              border: '1px solid var(--border-strong)',
                              display: 'grid',
                              placeItems: 'center',
                              fontSize: '0.74rem',
                              flexShrink: 0,
                            }}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <div
                      style={{
                        padding: '10px 12px',
                        borderRadius: '10px',
                        background: isCorrect ? 'var(--accent-emerald-soft)' : 'var(--accent-marigold-soft)',
                        fontSize: '0.85rem',
                        color: 'var(--ink-primary)',
                        display: 'flex',
                        gap: 8,
                        alignItems: 'flex-start',
                      }}
                    >
                      {isCorrect ? (
                        <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: 2 }} />
                      ) : (
                        <Sparkles size={16} style={{ color: 'var(--accent-marigold)', flexShrink: 0, marginTop: 2 }} />
                      )}
                      <div>
                        <strong>{isCorrect ? 'Spot on! ' : 'Good try — '}</strong>
                        {q.explanation}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Exercise Selector */}
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: 4 }}>
            {PRACTICE_EXERCISES.map((ex, idx) => {
              const active = idx === activeExerciseIdx;
              const solved = solvedExercises.includes(ex.id);
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    setActiveExerciseIdx(idx);
                    setShowHint(false);
                    setExerciseFeedback(null);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 7,
                    padding: '9px 14px',
                    borderRadius: 12,
                    border: active ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-subtle)',
                    background: active ? 'var(--accent-cobalt-soft)' : '#FFFFFF',
                    color: active ? 'var(--accent-cobalt)' : 'var(--ink-primary)',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {solved && <CheckCircle2 size={15} style={{ color: 'var(--accent-emerald)' }} />}
                  <span>{ex.title}</span>
                </button>
              );
            })}
          </div>

          <div className="learn-layout">
            <div className="panel" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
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
                  {activeExercise.level} · {activeExercise.topic}
                </span>
                <button type="button" className="btn-subtle" onClick={() => setShowHint((h) => !h)}>
                  <Lightbulb size={14} />
                  <span>{showHint ? 'Hide hint' : 'Show hint'}</span>
                </button>
              </div>

              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{activeExercise.title}</h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>{activeExercise.story}</p>

              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 12,
                  background: '#FAFBF9',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.94rem',
                  fontWeight: 600,
                }}
              >
                {activeExercise.prompt}
              </div>

              {showHint && (
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: 'var(--accent-marigold-soft)',
                    border: '1px solid #F2D79B',
                    fontSize: '0.88rem',
                  }}
                >
                  <strong>Hint:</strong> {activeExercise.hint}
                </div>
              )}
            </div>

            <div className="sticky-workbench">
              <PythonWorkbench
                title={activeExercise.title}
                subtitle={`Goal: ${activeExercise.expectedDescription}`}
                initialCode={activeExercise.starterCode}
                resetKey={activeExercise.id}
                onRunComplete={handleExerciseRun}
                validationBadge={exerciseFeedback}
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
