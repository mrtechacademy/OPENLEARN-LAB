/* ===== COMPUTERS — complete course (part 2) ===== */
U('computers', 'Programming Concepts', [
  [
    'What Is Programming?',
    `<strong>Programming</strong> is writing precise instructions a computer can follow. Programs take input, process it, and produce output — from calculators to games to websites.`,
    `Programming is problem-solving written in a language a computer understands.`,
  ],
  [
    'Computational Thinking',
    `Four key skills: <strong>decomposition</strong> (break problems into parts), <strong>pattern recognition</strong>, <strong>abstraction</strong> (ignore unimportant details) and <strong>algorithms</strong> (step-by-step solutions).`,
    `Computational thinking helps in maths, science and everyday planning too.`,
  ],
  [
    'Pseudocode and Flowcharts',
    `Plan programs before coding: <strong>pseudocode</strong> describes steps in plain language; <strong>flowcharts</strong> draw them with boxes (steps), diamonds (decisions) and arrows.`,
    `Five minutes of planning can save an hour of debugging.`,
  ],
  [
    'Variables and Data',
    `Programs store information in <strong>variables</strong> — named values like score = 10 or name = "Ayesha". Data has types: numbers, text (strings), true/false (booleans) and lists.`,
    `A variable is a labelled box that holds a value.`,
  ],
  [
    'Sequence, Selection, Iteration',
    `Every program is built from three structures: <strong>sequence</strong> (steps in order), <strong>selection</strong> (if/else decisions) and <strong>iteration</strong> (loops that repeat).`,
    `With just these three, you can build any program.`,
  ],
  [
    'Functions and Abstraction',
    `<strong>Functions</strong> group steps under a name so they can be reused: calculateArea(width, height). They hide details so the rest of the program stays simple.`,
    `Good functions are like good tools: one clear job each.`,
  ],
  [
    'Debugging Strategies',
    `Read the error message, reproduce the bug, check assumptions with print statements, test small pieces, explain your code out loud ("rubber duck debugging") and change one thing at a time.`,
    `Explaining code to a rubber duck really does help you find bugs.`,
  ],
  [
    'Big O: How Fast Is an Algorithm?',
    `<strong>Big O notation</strong> describes how work grows with input size: O(1) constant, O(log n) like binary search, O(n) one pass, O(n²) nested loops. It predicts how programs scale.`,
    `An O(n²) program that works for 100 items may crawl with 1,000,000.`,
  ],
  [
    'Searching Algorithms',
    `<strong>Linear search</strong> checks every item (O(n)); <strong>binary search</strong> halves a sorted list each step (O(log n)).`,
    `Binary search finds a name among a million in about 20 steps.`,
  ],
  [
    'Sorting Algorithms',
    `Bubble sort and insertion sort are simple but slow (O(n²)); merge sort and quicksort are fast (O(n log n)). Most languages have an excellent built-in sort.`,
    `Use the built-in sort — but learn how sorting works.`,
  ],
  [
    'Recursion',
    `A <strong>recursive</strong> function calls itself on a smaller version of the problem until it reaches a simple base case — useful for trees, fractals and divide-and-conquer.`,
    `Every recursive function needs a stopping point, or it runs forever.`,
    `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))   # 120`,
  ],
  [
    'Stacks and Queues',
    `A <strong>stack</strong> is last-in, first-out (undo history, browser back button). A <strong>queue</strong> is first-in, first-out (print jobs, messages).`,
    `Ctrl+Z undoes the last thing you did — that's a stack.`,
  ],
  [
    'Trees and Graphs',
    `<strong>Trees</strong> organise hierarchies (folders, family trees, the HTML DOM). <strong>Graphs</strong> connect anything to anything (maps, social networks, the web).`,
    `Navigation apps find routes by searching a graph of roads.`,
  ],
  [
    'Object-Oriented Programming',
    `<strong>OOP</strong> organises code into objects that combine data and behaviour, created from <strong>classes</strong>. Key ideas: encapsulation, inheritance and polymorphism.`,
    `OOP models programs as things that know and do.`,
  ],
  [
    'Programming Paradigms',
    `Styles of programming: <strong>procedural</strong> (steps), <strong>object-oriented</strong> (objects), <strong>functional</strong> (pure functions, no changing data) and <strong>event-driven</strong> (react to clicks and messages).`,
    `Most modern languages mix several paradigms.`,
  ],
  [
    'Compiled and Interpreted Languages',
    `C, C++, Rust and Go are usually <strong>compiled</strong> to machine code (fast). Python and JavaScript are usually <strong>interpreted</strong> or just-in-time compiled (quick to write and test).`,
    `Compiled code trades build time for running speed.`,
  ],
  [
    'Choosing a First Language',
    `Popular first languages: <strong>Python</strong> (readable, used in AI and science), <strong>JavaScript</strong> (websites), <strong>Scratch</strong> (blocks for young learners). The concepts transfer to every other language.`,
    `Your first language matters less than finishing small projects.`,
  ],
  [
    'Testing Code',
    `Tests check that code works: <strong>unit tests</strong> check single functions; <strong>integration tests</strong> check parts working together. Automated tests catch bugs when code changes.`,
    `Write a test whenever you fix a bug, so it never returns.`,
  ],
  [
    'Version Control',
    `<strong>Git</strong> records every change to your code so you can go back, try ideas on branches and collaborate. GitHub and GitLab host projects online.`,
    `Version control is a time machine for your code.`,
  ],
  [
    'Open Source',
    `<strong>Open-source</strong> software publishes its code for anyone to read, use and improve under licences like MIT or GPL. Linux, Firefox, Python and Blender are open source.`,
    `Much of the internet runs on software written by volunteers.`,
  ],
]);
U('computers', 'Python Programming', [
  [
    'Why Python?',
    `<strong>Python</strong> is a readable, beginner-friendly language used in AI, data science, web servers, automation, science and education. Its creator, Guido van Rossum, released it in 1991.`,
    `Python is named after the comedy group Monty Python, not the snake.`,
  ],
  [
    'Installing and Running Python',
    `Install from python.org (tick "Add to PATH" on Windows) or use an online editor. Run code in IDLE, VS Code or Thonny, or type <code>python</code> in a terminal for interactive mode.`,
    `Thonny is a great Python editor for beginners.`,
  ],
  [
    'print and Input',
    `<code>print()</code> shows output; <code>input()</code> asks the user for text. Input always returns a string.`,
    `Your first program can be a conversation.`,
    `name = input("What's your name? ")
print("Hello,", name)`,
  ],
  [
    'Variables and Types in Python',
    `Python figures out types automatically: <code>age = 15</code> (int), <code>height = 1.6</code> (float), <code>name = "Rafi"</code> (str), <code>is_student = True</code> (bool). <code>type(x)</code> shows the type.`,
    `Python variables don't need type declarations.`,
  ],
  [
    'Numbers and Maths',
    `Operators: <code>+ - * /</code>, <code>//</code> (whole-number division), <code>%</code> (remainder), <code>**</code> (power). The <code>math</code> module adds sqrt, pi and more.`,
    `7 // 2 is 3, and 7 % 2 is 1.`,
    `import math
print(2 ** 10)          # 1024
print(math.sqrt(144))   # 12.0
print(round(3.14159, 2))  # 3.14`,
  ],
  [
    'Strings in Python',
    `Strings support <code>len()</code>, slicing (<code>s[0:3]</code>), <code>.upper()</code>, <code>.replace()</code>, <code>.split()</code> and f-strings: <code>f"Score: {score}"</code>.`,
    `f-strings are the easiest way to mix text and values.`,
    `city = "Dhaka"
print(city.upper())     # DHAKA
print(city[0:3])        # Dha
print(f"{city} has {len(city)} letters")`,
  ],
  [
    'Converting Types',
    `Convert with <code>int()</code>, <code>float()</code>, <code>str()</code>. Input from users must be converted before maths: <code>age = int(input("Age: "))</code>.`,
    `"5" + "5" is "55", but 5 + 5 is 10.`,
  ],
  [
    'If, Elif, Else',
    `Python uses indentation (4 spaces) to group code under conditions.`,
    `Indentation isn't decoration in Python — it's the structure.`,
    `marks = 78
if marks >= 80:
    print("A+")
elif marks >= 70:
    print("A")
else:
    print("Keep practising")`,
  ],
  [
    'While Loops in Python',
    `A <code>while</code> loop repeats while a condition is true. Use <code>break</code> to exit early and <code>continue</code> to skip to the next round.`,
    `Guessing games are perfect while-loop practice.`,
    `import random
secret = random.randint(1, 10)
guess = 0
while guess != secret:
    guess = int(input("Guess 1-10: "))
print("Correct!")`,
  ],
  [
    'For Loops and range()',
    `<code>for</code> loops go through a sequence; <code>range(5)</code> gives 0–4, <code>range(1, 11)</code> gives 1–10.`,
    `for loops in Python read almost like English.`,
    `for i in range(1, 6):
    print(i, "x 3 =", i * 3)`,
  ],
  [
    'Lists',
    `Lists hold ordered items: <code>fruits = ["mango", "banana"]</code>. Use <code>append()</code>, <code>remove()</code>, <code>sort()</code>, <code>len()</code>, indexing and slicing.`,
    `Lists are Python's most-used data structure.`,
    `scores = [72, 95, 88]
scores.append(60)
scores.sort()
print(scores, "highest:", max(scores))`,
  ],
  [
    'Dictionaries',
    `Dictionaries map keys to values: <code>student = {"name": "Nadia", "age": 14}</code>. Access with <code>student["name"]</code>; loop with <code>.items()</code>.`,
    `A dictionary is a phone book: look up a name, get a number.`,
    `capitals = {"Bangladesh": "Dhaka", "Japan": "Tokyo"}
for country, city in capitals.items():
    print(city, "is the capital of", country)`,
  ],
  [
    'Tuples and Sets',
    `<strong>Tuples</strong> are lists that can't change: <code>point = (3, 4)</code>. <strong>Sets</strong> hold unique items: <code>set([1,1,2])</code> gives {1, 2}.`,
    `Sets remove duplicates instantly.`,
  ],
  [
    'Functions in Python',
    `Define with <code>def</code>, return results with <code>return</code>, and give parameters default values.`,
    `A good function name says exactly what it does.`,
    `def area_of_circle(r, pi=3.14159):
    return pi * r * r

print(area_of_circle(5))`,
  ],
  [
    'Modules and Libraries',
    `Import modules to reuse code: <code>import random</code>, <code>from datetime import date</code>. Install extra libraries with <code>pip install requests</code>.`,
    `Python's huge library collection is one reason it's so popular.`,
  ],
  [
    'Files in Python',
    `Open files with <code>with open("notes.txt", "w") as f:</code> to write and <code>"r"</code> to read. The <code>with</code> block closes the file automatically.`,
    `Saving data to files makes programs remember things.`,
    `with open("notes.txt", "w") as f:
    f.write("Learning Python!\\n")
with open("notes.txt") as f:
    print(f.read())`,
  ],
  [
    'Errors and Exceptions',
    `Handle problems with <code>try</code> and <code>except</code> so programs don't crash on bad input.`,
    `Expecting errors is a sign of a careful programmer.`,
    `try:
    n = int(input("Number: "))
    print(100 / n)
except ValueError:
    print("That wasn't a number")
except ZeroDivisionError:
    print("Can't divide by zero")`,
  ],
  [
    'Classes in Python',
    `Classes create your own types with data and methods.`,
    `Classes let you model anything — a pet, a bank account, a game character.`,
    `class Dog:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return self.name + " says woof!"

print(Dog("Tommy").speak())`,
  ],
  [
    'Turtle Graphics',
    `The built-in <code>turtle</code> module draws shapes with a moving pen — a fun way to learn loops and functions.`,
    `A for loop and turtle can draw beautiful spirals.`,
    `import turtle
t = turtle.Turtle()
for i in range(36):
    t.forward(100)
    t.left(170)
turtle.done()`,
  ],
  [
    'Python for Automation',
    `Python can rename files, fill spreadsheets (openpyxl), send emails, scrape web pages (requests, BeautifulSoup) and automate repetitive tasks.`,
    `If you do a computer task often, Python can probably do it for you.`,
  ],
  [
    'Python for Data and Science',
    `Libraries like <strong>pandas</strong> (tables), <strong>NumPy</strong> (numbers), <strong>Matplotlib</strong> (charts) and Jupyter notebooks make Python the main language of data science.`,
    `Scientists use Python to analyse everything from genes to galaxies.`,
  ],
  [
    'Python Project: Quiz Game',
    `Store questions and answers in a list of dictionaries, ask each one with input(), keep score, and show a percentage at the end.`,
    `A quiz game uses lists, dictionaries, loops and conditions together.`,
  ],
]);
U('computers', 'Data & Databases', [
  [
    'What Is Data?',
    `<strong>Data</strong> is recorded facts: numbers, text, images, sounds, measurements. Turned into useful knowledge, it helps people make decisions.`,
    `Data becomes information when it answers a question.`,
  ],
  [
    'Structured and Unstructured Data',
    `<strong>Structured</strong> data fits tables (names, dates, prices). <strong>Unstructured</strong> data doesn't (photos, videos, emails). Most of the world's data is unstructured.`,
    `A spreadsheet is structured; a photo album is not.`,
  ],
  [
    'Spreadsheets',
    `Spreadsheets (Excel, Google Sheets, LibreOffice Calc) organise data in cells and calculate with formulas like <code>=SUM(A1:A10)</code>, <code>=AVERAGE()</code> and <code>=IF()</code>.`,
    `Spreadsheets are the world's most widely used programming tool.`,
  ],
  [
    'Charts and Visualisation',
    `Charts reveal patterns: bar charts compare categories, line charts show change over time, pie charts show parts of a whole, scatter plots show relationships.`,
    `The right chart can explain in seconds what a table can't.`,
  ],
  [
    'Relational Databases',
    `A <strong>relational database</strong> stores data in tables linked by keys — a Students table and a Classes table linked by student ID. Examples: PostgreSQL, MySQL, SQLite.`,
    `Linking tables avoids storing the same information twice.`,
  ],
  [
    'Primary and Foreign Keys',
    `A <strong>primary key</strong> uniquely identifies each row (student_id). A <strong>foreign key</strong> in another table points to it, creating relationships.`,
    `Keys are how databases connect related facts.`,
  ],
  [
    'SQL Queries',
    `SQL asks questions: <code>SELECT</code> chooses columns, <code>WHERE</code> filters, <code>ORDER BY</code> sorts, <code>GROUP BY</code> summarises, <code>JOIN</code> combines tables.`,
    `SQL has been the language of data for about 50 years.`,
    `SELECT name, marks
FROM students
WHERE marks >= 80
ORDER BY marks DESC;`,
  ],
  [
    'Adding and Changing Data',
    `<code>INSERT</code> adds rows, <code>UPDATE</code> changes them and <code>DELETE</code> removes them — always use a WHERE clause, or every row changes.`,
    `UPDATE without WHERE changes every row in the table.`,
    `INSERT INTO students (name, marks) VALUES ('Ayan', 91);
UPDATE students SET marks = 93 WHERE name = 'Ayan';`,
  ],
  [
    'NoSQL Databases',
    `NoSQL databases store data as documents (MongoDB), key–value pairs (Redis), graphs (Neo4j) or wide columns — flexible for web apps and huge data.`,
    `Choose a database by the shape of your data.`,
  ],
  [
    'Big Data',
    `<strong>Big data</strong> is data too large or fast for ordinary tools — social media, sensors, transactions. Tools like Hadoop and Spark split work across many computers.`,
    `Big data is about volume, velocity and variety.`,
  ],
  [
    'Data Privacy',
    `Personal data must be protected. Laws like the EU's GDPR give people rights over their data. Collect only what you need and keep it secure.`,
    `Data about people is a responsibility, not just an asset.`,
  ],
  [
    'Data Cleaning',
    `Real data is messy: missing values, typos, duplicates and inconsistent formats. Cleaning data often takes most of a data project's time.`,
    `Bad data in means bad answers out.`,
  ],
  [
    'Statistics for Data',
    `Mean, median, mode, range and standard deviation summarise data. Correlation shows relationships — but correlation isn't causation.`,
    `Always ask whether a pattern could be coincidence.`,
  ],
  [
    'Data Formats',
    `Common formats: <strong>CSV</strong> (simple tables), <strong>JSON</strong> (web data), <strong>XML</strong>, <strong>Excel</strong> files and databases. Choosing a standard format makes data easy to share.`,
    `CSV files open in almost every program.`,
  ],
  [
    'Data Ethics and Bias',
    `Data can reflect unfair patterns from the past. Decisions based on biased data — like hiring or loans — can be unfair. Ask who is missing from the data.`,
    `Data is never perfectly neutral.`,
  ],
  [
    'Data Project: Class Survey',
    `Run a survey (favourite subject, sleep hours, travel time), collect results in a spreadsheet, clean the data, make charts and write three findings.`,
    `A small survey teaches the whole data process.`,
  ],
]);
