/* ==================== BOOK LIBRARY & READER ====================
   Books in three age groups. Public-domain books open in a full in-site reader
   (pages, chapters, text size, themes, read aloud, translate page, saved position).
   Modern books show a summary, discussion questions and a link to find or borrow them. */
const BOOK_AUD = {
  all: { label: 'All books', icon: '📚' },
  kids: { label: 'Kids (5–12)', icon: '🧒' },
  teens: { label: 'Teens (13–17)', icon: '🧑‍🎓' },
  adults: { label: 'Adults', icon: '📖' },
};
const BOOK_QS = {
  'Picture Books': [
    'What happens at the beginning, middle and end?',
    'Which picture do you like most, and why?',
    'How does the main character feel at the end?',
  ],
  'Fairy Tales, Fables & Folk Tales': [
    'What lesson (moral) does the story teach?',
    'Who is clever in the story, and how?',
    'How is it like a story from your own family or culture?',
  ],
  'Poetry & Epics': [
    'Which line or image stayed with you, and why?',
    'What feeling does the poem create?',
    'Read a part aloud — how does the sound add to the meaning?',
  ],
  'Philosophy & Wisdom': [
    'Which idea do you agree with most? Which do you doubt?',
    'How could you use one idea in your own life this week?',
    'How would you explain the main idea to a friend in one sentence?',
  ],
  'Science, History & Lives': [
    'What is the most surprising fact or idea in the book?',
    'What evidence does the author use?',
    'How does this book change how you see the world?',
  ],
  'True Stories & Ideas': [
    'What challenge did the person face, and how did they respond?',
    'What would you have done in their place?',
    'What does the story teach about courage or fairness?',
  ],
  Drama: [
    'Which character do you sympathise with most, and why?',
    'Where is the turning point of the play?',
    'How would you stage one scene?',
  ],
  'Horror & Ghost Stories': [
    'Which detail first made the story feel unsettling?',
    'What does the author leave for you to imagine?',
    'How does the setting change the way a scary scene feels?',
  ],
};
const BOOK_QS_DEFAULT = [
  'Who is the main character, and how do they change?',
  'What is the biggest problem in the story, and how is it solved?',
  'What do you think the author wants readers to understand?',
  'Which moment would you choose for a film poster, and why?',
];

function bookState() {
  if (!store.books) store.books = { shelf: {}, pos: {}, last: null };
  return store.books;
}
const BL = { aud: 'all', genre: '', q: '', free: false, shelf: '' };
const SHELF = { want: '⭐ Want to read', reading: '📖 Reading', done: '✅ Finished' };
const bookById = (id) => BOOKS.find((b) => b.id === id);
const bookCounts = (a) => BOOKS.filter((b) => a === 'all' || b.aud === a).length;
const bookIsBundled = (b) => b.pg && !BOOK_EXTERNAL_EDITIONS.has(b.pg);
const bookGutenbergURL = (b) => `https://www.gutenberg.org/ebooks/${b.pg}`;

function bookHue(id) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 360;
}
function bookCoverHTML(b, big) {
  const h = bookHue(b.id),
    size = big ? 'text-lg' : 'text-[13px]';
  return `<div class="book-cover relative w-full aspect-[2/3] rounded-lg overflow-hidden shadow-md" data-notr data-cover="${b.id}" data-cover-size="${big ? 'detail' : 'thumbnail'}"
      style="background:linear-gradient(150deg,hsl(${h} 55% 42%),hsl(${(h + 40) % 360} 60% 22%))">
    <div class="absolute inset-0 flex flex-col justify-between p-3 text-white">
      <div class="font-serif font-bold leading-tight ${size} line-clamp-5">${escHtml(b.t)}</div>
      <div class="text-[11px] text-white/80 leading-tight">${escHtml(b.a)}</div>
    </div>
    <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-black/20"></div>
  </div>`;
}

/* ---------- Source records and covers ---------- */
const bookEditionCacheKey = 'olab-book-editions-v1';
const bookEditionMaxAge = 30 * 24 * 60 * 60 * 1000;
const bookEditions = new Map();
try {
  const cached = JSON.parse(localStorage.getItem(bookEditionCacheKey) || '{}');
  for (const [id, entry] of Object.entries(cached)) {
    if (entry && Date.now() - entry.checked < bookEditionMaxAge &&
        /^\/works\/OL\d+W$/.test(entry.key) && Number.isSafeInteger(entry.cover) && entry.cover > 0) {
      bookEditions.set(id, entry);
    }
  }
} catch {}

const bookSearchQueue = [];
const bookSearchPending = new Map();
const bookSearchResults = new Map();
let bookSearchRunning = false;
let bookSearchNext = 0;
const bookLookupTitle = (b) => BOOK_EDITIONS[b.id]?.title || b.t.replace(/\s*\([^()]*\)$/, '').trim();
const bookLookupAuthor = (b) => b.a.replace(/\s*\([^()]*\)$/, '').split(/ and | & /)[0].trim();

