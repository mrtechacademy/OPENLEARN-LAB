/* ==================== STUDY TOOLS: endless subject feeds, notes, flashcards, lesson of the day ==================== */

/* ---------- Endless "keep exploring" feed on every subject page ---------- */
// Search seeds per subject: the feed pages through Wikipedia results for each seed in turn,
// so every subject has an effectively unlimited supply of related reading.
const SUBJECT_SEEDS = {
  history: [
    'ancient civilization',
    'history of Bengal',
    'medieval empire',
    'world war',
    'independence movement',
    'archaeology discovery',
    'ancient city',
    'revolution history',
    'dynasty',
    'historic battle',
  ],
  science: [
    'physics concept',
    'chemistry element',
    'biology cell',
    'human anatomy',
    'astronomy',
    'ecology',
    'geology',
    'scientific discovery',
    'genetics',
    'climate science',
  ],
  inventions: [
    'invention history',
    'inventor',
    'engineering',
    'technology history',
    'medical device',
    'industrial revolution',
    'patent invention',
    'machine',
  ],
  computers: [
    'computer science',
    'programming language',
    'computer hardware',
    'computer network',
    'cryptography',
    'artificial intelligence',
    'operating system',
    'algorithm',
  ],
  languages: [
    'linguistics',
    'language family',
    'writing system',
    'Bengali literature',
    'grammar',
    'phonetics',
    'endangered language',
    'poet',
  ],
  general: [
    'economics',
    'geography of Asia',
    'country culture',
    'world heritage site',
    'philosophy',
    'festival',
    'sport history',
    'famous painting',
  ],
  arduino: [
    'Arduino',
    'microcontroller',
    'electronic component',
    'sensor electronics',
    'servomotor',
    'embedded system',
    'maker culture',
    'printed circuit board',
  ],
  esp32: [
    'ESP32',
    'Internet of things',
    'Wi-Fi',
    'Bluetooth Low Energy',
    'MQTT',
    'home automation',
    'wireless sensor network',
    'embedded operating system',
  ],
  blender: [
    'Blender software',
    '3D modeling',
    'computer animation',
    '3D rendering',
    'texture mapping',
    'visual effects',
    'computer graphics',
    'animated film',
  ],
  webdev: [
    'web development',
    'HTML',
    'Cascading Style Sheets',
    'JavaScript',
    'web browser',
    'web design',
    'web application',
    'search engine optimization',
  ],
  roblox: [
    'Roblox',
    'Roblox Studio',
    'Lua (programming language)',
    'massively multiplayer online game',
    'game engine',
    'level design',
    '3D modeling',
    'video game monetization',
  ],
  math: [
    'mathematics',
    'arithmetic',
    'algebra',
    'geometry',
    'trigonometry',
    'statistics',
    'probability',
    'number theory',
    'mathematician',
    'mathematical puzzle',
  ],
  gamedev: [
    'video game development',
    'game design',
    'game engine',
    'video game genre',
    'level design',
    'indie game',
    'computer graphics game',
    'video game history',
  ],
};
const SF = { topic: null, seed: 0, offset: {}, busy: false, seen: new Set(), obs: null };

function subjectFeedReset(k) {
  SF.topic = k;
  SF.seed = 0;
  SF.offset = {};
  SF.seen = new Set();
  SF.busy = false;
  const box = document.getElementById('subject-feed');
  if (box) box.innerHTML = '';
  const s = document.getElementById('subject-feed-sentinel');
  if (s) s.textContent = 'Loading more to explore…';
}
async function subjectFeedMore() {
  const k = SF.topic;
  if (!k || SF.busy) return;
  if (document.getElementById('screen-topic').classList.contains('hidden')) return;
  SF.busy = true;
  const seeds = SUBJECT_SEEDS[k] || [LIB[k].n];
  const seed = seeds[SF.seed % seeds.length];
  SF.seed++;
  const off = SF.offset[seed] || 0;
  const box = document.getElementById('subject-feed'),
    sent = document.getElementById('subject-feed-sentinel');
  try {
    const d = await wikiApi('en', {
      action: 'query',
      generator: 'search',
      gsrsearch: seed,
      gsrlimit: 8,
      gsroffset: off,
      prop: 'pageimages|extracts',
      exintro: 1,
      explaintext: 1,
      exsentences: 2,
      piprop: 'thumbnail',
      pithumbsize: 240,
    });
    SF.offset[seed] = off + 8;
    const pages = d.query ? Object.values(d.query.pages).sort((a, b) => a.index - b.index) : [];
    if (k !== SF.topic) {
      SF.busy = false;
      return;
    } // user switched subject meanwhile
    pages
      .filter((p) => p.extract && !SF.seen.has(p.title))
      .forEach((p) => {
        SF.seen.add(p.title);
        const b = document.createElement('button');
        b.className =
          'text-left bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md transition overflow-hidden flex fadein';
        b.onclick = () => openWikiArticle(p.title, 'en');
        b.innerHTML = `${p.thumbnail ? `<img src="${p.thumbnail.source}" alt="" loading="lazy" class="w-20 h-full object-cover bg-slate-100 shrink-0">` : ''}
        <div class="p-3 min-w-0"><div class="font-bold text-sm text-slate-900">${escHtml(p.title)}</div>
        <div class="text-[12px] text-slate-500 mt-1 leading-relaxed line-clamp-2">${escHtml(p.extract)}</div></div>`;
        box.appendChild(b);
      });
    sent.textContent = 'Loading more to explore…';
  } catch (e) {
    sent.textContent = 'Endless exploring needs internet.';
  }
  SF.busy = false;
  const r = sent.getBoundingClientRect();
  if (r.top < innerHeight + 200 && box.children.length < 400) setTimeout(subjectFeedMore, 400);
}
function initSubjectFeed() {
  if (SF.obs) return;
  SF.obs = new IntersectionObserver(
    (es) => {
      if (es.some((e) => e.isIntersecting)) subjectFeedMore();
    },
    { rootMargin: '300px' },
  );
  SF.obs.observe(document.getElementById('subject-feed-sentinel'));
}
// Hook into the subject page: reset the feed whenever a subject opens.
const _renderTopicBase = renderTopic;
renderTopic = function () {
  _renderTopicBase();
  if (SF.topic !== state.topic) {
    subjectFeedReset(state.topic);
  }
  document.getElementById('subject-feed-title').textContent =
    'Keep exploring ' + LIB[state.topic].n + ' — endless articles';
  initSubjectFeed();
  // Preload the first batch once the page is visible, so the section is ready before the reader scrolls there.
  setTimeout(() => {
    if (!document.getElementById('subject-feed').children.length) subjectFeedMore();
  }, 80);
};

