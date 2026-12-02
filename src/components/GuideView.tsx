import { useMemo, useState } from 'react';
import { BookMarked, Laptop, Search, Compass, Copy, Check } from 'lucide-react';
import { CHEATSHEET_ITEMS, COMPUTER_SETUP, NEXT_HORIZONS } from '../data/guide';

export function GuideView() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [osTab, setOsTab] = useState<'mac' | 'windows'>('mac');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(CHEATSHEET_ITEMS.map((i) => i.category)));
    return ['All', ...unique];
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEATSHEET_ITEMS.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchQ =
        !q ||
        item.concept.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, category]);

  const handleCopy = (code: string) => {
    void navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode((prev) => (prev === code ? null : prev)), 1400);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Header */}
      <section className="panel hero-card" style={{ background: 'rgba(255, 255, 255, 0.94)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
            <BookMarked size={14} />
            <span>Pocket Field Guide</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', fontWeight: 800 }}>
            Quick Python Cheatsheet &amp; Setup Guide
          </h1>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Forget memorizing syntax! Come back here anytime you want a fast reminder, or when you’re ready to install Python on your own laptop.
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg width="210" height="165" viewBox="0 0 210 165" fill="none" role="img" aria-label="Pocket field notebook and brass compass">
            <rect x="14" y="14" width="182" height="138" rx="20" fill="#EEF4F0" />
            <rect x="44" y="34" width="84" height="100" rx="10" fill="#FFFFFF" stroke="#162620" strokeWidth="2.2" />
            <rect x="44" y="34" width="16" height="100" rx="4" fill="#CFE3D8" stroke="#162620" strokeWidth="2.2" />
            <path d="M98 34V66L106 59L114 66V34" fill="#2457D6" stroke="#162620" strokeWidth="2" />
            <line x1="72" y1="80" x2="112" y2="80" stroke="#9EB4A8" strokeWidth="3" strokeLinecap="round" />
            <line x1="72" y1="94" x2="104" y2="94" stroke="#9EB4A8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="148" cy="102" r="24" fill="#E59A1A" stroke="#162620" strokeWidth="2.2" />
            <circle cx="148" cy="102" r="16" fill="#FFFFFF" stroke="#162620" strokeWidth="1.8" />
            <path d="M148 90L153 102L148 114L143 102L148 90Z" fill="#2457D6" />
            <path d="M162 42L165 35L168 42L175 45L168 48L165 55L162 48L155 45L162 42Z" fill="#E59A1A" />
          </svg>
        </div>
      </section>

      {/* Searchable Cheatsheet */}
      <section className="panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Plain-English Cheatsheet</h2>
          <div style={{ position: 'relative', minWidth: 220, flex: '0 1 280px' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-muted)' }}
            />
            <input
              type="search"
              className="text-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search (e.g. loop, list, f-string)…"
              style={{ paddingLeft: 36 }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                fontSize: '0.82rem',
                fontWeight: 600,
                background: category === cat ? 'var(--accent-cobalt)' : 'var(--bg-mint)',
                color: category === cat ? '#FFFFFF' : 'var(--ink-secondary)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="two-col-grid">
          {filteredItems.map((item) => (
            <div
              key={`${item.category}-${item.concept}`}
              style={{
                padding: '14px 16px',
                borderRadius: 12,
                border: '1px solid var(--border-subtle)',
                background: '#FAFBF9',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <strong style={{ fontSize: '0.94rem' }}>{item.concept}</strong>
                <button
                  type="button"
                  className="btn-subtle"
                  onClick={() => handleCopy(item.code)}
                  style={{ minHeight: 28, padding: '3px 9px', fontSize: '0.76rem' }}
                >
                  {copiedCode === item.code ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedCode === item.code ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre
                style={{
                  margin: 0,
                  padding: '9px 11px',
                  borderRadius: 8,
                  background: '#1D242B',
                  color: '#E8EFF5',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  overflowX: 'auto',
                }}
              >
                {item.code}
              </pre>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{item.meaning}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Setup Python on Your Computer */}
      <section className="panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Laptop size={20} style={{ color: 'var(--accent-cobalt)' }} />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Setting Up Python on Your Own Computer</h2>
          </div>

          <div
            style={{
              display: 'inline-flex',
              padding: 4,
              borderRadius: 999,
              background: 'var(--bg-mint)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <button
              type="button"
              onClick={() => setOsTab('mac')}
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                fontSize: '0.84rem',
                fontWeight: 700,
                background: osTab === 'mac' ? '#FFFFFF' : 'transparent',
                color: osTab === 'mac' ? 'var(--ink-primary)' : 'var(--ink-secondary)',
              }}
            >
              Mac
            </button>
            <button
              type="button"
              onClick={() => setOsTab('windows')}
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                fontSize: '0.84rem',
                fontWeight: 700,
                background: osTab === 'windows' ? '#FFFFFF' : 'transparent',
                color: osTab === 'windows' ? 'var(--ink-primary)' : 'var(--ink-secondary)',
              }}
            >
              Windows
            </button>
          </div>
        </div>

        <div className="three-col-grid">
          {COMPUTER_SETUP[osTab].map((step) => (
            <div
              key={step.title}
              style={{
                padding: '16px 18px',
                borderRadius: 12,
                background: 'var(--bg-mint)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <strong style={{ fontSize: '0.94rem' }}>{step.title}</strong>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Where to Go Next */}
      <section className="panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Compass size={20} style={{ color: 'var(--accent-emerald)' }} />
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Where Python Can Take You Next</h2>
        </div>
        <div className="three-col-grid">
          {NEXT_HORIZONS.map((horizon) => (
            <div
              key={horizon.title}
              style={{
                padding: '16px 18px',
                borderRadius: 12,
                background: '#FAFBF9',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <strong style={{ fontSize: '0.94rem', display: 'block', marginBottom: 6 }}>{horizon.title}</strong>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>{horizon.summary}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
