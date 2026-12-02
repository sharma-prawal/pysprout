export type NavSection = 'learn' | 'practice' | 'scripts' | 'debug' | 'guide';

export type ToyType =
  | 'hello-printer'
  | 'variable-jars'
  | 'choice-switches'
  | 'list-basket'
  | 'loop-stepper'
  | 'recipe-machine'
  | 'script-flow';

export interface LessonChallenge {
  id: string;
  title: string;
  prompt: string;
  starterCode: string;
  hint: string;
  expectedDescription: string;
  /** Checks stdout (and optionally code) to verify the learner solved the exercise. */
  validate: (result: { stdout: string; code: string; hasError: boolean }) => {
    passed: boolean;
    feedback: string;
  };
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  duration: string;
  analogyTitle: string;
  analogyBody: string;
  conceptSummary: string[];
  toy: ToyType;
  tryItTitle: string;
  tryItIntro: string;
  starterCode: string;
  tip: string;
  exercises: LessonChallenge[];
}

export interface QuizQuestion {
  id: string;
  topic: 'Basics & Variables' | 'Choices & Logic' | 'Lists, Dicts & Loops' | 'Functions & Debugging';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PracticeExercise {
  id: string;
  title: string;
  level: 'Gentle' | 'Everyday' | 'Stretch';
  topic: string;
  story: string;
  prompt: string;
  starterCode: string;
  hint: string;
  expectedDescription: string;
  validate: (result: { stdout: string; code: string; hasError: boolean }) => {
    passed: boolean;
    feedback: string;
  };
}

export interface ScriptBlueprint {
  id: string;
  title: string;
  filename: string;
  tagline: string;
  category: string;
  whatYouLearn: string[];
  code: string;
  sampleInputs?: string[];
  customizingIdeas: string[];
}

export interface ErrorEntry {
  name: string;
  nickname: string;
  exampleError: string;
  plainEnglish: string;
  commonCause: string;
  howToFix: string;
  brokenSnippet: string;
  fixedSnippet: string;
}

export interface BugCase {
  id: string;
  title: string;
  difficulty: 'Warm-up' | 'Detective' | 'Pro Sleuth';
  story: string;
  clue: string;
  brokenCode: string;
  hint: string;
  validate: (result: { stdout: string; code: string; hasError: boolean }) => {
    passed: boolean;
    feedback: string;
  };
}

export interface FriendlyErrorExplanation {
  errorType: string;
  lineNumber: number | null;
  lineContent: string | null;
  headline: string;
  plainEnglish: string;
  howToFix: string;
  rawTraceback: string;
}

export interface PythonRunResult {
  stdout: string;
  stderr: string;
  hasError: boolean;
  friendlyError: FriendlyErrorExplanation | null;
  durationMs: number;
}
