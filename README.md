# PySprout — Gentle, Interactive Python 🌱

> A web-first, mobile-ready interactive Python learning studio for complete beginners — with playable concept cinematics, live Python 3 in the browser, quizzes, script building, debugging practice, and a Python-only AI tutor.

**Live:** [pysprout.vercel.app](https://pysprout.vercel.app)

<p align="center">
  <img src="docs/screenshots/desktop-learn.jpg" width="44%" alt="PySprout welcome screen and lesson path on desktop" />
  <img src="docs/screenshots/desktop-lesson-cinematic.jpg" width="44%" alt="Interactive concept cinematic alongside the live Python workbench" />
  <img src="docs/screenshots/mobile-learn.jpg" width="10%" alt="PySprout responsive mobile layout" />
</p>

<p align="center">
  <img src="docs/screenshots/desktop-practice.jpg" width="32%" alt="Quizzes & Practice with topic filters and coding exercises" />
  <img src="docs/screenshots/desktop-scripts.jpg" width="32%" alt="Script Studio with runnable and downloadable .py blueprints" />
  <img src="docs/screenshots/desktop-assistant.jpg" width="32%" alt="Bug Detective lab with Sprout Buddy AI assistant open" />
</p>

Built for non-coders and first-time learners who want to understand how Python thinks without staring at an intimidating wall of terminal errors or complex IDE panels.

## What’s inside

| Space | What she learns |
|---|---|
| **Learn (7 Lessons)** | `print()` & comments, variables & f-strings, `if`/`elif`/`else`, lists & dicts, loops, functions, and `input()` scripts — each with a **Watch Story** cinematic, **Play With Toy**, and multiple exercises |
| **Quizzes & Practice** | 14 quick multiple-choice & “predict the output” checks with plain-English explanations, plus 6 everyday coding exercises |
| **Script Studio** | How `.py` scripts work (`Input → Process → Output`), 4 practical starter blueprints (*Dinner Split*, *Passphrase Maker*, *Flashcard Quiz*, *Habit Summary*), a blank scratchpad, and one-click **Save .py** download |
| **Bug Detective** | Interactive traceback anatomy (read from the bottom up), 5 hands-on bug hunt cases, an 8-error beginner decoder, and a search-query cleaner for researching issues |
| **Field Guide** | Searchable plain-English cheatsheet with one-click copy, Mac & Windows local setup steps, and where to explore next |
| **Sprout Buddy (AI Tutor)** | Floating assistant powered by Groq (`llama-3.3-70b-versatile`) via a server-side proxy, strictly scoped to Python questions and PySprout help |

## Highlights

- **Real Python 3 in the browser:** Powered by Pyodide (WebAssembly), so every `print()`, loop, list, function, and `input()` runs live with zero installation required.
- **Plain-English Error Translator:** Catches Python tracebacks (`SyntaxError`, `IndentationError`, `NameError`, `TypeError`, `IndexError`, `KeyError`, `ValueError`, `ZeroDivisionError`) and translates them into calm, line-specific guidance before letting you peek at the raw traceback.
- **Playable Concept Cinematics:** Every lesson includes a step-by-step animated story (*Play Story*, *Step*, *Replay*) plus a hands-on interactive toy.
- **Strictly Scoped AI Assistant:** `api/chat.js` keeps `GROQ_API_KEY` server-side on Vercel and enforces a Python-and-PySprout-only guardrail (covering both app lessons and broader Python topics like tuples, classes, or pandas), with a built-in zero-key tutor fallback for offline/local use.
- **Cozy, Calm Aesthetic:** Three selectable sunlit botanical moods (*Mint Meadow*, *Honey Peach*, *Lavender Mist*) paired with crisp editorial illustrations.
- **Web-First, Mobile-Ready:** Responsive desktop split-workbench that adapts into a 5-tab mobile bottom bar with `100dvh`, safe-area padding, `16px` input sizing (no iOS Safari auto-zoom), a quick-symbol key bar (`4 spaces`, `:`, `()`, `""`, `f""`, `=`, `#`), and PWA installability.
- **Progress Saved Locally:** Completed lessons, solved exercises, and mood preferences stay in `localStorage` with no accounts or tracking.

## Built with

React · TypeScript · Vite · CodeMirror 6 · Pyodide (WebAssembly) · Groq (Llama 3.3) · Vercel Serverless Functions

## Run locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

## Environment variables

- **Vercel (recommended for production):** Add `GROQ_API_KEY` under **Project Settings → Environment Variables**. [api/chat.js](api/chat.js) reads it server-side so your key is never exposed in the browser bundle.
- **Local Vite dev (optional):** Create `.env.local` with `VITE_GROQ_API_KEY=gsk_...`, or paste a key directly inside Sprout Buddy’s settings gear (stored only in browser `localStorage`). Without a key, Sprout Buddy falls back to its built-in Python tutor.

## License

Code is released under the [MIT License](LICENSE). Custom generated illustrations in `public/assets/` and written curriculum content are © Prawal Sharma, all rights reserved.
