/* ===== WEB DEVELOPMENT — complete course (part 3) ===== */
U('webdev', 'Advanced JavaScript', [
  [
    'Synchronous vs Asynchronous',
    `JavaScript runs one thing at a time. Slow tasks (network requests, timers) are <strong>asynchronous</strong>: they start, the code continues, and a callback, promise or await handles the result later.`,
    `Asynchronous code is why pages stay responsive while loading data.`,
  ],
  [
    'The Event Loop',
    `The <strong>event loop</strong> runs your code, then takes the next waiting task (a click, a timer, a finished request) from the queue. Long-running code blocks everything — including clicks and scrolling.`,
    `A frozen page usually means a long loop is blocking the event loop.`,
  ],
  [
    'Callbacks',
    `A <strong>callback</strong> is a function passed to another function to run later, like in setTimeout or addEventListener. Deeply nested callbacks become hard to read ("callback hell").`,
    `Callbacks were JavaScript's first answer to waiting.`,
  ],
  [
    'Promises',
    `A <strong>Promise</strong> represents a future result: pending, then fulfilled or rejected. Handle with <code>.then()</code> and <code>.catch()</code>.`,
    `Promises turned callback pyramids into readable chains.`,
  ],
  [
    'async and await',
    `<code>async</code> functions can <code>await</code> promises, making asynchronous code read like normal top-to-bottom code. Wrap awaits in try/catch to handle errors.`,
    `await pauses only the async function — not the whole page.`,
    `<p id="o">Waiting…</p>
<script>
  const wait = ms => new Promise(r => setTimeout(r, ms));
  (async () => { await wait(1500); o.textContent = 'Done after 1.5 seconds!'; })();
</script>`,
  ],
  [
    'Fetching Data with fetch()',
    `<code>fetch(url)</code> requests data from a server and returns a promise. <code>await res.json()</code> parses JSON. Check <code>res.ok</code> for errors.`,
    `fetch() is how web apps load data without reloading the page.`,
    `<p id="o">Loading…</p>
<script>
  fetch('https://en.wikipedia.org/api/rest_v1/page/summary/Web_browser')
    .then(r => r.json())
    .then(d => o.textContent = d.extract)
    .catch(() => o.textContent = 'Needs internet');
</script>`,
  ],
  [
    'Promise.all and Parallel Requests',
    `<code>Promise.all([…])</code> runs several promises at once and waits for all — much faster than awaiting one after another.`,
    `Three requests in parallel take as long as the slowest one, not all three added.`,
  ],
  [
    'Error Handling for Networks',
    `Networks fail: handle offline errors, timeouts (AbortController) and bad status codes, show friendly messages and offer a retry button.`,
    `Always design for "the request failed".`,
  ],
  [
    'Higher-Order Functions',
    `Functions that take or return functions — map, filter, reduce, event listeners and your own helpers — make code shorter and more reusable.`,
    `Passing functions around is one of JavaScript's superpowers.`,
  ],
  [
    'The this Keyword',
    `<code>this</code> refers to the object calling a method. Arrow functions don't have their own this — they use the surrounding one, which is why they're handy in callbacks.`,
    `Confused by this? An arrow function often fixes it.`,
  ],
  [
    'Prototypes and Inheritance',
    `JavaScript objects inherit from <strong>prototypes</strong>. Classes are a cleaner syntax on top: <code>class Cat extends Animal</code> uses prototype inheritance under the hood.`,
    `Every array can use map() because it inherits from Array.prototype.`,
  ],
  [
    'Getters, Setters and Private Fields',
    `Classes can have getters and setters that run code when properties are read or written, and private fields (<code>#secret</code>) hidden from outside code.`,
    `Private fields protect an object's internal state.`,
  ],
  [
    'Iterators and Generators',
    `Generators (<code>function*</code>) produce values one at a time with <code>yield</code> — useful for sequences and lazy processing.`,
    `Generators can describe infinite sequences without infinite memory.`,
  ],
  [
    'Maps and Sets',
    `<code>Map</code> stores key–value pairs with any key type; <code>Set</code> stores unique values — a quick way to remove duplicates: <code>[...new Set(arr)]</code>.`,
    `new Set removes duplicates in one line.`,
  ],
  [
    'Regular Expressions',
    `Regular expressions match text patterns: <code>/\\d+/</code> finds numbers, <code>/^\\S+@\\S+$/</code> roughly checks emails. Methods: test(), match(), replace().`,
    `Regex is powerful but hard to read — comment what each pattern does.`,
  ],
  [
    'Immutability',
    `Avoid changing data in place: create new arrays and objects with spread, map and filter. It makes bugs rarer and is central to frameworks like React.`,
    `Changing data in one place shouldn't surprise another.`,
  ],
  [
    'Debouncing and Throttling',
    `<strong>Debounce</strong> waits until the user stops typing before acting (search boxes); <strong>throttle</strong> limits how often a function runs (scroll handlers).`,
    `Debouncing a search box can cut server requests by 90%.`,
  ],
  [
    'Web Workers',
    `Web Workers run JavaScript on a background thread for heavy calculations without freezing the page; they communicate with messages.`,
    `Workers keep the interface smooth during heavy work.`,
  ],
  [
    'Memory and Performance',
    `Avoid memory leaks by removing unused event listeners and timers. Measure performance with DevTools → Performance and Lighthouse.`,
    `Measure first — guesses about slowness are often wrong.`,
  ],
  [
    'TypeScript',
    `<strong>TypeScript</strong> adds types to JavaScript (<code>let age: number</code>), catching mistakes before code runs. It compiles to plain JavaScript and is widely used in professional projects.`,
    `TypeScript finds many bugs while you type.`,
  ],
]);
U('webdev', 'Web APIs & Data', [
  [
    'What Are Web APIs?',
    `Browsers provide built-in <strong>Web APIs</strong>: DOM, fetch, storage, geolocation, canvas, audio, clipboard, notifications and many more — all callable from JavaScript.`,
    `The browser is a huge toolbox your code can use.`,
  ],
  [
    'REST APIs',
    `A <strong>REST API</strong> exposes data through URLs and HTTP methods: GET /users (list), POST /users (create), PUT /users/5 (update), DELETE /users/5 (remove). Responses are usually JSON.`,
    `REST APIs let different apps share the same data.`,
  ],
  [
    'HTTP Status Codes',
    `2xx success (200 OK, 201 Created), 3xx redirects (301 Moved), 4xx client errors (400 Bad Request, 401 Unauthorized, 404 Not Found, 429 Too Many Requests), 5xx server errors (500, 503).`,
    `404 means "not found"; 500 means "the server broke".`,
  ],
  [
    'CORS',
    `<strong>CORS</strong> (Cross-Origin Resource Sharing) is a browser security rule: a page can only read responses from another domain if that server allows it with special headers. "CORS error" means the server didn't allow your site.`,
    `CORS is enforced by browsers, not servers — server-to-server calls aren't affected.`,
  ],
  [
    'API Keys and Security',
    `Many APIs need a key. Keys in front-end code are visible to everyone — keep secret keys on a server, and use restricted or public keys in browsers.`,
    `Anything in your JavaScript can be read by any visitor.`,
  ],
  [
    'Geolocation',
    `<code>navigator.geolocation.getCurrentPosition()</code> asks the user for their location (with permission) — used for maps and local weather, as in this site's footer.`,
    `The browser always asks permission before sharing location.`,
  ],
  [
    'Clipboard API',
    `<code>navigator.clipboard.writeText('text')</code> copies to the clipboard (after a user action). Reading the clipboard needs permission.`,
    `"Copy" buttons use the Clipboard API.`,
  ],
  [
    'Notifications',
    `The Notification API shows system notifications after the user grants permission — used by chat and email apps.`,
    `Ask for notification permission only when it clearly helps the user.`,
  ],
  [
    'Speech Synthesis and Recognition',
    `<code>speechSynthesis.speak()</code> reads text aloud (this site's read-aloud uses it). The Web Speech API's recognition turns speech into text in Chrome-based browsers.`,
    `A few lines of code can make a web page talk.`,
    `<button onclick="speechSynthesis.speak(new SpeechSynthesisUtterance('Hello! I am your browser.'))">Speak</button>`,
  ],
  [
    'Web Audio',
    `The Web Audio API generates and processes sound — synthesizers, games and visualizers. This site's quiz beeps use it.`,
    `An oscillator node is a tiny synthesizer in your browser.`,
  ],
  [
    'Media and Camera',
    `<code>navigator.mediaDevices.getUserMedia()</code> accesses the camera and microphone (with permission) for video calls, QR scanners and photo apps.`,
    `Video calling websites are built on this API.`,
  ],
  [
    'IndexedDB',
    `<strong>IndexedDB</strong> is a browser database for large amounts of structured data — offline apps and caches. Libraries like idb make it easier.`,
    `localStorage is a notebook; IndexedDB is a filing cabinet.`,
  ],
  [
    'Service Workers and Offline Apps',
    `A <strong>service worker</strong> is a script that can cache files and serve them offline. Combined with a manifest file, it makes a <strong>Progressive Web App (PWA)</strong> that installs like an app.`,
    `PWAs work offline and can be installed from the browser.`,
  ],
  [
    'WebSockets',
    `WebSockets keep a two-way connection open for real-time apps: chat, multiplayer games, live dashboards.`,
    `WebSockets let servers push updates without being asked.`,
  ],
  [
    'Working with Maps',
    `Libraries like <strong>Leaflet</strong> (with OpenStreetMap) add interactive maps with markers and routes for free.`,
    `OpenStreetMap is a Wikipedia-like map anyone can edit.`,
  ],
  [
    'Data Project: Weather Dashboard',
    `Use geolocation and a free weather API (like Open-Meteo, used by this site) to show current conditions and a 7-day forecast with icons.`,
    `Real data makes a project feel alive.`,
  ],
]);
U('webdev', 'Tools & Workflow', [
  [
    'The Command Line',
    `The terminal runs tools by typing commands: <code>cd</code> (change folder), <code>ls</code>/<code>dir</code> (list), <code>mkdir</code> (make folder). Modern web tools are run from the command line.`,
    `A few terminal commands unlock the whole developer toolbox.`,
  ],
  [
    'Git Basics',
    `<strong>Git</strong> tracks changes in your code. Key commands: <code>git init</code>, <code>git add</code>, <code>git commit -m "message"</code>, <code>git status</code>, <code>git log</code>.`,
    `Commit small, commit often, write clear messages.`,
  ],
  [
    'Branches and Merging',
    `Branches let you try features without breaking the main code: <code>git switch -c new-feature</code>, then merge when it works. Merge conflicts happen when two branches change the same lines.`,
    `Branches make experimenting safe.`,
  ],
  [
    'GitHub',
    `<strong>GitHub</strong> hosts Git repositories online for backup, sharing and teamwork. Push with <code>git push</code>; collaborate with pull requests and reviews.`,
    `A GitHub profile is a developer's portfolio.`,
  ],
  [
    'Node.js and npm',
    `<strong>Node.js</strong> runs JavaScript outside the browser. <strong>npm</strong> installs packages: <code>npm install</code> reads package.json; <code>npm run dev</code> runs project scripts.`,
    `npm is the world's largest software registry.`,
  ],
  [
    'Bundlers and Vite',
    `Bundlers combine and optimise files for production. <strong>Vite</strong> is a fast modern dev server and bundler: <code>npm create vite@latest</code> starts a project.`,
    `Vite makes the browser refresh almost instantly as you save.`,
  ],
  [
    'Code Formatting and Linting',
    `<strong>Prettier</strong> formats code automatically; <strong>ESLint</strong> finds likely bugs and bad patterns. Both run in your editor on save.`,
    `Automatic formatting ends arguments about spaces and quotes.`,
  ],
  [
    'Browser DevTools in Depth',
    `Elements (edit HTML/CSS live), Console (logs and errors), Sources (breakpoints), Network (requests and timing), Application (storage), Lighthouse (audits), device toolbar (phone preview).`,
    `DevTools is where most web debugging happens.`,
  ],
  [
    'Testing Your Code',
    `Automated tests check code still works after changes: unit tests (Vitest, Jest) test functions; end-to-end tests (Playwright, Cypress) click through pages like a user.`,
    `Tests let you change code without fear.`,
  ],
  [
    'Deploying a Website',
    `Static sites deploy free to GitHub Pages, Netlify, Vercel or Cloudflare Pages — push to GitHub and the site updates automatically.`,
    `Your project can be live on the internet in minutes.`,
  ],
  [
    'Domain Names and DNS',
    `A domain name (like example.com) is rented yearly from a registrar. DNS records point it to your hosting. HTTPS certificates are free with Let's Encrypt and most hosts.`,
    `Every site should use HTTPS — it's free now.`,
  ],
  [
    'Environment Variables',
    `Keep settings and secrets (API keys, database passwords) out of code in environment variables or .env files that are never committed to Git.`,
    `Add .env to .gitignore before your first commit.`,
  ],
  [
    'Package Security',
    `Packages can contain vulnerabilities. Run <code>npm audit</code>, keep dependencies updated and prefer well-maintained packages.`,
    `Every dependency is code you trust without reading.`,
  ],
  [
    'Working in Teams',
    `Teams use branches, pull requests, code review, issue trackers and agreed code styles. Clear commit messages and documentation help everyone.`,
    `Code is read far more often than it is written.`,
  ],
  [
    'Reading Documentation',
    `MDN Web Docs (developer.mozilla.org) is the best reference for HTML, CSS and JavaScript. Learning to read docs is a core developer skill.`,
    `MDN is the encyclopedia of the web platform.`,
  ],
  [
    'AI Coding Assistants',
    `AI assistants can explain code, suggest fixes and write boilerplate. Always read and test what they produce — you are responsible for the code you ship.`,
    `AI is a helpful pair programmer, not a replacement for understanding.`,
  ],
]);
