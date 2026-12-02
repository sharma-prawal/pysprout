import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, StepForward, Film } from 'lucide-react';
import type { ToyType } from '../types';

interface StoryStep {
  caption: string;
  codeHighlightLine?: number;
}

const STORY_STEPS: Record<ToyType, StoryStep[]> = {
  'hello-printer': [
    { caption: 'Python starts at the top of your script, ready to read line by line.' },
    { caption: 'Line 1 starts with # — Python sees a human note and gently skips it.', codeHighlightLine: 1 },
    { caption: 'Line 2 runs print("Hello!") — the megaphone displays "Hello!" on screen.', codeHighlightLine: 2 },
    { caption: 'Line 3 has math without quotes — Python calculates 25 + 17 and prints 42.', codeHighlightLine: 3 },
  ],
  'variable-jars': [
    { caption: 'Two empty labeled jars sit on your shelf, waiting for values.' },
    { caption: 'drink = "matcha" stores text inside the drink jar.', codeHighlightLine: 1 },
    { caption: 'cups = 2 stores the whole number 2 inside the cups jar.', codeHighlightLine: 2 },
    { caption: 'f"Making {cups} {drink}" pulls both values straight into your sentence!', codeHighlightLine: 3 },
    { caption: 'Update cups = 3 — the old 2 is swapped out and the sentence updates!', codeHighlightLine: 4 },
  ],
  'choice-switches': [
    { caption: 'A traveler reaches a fork in the road carrying temp = 28.' },
    { caption: 'Python tests if temp > 25: → 28 > 25 is True! The sunny gate lights up.', codeHighlightLine: 1 },
    { caption: 'It walks the sunny branch and skips else: completely.', codeHighlightLine: 2 },
  ],
  'list-basket': [
    { caption: 'A list lines up items like numbered train cars, starting at index [0].' },
    { caption: 'snacks.append("mint") smoothly couples a new car [3] onto the end!', codeHighlightLine: 2 },
    { caption: 'snacks[0] always grabs the very first car ("berries").', codeHighlightLine: 3 },
    { caption: 'snacks[-1] jumps straight to the last car ("mint"), no matter how long the list!', codeHighlightLine: 4 },
  ],
  'loop-stepper': [
    { caption: 'Three guests wait on the belt beside just 2 lines of loop code.' },
    { caption: 'Round 1: guest becomes "Nora" → prints "Welcome, Nora!"', codeHighlightLine: 1 },
    { caption: 'Round 2: Python loops back automatically — guest becomes "Sam"!', codeHighlightLine: 1 },
    { caption: 'Round 3: guest becomes "Priya" → all 3 invites sent from one loop!', codeHighlightLine: 1 },
  ],
  'recipe-machine': [
    { caption: 'Ingredients (bill = 60, people = 3) wait outside the saved recipe.' },
    { caption: 'Calling split_bill(60, 3) sends both numbers inside to add 15% tip and divide.', codeHighlightLine: 2 },
    { caption: 'return hands $23.00 back out on a tray so you can print or save it!', codeHighlightLine: 4 },
  ],
  'script-flow': [
    { caption: 'Step 1 (Input): input() pauses and collects the word "focus" from a human.' },
    { caption: 'Step 2 (Process): Python looks up "focus" inside the playlists dictionary.' },
    { caption: 'Step 3 (Output): "Lo-Fi Study Beats" prints cleanly on screen!' },
  ],
};

