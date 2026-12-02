export interface CheatItem {
  category: string;
  concept: string;
  code: string;
  meaning: string;
}

export const CHEATSHEET_ITEMS: CheatItem[] = [
  {
    category: 'Basics',
    concept: 'Show text or results',
    code: 'print("Hello!")',
    meaning: 'Displays a message or value on screen.',
  },
  {
    category: 'Basics',
    concept: 'Leave a note for humans',
    code: '# This is a comment',
    meaning: 'Ignored by Python; explains why you wrote a line.',
  },
  {
    category: 'Basics',
    concept: 'Ask the user something',
    code: 'name = input("Your name? ")',
    meaning: 'Pauses and saves whatever the user types (always as text).',
  },
  {
    category: 'Variables & Text',
    concept: 'Store a value',
    code: 'tea = "oolong"\ncups = 2',
    meaning: 'Saves values under reusable names.',
  },
  {
    category: 'Variables & Text',
    concept: 'Drop variables into text',
    code: 'f"Ordered {cups} {tea}"',
    meaning: 'An f-string inserts variables cleanly inside { }.',
  },
  {
    category: 'Variables & Text',
    concept: 'Clean up typed text',
    code: 'word.strip().lower()',
    meaning: 'Removes outer spaces and converts text to lowercase.',
  },
  {
    category: 'Numbers & Conversion',
    concept: 'Convert text to numbers',
    code: 'int("5")   # 5\nfloat("4.5") # 4.5',
    meaning: 'Needed before doing math on input() text.',
  },
  {
    category: 'Numbers & Conversion',
    concept: 'Round decimals nicely',
    code: 'round(3.14159, 2)  # 3.14',
    meaning: 'Rounds a decimal to 2 places.',
  },
  {
    category: 'Choices',
    concept: 'If / Elif / Else',
    code: 'if score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("Keep going")',
    meaning: 'Runs only the first matching indented block.',
  },
  {
    category: 'Choices',
    concept: 'Comparisons',
    code: '==  !=  >  <  >=  <=',
    meaning: 'Equal, not equal, greater, less, and inclusive bounds.',
  },
  {
    category: 'Lists & Dicts',
    concept: 'Create & add to a list',
    code: 'items = ["pen", "book"]\nitems.append("tea")',
    meaning: 'Ordered collection; starts at index [0].',
  },
  {
    category: 'Lists & Dicts',
    concept: 'Count or sort items',
    code: 'len(items)\nsorted(items)',
    meaning: 'len() counts items; sorted() returns an ordered copy.',
  },
  {
    category: 'Lists & Dicts',
    concept: 'Dictionary (key → value)',
    code: 'cat = {"name": "Miso", "age": 2}\ncat.get("name")',
    meaning: 'Stores labeled pairs; .get() safely avoids KeyError.',
  },
  {
    category: 'Loops & Functions',
    concept: 'Loop over a list',
    code: 'for item in items:\n    print(item)',
    meaning: 'Runs the indented code once per item.',
  },
  {
    category: 'Loops & Functions',
    concept: 'Repeat N times',
    code: 'for i in range(5):\n    print(i)',
    meaning: 'Counts 0, 1, 2, 3, 4.',
  },
  {
    category: 'Loops & Functions',
    concept: 'Define a function',
    code: 'def double(n):\n    return n * 2',
    meaning: 'Saves reusable steps and hands back the result.',
  },
];

export const COMPUTER_SETUP = {
  mac: [
    {
      title: '1. Install Python 3',
      body: 'Visit python.org/downloads and download the macOS installer, or check if Terminal already has it by typing python3 --version.',
    },
    {
      title: '2. Pick a friendly editor',
      body: 'Python comes with a tiny built-in editor called IDLE (great for day one!). When you’re ready for more comfort, install free VS Code + the official Python extension.',
    },
    {
      title: '3. Run your first file',
      body: 'Save a file like hello.py on your Desktop, open Terminal, type cd ~/Desktop, then run python3 hello.py.',
    },
  ],
  windows: [
    {
      title: '1. Install Python 3 (important checkbox!)',
      body: 'Download Python from python.org/downloads. On the very first installer screen, check the box “Add python.exe to PATH” before clicking Install Now.',
    },
    {
      title: '2. Pick a friendly editor',
      body: 'Search your Start menu for IDLE (included automatically) or install free VS Code + the official Python extension.',
    },
    {
      title: '3. Run your first file',
      body: 'Save hello.py on your Desktop, open Command Prompt or PowerShell, type cd Desktop, then run python hello.py.',
    },
  ],
};

export const NEXT_HORIZONS = [
  {
    title: 'Automate Boring Chores',
    summary: 'Rename 200 photos at once, organize messy Downloads folders, or clean up CSV spreadsheets using pathlib and csv.',
  },
  {
    title: 'Play With Creative Graphics',
    summary: 'Try Python’s built-in turtle module to draw geometric flowers, spirals, and cozy pixel art with loops.',
  },
  {
    title: 'Build Tiny Web & Data Projects',
    summary: 'Analyze your Spotify history or reading log with pandas, or build simple interactive pages with Streamlit.',
  },
];
