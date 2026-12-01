/* Original guided projects. Checklists describe practice, not verified hardware results. */
const GUIDED_PROJECTS = [
  {
    id: 'first-website',
    title: 'My first website',
    topic: 'webdev',
    tool: 'builder.html?mode=web',
    type: 'Website',
    description: 'Build a friendly one-page website about a hobby or an imaginary club.',
    steps: [
      [
        'Plan your page',
        'Choose a hobby or imaginary club. Write a title, a welcome sentence, and three things visitors can learn. Avoid real addresses, phone numbers, and personal photos.',
      ],
      [
        'Create the content',
        'Use one h1 heading, short paragraphs, and a list. Give each section a clear heading. Try changing the starter title and the three list items.',
      ],
      [
        'Choose readable colors',
        'Set a background, text color, and accent. Make sure you can read each button. Use the browser phone preview and increase the text size.',
      ],
      [
        'Add an interaction',
        'Change the button message in the JavaScript. Press the button and check that the new text appears. Try operating it using Tab and Enter.',
      ],
      [
        'Test your website',
        'Check the title, spelling, keyboard controls, and a narrow window. Make a change based on one piece of feedback from a friend or grown-up.',
      ],
      [
        'Explain and finish',
        'Save the finished page to your portfolio. Write what you built, one problem you solved, and one improvement you would make next.',
      ],
    ],
    code: `<!doctype html>
<html lang="en">
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>My Curiosity Club</title>
  <style>
    body {
      font: 18px/1.7 system-ui;
      max-width: 700px;
      margin: 40px auto;
      padding: 20px;
      background: #eef7f2;
      color: #193c2c;
    }
    button {
      font: inherit;
      padding: 12px 20px;
      background: #24613d;
      color: white;
      border: 0;
      border-radius: 8px;
    }
    button:focus-visible {
      outline: 3px solid #68439c;
      outline-offset: 4px;
    }
  </style>
  <h1>My Curiosity Club</h1>
  <p>A place for new ideas.</p>
  <h2>What we enjoy</h2>
  <ul>
    <li>Reading</li>
    <li>Building</li>
    <li>Asking questions</li>
  </ul>
  <button id="discover">Discover an idea</button>
  <p id="message" aria-live="polite"></p>
  <script>
    document.getElementById('discover').onclick = () =>
      (document.getElementById('message').textContent =
        'Try making something new today!');
  </script>
</html>
`,
  },
  {
    id: 'quiz-game',
    title: 'Make a quiz game',
    topic: 'gamedev',
    tool: 'builder.html?mode=game',
    type: 'Game',
    description: 'Create a three-question game with a score, clear feedback, and a restart button.',
    steps: [
      [
        'Plan fair questions',
        'Write three questions with answers you can check. Decide what happens after a correct answer, a wrong answer, and the final question.',
      ],
      [
        'Make the game screen',
        'Give the game a title. Add space for the question, answer buttons, a score, and feedback. Keep the buttons large enough to press.',
      ],
      [
        'Connect answers to a score',
        'Compare the chosen answer with the correct one. Award one point for each correct answer. Disable old answers after the player chooses.',
      ],
      [
        'Finish the round',
        'Show Game over after the last question. Show the final score and add a restart button that clears the score and question number.',
      ],
      [
        'Test the game',
        'Try all correct answers, all wrong answers, and repeated clicks. Check that the score never grows from pressing a used answer twice.',
      ],
      [
        'Explain and finish',
        'Save your game to the portfolio. Explain how you prevented repeated clicks and describe one question you improved.',
      ],
    ],
    code: `<!doctype html>
<html lang="en">
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>My Quiz Game</title>
  <style>
    body {
      font: 18px/1.7 system-ui;
      max-width: 650px;
      margin: 40px auto;
      padding: 20px;
      background: #edf6fc;
      color: #12314b;
    }
    button {
      font: inherit;
      padding: 12px;
      margin: 5px;
      border: 1px solid #075985;
      border-radius: 8px;
      background: white;
      color: #12314b;
    }
    button:disabled {
      opacity: 0.6;
    }
  </style>
  <h1>My Quiz Game</h1>
  <p id="question"></p>
  <div id="answers"></div>
  <p id="feedback" aria-live="polite"></p>
  <button id="next" hidden>Next question</button>
  <button id="restart">Restart</button>
  <script>
    const questions = [
      ['What is 2 + 3?', ['4', '5', '6'], 1],
      ['Which planet do we live on?', ['Mars', 'Earth', 'Venus'], 1],
      [
        'What does HTML describe?',
        ['Web content', 'Battery voltage', 'Motor speed'],
        0,
      ],
    ];
    let index = 0,
      score = 0,
      locked = false;
    const el = (id) => document.getElementById(id);
    function show() {
      locked = false;
      el('feedback').textContent = 'Score: ' + score;
      el('next').hidden = true;
      el('answers').replaceChildren();
      if (index === questions.length) {
        el('question').textContent =
          'Game over. You scored ' + score + ' out of ' + questions.length;
        return;
      }
      const [q, answers, correct] = questions[index];
      el('question').textContent = q;
      answers.forEach((text, i) => {
        const b = document.createElement('button');
        b.textContent = text;
        b.onclick = () => {
          if (locked) return;
          locked = true;
          if (i === correct) score++;
          el('feedback').textContent =
            (i === correct
              ? 'Correct! '
              : 'The answer is ' + answers[correct] + '. ') +
            'Score: ' +
            score;
          el('answers')
            .querySelectorAll('button')
            .forEach((x) => (x.disabled = true));
          el('next').hidden = false;
        };
        el('answers').append(b);
      });
    }
    el('next').onclick = () => {
      index++;
      show();
    };
    el('restart').onclick = () => {
      index = score = 0;
      show();
    };
    show();
  </script>
</html>
`,
  },
  {
    id: 'arduino-lights',
    title: 'Build a three-light controller',
    topic: 'arduino',
    tool: 'circuit',
    type: 'Circuit',
    description: 'Plan and simulate an UNO R3 light sequence, then document the circuit.',
    steps: [
      [
        'Plan the sequence',
        'Draw red, amber, and green states. Use a tabletop demonstration only. Choose the starting state and the duration of each light.',
      ],
      [
        'Plan safe connections',
        'For a classic UNO R3, connect each LED through its own 1 kΩ series resistor to a signal pin and GND. Check LED polarity. Never connect a real traffic signal or mains equipment.',
      ],
      [
        'Write the program',
        'Name the LED pins and store the current state. Use unsigned millis() subtraction to decide when to change states without a long delay.',
      ],
      [
        'Try the simulation',
        'Open Circuit Lab and select UNO R3. Enter the sketch using pins 8, 9, and 10. The lab is a learning simulation; check its supported components and timing before relying on a result.',
      ],
      [
        'Review with a grown-up',
        'Check the pin list, resistor values, timing, and startup behavior. A successful simulation does not prove a physical circuit is safe. Disconnect power before changing wires.',
      ],
      [
        'Explain and finish',
        'Save the sketch and your wiring notes to the portfolio. Explain why each LED needs a resistor and how the program changes state.',
      ],
    ],
    code: `// Classic UNO R3. Each external LED needs its own 1 kOhm resistor.
const byte ledPins[] = {8, 9, 10};
const unsigned long duration[] = {3000, 1000, 3000};
byte currentState = 0;
unsigned long changedAt = 0;
void showState() {
  for (byte i = 0; i < 3; i++) digitalWrite(ledPins[i], i == currentState ? HIGH : LOW);
}
void setup() {
  for (byte pin : ledPins) pinMode(pin, OUTPUT);
  showState();
  changedAt = millis();
}
void loop() {
  unsigned long now = millis();
  if (now - changedAt >= duration[currentState]) {
    currentState = (currentState + 1) % 3;
    changedAt = now;
    showState();
  }
}`,
  },
];

