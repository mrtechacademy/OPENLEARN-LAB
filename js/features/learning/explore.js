/* ==================== EXPLORE ANYTHING (world knowledge via Wikipedia) ==================== */
// Wikipedia's APIs allow cross-origin reads (origin=* on the action API; the REST API is open),
// so the whole encyclopedia becomes searchable from this static page.
const WIKI_LANG_MAP = {
  'zh-CN': 'zh',
  'zh-TW': 'zh',
  iw: 'he',
  jw: 'jv',
  hmn: 'en',
  haw: 'en',
  ceb: 'ceb',
};
const EX = { lang: 'en', feedBusy: false, feedObs: null, article: null, lastQuery: '' };

function wikiLang() {
  const l = TR.lang || 'en';
  return WIKI_LANG_MAP[l] || l.split('-')[0];
}
function wikiApi(l, params) {
  const qs = new URLSearchParams(Object.assign({ format: 'json', origin: '*' }, params));
  return fetch(`https://${l}.wikipedia.org/w/api.php?${qs}`).then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });
}
function wikiRest(l, path) {
  return fetch(`https://${l}.wikipedia.org/api/rest_v1/${path}`).then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });
}
function stripTags(html) {
  return String(html || '')
    .replace(/<(style|script)[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#039;/g, "'");
}

const EXPLORE_IDEAS = [
  'Black hole',
  'Ancient Egypt',
  'Photosynthesis',
  'Artificial intelligence',
  'Bangladesh',
  'Volcano',
  'Leonardo da Vinci',
  'Quantum computing',
  'Climate change',
  'Human brain',
  'Mount Everest',
  'Internet',
  'Dinosaur',
  'Solar System',
  'Olympic Games',
  'Robotics',
];

function renderExploreShell() {
  const root = document.getElementById('screen-explore');
  if (root.dataset.built) return;
  root.dataset.built = '1';
  root.innerHTML = `
  <div class="bg-white border-b border-slate-200 px-4 py-3">
    <button onclick="showScreen('library')" class="text-xs font-medium text-slate-500 hover:text-slate-900 flex items-center gap-1.5"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Back to Library</button>
  </div>
  <div class="max-w-3xl mx-auto w-full px-4 py-8 flex-1">
    <div class="text-center mb-6">
      <div class="text-5xl mb-2">${moduleIcon('telescope', 'lg')}</div>
      <h1 class="text-3xl font-extrabold text-slate-900">Explore Anything</h1>
      <p class="text-slate-500 text-sm mt-2">Search the world's knowledge — millions of articles on every topic. Read, listen, quiz yourself, and keep discovering forever.</p>
    </div>
    <form onsubmit="event.preventDefault(); exploreSearch(document.getElementById('explore-q').value)" class="flex gap-2 mb-3">
      <div class="flex-1 relative">
        <i data-lucide="search" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"></i>
        <input id="explore-q" type="text" placeholder="Search anything: people, places, science, history…" class="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 shadow-sm"/>
      </div>
      <button class="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm px-5 rounded-xl transition">Search</button>
    </form>
    <div class="flex flex-wrap gap-2 mb-2" id="explore-ideas"></div>
    <div class="flex flex-wrap items-center gap-2 mb-6 text-[11px] text-slate-400">
      <button onclick="exploreRandom()" class="pbtn">🎲 Surprise me</button>
      <span id="explore-lang-note"></span>
    </div>
    <div id="explore-status" class="hidden text-sm text-slate-500 text-center py-6"></div>
    <div id="explore-results" class="space-y-2 mb-6"></div>
    <div id="explore-article" class="hidden mb-8"></div>
    <div id="explore-history-wrap" class="mb-8"></div>
    <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">♾️ Endless discovery — scroll to keep learning</h3>
    <div id="explore-feed" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>
    <div id="explore-feed-sentinel" class="py-6 text-center text-xs text-slate-400">Loading more discoveries…</div>
  </div>`;
  document.getElementById('explore-ideas').innerHTML = shuffle(EXPLORE_IDEAS.slice())
    .slice(0, 8)
    .map(
      (t) =>
        `<button onclick="openWikiArticle('${t.replace(/'/g, "\\'")}')" class="pbtn">${escHtml(t)}</button>`,
    )
    .join('');
  EX.feedObs = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) loadExploreFeed();
  });
  EX.feedObs.observe(document.getElementById('explore-feed-sentinel'));
}

