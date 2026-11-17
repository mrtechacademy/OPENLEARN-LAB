/* ==================== LESSON PLUS: a long explanation and an example on every lesson ====================
   Under each short lesson:
   • "Full explanation" — several paragraphs from the best-matching encyclopedia article (Wikipedia),
     translated automatically when the site is in another language;
   • "Example" — the lesson's own worked example, or a real example sentence taken from that article;
   • 🔊 Narrate — a voice reads the explanation and example in your language;
   • 🤖 With DeepSeek connected: a full, long lesson with worked examples, written in your language. */

const LP = { cache: {}, seq: 0 };
const LP_HINT = {
  arduino: 'Arduino',
  esp32: 'ESP32 microcontroller',
  blender: 'Blender 3D',
  webdev: 'web development',
  gamedev: 'video game development',
  roblox: 'Roblox',
  math: 'mathematics',
  computers: 'computer',
  languages: '',
  inventions: 'invention',
  science: '',
  history: 'history',
  general: '',
};
const LP_STOP = new Set([
  'the',
  'and',
  'for',
  'with',
  'your',
  'from',
  'what',
  'how',
  'into',
  'about',
  'that',
  'this',
  'are',
  'its',
  'our',
  'first',
  'basics',
  'introduction',
  'activity',
  'project',
  'depth',
  'part',
  'using',
  'more',
  'make',
  'build',
  'why',
  'when',
]);
function lpWords(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !LP_STOP.has(w));
}
async function lpFind(k, L) {
  const key = k + '|' + L.t;
  if (key in LP.cache) return LP.cache[key];
  const words = lpWords(L.t);
  let art = null;
  if (words.length) {
    try {
      const s = await wikiApi('en', {
        action: 'query',
        list: 'search',
        srsearch: (L.t + ' ' + (LP_HINT[k] || '')).trim(),
        srlimit: 5,
      });
      const hits = (s.query && s.query.search) || [];
      // Score each result: the article TITLE must share a real word with the lesson; films, albums,
      // songs, novels and TV shows are skipped, so the explanation is about the lesson's topic.
      let best = null,
        bestScore = 0;
      hits.forEach((h, rank) => {
        if (
          /\((film|album|song|band|novel|TV series|video game|book|magazine|EP|musical|play)\)|\b(19|20)\d\d\b.*\(|documentary|podcast|radio (show|program)|television (series|program)|\bTV (series|show)\b|record label|is a company|is an? (American|British|Australian|Canadian|Indian) (company|band|rapper|singer|actor|actress)/i.test(
            h.title + ' ' + stripTags(h.snippet).slice(0, 120),
          ) &&
          !/\b(19|20)\d\d\b/.test(L.t)
        )
          return;
        const t = h.title.toLowerCase(),
          snip = stripTags(h.snippet).toLowerCase();
        const inTitle = words.filter((w) => t.includes(w)).length,
          inSnip = words.filter((w) => snip.includes(w)).length;
        if (!inTitle) return;
        const sc = inTitle * 3 + inSnip - rank * 0.5;
        if (sc > bestScore) {
          bestScore = sc;
          best = h;
        }
      });
      if (best) art = await fetchWikiArticle(best.title, 'en');
    } catch (e) {
      art = null;
    }
  }
  if (art) {
    art.text = art.text.replace(/^=+[^=\n]*=+\s*$/gm, '\n');
    const secs = parseWikiSections(art.text);
    const paras = [];
    let len = 0;
    for (const s of secs) {
      for (const p of s.paras) {
        if (p.length < 60) continue;
        paras.push({ h: paras.length && s.h && !paras.some((x) => x.h === s.h) ? s.h : '', p });
        len += p.length;
        if (len > 2400 || paras.length >= 6) break;
      }
      if (len > 2400 || paras.length >= 6) break;
    }
    const sentences = art.text.replace(/\n+/g, ' ').split(/(?<=[.!?])\s+(?=[A-Z])/);
    let ex = sentences
      .filter(
        (x) =>
          /\b(for example|for instance|e\.g\.|such as|an example|including|is used in|are used in)\b/i.test(
            x,
          ) &&
          x.length > 50 &&
          x.length < 320 &&
          !/[=|{}]/.test(x),
      )
      .slice(0, 2);
    if (!ex.length)
      ex = sentences
        .filter(
          (x) =>
            /\d/.test(x) &&
            x.length > 60 &&
            x.length < 260 &&
            !paras.slice(0, 2).some((p) => p.p.includes(x)),
        )
        .slice(0, 1);
    art = { title: art.title, url: art.url, paras, ex };
  }
  return (LP.cache[key] = art);
}
function lpOwnExample(L) {
  const t = stripHTML(L.b);
  const m = t.match(/[^.]*\b(for example|for instance|e\.g\.|such as|like)\b[^.]*\./i);
  return m ? m[0].trim() : '';
}
async function renderLessonPlus() {
  const box = document.getElementById('lesson-plus');
  if (!box || !LIB[state.topic]) return;
  const k = state.topic,
    idx = state.idx,
    L = LIB[k].L[idx],
    id = ++LP.seq,
    isLang = k === 'languages';
  const aiKey = 'lp_ai|' + k + '|' + L.t + '|' + (TR.lang || 'en');
  let saved = null;
  try {
    saved = localStorage.getItem(aiKey);
  } catch (e) {}
  box.innerHTML = `
    <div class="rounded-2xl border-2 border-indigo-200 bg-white p-5">
      <div class="flex flex-wrap items-center gap-2 mb-3">
        <h3 class="font-extrabold text-slate-900 flex-1">📚 Full explanation &amp; example</h3>
        <button onclick="lpNarrate()" id="lp-speak" class="pbtn">🔊 Narrate</button>
        ${isLang ? '<button onclick="wnOpen()" class="pbtn">📖 Word meaning</button>' : ''}
      </div>
      ${isLang ? '<p class="text-xs text-violet-700 bg-violet-50 border border-violet-200 rounded-lg px-3 py-2 mb-3">🗣️ Tip: double-click any word in this lesson to hear its meaning explained in your own language.</p>' : ''}
      <div id="lp-ai">${saved ? lpAiBlock(saved) : ''}</div>
      <div id="lp-content"><p class="text-sm text-slate-400"><span class="inline-block w-4 h-4 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin align-middle mr-2"></span>Loading a longer explanation…</p></div>
      ${window.ViloxAI && ViloxAI.enabled() && !saved ? `<button onclick="lpAi()" id="lp-ai-btn" class="mt-4 w-full bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold py-2.5 rounded-xl">🤖 Write me a full lesson with worked examples${TR.lang && TR.lang !== 'en' ? ' in my language' : ''}</button>` : ''}
    </div>`;
  const ownEx = L.x && L.x.code ? '' : lpOwnExample(L);
  const art = navigator.onLine ? await lpFind(k, L) : null;
  if (id !== LP.seq) return;
  const c = document.getElementById('lp-content');
  if (!c) return;
  if (!art || !art.paras.length) {
    c.innerHTML = `<p class="text-sm text-slate-600">${navigator.onLine ? 'There is no encyclopedia article that matches this lesson exactly.' : 'Connect to the internet to load the full explanation.'}</p>
      ${ownEx ? `<div class="mt-3 rounded-xl bg-amber-50 border border-amber-200 p-4"><p class="text-[11px] font-bold uppercase tracking-wider text-amber-600 mb-1">✏️ Example</p><p class="text-[15px] text-slate-800">${escHtml(ownEx)}</p></div>` : ''}
      <button onclick="openExplore(${escHtml(JSON.stringify(L.t)).replace(/"/g, '&quot;')})" class="mt-3 pbtn">🔭 Search all world knowledge for “${escHtml(L.t)}”</button>`;
    return;
  }
  const examples = (L.x && L.x.code ? [] : ownEx ? [ownEx] : []).concat(art.ex).slice(0, 2);
  c.innerHTML = `
    <div class="space-y-3 text-[15px] text-slate-700 leading-relaxed">${art.paras.map((x) => `${x.h ? `<h4 class="font-bold text-slate-900 mt-4">${escHtml(x.h)}</h4>` : ''}<p>${escHtml(x.p)}</p>`).join('')}</div>
    ${L.x && L.x.code ? '<p class="mt-4 text-sm text-sky-800 bg-sky-50 border border-sky-200 rounded-xl px-4 py-3">✏️ <b>Example:</b> see the worked example above — try it and change it!</p>' : ''}
    ${examples.length ? `<div class="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-4"><p class="text-[11px] font-bold uppercase tracking-wider text-amber-600 mb-1">✏️ Example${examples.length > 1 ? 's' : ''}</p>${examples.map((e) => `<p class="text-[15px] text-slate-800 mb-1">• ${escHtml(e)}</p>`).join('')}</div>` : ''}
    <p class="text-[11px] text-slate-400 mt-3">Source: Wikipedia, “${escHtml(art.title)}” (CC BY-SA) · <button onclick="openWikiArticle(${escHtml(JSON.stringify(art.title)).replace(/"/g, '&quot;')})" class="underline">read the whole article</button></p>`;
}
function lpNarrate() {
  if (WN.seq && document.getElementById('lp-speak').textContent.includes('Stop')) {
    narrateStop();
    lpSpeakUI(false);
    return;
  }
  const lang = TR.lang && TR.lang !== 'en' ? TR.lang : 'en';
  const g = (id) => {
    const e = document.getElementById(id);
    return e ? e.innerText : '';
  };
  const text = [g('lesson-title'), g('lesson-body'), g('lesson-idea'), g('lp-ai'), g('lp-content')]
    .join('. ')
    .replace(/Source: Wikipedia.*$/m, '')
    .replace(/✏️/g, '');
  const parts = text
    .split(/(?<=[.!?।])\s+/)
    .filter((s) => s.trim().length > 1)
    .map((s) => [s, lang]);
  lpSpeakUI(true);
  narrate(parts.concat([['', lang]]));
  const watch = setInterval(() => {
    if (!speechSynthesis.speaking && !WN.audio) {
      clearInterval(watch);
      lpSpeakUI(false);
    }
  }, 800);
}
function lpSpeakUI(on) {
  const b = document.getElementById('lp-speak');
  if (b) b.textContent = on ? '⏹ Stop' : '🔊 Narrate';
}
function lpAiBlock(md) {
  return `<div class="mb-4 rounded-xl border border-violet-200 bg-violet-50/60 p-4"><p class="text-[11px] font-bold uppercase tracking-wider text-violet-600 mb-2">🤖 Full lesson written by AI</p><div class="text-[15px] text-slate-800 leading-relaxed" data-notr>${aisMd(md)}</div></div>`;
}
async function lpAi() {
  const k = state.topic,
    L = LIB[k].L[state.idx],
    btn = document.getElementById('lp-ai-btn'),
    out = document.getElementById('lp-ai');
  const lang =
    TR.lang && TR.lang !== 'en'
      ? (LANGS.find((l) => l.c === TR.lang) || { n: 'English' }).n.replace(' (original)', '')
      : 'English';
  const aiKey = 'lp_ai|' + k + '|' + L.t + '|' + (TR.lang || 'en');
  btn.disabled = true;
  btn.textContent = '🤖 Writing your lesson…';
  const prompt = `Write a detailed, friendly lesson in ${lang} about "${L.t}" (subject: ${LIB[k].n}). Build on this short lesson: "${stripHTML(L.b)} Key idea: ${L.i}"
Structure: a clear explanation in 3–5 short sections with headings (about 500 words in total); then "Example 1" and "Example 2" — concrete worked examples (for language lessons: example sentences with translations; for maths/science: worked problems; for coding: a short code example); then a real-life connection; then 3 quick check questions with answers at the end. Use simple words.`;
  try {
    const s = ViloxAI.chatStream({
      messages: [{ role: 'user', content: prompt }],
      onText: (t) => {
        out.innerHTML = lpAiBlock(t);
      },
    });
    const res = await s.done;
    if (res.text) {
      try {
        localStorage.setItem(aiKey, res.text);
      } catch (e) {}
      out.innerHTML = lpAiBlock(res.text);
      btn.remove();
    }
  } catch (err) {
    out.innerHTML =
      '<p class="text-sm text-rose-600 mb-3">' + escHtml(ViloxAI.errorText(err)) + '</p>';
    btn.disabled = false;
    btn.textContent = '🤖 Try again';
  }
}
const _renderLessonLP = renderLesson;
renderLesson = function () {
  _renderLessonLP.apply(this, arguments);
  renderLessonPlus();
};
// The Languages subject page gets a "meaning of any word" box at the top.
const _renderTopicLP = renderTopic;
renderTopic = function () {
  _renderTopicLP.apply(this, arguments);
  const host = document.getElementById('topic-lessons');
  if (!host) return;
  document.getElementById('wn-topic-box')?.remove();
  if (state.topic !== 'languages') return;
  const d = document.createElement('div');
  d.id = 'wn-topic-box';
  d.className =
    'mb-5 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white p-4 shadow';
  d.innerHTML = `<p class="font-extrabold">🗣️ Ask the meaning of any word</p><p class="text-xs text-white/85 mb-2">Type a word (in English or your own language). It is explained and read aloud in your own language, with an example.</p>
    <form onsubmit="event.preventDefault();wnOpen(this.w.value)" class="flex gap-2"><input name="w" placeholder="e.g. courage, river, beautiful…" class="flex-1 min-w-0 rounded-xl px-3 py-2 text-sm text-slate-900 outline-none"><button class="bg-white text-violet-700 font-bold text-sm px-4 rounded-xl">Explain 🔊</button></form>`;
  host.parentNode.insertBefore(d, host);
};
