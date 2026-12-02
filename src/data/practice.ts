import type { PracticeExercise, QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Basics & Variables',
    question: 'What does Python do when it sees a line starting with #?',
    codeSnippet: `# print("Secret")\nprint("Hello!")`,
    options: [
      'It prints "# print(Secret)" on screen',
      'It ignores the # line completely — it’s just a note for humans',
      'It crashes with a SyntaxError',
      'It repeats the line twice',
    ],
    correctIndex: 1,
    explanation:
      'Lines starting with # are comments! Python skips them completely so you can leave helpful notes for yourself.',
  },
  {
    id: 'q2',
    topic: 'Basics & Variables',
    question: 'What will this short snippet print?',
    codeSnippet: `cups = 3\ndrink = "chai"\nprint(f"{cups} cups of {drink}")`,
    options: [
      '{cups} cups of {drink}',
      '3 cups of chai',
      'cups cups of drink',
      'TypeError',
    ],
    correctIndex: 1,
    explanation:
      'Because there is an f right before the quote, Python replaces {cups} with 3 and {drink} with chai.',
  },
  {
    id: 'q3',
    topic: 'Basics & Variables',
    question: 'Why does input("Age? ") sometimes cause a TypeError when you try to add + 1 to it?',
    options: [
      'input() always returns text (a string), even if the user typed digits',
      'Python cannot add 1 to any variable',
      'input() only works on Mondays',
      'You need double quotes instead of single quotes',
    ],
    correctIndex: 0,
    explanation:
      'input() always gives back text (like "25"). Wrap it with int(...) or float(...) before doing math!',
  },
  {
    id: 'q4',
    topic: 'Basics & Variables',
    question: 'Which variable name is NOT allowed in Python?',
    options: ['favorite_tea', 'score2', 'first name', 'total_cost'],
    correctIndex: 2,
    explanation:
      'Variable names cannot contain spaces! Use an underscore like first_name instead of a space.',
  },
  {
    id: 'q5',
    topic: 'Choices & Logic',
    question: 'What is the difference between = and == in Python?',
    options: [
      'They mean the exact same thing',
      '= stores a value in a variable; == checks if two values are equal',
      '== stores a value; = checks equality',
      '== is only used for numbers, never text',
    ],
    correctIndex: 1,
    explanation:
      'Think: single = puts something into a labeled jar (name = "Mia"). Double == asks a yes/no question (name == "Mia").',
  },
  {
    id: 'q6',
    topic: 'Choices & Logic',
    question: 'What will this code print?',
    codeSnippet: `temp = 20\nif temp >= 25:\n    print("Hot")\nelif temp >= 15:\n    print("Mild")\nelse:\n    print("Cold")`,
    options: ['Hot', 'Mild', 'Cold', 'Mild and Cold'],
    correctIndex: 1,
    explanation:
      '20 is not >= 25, so Python skips "Hot". Next, 20 >= 15 is True, so it prints "Mild" and skips the rest!',
  },
  {
    id: 'q7',
    topic: 'Choices & Logic',
    question: 'What happens if you forget the colon (:) at the end of an if line?',
    codeSnippet: `if score > 10\n    print("Win!")`,
    options: [
      'Python guesses what you meant and runs anyway',
      'Python stops with a SyntaxError',
      'Python prints "Win!" twice',
      'It becomes a comment',
    ],
    correctIndex: 1,
    explanation:
      'Python uses the colon (:) as a clear signal that an indented block starts on the next line. Missing it causes a SyntaxError.',
  },
  {
    id: 'q8',
    topic: 'Lists, Dicts & Loops',
    question: 'Given snacks = ["apple", "tea", "cookie"], what is snacks[0]?',
    options: ['"apple"', '"tea"', '"cookie"', 'IndexError'],
    correctIndex: 0,
    explanation:
      'Python starts counting list positions at 0! So [0] is the first item ("apple") and [-1] is the last item ("cookie").',
  },
  {
    id: 'q9',
    topic: 'Lists, Dicts & Loops',
    question: 'How many lines will this loop print?',
    codeSnippet: `for i in range(4):\n    print("Hi!")`,
    options: ['3 lines', '4 lines', '5 lines', '1 line'],
    correctIndex: 1,
    explanation:
      'range(4) counts 0, 1, 2, 3 — four numbers total, so the indented print runs 4 times.',
  },
  {
    id: 'q10',
    topic: 'Lists, Dicts & Loops',
    question: 'Which symbol creates a dictionary (labeled key-value pairs)?',
    options: ['[square brackets]', '(parentheses)', '{curly braces}', '<angle brackets>'],
    correctIndex: 2,
    explanation:
      'Dictionaries use curly braces like {"name": "Mochi", "age": 3}. Lists use [square brackets].',
  },
  {
    id: 'q11',
    topic: 'Lists, Dicts & Loops',
    question: 'How do you safely read a key from a dictionary without crashing if the key is missing?',
    options: [
      'user.get("email", "None")',
      'user.append("email")',
      'user[99]',
      'len(user)',
    ],
    correctIndex: 0,
    explanation:
      '.get("email", "None") returns the email if it exists, or "None" gently instead of throwing a KeyError.',
  },
  {
    id: 'q12',
    topic: 'Functions & Debugging',
    question: 'What does the return keyword do inside a function?',
    codeSnippet: `def double(n):\n    return n * 2\n\nresult = double(5)`,
    options: [
      'Restarts the whole script from line 1',
      'Hands the answer back so you can save or use it',
      'Deletes the variable n',
      'Always prints the answer on screen automatically',
    ],
    correctIndex: 1,
    explanation:
      'return passes the result back to whoever called the function, so result gets the value 10.',
  },
  {
    id: 'q13',
    topic: 'Functions & Debugging',
    question: 'When you see a long Python Traceback error message, where should you look FIRST?',
    options: [
      'The very first line at the top',
      'The very last line at the bottom (and the line number right above it)',
      'Delete the whole file and start over',
      'Only look at line 1',
    ],
    correctIndex: 1,
    explanation:
      'The bottom line tells you the exact error type and reason; the line right above it points to the file and line number.',
  },
  {
    id: 'q14',
    topic: 'Functions & Debugging',
    question: 'Which error happens when you try to use a variable name that you misspelled?',
    options: ['ZeroDivisionError', 'NameError', 'IndexError', 'IndentationError'],
    correctIndex: 1,
    explanation:
      'NameError means Python doesn’t recognize that variable or function name yet — almost always a small spelling or capitalization mismatch.',
  },
];

