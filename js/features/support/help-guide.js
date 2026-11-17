const GUIDE_ICONS = {
  "library": "library-big",
  "chess": "chess-knight",
  "explore": "telescope",
  "quiz": "clipboard-check",
  "gamelab": "gamepad-2",
  "circuit": "plug",
  "academy": "code-xml",
  "videos": "clapperboard",
  "translate": "languages",
  "books": "book-open",
  "reading": "book-open-text",
  "settings": "folder-open",
  "aistudio": "bot",
  "call": "phone",
  "hub": "graduation-cap",
  "study": "notebook-pen",
  "guide": "circle-help",
  "topic": "layers",
  "lesson": "book-open-text",
  "sitelang": "globe",
  "keyboard": "keyboard",
  "libro": "bot",
  "gameai": "bot",
  "voice": "audio-lines",
  "devices": "monitor",
  "quicksearch": "search",
  "feedback": "bug"
};

﻿/* ==================== GUIDE: every option explained, with examples ==================== */
const GUIDE = [
  {
    id: 'library',
    title: 'Learning Library (home)',
    screen: 'library',
    what: 'The home page. Explore 5,237 short lessons across 18 subjects, including Web Browsers, from beginner to advanced. Each lesson ends with "One New Idea".',
    steps: [
      'Tap a subject card (e.g. History or Arduino) to see its lessons.',
      'Use the search box to find a lesson by any word — results highlight your words.',
      'Use the ALL ▾ menu to show just one subject.',
      'The green bar on each card shows how many lessons you have finished.',
      'Press / on a keyboard to jump straight to the search box.',
    ],
    example:
      'Type "volcano" in the search box → you see "Volcanoes" and "Plate Tectonics", plus a button to search all world knowledge for more.',
  },
  {
    id: 'topic',
    title: 'Subject page',
    screen: 'topic',
    what: 'Shows every lesson in one subject (250–450), grouped into units from beginner to advanced, plus endless extra reading.',
    steps: [
      'Lessons are grouped into units — tap a unit to open or close it; each unit shows its own progress bar.',
      'Use the search box at the top to find any lesson in this subject.',
      '▶ Continue Learning opens the first lesson you have not finished.',
      '🎯 Quiz this topic starts a 10-question quiz on this subject (questions also come from the lessons themselves).',
      'Lessons with an "example" tag include worked examples or code.',
      'Scroll to the bottom: "Keep exploring" loads related articles endlessly as you scroll.',
    ],
    example: 'Open Computers → tap ▶ Continue Learning → you land on your next unread lesson.',
  },
  {
    id: 'lesson',
    title: 'Lesson reader',
    screen: 'lesson',
    what: 'Reads one lesson, with tools that make reading comfortable for everyone.',
    steps: [
      '🔊 reads the lesson aloud (in your chosen language when the site is translated); tap again to pause.',
      '⏹ stops reading.',
      'A− / A+ change the text size; Aa switches to a serif font.',
      '☀️ cycles Light → Sepia → Night themes.',
      '🧪 Example boxes show worked examples — 📋 Copy copies the code, ▶ Try it runs web examples right on the page.',
      'Mark as read saves your progress; ← Prev / Next → move through the subject.',
    ],
    example:
      'Open Arduino → "Blink: Your First Sketch" → scroll to 🧪 Example → 📋 Copy the code and paste it into the Arduino IDE.',
  },
  {
    id: 'explore',
    title: 'Explore Anything',
    screen: 'explore',
    what: "Search the whole world's knowledge (Wikipedia) — millions of articles on every topic, in your language when available.",
    steps: [
      'Type any topic and press Search. Matching library lessons are listed first.',
      'Open an article to read its summary; 📖 Read the full article shows every section.',
      '🔊 Read aloud, 🎯 Quiz me (5 questions made from the article), 💬 Ask Vilox, 🌐 Translate text.',
      '🔗 Related topics lead you further — learning never ends.',
      'Scroll down for ♾️ Endless discovery: new random articles keep loading as you scroll.',
      '🕘 You explored remembers your recent topics.',
    ],
    example:
      'Search "Marie Curie" → open the article → 🎯 Quiz me → answer 5 fill-in-the-blank questions.',
  },
  {
    id: 'translate',
    title: 'Translator',
    screen: 'translate',
    what: 'Translates any word, sentence or paragraph between 110+ languages, then reads it aloud.',
    steps: [
      'Type or paste text on the left (up to 5,000 characters) — it translates as you type.',
      'Choose the languages at the top; 🔎 Detect language works out the source for you.',
      '⇄ swaps the languages; 🔊 listens; 📋 Copy copies the result.',
      'Tap a ⚡ Quick phrase to try it instantly.',
    ],
    example:
      'Type "Where is the library?" and choose Bangla → "লাইব্রেরি কোথায়?" → tap 🔊 to hear it.',
  },
  {
    id: 'sitelang',
    title: 'Site language (translate everything)',
    screen: null,
    what: 'Turns the entire website — every lesson, button, quiz, message and the keyboard — into your language.',
    steps: [
      'Tap the 🌐 button (bottom-right, or EN in the top bar) and pick a language.',
      'Right-to-left languages such as Arabic and Urdu flip the layout automatically.',
      'Read-aloud switches to a voice for your language when your device has one.',
      '"↩︎ Show original English" switches back.',
    ],
    example:
      'Choose বাংলা → the whole site appears in Bangla, and the ⌨️ keyboard shows Bangla letters.',
  },
  {
    id: 'keyboard',
    title: 'On-screen keyboard',
    screen: null,
    what: "Type without a physical keyboard — useful on touch screens and shared computers. It types in your site language's own script.",
    steps: [
      'Tap ⌨️ (bottom-right) to open or close it.',
      'Tap any text box first — the bar shows where you are typing.',
      "When the site is translated, the keys show that language's letters (Bangla, Hindi, Arabic, Russian, Japanese, Korean and many more). ABC switches to English letters and back.",
      '⇧ toggles capital letters; ⌫ deletes; ↵ sends a chat message or searches.',
      'Korean letters join into syllables automatically (ㅎ + ㅏ + ㄴ → 한).',
    ],
    example:
      'Set the site to Hindi → open ⌨️ → tap the search box → type नमस्ते using the Hindi keys.',
  },
  {
    id: 'quiz',
    title: 'Quiz Arena',
    screen: 'quiz',
    what: 'A fast, Kahoot-style quiz game against three computer players.',
    steps: [
      '1 · Choose a subject (or Mixed). 2 · Choose 5, 10 or 15 questions. Then ▶ Start Quiz.',
      'Each question has 20 seconds — faster correct answers score more (up to 1,000 points).',
      'Answer correctly in a row for 🔥 streak bonuses.',
      'At the end you see the podium, your accuracy and every answer reviewed.',
      'Your best score per subject is saved.',
    ],
    example:
      'Choose Science, 5 questions → answer within 3 seconds each → about 950 points per question.',
  },
  {
    id: 'reading',
    title: 'Reading Lounge',
    screen: 'reading',
    what: 'Your reading statistics and comfort settings in one place.',
    steps: [
      'See lessons read, total reading time, your daily 🔥 streak and lessons opened today.',
      'Continue reading jumps back to your last lesson.',
      'Recently read lists your last 8 lessons.',
      'Reading comfort: text size, theme, serif font and read-aloud speed — saved for every lesson.',
    ],
    example: 'Read one lesson every day → your streak counter grows: 1 day, 2 days, 3 days…',
  },
  {
    id: 'videos',
    title: 'Video Zone',
    screen: 'videos',
    what: 'The featured OPENLEARN LAB video plus 120 of the best educational YouTube channels, sorted by subject.',
    steps: [
      'Play the featured video right on the page.',
      '⭐ Featured creators: Dr. Binocs and Mark Rober.',
      '📺 Great channels are grouped by area (coding, science, history…).',
      '🎯 Videos by topic matches every library subject. Links open YouTube in a new tab.',
    ],
    example: 'Open a Science lesson → 📺 Watch Science videos → choose "Dr Binocs — Black Holes".',
  },
  {
    id: 'gamelab',
    title: 'Game Lab',
    screen: 'gamelab',
    what: 'Play 273 real games — 134 of them in true 3D, plus a 🔥 Hits pack of slope, tunnel, helix, knife, colour-switch, swing, territory, blob, worm, moto, ball-sort and bubble games — (racing, flying, skiing, football, cricket, archery, mazes, platformers, puzzles and more) — read and change their code, and test your version instantly, the way game developers work. Every game keeps your best score.',
    steps: [
      'Pick from 273 games — use the category buttons (🧊 3D, Arcade, Puzzle, Racing & Sports…), the search box or 🎲 Surprise me. Click the game so it hears your keys.',
      '⛶ makes the game full screen; on phones, on-screen buttons appear.',
      'Settings at the top of the code (speed, gravity, gap…) are easy to change.',
      '▶ Run & Test restarts the game with your changes; ↺ Original restores the starting code.',
      '🧪 Test console shows messages and errors with the line number.',
      '✅ Playtest checklist helps you judge if your version is fun and fair. Edits save automatically.',
    ],
    example:
      "Flappy Bird → change GRAVITY = 0.35 to 0.2 → ▶ Run & Test → the bird now floats like it's on the Moon.",
  },
  {
    id: 'academy',
    title: 'Coding Academy (Processing)',
    screen: null,
    what: 'A separate page where you write real code — Processing (p5.js) sketches and HTML — and see it run live.',
    steps: [
      'Pick a lesson on the left: from a glowing circle to a playable Pong game.',
      'Edit the code, press ▶ Run Code, and watch the Live Canvas.',
      '💡 Explain Code describes what your code does; 🎯 Give Challenge suggests a next step.',
      '📞 Call AI is a hands-free voice mentor (Chrome / Edge / Safari).',
      'Save keeps your sketch; ← Library returns here.',
    ],
    example:
      'Lesson 2 "Bouncing Ball" → change speed = 4 to speed = 10 → ▶ Run Code → the ball races.',
    open: 'openAcademy()',
  },
  {
    id: 'libro',
    title: 'Vilox AI tutor',
    screen: null,
    what: 'A chat tutor that answers questions on any topic, does maths, defines and translates words, and quizzes you.',
    steps: [
      'Tap 💬 (bottom-right) to open the chat; tap a suggestion chip or type a question.',
      'Ask anything: "Who was Ada Lovelace?" — then "Tell me more" to go deeper, or "Quiz me".',
      'Maths: "15% of 240", "sqrt(144) + 2^3". Words: "Define curiosity". Translate: "translate thank you to Spanish".',
      'It also explains the site: "How do I save my work?"',
      '⚙️ shows whether the site owner has connected Gemini on the server. The private key never belongs in your browser.',
    ],
    example: 'Ask "How do black holes work?" → read the answer → "Tell me more" → "Quiz me".',
    open: 'toggleChat()',
  },
  {
    id: 'study',
    title: 'Study Hub',
    screen: 'study',
    what: 'Your daily study desk: a lesson of the day, flashcards that use spaced repetition, all your notes, and your progress in every subject.',
    steps: [
      '☀️ Lesson of the day picks a new lesson for everyone each day.',
      '🃏 Every lesson you mark as read becomes a flashcard. Think of its key idea, tap Show the answer, then choose ✓ I knew it or ↺ Not yet.',
      'Cards you know come back after 1, 2, 4, 8 and 16 days; cards you miss come back tomorrow — this spacing locks knowledge into long-term memory.',
      '📝 Notes you write at the bottom of any lesson are collected here.',
      '📊 Progress bars show how far you are in all 18 subjects.',
    ],
    example:
      'Read three lessons today and mark them as read → tomorrow, open Study Hub and review three flashcards in under a minute.',
  },
  {
    id: 'settings',
    title: 'My Work (save & restore)',
    screen: 'settings',
    what: 'Your progress saves automatically in this browser. Here you can back it up, move it to another device, or start fresh.',
    steps: [
      '💾 Save Backup File downloads a small .json file of all your progress (lessons, quiz scores, streaks, settings, Game Lab and Academy code).',
      '📋 Copy Backup Code copies the same data as text.',
      '📁 Choose Backup File or ✏️ Paste Backup Code restores it — on any device.',
      '🔄 Reset Everything erases all progress in this browser (asks twice).',
    ],
    example:
      'At school: Save Backup File → email it to yourself → at home: Choose Backup File → your progress is back.',
  },
];
const GUIDE_FOR_SCREEN = (s) => GUIDE.find((g) => g.screen === s);