function bookNormalize(value) {
  return String(value || '').normalize('NFKD').toLowerCase()
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, '')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim();
}

function bookAuthorKey(value) {
  return bookNormalize(value).replace(/\s+/g, '');
}

function bookMatchesRecord(b, record) {
  if (!record || !/^\/works\/OL\d+W$/.test(record.key)) return false;
  const expectedTitle = bookNormalize(bookLookupTitle(b)).replace(/^the /, '');
  const recordTitles = [record.title, String(record.title || '').split(':')[0]]
    .map((title) => bookNormalize(title).replace(/^the /, ''));
  const author = bookAuthorKey(bookLookupAuthor(b));
  return !!expectedTitle && !!author && recordTitles.includes(expectedTitle) &&
    Array.isArray(record.author_name) && record.author_name.some((name) => bookAuthorKey(name) === author);
}

function bookOpenLibraryURL(b) {
  const chosen = BOOK_EDITIONS[b.id];
  if (chosen && /^OL\d+M$/.test(chosen.olid)) return 'https://openlibrary.org/books/' + chosen.olid;
  if (chosen?.isbn) return 'https://openlibrary.org/isbn/' + chosen.isbn;
  const entry = bookEditions.get(b.id);
  if (entry) return 'https://openlibrary.org' + entry.key;
  return 'https://openlibrary.org/search?' + new URLSearchParams({
    title: bookLookupTitle(b), author: bookLookupAuthor(b),
  });
}

function bookCoverSource(b) {
  if (b.pg) return `https://www.gutenberg.org/cache/epub/${b.pg}/pg${b.pg}.cover.medium.jpg`;
  const chosen = BOOK_EDITIONS[b.id];
  if (chosen?.isbn) return `https://covers.openlibrary.org/b/isbn/${chosen.isbn}-M.jpg?default=false`;
  const cover = chosen?.cover || bookEditions.get(b.id)?.cover;
  return cover ? `https://covers.openlibrary.org/b/id/${cover}-M.jpg?default=false` : null;
}

function paintCover(el, b) {
  const src = bookCoverSource(b);
  if (!src || el.querySelector('img') || el.dataset.coverAttempt === src) return;
  el.dataset.coverAttempt = src;
  const img = new Image();
  const detail = el.dataset.coverSize === 'detail';
  img.alt = detail ? 'Cover of ' + b.t : '';
  img.loading = detail ? 'eager' : 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.className = 'absolute inset-0 w-full h-full object-contain bg-slate-100';
  img.style.opacity = '0';
  img.onload = () => {
    if (img.naturalWidth <= 1 || img.naturalHeight <= 1) { img.remove(); return; }
    img.style.opacity = '1';
    el.firstElementChild?.setAttribute('aria-hidden', 'true');
  };
  img.onerror = () => img.remove();
  el.appendChild(img);
  img.src = src;
}

async function bookSearchPump() {
  if (bookSearchRunning) return;
  bookSearchRunning = true;
  while (bookSearchQueue.length) {
    const { b, resolve } = bookSearchQueue.shift();
    const pause = bookSearchNext - Date.now();
    if (pause > 0) await new Promise((done) => setTimeout(done, pause));
    bookSearchNext = Date.now() + 1100;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    let matches = [];
    try {
      const query = new URLSearchParams({
        title: bookLookupTitle(b),
        author: bookLookupAuthor(b),
        fields: 'key,title,author_name,cover_i,ia,ebook_access',
        limit: '8',
      });
      const response = await fetch('https://openlibrary.org/search.json?' + query, {
        signal: controller.signal,
        referrerPolicy: 'no-referrer',
      });
      if (response.status === 429 || response.status === 503) {
        const seconds = Number(response.headers.get('Retry-After')) || 15;
        bookSearchNext = Date.now() + Math.min(60, Math.max(2, seconds)) * 1000;
      }
      if (response.ok) {
        const data = await response.json();
        matches = Array.isArray(data.docs) ? data.docs.filter((record) => bookMatchesRecord(b, record)) : [];
        bookSearchResults.set(b.id, matches);
        const cover = matches.find((record) => Number.isSafeInteger(record.cover_i) && record.cover_i > 0);
        if (cover && !b.pg) {
          bookEditions.set(b.id, { key: cover.key, cover: cover.cover_i, checked: Date.now() });
          try {
            localStorage.setItem(bookEditionCacheKey, JSON.stringify(Object.fromEntries(bookEditions)));
          } catch {}
        }
      }
    } catch {
      // Source temporarily unavailable. Leave the title card and the catalogue link usable.
    } finally {
      clearTimeout(timer);
      bookSearchPending.delete(b.id);
      resolve(matches);
    }
  }
  bookSearchRunning = false;
}

