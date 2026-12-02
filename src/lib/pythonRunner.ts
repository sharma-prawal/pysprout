import type { FriendlyErrorExplanation, PythonRunResult } from '../types';

declare global {
  interface Window {
    loadPyodide?: (config?: { indexURL?: string }) => Promise<PyodideInstance>;
  }
}

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (key: string, value: unknown) => void;
    get: (key: string) => unknown;
  };
}

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js';
const PYODIDE_INDEX = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/';

let pyodidePromise: Promise<PyodideInstance> | null = null;
let engineStatus: 'idle' | 'loading' | 'ready' | 'error' = 'idle';
const statusListeners = new Set<(status: typeof engineStatus) => void>();

function setEngineStatus(next: typeof engineStatus) {
  engineStatus = next;
  statusListeners.forEach((fn) => fn(next));
}

export function subscribeEngineStatus(listener: (status: typeof engineStatus) => void) {
  statusListeners.add(listener);
  listener(engineStatus);
  return () => {
    statusListeners.delete(listener);
  };
}

export function getEngineStatus() {
  return engineStatus;
}

function injectPyodideScript(): Promise<void> {
  if (typeof window.loadPyodide === 'function') {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-pyodide="true"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Could not load Python engine script.')), {
        once: true,
      });
      return;
    }
    const script = document.createElement('script');
    script.src = PYODIDE_CDN;
    script.async = true;
    script.dataset.pyodide = 'true';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not reach the Python engine CDN. Check your internet connection.'));
    document.head.appendChild(script);
  });
}

export async function ensurePyodide(): Promise<PyodideInstance> {
  if (pyodidePromise) return pyodidePromise;
  setEngineStatus('loading');
  pyodidePromise = (async () => {
    try {
      await injectPyodideScript();
      if (typeof window.loadPyodide !== 'function') {
        throw new Error('Python engine failed to initialize.');
      }
      const instance = await window.loadPyodide({ indexURL: PYODIDE_INDEX });
      setEngineStatus('ready');
      return instance;
    } catch (err) {
      pyodidePromise = null;
      setEngineStatus('error');
      throw err;
    }
  })();
  return pyodidePromise;
}

export function translatePythonError(rawTraceback: string, code: string): FriendlyErrorExplanation {
  const lines = rawTraceback.trim().split('\n');
  const lastLine = lines[lines.length - 1] ?? '';

  // Find user line number from <exec> or File "<string>" or line X
  let lineNumber: number | null = null;
  for (let i = lines.length - 1; i >= 0; i--) {
    const match = lines[i].match(/File "(?:<exec>|<string>|main\.py)", line (\d+)/);
    if (match) {
      lineNumber = Number(match[1]);
      break;
    }
    const syntaxMatch = lines[i].match(/line (\d+)/);
    if (syntaxMatch && !lineNumber) {
      lineNumber = Number(syntaxMatch[1]);
    }
  }

  const codeLines = code.split('\n');
  const lineContent =
    lineNumber && lineNumber >= 1 && lineNumber <= codeLines.length ? codeLines[lineNumber - 1] : null;

  const colonIdx = lastLine.indexOf(':');
  const errorType = colonIdx > 0 ? lastLine.slice(0, colonIdx).trim() : lastLine.trim() || 'Error';
  const detail = colonIdx > 0 ? lastLine.slice(colonIdx + 1).trim() : '';

  if (errorType === 'SyntaxError') {
    let howToFix =
      'Check for a missing colon (:) at the end of an if/for/def line, an unclosed quote mark, or a missing closing parenthesis ).';
    if (detail.includes('unterminated string') || detail.includes('EOL')) {
      howToFix = 'You opened a quote (" or \') without closing it on the same line.';
    } else if (detail.includes("expected ':'")) {
      howToFix = 'Add a colon (:) at the very end of your if, elif, else, for, while, or def line.';
    } else if (detail.includes('was never closed')) {
      howToFix = 'You opened a bracket like ( or [ without its matching closing bracket ) or ].';
    }
    return {
      errorType,
      lineNumber,
      lineContent,
      headline: 'Python couldn’t read the grammar here',
      plainEnglish:
        'Before running your code, Python reads every line to make sure the punctuation makes sense. Something small—like a missing quote, bracket, or colon—tripped it up.',
      howToFix,
      rawTraceback,
    };
  }

  if (errorType === 'IndentationError') {
    return {
      errorType,
      lineNumber,
      lineContent,
      headline: 'Spacing at the start of a line is off',
      plainEnglish:
        'Python uses spaces at the beginning of a line to know which lines belong inside an if, for, or def block. One line has too many or too few spaces.',
      howToFix:
        'Use 4 spaces consistently for lines inside a block, and line up sibling statements to the exact same left edge.',
      rawTraceback,
    };
  }

  if (errorType === 'NameError') {
    const varMatch = detail.match(/name '([^']+)' is not defined/);
    const missingName = varMatch ? varMatch[1] : 'that name';
    return {
      errorType,
      lineNumber,
      lineContent,
      headline: `Python doesn’t recognize “${missingName}” yet`,
      plainEnglish: `You asked Python to use “${missingName}”, but no variable or function with that exact spelling exists yet. Remember: Python is case-sensitive, and plain words without quotes are treated as variable names!`,
      howToFix: `Check the spelling of “${missingName}” (uppercase vs. lowercase matters), define it on an earlier line, or wrap it in quotes ("${missingName}") if you meant text.`,
      rawTraceback,
    };
  }

  if (errorType === 'TypeError') {
    return {
      errorType,
      lineNumber,
      lineContent,
      headline: 'Two different types were mixed together',
      plainEnglish:
        'You tried to combine or call two incompatible kinds of data—for example, adding a word ("hello") directly to a number (5), or trying to call something that isn’t a function.',
      howToFix:
        'If joining text and a number, use an f-string like f"Age: {age}" or wrap the number with str(age). If doing math on user input, convert text to a number with int(...) or float(...).',
      rawTraceback,
    };
  }

  if (errorType === 'ValueError') {
    return {
      errorType,
      lineNumber,
      lineContent,
      headline: 'Right type, but the value doesn’t make sense',
      plainEnglish:
        'A function received the kind of value it expected (like text), but the actual contents couldn’t be converted—for example, int("hello") can’t turn letters into a whole number.',
      howToFix: 'Check that any text you pass to int() or float() actually contains digits.',
      rawTraceback,
    };
  }

  if (errorType === 'IndexError') {
    return {
      errorType,
      lineNumber,
      lineContent,
      headline: 'You reached past the end of a list',
      plainEnglish:
        'Lists in Python start counting at 0, not 1! A list with 3 items has positions 0, 1, and 2—asking for position 3 goes one step past the end.',
      howToFix:
        'Remember: first item is [0], last item is [-1], and len(my_list) tells you how many items exist.',
      rawTraceback,
    };
  }

  if (errorType === 'KeyError') {
    return {
      errorType,
      lineNumber,
      lineContent,
      headline: `That label wasn’t found in the dictionary`,
      plainEnglish: `You looked up a key (${detail || 'that name'}) inside a dictionary, but that exact key isn’t stored there.`,
      howToFix:
        'Double-check the spelling of the key, or use my_dict.get("key", "default") so Python returns a safe fallback instead of crashing.',
      rawTraceback,
    };
  }

  if (errorType === 'ZeroDivisionError') {
    return {
      errorType,
      lineNumber,
      lineContent,
      headline: 'Cannot divide by zero',
      plainEnglish: 'Just like in everyday math, dividing any number by 0 isn’t possible in Python.',
      howToFix: 'Check the variable on the right side of / or //, and add an if check before dividing.',
      rawTraceback,
    };
  }

  return {
    errorType,
    lineNumber,
    lineContent,
    headline: `Python ran into a ${errorType}`,
    plainEnglish: detail
      ? `Python stopped with this detail: ${detail}.`
      : 'Something unexpected happened while running this code.',
    howToFix:
      'Look at the highlighted line number first, check spelling and punctuation, or add a print() just before that line to see what values your variables hold.',
    rawTraceback,
  };
}

