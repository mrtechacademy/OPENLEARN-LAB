const ACADEMY_COURSE = (() => {
  function page(title, body, css = '', script = '') {
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>
    body { font: 1rem/1.55 system-ui; color: #172336; margin: 1.25rem; }
    button, input { font: inherit; }
    button { cursor: pointer; }
${css ? '    ' + css.replaceAll('\n', '\n    ') : ''}
  </style>
</head>
<body>
  ${body.replaceAll('\n', '\n  ')}
${script ? '  <script>\n    ' + script.replaceAll('\n', '\n    ') + '\n  </script>' : ''}
</body>
</html>`;
  }

  const lesson = (id, title, concept, tasks, check, code) => ({ id, title, concept, tasks, check, code });
  const group = (id, title, level, outcome, lessons) => ({ id, title, level, outcome, lessons });

  return {
    html: {
      title: 'Web development',
      outcome: 'Build accessible, responsive pages and add behavior with JavaScript.',
      legacy: ['web-card'],
      modules: [
        group('html', 'HTML foundations', 'Beginner', 'Structure a page with meaningful elements.', [
          lesson('first-page', 'Your first web page', 'HTML describes the structure of a page. The browser reads the tags to decide what each part means.',
            ['Change the page title and main heading.', 'Add a second paragraph introducing a topic you like.'],
            'Your page shows one main heading followed by two paragraphs.',
            page('My first page', '<main>\n  <h1>My learning journal</h1>\n  <p>Today I built my first web page.</p>\n</main>')),
          lesson('links-lists', 'Links and lists', 'Use a list to group related items. A link uses its href to point to a page or an element with an ID.',
            ['Add a third item to the project list.', 'Add a section named Resources and link to it from the top.'],
            'Clicking the new link moves to the Resources heading in the preview.',
            page('Learning links', '<nav aria-label="On this page"><a href="#projects">Projects</a></nav>\n<main>\n  <h1>My learning links</h1>\n  <section id="projects">\n    <h2>Projects</h2>\n    <ul><li>Make a poster</li><li>Write a quiz</li></ul>\n  </section>\n</main>')),
          lesson('semantic-html', 'Semantic HTML and labels', 'Landmarks help people navigate. A form label connects to a field when its for attribute matches the field ID.',
            ['Use Tab to reach the name field. Click its label to focus it.', 'Add a labeled field for a favorite subject.'],
            'Each label focuses its own input. The fields can be reached using only the keyboard.',
            page('Accessible form', '<header><h1>Club signup</h1></header>\n<main>\n  <form>\n    <label for="name">Name</label>\n    <input id="name" name="name" autocomplete="name">\n  </form>\n</main>')),
        ]),
        group('css', 'CSS design and layout', 'Beginner', 'Style components and adapt layouts to screen size.', [
          lesson('web-card', 'Style a web card', 'CSS selectors target elements. Padding gives content room inside a card, while margin separates elements.',
            ['Change the card background and run the preview.', 'Adjust the padding, then compare the spacing with the starter.'],
            'The card fits the preview and its text stays readable at the new colors.',
            page('Web card', '<main class="card">\n  <h1>Hello, web!</h1>\n  <p>A small card built with HTML and CSS.</p>\n  <button id="greet" type="button">Say hello</button>\n  <p id="message" role="status"></p>\n</main>',
              '.card { max-width: 26rem; padding: 1.5rem; border: 2px solid #176d58; border-radius: 12px; background: #edf9f3; }',
              "document.querySelector('#greet').addEventListener('click', () => {\n  document.querySelector('#message').textContent = 'Hello, learner!';\n});")),
          lesson('flexbox', 'Arrange a row with Flexbox', 'Flexbox lays items out along one axis. Use gap for spacing and flex-wrap to let items move to another line.',
            ['Add another link and narrow the preview.', 'Compare justify-content values such as center and space-between.'],
            'The links stay visible and wrap cleanly when they run out of room.',
            page('Flexible navigation', '<nav class="menu" aria-label="Study topics">\n  <a href="#math">Math</a>\n  <a href="#art">Art</a>\n  <a href="#coding">Coding</a>\n</nav>\n<main>\n  <h1>Study topics</h1>\n  <h2 id="math">Math</h2>\n  <h2 id="art">Art</h2>\n  <h2 id="coding">Coding</h2>\n</main>',
              '.menu { display: flex; flex-wrap: wrap; gap: .75rem; justify-content: flex-start; }\n.menu a { padding: .5rem; background: #dbeafe; color: #12264a; border-radius: .4rem; }')),
          lesson('flex-grid', 'Flexible layouts with Grid', 'Grid arranges content into rows and columns. minmax() sets a lower and upper limit for each column.',
            ['Add a fourth project to the grid.', 'Change the minimum column width and notice when the cards wrap.'],
            'The cards keep their gap and stack when there is too little space.',
            page('Project grid', '<h1>Project gallery</h1>\n<div class="gallery">\n  <article>Poster</article><article>Quiz</article><article>Game</article>\n</div>',
              '.gallery { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr)); }\narticle { padding: 1rem; background: #dbeafe; border-radius: 8px; }')),
          lesson('responsive-page', 'Responsive layouts', 'A media query applies CSS when a condition is true. Start with a single column, then add space when the viewport grows.',
            ['Change the breakpoint and resize the browser to compare.', 'Add a clearly visible keyboard focus style to the link.'],
            'Both sections remain readable on a narrow screen and sit side by side on a wide one.',
            page('Responsive dashboard', '<h1>Study dashboard</h1>\n<main class="layout">\n  <section><h2>Today</h2><a href="#next">Jump to next task</a></section>\n  <section id="next"><h2>Next task</h2><p>Finish the CSS lesson.</p></section>\n</main>',
              '.layout { display: grid; gap: 1rem; }\nsection { padding: 1rem; background: #e2e8f0; }\n@media (min-width: 34rem) { .layout { grid-template-columns: 1fr 1fr; } }')),
        ]),
        group('js-basics', 'JavaScript fundamentals', 'Beginner', 'Use values, conditions, loops and functions.', [
          lesson('variables', 'Variables and calculations', 'Use const when a name keeps its value. Use let when you need to reassign it.',
            ['Change the price and quantity and predict the total.', 'Add a second item and include its cost.'],
            'The displayed total matches your manual calculation.',
            page('Project budget', '<h1>Project budget</h1>\n<p id="total"></p>', '',
              "const price = 12;\nlet quantity = 3;\nconst total = price * quantity;\ndocument.querySelector('#total').textContent = 'Total: ' + total;")),
          lesson('conditions', 'Conditions and decisions', 'An if statement chooses a branch based on a condition. Check boundary values to catch mistakes.',
            ['Try a score of 9, then 10 and 11.', 'Add a second threshold for an expert badge.'],
            'A score of 10 earns the starter badge and a score of 9 does not.',
            page('Badge check', '<h1>Badge check</h1>\n<p id="result"></p>', '',
              "const score = 10;\nlet badge;\nif (score >= 10) {\n  badge = 'Starter badge';\n} else {\n  badge = 'Keep practicing';\n}\ndocument.querySelector('#result').textContent = badge;")),
          lesson('loops-functions', 'Loops and functions', 'A function packages behavior into a reusable unit. A for…of loop visits each item in a list.',
            ['Add another name to the array.', 'Change greet() so every greeting ends with a question.'],
            'The list shows one greeting per name, in the original order.',
            page('Greetings', '<h1>Greetings</h1>\n<ul id="greetings"></ul>', '',
              "function greet(name) {\n  return 'Hello, ' + name + '!';\n}\nconst names = ['Mina', 'Sam', 'Ari'];\nconst list = document.querySelector('#greetings');\nfor (const name of names) {\n  const item = document.createElement('li');\n  item.textContent = greet(name);\n  list.append(item);\n}")),
        ]),
        group('dom', 'Interactive pages', 'Intermediate', 'Respond to events and update a page safely.', [
          lesson('events', 'Buttons and events', 'An event listener runs when an action happens. Keep state in a variable and render that state to the page.',
            ['Add a Reset button and connect a listener.', 'Add a minus button that never takes the count below zero.'],
            'Click, Enter and Space work on the buttons. Reset brings the displayed count back to zero.',
            page('Counter', '<h1>Counter</h1>\n<button id="add" type="button">Add one</button>\n<p id="count" role="status">0</p>', '',
              "let count = 0;\nconst output = document.querySelector('#count');\ndocument.querySelector('#add').addEventListener('click', () => {\n  count += 1;\n  output.textContent = count;\n});")),
          lesson('forms', 'Forms and input validation', 'A form collects values. Trim text, check that it meets your rules, and give feedback near the input.',
            ['Submit an empty name or spaces and read the feedback.', 'Require at least three characters and write a helpful message.'],
            'A valid name is accepted. Invalid entries stay editable and get an explanation.',
            page('Name check', '<h1>Name check</h1>\n<form id="form">\n  <label for="name">Display name</label>\n  <input id="name" maxlength="40" aria-describedby="result">\n  <button>Check</button>\n</form>\n<p id="result" role="status"></p>', '',
              "document.querySelector('#form').addEventListener('submit', (event) => {\n  event.preventDefault();\n  const name = document.querySelector('#name').value.trim();\n  document.querySelector('#result').textContent = name ? 'Hello, ' + name : 'Enter a name.';\n});")),
          lesson('debugging', 'Debugging a broken total', 'Values read from a text input are strings. Convert to a number before addition, and check the smallest example first.',
            ['Predict what adding 2 and 3 does in the starter, then run it.', 'Use Number() on both inputs before adding. Try decimal values too.'],
            'The fixed preview shows 5 for 2 plus 3, and 4 for 1.5 plus 2.5.',
            page('Debug the total', '<h1>Debug the total</h1>\n<p id="answer"></p>', '',
              "const first = '2';\nconst second = '3';\nconst total = first + second; // This is the line to investigate.\ndocument.querySelector('#answer').textContent = total;")),
        ]),
        group('data', 'Data and asynchronous code', 'Intermediate', 'Work with arrays, objects, JSON and delayed results.', [
          lesson('objects', 'Arrays of objects', 'An object gives related values named properties. An array lets you store many objects and process them together.',
            ['Add another book object with a title and status.', 'Display only books whose status is Reading.'],
            'The list uses each book’s title and status and filters correctly.',
            page('Reading list', '<h1>Reading list</h1>\n<ul id="books"></ul>', '',
              "const books = [\n  { title: 'A Book of Stars', status: 'Reading' },\n  { title: 'Garden Notes', status: 'Finished' },\n];\nfor (const book of books) {\n  const item = document.createElement('li');\n  item.textContent = book.title + ' · ' + book.status;\n  document.querySelector('#books').append(item);\n}")),
          lesson('json', 'Read and validate JSON', 'JSON stores data as text. JSON.parse() reads it and can throw an error if the text has invalid syntax.',
            ['Add a second subject to the JSON string.', 'Remove a quote to trigger the error, then put it back.'],
            'Valid JSON shows the subjects. Invalid JSON shows the error message.',
            page('JSON reader', '<h1>JSON reader</h1>\n<p id="result" role="status"></p>', '',
              `const raw = '{"subjects":["Math","Art"]}';
const result = document.querySelector('#result');
try {
  const data = JSON.parse(raw);
  result.textContent = data.subjects.join(', ');
} catch {
  result.textContent = 'Check the JSON syntax and structure.';
}`)),
          lesson('async', 'Promises and loading states', 'A promise represents a future result. Use await inside an async function, and show feedback while a result is pending.',
            ['Change the delay and watch the loading state.', 'Change resolve() to reject() and verify that the error message appears.'],
            'The preview shows Loading first, then a result or a helpful error.',
            page('Async example', '<h1>Loading a lesson</h1>\n<p id="status" role="status">Loading…</p>', '',
              "const load = () => new Promise((resolve, reject) => {\n  setTimeout(() => resolve('Lesson ready'), 800);\n});\nasync function start() {\n  const status = document.querySelector('#status');\n  try {\n    status.textContent = await load();\n  } catch {\n    status.textContent = 'Could not load the lesson.';\n  }\n}\nstart();")),
          lesson('fetch-json', 'Fetch data and handle errors', 'fetch() returns a response. Check response.ok before reading JSON. This starter uses a small local data URL to practice without a service.',
            ['Change the title inside the sample data and reload the list.', 'Replace the JSON with broken text and check the error state.'],
            'The title appears for valid JSON. Broken data shows a readable error.',
            page('Fetch practice', '<h1>Fetch practice</h1>\n<button id="load">Load lesson</button>\n<p id="result" role="status"></p>', '',
              `const sample = 'data:application/json,' + encodeURIComponent('{"title":"Learn to fetch"}');
const result = document.querySelector('#result');
document.querySelector('#load').addEventListener('click', async () => {
  result.textContent = 'Loading…';
  try {
    const response = await fetch(sample);
    if (!response.ok) throw new Error('Request failed');
    const lesson = await response.json();
    result.textContent = lesson.title;
  } catch {
    result.textContent = 'Could not read the lesson data.';
  }
});`)),
        ]),
        group('web-project', 'Web project workshop', 'Intermediate', 'Combine structure, styling, data and accessibility in a project.', [
          lesson('quiz-project', 'Build a quiz question', 'Separate the question and answer data from the event handler. Give feedback without relying on color alone.',
            ['Replace the question and add a third option.', 'Count how many attempts it takes to get the answer right.'],
            'Keyboard users can choose every answer and read the result as text.',
            page('Mini quiz', '<h1>Mini quiz</h1>\n<p>Which number is even?</p>\n<div id="options"></div>\n<p id="feedback" role="status"></p>', 'button { margin: .3rem; }',
              "const answers = [{ label: '3', correct: false }, { label: '4', correct: true }];\nfor (const answer of answers) {\n  const button = document.createElement('button');\n  button.textContent = answer.label;\n  button.addEventListener('click', () => {\n    document.querySelector('#feedback').textContent = answer.correct ? 'Correct!' : 'Try again.';\n  });\n  document.querySelector('#options').append(button);\n}")),
          lesson('search-project', 'Filter a small catalogue', 'Filtering returns a new array of matching items. Render the results again whenever the search changes.',
            ['Add three more subjects and try upper-case search text.', 'Show “No matches” when the results array is empty.'],
            'Searching for ART finds Art, and clearing the input restores the full list.',
            page('Search subjects', '<h1>Search subjects</h1>\n<label for="query">Find a subject</label>\n<input id="query" type="search">\n<ul id="results"></ul>', '',
              "const subjects = ['Math', 'Art', 'History'];\nconst query = document.querySelector('#query');\nconst results = document.querySelector('#results');\nfunction render() {\n  results.replaceChildren();\n  const matches = subjects.filter((name) => name.toLowerCase().includes(query.value.toLowerCase()));\n  for (const name of matches) {\n    const item = document.createElement('li');\n    item.textContent = name;\n    results.append(item);\n  }\n}\nquery.addEventListener('input', render);\nrender();")),
          lesson('web-capstone', 'Capstone: learning dashboard', 'A dashboard combines data and interaction. Choose a small feature set, then test each part with real inputs.',
            ['Add three real study goals and make the progress summary update when a goal is checked.', 'Add a responsive layout. Test with Tab, Space and a narrow window.'],
            'The finished dashboard has a heading, labeled goals and a correct progress count at 0%, halfway and 100%.',
            page('Learning dashboard', '<main>\n  <h1>Learning dashboard</h1>\n  <fieldset><legend>Study goals</legend>\n    <label><input type="checkbox"> Read one lesson</label>\n    <label><input type="checkbox"> Try a quiz</label>\n  </fieldset>\n  <p id="progress" role="status">0 of 2 goals finished</p>\n</main>', 'label { display: block; margin-block: .4rem; }',
              "const goals = [...document.querySelectorAll('input[type=checkbox]')];\nfunction update() {\n  const finished = goals.filter((goal) => goal.checked).length;\n  document.querySelector('#progress').textContent = finished + ' of ' + goals.length + ' goals finished';\n}\nfor (const goal of goals) goal.addEventListener('change', update);")),
        ]),
      ],
    },
    p5: {
      title: 'Creative coding',
      outcome: 'Draw, animate and build small interactive games with p5.js.',
      legacy: ['canvas', 'bounce', 'clicker', 'brush', 'keyboard', 'wave', 'jump', 'pong'],
      modules: [
        group('drawing', 'Drawing with p5.js', 'Beginner', 'Draw shapes with coordinates, colors and repetition.', [
          lesson('canvas', 'Canvas and glowing circle', 'setup() runs once. draw() runs repeatedly, so changing mouse coordinates can move a shape.',
            ['Move the pointer over the canvas and follow the circle.', 'Change its diameter and choose a new fill color.'],
            'The circle follows the pointer and shows your new color and size.',
            `function setup() {
  createCanvas(340, 240);
}

function draw() {
  background(15, 23, 42);
  fill(45, 212, 191);
  noStroke();
  circle(mouseX, mouseY, 45);
}`),
          lesson('pattern', 'Shapes and repeating patterns', 'A loop can draw the same shape in several positions. The loop step changes the distance between shapes.',
            ['Change the spacing between circles.', 'Add a second row and give it a different color.'],
            'Each row has evenly spaced circles and a different color.',
            `function setup() {
  createCanvas(340, 240);
  background(15, 23, 42);
  fill(125, 211, 252);
  noStroke();
  for (let x = 25; x < width; x += 45) {
    circle(x, 100, 28);
  }
}`),
          lesson('brush', 'Paint with a color brush', 'When you leave the background alone inside draw(), new marks build on previous frames.',
            ['Drag across the preview to paint.', 'Use a constant for the brush size and change it to make wider marks.'],
            'New marks accumulate while dragging. Running the code again clears the painting.',
            `function setup() {
  createCanvas(340, 240);
  background(15, 23, 42);
}

function draw() {
  if (mouseIsPressed) {
    noStroke();
    fill(random(100, 255), random(120, 255), random(150, 255));
    circle(mouseX, mouseY, 20);
  }
}`),
        ]),
        group('motion', 'Animation and movement', 'Beginner', 'Use state and input to control moving shapes.', [
          lesson('bounce', 'Bouncing ball physics', 'Position tells you where a ball is. Speed changes that position each frame and reverses at a boundary.',
            ['Change the speed and compare the motion.', 'Use the same idea to make the ball bounce vertically.'],
            'The ball reverses at both sides and stays inside the canvas.',
            `let x = 45;
let speed = 4;

function setup() { createCanvas(340, 240); }

function draw() {
  background(15, 23, 42);
  fill(250, 204, 21);
  circle(x, 120, 40);
  x += speed;
  if (x < 20 || x > width - 20) {
    x = constrain(x, 20, width - 20);
    speed = -speed;
  }
}`),
          lesson('keyboard', 'Keyboard-controlled character', 'keyIsDown() checks whether a key is currently pressed. constrain() keeps a value inside a range.',
            ['Click the preview and move with the arrow keys.', 'Change the speed and add a second control using the W key.'],
            'The player moves in all directions and stays inside the drawing area.',
            `let x = 150;
let y = 100;

function setup() { createCanvas(340, 240); }

function draw() {
  background(15, 23, 42);
  if (keyIsDown(LEFT_ARROW)) x -= 4;
  if (keyIsDown(RIGHT_ARROW)) x += 4;
  if (keyIsDown(UP_ARROW)) y -= 4;
  if (keyIsDown(DOWN_ARROW)) y += 4;
  x = constrain(x, 0, width - 34);
  y = constrain(y, 0, height - 34);
  fill(125, 211, 252);
  rect(x, y, 34, 34, 6);
}`),
          lesson('wave', 'Animate a sine wave', 'sin() produces a value from -1 to 1. Multiplying it changes the height of the wave.',
            ['Change the amplitude from 40 to 65.', 'Change the phase step to make the animation slower.'],
            'The wave changes height and speed independently.',
            `let phase = 0;
function setup() { createCanvas(340, 240); }

function draw() {
  background(15, 23, 42);
  fill(196, 181, 253);
  noStroke();
  for (let x = 12; x < width; x += 20) {
    const y = height / 2 + sin(phase + x / 40) * 40;
    circle(x, y, 14);
  }
  phase += 0.06;
}`),
        ]),
        group('game-basics', 'Game mechanics', 'Intermediate', 'Combine input, collisions and scoring.', [
          lesson('clicker', 'Click a target and keep score', 'dist() measures how far apart two points are. A click inside the radius counts as a hit.',
            ['Try a hit and a miss and compare the score.', 'Shrink the target after each successful click.'],
            'The score rises only on a hit, and the target always stays on screen.',
            `let targetX = 150;
let targetY = 120;
let score = 0;
function setup() { createCanvas(340, 240); }

function draw() {
  background(15, 23, 42);
  fill(251, 146, 160);
  circle(targetX, targetY, 44);
  fill(255);
  textSize(18);
  text('Score: ' + score, 12, 26);
}

function mousePressed() {
  if (dist(mouseX, mouseY, targetX, targetY) < 22) {
    score += 1;
    targetX = random(30, width - 30);
    targetY = random(55, height - 30);
  }
}`),
          lesson('jump', 'Gravity and jumping', 'Gravity changes velocity each frame. A jump starts with an upward velocity, and landing sets it to zero.',
            ['Click to jump and change the gravity to compare.', 'Add a second way to jump using the space bar.'],
            'A jump returns to the floor and cannot restart in mid-air.',
            `let y = 190;
let velocity = 0;
const floorY = 190;
function setup() { createCanvas(340, 240); }

function draw() {
  background(15, 23, 42);
  velocity += 0.6;
  y += velocity;
  if (y >= floorY) {
    y = floorY;
    velocity = 0;
  }
  fill(250, 204, 21);
  rect(150, y, 34, 34, 6);
}

function mousePressed() {
  if (y === floorY) velocity = -11;
}`),
          lesson('pong', 'Paddle and ball', 'A collision needs position and direction checks. A ball should only bounce when it is moving toward the paddle.',
            ['Move the paddle to return the ball.', 'Count successful hits and show the count on the canvas.'],
            'A downward-moving ball bounces on a hit, resets on a miss, and does not bounce twice.',
            `let x = 160, y = 80, dx = 3, dy = 3;
function setup() { createCanvas(340, 240); }

function draw() {
  background(15, 23, 42);
  const paddle = constrain(mouseX - 30, 0, width - 60);
  fill(45, 212, 191);
  rect(paddle, 220, 60, 10);
  fill(255);
  circle(x, y, 16);
  x += dx;
  y += dy;
  if (x < 8 || x > width - 8) dx = -dx;
  if (y < 8) dy = abs(dy);
  if (dy > 0 && y >= 212 && y < 220 && x >= paddle && x <= paddle + 60) dy = -dy;
  if (y > height + 8) { x = width / 2; y = 80; dy = 3; }
}`),
        ]),
        group('creative-project', 'Creative project workshop', 'Intermediate', 'Build a small game with collections and clear start and end states.', [
          lesson('particles', 'Manage many moving objects', 'An array can hold many objects with their own positions and speeds. Update each object once per frame.',
            ['Add three objects to the array and give each a different speed.', 'Change the wrap rule so objects re-enter from the other edge.'],
            'Every object moves independently and remains visible over time.',
            `const dots = [
  { x: 20, y: 70, speed: 2 },
  { x: 60, y: 120, speed: 4 },
  { x: 100, y: 170, speed: 3 }
];
function setup() { createCanvas(340, 240); }

function draw() {
  background(15, 23, 42);
  fill(125, 211, 252);
  for (const dot of dots) {
    dot.x = (dot.x + dot.speed) % width;
    circle(dot.x, dot.y, 18);
  }
}`),
          lesson('game-state', 'Game states and timers', 'A state such as ready, playing or finished determines what the game draws and which inputs it accepts.',
            ['Start the timer and wait for the end screen.', 'Allow a click on the end screen to start a new round.'],
            'The timer counts down once per round and resets when you restart.',
            `let state = 'ready';
let startedAt = 0;
function setup() { createCanvas(340, 240); }

function draw() {
  background(15, 23, 42);
  fill(255);
  textSize(20);
  if (state === 'ready') text('Click to start', 25, 110);
  if (state === 'playing') {
    const remaining = max(0, 5 - floor((millis() - startedAt) / 1000));
    text('Time: ' + remaining, 25, 110);
    if (remaining === 0) state = 'finished';
  }
  if (state === 'finished') text('Round finished', 25, 110);
}

function mousePressed() {
  if (state === 'ready') { startedAt = millis(); state = 'playing'; }
}`),
          lesson('creative-capstone', 'Capstone: timed target game', 'Combine position, collision, score and time. Keep reset logic in one function so a second round starts cleanly.',
            ['Give the game a start screen, then add a visible restart instruction after time runs out.', 'Test hits, misses, the timer boundary and a full second round.'],
            'Hits earn points only during play. A new round resets both the score and the timer.',
            `let x, y, score, startedAt;
const seconds = 12;
function setup() { createCanvas(340, 240); resetRound(); }

function resetRound() {
  score = 0;
  startedAt = millis();
  moveTarget();
}

function moveTarget() {
  x = random(28, width - 28);
  y = random(55, height - 28);
}

function timeLeft() {
  return max(0, seconds - floor((millis() - startedAt) / 1000));
}

function draw() {
  background(15, 23, 42);
  fill(255);
  textSize(16);
  text('Score: ' + score + '     Time: ' + timeLeft(), 12, 25);
  if (timeLeft() > 0) {
    fill(45, 212, 191);
    circle(x, y, 44);
  } else {
    text('Click to restart', 25, 115);
  }
}

function mousePressed() {
  if (timeLeft() === 0) resetRound();
  else if (dist(mouseX, mouseY, x, y) < 22) {
    score += 1;
    moveTarget();
  }
}`),
        ]),
      ],
    },
  };
})();
