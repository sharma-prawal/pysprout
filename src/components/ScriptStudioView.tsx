import { useState } from 'react';
import { FileCode2, Sparkles, Terminal, Lightbulb } from 'lucide-react';
import { SCRIPT_BLUEPRINTS, SCRIPT_STEPS } from '../data/scripts';
import { PythonWorkbench } from './PythonWorkbench';

const SCRATCHPAD_CODE = `# scratchpad.py — Write anything you want to test!
name = "friend"
print(f"Hello, {name}! Ready to build something cool.")
`;

export function ScriptStudioView() {
  const [selectedId, setSelectedId] = useState<string>(SCRIPT_BLUEPRINTS[0].id);

  const activeBlueprint = SCRIPT_BLUEPRINTS.find((b) => b.id === selectedId) ?? null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Intro Banner */}
      <section className="panel hero-card" style={{ background: '#FFFFFF' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 10px',
              borderRadius: 999,
              background: 'var(--accent-cobalt-soft)',
              color: 'var(--accent-cobalt)',
              fontSize: '0.8rem',
              fontWeight: 700,
              width: 'fit-content',
            }}
          >
            <FileCode2 size={14} />
            <span>Script Studio</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', fontWeight: 800 }}>
            How to create and run real Python scripts
          </h1>
          <p style={{ color: 'var(--ink-secondary)' }}>
            A script is simply a <code>.py</code> text file holding a sequence of steps. Experiment with these practical starter scripts, tweak them to fit your life, and click <strong>Save .py</strong> to download and run them on your own computer.
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img
            src="/assets/script-studio.png"
            alt="Friendly robot watering a sprout beside recipe step cards"
            style={{ width: '100%', maxWidth: 270, borderRadius: 14, objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* 3 Simple Steps to Make Any Script */}
      <section className="three-col-grid">
        {SCRIPT_STEPS.map((s) => (
          <div
            key={s.step}
            className="panel"
            style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                className="tabular"
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: 'var(--bg-mint)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--ink-primary)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                {s.step}
              </span>
              <h2 style={{ fontSize: '0.96rem', fontWeight: 700 }}>{s.title}</h2>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{s.detail}</p>
          </div>
        ))}
      </section>

      {/* Blueprint Picker + Interactive Studio */}
      <div className="learn-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Pick a Starter Script</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {SCRIPT_BLUEPRINTS.map((bp) => {
              const active = selectedId === bp.id;
              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => setSelectedId(bp.id)}
                  className="interactive-row panel"
                  style={{
                    textAlign: 'left',
                    padding: '16px 18px',
                    border: active ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-subtle)',
                    background: active ? 'var(--accent-cobalt-soft)' : '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: '0.98rem' }}>{bp.title}</span>
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 600,
                        padding: '3px 8px',
                        borderRadius: 999,
                        background: active ? '#FFFFFF' : 'var(--bg-mint)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {bp.category}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>{bp.tagline}</p>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--accent-cobalt)' }}>
                    {bp.filename}
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSelectedId('scratchpad')}
              className="interactive-row panel"
              style={{
                textAlign: 'left',
                padding: '16px 18px',
                border: selectedId === 'scratchpad' ? '1.5px solid var(--accent-cobalt)' : '1px solid var(--border-subtle)',
                background: selectedId === 'scratchpad' ? 'var(--accent-cobalt-soft)' : '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.98rem' }}>
                <Sparkles size={16} style={{ color: 'var(--accent-marigold)' }} />
                <span>Blank Scratchpad</span>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                Start from scratch and test any Python idea of your own.
              </p>
            </button>
          </div>

          {activeBlueprint && (
            <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 6 }}>Concepts used in this script</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {activeBlueprint.whatYouLearn.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '0.8rem',
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: 'var(--bg-mint)',
                        color: 'var(--ink-primary)',
                        fontWeight: 600,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  background: 'var(--accent-marigold-soft)',
                  border: '1px solid #F2D79B',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.86rem', marginBottom: 6 }}>
                  <Lightbulb size={15} style={{ color: 'var(--accent-marigold)' }} />
                  <span>Fun tweaks to try</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {activeBlueprint.customizingIdeas.map((idea) => (
                    <li key={idea} style={{ fontSize: '0.85rem', color: 'var(--ink-primary)' }}>
                      {idea}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                <Terminal size={15} />
                <span>
                  To run locally after saving: <code>python3 {activeBlueprint.filename}</code>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right: Editable & Downloadable Workbench */}
        <div className="sticky-workbench">
          {activeBlueprint ? (
            <PythonWorkbench
              title={activeBlueprint.filename}
              subtitle={activeBlueprint.tagline}
              initialCode={activeBlueprint.code}
              resetKey={activeBlueprint.id}
              filename={activeBlueprint.filename}
              presetInputs={activeBlueprint.sampleInputs}
              allowDownload
              minHeight="290px"
            />
          ) : (
            <PythonWorkbench
              title="scratchpad.py"
              subtitle="Your open canvas — write and run anything!"
              initialCode={SCRATCHPAD_CODE}
              resetKey="scratchpad"
              filename="scratchpad.py"
              allowDownload
              minHeight="290px"
            />
          )}
        </div>
      </div>
    </div>
  );
}