function renderExplore() {
  renderExploreShell();
  EX.lang = wikiLang();
  const note = document.getElementById('explore-lang-note');
  note.textContent =
    EX.lang === 'en'
      ? 'Articles in English · switch site language 🌐 to read in yours'
      : `Reading Wikipedia in your language (${EX.lang}) · falls back to English if needed`;
  renderExploreHistory();
  if (!document.getElementById('explore-feed').children.length) loadExploreFeed();
  refreshIcons();
}

function openExplore(q) {
  showScreen('explore');
  if (q) {
    document.getElementById('explore-q').value = q;
    exploreSearch(q);
  }
}

function exStatus(msg) {
  const el = document.getElementById('explore-status');
  if (!msg) {
    el.classList.add('hidden');
    return;
  }
  el.innerHTML = msg;
  el.classList.remove('hidden');
}

async function exploreSearch(q) {
  q = (q || '').trim();
  if (!q) return;
  EX.lastQuery = q;
  document.getElementById('explore-article').classList.add('hidden');
  document.getElementById('explore-results').innerHTML = '';
  exStatus(
    '<span class="inline-block w-4 h-4 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin align-middle mr-2"></span>Searching the world\'s knowledge…',
  );
  let l = EX.lang,
    data;
  try {
    data = await wikiApi(l, { action: 'query', list: 'search', srsearch: q, srlimit: 12 });
    if (l !== 'en' && !(data.query && data.query.search.length)) {
      l = 'en';
      data = await wikiApi(l, { action: 'query', list: 'search', srsearch: q, srlimit: 12 });
    }
  } catch (e) {
    exStatus(
      "⚠️ Couldn't reach the knowledge library — check your internet connection and try again.",
    );
    return;
  }
  const hits = (data.query && data.query.search) || [];
  // Lessons already in the library come first: they work offline and track progress.
  const local = searchLessons(q, 'all').results.slice(0, 3);
  if (!hits.length && !local.length) {
    exStatus(`No results for “${escHtml(q)}”. Try different words, or tap 🎲 Surprise me.`);
    return;
  }
  exStatus('');
  const toks = tokenize(q);
  let html = '';
  if (local.length) {
    html +=
      `<p class="text-[11px] font-bold uppercase tracking-wider text-emerald-600">📚 From your library</p>` +
      local
        .map(
          (h) => `
      <button onclick="openLesson('${h.k}',${h.i})" class="w-full flex items-start gap-3 bg-emerald-50/60 border border-emerald-200 rounded-xl px-4 py-3 hover:border-emerald-400 transition text-left">
        <span class="text-xl">${topicIcon(h.k, 'sm')}</span>
        <span class="flex-1 min-w-0"><span class="block text-sm font-bold text-slate-800">${highlight(h.L.t, toks)}</span>
        <span class="block text-[11px] text-slate-500 mt-0.5">${LIB[h.k].n} · ${h.L.m} min · tracks your progress</span></span>
      </button>`,
        )
        .join('');
  }
  if (hits.length) {
    html +=
      `<p class="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mt-3">🌍 From world knowledge</p>` +
      hits
        .map(
          (h) => `
      <button onclick="openWikiArticle('${h.title.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}','${l}')" class="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-indigo-300 transition text-left block">
        <span class="block text-sm font-bold text-slate-800">${highlight(h.title, toks)}</span>
        <span class="block text-[11px] text-slate-500 mt-0.5 leading-relaxed">${highlight(stripTags(h.snippet), toks)}…</span>
      </button>`,
        )
        .join('');
  }
  document.getElementById('explore-results').innerHTML = html;
  refreshIcons();
}

async function fetchWikiArticle(title, l) {
  const d = await wikiApi(l, {
    action: 'query',
    prop: 'extracts|pageimages|info',
    explaintext: 1,
    exsectionformat: 'wiki',
    piprop: 'thumbnail',
    pithumbsize: 640,
    inprop: 'url',
    redirects: 1,
    titles: title,
  });
  const pages = d.query && d.query.pages ? Object.values(d.query.pages) : [];
  const p = pages[0];
  if (!p || p.missing !== undefined || !p.extract) return null;
  return {
    title: p.title,
    text: p.extract,
    img: p.thumbnail && p.thumbnail.source,
    url: p.fullurl,
    lang: l,
  };
}

