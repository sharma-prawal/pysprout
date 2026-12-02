import { useEffect, useRef, useState } from 'react';
import { MessageCircleHeart, X, Send, Settings, Sparkles, ArrowRight, Sprout } from 'lucide-react';
import {
  askAssistant,
  getEnvGroqKey,
  type AssistantContext,
  type AssistantReply,
  type AssistantSettings,
} from '../lib/assistantEngine';
import type { NavSection } from '../types';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  codeExample?: string;
  action?: { label: string; section: NavSection };
  outOfScope?: boolean;
}

interface AssistantWidgetProps {
  context: AssistantContext;
  onNavigate: (section: NavSection) => void;
}

const SETTINGS_STORAGE_KEY = 'pysprout_assistant_settings_v1';

const STARTER_PROMPTS = [
  'What is a variable?',
  'Hint for this lesson',
  'Why did I get a TypeError?',
  'Where are the quizzes?',
];

function renderFormattedText(text: string) {
  // Split fenced ```python ... ``` blocks cleanly so Groq snippets render in crisp dark code boxes
  const segments = text.split(/(```[\s\S]*?```)/g);
  return segments.map((seg, i) => {
    if (seg.startsWith('```') && seg.endsWith('```')) {
      const inner = seg.replace(/^```[a-zA-Z]*\n?/, '').replace(/```$/, '').trim();
      return (
        <pre
          key={i}
          style={{
            margin: '4px 0',
            padding: '9px 11px',
            borderRadius: 8,
            background: '#1D242B',
            color: '#E8EFF5',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            overflowX: 'auto',
          }}
        >
          {inner}
        </pre>
      );
    }

    const parts = seg.split(/(`[^`]+`)/g);
    return (
      <div key={i} style={{ whiteSpace: 'pre-wrap' }}>
        {parts.map((part, j) =>
          part.startsWith('`') && part.endsWith('`') && part.length > 2 ? (
            <code key={j}>{part.slice(1, -1)}</code>
          ) : (
            <span key={j}>{part}</span>
          )
        )}
      </div>
    );
  });
}

export function AssistantWidget({ context, onNavigate }: AssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [inputText, setInputText] = useState('');
  const [thinking, setThinking] = useState(false);
  const envGroqDetected = Boolean(getEnvGroqKey());

  const [settings, setSettings] = useState<AssistantSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as AssistantSettings;
    } catch {
      // Ignore storage errors
    }
    return {
      provider: 'groq',
      apiKey: '',
      groqModel: 'llama-3.3-70b-versatile',
    };
  });

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hi! I’m Sprout Buddy. Ask me anything about Python basics, fixing an error, or finding something inside PySprout.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const saveSettings = (next: AssistantSettings) => {
    setSettings(next);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const activeModeLabel = (() => {
    if (settings.provider === 'groq') {
      return 'Groq AI · Python & App only';
    }
    if (settings.provider !== 'builtin' && settings.apiKey.trim()) {
      return `${settings.provider.toUpperCase()} · Python & App only`;
    }
    return 'Built-in Tutor · Python & App only';
  })();

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? inputText).trim();
    if (!query || thinking) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };

    const historySnapshot = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setThinking(true);

    const reply: AssistantReply = await askAssistant(query, context, settings, historySnapshot);

    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: reply.text,
      codeExample: reply.codeExample,
      action: reply.action,
      outOfScope: reply.outOfScope,
    };

    setMessages((prev) => [...prev, botMsg]);
    setThinking(false);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          className="assistant-fab"
          onClick={() => setIsOpen(true)}
          aria-label="Open Sprout Buddy Python assistant"
        >
          <MessageCircleHeart size={20} />
          <span>Ask Sprout Buddy</span>
        </button>
      )}

      {/* Assistant Drawer */}
      {isOpen && (
        <section
          className="assistant-drawer panel"
          aria-label="Sprout Buddy Python Assistant"
        >
          {/* Header */}
          <div
            style={{
              padding: '14px 16px',
              background: 'var(--bg-mint)',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: '#FFFFFF',
                  border: '1px solid var(--border-strong)',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--accent-emerald)',
                }}
              >
                <Sprout size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>Sprout Buddy</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--ink-secondary)' }}>
                  {activeModeLabel}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                type="button"
                className="btn-subtle"
                onClick={() => setShowSettings((s) => !s)}
                title="Connect free Groq API key or switch mode"
                style={{ padding: '6px 8px', minHeight: 32 }}
              >
                <Settings size={15} />
              </button>
              <button
                type="button"
                className="btn-subtle"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                style={{ padding: '6px 8px', minHeight: 32 }}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Groq / AI Settings */}
          {showSettings && (
            <div
              style={{
                padding: '12px 16px',
                background: '#FAFBF9',
                borderBottom: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                fontSize: '0.82rem',
              }}
            >
              <div style={{ fontWeight: 700 }}>Connect Free Groq API Key (Optional)</div>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '0.78rem' }}>
                Select <strong>Groq</strong> and paste your free <code>gsk_…</code> key (stored only in your browser), or set <code>VITE_GROQ_API_KEY</code> in <code>.env.local</code>.
              </p>
              <select
                className="text-input"
                value={settings.provider}
                onChange={(e) =>
                  saveSettings({
                    ...settings,
                    provider: e.target.value as AssistantSettings['provider'],
                  })
                }
                style={{ padding: '7px 10px', fontSize: '0.84rem' }}
              >
                <option value="groq">Groq (Free Tier — fast Llama 3.3)</option>
                <option value="builtin">Built-in Python Tutor (No key needed)</option>
                <option value="gemini">Google Gemini API</option>
                <option value="openai">OpenAI API</option>
              </select>

              {settings.provider === 'groq' && (
                <select
                  className="text-input"
                  value={settings.groqModel ?? 'llama-3.3-70b-versatile'}
                  onChange={(e) =>
                    saveSettings({
                      ...settings,
                      groqModel: e.target.value as AssistantSettings['groqModel'],
                    })
                  }
                  style={{ padding: '7px 10px', fontSize: '0.84rem' }}
                >
                  <option value="llama-3.3-70b-versatile">llama-3.3-70b-versatile (Best quality)</option>
                  <option value="llama-3.1-8b-instant">llama-3.1-8b-instant (Ultra-fast)</option>
                </select>
              )}

              {settings.provider !== 'builtin' && (
                <input
                  type="password"
                  className="text-input"
                  value={settings.apiKey}
                  onChange={(e) => saveSettings({ ...settings, apiKey: e.target.value })}
                  placeholder={
                    settings.provider === 'groq'
                      ? envGroqDetected
                        ? 'Using VITE_GROQ_API_KEY from .env (or paste override)'
                        : 'Paste Groq API key (gsk_...)'
                      : 'Paste API key (stored locally in your browser)'
                  }
                  style={{ padding: '7px 10px', fontSize: '0.84rem' }}
                />
              )}
            </div>
          )}

          {/* Messages */}
          <div
            ref={scrollRef}
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              background: '#FAFBF9',
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '88%',
                  padding: '10px 13px',
                  borderRadius: '14px',
                  background:
                    msg.role === 'user'
                      ? 'var(--accent-cobalt)'
                      : msg.outOfScope
                        ? 'var(--accent-marigold-soft)'
                        : '#FFFFFF',
                  color: msg.role === 'user' ? '#FFFFFF' : 'var(--ink-primary)',
                  border:
                    msg.role === 'user'
                      ? 'none'
                      : msg.outOfScope
                        ? '1px solid #F2D79B'
                        : '1px solid var(--border-subtle)',
                  fontSize: '0.88rem',
                  lineHeight: 1.48,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                {renderFormattedText(msg.text)}

                {msg.codeExample && (
                  <pre
                    style={{
                      margin: 0,
                      padding: '9px 11px',
                      borderRadius: 8,
                      background: '#1D242B',
                      color: '#E8EFF5',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      overflowX: 'auto',
                    }}
                  >
                    {msg.codeExample}
                  </pre>
                )}

                {msg.action && (
                  <button
                    type="button"
                    className="btn-subtle"
                    onClick={() => {
                      onNavigate(msg.action!.section);
                      setIsOpen(false);
                    }}
                    style={{ width: 'fit-content', fontSize: '0.8rem' }}
                  >
                    <span>{msg.action.label}</span>
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>
            ))}

            {thinking && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '8px 12px',
                  borderRadius: 12,
                  background: '#FFFFFF',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.82rem',
                  color: 'var(--ink-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Sparkles size={14} />
                <span>Thinking…</span>
              </div>
            )}
          </div>

          {/* Quick Starter Chips */}
          <div
            style={{
              padding: '8px 12px',
              background: '#FFFFFF',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              gap: 6,
              overflowX: 'auto',
            }}
          >
            {STARTER_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendMessage(q)}
                style={{
                  padding: '5px 10px',
                  borderRadius: 999,
                  background: 'var(--bg-mint)',
                  color: 'var(--ink-secondary)',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            style={{
              padding: '10px 12px',
              background: '#FFFFFF',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              gap: 8,
              alignItems: 'center',
            }}
          >
            <input
              type="text"
              className="text-input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about Python or this app…"
              style={{ flex: 1, padding: '8px 12px' }}
            />
            <button
              type="submit"
              className="btn-primary"
              disabled={!inputText.trim() || thinking}
              aria-label="Send question"
              style={{ padding: '8px 12px', minHeight: 38 }}
            >
              <Send size={16} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