export interface RunPythonOptions {
  /** Optional list of queued answers when code calls input(). If exhausted, prompts the user. */
  presetInputs?: string[];
  /** Custom prompt handler (falls back to window.prompt). */
  onRequestInput?: (promptText: string) => string | null;
}

export async function runPythonCode(code: string, options: RunPythonOptions = {}): Promise<PythonRunResult> {
  const start = performance.now();
  try {
    const pyodide = await ensurePyodide();
    const queue = [...(options.presetInputs ?? [])];

    const inputHandler = (promptText: unknown) => {
      const label = promptText ? String(promptText) : 'Enter a value for Python:';
      if (queue.length > 0) {
        const next = queue.shift() ?? '';
        return next;
      }
      if (options.onRequestInput) {
        const answer = options.onRequestInput(label);
        return answer ?? '';
      }
      const answer = window.prompt(label, '');
      return answer ?? '';
    };

    pyodide.globals.set('__pysprout_code__', code);
    pyodide.globals.set('__pysprout_input__', inputHandler);

    const wrapper = `
import sys, io, builtins, traceback

__stdout_buf = io.StringIO()
__old_stdout = sys.stdout
__old_input = builtins.input

def __safe_input(prompt=""):
    if prompt:
        __stdout_buf.write(str(prompt))
    val = __pysprout_input__(prompt)
    __stdout_buf.write(str(val) + "\\n")
    return str(val)

sys.stdout = __stdout_buf
builtins.input = __safe_input

__err_text = ""
try:
    __compiled = compile(__pysprout_code__, "main.py", "exec")
    __ns = {"__name__": "__main__"}
    exec(__compiled, __ns)
except Exception:
    __err_text = traceback.format_exc()
finally:
    sys.stdout = __old_stdout
    builtins.input = __old_input

(__stdout_buf.getvalue(), __err_text)
`;

    const rawResult = (await pyodide.runPythonAsync(wrapper)) as {
      toJs?: () => [string, string];
    };
    const tuple = typeof rawResult?.toJs === 'function' ? rawResult.toJs() : ['', ''];
    const stdout = String(tuple[0] ?? '');
    const stderr = String(tuple[1] ?? '');
    const durationMs = Math.round(performance.now() - start);

    if (stderr.trim()) {
      return {
        stdout,
        stderr,
        hasError: true,
        friendlyError: translatePythonError(stderr, code),
        durationMs,
      };
    }

    return {
      stdout,
      stderr: '',
      hasError: false,
      friendlyError: null,
      durationMs,
    };
  } catch (err) {
    const durationMs = Math.round(performance.now() - start);
    const message = err instanceof Error ? err.message : String(err);
    return {
      stdout: '',
      stderr: message,
      hasError: true,
      friendlyError: {
        errorType: 'EngineNotice',
        lineNumber: null,
        lineContent: null,
        headline: 'Python engine couldn’t start right now',
        plainEnglish: message,
        howToFix:
          'PySprout runs real Python in your browser using Pyodide. Make sure you’re connected to the internet on first load, then tap Run again.',
        rawTraceback: message,
      },
      durationMs,
    };
  }
}
