import { useState } from 'react';
import { Sparkles, Plus, StepForward } from 'lucide-react';
import type { ToyType } from '../types';

export function ConceptToy({ type }: { type: ToyType }) {
  switch (type) {
    case 'hello-printer':
      return <HelloPrinterToy />;
    case 'variable-jars':
      return <VariableJarsToy />;
    case 'choice-switches':
      return <ChoiceSwitchesToy />;
    case 'list-basket':
      return <ListBasketToy />;
    case 'loop-stepper':
      return <LoopStepperToy />;
    case 'recipe-machine':
      return <RecipeMachineToy />;
    case 'script-flow':
      return <ScriptFlowToy />;
  }
}

function ToyFrame({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        padding: '16px 18px',
        borderRadius: '14px',
        background: 'var(--bg-mint)',
        border: '1px solid var(--border-strong)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Sparkles size={16} style={{ color: 'var(--accent-cobalt)' }} />
        <div>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink-primary)' }}>{title}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{subtitle}</div>
        </div>
      </div>
      {children}
    </div>
  );
}

function HelloPrinterToy() {
  const [message, setMessage] = useState('Hello, Python!');
  const [isComment, setIsComment] = useState(false);

  return (
    <ToyFrame title="Interactive Preview: Print vs. Comment" subtitle="Toggle comment mode to see what Python actually says out loud">
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          type="text"
          className="text-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-label="Message to print"
          style={{ flex: '1 1 180px' }}
        />
        <button
          type="button"
          className={isComment ? 'btn-primary' : 'btn-secondary'}
          onClick={() => setIsComment((v) => !v)}
        >
          {isComment ? 'Mode: # Comment (quiet)' : 'Mode: print() (speaks)'}
        </button>
      </div>
      <div style={{ gap: 10 }} className="two-col-grid">
        <div style={{ padding: '10px 12px', borderRadius: 10, background: '#1D242B', color: '#E8EFF5', fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
          <div style={{ fontSize: '0.7rem', color: '#8C99A6', marginBottom: 4 }}>Python code</div>
          {isComment ? `# ${message}` : `print("${message}")`}
        </div>
        <div style={{ padding: '10px 12px', borderRadius: 10, background: '#FFFFFF', border: '1px solid var(--border-subtle)', fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', marginBottom: 4 }}>Screen output</div>
          {isComment ? <span style={{ color: 'var(--ink-muted)' }}>(quiet — Python skipped this note)</span> : message || '(empty line)'}
        </div>
      </div>
    </ToyFrame>
  );
}

function VariableJarsToy() {
  const [drink, setDrink] = useState('matcha');
  const [cups, setCups] = useState(2);

  return (
    <ToyFrame title="Interactive Jars: Change the Contents" subtitle="Watch the labeled jars and the f-string sentence update together">
      <div style={{ gap: 10 }} className="two-col-grid">
        <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: 12, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent-cobalt)' }}>Jar label: drink (str)</div>
          <input
            type="text"
            className="text-input"
            value={drink}
            onChange={(e) => setDrink(e.target.value)}
            style={{ marginTop: 6 }}
          />
          <div style={{ marginTop: 6, fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
            drink = "{drink}"
          </div>
        </div>
        <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: 12, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent-emerald)' }}>Jar label: cups (int)</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
            <button type="button" className="btn-secondary" onClick={() => setCups((c) => Math.max(1, c - 1))}>
              −
            </button>
            <span className="tabular" style={{ fontWeight: 700, fontSize: '1.1rem', minWidth: 24, textAlign: 'center' }}>
              {cups}
            </span>
            <button type="button" className="btn-secondary" onClick={() => setCups((c) => Math.min(10, c + 1))}>
              +
            </button>
          </div>
          <div style={{ marginTop: 6, fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
            cups = {cups}
          </div>
        </div>
      </div>
      <div style={{ padding: '10px 12px', borderRadius: 10, background: '#FFFFFF', border: '1px solid var(--border-subtle)', fontSize: '0.88rem' }}>
        <span style={{ color: 'var(--ink-muted)' }}>Result of </span>
        <code>f"Making {`{cups}`} {`{drink}`}(s)"</code>
        <span style={{ color: 'var(--ink-muted)' }}> → </span>
        <strong>Making {cups} {drink || 'drink'}(s)</strong>
      </div>
    </ToyFrame>
  );
}

function ChoiceSwitchesToy() {
  const [temp, setTemp] = useState(22);

  const activeBranch = temp >= 25 ? 'if' : temp >= 15 ? 'elif' : 'else';

  const branchStyle = (isActive: boolean) => ({
    padding: '8px 12px',
    borderRadius: 10,
    border: isActive ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-subtle)',
    background: isActive ? 'var(--accent-cobalt-soft)' : '#FFFFFF',
    opacity: isActive ? 1 : 0.6,
    fontFamily: 'var(--font-mono)',
    fontSize: '0.8rem',
  });

  return (
    <ToyFrame title="Interactive Fork: Slide the Temperature" subtitle="See which single branch Python picks and runs">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <label htmlFor="temp-slider" style={{ fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
          temp = <span className="tabular">{temp}°C</span>
        </label>
        <input
          id="temp-slider"
          type="range"
          min={5}
          max={35}
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
          style={{ flex: 1, accentColor: 'var(--accent-cobalt)' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={branchStyle(activeBranch === 'if')}>
          if temp &gt;= 25: → “Sunny picnic weather!”
        </div>
        <div style={branchStyle(activeBranch === 'elif')}>
          elif temp &gt;= 15: → “Light cardigan weather.”
        </div>
        <div style={branchStyle(activeBranch === 'else')}>
          else: → “Bundle up with a cozy coat!”
        </div>
      </div>
    </ToyFrame>
  );
}

function ListBasketToy() {
  const [items, setItems] = useState(['berries', 'almonds', 'tea']);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const extras = ['dark chocolate', 'croissant', 'apple', 'mint'];

  const addItem = () => {
    const next = extras.find((e) => !items.includes(e));
    if (next) {
      setItems([...items, next]);
    } else {
      setItems(['berries', 'almonds', 'tea']);
      setSelectedIdx(0);
    }
  };

  return (
    <ToyFrame title="Interactive List: Tap Any Item to See Its Index" subtitle="Notice how Python starts counting at 0, not 1">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        {items.map((item, idx) => (
          <button
            key={item}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            style={{
              padding: '7px 12px',
              borderRadius: 10,
              border: selectedIdx === idx ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-strong)',
              background: selectedIdx === idx ? 'var(--accent-cobalt-soft)' : '#FFFFFF',
              fontSize: '0.86rem',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span className="tabular" style={{ fontSize: '0.75rem', color: 'var(--accent-cobalt)', fontFamily: 'var(--font-mono)' }}>
              [{idx}]
            </span>
            <span>"{item}"</span>
          </button>
        ))}
        <button type="button" className="btn-subtle" onClick={addItem}>
          <Plus size={14} />
          <span>{items.length >= 6 ? 'Reset list' : '.append()'}</span>
        </button>
      </div>
      <div style={{ fontSize: '0.84rem', color: 'var(--ink-primary)', background: '#FFFFFF', padding: '8px 12px', borderRadius: 10, border: '1px solid var(--border-subtle)' }}>
        <code>snacks[{selectedIdx}]</code> is <strong>"{items[selectedIdx] ?? items[0]}"</strong> · <code>len(snacks)</code> is{' '}
        <strong className="tabular">{items.length}</strong>
      </div>
    </ToyFrame>
  );
}

function LoopStepperToy() {
  const guests = ['Nora', 'Sam', 'Priya'];
  const [step, setStep] = useState(0);

  return (
    <ToyFrame title="Interactive Loop Spotlight" subtitle="Click Step Next to walk through the list one guest at a time">
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        {guests.map((g, idx) => (
          <div
            key={g}
            style={{
              padding: '8px 14px',
              borderRadius: 10,
              border: step === idx ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-subtle)',
              background: step === idx ? 'var(--accent-cobalt-soft)' : '#FFFFFF',
              fontWeight: step === idx ? 700 : 500,
              fontSize: '0.88rem',
            }}
          >
            {g}
          </div>
        ))}
        <button
          type="button"
          className="btn-primary"
          onClick={() => setStep((s) => (s + 1) % guests.length)}
          style={{ marginLeft: 'auto', minHeight: 36, padding: '6px 14px' }}
        >
          <StepForward size={15} />
          <span>Step Next</span>
        </button>
      </div>
      <div style={{ padding: '10px 12px', borderRadius: 10, background: '#FFFFFF', border: '1px solid var(--border-subtle)', fontFamily: 'var(--font-mono)', fontSize: '0.83rem' }}>
        Round <span className="tabular">{step + 1}</span>: guest = "{guests[step]}" → prints <strong>Hi {guests[step]}!</strong>
      </div>
    </ToyFrame>
  );
}

function RecipeMachineToy() {
  const [bill, setBill] = useState(60);
  const [people, setPeople] = useState(3);
  const each = ((bill * 1.15) / people).toFixed(2);

  return (
    <ToyFrame title="Interactive Function: Ingredients In → Result Out" subtitle="def split_bill(bill, people) runs the same recipe for any numbers">
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
          bill: <strong className="tabular">${bill}</strong>
          <input
            type="range"
            min={20}
            max={200}
            step={10}
            value={bill}
            onChange={(e) => setBill(Number(e.target.value))}
            style={{ display: 'block', width: 130, accentColor: 'var(--accent-cobalt)' }}
          />
        </label>
        <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
          people: <strong className="tabular">{people}</strong>
          <input
            type="range"
            min={1}
            max={6}
            value={people}
            onChange={(e) => setPeople(Number(e.target.value))}
            style={{ display: 'block', width: 120, accentColor: 'var(--accent-cobalt)' }}
          />
        </label>
        <div
          style={{
            marginLeft: 'auto',
            padding: '10px 14px',
            borderRadius: 10,
            background: '#FFFFFF',
            border: '1px solid var(--border-strong)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.84rem',
          }}
        >
          split_bill({bill}, {people}) → <strong style={{ color: 'var(--accent-emerald)' }}>${each}</strong>
        </div>
      </div>
    </ToyFrame>
  );
}

function ScriptFlowToy() {
  const moods: Record<string, string> = {
    cozy: 'Acoustic Rain & Warm Tea',
    focus: 'Lo-Fi Study Beats',
    happy: 'Golden Hour Indie Pop',
  };
  const [mood, setMood] = useState<'cozy' | 'focus' | 'happy'>('cozy');

  return (
    <ToyFrame title="See the 3-Step Script Flow" subtitle="Pick an input to watch it travel through Process and Output">
      <div style={{ gap: 10 }} className="three-col-grid">
        <div style={{ background: '#FFFFFF', padding: 10, borderRadius: 10, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-cobalt)' }}>1. INPUT</div>
          <div style={{ display: 'flex', gap: 4, marginTop: 6, flexWrap: 'wrap' }}>
            {(['cozy', 'focus', 'happy'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMood(m)}
                style={{
                  padding: '4px 8px',
                  borderRadius: 6,
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  background: mood === m ? 'var(--accent-cobalt)' : 'var(--bg-mint)',
                  color: mood === m ? '#FFF' : 'var(--ink-primary)',
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div style={{ background: '#FFFFFF', padding: 10, borderRadius: 10, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-marigold)' }}>2. PROCESS</div>
          <div style={{ fontSize: '0.8rem', marginTop: 6, fontFamily: 'var(--font-mono)' }}>
            playlists["{mood}"]
          </div>
        </div>
        <div style={{ background: '#FFFFFF', padding: 10, borderRadius: 10, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-emerald)' }}>3. OUTPUT</div>
          <div style={{ fontSize: '0.82rem', fontWeight: 600, marginTop: 6 }}>
            {moods[mood]}
          </div>
        </div>
      </div>
    </ToyFrame>
  );
}