// Turns Wikipedia's plain-text extract ("== Heading ==" markers) into readable sections.
function parseWikiSections(text) {
  const out = [{ h: null, paras: [] }];
  const skip =
    /^(see also|references|external links|further reading|notes|bibliography|sources|citations)$/i;
  let skipping = false;
  text.split('\n').forEach((line) => {
    const m = line.match(/^(={2,})\s*(.+?)\s*\1$/);
    if (m) {
      skipping = skip.test(m[2]);
      if (!skipping && m[1].length <= 3) out.push({ h: m[2], paras: [] });
      return;
    }
    if (skipping) return;
    const t = line.trim();
    if (t) out[out.length - 1].paras.push(t);
  });
  return out.filter((s) => s.paras.length);
}

async function openWikiArticle(title, l) {
  if (document.getElementById('screen-explore').classList.contains('hidden')) showScreen('explore');
  l = l || EX.lang;
  const box = document.getElementById('explore-article');
  document.getElementById('explore-results').innerHTML = '';
  exStatus(
    '<span class="inline-block w-4 h-4 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin align-middle mr-2"></span>Opening “' +
      escHtml(title) +
      '”…',
  );
  let art = null;
  try {
    art = await fetchWikiArticle(title, l);
    if (!art && l !== 'en') {
      art = await fetchWikiArticle(title, 'en');
    }
  } catch (e) {}
  if (!art) {
    exStatus("⚠️ Couldn't load that article. Check your internet connection or try another topic.");
    return;
  }
  exStatus('');
  EX.article = art;
  const sections = parseWikiSections(art.text);
  const intro = sections[0];
  const rest = sections.slice(1);
  const secHtml = (s) =>
    `${s.h ? `<h3 class="text-lg font-extrabold text-slate-900 mt-6 mb-2">${escHtml(s.h)}</h3>` : ''}${s.paras.map((p) => `<p class="text-[15px] text-slate-600 leading-relaxed mb-3">${escHtml(p)}</p>`).join('')}`;
  // Native-language articles are already in the reader's language; skip machine translation for them.
  const notr = art.lang !== 'en' ? 'data-notr' : '';
  box.innerHTML = `
    <article class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      ${art.img ? `<img src="${art.img}" alt="" class="w-full max-h-72 object-cover bg-slate-100">` : ''}
      <div class="p-5 sm:p-7">
        <p class="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-1">🌍 World knowledge</p>
        <h2 class="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4" ${notr}>${escHtml(art.title)}</h2>
        <div class="flex flex-wrap gap-2 mb-5">
          <button onclick="speakArticle()" class="pbtn">🔊 Read aloud</button>
          <button onclick="stopSpeech()" class="pbtn">⏹ Stop</button>
          <button onclick="articleQuiz()" class="pbtn">🎯 Quiz me on this</button>
          <button onclick="askLibroAbout()" class="pbtn">💬 Ask Vilox</button>
          <button onclick="openTranslator(EX.article && EX.article.text.slice(0,1500))" class="pbtn">🌐 Translate text</button>
          <a href="${art.url}" target="_blank" rel="noopener" class="pbtn">↗ Source</a>
        </div>
        <div id="explore-article-body" ${notr}>
          ${secHtml(intro)}
          <div id="explore-more" class="hidden">${rest.map(secHtml).join('')}</div>
        </div>
        ${rest.length ? `<button id="explore-more-btn" onclick="document.getElementById('explore-more').classList.remove('hidden'); this.remove()" class="mt-2 w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-sm py-3 rounded-xl transition">📖 Read the full article (${rest.length} more sections)</button>` : ''}
        <div id="explore-quiz" class="mt-6"></div>
        <div class="mt-6">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">🔗 Keep learning — related topics</p>
          <div id="explore-related" class="flex flex-wrap gap-2 text-xs text-slate-400">Finding related topics…</div>
        </div>
      </div>
    </article>`;
  box.classList.remove('hidden');
  box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  recordExplored(art);
  loadRelated(art);
  refreshIcons();
}

