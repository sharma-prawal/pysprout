import type { BugCase, ErrorEntry } from '../types';

export interface TracebackPart {
  id: string;
  label: string;
  codeLine: string;
  explanation: string;
}

export const TRACEBACK_ANATOMY: TracebackPart[] = [
  {
    id: 'header',
    label: '1. The Header',
    codeLine: 'Traceback (most recent call last):',
    explanation:
      'Ignore the scary word “Traceback”! It simply means: “Here is the breadcrumb trail of what Python was doing right before it paused.” Always read from the bottom up.',
  },
  {
    id: 'location',
    label: '2. The File & Line Number',
    codeLine: '  File "coffee_order.py", line 4, in <module>',
    explanation:
      'Your treasure map! Look right here for the line number (line 4). That’s the exact line in your script where Python ran into trouble.',
  },
  {
    id: 'offender',
    label: '3. The Exact Line',
    codeLine: '    print("Total: " + total)',
    explanation:
      'Python kindly copies the suspicious line for you so you don’t even have to hunt for it.',
  },
  {
    id: 'bottom',
    label: '4. The Golden Last Line',
    codeLine: 'TypeError: can only concatenate str (not "int") to str',
    explanation:
      'Start here every time! The word before the colon (TypeError) names the category of problem, and the message after it explains what went wrong.',
  },
];

export const ERROR_DICTIONARY: ErrorEntry[] = [
  {
    name: 'SyntaxError',
    nickname: 'The Grammar Hiccup',
    exampleError: "SyntaxError: expected ':'",
    plainEnglish: 'Python spotted a punctuation typo before it could even start running the script.',
    commonCause: 'Missing colon (:) after if/for/def, an unclosed quote, or a missing closing parenthesis ).',
    howToFix: 'Look at the highlighted line — and also check the line right above it for an unclosed bracket or quote.',
    brokenSnippet: `if age >= 18\n    print("Adult")`,
    fixedSnippet: `if age >= 18:\n    print("Adult")`,
  },
  {
    name: 'IndentationError',
    nickname: 'The Misaligned Margin',
    exampleError: 'IndentationError: expected an indented block',
    plainEnglish: 'The spaces at the start of a line don’t line up the way Python expects.',
    commonCause: 'Forgetting to indent under an if/for/def line, or accidentally adding an extra space.',
    howToFix: 'Use 4 spaces consistently inside blocks, and keep lines in the same block aligned on the left.',
    brokenSnippet: `for name in ["Ada", "Lin"]:\nprint(name)`,
    fixedSnippet: `for name in ["Ada", "Lin"]:\n    print(name)`,
  },
  {
    name: 'NameError',
    nickname: 'The Mystery Label',
    exampleError: "NameError: name 'usr_name' is not defined",
    plainEnglish: 'You used a variable or function name Python hasn’t seen yet.',
    commonCause: 'A small spelling typo, wrong capitalization (Name vs name), or forgetting quotes around text.',
    howToFix: 'Check spelling letter by letter, or define the variable on an earlier line.',
    brokenSnippet: `greeting = "Hello"\nprint(greting)`,
    fixedSnippet: `greeting = "Hello"\nprint(greeting)`,
  },
  {
    name: 'TypeError',
    nickname: 'The Mismatched Ingredients',
    exampleError: 'TypeError: unsupported operand type(s) for +: \'int\' and \'str\'',
    plainEnglish: 'You asked Python to combine two incompatible types (like adding a number to a word).',
    commonCause: 'Using + between text and a number, or doing math on input() text without int().',
    howToFix: 'Use an f-string f"Total: {total}" instead of +, or convert text with int() / float().',
    brokenSnippet: `age = 24\nprint("Age: " + age)`,
    fixedSnippet: `age = 24\nprint(f"Age: {age}")`,
  },
  {
    name: 'ValueError',
    nickname: 'Right Box, Wrong Contents',
    exampleError: "ValueError: invalid literal for int() with base 10: 'twenty'",
    plainEnglish: 'The function got the type it wanted (text), but the value inside couldn’t be converted.',
    commonCause: 'Passing letters like "hello" or "$12" into int() or float().',
    howToFix: 'Make sure the text only contains digits (and strip symbols like $ before converting).',
    brokenSnippet: `price = int("$15")`,
    fixedSnippet: `price = int("15")`,
  },
  {
    name: 'IndexError',
    nickname: 'Off the Edge of the List',
    exampleError: 'IndexError: list index out of range',
    plainEnglish: 'You asked for an item position that doesn’t exist in the list.',
    commonCause: 'Forgetting that Python counts from 0 — a 3-item list only has positions 0, 1, and 2.',
    howToFix: 'Remember [0] is the first item and [-1] is the last item.',
    brokenSnippet: `colors = ["sage", "cobalt", "gold"]\nprint(colors[3])`,
    fixedSnippet: `colors = ["sage", "cobalt", "gold"]\nprint(colors[2])`,
  },
  {
    name: 'KeyError',
    nickname: 'Missing Card Label',
    exampleError: "KeyError: 'email'",
    plainEnglish: 'You looked up a key in a dictionary, and that exact key isn’t there.',
    commonCause: 'Misspelling the key or asking for a field that wasn’t added yet.',
    howToFix: 'Check the key name or use profile.get("email", "Not provided") safely.',
    brokenSnippet: `user = {"name": "Nina"}\nprint(user["email"])`,
    fixedSnippet: `user = {"name": "Nina"}\nprint(user.get("email", "No email"))`,
  },
  {
    name: 'ZeroDivisionError',
    nickname: 'Dividing by Nothing',
    exampleError: 'ZeroDivisionError: division by zero',
    plainEnglish: 'Your math tried to divide a number by 0.',
    commonCause: 'A counter or group size variable turned out to be 0.',
    howToFix: 'Check with if count > 0: before dividing.',
    brokenSnippet: `people = 0\nprint(50 / people)`,
    fixedSnippet: `people = 2\nprint(50 / people)`,
  },
];

