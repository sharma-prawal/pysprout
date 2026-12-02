import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  BookOpen,
  Award,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import type { PythonRunResult } from '../types';
import { ConceptCinematic } from './ConceptCinematic';
import { ConceptToy } from './ConceptToy';
import { PythonWorkbench } from './PythonWorkbench';

interface LearnViewProps {
  completedIds: string[];
  onMarkCompleted: (lessonId: string) => void;
  onNavigateScripts: () => void;
  onNavigatePractice: () => void;
  onLessonContextChange?: (info: {
    lessonNumber: number;
    lessonTitle: string;
    exercisePrompt?: string;
    exerciseHint?: string;
  }) => void;
}

export function LearnView({
  completedIds,
  onMarkCompleted,
  onNavigateScripts,
  onNavigatePractice,
  onLessonContextChange,
}: LearnViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mode, setMode] = useState<'explore' | 'challenge'>('explore');
  const [visualMode, setVisualMode] = useState<'cinematic' | 'toy'>('cinematic');
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [solvedExerciseIds, setSolvedExerciseIds] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [challengeResult, setChallengeResult] = useState<{ passed: boolean; feedback: string } | null>(null);

  const lesson = LESSONS[activeIndex];
  const currentExercise = lesson.exercises[exerciseIdx] ?? lesson.exercises[0];
  const isCompleted = completedIds.includes(lesson.id);

  useEffect(() => {
    onLessonContextChange?.({
      lessonNumber: lesson.number,
      lessonTitle: lesson.title,
      exercisePrompt: currentExercise?.prompt,
      exerciseHint: currentExercise?.hint,
    });
  }, [lesson.number, lesson.title, currentExercise, onLessonContextChange]);

  const selectLesson = (idx: number) => {
    setActiveIndex(idx);
    setMode('explore');
    setExerciseIdx(0);
    setShowHint(false);
    setChallengeResult(null);
  };

  const selectExercise = (idx: number) => {
    setExerciseIdx(idx);
    setShowHint(false);
    setChallengeResult(null);
  };

  const handleChallengeRun = (result: PythonRunResult, code: string) => {
    if (mode !== 'challenge' || !currentExercise) return;
    const verdict = currentExercise.validate({
      stdout: result.stdout,
      code,
      hasError: result.hasError,
    });
    setChallengeResult(verdict);
    if (verdict.passed) {
      if (!solvedExerciseIds.includes(currentExercise.id)) {
        setSolvedExerciseIds((prev) => [...prev, currentExercise.id]);
      }
      onMarkCompleted(lesson.id);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Warm Welcome Hero (shown gently on top of Lesson 1) */}
      {activeIndex === 0 && (
        <section className="panel hero-card" style={{ background: '#FFFFFF' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'var(--bg-mint)',
                color: 'var(--accent-emerald)',
                fontSize: '0.8rem',
                fontWeight: 700,
                width: 'fit-content',
              }}
            >
              <Sparkles size={14} />
              <span>Zero prior coding needed</span>
            </div>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800 }}>
              Learn Python one calm step at a time.
            </h1>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '1rem' }}>
              No complicated setups or intimidating jargon. Play with visual examples, edit real Python right here in your browser, and practice with gentle quizzes and exercises.
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: 4 }}>
              <span className="btn-subtle" style={{ cursor: 'default' }}>
                7 bite-sized lessons
              </span>
              <button type="button" className="btn-subtle" onClick={onNavigatePractice}>
                14 quizzes &amp; extra exercises →
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img
              src="/assets/hero-sprout.png"
              alt="Cozy tabletop with a growing Python sprout, notebook, and cup of tea"
              style={{
                width: '100%',
                maxWidth: 290,
                borderRadius: 16,
                objectFit: 'cover',
              }}
            />
          </div>
        </section>
      )}

      {/* Horizontal Step Selector */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
        }}
        aria-label="Lesson path"
      >
        {LESSONS.map((item, idx) => {
          const active = idx === activeIndex;
          const done = completedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectLesson(idx)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '9px 14px',
                borderRadius: '12px',
                border: active ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-subtle)',
                background: active ? 'var(--accent-cobalt-soft)' : '#FFFFFF',
                color: active ? 'var(--accent-cobalt)' : 'var(--ink-primary)',
                fontSize: '0.86rem',
                fontWeight: active ? 700 : 600,
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {done ? (
                <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)' }} />
              ) : (
                <span
                  className="tabular"
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: active ? 'var(--accent-cobalt)' : 'var(--bg-mint)',
                    color: active ? '#FFFFFF' : 'var(--ink-secondary)',
                    fontSize: '0.74rem',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  {item.number}
                </span>
              )}
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split Studio */}
      <div className="learn-layout">
        {/* Left Column: Lesson Story & Concept Toy */}
        <article className="panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <span
              className="tabular"
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--accent-cobalt)',
                background: 'var(--accent-cobalt-soft)',
                padding: '4px 10px',
                borderRadius: 999,
              }}
            >
              Lesson {lesson.number} of {LESSONS.length} · {lesson.duration}
            </span>
            {isCompleted && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'var(--accent-emerald)',
                }}
              >
                <CheckCircle2 size={15} />
                Completed
              </span>
            )}
          </div>

          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{lesson.title}</h2>
            <p style={{ color: 'var(--ink-secondary)', marginTop: 6 }}>{lesson.subtitle}</p>
          </div>

          {/* Everyday Analogy */}
          <div
            style={{
              padding: '16px 18px',
              borderRadius: '14px',
              background: '#FAFBF9',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.94rem' }}>
              <BookOpen size={16} style={{ color: 'var(--accent-emerald)' }} />
              <span>{lesson.analogyTitle}</span>
            </div>
            <p style={{ marginTop: 8, fontSize: '0.93rem', color: 'var(--ink-secondary)' }}>{lesson.analogyBody}</p>
          </div>

          {/* Visual Theater: Animated Cinematic or Interactive Toy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                display: 'inline-grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 4,
                padding: 4,
                borderRadius: 10,
                background: 'var(--bg-mint)',
                border: '1px solid var(--border-subtle)',
                width: 'fit-content',
              }}
            >
              <button
                type="button"
                onClick={() => setVisualMode('cinematic')}
                style={{
                  padding: '6px 12px',
                  borderRadius: 7,
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  background: visualMode === 'cinematic' ? '#FFFFFF' : 'transparent',
                  color: visualMode === 'cinematic' ? 'var(--accent-cobalt)' : 'var(--ink-secondary)',
                  boxShadow: visualMode === 'cinematic' ? '0 1px 3px rgba(22,38,32,0.08)' : 'none',
                }}
              >
                Watch Story
              </button>
              <button
                type="button"
                onClick={() => setVisualMode('toy')}
                style={{
                  padding: '6px 12px',
                  borderRadius: 7,
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  background: visualMode === 'toy' ? '#FFFFFF' : 'transparent',
                  color: visualMode === 'toy' ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                  boxShadow: visualMode === 'toy' ? '0 1px 3px rgba(22,38,32,0.08)' : 'none',
                }}
              >
                Play With Toy
              </button>
            </div>

            {visualMode === 'cinematic' ? (
              <ConceptCinematic type={lesson.toy} />
            ) : (
              <ConceptToy type={lesson.toy} />
            )}
          </div>

          {/* Key Takeaways */}
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 10 }}>What to remember</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {lesson.conceptSummary.map((point) => (
                <li key={point} style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Gentle Tip */}
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'var(--accent-marigold-soft)',
              border: '1px solid #F2D79B',
              display: 'flex',
              gap: '10px',
              alignItems: 'flex-start',
            }}
          >
            <Lightbulb size={18} style={{ color: 'var(--accent-marigold)', flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-primary)' }}>{lesson.tip}</p>
          </div>

          {/* Next / Prev Controls */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 12,
              borderTop: '1px solid var(--border-subtle)',
              gap: 10,
            }}
          >
            <button
              type="button"
              className="btn-secondary"
              disabled={activeIndex === 0}
              onClick={() => selectLesson(activeIndex - 1)}
              style={{ opacity: activeIndex === 0 ? 0.45 : 1 }}
            >
              <ArrowLeft size={15} />
              <span>Previous</span>
            </button>

            {activeIndex < LESSONS.length - 1 ? (
              <button type="button" className="btn-primary" onClick={() => selectLesson(activeIndex + 1)}>
                <span>Next Lesson</span>
                <ArrowRight size={15} />
              </button>
            ) : (
              <button type="button" className="btn-primary" onClick={onNavigateScripts}>
                <span>Go to Script Studio</span>
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </article>

        {/* Right Column: Sticky Interactive Coding Workbench */}
        <div className="sticky-workbench" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Explore vs Exercises Switcher */}
          <div
            className="panel"
            style={{
              padding: '6px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '6px',
              background: 'var(--bg-mint)',
            }}
          >
            <button
              type="button"
              onClick={() => {
                setMode('explore');
                setChallengeResult(null);
              }}
              style={{
                padding: '9px 12px',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.86rem',
                background: mode === 'explore' ? '#FFFFFF' : 'transparent',
                color: mode === 'explore' ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                boxShadow: mode === 'explore' ? '0 1px 4px rgba(22,38,32,0.08)' : 'none',
              }}
            >
              1. Play &amp; Experiment
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('challenge');
                setChallengeResult(null);
              }}
              style={{
                padding: '9px 12px',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.86rem',
                background: mode === 'challenge' ? '#FFFFFF' : 'transparent',
                color: mode === 'challenge' ? 'var(--accent-cobalt)' : 'var(--ink-secondary)',
                boxShadow: mode === 'challenge' ? '0 1px 4px rgba(22,38,32,0.08)' : 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <Award size={15} />
              <span>2. Exercises ({lesson.exercises.length})</span>
            </button>
          </div>

          {mode === 'explore' ? (
            <PythonWorkbench
              title={lesson.tryItTitle}
              subtitle={lesson.tryItIntro}
              initialCode={lesson.starterCode}
              resetKey={`${lesson.id}-explore`}
              onRunComplete={() => {}}
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                className="panel"
                style={{
                  padding: '16px 18px',
                  background: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                {lesson.exercises.length > 1 && (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {lesson.exercises.map((ex, idx) => {
                      const active = idx === exerciseIdx;
                      const solved = solvedExerciseIds.includes(ex.id);
                      return (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => selectExercise(idx)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            padding: '5px 11px',
                            borderRadius: 999,
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            background: active ? 'var(--accent-cobalt)' : 'var(--bg-mint)',
                            color: active ? '#FFFFFF' : 'var(--ink-secondary)',
                          }}
                        >
                          {solved && <CheckCircle2 size={13} />}
                          <span>{ex.title}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-cobalt)' }}>
                    {currentExercise.title}
                  </span>
                  <button type="button" className="btn-subtle" onClick={() => setShowHint((h) => !h)}>
                    <Lightbulb size={14} />
                    <span>{showHint ? 'Hide hint' : 'Need a hint?'}</span>
                  </button>
                </div>
                <p style={{ fontSize: '0.94rem', fontWeight: 600 }}>{currentExercise.prompt}</p>
                {showHint && (
                  <div
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'var(--accent-marigold-soft)',
                      fontSize: '0.85rem',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <strong>Hint:</strong> {currentExercise.hint}
                  </div>
                )}
              </div>

              <PythonWorkbench
                title="Exercise Editor"
                subtitle={`Goal: ${currentExercise.expectedDescription}`}
                initialCode={currentExercise.starterCode}
                resetKey={currentExercise.id}
                onRunComplete={handleChallengeRun}
                validationBadge={challengeResult}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
