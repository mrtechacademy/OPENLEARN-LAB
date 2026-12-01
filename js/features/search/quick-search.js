/* ==================== QUICK SEARCH: results pop up while you type, and the right thing pops out ====================
   Works in every search box (home, lessons, Explore) and from 🔍 in the top bar (or Ctrl+K).
   The panel shows a big ⭐ Best match (with a picture) — press Enter to open it — then matching
   site features, subjects, lessons, books, games and Wikipedia articles. ↑ ↓ to move, Esc to close. */

const QS = {
  el: null,
  input: null,
  items: [],
  sel: 0,
  seq: 0,
  wikiTimer: null,
  wiki: [],
  wikiQ: '',
  best: null,
};
const QS_FEATURES = [
  [
    'Library (home)',
    'home lessons subjects start',
    moduleIcon('library-big'),
    "showScreen('library')",
    'All subjects and lessons',
  ],
  [
    'Explore Anything',
    'explore search wikipedia knowledge encyclopedia',
    moduleIcon('telescope'),
    'openExplore()',
    'Search all of the world’s knowledge',
  ],
  [
    'Quiz Arena',
    'quiz test kahoot game questions',
    moduleIcon('clipboard-check'),
    'openQuizHome()',
    'Fast quizzes on every subject',
  ],
  [
    'Game Lab',
    'games play game lab make games 3d',
    moduleIcon('gamepad-2'),
    "showScreen('gamelab')",
    '273 games to play, edit and fix',
  ],
  [
    'Circuit Lab',
    'arduino esp32 simulator circuit electronics led code',
    moduleIcon('plug'),
    "showScreen('circuit')",
    'Arduino & ESP32 simulator',
  ],
  [
    'Coding Academy',
    'coding programming processing html code academy',
    moduleIcon('code-xml'),
    'openAcademy()',
    'Learn to code with a live canvas',
  ],
  [
    'Video Zone',
    'videos youtube watch channels',
    moduleIcon('clapperboard'),
    "showScreen('videos')",
    'Educational videos and channels',
  ],
  [
    'Translator',
    'translate translation languages language',
    moduleIcon('languages'),
    'openTranslator()',
    '110+ languages, with voices',
  ],
  [
    'Book Library',
    'books read reading novels stories library',
    moduleIcon('book-open'),
    'openBooks()',
    '200 books, 125 free to read',
  ],
  [
    'Reading Lounge',
    'reading lounge stats streak',
    moduleIcon('book-open-text'),
    'openReadingLounge()',
    'Your reading stats and streak',
  ],
  [
    'My Work',
    'my work settings backup progress notes',
    moduleIcon('folder-open'),
    "showScreen('settings')",
    'Save, restore and reset progress',
  ],
  [
    'AI Studio (Vilox)',
    'ai chat vilox chatbot assistant tutor ask',
    moduleIcon('bot'),
    'openAIStudio()',
    'Chat with the AI tutor',
  ],
  [
    'Call the AI',
    'call voice talk phone ai speak',
    moduleIcon('phone'),
    'openAICall()',
    'Talk to Vilox hands-free',
  ],
  [
    'Exams & understanding',
    'exam exams test results understanding report practice',
    moduleIcon('graduation-cap'),
    "openHub('all')",
    'Graded exams, reports, endless practice',
  ],
  [
    'Study Hub',
    'study flashcards revision lesson of the day notes',
    moduleIcon('notebook-pen'),
    "showScreen('study')",
    'Flashcards and lesson of the day',
  ],
  [
    'Guide & help',
    'help guide how to instructions',
    moduleIcon('circle-help'),
    "showScreen('guide')",
    'How every part of the site works',
  ],
  [
    'Voice & accent',
    'voice accent read aloud male female speech',
    moduleIcon('audio-lines'),
    'openVoicePicker()',
    'Choose the read-aloud voice',
  ],
  [
    'Change language',
    'language bangla bengali hindi site language',
    moduleIcon('globe'),
    'openLangModal()',
    'Use the site in your language',
  ],
  [
    'Account / Sign in',
    'account sign in login sign up register password profile google',
    moduleIcon('circle-user'),
    'openAccount()',
    'Save your progress on every device',
  ],
  [
    'My devices',
    'devices device phone ipad tablet computer board install app',
    moduleIcon('monitor'),
    'openDeviceChooser()',
    'Smartphone, iPad, tablet, computer, digital board',
  ],
  [
    'Report a problem',
    'bug report feedback problem idea',
    moduleIcon('bug'),
    'openFeedback()',
    'Tell us about a bug or idea',
  ],
  [
    'Word meaning',
    'meaning dictionary word define definition',
    moduleIcon('book-marked'),
    'wnOpen()',
    'Any word explained in your language',
  ],
];
const qsNorm = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .trim();