function bookFindRecords(b, urgent = false) {
  if (bookSearchResults.has(b.id)) return Promise.resolve(bookSearchResults.get(b.id));
  if (bookSearchPending.has(b.id)) return bookSearchPending.get(b.id);
  const promise = new Promise((resolve) => {
    if (urgent) bookSearchQueue.unshift({ b, resolve });
    else bookSearchQueue.push({ b, resolve });
  });
  bookSearchPending.set(b.id, promise);
  bookSearchPump();
  return promise;
}

const observedBookCovers = new Set();
const coverObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    coverObserver.unobserve(entry.target);
    observedBookCovers.delete(entry.target);
    if (entry.target.isConnected) loadBookCover(entry.target);
  }
}, { rootMargin: '160px' }) : null;

function loadBookCover(el) {
  const b = bookById(el.dataset.cover);
  if (!b) return;
  if (bookCoverSource(b)) { paintCover(el, b); return; }
  bookFindRecords(b, el.dataset.coverSize === 'detail').then(() => {
    if (el.isConnected) paintCover(el, b);
    const link = document.querySelector('#book-modal [data-book-edition="' + b.id + '"]');
    if (link) link.href = bookOpenLibraryURL(b);
  });
}

function watchCovers(root) {
  for (const el of observedBookCovers) {
    if (el.isConnected) continue;
    coverObserver.unobserve(el);
    observedBookCovers.delete(el);
  }
  root.querySelectorAll('[data-cover]').forEach((el) => {
    const b = bookById(el.dataset.cover);
    if (!b) return;
    if (bookCoverSource(b) || el.dataset.coverSize === 'detail') loadBookCover(el);
    else if (coverObserver && !observedBookCovers.has(el)) {
      observedBookCovers.add(el);
      coverObserver.observe(el);
    }
  });
}

/* ---------- library screen ---------- */
function openBooks(aud) {
  if (aud) BL.aud = aud;
  showScreen('books');
}
function bookFiltered() {
  const query = bookNormalize(BL.q);
  const terms = query ? query.split(' ') : [];
  const st = bookState();
  const list = BOOKS.filter(
    (b) =>
      (BL.aud === 'all' || b.aud === BL.aud) &&
      (!BL.genre || b.g === BL.genre) &&
      (!BL.free || b.pg) &&
      (!BL.shelf || st.shelf[b.id] === BL.shelf) &&
      terms.every((term) => bookNormalize(`${b.t} ${b.a} ${b.g} ${b.s}`).includes(term)),
  );
  if (!query) return list;
  function score(book) {
    const title = bookNormalize(book.t);
    if (title === query) return 4;
    if (title.includes(query)) return 3;
    if (bookNormalize(book.a).includes(query)) return 2;
    return terms.every((term) => title.includes(term)) ? 1 : 0;
  }
  return list.sort((a, b) => score(b) - score(a));
}

function showHorrorBooks() {
  Object.assign(BL, { aud: 'all', genre: 'Horror & Ghost Stories', q: '', free: false, shelf: '' });
  renderBooks();
  document.getElementById('book-q').focus();
}