async function loadRelated(art) {
  const el = document.getElementById('explore-related');
  try {
    const d = await wikiApi(art.lang, {
      action: 'query',
      list: 'search',
      srsearch: 'morelike:' + art.title,
      srlimit: 8,
    });
    const list = (d.query && d.query.search) || [];
    el.innerHTML = list.length
      ? list
          .map(
            (h) =>
              `<button onclick="openWikiArticle('${h.title.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}','${art.lang}')" class="pbtn">${escHtml(h.title)}</button>`,
          )
          .join('')
      : 'No related topics found.';
  } catch (e) {
    el.textContent = 'Related topics need internet.';
  }
}

function recordExplored(art) {
  store.explored = (store.explored || []).filter((x) => !(x.t === art.title && x.l === art.lang));
  store.explored.unshift({ t: art.title, l: art.lang, ts: Date.now() });
  store.explored = store.explored.slice(0, 30);
  const today = todayStr();
  if (!store.read.log.includes(today)) store.read.log.push(today);
  save();
  renderExploreHistory();
}
function renderExploreHistory() {
  const wrap = document.getElementById('explore-history-wrap');
  if (!wrap) return;
  const list = (store.explored || []).slice(0, 10);
  wrap.innerHTML = list.length
    ? `<p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">🕘 You explored (${(store.explored || []).length})</p>
    <div class="flex flex-wrap gap-2">${list.map((x) => `<button onclick="openWikiArticle('${x.t.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}','${x.l}')" class="pbtn">${escHtml(x.t)}</button>`).join('')}</div>`
    : '';
}

async function exploreRandom() {
  try {
    const d = await wikiRest(EX.lang, 'page/random/summary');
    openWikiArticle(d.title, EX.lang);
  } catch (e) {
    exStatus("⚠️ Couldn't reach the knowledge library — check your internet connection.");
  }
}

async function loadExploreFeed() {
  if (EX.feedBusy || document.getElementById('screen-explore').classList.contains('hidden')) return;
  EX.feedBusy = true;
  const feed = document.getElementById('explore-feed'),
    sent = document.getElementById('explore-feed-sentinel');
  try {
    const items = await Promise.all(
      [0, 1, 2, 3].map(() => wikiRest(EX.lang, 'page/random/summary').catch(() => null)),
    );
    items
      .filter((x) => x && x.extract && x.type !== 'disambiguation')
      .forEach((x) => {
        const card = document.createElement('button');
        card.className =
          'text-left bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md transition overflow-hidden fadein';
        if (EX.lang !== 'en') card.setAttribute('data-notr', '');
        card.onclick = () => openWikiArticle(x.title, EX.lang);
        card.innerHTML = `${x.thumbnail ? `<img src="${x.thumbnail.source}" alt="" loading="lazy" class="w-full h-32 object-cover bg-slate-100">` : ''}
        <div class="p-4"><div class="font-extrabold text-sm text-slate-900">${escHtml(x.title)}</div>
        <div class="text-[12px] text-slate-500 mt-1 leading-relaxed line-clamp-3">${escHtml(x.extract)}</div></div>`;
        feed.appendChild(card);
      });
    sent.textContent = 'Loading more discoveries…';
  } catch (e) {
    sent.textContent = 'Endless discovery needs internet.';
  }
  EX.feedBusy = false;
  // Keep filling if the sentinel is still on screen (tall displays).
  const r = sent.getBoundingClientRect();
  if (r.top < window.innerHeight && feed.children.length < 60) setTimeout(loadExploreFeed, 300);
}

function speakArticle() {
  if (!EX.article || !('speechSynthesis' in window)) return;
  stopSpeech();
  const text = EX.article.title + '. ' + parseWikiSections(EX.article.text)[0].paras.join(' ');
  tts = { queue: splitSentences(text).slice(0, 60), i: 0, active: true, paused: false };
  const speak = () => {
    if (!tts.active || tts.i >= tts.queue.length) {
      tts.active = false;
      return;
    }
    const u = new SpeechSynthesisUtterance(tts.queue[tts.i]);
    u.lang = EX.article.lang === 'en' ? 'en-US' : EX.article.lang;
    u.rate = store.prefs.rate;
    u.onend = u.onerror = () => {
      if (!tts.active) return;
      tts.i++;
      speak();
    };
    window.speechSynthesis.speak(u);
  };
  speak();
}

function askLibroAbout() {
  if (!EX.article) return;
  const p = document.getElementById('chat-panel');
  if (p.classList.contains('hidden')) toggleChat();
  setTimeout(() => chipAsk('Explain ' + EX.article.title + ' simply'), 300);
}