function qsScore(hay, q, exact, starts, inc) {
  const h = qsNorm(hay);
  if (!q) return 0;
  if (h === q) return exact;
  if (h.startsWith(q)) return starts;
  if (h.includes(q)) return inc;
  const toks = q.split(/\s+/).filter((t) => t.length > 1);
  if (toks.length > 1 && toks.every((t) => h.includes(t))) return inc - 60;
  return 0;
}
function qsLocal(raw) {
  const q = qsNorm(raw),
    out = [];
  if (!q) return out;
  if (typeof saMath === 'function') {
    const m = saMath(raw);
    if (m)
      out.push({
        score: 1000,
        group: 'Answer',
        icon: '➗',
        title: m.answer,
        sub: m.title + ' · ' + (m.steps[0] || ''),
        run: () => openExplore(raw),
      });
  }
  QS_FEATURES.forEach(([n, k, i, act, d]) => {
    const s = Math.max(
      qsScore(n, q, 900, 720, 520),
      k.split(' ').some((w) => w === q) ? 760 : k.includes(q) && q.length > 2 ? 480 : 0,
    );
    if (s)
      out.push({
        score: s,
        group: 'On this site',
        icon: i,
        title: n,
        sub: d,
        run: () => {
          try {
            Function(act)();
          } catch (e) {}
        },
      });
  });
  TOPIC_KEYS.forEach((k) => {
    const T = LIB[k];
    const s = Math.max(qsScore(T.n, q, 880, 700, 470), qsScore(k, q, 860, 0, 0));
    if (s)
      out.push({
        score: s,
        group: 'Subjects',
        icon: topicIcon(k, 'sm'),
        title: T.n,
        sub: `${T.L.length} lessons · ${T.tag}`,
        run: () => openTopic(k),
      });
  });
  if (q.length > 1 && typeof searchLessons === 'function') {
    searchLessons(raw, 'all')
      .results.slice(0, 8)
      .forEach((r) => {
        const t = qsNorm(r.L.t);
        const s = t === q ? 800 : t.includes(q) ? 600 : Math.min(450, 200 + r.score);
        out.push({
          score: s,
          group: 'Lessons',
          icon: topicIcon(r.k, 'sm'),
          title: r.L.t,
          sub: `${LIB[r.k].n} · ${r.L.i || ''}`,
          run: () => openLesson(r.k, r.i),
        });
      });
  }
  if (typeof BOOKS !== 'undefined' && q.length > 1)
    BOOKS.forEach((b) => {
      const s = Math.max(qsScore(b.t, q, 780, 620, 520), qsScore(b.a, q, 560, 500, 420));
      if (s)
        out.push({
          score: s,
          group: 'Books',
          icon: '📕',
          title: b.t,
          sub: `${b.a} · ${b.y}${b.pg ? ' · read it here' : ''}`,
          run: () => openBook(b.id),
        });
    });
  if (typeof GAMES !== 'undefined' && q.length > 1)
    GAMES.forEach((g) => {
      const s = Math.max(qsScore(g.n, q, 760, 600, 480), qsScore(g.cat, q, 0, 0, 300));
      if (s)
        out.push({
          score: s,
          group: 'Games',
          icon: g.e,
          title: g.n,
          sub: `${g.cat} · ${g.d || ''}`,
          run: () => {
            showScreen('gamelab');
            if (typeof glSelect === 'function') glSelect(g.id, true);
          },
        });
    });
  return out;
}
async function qsWiki(raw, seq) {
  try {
    const d = await fetch(
      'https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&list=search&srlimit=5&srprop=snippet&srsearch=' +
        encodeURIComponent(raw),
    ).then((r) => r.json());
    if (seq !== QS.seq) return;
    const hits = (d.query && d.query.search) || [];
    QS.wiki = hits.map((h, j) => ({
      score: qsNorm(h.title) === qsNorm(raw) ? 650 : 330 - j * 10,
      group: 'Encyclopedia',
      icon: '🌍',
      title: h.title,
      sub: h.snippet
        .replace(/<[^>]+>/g, '')
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&')
        .replace(/&#039;/g, "'"),
      run: () => {
        if (typeof openWikiArticle === 'function') {
          showScreen('explore');
          openWikiArticle(h.title, 'en');
        } else openExplore(h.title);
      },
    }));
    QS.wikiQ = raw;
    qsRender();
  } catch (e) {}
}
// The picture for the best match (from Wikipedia).
const QS_PIC = {};
async function qsPicture(title) {
  if (QS_PIC[title] !== undefined) return QS_PIC[title];
  try {
    const s = await fetch(
      'https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title),
    ).then((r) => (r.ok ? r.json() : null));
    QS_PIC[title] = s && s.thumbnail ? s.thumbnail.source : null;
  } catch (e) {
    QS_PIC[title] = null;
  }
  return QS_PIC[title];
}

/* ---------- panel ---------- */
function qsPanel() {
  if (QS.el) return QS.el;
  const el = document.createElement('div');
  el.id = 'qs-panel';
  el.className =
    'hidden fixed z-[85] bg-white rounded-2xl shadow-2xl border border-violet-200 overflow-y-auto';
  el.setAttribute('role', 'listbox');
  el.addEventListener('mousedown', (e) => e.preventDefault()); // keep the input focused while clicking
  document.body.appendChild(el);
  QS.el = el;
  return el;
}
function qsPlace() {
  const el = QS.el,
    inp = QS.input;
  if (!el || !inp || el.classList.contains('hidden')) return;
  const r = inp.getBoundingClientRect(),
    vw = window.innerWidth,
    w = Math.min(Math.max(r.width, 340), 680, vw - 16);
  const left = Math.min(Math.max(8, r.left), vw - w - 8);
  el.style.left = left + 'px';
  el.style.top = r.bottom + 6 + 'px';
  el.style.width = w + 'px';
  el.style.maxHeight = Math.max(220, window.innerHeight - r.bottom - 20) + 'px';
}
function qsOpen(input) {
  QS.input = input;
  qsPanel();
  qsUpdate();
}
function qsClose() {
  if (QS.el) QS.el.classList.add('hidden');
  QS.items = [];
}
function qsUpdate() {
  const raw = ((QS.input && QS.input.value) || '').trim();
  if (raw.length < 1) {
    qsClose();
    return;
  }
  const seq = ++QS.seq;
  QS.local = qsLocal(raw);
  if (QS.wikiQ !== raw) QS.wiki = [];
  clearTimeout(QS.wikiTimer);
  if (raw.length > 1) QS.wikiTimer = setTimeout(() => qsWiki(raw, seq), 250);
  QS.sel = 0;
  qsRender();
}
function qsRender() {
  const el = qsPanel(),
    raw = ((QS.input && QS.input.value) || '').trim();
  if (!raw) {
    qsClose();
    return;
  }
  const all = (QS.local || []).concat(QS.wiki || []).sort((a, b) => b.score - a.score);
  const seen = new Set();
  const items = all.filter((x) => {
    const k = x.group + '|' + x.title;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  items.push({
    score: 0,
    group: 'Search',
    icon: '🔎',
    title: `Search everything for “${raw}”`,
    sub: 'Explore: articles, pictures, examples and a quiz',
    run: () => openExplore(raw),
  });
  QS.items = items;
  if (QS.sel >= items.length) QS.sel = 0;
  const best = items[0];
  const groups = {};
  items.slice(1).forEach((x, j) => {
    (groups[x.group] = groups[x.group] || []).push([x, j + 1]);
  });
  const row = (
    x,
    j,
  ) => `<button role="option" aria-selected="${j === QS.sel}" data-i="${j}" onclick="qsGo(${j})" onmousemove="if(QS.sel!==${j}){QS.sel=${j};qsMark()}" class="qs-row w-full flex items-center gap-3 text-left px-3 py-2 rounded-xl ${j === QS.sel ? 'bg-violet-50 ring-1 ring-violet-200' : ''}">
      <span class="w-8 h-8 shrink-0 rounded-lg bg-slate-100 flex items-center justify-center text-lg">${x.icon}</span>
      <span class="min-w-0 flex-1"><span class="block text-sm font-bold text-slate-900 truncate">${escHtml(x.title)}</span><span class="block text-[11px] text-slate-500 truncate">${escHtml(x.sub || '')}</span></span></button>`;
  el.innerHTML = `
    <div class="p-2">
      <button role="option" aria-selected="${QS.sel === 0}" data-i="0" onclick="qsGo(0)" onmousemove="if(QS.sel!==0){QS.sel=0;qsMark()}" class="qs-row w-full text-left rounded-xl p-3 flex gap-3 items-center bg-gradient-to-r from-violet-50 via-fuchsia-50 to-amber-50 border ${QS.sel === 0 ? 'border-violet-400 ring-2 ring-violet-200' : 'border-violet-100'}">
        <span id="qs-best-pic" class="w-16 h-16 shrink-0 rounded-xl bg-white flex items-center justify-center text-3xl overflow-hidden shadow-sm">${best.icon}</span>
        <span class="min-w-0 flex-1"><span class="block text-[10px] font-black uppercase tracking-wider text-violet-600">⭐ Best match · ${escHtml(best.group)}</span>
          <span class="block text-base font-extrabold text-slate-900 leading-tight">${escHtml(best.title)}</span><span class="block text-xs text-slate-600 line-clamp-2">${escHtml(best.sub || '')}</span></span>
        <span class="hidden sm:block text-[10px] font-bold text-violet-500 shrink-0">Enter ↵</span>
      </button>
    </div>
    ${Object.entries(groups)
      .map(
        ([g, list]) =>
          `<div class="px-2 pb-1"><p class="px-2 pt-1 pb-0.5 text-[10px] font-black uppercase tracking-wider text-slate-400">${escHtml(g)}</p>${list
            .slice(0, g === 'Lessons' ? 6 : 4)
            .map(([x, j]) => row(x, j))
            .join('')}</div>`,
      )
      .join('')}
    <p class="px-4 py-2 text-[10px] text-slate-400 border-t border-slate-100">↑ ↓ to choose · Enter to open · Esc to close</p>`;
  el.classList.remove('hidden');
  qsPlace();
  // a real picture for the best match when it is a knowledge item, book, lesson or subject
  const picFor =
    best.group === 'Encyclopedia' ||
    best.group === 'Books' ||
    best.group === 'Lessons' ||
    best.group === 'Subjects'
      ? best.title
      : null;
  if (picFor) {
    const want = best.title;
    qsPicture(picFor).then((src) => {
      const b = document.getElementById('qs-best-pic');
      if (src && b && QS.items[0] && QS.items[0].title === want)
        b.innerHTML = `<img src="${src}" alt="" class="w-full h-full object-cover">`;
    });
  }
}
function qsMark() {
  document.querySelectorAll('#qs-panel .qs-row').forEach((b) => {
    const on = +b.dataset.i === QS.sel;
    b.setAttribute('aria-selected', on);
    b.classList.toggle('bg-violet-50', on && b.dataset.i !== '0');
    b.classList.toggle('ring-1', on && b.dataset.i !== '0');
    b.classList.toggle('ring-violet-200', on);
    b.classList.toggle('ring-2', on && b.dataset.i === '0');
    b.classList.toggle('border-violet-400', on && b.dataset.i === '0');
    if (on) b.scrollIntoView({ block: 'nearest' });
  });
}
function qsGo(j) {
  const x = QS.items[j];
  if (!x) return;
  const inp = QS.input;
  qsClose();
  qsCloseModal();
  if (inp && inp.id === 'qs-modal-input') inp.value = '';
  x.run();
}
function qsKey(e) {
  if (!QS.el || QS.el.classList.contains('hidden') || !QS.items.length) {
    if (e.key === 'Escape') qsCloseModal();
    return;
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    QS.sel = (QS.sel + 1) % QS.items.length;
    qsMark();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    QS.sel = (QS.sel - 1 + QS.items.length) % QS.items.length;
    qsMark();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    e.stopPropagation();
    qsGo(QS.sel);
  } else if (e.key === 'Escape') {
    qsClose();
    qsCloseModal();
  }
}

/* ---------- 🔍 in the top bar / Ctrl+K: a search box anywhere ---------- */
function qsOpenModal() {
  let m = document.getElementById('qs-modal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'qs-modal';
    m.className =
      'fixed inset-0 z-[84] bg-slate-900/50 backdrop-blur-sm flex justify-center items-start pt-[12vh] px-3';
    m.onclick = (e) => {
      if (e.target === m) qsCloseModal();
    };
    m.innerHTML = `<div class="w-full max-w-[680px]"><div class="flex items-center gap-2 bg-white rounded-2xl shadow-2xl px-4 border-2 border-violet-300"><span class="text-xl">🔍</span><input id="qs-modal-input" type="search" autocomplete="off" placeholder="Search lessons, subjects, books, games, anything…" class="flex-1 min-w-0 py-4 text-base outline-none bg-transparent"><kbd class="hidden sm:block text-[10px] font-bold text-slate-400 border border-slate-200 rounded px-1.5 py-0.5">Esc</kbd></div></div>`;
    document.body.appendChild(m);
    qsBind(m.querySelector('input'));
  }
  m.classList.remove('hidden');
  const i = m.querySelector('input');
  i.value = '';
  setTimeout(() => i.focus(), 30);
}
function qsCloseModal() {
  const m = document.getElementById('qs-modal');
  if (m && !m.classList.contains('hidden')) {
    m.classList.add('hidden');
    qsClose();
  }
}

/* ---------- attach to every search box ---------- */
function qsBind(inp) {
  if (!inp || inp.dataset.qs) return;
  inp.dataset.qs = '1';
  inp.setAttribute('autocomplete', 'off');
  inp.setAttribute('aria-autocomplete', 'list');
  inp.setAttribute('aria-controls', 'qs-panel');
  inp.addEventListener('input', () => qsOpen(inp));
  inp.addEventListener('focus', () => {
    if (inp.value.trim()) qsOpen(inp);
  });
  inp.addEventListener('keydown', qsKey, true);
  inp.addEventListener('blur', () =>
    setTimeout(() => {
      if (QS.input === inp && document.activeElement !== inp) qsClose();
    }, 150),
  );
}
function qsBindAll() {
  ['home-explore-q', 'lib-search', 'explore-q'].forEach((id) =>
    qsBind(document.getElementById(id)),
  );
}
window.addEventListener('resize', qsPlace);
window.addEventListener('scroll', qsPlace, true);
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    qsOpenModal();
  }
});
(function () {
  qsBindAll();
  setTimeout(qsBindAll, 1500);
  const anchor = document.getElementById('acct-btn');
  if (anchor && !document.getElementById('qs-top-btn')) {
    const b = document.createElement('button');
    b.id = 'qs-top-btn';
    b.title = 'Search everything (Ctrl+K)';
    b.setAttribute('aria-label', 'Search everything');
    b.className =
      'shrink-0 h-9 px-3 rounded-lg bg-white border border-slate-200 hover:border-violet-300 text-xs font-bold text-slate-600 transition whitespace-nowrap flex items-center gap-1.5';
    b.innerHTML =
      '<svg class="module-icon" aria-hidden="true"><use href="assets/module-icons.svg#search"></use></svg> <span class="hidden md:inline">Search</span> <kbd class="hidden lg:inline text-[10px] text-slate-400 border border-slate-200 rounded px-1">Ctrl K</kbd>';
    b.onclick = qsOpenModal;
    anchor.parentNode.insertBefore(
      b,
      anchor.parentNode.querySelector('[onclick="openLangModal()"]') || anchor,
    );
  }
})();
if (typeof GUIDE !== 'undefined')
  GUIDE.push({
    id: 'quicksearch',
    icon: '🔍',
    title: 'Quick search (results pop up as you type)',
    open: 'qsOpenModal()',
    what: 'Type in any search box — or press 🔍 / Ctrl+K anywhere — and results pop up instantly: the ⭐ best match (with a picture) at the top, then matching site features, subjects, lessons, books, games and encyclopedia articles. Maths is answered at once.',
    steps: [
      'Start typing in a search box, or press Ctrl+K.',
      'The ⭐ Best match is the most likely thing you want — press Enter to open it.',
      'Use ↑ ↓ to pick another result, or click it.',
      'The last row searches everything in Explore.',
    ],
    example: 'Type “pride” → ⭐ Pride and Prejudice (book) → Enter opens it.',
  });