export function ConceptCinematic({ type }: { type: ToyType }) {
  const steps = STORY_STEPS[type];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [type]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1700);
    return () => clearInterval(timer);
  }, [playing, steps.length]);

  const handlePlayToggle = () => {
    if (step >= steps.length - 1 && !playing) {
      setStep(0);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  };

  return (
    <div
      style={{
        padding: '16px 18px',
        borderRadius: '16px',
        background: 'linear-gradient(145deg, #FFFFFF 0%, #F2F8F4 100%)',
        border: '1px solid var(--border-strong)',
        boxShadow: 'var(--shadow-soft)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      {/* Header + Playback Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: 'var(--accent-cobalt-soft)',
              color: 'var(--accent-cobalt)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Film size={15} />
          </div>
          <div>
            <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
              Watch How Python Thinks
            </div>
            <div className="tabular" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
              Scene {step + 1} of {steps.length}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className="btn-primary"
            onClick={handlePlayToggle}
            style={{ minHeight: 34, padding: '5px 12px', fontSize: '0.8rem' }}
          >
            {playing ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
            <span>{playing ? 'Pause' : step >= steps.length - 1 ? 'Replay' : 'Play Story'}</span>
          </button>
          <button
            type="button"
            className="btn-subtle"
            onClick={() => {
              setPlaying(false);
              setStep((s) => (s + 1) % steps.length);
            }}
            title="Next step"
          >
            <StepForward size={14} />
            <span>Step</span>
          </button>
          <button
            type="button"
            className="btn-subtle"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            aria-label="Reset story"
            title="Reset story"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Animated Stage */}
      <div
        style={{
          padding: '14px',
          borderRadius: '12px',
          background: '#FFFFFF',
          border: '1px solid var(--border-subtle)',
          minHeight: 138,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <CinematicStage type={type} step={step} />
      </div>

      {/* Progress dots + Caption */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {steps.map((s, idx) => (
            <button
              key={s.caption}
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep(idx);
              }}
              aria-label={`Jump to scene ${idx + 1}`}
              style={{
                flex: 1,
                height: 5,
                borderRadius: 999,
                background: idx <= step ? 'var(--accent-cobalt)' : 'var(--bg-mint-strong)',
                transition: 'background-color 220ms ease',
              }}
            />
          ))}
        </div>
        <p style={{ fontSize: '0.86rem', color: 'var(--ink-primary)', fontWeight: 500 }}>
          {steps[step].caption}
        </p>
      </div>
    </div>
  );
}

function CinematicStage({ type, step }: { type: ToyType; step: number }) {
  if (type === 'hello-printer') {
    const lines = [
      { num: 1, code: '# Say hello', badge: step === 1 ? 'zzz Skipped' : null },
      { num: 2, code: 'print("Hello!")', badge: step >= 2 ? 'Megaphone!' : null },
      { num: 3, code: 'print(25 + 17)', badge: step >= 3 ? '25 + 17 = 42' : null },
    ];
    return (
      <div className="two-col-grid" style={{ width: '100%', gap: 10, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {lines.map((l) => {
            const active = step === l.num;
            return (
              <div
                key={l.num}
                style={{
                  padding: '6px 10px',
                  borderRadius: 8,
                  background: active ? '#2457D6' : '#1D242B',
                  color: '#F2F6FA',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transform: active ? 'translateX(4px)' : 'translateX(0)',
                  transition: 'transform 260ms var(--ease-out), background-color 220ms ease',
                }}
              >
                <span>{l.code}</span>
                {l.badge && (
                  <span style={{ fontSize: '0.68rem', color: '#FFE39E', fontFamily: 'var(--font-sans)' }}>
                    {l.badge}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            padding: '10px 12px',
            borderRadius: 10,
            background: '#FAFBF9',
            border: '1px solid var(--border-subtle)',
            minHeight: 84,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
          }}
        >
          <div style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)', marginBottom: 4 }}>
            Screen Output
          </div>
          <div style={{ opacity: step >= 2 ? 1 : 0, transform: step >= 2 ? 'translateY(0)' : 'translateY(6px)', transition: 'all 260ms var(--ease-out)' }}>
            Hello!
          </div>
          <div style={{ opacity: step >= 3 ? 1 : 0, transform: step >= 3 ? 'translateY(0)' : 'translateY(6px)', transition: 'all 260ms var(--ease-out)' }}>
            42
          </div>
        </div>
      </div>
    );
  }

  if (type === 'variable-jars') {
    const drinkVal = step >= 1 ? '"matcha"' : 'empty';
    const cupsVal = step >= 4 ? '3' : step >= 2 ? '2' : 'empty';
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
          {[
            { label: 'drink', value: drinkVal, filled: step >= 1, tint: 'var(--accent-cobalt-soft)', border: 'var(--accent-cobalt)' },
            { label: 'cups', value: cupsVal, filled: step >= 2, tint: 'var(--accent-emerald-soft)', border: 'var(--accent-emerald)' },
          ].map((jar) => (
            <div
              key={jar.label}
              style={{
                width: 126,
                padding: '10px 12px',
                borderRadius: '10px 10px 16px 16px',
                border: `1.5px solid ${jar.filled ? jar.border : 'var(--border-subtle)'}`,
                background: jar.filled ? jar.tint : '#FAFBF9',
                textAlign: 'center',
                transform: jar.filled ? 'scale(1)' : 'scale(0.96)',
                transition: 'all 280ms var(--ease-out)',
              }}
            >
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                jar: <code>{jar.label}</code>
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  color: jar.filled ? 'var(--ink-primary)' : 'var(--ink-muted)',
                }}
              >
                {jar.value}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            textAlign: 'center',
            padding: '7px 10px',
            borderRadius: 8,
            background: '#FAFBF9',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.82rem',
            opacity: step >= 3 ? 1 : 0.45,
            transition: 'opacity 250ms ease',
          }}
        >
          <code>f"Making {`{cups}`} {`{drink}`}"</code> →{' '}
          <strong>{step >= 3 ? `Making ${step >= 4 ? 3 : 2} matcha` : 'waiting…'}</strong>
        </div>
      </div>
    );
  }

  if (type === 'choice-switches') {
    const travelX = step === 0 ? '0%' : step === 1 ? '38%' : '72%';
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              border: step >= 1 ? '1.5px solid var(--accent-emerald)' : '1px solid var(--border-subtle)',
              background: step >= 1 ? 'var(--accent-emerald-soft)' : '#FAFBF9',
              transition: 'all 260ms var(--ease-out)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700 }}>
              if temp &gt; 25: ✓ True!
            </div>
            <div style={{ fontSize: '0.8rem', marginTop: 4 }}>→ “Wear something light!”</div>
          </div>

          <div
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              border: '1px solid var(--border-subtle)',
              background: '#FAFBF9',
              opacity: step >= 1 ? 0.4 : 0.85,
              transition: 'opacity 260ms ease',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700 }}>
              else: (skipped)
            </div>
            <div style={{ fontSize: '0.8rem', marginTop: 4 }}>→ “Bring a sweater!”</div>
          </div>
        </div>

        <div style={{ position: 'relative', height: 26, background: 'var(--bg-mint)', borderRadius: 999, padding: '3px 8px' }}>
          <div
            style={{
              position: 'absolute',
              left: travelX,
              top: 3,
              padding: '2px 10px',
              borderRadius: 999,
              background: 'var(--accent-cobalt)',
              color: '#FFF',
              fontSize: '0.72rem',
              fontWeight: 700,
              transition: 'left 450ms var(--ease-in-out)',
            }}
          >
            temp = 28
          </div>
        </div>
      </div>
    );
  }

  if (type === 'list-basket') {
    const cars = step >= 1 ? ['berries', 'almonds', 'tea', 'mint'] : ['berries', 'almonds', 'tea'];
    const highlighted = step === 2 ? 0 : step === 3 ? cars.length - 1 : -1;
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {cars.map((item, idx) => {
            const isPicked = idx === highlighted;
            const isNew = step === 1 && idx === 3;
            return (
              <div
                key={item}
                style={{
                  padding: '8px 11px',
                  borderRadius: 10,
                  border: isPicked || isNew ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-strong)',
                  background: isPicked ? 'var(--accent-cobalt-soft)' : isNew ? 'var(--accent-emerald-soft)' : '#FAFBF9',
                  textAlign: 'center',
                  transform: isPicked || isNew ? 'translateY(-4px)' : 'translateY(0)',
                  transition: 'all 260ms var(--ease-out)',
                }}
              >
                <div className="tabular" style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cobalt)', fontWeight: 700 }}>
                  [{idx}] {idx === cars.length - 1 ? '/ [-1]' : ''}
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>"{item}"</div>
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
          {step === 2 && <code>snacks[0] → "berries"</code>}
          {step === 3 && <code>snacks[-1] → "mint"</code>}
          {step < 2 && <span>Track length: <strong className="tabular">{cars.length}</strong> items</span>}
        </div>
      </div>
    );
  }

  if (type === 'loop-stepper') {
    const guests = ['Nora', 'Sam', 'Priya'];
    const activeGuestIdx = step - 1;
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          {guests.map((g, idx) => {
            const active = idx === activeGuestIdx;
            const done = idx < activeGuestIdx;
            return (
              <div
                key={g}
                style={{
                  padding: '7px 14px',
                  borderRadius: 10,
                  border: active ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-subtle)',
                  background: active ? 'var(--accent-cobalt-soft)' : done ? 'var(--accent-emerald-soft)' : '#FAFBF9',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  transform: active ? 'translateY(-4px)' : 'translateY(0)',
                  transition: 'all 260ms var(--ease-out)',
                }}
              >
                {g}
              </div>
            );
          })}
        </div>
        <div style={{ padding: '8px 12px', borderRadius: 8, background: '#FAFBF9', border: '1px solid var(--border-subtle)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', textAlign: 'center' }}>
          {activeGuestIdx >= 0
            ? `Output: Welcome, ${guests[activeGuestIdx]}!`
            : 'for guest in guests: print(f"Welcome, {guest}!")'}
        </div>
      </div>
    );
  }

  if (type === 'recipe-machine') {
    return (
      <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: 8, flexWrap: 'wrap' }}>
        <div
          style={{
            padding: '8px 12px',
            borderRadius: 10,
            background: 'var(--accent-cobalt-soft)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            opacity: step === 0 ? 1 : 0.55,
            transform: step >= 1 ? 'translateX(8px)' : 'translateX(0)',
            transition: 'all 300ms var(--ease-out)',
          }}
        >
          In: (60, 3)
        </div>

        <div
          style={{
            padding: '12px 16px',
            borderRadius: 12,
            border: step === 1 ? '2px solid var(--accent-marigold)' : '1px solid var(--border-strong)',
            background: step === 1 ? 'var(--accent-marigold-soft)' : '#FAFBF9',
            textAlign: 'center',
            transform: step === 1 ? 'scale(1.04)' : 'scale(1)',
            transition: 'all 280ms var(--ease-out)',
          }}
        >
          <div style={{ fontSize: '0.74rem', fontWeight: 700 }}>def split_bill</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--ink-secondary)' }}>+15% tip ÷ people</div>
        </div>

        <div
          style={{
            padding: '8px 12px',
            borderRadius: 10,
            background: 'var(--accent-emerald-soft)',
            border: step === 2 ? '1.5px solid var(--accent-emerald)' : '1px solid transparent',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            fontWeight: 700,
            opacity: step >= 2 ? 1 : 0.3,
            transform: step >= 2 ? 'translateX(0)' : 'translateX(-8px)',
            transition: 'all 300ms var(--ease-out)',
          }}
        >
          return $23.00
        </div>
      </div>
    );
  }

  // script-flow
  const stages = [
    { label: '1. Input', detail: 'input() → "focus"' },
    { label: '2. Process', detail: 'playlists["focus"]' },
    { label: '3. Output', detail: '"Lo-Fi Study Beats"' },
  ];
  return (
    <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 8 }}>
      {stages.map((st, idx) => {
        const active = step >= idx;
        const current = step === idx;
        return (
          <div
            key={st.label}
            style={{
              padding: '10px',
              borderRadius: 10,
              border: current ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-subtle)',
              background: active ? 'var(--accent-cobalt-soft)' : '#FAFBF9',
              opacity: active ? 1 : 0.45,
              transform: current ? 'translateY(-3px)' : 'translateY(0)',
              transition: 'all 260ms var(--ease-out)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-cobalt)' }}>{st.label}</div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', marginTop: 4 }}>{st.detail}</div>
          </div>
        );
      })}
    </div>
  );
}
