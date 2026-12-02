import type { ScriptBlueprint } from '../types';

export const SCRIPT_STEPS = [
  {
    step: 1,
    title: 'Create a plain text file ending in .py',
    detail:
      'A Python script isn’t magic — it’s just a plain text file saved with .py at the end, like coffee_budget.py. Avoid Word or Google Docs (they add hidden formatting); use VS Code, IDLE, or any code editor.',
  },
  {
    step: 2,
    title: 'Follow the Input → Process → Output rhythm',
    detail:
      'Put settings or user questions at the top, helper functions in the middle, and the printed summary at the bottom. Future-you will thank you!',
  },
  {
    step: 3,
    title: 'Run it from your Terminal (or editor Play button)',
    detail:
      'Open Terminal (Mac) or Command Prompt (Windows), move into your folder with cd Desktop, and run python3 coffee_budget.py (or python coffee_budget.py on Windows).',
  },
];

export const SCRIPT_BLUEPRINTS: ScriptBlueprint[] = [
  {
    id: 'tip-splitter',
    title: 'Dinner Tip & Split Helper',
    filename: 'dinner_split.py',
    tagline: 'Takes a bill, tip %, and group size and calculates everyone’s exact share.',
    category: 'Everyday Math',
    whatYouLearn: ['float() & int() conversion', 'Clean currency formatting (:.2f)', 'Reusable function'],
    sampleInputs: ['84.50', '18', '3'],
    code: `# dinner_split.py — Run locally with: python3 dinner_split.py

def calculate_share(bill, tip_percent, people):
    tip_amount = bill * (tip_percent / 100)
    grand_total = bill + tip_amount
    per_person = grand_total / people
    return tip_amount, grand_total, per_person

print("=== Dinner Split Helper ===")
bill = float(input("Total bill amount ($): "))
tip_percent = float(input("Tip percentage (e.g. 15 or 18): "))
people = int(input("How many people are splitting? "))

tip, total, each = calculate_share(bill, tip_percent, people)

print(f"\\nTip: \${tip:.2f}")
print(f"Total with tip: \${total:.2f}")
print(f"Each person pays: \${each:.2f}")
`,
    customizingIdeas: [
      'Add a tax percentage input before calculating the tip.',
      'Print a friendly message if tip_percent is 20 or higher.',
    ],
  },
  {
    id: 'passphrase-maker',
    title: 'Memorable Passphrase Maker',
    filename: 'passphrase_maker.py',
    tagline: 'Uses Python’s built-in random module to build strong, easy-to-remember passphrases.',
    category: 'Built-in Modules',
    whatYouLearn: ['import random', 'random.sample() & random.randint()', 'String .join()'],
    code: `# passphrase_maker.py — No extra installs needed!
import random

words = [
    "maple", "cloud", "lantern", "river", "velvet",
    "pebble", "citrus", "comet", "meadow", "teapot",
    "harbor", "breeze", "candle", "clover"
]

def make_passphrase(word_count=3):
    chosen = random.sample(words, word_count)
    number = random.randint(10, 99)
    return "-".join(chosen) + f"-{number}"

print("Here are 3 cozy, strong passphrase ideas:")
for i in range(1, 4):
    print(f"  {i}. {make_passphrase()}")
`,
    customizingIdeas: [
      'Add 5 of your favorite nature or food words to the words list.',
      'Change word_count=3 to 4 for extra security.',
    ],
  },
  {
    id: 'study-quiz',
    title: 'Mini Flashcard Quizzer',
    filename: 'flashcard_quiz.py',
    tagline: 'Quizzes you on a dictionary of questions, tracks your score, and cheers you on.',
    category: 'Interactive Loop',
    whatYouLearn: ['Looping over a dictionary (.items())', 'Score counter', 'Case-insensitive checks'],
    sampleInputs: ['print', 'list', 'def'],
    code: `# flashcard_quiz.py — A tiny study buddy
cards = {
    "Which function shows text on screen?": "print",
    "What stores an ordered collection in [brackets]?": "list",
    "Which keyword starts a function definition?": "def",
}

score = 0
print("=== Python Mini Quiz ===\\n")

for question, answer in cards.items():
    guess = input(question + " ").strip().lower()
    if guess == answer:
        print("Correct! Nice job.\\n")
        score += 1
    else:
        print(f"Good try — the answer is '{answer}'.\\n")

print(f"Final score: {score} out of {len(cards)}")
`,
    customizingIdeas: [
      'Replace the questions with Spanish vocabulary, recipes, or trivia!',
      'Add a percentage calculation at the end: round((score / len(cards)) * 100).',
    ],
  },
  {
    id: 'habit-summary',
    title: 'Weekly Habit Check-In',
    filename: 'habit_summary.py',
    tagline: 'Summarizes daily check-ins, finds your best day, and calculates your weekly average.',
    category: 'Data & Summaries',
    whatYouLearn: ['Dictionary looping', 'sum(), max(), len()', 'Formatted mini report'],
    code: `# habit_summary.py — Daily reading minutes tracker
reading_minutes = {
    "Mon": 15,
    "Tue": 25,
    "Wed": 10,
    "Thu": 30,
    "Fri": 20,
    "Sat": 45,
    "Sun": 35,
}

total = sum(reading_minutes.values())
average = total / len(reading_minutes)
best_day = max(reading_minutes, key=reading_minutes.get)

print("=== Weekly Reading Summary ===")
for day, mins in reading_minutes.items():
    bar = "#" * (mins // 5)
    print(f"{day}: {mins:>2} min  {bar}")

print(f"\\nTotal this week: {total} minutes")
print(f"Daily average:  {average:.1f} minutes")
print(f"Best day:       {best_day} ({reading_minutes[best_day]} min)")
`,
    customizingIdeas: [
      'Change the numbers to match your real week (steps, water glasses, or practice minutes).',
      'Swap "#" for "*" or "•" in the visual bar chart.',
    ],
  },
];