/* ---------- Lesson extras: go deeper + personal notes ---------- */
const _renderLessonBase = renderLesson;
renderLesson = function () {
  _renderLessonBase();
  const id = state.topic + '-' + state.idx;
  const ta = document.getElementById('lesson-note');
  ta.value = (store.notes || {})[id] || '';
  document.getElementById('lesson-note-status').textContent = ta.value ? 'Saved' : '';
};
let noteTimer = null;
function saveLessonNote() {
  const id = state.topic + '-' + state.idx,
    v = document.getElementById('lesson-note').value;
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => {
    store.notes = store.notes || {};
    if (v.trim()) store.notes[id] = v;
    else delete store.notes[id];
    save();
    document.getElementById('lesson-note-status').textContent = 'Saved ✓';
  }, 500);
}
function goDeeper() {
  const L = LIB[state.topic].L[state.idx];
  openExplore(L.t);
}

/* ---------- Study Hub ---------- */
function dayIndex() {
  return Math.floor(Date.now() / 86400000);
}
function lessonOfTheDay() {
  const all = TOPIC_KEYS.flatMap((k) => LIB[k].L.map((L, i) => ({ k, i, L })));
  return all[(dayIndex() * 7919) % all.length]; // same lesson for everyone all day, new one tomorrow
}
// Flashcards from finished lessons: front = title, back = the lesson's One New Idea.
// Leitner boxes 1–5: a correct answer moves a card up (seen less often), a miss sends it back to box 1.
const BOX_DAYS = [0, 1, 2, 4, 8, 16];
function cardDeck() {
  store.cards = store.cards || {};
  const today = dayIndex();
  return Object.keys(store.learned)
    .filter((id) => {
      const [k, i] = id.split('-');
      return LIB[k] && LIB[k].L[+i];
    })
    .map((id) => {
      const c = store.cards[id] || { box: 1, due: today };
      return { id, box: c.box, due: c.due };
    })
    .filter((c) => c.due <= today);
}
let studyCard = null,
  studyFlipped = false;