const LEARNING_TOUR = [
  {
    en: 'Choose a learning path. Start with the first unit and take one small lesson at a time.',
    bn: 'একটি শেখার পথ বেছে নাও। প্রথম ইউনিট থেকে শুরু করে একবারে একটি ছোট পাঠ পড়ো।',
  },
  {
    en: 'Read the lesson and try the activity. Mark it as read when you finish.',
    bn: 'পাঠটি পড়ো এবং কাজটি চেষ্টা করো। শেষ হলে পড়া হয়েছে চিহ্ন দাও।',
  },
  {
    en: 'Answer a knowledge check. A mistake becomes a question you can practise again.',
    bn: 'একটি প্রশ্নের উত্তর দাও। ভুল হলে প্রশ্নটি পরে আবার অনুশীলন করতে পারবে।',
  },
  {
    en: 'Build a guided project. Save your work and write what you learned.',
    bn: 'ধাপে ধাপে একটি প্রজেক্ট বানাও। কাজটি সংরক্ষণ করো এবং কী শিখেছ তা লেখো।',
  },
  {
    en: 'Download a lesson pack to read without internet. Bring its progress file back here later.',
    bn: 'ইন্টারনেট ছাড়া পড়ার জন্য পাঠের প্যাক ডাউনলোড করো। পরে অগ্রগতির ফাইল এখানে নিয়ে এসো।',
  },
  {
    en: 'Your dashboard shows the next step. Small steps help you keep learning.',
    bn: 'তোমার ড্যাশবোর্ড পরের ধাপ দেখায়। ছোট ছোট ধাপে শিখতে থাকো।',
  },
];
