import { useCallback, useEffect, useState } from 'react';
import { Sprout, BookOpen, Trophy, FileCode2, Bug, BookMarked } from 'lucide-react';
import { LESSONS } from './data/lessons';
import { ensurePyodide, subscribeEngineStatus } from './lib/pythonRunner';
import type { NavSection } from './types';
import { LearnView } from './components/LearnView';
import { PracticeView } from './components/PracticeView';
import { ScriptStudioView } from './components/ScriptStudioView';
import { BugDetectiveView } from './components/BugDetectiveView';
import { GuideView } from './components/GuideView';
import { AssistantWidget } from './components/AssistantWidget';

const STORAGE_KEY = 'pysprout_completed_v1';
const PRACTICE_STORAGE_KEY = 'pysprout_practice_v1';

const NAV_ITEMS: { id: NavSection; label: string; shortLabel: string; icon: typeof BookOpen }[] = [
  { id: 'learn', label: 'Learn', shortLabel: 'Learn', icon: BookOpen },
  { id: 'practice', label: 'Quizzes & Practice', shortLabel: 'Quizzes', icon: Trophy },
  { id: 'scripts', label: 'Script Studio', shortLabel: 'Scripts', icon: FileCode2 },
  { id: 'debug', label: 'Bug Detective', shortLabel: 'Debug', icon: Bug },
  { id: 'guide', label: 'Field Guide', shortLabel: 'Guide', icon: BookMarked },
];

export function App() {
  const [section, setSection] = useState<NavSection>('learn');
  const [engineStatus, setEngineStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [lessonContext, setLessonContext] = useState<{
    lessonNumber?: number;
    lessonTitle?: string;
    exercisePrompt?: string;
    exerciseHint?: string;
  }>({});

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [solvedExercises, setSolvedExercises] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PRACTICE_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const unsub = subscribeEngineStatus(setEngineStatus);
    const timer = setTimeout(() => {
      void ensurePyodide().catch(() => {
        // Error state is handled cleanly inside PythonWorkbench if offline
      });
    }, 800);
    return () => {
      unsub();
      clearTimeout(timer);
    };
  }, []);

  const markCompleted = (lessonId: string) => {
    setCompletedIds((prev) => {
      if (prev.includes(lessonId)) return prev;
      const next = [...prev, lessonId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const markPracticeSolved = (exerciseId: string) => {
    setSolvedExercises((prev) => {
      if (prev.includes(exerciseId)) return prev;
      const next = [...prev, exerciseId];
      try {
        localStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const navigateTo = (next: NavSection) => {
    setSection(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLessonContextChange = useCallback(
    (info: {
      lessonNumber: number;
      lessonTitle: string;
      exercisePrompt?: string;
      exerciseHint?: string;
    }) => {
      setLessonContext(info);
    },
    []
  );

  return (
    <div className="app-shell">
      {/* Web-First Sticky Top Navigation */}
      <header className="top-header">
        <div className="top-header-inner">
          <button type="button" className="brand-mark" onClick={() => navigateTo('learn')}>
            <div className="brand-badge">
              <Sprout size={20} />
            </div>
            <div>
              <div className="brand-title">PySprout</div>
              <div className="brand-sub">Gentle Python Studio</div>
            </div>
          </button>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-pill ${active ? 'active' : ''}`}
                  onClick={() => navigateTo(item.id)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="progress-chip tabular" title="Python engine and lesson progress">
            <span
              className="progress-dot"
              style={{
                background:
                  engineStatus === 'ready'
                    ? 'var(--accent-emerald)'
                    : engineStatus === 'error'
                      ? 'var(--accent-coral)'
                      : 'var(--accent-marigold)',
              }}
            />
            <span>
              {completedIds.length}/{LESSONS.length} lessons
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {section === 'learn' && (
          <LearnView
            completedIds={completedIds}
            onMarkCompleted={markCompleted}
            onNavigateScripts={() => navigateTo('scripts')}
            onNavigatePractice={() => navigateTo('practice')}
            onLessonContextChange={handleLessonContextChange}
          />
        )}
        {section === 'practice' && (
          <PracticeView
            solvedExercises={solvedExercises}
            onSolveExercise={markPracticeSolved}
          />
        )}
        {section === 'scripts' && <ScriptStudioView />}
        {section === 'debug' && <BugDetectiveView />}
        {section === 'guide' && <GuideView />}
      </main>

      {/* Floating Python & App-Only AI Assistant */}
      <AssistantWidget
        context={{
          section,
          activeLessonNumber: lessonContext.lessonNumber,
          activeLessonTitle: lessonContext.lessonTitle,
          activeExercisePrompt: lessonContext.exercisePrompt,
          activeExerciseHint: lessonContext.exerciseHint,
        }}
        onNavigate={navigateTo}
      />

      {/* Mobile-Secondary Native Bottom Tab Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-btn ${active ? 'active' : ''}`}
              onClick={() => navigateTo(item.id)}
            >
              <Icon size={19} />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