function guideCard(g, compact) {
  return `<div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm" id="guide-${g.id}">
    <div class="flex items-start gap-3">
      <div class="text-3xl">${moduleIcon(GUIDE_ICONS[g.id] || 'circle-help', 'md')}</div>
      <div class="flex-1 min-w-0">
        <h3 class="font-extrabold text-slate-900">${g.title}</h3>
        <p class="text-sm text-slate-600 mt-1 leading-relaxed">${g.what}</p>
      </div>
    </div>
    <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-4 mb-1.5">How to use it</p>
    <ul class="space-y-1.5 text-sm text-slate-600">${g.steps.map((s) => `<li class="flex gap-2"><span class="text-emerald-500 font-bold shrink-0">✓</span><span>${s}</span></li>`).join('')}</ul>
    <div class="mt-4 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900"><b>Example:</b> ${g.example}</div>
    ${compact ? '' : `<button onclick="${g.open || (g.screen ? `showScreen('${g.screen}')` : g.id === 'sitelang' ? 'openLangModal()' : g.id === 'keyboard' ? 'toggleKeyboard()' : '')}" class="mt-4 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-lg transition">Try it →</button>`}
  </div>`;
}

function renderGuide() {
  const root = document.getElementById('screen-guide');
  root.innerHTML = `
  <div class="max-w-4xl mx-auto w-full px-4 py-8 flex-1">
    <div class="text-center mb-8">
      <div class="text-5xl mb-2">${moduleIcon('circle-help', 'lg')}</div>
      <h1 class="text-3xl font-extrabold text-slate-900">Guide: everything explained</h1>
      <p class="text-slate-500 text-sm mt-2">What every part of OPENLEARN LAB does, how to use it, and an example to try. On any screen, tap <b>❓</b> in the top bar for help with that screen.</p>
    </div>
    <div class="flex flex-wrap justify-center gap-2 mb-8">${GUIDE.map((g) => `<button onclick="document.getElementById('guide-${g.id}').scrollIntoView({behavior:'smooth',block:'start'})" class="pbtn">${moduleIcon(GUIDE_ICONS[g.id] || 'circle-help')} ${g.title.split(' (')[0]}</button>`).join('')}</div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${GUIDE.map((g) => guideCard(g)).join('')}</div>
  </div>`;
}

/* ---------- "❓ How does this work?" for the current screen ---------- */
function openHelp() {
  const name =
    Object.keys(SCREENS).find(
      (n) => !document.getElementById(SCREENS[n]).classList.contains('hidden'),
    ) || 'library';
  const g = GUIDE_FOR_SCREEN(name === 'quiz-play' || name === 'quiz-result' ? 'quiz' : name);
  if (!g || name === 'guide') {
    showScreen('guide');
    return;
  }
  const m = document.getElementById('help-modal');
  document.getElementById('help-modal-body').innerHTML =
    guideCard(g, true) +
    `<button onclick="closeHelp(); showScreen('guide')" class="mt-3 w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-sm font-bold py-2.5 rounded-xl transition">📘 Open the full Guide</button>`;
  m.classList.remove('hidden');
  if (TR.lang !== 'en') translateDOM(m, true);
}
function closeHelp() {
  document.getElementById('help-modal').classList.add('hidden');
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeHelp();
});