export const PRACTICE_EXERCISES: PracticeExercise[] = [
  {
    id: 'prac-coffee',
    title: 'Coffee Shop Loyalty Stamp',
    level: 'Gentle',
    topic: 'Variables & f-strings',
    story: 'You’re building a tiny counter for a neighborhood café card.',
    prompt: 'Create stamps = 7 and free_at = 10. Calculate remaining = free_at - stamps and print: "3 more coffees until a free drink!" using an f-string.',
    starterCode: `stamps = 7
free_at = 10

# Calculate remaining and print the message:
`,
    hint: 'remaining = free_at - stamps, then print(f"{remaining} more coffees until a free drink!")',
    expectedDescription: 'Prints "3 more coffees until a free drink!"',
    validate: ({ stdout, hasError }) => {
      if (hasError) return { passed: false, feedback: 'Check your syntax and run again!' };
      if (stdout.includes('3') && stdout.toLowerCase().includes('free')) {
        return { passed: true, feedback: 'Sweet! Clean math + f-string formatting.' };
      }
      return { passed: false, feedback: 'Make sure it prints 3 and mentions the free drink.' };
    },
  },
  {
    id: 'prac-password-len',
    title: 'Password Length Guard',
    level: 'Gentle',
    topic: 'Conditionals & len()',
    story: 'Websites always check whether your new password is long enough.',
    prompt: 'Check password = "sunshine". If len(password) >= 8, print "Strong length!", else print "Too short!".',
    starterCode: `password = "sunshine"

# Check len(password) below:
`,
    hint: 'Use if len(password) >= 8: and indent print("Strong length!") underneath.',
    expectedDescription: 'Prints "Strong length!" for an 8-letter password.',
    validate: ({ stdout, code, hasError }) => {
      if (hasError) return { passed: false, feedback: 'Check your colon (:) and indentation.' };
      if (code.includes('len(') && stdout.includes('Strong length')) {
        return { passed: true, feedback: 'Awesome! len() works on strings just like it works on lists.' };
      }
      return { passed: false, feedback: 'Use len(password) >= 8 in your if statement.' };
    },
  },
  {
    id: 'prac-playlist',
    title: 'Playlist Cleanup',
    level: 'Gentle',
    topic: 'Lists',
    story: 'You’re curating a chill evening playlist.',
    prompt: 'Start with songs = ["Lover", "Vienna"]. Append "Dreams", print the total number of songs, and print the first song.',
    starterCode: `songs = ["Lover", "Vienna"]

# Append "Dreams", then print count and first song:
`,
    hint: 'songs.append("Dreams"), print(len(songs)), print(songs[0])',
    expectedDescription: 'Prints 3 and "Lover".',
    validate: ({ stdout, code, hasError }) => {
      if (hasError) return { passed: false, feedback: 'Check your brackets and quotes.' };
      if (code.includes('.append(') && stdout.includes('3') && stdout.includes('Lover')) {
        return { passed: true, feedback: 'Nice! Three songs queued up and ready.' };
      }
      return { passed: false, feedback: 'Make sure you append "Dreams", print 3, and print "Lover".' };
    },
  },
  {
    id: 'prac-discount',
    title: 'Bookstore 20% Off Tag',
    level: 'Everyday',
    topic: 'Functions',
    story: 'A bookstore wants a quick helper to show sale prices.',
    prompt: 'Write a function sale_price(price) that returns price * 0.8. Then print round(sale_price(25), 2).',
    starterCode: `def sale_price(price):
    # Return 80% of price:
    pass

print(round(sale_price(25), 2))`,
    hint: 'Replace pass with: return price * 0.8',
    expectedDescription: 'Prints 20.0.',
    validate: ({ stdout, code, hasError }) => {
      if (hasError) return { passed: false, feedback: 'Check indentation inside sale_price.' };
      if (/\breturn\b/.test(code) && stdout.includes('20')) {
        return { passed: true, feedback: '20.0! Any book price works with that function now.' };
      }
      return { passed: false, feedback: 'Return price * 0.8 so sale_price(25) gives 20.0.' };
    },
  },
  {
    id: 'prac-even-filter',
    title: 'Even Number Picker',
    level: 'Everyday',
    topic: 'Loops & Modulo (%)',
    story: 'In Python, % gives the remainder after division — so n % 2 == 0 checks if a number is even!',
    prompt: 'Loop through nums = [3, 4, 7, 10, 12] and print only the even numbers.',
    starterCode: `nums = [3, 4, 7, 10, 12]

for n in nums:
    # Print n only if n % 2 == 0:
    pass`,
    hint: 'Replace pass with: if n % 2 == 0:\n        print(n)',
    expectedDescription: 'Prints 4, 10, and 12.',
    validate: ({ stdout, hasError }) => {
      if (hasError) return { passed: false, feedback: 'Check indentation inside the if block.' };
      if (stdout.includes('4') && stdout.includes('10') && stdout.includes('12') && !stdout.includes('3') && !stdout.includes('7')) {
        return { passed: true, feedback: 'Clean! The % remainder trick is super handy in real scripts.' };
      }
      return { passed: false, feedback: 'Only 4, 10, and 12 should print.' };
    },
  },
  {
    id: 'prac-word-count',
    title: 'Sentence Word Counter',
    level: 'Stretch',
    topic: 'Strings & .split()',
    story: 'Want to count words in a journal entry? .split() chops a sentence at spaces into a list of words!',
    prompt: 'Split sentence = "python makes small tasks fun" using .split(), then print how many words it has using len().',
    starterCode: `sentence = "python makes small tasks fun"

# Split into words and print len(words):
`,
    hint: 'words = sentence.split()\nprint(len(words))',
    expectedDescription: 'Prints 5.',
    validate: ({ stdout, code, hasError }) => {
      if (hasError) return { passed: false, feedback: 'Check your parentheses after .split().' };
      if (code.includes('.split(') && stdout.trim().endsWith('5')) {
        return { passed: true, feedback: '5 words! .split() + len() is a classic 2-line Python superpower.' };
      }
      return { passed: false, feedback: 'Use sentence.split() and print(len(...)) so 5 prints.' };
    },
  },
];
