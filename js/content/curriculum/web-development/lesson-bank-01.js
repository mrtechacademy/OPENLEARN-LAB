/* ===== WEB DEVELOPMENT — complete course (part 1) ===== */
U('webdev', 'HTML Fundamentals', [
  [
    'How the Web Works',
    `When you visit a website, your browser sends a request to a <strong>server</strong>, which sends back files: <strong>HTML</strong> (content), <strong>CSS</strong> (style) and <strong>JavaScript</strong> (behaviour). The browser combines them into the page you see.`,
    `Every website is a conversation between a browser and a server.`,
  ],
  [
    'Setting Up a Code Editor',
    `Install <strong>Visual Studio Code</strong> (free). Useful extensions: Live Server (auto-refresh), Prettier (formatting) and an HTML/CSS IntelliSense pack. Create a folder for each project.`,
    `A good editor catches mistakes before you even save.`,
  ],
  [
    'Your First HTML File',
    `Create <code>index.html</code>, type the basic structure, save, and open it in a browser. Every HTML page has <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> (information) and <code>&lt;body&gt;</code> (visible content).`,
    `Typing "!" then Tab in VS Code writes the whole skeleton for you.`,
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>Hello!</h1>
</body>
</html>`,
  ],
  [
    'Elements and Tags',
    `An <strong>element</strong> usually has an opening tag, content and a closing tag: <code>&lt;p&gt;Text&lt;/p&gt;</code>. Some are "void" with no closing tag: <code>&lt;img&gt;</code>, <code>&lt;br&gt;</code>, <code>&lt;input&gt;</code>.`,
    `Forgetting a closing tag can break the layout below it.`,
  ],
  [
    'Attributes',
    `<strong>Attributes</strong> add information to elements: <code>&lt;a href="…"&gt;</code>, <code>&lt;img src="…" alt="…"&gt;</code>, <code>class</code>, <code>id</code>. Values go in quotes.`,
    `Attributes are an element's settings.`,
  ],
  [
    'Headings',
    `<code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code> mark headings by importance. Use one h1 for the page title and don't skip levels — screen readers and search engines rely on them.`,
    `Headings are the outline of your page, not just big text.`,
    `<h1>Recipes</h1>
<h2>Breakfast</h2>
<h3>Pancakes</h3>`,
  ],
  [
    'Paragraphs and Line Breaks',
    `<code>&lt;p&gt;</code> makes paragraphs; browsers ignore extra spaces and line breaks in your code. Use <code>&lt;br&gt;</code> only for real line breaks inside content, like addresses or poems.`,
    `Spacing belongs in CSS, not in empty paragraphs.`,
  ],
  [
    'Text Formatting',
    `<code>&lt;strong&gt;</code> (important, bold), <code>&lt;em&gt;</code> (emphasis, italic), <code>&lt;mark&gt;</code> (highlight), <code>&lt;small&gt;</code>, <code>&lt;sub&gt;</code> and <code>&lt;sup&gt;</code> (H₂O, x²), <code>&lt;code&gt;</code> for code.`,
    `Use strong for meaning, CSS for mere looks.`,
    `<p>Water is H<sub>2</sub>O and <strong>essential</strong>.</p>
<p>E = mc<sup>2</sup></p>`,
  ],
  [
    'Links',
    `<code>&lt;a href="url"&gt;text&lt;/a&gt;</code> creates links. Use relative paths for your own pages (<code>about.html</code>), full URLs for other sites, <code>#id</code> to jump within a page, and <code>target="_blank" rel="noopener"</code> for new tabs.`,
    `Links are the "web" in World Wide Web.`,
    `<a href="https://www.wikipedia.org" target="_blank" rel="noopener">Wikipedia</a>
<a href="#contact">Jump to contact</a>`,
  ],
  [
    'Images',
    `<code>&lt;img src="photo.jpg" alt="Description"&gt;</code> shows images. Always write meaningful <strong>alt</strong> text — it's read by screen readers and shown if the image fails. Set width and height to prevent layout jumps.`,
    `Alt text is for people who can't see the image.`,
  ],
  [
    'Image Formats',
    `<strong>JPEG</strong> for photos, <strong>PNG</strong> for graphics with transparency, <strong>SVG</strong> for logos and icons (sharp at any size), <strong>WebP</strong> and <strong>AVIF</strong> for smaller modern files.`,
    `Choosing the right format can cut page weight in half.`,
  ],
  [
    'Lists',
    `<code>&lt;ul&gt;</code> makes bullet lists, <code>&lt;ol&gt;</code> numbered lists, each item in <code>&lt;li&gt;</code>. Lists can be nested. Navigation menus are usually lists of links.`,
    `Most website menus are lists in disguise.`,
    `<ol>
  <li>Mix flour and eggs</li>
  <li>Heat the pan</li>
  <li>Cook both sides</li>
</ol>`,
  ],
  [
    'Tables',
    `Tables show data in rows and columns: <code>&lt;table&gt;</code>, <code>&lt;tr&gt;</code> (row), <code>&lt;th&gt;</code> (header cell), <code>&lt;td&gt;</code> (data cell). Use tables for data, never for page layout.`,
    `Tables are for timetables and results, not for arranging a page.`,
    `<table border="1">
  <tr><th>Name</th><th>Score</th></tr>
  <tr><td>Ayesha</td><td>92</td></tr>
  <tr><td>Rafi</td><td>85</td></tr>
</table>`,
  ],
  [
    'Divs and Spans',
    `<code>&lt;div&gt;</code> is a generic block container; <code>&lt;span&gt;</code> a generic inline container. They have no meaning — use them only when no semantic element fits, mainly to style or group.`,
    `Prefer meaningful elements first; div is the fallback.`,
  ],
  [
    'Block vs Inline Elements',
    `<strong>Block</strong> elements (p, h1, div, ul) start on a new line and take full width. <strong>Inline</strong> elements (a, strong, span, img) flow within text. CSS can change this with <code>display</code>.`,
    `Understanding block vs inline explains most early layout surprises.`,
  ],
  [
    'Classes and IDs',
    `<code>class</code> labels elements for styling and can be reused on many elements; <code>id</code> must be unique on the page and is used for links (#id) and JavaScript.`,
    `Use classes for styling, ids for unique things.`,
  ],
  [
    'Comments in HTML',
    `<code>&lt;!-- comment --&gt;</code> hides notes from the visitor (they are still visible in "View Source").`,
    `Never put passwords or secrets in HTML comments.`,
  ],
  [
    'Special Characters (Entities)',
    `Some characters need entities: <code>&amp;lt;</code> for &lt;, <code>&amp;gt;</code> for &gt;, <code>&amp;amp;</code> for &amp;, <code>&amp;copy;</code> for ©, <code>&amp;nbsp;</code> for a non-breaking space. With UTF-8 you can type most symbols directly.`,
    `&lt; lets you show HTML code on a page without the browser running it.`,
  ],
  [
    'The Head Section',
    `<code>&lt;head&gt;</code> holds the title, character set, viewport setting for phones, description, favicon and links to CSS. None of it appears in the page body.`,
    `The title in the head is what shows on browser tabs and search results.`,
    `<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Free cooking lessons">
<link rel="icon" href="favicon.png">`,
  ],
  [
    'File Paths',
    `Paths tell the browser where files are: <code>images/cat.jpg</code> (inside a folder), <code>../style.css</code> (one folder up), <code>/about.html</code> (from the site root).`,
    `Most broken images are wrong paths or wrong capital letters.`,
  ],
  [
    'Validating HTML',
    `The W3C validator (validator.w3.org) checks your HTML for errors like unclosed tags and missing attributes. Browsers forgive mistakes, but different browsers forgive differently.`,
    `Valid HTML behaves the same in every browser.`,
  ],
  [
    'Viewing Source and DevTools',
    `Right-click → View Page Source shows the HTML a site sent. DevTools (F12) → Elements shows the live page and lets you edit it temporarily — a great way to learn from other sites.`,
    `Every website is an open textbook — inspect and learn.`,
  ],
]);
U('webdev', 'Semantic HTML & Forms', [
  [
    'What Is Semantic HTML?',
    `<strong>Semantic</strong> elements describe their meaning: <code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>section</code>, <code>aside</code>, <code>footer</code>. They help screen readers, search engines and other developers.`,
    `Semantic HTML says what things are, so machines understand your page.`,
    `<header><h1>My Blog</h1></header>
<nav><a href="/">Home</a></nav>
<main><article><h2>Post</h2><p>…</p></article></main>
<footer>© 2026</footer>`,
  ],
  [
    'Page Structure Landmarks',
    `A typical layout: <code>header</code> (logo, title), <code>nav</code> (menu), <code>main</code> (the unique content — one per page), <code>aside</code> (sidebar), <code>footer</code> (contact, copyright).`,
    `Screen-reader users jump between landmarks like chapters.`,
  ],
  [
    'Article and Section',
    `<code>article</code> is self-contained content that makes sense alone (a blog post, a product card). <code>section</code> groups related content with a heading.`,
    `If it could be shared on its own, it's an article.`,
  ],
  [
    'Figures and Captions',
    `<code>&lt;figure&gt;</code> wraps an image, chart or code with a <code>&lt;figcaption&gt;</code> caption.`,
    `Captions explain what the reader should notice.`,
    `<figure>
  <img src="https://picsum.photos/300/150" alt="A landscape">
  <figcaption>Figure 1: A random landscape photo.</figcaption>
</figure>`,
  ],
  [
    'Audio and Video',
    `<code>&lt;video&gt;</code> and <code>&lt;audio&gt;</code> embed media with controls. Provide captions with <code>&lt;track&gt;</code> for accessibility, and avoid autoplay with sound.`,
    `Captions help deaf viewers — and everyone in a noisy room.`,
  ],
  [
    'Embedding with iframes',
    `<code>&lt;iframe&gt;</code> embeds another page — YouTube videos, maps. Many sites block being framed for security.`,
    `YouTube's "Share → Embed" gives you the iframe code.`,
  ],
  [
    'Forms Overview',
    `<code>&lt;form&gt;</code> collects input and sends it somewhere (<code>action</code>) using a <code>method</code> (GET or POST). Each input needs a <code>name</code> to be sent.`,
    `Every login, search box and checkout is a form.`,
  ],
  [
    'Input Types',
    `<code>input</code> types include text, email, password, number, range, date, color, checkbox, radio, file and search. Each gives the right keyboard on phones and built-in checks.`,
    `type="email" brings up the @ keyboard on phones automatically.`,
    `<input type="email" placeholder="Email">
<input type="date">
<input type="range" min="0" max="10">
<input type="color" value="#10b981">`,
  ],
  [
    'Labels',
    `Every input needs a <code>&lt;label&gt;</code> linked with <code>for</code> and the input's <code>id</code>. Clicking the label focuses the input, and screen readers announce it.`,
    `A placeholder is not a label — it disappears when you type.`,
    `<label for="name">Your name</label>
<input id="name" name="name">`,
  ],
  [
    'Checkboxes and Radio Buttons',
    `Checkboxes allow many choices; radio buttons with the same <code>name</code> allow only one. Group them with <code>&lt;fieldset&gt;</code> and <code>&lt;legend&gt;</code>.`,
    `Same name = one choice for radio buttons.`,
    `<fieldset>
  <legend>Size</legend>
  <label><input type="radio" name="size" value="s"> Small</label>
  <label><input type="radio" name="size" value="l"> Large</label>
</fieldset>`,
  ],
  [
    'Select, Textarea and Datalist',
    `<code>&lt;select&gt;</code> makes dropdowns, <code>&lt;textarea&gt;</code> multi-line text, <code>&lt;datalist&gt;</code> suggestions for a text input.`,
    `Datalist gives autocomplete with zero JavaScript.`,
    `<select name="country">
  <option>Bangladesh</option>
  <option>India</option>
</select>
<textarea rows="3" placeholder="Message"></textarea>`,
  ],
  [
    'Buttons',
    `<code>&lt;button type="submit"&gt;</code> sends a form; <code>type="button"</code> does nothing by default (for JavaScript); <code>type="reset"</code> clears the form. Use buttons for actions and links for navigation.`,
    `A button that looks like a link (or the reverse) confuses users.`,
  ],
  [
    'Built-in Validation',
    `Attributes check input before submitting: <code>required</code>, <code>min</code>/<code>max</code>, <code>minlength</code>, <code>pattern</code> (a regular expression), and type checks like email.`,
    `The browser shows helpful error messages for free.`,
    `<form>
  <input required minlength="3" placeholder="Username">
  <input type="number" min="1" max="120" placeholder="Age">
  <button>Send</button>
</form>`,
  ],
  [
    'GET vs POST',
    `<strong>GET</strong> puts form data in the URL (good for searches you can bookmark). <strong>POST</strong> sends it in the request body (for logins, messages, uploads).`,
    `Never send passwords with GET — they'd appear in the address bar and history.`,
  ],
  [
    'Details and Summary',
    `<code>&lt;details&gt;</code> with <code>&lt;summary&gt;</code> makes a collapsible section with no JavaScript — perfect for FAQs.`,
    `Native HTML can do more than most people think.`,
    `<details>
  <summary>What is HTML?</summary>
  <p>The language that structures web pages.</p>
</details>`,
  ],
  [
    'The Dialog Element',
    `<code>&lt;dialog&gt;</code> creates accessible pop-up windows; open with <code>showModal()</code> in JavaScript and close with a form method="dialog" button.`,
    `Native dialogs handle focus and Escape for you.`,
  ],
  [
    'Meta Tags for Sharing',
    `Open Graph tags (<code>og:title</code>, <code>og:image</code>, <code>og:description</code>) control how your page looks when shared on social media and chat apps.`,
    `A good og:image makes shared links far more clickable.`,
  ],
  [
    'HTML Project: Personal Profile Page',
    `Build a semantic page with a header, photo with alt text, about section, list of hobbies, a table of skills and a contact form with validation.`,
    `Your first portfolio page can start with HTML alone.`,
  ],
]);
U('webdev', 'CSS Fundamentals', [
  [
    'What Is CSS?',
    `<strong>CSS (Cascading Style Sheets)</strong> controls how HTML looks: colours, fonts, spacing and layout. One stylesheet can style a whole website.`,
    `Same HTML, different CSS — a completely different website.`,
  ],
  [
    'Adding CSS',
    `Three ways: an external file (<code>&lt;link rel="stylesheet" href="style.css"&gt;</code> — best), a <code>&lt;style&gt;</code> block, or inline <code>style="…"</code> attributes (avoid).`,
    `External stylesheets are cached, so pages load faster.`,
  ],
  [
    'Selectors',
    `Selectors choose what to style: element (<code>p</code>), class (<code>.card</code>), id (<code>#main</code>), descendant (<code>nav a</code>), child (<code>ul &gt; li</code>), group (<code>h1, h2</code>), attribute (<code>input[type="email"]</code>).`,
    `Classes are the workhorse selector of modern CSS.`,
    `<style>
  .card { border: 2px solid teal; padding: 10px; }
  .card p { color: gray; }
</style>
<div class="card"><h3>Title</h3><p>Text</p></div>`,
  ],
  [
    'The Cascade and Specificity',
    `When rules conflict, more <strong>specific</strong> selectors win (id &gt; class &gt; element), and later rules beat earlier ones of equal specificity. <code>!important</code> overrides almost everything — avoid it.`,
    `If your style isn't applying, a more specific rule is probably winning.`,
  ],
  [
    'Inheritance',
    `Some properties (colour, font) are inherited by child elements; others (border, padding) are not. Set fonts and colours on <code>body</code> to style the whole page.`,
    `Style the body once and every paragraph follows.`,
  ],
  [
    'Colours',
    `Colours can be names (<code>tomato</code>), hex (<code>#10b981</code>), <code>rgb(16,185,129)</code>, <code>hsl(160 84% 39%)</code> or with transparency (<code>rgb(0 0 0 / 50%)</code>).`,
    `HSL makes colour changes intuitive: change only the lightness for tints and shades.`,
  ],
  [
    'Units',
    `<code>px</code> (pixels), <code>%</code> (of parent), <code>em</code> (relative to the element's font size), <code>rem</code> (relative to the root font size), <code>vw</code>/<code>vh</code> (viewport width/height).`,
    `rem units let users' font-size settings scale your whole layout.`,
  ],
  [
    'Fonts and Typography',
    `<code>font-family</code>, <code>font-size</code>, <code>font-weight</code>, <code>line-height</code> (1.5–1.7 is readable), <code>letter-spacing</code> and <code>text-align</code>. Google Fonts adds free web fonts.`,
    `Good line height matters more for readability than the font itself.`,
    `<style>
  body { font-family: Georgia, serif; line-height: 1.6; }
  h1 { font-weight: 800; letter-spacing: -0.02em; }
</style>
<h1>Readable text</h1><p>Line height gives text room to breathe.</p>`,
  ],
  [
    'The Box Model in Depth',
    `Every element is a box: content, <strong>padding</strong> (inside space), <strong>border</strong>, <strong>margin</strong> (outside space). <code>box-sizing: border-box</code> makes width include padding and border — set it globally.`,
    `*, *::before, *::after { box-sizing: border-box; } is in almost every stylesheet.`,
  ],
  [
    'Margins and Padding',
    `Shorthands go clockwise from the top: <code>margin: 10px 20px 10px 20px</code>, or <code>margin: 10px 20px</code> (vertical, horizontal). <code>margin: 0 auto</code> centres a block with a set width.`,
    `Top, right, bottom, left — like a clock.`,
  ],
  [
    'Borders and Rounded Corners',
    `<code>border: 2px solid #ccc</code>, <code>border-radius: 12px</code> for rounded corners, <code>border-radius: 50%</code> for circles.`,
    `A square image with border-radius: 50% becomes a round avatar.`,
  ],
  [
    'Backgrounds',
    `<code>background-color</code>, <code>background-image</code>, <code>background-size: cover</code>, <code>background-position</code>, and gradients: <code>linear-gradient(135deg, #10b981, #4f46e5)</code>.`,
    `Gradients add depth without loading any image.`,
    `<div style="height:120px;border-radius:16px;background:linear-gradient(135deg,#10b981,#4f46e5)"></div>`,
  ],
  [
    'Width, Height and Overflow',
    `Set <code>width</code>, <code>max-width</code> (great for readable text and responsive images), <code>min-height</code>. <code>overflow: auto</code> adds scrollbars when content doesn't fit.`,
    `max-width: 100% stops images from overflowing small screens.`,
  ],
  [
    'Display Property',
    `<code>display</code> sets how an element lays out: block, inline, inline-block, none (hidden), flex, grid.`,
    `display: none removes an element completely from the layout.`,
  ],
  [
    'Position',
    `<code>position</code>: static (default), relative (offset from normal place), absolute (placed relative to the nearest positioned ancestor), fixed (stays in the viewport), sticky (sticks while scrolling).`,
    `Sticky headers use position: sticky with top: 0.`,
  ],
  [
    'Z-Index and Stacking',
    `<code>z-index</code> controls which positioned elements appear on top. It only works on positioned elements and inside their stacking context.`,
    `z-index: 9999 rarely fixes a problem a stacking context created.`,
  ],
  [
    'Pseudo-classes',
    `Pseudo-classes style states: <code>:hover</code>, <code>:focus</code>, <code>:active</code>, <code>:visited</code>, <code>:first-child</code>, <code>:nth-child(2n)</code>, <code>:checked</code>, <code>:disabled</code>.`,
    `Always style :focus — keyboard users need to see where they are.`,
    `<style>
  button:hover { background: teal; color: white; }
  li:nth-child(odd) { background: #f1f5f9; }
</style>
<button>Hover me</button><ul><li>One</li><li>Two</li><li>Three</li></ul>`,
  ],
  [
    'Pseudo-elements',
    `<code>::before</code> and <code>::after</code> insert decorative content; <code>::first-letter</code>, <code>::selection</code> and <code>::placeholder</code> style parts of elements.`,
    `Decorative icons and quote marks often come from ::before.`,
  ],
  [
    'Shadows',
    `<code>box-shadow: 0 4px 12px rgb(0 0 0 / 0.15)</code> adds depth to cards; <code>text-shadow</code> shadows text. Soft, subtle shadows look most professional.`,
    `Big blurry low-opacity shadows look modern; hard dark ones look dated.`,
  ],
  [
    'CSS Variables',
    `Custom properties store reusable values: <code>--brand: #4f46e5;</code> then <code>color: var(--brand);</code>. Changing one variable restyles everything — perfect for themes and dark mode.`,
    `CSS variables make a design system out of a stylesheet.`,
    `<style>
  :root { --brand: #4f46e5; }
  .btn { background: var(--brand); color: white; padding: 8px 14px; border-radius: 8px; }
</style>
<button class="btn">Brand button</button>`,
  ],
  [
    'Transitions',
    `<code>transition: background 0.2s, transform 0.2s;</code> animates property changes smoothly, such as hover effects.`,
    `Short transitions (150–300 ms) feel responsive; long ones feel sluggish.`,
  ],
  [
    'CSS Animations',
    `<code>@keyframes</code> define animation steps; <code>animation: spin 2s linear infinite</code> runs them — loaders, pulses and attention effects.`,
    `Respect prefers-reduced-motion for users who get dizzy.`,
    `<style>
  @keyframes pulse { 50% { transform: scale(1.2); } }
  .dot { width:30px;height:30px;border-radius:50%;background:tomato;animation:pulse 1s infinite; }
</style>
<div class="dot"></div>`,
  ],
]);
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
/* ===== WEB DEVELOPMENT — complete course (part 4) ===== */
U('webdev', 'Accessibility, SEO & Performance', [
  [
    'What Is Web Accessibility?',
    `<strong>Accessibility (a11y)</strong> means everyone can use your site — including people who are blind, deaf, colour-blind, use a keyboard only, or have cognitive or motor disabilities. Over a billion people live with some disability.`,
    `Accessible sites are better for everyone, not just disabled users.`,
  ],
  [
    'WCAG Guidelines',
    `The <strong>Web Content Accessibility Guidelines</strong> organise accessibility into four principles: Perceivable, Operable, Understandable and Robust (POUR). Level AA is the usual target.`,
    `Many countries require WCAG AA for public websites.`,
  ],
  [
    'Screen Readers',
    `Screen readers (NVDA, JAWS, VoiceOver, TalkBack) read pages aloud and let users jump by headings, links and landmarks. Test your site with one — it's eye-opening.`,
    `If it doesn't make sense read aloud, it isn't accessible.`,
  ],
  [
    'Keyboard Accessibility',
    `Every interactive element must work with Tab, Shift+Tab, Enter and Space, with a visible focus outline. Use real buttons and links instead of clickable divs.`,
    `Unplug your mouse and try your own site.`,
  ],
  [
    'Colour Contrast',
    `Text needs enough contrast with its background: at least 4.5:1 for normal text (AA). Don't rely on colour alone to show meaning — add icons or text.`,
    `Light grey text on white fails many readers.`,
  ],
  [
    'ARIA',
    `<strong>ARIA</strong> attributes (aria-label, aria-expanded, role) add accessibility information when HTML alone can't. The first rule of ARIA: use native HTML elements whenever possible.`,
    `No ARIA is better than wrong ARIA.`,
  ],
  [
    'Accessible Forms and Errors',
    `Label every field, group related ones, explain errors in text next to the field, and don't clear the user's input when showing errors.`,
    `Clear error messages save users from giving up.`,
  ],
  [
    'SEO Basics',
    `<strong>Search Engine Optimisation</strong> helps people find your site: useful content, a clear title and meta description, proper headings, descriptive link text, fast loading and mobile-friendliness.`,
    `Good SEO is mostly good, clear content.`,
  ],
  [
    'Structured Data',
    `Structured data (JSON-LD with schema.org) tells search engines what your content is — recipes, events, products — enabling rich search results.`,
    `Recipe stars and cooking times in search results come from structured data.`,
  ],
  [
    'Sitemaps and robots.txt',
    `A <code>sitemap.xml</code> lists your pages for search engines; <code>robots.txt</code> tells crawlers which areas not to visit.`,
    `A sitemap helps search engines find every page.`,
  ],
  [
    'Web Performance',
    `Fast sites keep visitors. Key measures, the <strong>Core Web Vitals</strong>: LCP (how fast main content appears), INP (how quickly the page responds to input) and CLS (how much the layout jumps).`,
    `Slow loading is one of the main reasons visitors leave.`,
  ],
  [
    'Optimising Images',
    `Compress images (Squoosh, TinyPNG), use modern formats (WebP, AVIF), correct sizes, <code>loading="lazy"</code> for images below the fold, and set width and height.`,
    `Images are usually the heaviest part of a page.`,
  ],
  [
    'Caching and CDNs',
    `Browsers cache files; a <strong>CDN</strong> (content delivery network) serves copies from servers near each user, making sites faster worldwide.`,
    `A CDN puts your site's files close to every visitor.`,
  ],
  [
    'Minifying and Lazy Loading Code',
    `Minification removes spaces and shortens names; code splitting and lazy loading send only the JavaScript a page needs.`,
    `The fastest code is code you don't send.`,
  ],
  [
    'Lighthouse Audits',
    `Lighthouse (in Chrome DevTools) scores performance, accessibility, best practices and SEO, with specific suggestions to fix.`,
    `Run Lighthouse before every launch.`,
  ],
  [
    'Web Security Basics',
    `Protect sites against common attacks: <strong>XSS</strong> (injected scripts — never insert untrusted HTML), <strong>CSRF</strong>, weak passwords and outdated software. Always use HTTPS.`,
    `Treat every piece of user input as untrusted.`,
  ],
]);
U('webdev', 'Frameworks & Backend', [
  [
    'Why Frameworks?',
    `Front-end frameworks (React, Vue, Svelte, Angular) organise big interfaces into reusable <strong>components</strong> and update the page automatically when data (state) changes.`,
    `Frameworks shine when an app has lots of changing data.`,
  ],
  [
    'React Basics',
    `<strong>React</strong> (by Meta) builds interfaces from components written in JSX — HTML-like syntax inside JavaScript. Components receive <strong>props</strong> and return what to show.`,
    `React is the most widely used front-end library.`,
  ],
  [
    'State and Hooks',
    `In React, <code>useState</code> stores changing data in a component; when it changes, React re-renders. <code>useEffect</code> runs side effects like fetching data.`,
    `State is the memory of a component.`,
  ],
  [
    'Vue and Svelte',
    `<strong>Vue</strong> uses approachable single-file components; <strong>Svelte</strong> compiles components to tiny plain JavaScript with very little boilerplate. Both are great for beginners.`,
    `Different frameworks, same idea: components plus reactive data.`,
  ],
  [
    'Next.js and Meta-Frameworks',
    `Meta-frameworks like <strong>Next.js</strong> (React), <strong>Nuxt</strong> (Vue) and <strong>SvelteKit</strong> add routing, server rendering and data loading — full websites from one project.`,
    `Server rendering helps pages load fast and rank well in search.`,
  ],
  [
    'Static Site Generators',
    `Tools like Astro, Hugo, Eleventy and Jekyll turn templates and Markdown into fast static HTML — ideal for blogs, documentation and portfolios.`,
    `Static sites are fast, cheap and very secure.`,
  ],
  [
    'What Is the Backend?',
    `The <strong>backend</strong> runs on servers: it stores data, handles logins, processes payments and provides APIs. Languages include JavaScript (Node.js), Python, PHP, Java, Go and C#.`,
    `The frontend is what you see; the backend is what remembers.`,
  ],
  [
    'Node.js and Express',
    `<strong>Express</strong> is a minimal Node.js framework for servers and APIs: define routes like <code>app.get('/api/users', handler)</code> and respond with JSON.`,
    `A working API server can be about ten lines of Express.`,
  ],
  [
    'Python Backends: Flask and Django',
    `<strong>Flask</strong> is a small, flexible Python framework; <strong>Django</strong> is "batteries included" with admin panels, authentication and an ORM.`,
    `Instagram's backend was built with Django.`,
  ],
  [
    'PHP and WordPress',
    `<strong>PHP</strong> powers a large share of the web, including <strong>WordPress</strong>, which runs a large share of all websites. Laravel is a popular modern PHP framework.`,
    `WordPress lets non-programmers build full websites.`,
  ],
  [
    'Databases: SQL',
    `Relational databases (PostgreSQL, MySQL, SQLite) store data in tables with rows and columns, queried with SQL: <code>SELECT * FROM users WHERE city = 'Dhaka';</code>.`,
    `SQL has powered business data for 50 years.`,
  ],
  [
    'Databases: NoSQL',
    `NoSQL databases like MongoDB (documents), Redis (fast key–value) and Firebase/Firestore (real-time) store data in flexible shapes.`,
    `Choose the database by how your data is shaped and used.`,
  ],
  [
    'Authentication',
    `Logins should use proven methods: hashed passwords (bcrypt/argon2), sessions or tokens (JWT), and options like "Sign in with Google" (OAuth) and passkeys. Never store plain passwords.`,
    `Use a trusted auth library — don't invent your own security.`,
  ],
  [
    'Backend as a Service',
    `Services like Firebase and Supabase provide databases, authentication, storage and real-time updates without building your own server.`,
    `BaaS lets a solo developer build a full app quickly.`,
  ],
  [
    'Serverless Functions',
    `Serverless functions (Netlify, Vercel, Cloudflare Workers, AWS Lambda) run small pieces of backend code on demand — you don't manage servers.`,
    `Serverless is ideal for small APIs and form handlers.`,
  ],
  [
    'Full-Stack Development',
    `A <strong>full-stack</strong> developer works on frontend, backend and database. A common stack: React + Node/Express + PostgreSQL, or Next.js with a hosted database.`,
    `Full-stack means seeing the whole picture.`,
  ],
  [
    'APIs with GraphQL',
    `<strong>GraphQL</strong> lets clients request exactly the data they need in one query, instead of many REST endpoints.`,
    `GraphQL asks for exactly the fields you'll show.`,
  ],
  [
    'Hosting Backends',
    `Backends run on platforms like Render, Railway, Fly.io, cloud providers (AWS, Google Cloud, Azure) or a VPS. Containers (Docker) package apps to run anywhere.`,
    `Docker means "it works on my machine" works everywhere.`,
  ],
  [
    'Web Developer Careers',
    `Roles include front-end, back-end, full-stack, UI/UX designer, DevOps and accessibility specialist. Build a portfolio of real projects on GitHub and a personal site.`,
    `Employers value projects you built more than certificates.`,
  ],
  [
    'What to Learn Next',
    `After this course: build projects, learn a framework deeply, study TypeScript, practise accessibility, contribute to open source, and keep reading MDN.`,
    `The web changes fast — learning how to learn matters most.`,
  ],
]);
U('webdev', 'Projects', [
  [
    'Project: Portfolio Website',
    `Build your personal site: hero with your name and skills, project cards with images and links, about section, contact form, responsive and accessible. Deploy it free on GitHub Pages or Netlify.`,
    `Your portfolio is your most important project.`,
  ],
  [
    'Project: Recipe Book App',
    `Recipes stored as JSON, displayed as cards with search and category filters, a detail view, and favourites saved in localStorage.`,
    `Search + filter + detail view is the shape of countless real apps.`,
  ],
  [
    'Project: Expense Tracker',
    `Add income and expenses with categories, show balance and a chart (Chart.js), store data in localStorage, and export to CSV.`,
    `A tracker teaches forms, data, storage and charts together.`,
  ],
  [
    'Project: Weather App',
    `Search a city, fetch data from a weather API, show current conditions with icons, a 5-day forecast and loading and error states.`,
    `Handling loading and errors is what makes an app feel professional.`,
  ],
  [
    'Project: Chat App',
    `A real-time chat with a Node.js WebSocket server (or Firebase): usernames, message history and timestamps.`,
    `Real-time apps feel magical the first time they work.`,
  ],
  [
    'Project: Browser Game',
    `Build a canvas game — Snake, Pong or a platformer — with a game loop, keyboard controls, scoring and a high score in localStorage. See the Game Lab for examples.`,
    `Games teach loops, state and events in the most fun way possible.`,
  ],
]);