function nextCard() {
  const deck = cardDeck();
  studyCard = deck.length ? deck[Math.floor(Math.random() * deck.length)] : null;
  studyFlipped = false;
  renderCard(deck.length);
}
function renderCard(left) {
  const el = document.getElementById('study-card');
  if (!studyCard) {
    el.innerHTML = Object.keys(store.learned).length
      ? `<div class="text-center py-8"><div class="text-4xl mb-2">🎉</div><p class="font-bold text-slate-800">All caught up!</p><p class="text-sm text-slate-500 mt-1">No cards are due today. Finish more lessons to add cards — they come back on days 1, 2, 4, 8 and 16 to lock them into memory.</p></div>`
      : `<div class="text-center py-8"><div class="text-4xl mb-2">🃏</div><p class="font-bold text-slate-800">No flashcards yet</p><p class="text-sm text-slate-500 mt-1">Every lesson you mark as read becomes a flashcard here.</p></div>`;
    return;
  }
  const [k, i] = studyCard.id.split('-'),
    L = LIB[k].L[+i];
  el.innerHTML = `<p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">${topicIcon(k, 'sm')} ${LIB[k].n} · box ${studyCard.box} of 5 · ${left} due</p>
    <h3 class="text-xl font-extrabold text-slate-900">${escHtml(L.t)}</h3>
    ${
      studyFlipped
        ? `<div class="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-slate-700 leading-relaxed">💡 ${escHtml(L.i)}</div>
         <p class="text-xs text-slate-500 mt-3">Did you remember the key idea?</p>
         <div class="grid grid-cols-2 gap-2 mt-2">
           <button onclick="gradeCard(false)" class="bg-rose-50 border border-rose-200 text-rose-700 font-bold text-sm py-3 rounded-xl hover:bg-rose-100">↺ Not yet</button>
           <button onclick="gradeCard(true)" class="bg-emerald-500 text-white font-bold text-sm py-3 rounded-xl hover:bg-emerald-600">✓ I knew it</button>
         </div>`
        : `<p class="text-sm text-slate-500 mt-3">What is the most important idea in this lesson? Think of your answer, then reveal it.</p>
         <button onclick="studyFlipped=true; renderCard(${left})" class="mt-4 w-full bg-slate-900 text-white font-bold text-sm py-3 rounded-xl hover:bg-slate-800">Show the answer</button>`
    }
    <button onclick="openLesson('${k}',${i})" class="mt-3 text-xs text-indigo-600 underline">Re-read this lesson</button>`;
}
function gradeCard(ok) {
  const c = store.cards[studyCard.id] || { box: 1 };
  c.box = ok ? Math.min(5, (c.box || 1) + 1) : 1;
  c.due = dayIndex() + BOX_DAYS[c.box];
  store.cards[studyCard.id] = c;
  save();
  ok ? beep(880, 0.1) : beep(300, 0.15, 'triangle', 0.08);
  nextCard();
}
function renderStudy() {
  const root = document.getElementById('screen-study');
  const lod = lessonOfTheDay(),
    lodDone = store.learned[lod.k + '-' + lod.i];
  const notes = Object.entries(store.notes || {}).filter(([id]) => {
    const [k, i] = id.split('-');
    return LIB[k] && LIB[k].L[+i];
  });
  root.innerHTML = `
  <div class="max-w-4xl mx-auto w-full px-4 py-8 flex-1">
    <div class="text-center mb-8">
      <div class="text-5xl mb-2">${moduleIcon('notebook-pen', 'lg')}</div>
      <h1 class="text-3xl font-extrabold text-slate-900">Study Hub</h1>
      <p class="text-slate-500 text-sm mt-2">Your daily lesson, flashcards that use spaced repetition, your notes and your progress in every subject.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div class="bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-2xl p-5 shadow">
        <p class="text-[11px] font-bold uppercase tracking-wider text-white/80">☀️ Lesson of the day</p>
        <h3 class="text-xl font-extrabold mt-1">${escHtml(lod.L.t)}</h3>
        <p class="text-sm text-white/90 mt-1">${LIB[lod.k].n} · ${lod.L.m} min</p>
        <p class="text-sm mt-3 leading-relaxed text-white/95">${escHtml(lod.L.i)}</p>
        <button onclick="openLesson('${lod.k}',${lod.i})" class="mt-4 bg-white text-orange-600 font-bold text-sm px-5 py-2.5 rounded-xl">${lodDone ? '✓ Read again' : "▶ Read today's lesson"}</button>
      </div>
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm" id="study-card"></div>
    </div>
    <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">📊 Progress in every subject</h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
      ${TOPIC_KEYS.map((k) => {
        const d = countTopic(k),
          t = LIB[k].L.length;
        return `<button onclick="openTopic('${k}')" class="text-left bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-emerald-300">
        <div class="flex items-center justify-between text-sm"><span class="font-bold text-slate-800">${topicIcon(k, 'sm')} ${LIB[k].n}</span><span class="text-[11px] text-slate-400">${d}/${t}</span></div>
        <div class="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-emerald-500" style="width:${(d / t) * 100}%"></div></div></button>`;
      }).join('')}
    </div>
    <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">📝 My notes (${notes.length})</h3>
    <div class="space-y-2 mb-8">${
      notes.length
        ? notes
            .map(([id, v]) => {
              const [k, i] = id.split('-');
              const L = LIB[k].L[+i];
              return `<button onclick="openLesson('${k}',${i})" class="w-full text-left bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-indigo-300">
        <div class="text-sm font-bold text-slate-800">${topicIcon(k, 'sm')} ${escHtml(L.t)}</div>
        <div class="text-[12px] text-slate-500 mt-1 whitespace-pre-wrap line-clamp-2" data-notr>${escHtml(v)}</div></button>`;
            })
            .join('')
        : '<p class="text-sm text-slate-400 bg-white border border-dashed border-slate-300 rounded-xl p-5 text-center">Write notes at the bottom of any lesson — they collect here.</p>'
    }</div>
  </div>`;
  nextCard();
  refreshIcons();
}

// Register the Study Hub as a screen.
SCREENS.study = 'screen-study';
const _showScreenStudy = showScreen;
showScreen = function (name) {
  _showScreenStudy(name);
  if (name === 'study') renderStudy();
};
NAV_FOR.study = 'study';
