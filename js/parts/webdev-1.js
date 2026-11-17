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
