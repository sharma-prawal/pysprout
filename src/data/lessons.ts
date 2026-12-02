import type { Lesson } from '../types';

export const LESSONS: Lesson[] = [
  {
    id: 'hello-print',
    number: 1,
    title: 'Say Hello to Python',
    subtitle: 'Your first conversation with code — no jargon required',
    duration: '4 min',
    analogyTitle: 'Think of print() like a friendly megaphone',
    analogyBody:
      'Python works silently in the background unless you ask it to show something on screen. Writing print("...") is how you tell Python: “Say this out loud for me!”',
    conceptSummary: [
      'Words inside quotes ("like this") are called strings — think of letters strung together like beads.',
      'Lines starting with # are notes for humans. Python skips them completely.',
      'Python reads your script from top to bottom, one line at a time.',
    ],
    toy: 'hello-printer',
    tryItTitle: 'Try changing the message',
    tryItIntro:
      'Edit the text inside the quotes below and press Run Code. Notice how lines starting with # stay quiet!',
    starterCode: `# My very first Python lines!
print("Hello, world!")
print("I am learning Python today.")

# Python can also do quick math without quotes:
print(25 + 17)`,
    tip: 'Forget a closing quote or parenthesis? Don’t worry — Python will point straight to the line so you can fix it.',
    exercises: [
      {
        id: 'hello-ex-1',
        title: 'Exercise 1: Greeting & Math',
        prompt: 'Make Python print two lines: your own greeting (with any name) and the result of 12 * 4.',
        starterCode: `# Write two print() lines below:
print("Hi there!")
`,
        hint: 'Keep quotes around words like print("Hi Maya!"), and leave quotes off math like print(12 * 4).',
        expectedDescription: 'Output includes a greeting and 48.',
        validate: ({ stdout, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Fix the error first, then run again — you’re super close!' };
          }
          const lines = stdout
            .trim()
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean);
          const has48 = lines.some((l) => l.includes('48'));
          if (lines.length >= 2 && has48) {
            return {
              passed: true,
              feedback: 'Lovely! You printed both words and real math on separate lines.',
            };
          }
          if (!has48) {
            return {
              passed: false,
              feedback: 'Almost there! Add a second line with print(12 * 4) so 48 appears in the output.',
            };
          }
          return {
            passed: false,
            feedback: 'Print at least two lines — a greeting and 12 * 4.',
          };
        },
      },
      {
        id: 'hello-ex-2',
        title: 'Exercise 2: Quiet Note + 3-Line Menu',
        prompt: 'Add a # comment at the top, then print 3 lines for a cozy café menu (tea, pastry, and price total 4 + 5).',
        starterCode: `# Add your comment and 3 print lines below:
`,
        hint: 'Start line 1 with # Cafe menu, then use 3 separate print(...) lines below it.',
        expectedDescription: 'Has a # comment and prints 3 lines including 9.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Check your quotes and parentheses, then run again.' };
          }
          const hasComment = code.split('\n').some((l) => l.trim().startsWith('#'));
          const lines = stdout.trim().split('\n').filter((l) => l.trim().length > 0);
          if (hasComment && lines.length >= 3 && stdout.includes('9')) {
            return {
              passed: true,
              feedback: 'Cozy and clean! Your # comment stayed quiet while all 3 menu lines printed.',
            };
          }
          if (!hasComment) {
            return { passed: false, feedback: 'Add at least one # comment line for humans.' };
          }
          return {
            passed: false,
            feedback: 'Print 3 lines and make sure 4 + 5 (which equals 9) is printed.',
          };
        },
      },
    ],
  },
  {
    id: 'variables',
    number: 2,
    title: 'Labeled Jars (Variables)',
    subtitle: 'Saving pieces of info so you can reuse and update them',
    duration: '6 min',
    analogyTitle: 'Variables are just sticky-note labels on kitchen jars',
    analogyBody:
      'Instead of typing the same word or number over and over, you put it inside a jar and stick a name on the front: drink = "matcha". Whenever you mention drink later, Python opens that jar.',
    conceptSummary: [
      'A single = sign puts a value into a named jar (like name = "Aria").',
      'Four everyday ingredient types: text (str), whole numbers (int), decimals (float), and yes/no flags (bool: True or False).',
      'Put f before quotes — f"Hi {name}!" — to drop any jar’s value straight into a sentence.',
    ],
    toy: 'variable-jars',
    tryItTitle: 'Customize your coffee order',
    tryItIntro:
      'Change the values on the right side of the = signs, then run the code to see the f-string update automatically.',
    starterCode: `customer = "Maya"
drink = "iced matcha"
cups = 2
price_per_cup = 4.50

total = cups * price_per_cup
print(f"Order for {customer}: {cups}x {drink}")
print(f"Total cost: \${total:.2f}")`,
    tip: 'Variable names can use lowercase letters and underscores (like total_cost), never spaces.',
    exercises: [
      {
        id: 'var-ex-1',
        title: 'Exercise 1: Weather Postcard',
        prompt: 'Create two variables — city and temperature — and print a sentence using an f-string like: "In Tokyo, it is 22 degrees."',
        starterCode: `city = "Kyoto"
temperature = 21

# Print a sentence using f"..." below:
`,
        hint: 'Write: print(f"In {city}, it is {temperature} degrees.") — don’t forget the f right before the opening quote!',
        expectedDescription: 'Output prints a sentence containing both your city and temperature.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Check your quotes and curly braces { }, then run again.' };
          }
          const usesFString = /f["']/.test(code);
          const out = stdout.trim();
          if (usesFString && out.length > 6 && /\d/.test(out)) {
            return {
              passed: true,
              feedback: 'Spot on! f-strings are one of Python’s cleanest superpowers.',
            };
          }
          if (!usesFString) {
            return {
              passed: false,
              feedback: 'Make sure to use an f-string — put an f right before the quote, like f"In {city}…".',
            };
          }
          return {
            passed: false,
            feedback: 'Include both your city and temperature number in the printed sentence.',
          };
        },
      },
      {
        id: 'var-ex-2',
        title: 'Exercise 2: Updating a Jar',
        prompt: 'Start with savings = 50, add 25 to it (savings = savings + 25), and print the updated amount with an f-string.',
        starterCode: `savings = 50
# Add 25 to savings, then print it:
`,
        hint: 'Write savings = savings + 25 on line 2, then print(f"Saved: {savings}").',
        expectedDescription: 'Updates savings to 75 and prints it.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Check your math line and quotes, then try again.' };
          }
          if (stdout.includes('75') && code.includes('savings')) {
            return {
              passed: true,
              feedback: 'Nice! You swapped the old 50 out of the jar and placed 75 inside.',
            };
          }
          return {
            passed: false,
            feedback: 'Add 25 to savings and print the new total (75).',
          };
        },
      },
    ],
  },
  {
    id: 'choices',
    number: 3,
    title: 'Making Choices (If & Else)',
    subtitle: 'Teaching your script to react differently to different situations',
    duration: '6 min',
    analogyTitle: 'Like checking the weather before grabbing a coat',
    analogyBody:
      'Life is full of forks in the road: “If it’s raining, take an umbrella; otherwise, wear sunglasses.” Python follows those exact forks using if, elif (else-if), and else.',
    conceptSummary: [
      'Notice the colon (:) at the end of an if line and the 4-space indent underneath — that indent shows what belongs inside that choice.',
      'To compare if two things are equal, Python uses double equals (==), because single = is for storing variables.',
      'Other handy comparisons: > (greater than), < (less than), >=, <=, and != (not equal).',
    ],
    toy: 'choice-switches',
    tryItTitle: 'Test the mood & energy checker',
    tryItIntro:
      'Try changing energy from 3 to 8 (or 10) and run again to watch Python take a different branch.',
    starterCode: `energy = 3
is_sunny = True

if energy >= 8:
    print("High energy! Great time for a brisk walk.")
elif energy >= 4:
    print("Steady pace — tea and light reading sounds lovely.")
else:
    print("Low battery. Time for cozy rest!")

if is_sunny:
    print("Also, grab your sunglasses.")`,
    tip: 'Everything indented under if runs ONLY when that condition is True. Un-indented lines always run.',
    exercises: [
      {
        id: 'choice-ex-1',
        title: 'Exercise 1: Outfit Helper',
        prompt: 'Check the variable temp = 28. If temp is over 25, print "Wear something light!". Otherwise, print "Bring a sweater!".',
        starterCode: `temp = 28

# Write your if / else check below:
`,
        hint: 'Start with: if temp > 25: then indent the next line by 4 spaces.',
        expectedDescription: 'Prints "Wear something light!" when temp > 25, and has an else branch.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Check for a colon (:) after your if and else lines, and 4 spaces of indent.' };
          }
          const hasIfElse = /\bif\b/.test(code) && /\belse\s*:/.test(code);
          if (hasIfElse && stdout.toLowerCase().includes('wear something light')) {
            return {
              passed: true,
              feedback: 'Nice branching! Try changing temp to 15 too if you want to watch the else path fire.',
            };
          }
          return {
            passed: false,
            feedback: 'Use both if temp > 25: and else: so your code handles both warm and cool days.',
          };
        },
      },
      {
        id: 'choice-ex-2',
        title: 'Exercise 2: Free Shipping Threshold',
        prompt: 'With order_total = 42, use if / elif / else: 50 or more prints "Free shipping!", 25 or more prints "$5 shipping", otherwise "$10 shipping".',
        starterCode: `order_total = 42

# Write your if / elif / else below:
`,
        hint: 'Check if order_total >= 50: first, then elif order_total >= 25:, then else:.',
        expectedDescription: 'Uses if / elif / else and prints "$5 shipping" for 42.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Check colons and 4-space indentation on each branch.' };
          }
          const hasAll = /\bif\b/.test(code) && /\belif\b/.test(code) && /\belse\s*:/.test(code);
          if (hasAll && stdout.includes('$5 shipping')) {
            return {
              passed: true,
              feedback: 'Spot on! Putting the biggest threshold (50) first keeps elif logic super clean.',
            };
          }
          return {
            passed: false,
            feedback: 'Include if, elif, and else so order_total = 42 prints "$5 shipping".',
          };
        },
      },
    ],
  },
  {
    id: 'collections',
    number: 4,
    title: 'Checklists & Cards (Lists & Dicts)',
    subtitle: 'Organizing lots of items cleanly in one place',
    duration: '7 min',
    analogyTitle: 'Lists are shopping lists; dictionaries are contact cards',
    analogyBody:
      'When you have 10 songs or 5 groceries, making 10 separate variables gets messy fast. A list keeps items in order inside [square brackets]. A dictionary stores labeled pairs inside {curly braces}.',
    conceptSummary: [
      'Create a list with [ ]: snacks = ["berries", "almonds", "dark chocolate"].',
      'Python starts counting positions at 0! So snacks[0] is "berries", and snacks[-1] is the last item.',
      'Add to a list anytime with snacks.append("tea").',
      'Dictionaries pair keys with values: pet = {"name": "Mochi", "age": 3}, accessed via pet["name"].',
    ],
    toy: 'list-basket',
    tryItTitle: 'Pack and inspect a weekend bag',
    tryItIntro:
      'Try adding another item with .append(), or change the index [0] to [-1] to peek at the last item.',
    starterCode: `bag = ["notebook", "earbuds", "sunscreen"]
bag.append("water bottle")

print("First item:", bag[0])
print("Last item:", bag[-1])
print("Total items:", len(bag))

# A dictionary holds labeled details:
trip = {"destination": "Lisbon", "days": 4}
print(f"Heading to {trip['destination']} for {trip['days']} days!")`,
    tip: 'len(anything) is your instant counter — it works on lists, dictionaries, and even text!',
    exercises: [
      {
        id: 'list-ex-1',
        title: 'Exercise 1: Grow Your Movie List',
        prompt: 'Create a list called movies with 3 titles, append a 4th movie, then print the total count using len(movies).',
        starterCode: `movies = ["Spirited Away", "Paddington 2", "Amelie"]

# Append one more movie and print len(movies):
`,
        hint: 'Use movies.append("Your Movie") and then print(len(movies)).',
        expectedDescription: 'Appends a 4th movie and prints 4.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Check your brackets [ ] and quotes, then try again.' };
          }
          const usedAppend = code.includes('.append(');
          const hasFour = stdout.includes('4');
          if (usedAppend && hasFour) {
            return {
              passed: true,
              feedback: 'Clean work! Your list grew to 4 items and len() counted them automatically.',
            };
          }
          return {
            passed: false,
            feedback: 'Make sure you call movies.append("...") and print(len(movies)) so 4 shows up.',
          };
        },
      },
      {
        id: 'list-ex-2',
        title: 'Exercise 2: Contact Card Dictionary',
        prompt: 'Create a dictionary called book with keys "title" and "pages", then print an f-string showing both values.',
        starterCode: `book = {"title": "Atomic Habits", "pages": 320}

# Print a sentence using book["title"] and book["pages"]:
`,
        hint: 'Notice single vs double quotes: print(f"{book[\'title\']} has {book[\'pages\']} pages.")',
        expectedDescription: 'Prints the book title and page count from the dictionary.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Tip: if you use double quotes for f"...", use single quotes inside book[\'title\'].' };
          }
          if (code.includes('book[') && stdout.includes('320') && stdout.trim().length > 8) {
            return {
              passed: true,
              feedback: 'Awesome! Dictionaries make labeled information super easy to read.',
            };
          }
          return {
            passed: false,
            feedback: 'Read both keys from your book dictionary and print them.',
          };
        },
      },
    ],
  },
  {
    id: 'loops',
    number: 5,
    title: 'Repeat Without Typing (Loops)',
    subtitle: 'Let Python do the repetitive work for every item',
    duration: '6 min',
    analogyTitle: 'Like checking off each item in your morning routine',
    analogyBody:
      'Instead of writing 50 print lines for 50 guests, a for loop walks through a list one item at a time and runs the exact same indented steps for each one.',
    conceptSummary: [
      'for item in my_list: picks up each element one by one and lets you work with it.',
      'Need to repeat something a set number of times? Use range(5) — it counts 0, 1, 2, 3, 4.',
      'A while loop keeps running as long as a condition stays True (great for countdowns or retry prompts).',
    ],
    toy: 'loop-stepper',
    tryItTitle: 'Send personalized invites in 3 lines',
    tryItIntro:
      'Add a few more names to the guests list and watch the loop greet every single person automatically.',
    starterCode: `guests = ["Nora", "Sam", "Priya", "Leo"]

for guest in guests:
    print(f"Welcome to dinner, {guest}!")

print("--- Quick countdown ---")
for number in range(3, 0, -1):
    print(number)
print("Let’s eat!")`,
    tip: 'Pick a singular name for the loop variable (for song in playlist:) — it makes your code read like English.',
    exercises: [
      {
        id: 'loop-ex-1',
        title: 'Exercise 1: Shopping Cart Total',
        prompt: 'Loop through prices = [5, 10, 15] and calculate total_cost by adding each price to it, then print total_cost.',
        starterCode: `prices = [5, 10, 15]
total_cost = 0

# Write a for loop that adds each price to total_cost:

print(total_cost)`,
        hint: 'Inside the loop: for price in prices: then indent and write total_cost = total_cost + price (or total_cost += price).',
        expectedDescription: 'Prints 30.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Check your colon (:) and 4-space indent inside the for loop.' };
          }
          const usesFor = /\bfor\b/.test(code);
          const lines = stdout.trim().split('\n');
          const lastLine = lines[lines.length - 1]?.trim() ?? '';
          if (usesFor && lastLine === '30') {
            return {
              passed: true,
              feedback: 'Boom — 30! You just wrote a real accumulator loop, the backbone of shopping carts and budgets.',
            };
          }
          return {
            passed: false,
            feedback: 'Use a for loop to add each item in prices into total_cost so the final print shows 30.',
          };
        },
      },
      {
        id: 'loop-ex-2',
        title: 'Exercise 2: Filter Inside a Loop',
        prompt: 'Loop through scores = [65, 92, 78, 95] and print only the scores that are 90 or higher.',
        starterCode: `scores = [65, 92, 78, 95]

# Loop through scores and use an if check inside:
`,
        hint: 'Put an if score >= 90: indented inside your for score in scores: loop (with print(score) indented once more).',
        expectedDescription: 'Prints 92 and 95.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Check double indentation: 4 spaces for the if, 8 spaces for print(score).' };
          }
          const hasForIf = /\bfor\b/.test(code) && /\bif\b/.test(code);
          if (hasForIf && stdout.includes('92') && stdout.includes('95') && !stdout.includes('65')) {
            return {
              passed: true,
              feedback: 'You combined loops and choices! That’s how Python filters emails, prices, and high scores.',
            };
          }
          return {
            passed: false,
            feedback: 'Only 92 and 95 should print — make sure 65 and 78 are skipped by your if condition.',
          };
        },
      },
    ],
  },
  {
    id: 'functions',
    number: 6,
    title: 'Saved Recipes (Functions)',
    subtitle: 'Bundle steps into reusable mini-tools you can name',
    duration: '7 min',
    analogyTitle: 'A function is a recipe card you can cook anytime',
    analogyBody:
      'Once you figure out how to calculate a 15% tip or format a friendly greeting, you don’t want to rewrite those lines everywhere. With def, you save those steps under a name, give it ingredients (parameters), and get back a result (return).',
    conceptSummary: [
      'def greet(name): defines a new command named greet that expects one ingredient: name.',
      'return sends an answer back so you can store it in a variable or print it.',
      'Defining a function only writes down the recipe — you still have to call it like greet("Ava") to run it!',
    ],
    toy: 'recipe-machine',
    tryItTitle: 'Build a reusable tip calculator function',
    tryItIntro:
      'Call split_bill with different meal amounts or friend counts and watch the saved recipe work instantly.',
    starterCode: `def split_bill(amount, people, tip_percent=15):
    tip = amount * (tip_percent / 100)
    total = amount + tip
    each = total / people
    return round(each, 2)

print("Dinner for 2:", split_bill(64, 2))
print("Brunch for 4 (18% tip):", split_bill(92, 4, 18))`,
    tip: 'print() just shows text on screen; return hands the actual value back to your program so you can keep using it.',
    exercises: [
      {
        id: 'func-ex-1',
        title: 'Exercise 1: Temperature Converter',
        prompt: 'Define a function c_to_f(celsius) that returns (celsius * 9 / 5) + 32. Then print c_to_f(25).',
        starterCode: `def c_to_f(celsius):
    # Return the Fahrenheit value here:
    pass

print(c_to_f(25))`,
        hint: 'Replace pass with: return (celsius * 9 / 5) + 32',
        expectedDescription: 'Prints 77.0.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Check indentation inside def c_to_f(celsius): and try again.' };
          }
          const hasReturn = /\breturn\b/.test(code);
          if (hasReturn && stdout.includes('77')) {
            return {
              passed: true,
              feedback: '77.0°F! You built your own reusable converter tool.',
            };
          }
          return {
            passed: false,
            feedback: 'Make sure your function uses return (celsius * 9 / 5) + 32 so 77.0 prints out.',
          };
        },
      },
      {
        id: 'func-ex-2',
        title: 'Exercise 2: Cheerleader Function',
        prompt: 'Write a function cheer(name) that returns f"You got this, {name}!" and call it twice with two different names.',
        starterCode: `def cheer(name):
    # Return the encouraging message:
    pass

print(cheer("Maya"))
print(cheer("Sam"))`,
        hint: 'Inside cheer(name): write return f"You got this, {name}!"',
        expectedDescription: 'Prints encouraging messages for two names.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return { passed: false, feedback: 'Check your def indentation and quote marks.' };
          }
          const lines = stdout.trim().split('\n').filter(Boolean);
          if (/\breturn\b/.test(code) && lines.length >= 2 && stdout.toLowerCase().includes('you got this')) {
            return {
              passed: true,
              feedback: 'Two cheers printed from one tiny recipe! That’s the power of functions.',
            };
          }
          return {
            passed: false,
            feedback: 'Return f"You got this, {name}!" from cheer(name) and print it twice.',
          };
        },
      },
    ],
  },
  {
    id: 'putting-it-together',
    number: 7,
    title: 'Interactive Scripts (Input & Flow)',
    subtitle: 'Connecting everything into a real program that talks back',
    duration: '7 min',
    analogyTitle: 'Every real script follows Input → Process → Output',
    analogyBody:
      'Whether it’s a budget helper, a quiz game, or a file organizer, almost every Python script does three things: asks for or loads data (Input), thinks or transforms it (Process), and shows or saves the result (Output).',
    conceptSummary: [
      'input("Question? ") pauses and lets a human type an answer — it always gives back text (a string).',
      'Wrap numbers from input() with int(...) or float(...) before doing math.',
      'Combine variables, if/else, lists, and functions to build helpful everyday tools!',
    ],
    toy: 'script-flow',
    tryItTitle: 'Run a mini mood-to-playlist recommender',
    tryItIntro:
      'When you run this script, you can enter a mood (try “cozy”, “focus”, or “happy”) in the input bar or popup.',
    starterCode: `playlists = {
    "cozy": "Acoustic Rain & Warm Tea",
    "focus": "Lo-Fi Study Beats",
    "happy": "Golden Hour Indie Pop"
}

mood = input("How are you feeling (cozy / focus / happy)? ").strip().lower()

if mood in playlists:
    print(f"Queued up for you: {playlists[mood]}")
else:
    print("Surprise mix: Acoustic Rain & Warm Tea")`,
    tip: '.strip().lower() is a classic beginner-friendly trick: it removes accidental spaces and ignores CAPITAL letters!',
    exercises: [
      {
        id: 'script-ex-1',
        title: 'Exercise 1: Birth Year to Age',
        prompt: 'Ask the user for their birth year using input(), convert it with int(), and print their approximate age in 2026.',
        starterCode: `year_text = input("What year were you born? ")
# Convert year_text to an int, subtract from 2026, and print!
`,
        hint: 'Write: birth_year = int(year_text) then print(f"In 2026 you turn {2026 - birth_year}!")',
        expectedDescription: 'Reads input, converts with int(), and prints the calculated age.',
        validate: ({ stdout, code, hasError }) => {
          if (hasError) {
            return {
              passed: false,
              feedback: 'Did you type a whole number like 1998 in the prompt? Also check int(year_text).',
            };
          }
          const usesInt = /int\(/.test(code);
          const usesInput = /input\(/.test(code);
          if (usesInt && usesInput && /\d+/.test(stdout)) {
            return {
              passed: true,
              feedback: 'Awesome! You just connected human input, math, and output — you’re ready for Script Studio!',
            };
          }
          return {
            passed: false,
            feedback: 'Use int(...) on the value from input() and print the calculated age.',
          };
        },
      },
    ],
  },
];
