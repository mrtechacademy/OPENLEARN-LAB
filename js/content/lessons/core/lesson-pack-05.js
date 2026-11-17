/* ==================== LESSONS part 5: Computers — web browsers, RAM, ROM ==================== */
// Appended (not inserted) so saved progress keys like "computers-12" keep pointing at the same lessons.
LIB.computers.L.push(
  {
    t: 'Web Browsers',
    m: 3,
    b: `A <strong>web browser</strong> is the app you use to visit websites — Chrome, Edge, Firefox, Safari, Opera, Brave. You type an address (a <strong>URL</strong>) like <code>https://www.wikipedia.org</code>, and the browser fetches that page from a server and draws it on your screen.<br><br>Every browser has the same core parts: the <strong>address bar</strong> (type URLs or searches), <strong>back / forward / reload</strong> buttons, <strong>tabs</strong> (many pages at once), <strong>bookmarks</strong> (save favourite pages), <strong>history</strong> (pages you visited), <strong>downloads</strong>, and a <strong>private / incognito</strong> mode that doesn't keep history. Inside, a <strong>rendering engine</strong> (Blink in Chrome and Edge, Gecko in Firefox, WebKit in Safari) turns HTML, CSS and JavaScript into what you see.`,
    i: `The first web browser, written by Tim Berners-Lee in 1990, was called "WorldWideWeb" — it was also the first web page editor.`,
  },
  {
    t: 'How a Web Page Loads',
    m: 3,
    b: `When you press Enter on <code>example.com</code>, a lot happens in about a second:<br><br>1. <strong>DNS lookup</strong> — the browser asks "what's the IP address of example.com?"<br>2. <strong>Connect</strong> — it opens a connection to that server; <strong>HTTPS</strong> adds encryption (the 🔒 padlock).<br>3. <strong>Request</strong> — it sends <code>GET /</code> asking for the page.<br>4. <strong>Response</strong> — the server replies with HTML.<br>5. <strong>Render</strong> — the browser reads the HTML, fetches the CSS, images and JavaScript it mentions, builds the DOM, lays everything out and paints pixels.`,
    i: `A single "simple" page often needs 50–100 separate downloads — the browser juggles them all in parallel.`,
  },
  {
    t: 'RAM: Working Memory',
    m: 3,
    b: `<strong>RAM (Random Access Memory)</strong> is the computer's short-term working space. Programs and the files you have open are loaded into RAM because it is extremely fast — hundreds of times faster than an SSD.<br><br>RAM is <strong>volatile</strong>: when the power goes off, everything in it disappears. That's why unsaved work is lost in a power cut. More RAM lets you keep more apps and browser tabs open without slowing down; when RAM runs out, the computer swaps data to the much slower disk. Typical sizes today: phones 4–12 GB, laptops 8–32 GB. Common types: <strong>DDR4, DDR5</strong> (computers) and <strong>LPDDR</strong> (phones).`,
    i: `"Random access" means any byte can be reached equally fast — unlike a tape, where you must wind past everything before it.`,
  },
  {
    t: 'ROM: Read-Only Memory',
    m: 3,
    b: `<strong>ROM (Read-Only Memory)</strong> is <strong>non-volatile</strong> memory — it keeps its contents with the power off. It stores the permanent instructions a device needs to start up, called <strong>firmware</strong>. In a PC, the firmware (<strong>BIOS / UEFI</strong>) checks the hardware when you press the power button and then loads the operating system from the disk.<br><br>Classic ROM could never be changed. Later types could: <strong>PROM</strong> (written once), <strong>EPROM</strong> (erased with UV light), <strong>EEPROM</strong> and <strong>flash memory</strong> (erased electrically — this is how "firmware updates" work). An Arduino keeps your sketch in flash, so it survives unplugging. <br><br><strong>RAM vs ROM:</strong> RAM is fast, temporary and used while working; ROM is permanent and holds start-up instructions.`,
    i: `Phone makers say "128 GB ROM" for storage — technically that's flash memory, a rewritable descendant of ROM.`,
  },
);

QUIZ_BANK.computers.push(
  { q: 'Which of these is a web browser?', a: ['Firefox', 'Windows', 'Python', 'Excel'], c: 0 },
  {
    q: 'What happens to data in RAM when the power is switched off?',
    a: ['It is lost', 'It is saved forever', 'It moves to the CPU', 'It is printed'],
    c: 0,
  },
  {
    q: 'Where does a computer keep the firmware (BIOS/UEFI) it uses to start up?',
    a: ['ROM / flash memory', 'RAM', 'The monitor', 'The keyboard'],
    c: 0,
  },
  {
    q: "What does the browser's address bar show?",
    a: ['The URL of the page', 'Your RAM usage', 'The CPU speed', 'Your password'],
    c: 0,
  },
  {
    q: 'What is the first step when a browser opens example.com?',
    a: [
      'A DNS lookup to find the IP address',
      'Painting the pixels',
      'Running the CSS',
      'Closing the tab',
    ],
    c: 0,
  },
);