export const BUG_CASES: BugCase[] = [
  {
    id: 'bug-1',
    title: 'Case 1: The Forgotten Punctuation',
    difficulty: 'Warm-up',
    story: 'Mia wrote a cheerful morning checker, but Python refused to even start it.',
    clue: 'Run the code first! Notice which line the SyntaxError points to.',
    brokenCode: `coffee_cups = 1

if coffee_cups >= 1
    print("Ready to start the day!")`,
    hint: 'Every if line needs a colon (:) right at the end.',
    validate: ({ stdout, hasError }) => {
      if (hasError) {
        return { passed: false, feedback: 'Still hitting an error — look at the end of the if line!' };
      }
      if (stdout.includes('Ready to start the day!')) {
        return { passed: true, feedback: 'Case solved! Missing colons are the #1 beginner typo — now you’ll spot them in 2 seconds.' };
      }
      return { passed: false, feedback: 'Make sure it prints "Ready to start the day!".' };
    },
  },
  {
    id: 'bug-2',
    title: 'Case 2: The Text-Plus-Number Clash',
    difficulty: 'Warm-up',
    story: 'This receipt printer is trying to glue text and a number together with +.',
    clue: 'Python refuses to guess whether + means math or gluing words.',
    brokenCode: `items = 3
print("You have " + items + " items in your basket.")`,
    hint: 'Switch to an f-string: print(f"You have {items} items in your basket.") — it’s cleaner too!',
    validate: ({ stdout, hasError }) => {
      if (hasError) {
        return { passed: false, feedback: 'Still getting a TypeError — try wrapping items in str(items) or using an f-string.' };
      }
      if (stdout.includes('You have 3 items')) {
        return { passed: true, feedback: 'Solved! f-strings automatically turn numbers into clean text.' };
      }
      return { passed: false, feedback: 'Print "You have 3 items in your basket."' };
    },
  },
  {
    id: 'bug-3',
    title: 'Case 3: The Spelling Ghost',
    difficulty: 'Detective',
    story: 'A playlist counter keeps crashing with a NameError right before printing.',
    clue: 'Compare the variable name on line 1 with line 4 very carefully.',
    brokenCode: `favorite_song = "Paper Planes"
plays = 5

print(f"Playing {favourite_song} ({plays} plays)")`,
    hint: 'Line 1 spells it favorite_song (US spelling), while line 4 has favourite_song!',
    validate: ({ stdout, hasError }) => {
      if (hasError) {
        return { passed: false, feedback: 'Check the spelling of the variable inside { }!' };
      }
      if (stdout.includes('Paper Planes') && stdout.includes('5')) {
        return { passed: true, feedback: 'Great catch! One single letter difference causes a NameError.' };
      }
      return { passed: false, feedback: 'Make sure it prints the song name and play count.' };
    },
  },
  {
    id: 'bug-4',
    title: 'Case 4: Counting From One',
    difficulty: 'Detective',
    story: 'This script wants to print the last snack in the list, but crashes with IndexError.',
    clue: 'Remember where Python starts counting list positions!',
    brokenCode: `snacks = ["apple", "pretzels", "tea"]
last_snack = snacks[3]
print("Last snack:", last_snack)`,
    hint: 'A 3-item list has indexes 0, 1, and 2 (or use snacks[-1] to always grab the last item!).',
    validate: ({ stdout, hasError }) => {
      if (hasError) {
        return { passed: false, feedback: 'Index 3 is still out of range — remember Python starts at 0!' };
      }
      if (stdout.includes('tea')) {
        return { passed: true, feedback: 'Case closed! snacks[2] or snacks[-1] grabs "tea" safely.' };
      }
      return { passed: false, feedback: 'Print "Last snack: tea".' };
    },
  },
  {
    id: 'bug-5',
    title: 'Case 5: The Quiet Logic Bug',
    difficulty: 'Pro Sleuth',
    story: 'No crash this time — Python runs fine, yet the total is completely wrong! It should print 60, not 30.',
    clue: 'Add a print(f"Now adding {price}, total is {total}") inside the loop to watch what’s happening!',
    brokenCode: `cart = [10, 20, 30]
total = 0

for price in cart:
    total = price

print("Cart total:", total)`,
    hint: 'Line 5 overwrites total = price instead of adding to it (total = total + price or total += price).',
    validate: ({ stdout, hasError }) => {
      if (hasError) {
        return { passed: false, feedback: 'Fix any syntax error first, then check the math.' };
      }
      if (stdout.includes('60')) {
        return {
          passed: true,
          feedback: 'Master detective! Logic bugs don’t crash, so print() checkpoints are your superpower.',
        };
      }
      return { passed: false, feedback: 'The cart total should add 10 + 20 + 30 to equal 60.' };
    },
  },
];

export const RESEARCH_STEPS = [
  {
    number: 1,
    title: 'Read the last line of the error first',
    body: 'Copy the error type and message (like TypeError: can only concatenate str), not your whole file path.',
  },
  {
    number: 2,
    title: 'Strip out personal names & file paths before searching',
    body: 'Never search C:\\Users\\YourName\\Desktop\\project.py — search just: python TypeError can only concatenate str to str.',
  },
  {
    number: 3,
    title: 'Use print() checkpoints above the problem',
    body: 'Print the variables and their types — print(type(x), x) — right before the failing line to see what Python actually holds.',
  },
  {
    number: 4,
    title: 'Ask good questions when stuck',
    body: 'Share three tiny things: (1) what you expected, (2) the exact 5–10 lines of code, and (3) the full error message.',
  },
];