function submitBookSearch(event) {
  event.preventDefault();
  const matches = bookFiltered();
  const query = bookNormalize(BL.q);
  if (!query) return;
  const exact = matches.find((book) => bookNormalize(book.t) === query);
  if (exact || matches.length === 1) openBook((exact || matches[0]).id);
}
function renderBooks() {
  const root = document.getElementById('screen-books'),
    st = bookState();
  const genres = [
    ...new Set(BOOKS.filter((b) => BL.aud === 'all' || b.aud === BL.aud).map((b) => b.g)),
  ].sort((a, b) => a.localeCompare(b));
  if (BL.genre && !genres.includes(BL.genre)) BL.genre = '';
  const last = st.last && bookById(st.last);
  const free = BOOKS.filter((b) => b.pg).length;
  root.innerHTML = `
  <div class="max-w-6xl mx-auto w-full px-4 py-8 flex-1">
    <div class="text-center mb-6">
      <div class="text-5xl mb-2">${moduleIcon('book-open', 'lg')}</div>
      <h1 class="text-3xl font-extrabold text-slate-900">Book Library</h1>
      <p class="text-slate-500 text-sm mt-2 max-w-2xl mx-auto">${BOOKS.length} books for kids, teens and adults. <b>${free} have free full-text editions.</b></p>
    </div>
    ${
      last
        ? `<button onclick="openReader('${last.id}')" class="w-full text-left bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl p-4 mb-6 shadow flex items-center gap-4 hover:opacity-95">
      <div class="w-12 shrink-0">${bookCoverHTML(last)}</div>
      <div class="min-w-0 flex-1"><div class="text-[11px] uppercase tracking-wider text-white/70">Continue reading</div>
      <div class="font-extrabold truncate">${escHtml(last.t)}</div><div class="text-xs text-white/80">Page ${(st.pos[last.id] || 0) + 1}</div></div>
      <span class="font-bold text-sm shrink-0">▶ Open</span></button>`
        : ''
    }
    <div class="flex flex-wrap justify-center gap-2 mb-4">
      ${Object.entries(BOOK_AUD)
        .map(
          ([k, v]) =>
            `<button onclick="BL.aud='${k}';renderBooks()" class="px-4 py-2 rounded-full text-sm font-bold border transition ${BL.aud === k ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}">${v.icon} ${v.label} <span class="opacity-60">${bookCounts(k)}</span></button>`,
        )
        .join('')}
    </div>
    <form role="search" aria-label="Search the Book Library" onsubmit="submitBookSearch(event)" class="mb-4">
      <label for="book-q" class="block mb-2 text-base font-bold text-slate-900">What do you want to read?</label>
      <div class="flex flex-wrap gap-2">
        <input id="book-q" type="search" maxlength="120" dir="auto" value="${escHtml(BL.q).replace(/"/g, '&quot;')}" oninput="BL.q=this.value;renderBookGrid()" placeholder="Type a title, author or genre" class="flex-1 min-w-0 bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-emerald-400"/>
        <button type="submit" class="bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl px-4 py-2.5 text-sm font-bold">${moduleIcon('search')} Search</button>
      </div>
    </form>
    <div class="flex flex-col sm:flex-row gap-2 mb-3">
      <button id="book-horror" type="button" onclick="showHorrorBooks()" class="pbtn" aria-pressed="${BL.genre === 'Horror & Ghost Stories'}">Horror &amp; Ghost Stories</button>
      <select id="book-genre" aria-label="Book genre" onchange="BL.genre=this.value;renderBookGrid()" class="min-w-0 bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm">
        <option value="">All kinds of books</option>${genres.map((g) => `<option ${g === BL.genre ? 'selected' : ''} value="${escHtml(g)}">${escHtml(g)}</option>`).join('')}
      </select>
      <select aria-label="Reading shelf" onchange="BL.shelf=this.value;renderBookGrid()" class="min-w-0 bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm">
        <option value="">Any shelf</option>${Object.entries(SHELF)
          .map(([k, v]) => `<option ${k === BL.shelf ? 'selected' : ''} value="${k}">${v}</option>`)
          .join('')}
      </select>
    </div>
    <label class="inline-flex items-center gap-2 text-sm text-slate-600 mb-5 cursor-pointer select-none">
      <input type="checkbox" ${BL.free ? 'checked' : ''} onchange="BL.free=this.checked;renderBookGrid()" class="w-4 h-4 accent-emerald-600"> Only books with a free full-text edition
    </label>
    <p id="book-count" role="status" class="text-xs text-slate-600 mb-3"></p>
    <div id="book-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"></div>
    <div id="book-other-catalogues" class="mt-4" hidden></div>
  </div>`;
  renderBookGrid();
  const continueCover = root.querySelector('[data-cover]');
  if (last && continueCover) loadBookCover(continueCover);
}
function renderBookGrid() {
  const grid = document.getElementById('book-grid');
  if (!grid) return;
  const list = bookFiltered(),
    st = bookState();
  document.getElementById('book-horror').setAttribute('aria-pressed', BL.genre === 'Horror & Ghost Stories');
  document.getElementById('book-count').textContent =
    list.length + (list.length === 1 ? ' book' : ' books');
  grid.innerHTML = list.length
    ? list
        .map(
          (b) => `
    <button onclick="openBook('${b.id}')" class="text-left group">
      <div class="transition group-hover:-translate-y-1">${bookCoverHTML(b)}</div>
      <div class="mt-2 text-sm font-bold text-slate-800 leading-snug line-clamp-2">${escHtml(b.t)}</div>
      <div class="text-[12px] text-slate-500 truncate">${escHtml(b.a)}${b.y ? ` · ${escHtml(b.y)}` : ''}</div>
      <div class="text-xs text-slate-600 leading-snug">${escHtml(b.g)}${b.g === 'Horror & Ghost Stories' ? ` · ${BOOK_AUD[b.aud].label}` : ''}</div>
      <div class="mt-1 flex flex-wrap gap-1">
        ${b.pg ? '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">Read free</span>' : '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">Summary</span>'}
        ${st.shelf[b.id] ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">${SHELF[st.shelf[b.id]].split(' ')[0]}</span>` : ''}
      </div>
    </button>`,
        )
        .join('')
    : '<p class="col-span-full text-center text-sm text-slate-600 bg-white border border-dashed border-slate-300 rounded-xl p-8">No books match. Try a different search or clear the filters.</p>';
  watchCovers(grid);
  const catalogues = document.getElementById('book-other-catalogues');
  const query = BL.q.trim();
  catalogues.hidden = !query;
  const params = new URLSearchParams({ q: query });
  catalogues.innerHTML = query ? `
    <p class="text-sm text-slate-600 mb-2">Looking for more books?</p>
    <div class="flex flex-wrap gap-2">
      <a class="pbtn" href="https://openlibrary.org/search?${params}" target="_blank" rel="noopener noreferrer">Search Open Library</a>
      <a class="pbtn" href="https://www.gutenberg.org/ebooks/search/?${params}" target="_blank" rel="noopener noreferrer">Search Project Gutenberg</a>
    </div>` : '';
}

/* ---------- book details ---------- */
function openBook(id) {
  const b = bookById(id);
  if (!b) return;
  const st = bookState(),
    qs = BOOK_QS[b.g] || BOOK_QS_DEFAULT;
  const page = st.pos[id];
  const m = document.getElementById('book-modal');
  m.querySelector('#book-modal-body').innerHTML = `
    <div class="flex flex-col sm:flex-row gap-5">
      <div class="w-36 sm:w-44 mx-auto sm:mx-0 shrink-0">${bookCoverHTML(b, true)}</div>
      <div class="flex-1 min-w-0">
        <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-600">${BOOK_AUD[b.aud].icon} ${BOOK_AUD[b.aud].label} · ${escHtml(b.g)}</p>
        <h2 class="text-2xl font-extrabold text-slate-900 leading-tight mt-1">${escHtml(b.t)}</h2>
        <p class="text-sm text-slate-500 mt-1">${escHtml(b.a)}${b.y ? ` · ${escHtml(b.y)}` : ''}</p>
        ${b.s ? `<p class="text-[15px] text-slate-700 leading-relaxed mt-3">${escHtml(b.s)}</p>` : ''}
        <div class="flex flex-wrap gap-2 mt-4">
          ${
            bookIsBundled(b)
              ? `<button onclick="openReader('${b.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl">${page ? '▶ Continue (page ' + (page + 1) + ')' : '📖 Read the full book'}</button>`
              : `<a ${b.pg ? '' : `data-book-edition="${b.id}"`} href="${b.pg ? bookGutenbergURL(b) : escHtml(bookOpenLibraryURL(b))}" target="_blank" rel="noopener noreferrer" class="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl">${b.pg ? 'Read free on Project Gutenberg ↗' : 'Find it on Open Library ↗'}</a>`
          }
          <button onclick="bookWiki('${b.id}','t')" class="pbtn">🔭 Learn more about it</button>
          <button onclick="bookWiki('${b.id}','a')" class="pbtn">👤 About the author</button>
        </div>
        <p class="text-xs text-slate-600 mt-2">${b.pg
          ? `Cover and text source <a href="https://www.gutenberg.org/ebooks/${b.pg}" target="_blank" rel="noopener noreferrer" class="underline">Project Gutenberg ebook record ↗</a>`
          : 'Covers come from Open Library. Check the record for edition and lending details.'}</p>
        <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-5 mb-2">My shelf</p>
        <div class="flex flex-wrap gap-2">
          ${Object.entries(SHELF)
            .map(
              ([k, v]) =>
                `<button onclick="setShelf('${b.id}','${k}')" class="px-3 py-1.5 rounded-lg text-xs font-bold border ${st.shelf[b.id] === k ? 'bg-amber-100 border-amber-300 text-amber-800' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'}">${v}</button>`,
            )
            .join('')}
        </div>
      </div>
    </div>
    <div class="mt-6 rounded-xl bg-indigo-50 border border-indigo-100 p-4">
      <p class="text-sm font-bold text-indigo-900 mb-2">💬 Think and talk about it</p>
      <ol class="list-decimal ml-5 space-y-1 text-sm text-indigo-900/90">${qs.map((q) => `<li>${escHtml(q)}</li>`).join('')}</ol>
    </div>`;
  m.classList.remove('hidden');
  watchCovers(m);
  refreshIcons();
}
// Open the Wikipedia article about the book ('t') or its author ('a') in Explore.
function bookWiki(id, what) {
  const b = bookById(id);
  if (!b) return;
  closeBook();
  const author = b.a.replace(/\s*\(.*\)$/, '').split(/ and |, /)[0];
  const q = what === 'a' ? author : b.t.replace(/\s*\(.*\)$/, '') + ' ' + author;
  // Search first so the best-matching article opens (e.g. the novel, not a film of the same name).
  wikiApi('en', { action: 'query', list: 'search', srsearch: q, srlimit: 1 })
    .then((d) => {
      const hit = d.query && d.query.search && d.query.search[0];
      openWikiArticle(hit ? hit.title : q);
    })
    .catch(() => openWikiArticle(what === 'a' ? author : b.t));
}
function closeBook() {
  document.getElementById('book-modal').classList.add('hidden');
}
function setShelf(id, k) {
  const st = bookState();
  if (st.shelf[id] === k) delete st.shelf[id];
  else st.shelf[id] = k;
  save();
  openBook(id);
  renderBookGrid();
}

/* ---------- reader ---------- */
const RD = {
  id: null,
  book: null,
  pages: [],
  chapters: [],
  page: 0,
  trans: {},
  showTr: false,
  speaking: false,
};
let RPREF = { fs: 19, theme: 'light' };
try {
  Object.assign(RPREF, JSON.parse(localStorage.getItem('libro_reader') || '{}'));
} catch (e) {}
const READER_THEMES = {
  light: 'bg-white text-slate-800',
  sepia: 'bg-[#f6efdf] text-[#3b2f1e]',
  dark: 'bg-slate-900 text-slate-200',
};
const BOOK_CACHE = {};

const CH_RE =
  /^(chapter|book|part|stave|act|scene|canto|letter|section|volume|preface|introduction|prologue|epilogue|story|fable)\b/i;
function parseBook(raw) {
  let s = raw.replace(/\r\n?/g, '\n');
  const a = s.search(/\*\*\* ?START OF (THE|THIS) PROJECT GUTENBERG/i);
  if (a >= 0) s = s.slice(s.indexOf('\n', a) + 1);
  const z = s.search(/\*\*\* ?END OF (THE|THIS) PROJECT GUTENBERG/i);
  if (z >= 0) s = s.slice(0, z);
  const items = [];
  s.split(/\n[ \t]*\n/).forEach((p) => {
    p = p.replace(/^\n+|\s+$/g, '');
    if (!p.trim()) return;
    if (/^\s*\[(Illustration|Frontispiece)[^\]]*\]\s*$/i.test(p)) return;
    const lines = p.split('\n').filter((l) => !/^\s*\[Illustration[^\]]*\]\s*$/i.test(l));
    if (!lines.length) return;
    const first = lines[0].trim();
    // "CHAPTER I." with its title on the next line counts as one heading.
    if (lines.length <= 3 && p.length < 140 && CH_RE.test(first)) {
      items.push({
        h: 1,
        ch: 1,
        text: lines
          .map((l) => l.trim())
          .filter(Boolean)
          .join(' — '),
      });
      return;
    }
    const one = lines.length === 1 ? first : '';
    const roman = /^([IVXLC]+|\d+)\.?$/.test(one);
    const isHead =
      one &&
      one.length < 70 &&
      (CH_RE.test(one) || roman || (/[A-Z]/.test(one) && !/[a-z]/.test(one) && one.length < 60));
    const prev = items[items.length - 1];
    if (isHead && prev && prev.h && /^([IVXLC]+|\d+)\.?$/.test(prev.text) && !roman) {
      prev.text += ' — ' + one;
      return;
    }
    if (isHead) {
      items.push({ h: 1, ch: CH_RE.test(one) || roman, text: one });
      return;
    }
    const verse = lines.length > 1 && Math.max(...lines.map((l) => l.trim().length)) < 58;
    items.push({
      v: verse ? 1 : 0,
      text: verse ? lines.map((l) => l.trim()).join('\n') : lines.map((l) => l.trim()).join(' '),
    });
  });
  // Pages of about 3,000 characters; a new chapter starts a new page.
  const pages = [],
    chapters = [];
  let cur = [],
    len = 0;
  const useAll = items.filter((i) => i.ch).length < 5;
  items.forEach((it) => {
    const isCh = it.h && (it.ch || useAll);
    if (isCh && len > 700) {
      pages.push(cur);
      cur = [];
      len = 0;
    }
    if (isCh) chapters.push({ title: it.text, page: pages.length });
    cur.push(it);
    len += it.text.length;
    if (len > 3000) {
      pages.push(cur);
      cur = [];
      len = 0;
    }
  });
  if (cur.length) pages.push(cur);
  // A contents list puts many headings on one page; keep one menu entry per page.
  const menu = chapters.filter((c, i) => i === 0 || c.page !== chapters[i - 1].page);
  return { pages, chapters: menu.slice(0, 600) };
}
async function openReader(id) {
  const b = bookById(id);
  if (!b || !b.pg) return;
  closeBook();
  readerStopSpeech();
  RD.id = id;
  RD.book = b;
  RD.trans = {};
  RD.showTr = false;
  RD.pages = [];
  RD.chapters = [];
  const st = bookState();
  st.last = id;
  if (st.shelf[id] !== 'done') st.shelf[id] = 'reading';
  save();
  showScreen('reader');
  const body = document.getElementById('reader-body');
  body.innerHTML =
    '<p class="text-center text-slate-400 py-16"><span class="inline-block w-5 h-5 border-2 border-emerald-200 border-t-emerald-600 rounded-full animate-spin align-middle mr-2"></span>Opening the book…</p>';
  try {
    if (!BOOK_CACHE[b.pg]) {
      const r = await fetch('books/pg' + b.pg + '.txt');
      if (!r.ok) throw new Error('HTTP ' + r.status);
      BOOK_CACHE[b.pg] = parseBook(await r.text());
    }
    if (RD.id !== id) return;
    Object.assign(RD, BOOK_CACHE[b.pg]);
    RD.page = Math.min(st.pos[id] || 0, RD.pages.length - 1);
    renderReader();
  } catch (e) {
    if (RD.id !== id) return;
    body.innerHTML =
      `<p class="text-center py-16">The local copy could not be opened. <a class="underline" href="https://www.gutenberg.org/ebooks/${b.pg}" target="_blank" rel="noopener noreferrer">Read the free edition on Project Gutenberg</a>.</p>`;
  }
}
function readerFmt(t) {
  return escHtml(t).replace(/_([^_\n]{1,120})_/g, '<em>$1</em>');
}
function renderReader() {
  const b = RD.book;
  if (!b) return;
  if (document.getElementById('screen-reader').classList.contains('hidden')) return;
  document.getElementById('reader-wrap').className =
    'flex-1 flex flex-col ' + READER_THEMES[RPREF.theme];
  document.getElementById('reader-title').textContent = b.t;
  const page = RD.pages[RD.page] || [];
  const tr = RD.showTr && RD.trans[RD.page];
  document.getElementById('reader-body').innerHTML = page
    .map((it, i) => {
      const t = tr ? tr[i] : it.text;
      if (it.h)
        return `<h2 class="text-center font-bold tracking-wide mt-6 mb-4" style="font-size:1.15em">${readerFmt(t)}</h2>`;
      return `<p class="mb-4 ${it.v ? 'whitespace-pre-line pl-4' : ''}" style="text-indent:${it.v ? 0 : '1.5em'}">${readerFmt(t)}</p>`;
    })
    .join('');
  document.getElementById('reader-body').style.fontSize = RPREF.fs + 'px';
  const n = RD.pages.length;
  document.getElementById('reader-pageinfo').textContent =
    'Page ' + (RD.page + 1) + ' of ' + n + ' · ' + Math.round(((RD.page + 1) / n) * 100) + '%';
  document.getElementById('reader-bar').style.width = ((RD.page + 1) / n) * 100 + '%';
  document.getElementById('reader-prev').disabled = RD.page === 0;
  document.getElementById('reader-next').classList.toggle('hidden', RD.page >= n - 1);
  document.getElementById('reader-finish').classList.toggle('hidden', RD.page < n - 1);
  const sel = document.getElementById('reader-chapters');
  sel.classList.toggle('hidden', RD.chapters.length < 2);
  let curCh = 0;
  RD.chapters.forEach((c, i) => {
    if (c.page <= RD.page) curCh = i;
  });
  sel.innerHTML = RD.chapters
    .map(
      (c, i) =>
        `<option value="${c.page}" ${i === curCh ? 'selected' : ''}>${escHtml(c.title.slice(0, 50))}</option>`,
    )
    .join('');
  const trBtn = document.getElementById('reader-tr');
  trBtn.classList.toggle('hidden', !TR.lang || TR.lang === 'en');
  trBtn.textContent = RD.showTr ? '🔤 Original' : '🌐 Translate page';
  document.getElementById('reader-tr-note').classList.toggle('hidden', !RD.showTr);
  bookState().pos[RD.id] = RD.page;
  save();
  refreshIcons();
}
function readerGo(p) {
  if (!RD.pages.length) return;
  readerStopSpeech();
  RD.page = Math.max(0, Math.min(RD.pages.length - 1, p));
  if (RD.showTr && !RD.trans[RD.page]) {
    RD.showTr = false;
    readerTranslate();
  }
  renderReader();
  window.scrollTo({ top: 0 });
}
function readerFont(d) {
  RPREF.fs = Math.max(14, Math.min(30, RPREF.fs + d * 2));
  readerSavePref();
  renderReader();
}
function readerTheme() {
  const k = Object.keys(READER_THEMES);
  RPREF.theme = k[(k.indexOf(RPREF.theme) + 1) % k.length];
  readerSavePref();
  renderReader();
}
function readerSavePref() {
  try {
    localStorage.setItem('libro_reader', JSON.stringify(RPREF));
  } catch (e) {}
}
function readerFinish() {
  const st = bookState();
  st.shelf[RD.id] = 'done';
  save();
  beep && beep(880, 0.12);
  trAlert('🎉 Well done! "' + RD.book.t + '" is now on your Finished shelf.');
}

// Translate the current page into the site language (batched, not cached to disk: books are large).
async function readerTranslate() {
  if (RD.showTr) {
    RD.showTr = false;
    renderReader();
    return;
  }
  const lang = TR.lang,
    pageNo = RD.page;
  if (!lang || lang === 'en') return;
  if (!RD.trans[pageNo]) {
    const btn = document.getElementById('reader-tr');
    btn.textContent = '⏳ Translating…';
    btn.disabled = true;
    const texts = RD.pages[pageNo].map((it) => it.text),
      out = texts.slice();
    const batches = [];
    let cur = [],
      len = 0;
    texts.forEach((t, i) => {
      if (t.length > 3900) return;
      if (cur.length && (cur.length >= 40 || len + t.length > 3500)) {
        batches.push(cur);
        cur = [];
        len = 0;
      }
      cur.push(i);
      len += t.length;
    });
    if (cur.length) batches.push(cur);
    let ok = true;
    for (const bt of batches) {
      const res = await trRun(
        bt.map((i) => texts[i]),
        lang,
        'en',
      );
      if (!res) {
        ok = false;
        break;
      }
      bt.forEach((i, j) => {
        if (res[j] && res[j].text) out[i] = res[j].text;
      });
    }
    btn.disabled = false;
    if (!ok) {
      trAlert('Translation is busy right now — please try again in a minute.');
      renderReader();
      return;
    }
    RD.trans[pageNo] = out;
  }
  if (RD.page !== pageNo || TR.lang !== lang) return;
  RD.showTr = true;
  renderReader();
}

// Read the page aloud, paragraph by paragraph.
function readerSpeak() {
  if (!('speechSynthesis' in window))
    return trAlert('Read aloud is not supported in this browser.');
  if (RD.speaking) {
    readerStopSpeech();
    return;
  }
  const page = RD.pages[RD.page] || [],
    tr = RD.showTr && RD.trans[RD.page];
  const lang = tr ? TR.lang : 'en';
  const parts = page.map((it, i) => (tr ? tr[i] : it.text));
  RD.speaking = true;
  document.getElementById('reader-speak').textContent = '⏹ Stop';
  speechSynthesis.cancel();
  parts.forEach((t, i) => {
    const u = new SpeechSynthesisUtterance(t.replace(/_/g, ''));
    u.lang = lang;
    u.rate = 0.95;
    if (i === parts.length - 1) u.onend = u.onerror = () => readerStopSpeech();
    speechSynthesis.speak(u);
  });
}
function readerStopSpeech() {
  if (!RD.speaking) return;
  RD.speaking = false;
  try {
    speechSynthesis.cancel();
  } catch (e) {}
  const b = document.getElementById('reader-speak');
  if (b) b.textContent = '🔊 Listen';
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeBook();
  if (document.getElementById('screen-reader').classList.contains('hidden')) return;
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight') readerGo(RD.page + 1);
  if (e.key === 'ArrowLeft') readerGo(RD.page - 1);
});

/* ---------- register screens, nav, help ---------- */
SCREENS.books = 'screen-books';
SCREENS.reader = 'screen-reader';
NAV_FOR.reader = 'books';
const _showScreenBooks = showScreen;
showScreen = function (name) {
  if (name !== 'reader') readerStopSpeech();
  _showScreenBooks(name);
  if (name === 'books') renderBooks();
  if (name === 'reader' && RD.pages.length) renderReader();
};
// When the site language changes, drop page translations made for the old language.
const _setSiteLangBooks = setSiteLang;
setSiteLang = function (code) {
  const r = _setSiteLangBooks.apply(this, arguments);
  RD.trans = {};
  RD.showTr = false;
  if (!document.getElementById('screen-reader').classList.contains('hidden')) renderReader();
  return r;
};
GUIDE.splice(
  GUIDE.findIndex((g) => g.id === 'study') + 1,
  0,
  {
    id: 'books',
    icon: '📚',
    title: 'Book Library',
    screen: 'books',
    what: '200 great books — 100 for adults and 100 for kids and teens (picture books, fairy tales, adventure, mystery, poetry, philosophy, science and books from Bangladesh and South Asia). 125 classics are free to read in full right here; modern books have a summary and a link to find or borrow them.',
    steps: [
      'Choose Kids, Teens or Adults at the top, or keep All books.',
      'Search by title, author or topic, or pick a kind of book from the menu.',
      'Tick "Only books I can read here for free" to see the books with the full text.',
      'Tap a book to see its summary, questions to think about, and links to learn about the book and its author.',
      'Put books on your shelf: ⭐ Want to read, 📖 Reading or ✅ Finished — then filter by shelf.',
    ],
    example:
      'Tap Kids → Folk-Tales of Bengal → 📖 Read the full book. Next time, the green "Continue reading" bar takes you back to the same page.',
  },
  {
    id: 'reader',
    icon: '📖',
    title: 'Book reader',
    screen: 'reader',
    open: "showScreen('books')",
    what: 'Reads a whole book page by page, and remembers where you stopped.',
    steps: [
      '◀ and ▶ (or the arrow keys) turn the pages; the bar at the top shows how far you are.',
      'Use the chapter menu to jump to any chapter.',
      'A− / A+ change the text size; 🎨 switches between light, sepia and dark pages.',
      '🔊 Listen reads the page aloud.',
      'When the site language is not English, 🌐 Translate page shows the page in your language — tap 🔤 Original to switch back.',
      'On the last page, tap 🎉 Finished to add the book to your Finished shelf.',
    ],
    example:
      "Open Alice's Adventures in Wonderland, set the site language to বাংলা, then tap 🌐 Translate page to read it in Bangla.",
  },
);
