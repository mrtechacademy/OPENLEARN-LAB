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