/* ---------- Auto-generated quiz from any article (fill in the missing word) ---------- */
function articleQuiz() {
  const el = document.getElementById('explore-quiz');
  if (!EX.article) return;
  const qs = buildClozeQuiz(EX.article.text, 5);
  if (!qs.length) {
    el.innerHTML =
      '<p class="text-sm text-slate-400">This article is too short to make a quiz — try another one!</p>';
    return;
  }
  el.innerHTML = `<div class="rounded-2xl border-2 border-violet-200 bg-violet-50/50 p-5">
    <p class="font-extrabold text-violet-800 mb-1">🎯 Quick quiz: ${escHtml(EX.article.title)}</p>
    <p class="text-xs text-violet-500 mb-4">Pick the missing word in each sentence.</p>
    ${qs
      .map(
        (q, qi) => `<div class="mb-4" data-q="${qi}">
      <p class="text-sm text-slate-700 mb-2">${qi + 1}. ${escHtml(q.before)} <b class="text-violet-700">_____</b> ${escHtml(q.after)}</p>
      <div class="flex flex-wrap gap-2">${q.opts.map((o) => `<button class="pbtn" onclick="answerCloze(this,${o === q.ans})">${escHtml(o)}</button>`).join('')}</div>
    </div>`,
      )
      .join('')}
    <p id="cloze-score" class="text-sm font-bold text-violet-700"></p>
  </div>`;
  el.dataset.right = 0;
  el.dataset.done = 0;
  el.dataset.total = qs.length;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function answerCloze(btn, ok) {
  const wrap = btn.closest('[data-q]');
  if (wrap.dataset.answered) return;
  wrap.dataset.answered = 1;
  btn.classList.add(ok ? 'sel' : 'wrong');
  btn.style.borderColor = ok ? '#10b981' : '#f43f5e';
  if (!ok)
    wrap.querySelectorAll('button').forEach((b) => {
      if (b.getAttribute('onclick').includes('true')) {
        b.classList.add('sel');
      }
    });
  const el = document.getElementById('explore-quiz');
  el.dataset.done = +el.dataset.done + 1;
  if (ok) el.dataset.right = +el.dataset.right + 1;
  ok ? beep(880, 0.12) : beep(200, 0.25, 'sawtooth', 0.08);
  if (+el.dataset.done === +el.dataset.total) {
    const r = +el.dataset.right,
      t = +el.dataset.total;
    document.getElementById('cloze-score').textContent =
      `You got ${r}/${t} ${r === t ? '🏆 Perfect!' : r >= t / 2 ? '👏 Nice work!' : '📖 Read again and retry!'}`;
    if (r === t) confetti();
  }
}
function buildClozeQuiz(text, n) {
  const sentences =
    parseWikiSections(text)
      .flatMap((s) => s.paras)
      .join(' ')
      .match(/[^.!?]+[.!?]/g) || [];
  const good = sentences.map((s) => s.trim()).filter((s) => s.length > 50 && s.length < 220);
  // Candidate answers: capitalised words (not sentence-initial), years and longer words.
  const pick = (s) => {
    const words = s.split(/\s+/);
    const cands = words
      .map((w, i) => ({ w: w.replace(/[^\p{L}\p{N}-]/gu, ''), i }))
      .filter(
        (x) =>
          x.i > 0 &&
          x.w.length > 3 &&
          (/^\p{Lu}/u.test(x.w) || /^\d{3,4}$/.test(x.w) || x.w.length > 8),
      );
    if (!cands.length) return null;
    const c = cands[Math.floor(Math.random() * cands.length)];
    return {
      before: words.slice(0, c.i).join(' '),
      after: words.slice(c.i + 1).join(' '),
      ans: c.w,
    };
  };
  const pool = good.map(pick).filter(Boolean);
  const allAns = [...new Set(pool.map((p) => p.ans))];
  const out = [];
  shuffle(pool).forEach((q) => {
    if (out.length >= n || out.some((o) => o.ans === q.ans)) return;
    const sameKind = allAns.filter((a) => a !== q.ans && /^\d+$/.test(a) === /^\d+$/.test(q.ans));
    const wrong = shuffle(sameKind).slice(0, 3);
    if (wrong.length < 2) return;
    out.push(Object.assign(q, { opts: shuffle([q.ans, ...wrong]) }));
  });
  return out;
}
