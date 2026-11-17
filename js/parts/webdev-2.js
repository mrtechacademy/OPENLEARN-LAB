/* ===== WEB DEVELOPMENT — complete course (part 2) ===== */
U('webdev', 'CSS Layout: Flexbox & Grid', [
  [
    'Flexbox Basics',
    `<code>display: flex</code> on a container lines its children up in a row. <code>flex-direction: column</code> stacks them. Flexbox is one-dimensional — it handles a row or a column at a time.`,
    `Flexbox ended a decade of float-based layout hacks.`,
    `<div style="display:flex;gap:10px">
  <div style="background:#bae6fd;padding:10px">A</div>
  <div style="background:#bbf7d0;padding:10px">B</div>
  <div style="background:#fde68a;padding:10px">C</div>
</div>`,
  ],
  [
    'justify-content',
    `<code>justify-content</code> aligns items along the main axis: flex-start, center, flex-end, space-between, space-around, space-evenly.`,
    `space-between is the classic navbar layout: logo left, menu right.`,
    `<div style="display:flex;justify-content:space-between;background:#f1f5f9;padding:10px">
  <b>Logo</b><span>Home · About · Contact</span>
</div>`,
  ],
  [
    'align-items',
    `<code>align-items</code> aligns items on the cross axis: stretch (default), center, flex-start, flex-end, baseline. Together with justify-content: center, it centres anything.`,
    `Two lines of CSS finally made vertical centring easy.`,
    `<div style="display:flex;justify-content:center;align-items:center;height:120px;background:#e0e7ff">
  <div>Perfectly centred</div>
</div>`,
  ],
  [
    'The gap Property',
    `<code>gap</code> sets space between flex or grid items without margins on each item.`,
    `gap replaced fiddly margin rules between items.`,
  ],
  [
    'flex-grow, flex-shrink, flex-basis',
    `<code>flex: 1</code> makes items share leftover space equally; <code>flex: 2</code> takes twice as much. <code>flex-basis</code> sets the starting size; <code>flex-shrink: 0</code> stops shrinking.`,
    `flex: 1 on a search box makes it fill the remaining width.`,
    `<div style="display:flex;gap:6px">
  <input style="flex:1" placeholder="Search…">
  <button>Go</button>
</div>`,
  ],
  [
    'flex-wrap',
    `<code>flex-wrap: wrap</code> lets items move to new lines when there isn't room — simple responsive card rows.`,
    `Wrap plus a minimum width makes cards reflow on phones.`,
  ],
  [
    'Ordering and Alignment of Single Items',
    `<code>order</code> changes visual order; <code>align-self</code> aligns one item differently; <code>margin-left: auto</code> pushes an item to the far end.`,
    `margin-left: auto is a neat trick to push a button right.`,
  ],
  [
    'CSS Grid Basics',
    `<code>display: grid</code> creates two-dimensional layouts. <code>grid-template-columns: 1fr 1fr 1fr</code> makes three equal columns; <code>fr</code> means a fraction of free space.`,
    `Grid handles rows and columns at the same time.`,
    `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
  <div style="background:#fecaca;padding:16px">1</div><div style="background:#fed7aa;padding:16px">2</div><div style="background:#fef08a;padding:16px">3</div>
  <div style="background:#bbf7d0;padding:16px">4</div><div style="background:#bae6fd;padding:16px">5</div><div style="background:#ddd6fe;padding:16px">6</div>
</div>`,
  ],
  [
    'repeat() and minmax()',
    `<code>repeat(auto-fit, minmax(200px, 1fr))</code> fits as many columns of at least 200 px as possible — a responsive grid with no media queries.`,
    `This single line is one of the most useful in modern CSS.`,
    `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px">
  <div style="background:#e0f2fe;padding:20px">Card</div><div style="background:#e0f2fe;padding:20px">Card</div>
  <div style="background:#e0f2fe;padding:20px">Card</div><div style="background:#e0f2fe;padding:20px">Card</div>
</div>`,
  ],
  [
    'Spanning Rows and Columns',
    `Items can span tracks: <code>grid-column: span 2</code> or <code>grid-column: 1 / 3</code>. Use this for featured cards and magazine layouts.`,
    `One spanning item makes a grid look designed, not mechanical.`,
  ],
  [
    'Grid Template Areas',
    `Name layout regions with <code>grid-template-areas</code> and place items by name — a readable way to build page layouts.`,
    `You can almost "draw" the layout in your CSS.`,
    `<style>
  .page { display:grid; grid-template-areas:"head head" "side main" "foot foot"; gap:6px; }
  .page > * { padding:12px; background:#f1f5f9; }
</style>
<div class="page">
  <header style="grid-area:head">Header</header><aside style="grid-area:side">Side</aside>
  <main style="grid-area:main">Main</main><footer style="grid-area:foot">Footer</footer>
</div>`,
  ],
  [
    'Aligning in Grid',
    `<code>justify-items</code>, <code>align-items</code> and <code>place-items: center</code> align content inside grid cells.`,
    `place-items: center is the shortest way to centre in grid.`,
  ],
  [
    'Flexbox or Grid?',
    `Use <strong>Flexbox</strong> for one-direction flows (navbars, button rows, centring). Use <strong>Grid</strong> for two-dimensional layouts (galleries, page structure, dashboards). They work well together.`,
    `Grid for the page, flexbox for the pieces inside.`,
  ],
  [
    'Subgrid',
    `<code>grid-template-columns: subgrid</code> lets nested items align to the parent grid's columns — cards whose titles and buttons line up across a row.`,
    `Subgrid solves the "uneven card contents" problem.`,
  ],
  [
    'Centering Everything',
    `Centre text with <code>text-align: center</code>; a block with <code>margin: 0 auto</code>; anything with flex or grid <code>place-items/justify+align center</code>; overlays with <code>position: absolute; inset: 0; margin: auto</code>.`,
    `There are many ways to centre — pick flex or grid first.`,
  ],
  [
    'Building a Navbar',
    `A navbar: <code>header</code> with flex, logo on the left, a list of links on the right, gap between links, and a sticky position.`,
    `Every site needs one — it's great practice.`,
    `<nav style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#0f172a;color:white">
  <b>Brand</b>
  <div style="display:flex;gap:14px"><a style="color:white">Home</a><a style="color:white">Shop</a><a style="color:white">Contact</a></div>
</nav>`,
  ],
  [
    'Building Cards',
    `A card: image on top, padding, title, short text, a button pushed to the bottom with flex column and <code>margin-top: auto</code>.`,
    `Cards are the building blocks of modern interfaces.`,
  ],
  [
    'Layout Project: Photo Gallery',
    `Build a responsive gallery with grid auto-fit, rounded images with object-fit: cover, captions, and a featured photo spanning two columns.`,
    `object-fit: cover crops images neatly to any box.`,
  ],
]);
U('webdev', 'Responsive & Modern CSS', [
  [
    'What Is Responsive Design?',
    `<strong>Responsive design</strong> makes one website work on phones, tablets and desktops by using flexible layouts, flexible images and media queries. Most web traffic is now from phones.`,
    `Design for the smallest screen first, then add space for bigger ones.`,
  ],
  [
    'The Viewport Meta Tag',
    `<code>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</code> tells phones to use their real width. Without it, phones show a zoomed-out desktop page.`,
    `One missing meta tag can ruin a site on every phone.`,
  ],
  [
    'Media Queries',
    `<code>@media (min-width: 768px) { … }</code> applies styles only on wider screens. Common breakpoints: 640, 768, 1024, 1280 px — but let your content decide.`,
    `Add a breakpoint where your design breaks, not where a device is.`,
    `<style>
  .box { background: tomato; padding: 20px; color: white; }
  @media (min-width: 500px) { .box { background: teal; } }
</style>
<div class="box">Resize the preview: red when narrow, teal when wide</div>`,
  ],
  [
    'Mobile-First CSS',
    `Write base styles for phones, then add <code>min-width</code> media queries for larger screens. Simpler CSS loads first on the slowest devices.`,
    `Mobile-first CSS is usually shorter than desktop-first.`,
  ],
  [
    'Responsive Images',
    `<code>max-width: 100%; height: auto</code> keeps images inside their containers. <code>srcset</code> and <code>sizes</code> let browsers pick smaller files for small screens; <code>&lt;picture&gt;</code> switches formats or crops.`,
    `srcset can save phones from downloading desktop-sized images.`,
  ],
  [
    'Fluid Typography with clamp()',
    `<code>font-size: clamp(1.5rem, 4vw, 3rem)</code> scales text smoothly between a minimum and maximum.`,
    `clamp() replaces several media queries with one line.`,
    `<h1 style="font-size:clamp(1.2rem,6vw,3rem)">This heading scales with width</h1>`,
  ],
  [
    'Container Queries',
    `<code>@container</code> styles a component based on its container's width, not the screen — so a card can change layout wherever it's placed.`,
    `Container queries make truly reusable components.`,
  ],
  [
    'Dark Mode',
    `<code>@media (prefers-color-scheme: dark)</code> applies dark colours when the user's system is in dark mode. CSS variables make switching easy.`,
    `Respecting system dark mode feels polished and kind to eyes at night.`,
  ],
  [
    'Reduced Motion',
    `<code>@media (prefers-reduced-motion: reduce)</code> lets you turn off big animations for users who get motion sickness.`,
    `Accessibility includes motion, not just colours and text.`,
  ],
  [
    'Modern Selectors: :is, :where, :has',
    `<code>:is()</code> groups selectors; <code>:where()</code> does the same with zero specificity; <code>:has()</code> selects a parent based on its children — e.g. a card that contains an image.`,
    `:has() is the "parent selector" developers wanted for 20 years.`,
  ],
  [
    'CSS Nesting',
    `Modern browsers support native nesting: write <code>.card { &amp;:hover { … } h2 { … } }</code> without a preprocessor.`,
    `Native nesting removes one big reason people used Sass.`,
  ],
  [
    'Logical Properties',
    `<code>margin-inline</code>, <code>padding-block</code>, <code>inset-inline-start</code> adapt to writing direction, so layouts flip correctly for right-to-left languages like Arabic and Urdu.`,
    `Logical properties make websites ready for every language.`,
  ],
  [
    'Aspect Ratio',
    `<code>aspect-ratio: 16 / 9</code> keeps boxes in proportion — perfect for video embeds and image placeholders.`,
    `aspect-ratio replaced the old padding-bottom hack.`,
  ],
  [
    'Object-fit and Object-position',
    `<code>object-fit: cover</code> fills a box while cropping; <code>contain</code> fits the whole image; <code>object-position</code> chooses the focus area.`,
    `Uniform thumbnails need just object-fit: cover.`,
  ],
  [
    'Scroll Snap and Smooth Scrolling',
    `<code>scroll-snap-type</code> makes carousels snap to each item; <code>scroll-behavior: smooth</code> animates anchor jumps.`,
    `CSS-only carousels need no JavaScript library.`,
  ],
  [
    'CSS Frameworks: Tailwind and Bootstrap',
    `<strong>Bootstrap</strong> gives ready components; <strong>Tailwind CSS</strong> gives small utility classes (<code>p-4 text-center bg-blue-500</code>) you combine in HTML. This website uses Tailwind.`,
    `Frameworks speed you up — but learn plain CSS first so you understand them.`,
  ],
  [
    'Sass and PostCSS',
    `<strong>Sass</strong> adds variables, mixins and functions to CSS and compiles to normal CSS. <strong>PostCSS</strong> tools add vendor prefixes and modern features automatically.`,
    `Many Sass features are now built into plain CSS.`,
  ],
  [
    'Responsive Project: Landing Page',
    `Build a landing page: hero with a clamp() heading, feature cards in an auto-fit grid, a navbar that becomes a menu on phones, and dark mode support.`,
    `A landing page brings every responsive technique together.`,
  ],
]);
U('webdev', 'JavaScript Basics', [
  [
    'What Is JavaScript?',
    `<strong>JavaScript</strong> is the programming language of the web: it runs in every browser and makes pages interactive. With Node.js it also runs on servers. It is not related to Java.`,
    `JavaScript was created in about 10 days in 1995 by Brendan Eich.`,
  ],
  [
    'Running JavaScript',
    `Add <code>&lt;script src="app.js" defer&gt;&lt;/script&gt;</code> to HTML, or test code in the browser console (F12 → Console). <code>defer</code> runs the script after the HTML is parsed.`,
    `The console is the best place to experiment with JavaScript.`,
    `<script>
  document.body.innerHTML = '<h2>Hello from JavaScript!</h2>';
</script>`,
  ],
  [
    'Variables: let and const',
    `<code>let</code> declares a variable that can change; <code>const</code> one that can't be reassigned. Avoid the old <code>var</code>. Names are case-sensitive.`,
    `Use const by default; switch to let only when the value must change.`,
    `<script>
  const name = 'Mugdho';
  let score = 0;
  score = score + 10;
  document.write(name + ' scored ' + score);
</script>`,
  ],
  [
    'Data Types',
    `Main types: <strong>string</strong> ('hi'), <strong>number</strong> (42, 3.14), <strong>boolean</strong> (true/false), <strong>undefined</strong>, <strong>null</strong>, <strong>object</strong>, <strong>array</strong>. <code>typeof</code> tells you a value's type.`,
    `typeof null is "object" — a famous historic bug kept for compatibility.`,
  ],
  [
    'Strings',
    `Strings use quotes or backticks. Template literals (backticks) embed values with a dollar sign and braces. Useful methods: length, toUpperCase(), includes(), slice(), split(), trim().`,
    `Template literals make building text much cleaner than + joins.`,
    `<script>
  const city = 'Dhaka';
  document.write('Hello, ' + city.toUpperCase() + '! Letters: ' + city.length);
</script>`,
  ],
  [
    'Numbers and Math',
    `Arithmetic: <code>+ - * / % **</code>. <code>Math.round()</code>, <code>Math.floor()</code>, <code>Math.random()</code>, <code>Math.max()</code>. Convert strings with <code>Number('42')</code>. Beware: 0.1 + 0.2 gives 0.30000000000000004.`,
    `Floating-point maths is why money is often counted in whole cents.`,
  ],
  [
    'Operators and Comparisons',
    `Use <code>===</code> (strict equality, same type and value) instead of <code>==</code>. Logical operators: <code>&amp;&amp;</code>, <code>||</code>, <code>!</code>, and <code>??</code> (fallback for null/undefined).`,
    `'5' == 5 is true, but '5' === 5 is false — always prefer ===.`,
  ],
  [
    'If, Else and the Ternary',
    `<code>if / else if / else</code> chooses paths; the ternary <code>cond ? a : b</code> picks a value in one line.`,
    `Ternaries are great for short choices, not long logic.`,
    `<script>
  const hour = new Date().getHours();
  document.write(hour < 12 ? 'Good morning!' : 'Good afternoon!');
</script>`,
  ],
  [
    'Loops',
    `<code>for</code> counts, <code>while</code> repeats while true, <code>for…of</code> loops over array items, <code>for…in</code> over object keys.`,
    `for…of is the clearest way to loop through a list.`,
    `<script>
  for (let i = 1; i <= 5; i++) document.write(i + ' × 7 = ' + i * 7 + '<br>');
</script>`,
  ],
  [
    'Functions',
    `Functions package reusable code. Declare with <code>function name(a, b) { return a + b; }</code> or as arrow functions <code>const add = (a, b) =&gt; a + b;</code>.`,
    `A function should do one job and be named after it.`,
    `<script>
  const area = (w, h) => w * h;
  document.write('Area: ' + area(4, 5));
</script>`,
  ],
  [
    'Parameters and Return Values',
    `Parameters receive inputs; default values handle missing ones (<code>function greet(name = 'friend')</code>). <code>return</code> sends a result back and ends the function.`,
    `A function without return gives back undefined.`,
  ],
  [
    'Scope and Closures',
    `Variables live in the block where they're declared. A <strong>closure</strong> is a function that remembers variables from where it was created — the basis of counters and private data.`,
    `Closures let functions keep a memory.`,
  ],
  [
    'Arrays',
    `Arrays hold ordered lists: <code>const fruits = ['mango', 'banana']</code>. Access by index (fruits[0]), add with push(), remove with pop(), find length with .length.`,
    `Array indexes start at 0, not 1.`,
  ],
  [
    'Array Methods',
    `<code>map()</code> transforms each item, <code>filter()</code> keeps matching items, <code>find()</code> returns the first match, <code>reduce()</code> combines items into one value, <code>sort()</code> orders them, <code>forEach()</code> loops.`,
    `map, filter and reduce replace most hand-written loops.`,
    `<script>
  const prices = [120, 450, 80, 300];
  const cheap = prices.filter(p => p < 200);
  const total = prices.reduce((a, b) => a + b, 0);
  document.write('Cheap: ' + cheap + '<br>Total: ' + total);
</script>`,
  ],
  [
    'Objects',
    `Objects store named values: <code>const user = { name: 'Rafi', age: 15 }</code>. Read with <code>user.name</code> or <code>user['age']</code>; add or change properties anytime.`,
    `Objects model real things: a user, a product, a lesson.`,
  ],
  [
    'Destructuring and Spread',
    `Destructuring pulls values out: <code>const { name, age } = user;</code>. Spread copies or merges: <code>[...a, ...b]</code> and <code>{ ...user, age: 16 }</code>.`,
    `Spread makes copies instead of changing the original.`,
  ],
  [
    'JSON',
    `<strong>JSON</strong> is text that looks like JavaScript objects. <code>JSON.stringify(obj)</code> turns objects into text; <code>JSON.parse(text)</code> turns text back into objects — used for APIs and saving data.`,
    `JSON is the most common data format on the web.`,
  ],
  [
    'Dates',
    `<code>new Date()</code> gives the current date and time; <code>toLocaleDateString()</code> formats it for the user's language and country.`,
    `toLocaleDateString('bn-BD') shows dates in Bangla.`,
    `<script>
  document.write(new Date().toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long' }));
</script>`,
  ],
  [
    'Errors and try/catch',
    `<code>try { … } catch (err) { … }</code> handles errors without crashing the page. <code>throw new Error('message')</code> raises your own errors.`,
    `Good programs expect things to go wrong and handle it gracefully.`,
  ],
  [
    'Classes',
    `Classes are blueprints for objects with a constructor and methods: <code>class Dog { constructor(name) { this.name = name; } bark() { … } }</code>.`,
    `Classes organise code around things and what they can do.`,
  ],
  [
    'Modules',
    `ES modules split code into files: <code>export function add()</code> in one, <code>import { add } from './math.js'</code> in another, loaded with <code>&lt;script type="module"&gt;</code>.`,
    `Modules keep big projects organised and avoid name clashes.`,
  ],
  [
    'Debugging JavaScript',
    `Use <code>console.log()</code>, read error messages in the console (they show file and line), and set breakpoints in DevTools → Sources to pause and inspect variables.`,
    `A breakpoint shows exactly what your code sees at that moment.`,
  ],
  [
    'Strict Mode and Good Habits',
    `Modules run in strict mode automatically, catching mistakes like undeclared variables. Use const, ===, clear names and small functions.`,
    `Most JavaScript "weirdness" disappears with these habits.`,
  ],
  [
    'JavaScript Project: Tip Calculator',
    `Inputs for bill amount and tip percentage, a button, and a result showing tip and total — formatted to 2 decimals.`,
    `Small calculators are perfect first programs.`,
    `<input id="bill" type="number" placeholder="Bill" value="500">
<input id="pct" type="number" placeholder="Tip %" value="10">
<button onclick="r.textContent='Total: '+(+bill.value*(1+pct.value/100)).toFixed(2)">Calculate</button>
<p id="r"></p>`,
  ],
]);
U('webdev', 'DOM & Events', [
  [
    'What Is the DOM?',
    `The <strong>Document Object Model</strong> is the browser's live tree of the page. JavaScript reads and changes the DOM to update what users see without reloading.`,
    `Changing the DOM is how every interactive website works.`,
  ],
  [
    'Selecting Elements',
    `<code>document.querySelector('.card')</code> gets the first match; <code>querySelectorAll()</code> gets all; <code>getElementById('id')</code> gets by id.`,
    `querySelector uses the same selectors you learned in CSS.`,
    `<p class="msg">Original</p>
<script>
  document.querySelector('.msg').textContent = 'Changed by JavaScript';
</script>`,
  ],
  [
    'Changing Content',
    `<code>textContent</code> sets plain text (safe); <code>innerHTML</code> sets HTML (only with trusted content — it can run attacks if you insert user input).`,
    `Use textContent for user-provided text to stay safe.`,
  ],
  [
    'Changing Styles and Classes',
    `<code>el.classList.add/remove/toggle('active')</code> switches CSS classes — cleaner than setting <code>el.style</code> directly.`,
    `Let CSS decide the looks; let JavaScript switch classes.`,
    `<style>.on{background:gold}</style>
<button onclick="this.classList.toggle('on')">Toggle highlight</button>`,
  ],
  [
    'Attributes and Data Attributes',
    `<code>getAttribute()</code> and <code>setAttribute()</code> read and write attributes. <code>data-*</code> attributes store custom data: <code>el.dataset.price</code>.`,
    `data-attributes connect HTML to your JavaScript cleanly.`,
  ],
  [
    'Creating and Removing Elements',
    `<code>document.createElement('li')</code>, set its content, then <code>append()</code> it. Remove with <code>el.remove()</code>.`,
    `Lists that grow as you type are built this way.`,
  ],
  [
    'Event Listeners',
    `<code>el.addEventListener('click', handler)</code> runs a function when something happens. Common events: click, input, change, submit, keydown, mouseover, load, scroll.`,
    `Events are how your code listens to the user.`,
    `<button id="b">Click me</button>
<script>
  let n = 0;
  document.getElementById('b').addEventListener('click', () => {
    n++; document.getElementById('b').textContent = 'Clicked ' + n;
  });
</script>`,
  ],
  [
    'The Event Object',
    `Handlers receive an event object: <code>e.target</code> (the element), <code>e.key</code> (keyboard), <code>e.clientX</code> (mouse position), <code>e.preventDefault()</code> (stop default behaviour).`,
    `e.target tells you exactly what the user touched.`,
  ],
  [
    'Form Handling',
    `Listen for <code>submit</code>, call <code>e.preventDefault()</code> to stop the page reloading, then read values with <code>input.value</code> or <code>new FormData(form)</code>.`,
    `preventDefault keeps single-page apps from reloading on submit.`,
  ],
  [
    'Keyboard Events',
    `<code>keydown</code> fires when a key is pressed; check <code>e.key</code> ('Enter', 'ArrowLeft', 'a'). Useful for games and shortcuts.`,
    `This website's "/" shortcut to search is a keydown listener.`,
    `<p>Press any key</p>
<script>
  addEventListener('keydown', e => document.querySelector('p').textContent = 'You pressed: ' + e.key);
</script>`,
  ],
  [
    'Event Bubbling and Delegation',
    `Events bubble up from the clicked element to its parents. <strong>Delegation</strong> puts one listener on a parent and checks <code>e.target</code> — efficient for long lists.`,
    `One listener can handle a thousand buttons.`,
  ],
  [
    'Timers',
    `<code>setTimeout(fn, ms)</code> runs once after a delay; <code>setInterval(fn, ms)</code> repeats; clear them with clearTimeout/clearInterval.`,
    `Clocks, slideshows and countdowns all use timers.`,
    `<h2 id="c">10</h2>
<script>
  let t = 10;
  const id = setInterval(() => { t--; c.textContent = t; if (t === 0) { clearInterval(id); c.textContent = 'Go!'; } }, 1000);
</script>`,
  ],
  [
    'Local Storage',
    `<code>localStorage.setItem('key', value)</code> saves strings in the browser permanently; <code>getItem()</code> reads them. Store objects with JSON.stringify. This website saves your progress this way.`,
    `localStorage survives closing the browser — sessionStorage doesn't.`,
  ],
  [
    'Building a To-Do List',
    `Input + button add items to a list; clicking an item marks it done; a delete button removes it; save the list in localStorage.`,
    `The to-do list is the "Hello World" of interactive apps.`,
    `<input id="t" placeholder="New task"><button onclick="if(t.value){const li=document.createElement('li');li.textContent=t.value;li.onclick=()=>li.style.textDecoration='line-through';list.append(li);t.value=''}">Add</button>
<ul id="list"></ul>`,
  ],
  [
    'Modals, Tabs and Accordions',
    `Common UI patterns are built from DOM basics: toggle classes to show a modal, switch active tabs, or expand accordion panels. Remember keyboard access and focus.`,
    `Most UI widgets are classList.toggle plus good CSS.`,
  ],
  [
    'Drawing with Canvas',
    `<code>&lt;canvas&gt;</code> plus JavaScript draws shapes, images and animations pixel by pixel — the basis of browser games (like the Game Lab).`,
    `The Game Lab games are all drawn on a canvas.`,
    `<canvas id="cv" width="200" height="100"></canvas>
<script>
  const ctx = cv.getContext('2d');
  ctx.fillStyle = 'teal'; ctx.fillRect(20, 20, 80, 60);
  ctx.fillStyle = 'tomato'; ctx.beginPath(); ctx.arc(150, 50, 30, 0, 7); ctx.fill();
</script>`,
  ],
  [
    'Performance with the DOM',
    `Changing the DOM is slow compared with plain JavaScript. Build content in one go, avoid reading layout values in loops, and use requestAnimationFrame for animations.`,
    `Batch DOM updates to keep pages smooth.`,
  ],
  [
    'DOM Project: Quiz App',
    `Store questions in an array of objects, show one at a time with answer buttons, track the score, and show results at the end.`,
    `This website's Quiz Arena is a bigger version of this project.`,
  ],
]);
