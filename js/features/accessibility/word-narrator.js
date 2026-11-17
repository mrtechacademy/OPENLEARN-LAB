/* ==================== WORD NARRATOR: the meaning of any word, explained and spoken in YOUR language ====================
   Double-click (or select) any word on the site — or type one — and a pop-up shows:
   the word, how it sounds, its meaning translated into your own language, an explanation from the dictionary
   (Wiktionary) and an example sentence — and a voice narrator reads it all aloud in your language. */

const WN = { last: null, busy: false, seq: 0, audio: null };
function wnLang() {
  if (TR.lang && TR.lang !== 'en') return TR.lang;
  let l = null;
  try {
    l = localStorage.getItem('wn_lang');
  } catch (e) {}
  if (l) return l;
  const nav = (navigator.languages || [])
    .map((x) => x.split('-')[0])
    .find((x) => x && x !== 'en' && LANGS.some((L) => L.c === x));
  return nav || 'bn';
}
function wnSetLang(c) {
  try {
    localStorage.setItem('wn_lang', c);
  } catch (e) {}
  if (WN.last) wnLookup(WN.last);
}
const wnLangName = (c) => {
  const L = LANGS.find((x) => x.c === c);
  return L ? L.n.replace(' (original)', '') : c;
};

/* ---------- the narrator voice ---------- */
// Speaks a list of [text, language] parts in order. Uses the device's voices; if the device has no
// voice for a language, an online voice is used so every language can be heard.
function narrate(parts) {
  narrateStop();
  const id = ++WN.seq;
  const queue = parts
    .filter((p) => p && p[0] && String(p[0]).trim())
    .map(([t, l]) => [String(t).replace(/\s+/g, ' ').trim(), l || 'en']);
  const next = () => {
    if (id !== WN.seq || !queue.length) {
      wnSpeakingUI(false);
      return;
    }
    const [text, lang] = queue.shift();
    const v = typeof pickVoice === 'function' ? pickVoice(lang === 'en' ? 'en-US' : lang) : null;
    if (true) {
      // speech-fix.js plays an online voice when the device has none
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'en' ? 'en-US' : lang;
      if (v) u.voice = v;
      u.rate = (store.prefs && store.prefs.rate) || 0.95;
      u.onend = next;
      u.onerror = next;
      speechSynthesis.speak(u);
    } else {
      const chunks = text.match(/.{1,180}(\s|$)/g) || [text];
      const playChunk = () => {
        if (id !== WN.seq) return;
        if (!chunks.length) {
          next();
          return;
        }
        const a = new Audio(
          'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' +
            encodeURIComponent(lang) +
            '&q=' +
            encodeURIComponent(chunks.shift().trim()),
        );
        WN.audio = a;
        a.onended = playChunk;
        a.onerror = () => {
          wnNote('No voice for ' + wnLangName(lang) + ' on this device — showing the text only.');
          next();
        };
        a.play().catch(() => next());
      };
      playChunk();
    }
  };
  if (!('speechSynthesis' in window)) {
    wnNote('This browser cannot speak. Try Chrome or Edge.');
    return;
  }
  speechSynthesis.cancel();
  wnSpeakingUI(true);
  next();
}
function narrateStop() {
  WN.seq++;
  try {
    speechSynthesis.cancel();
  } catch (e) {}
  if (WN.audio) {
    try {
      WN.audio.pause();
    } catch (e) {}
    WN.audio = null;
  }
  wnSpeakingUI(false);
}
function wnSpeakingUI(on) {
  const b = document.getElementById('wn-speak');
  if (b) b.textContent = on ? '⏹ Stop' : '🔊 Narrate';
}
function wnNote(t) {
  const n = document.getElementById('wn-note');
  if (n) n.textContent = t;
}

/* ---------- dictionary + translation ---------- */
async function wnDefine(word) {
  const r = await fetch(
    'https://en.wiktionary.org/api/rest_v1/page/definition/' + encodeURIComponent(word),
  );
  if (!r.ok) return [];
  const d = await r.json(),
    senses = (d && d.en) || [];
  const out = [];
  senses.slice(0, 3).forEach((s) =>
    (s.definitions || []).slice(0, 2).forEach((x) => {
      const def = stripTags(x.definition || '')
        .replace(/\s+/g, ' ')
        .trim();
      if (def && out.length < 3)
        out.push({
          pos: s.partOfSpeech,
          def,
          ex:
            (x.examples || [])
              .map((e) => stripTags(e).replace(/\s+/g, ' ').trim())
              .find((e) => e.length > 8 && e.length < 220) || '',
        });
    }),
  );
  return out;
}
async function wnLookup(raw) {
  const word = String(raw || '')
    .trim()
    .replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}'’-]+$/gu, '')
    .slice(0, 60);
  if (!word) return;
  WN.last = word;
  const id = ++WN.seq,
    lang = wnLang(),
    pop = document.getElementById('wn-pop');
  pop.classList.remove('hidden');
  pop.querySelector('#wn-body').innerHTML =
    '<p class="text-sm text-slate-500 py-6 text-center"><span class="inline-block w-4 h-4 border-2 border-violet-200 border-t-violet-600 rounded-full animate-spin align-middle mr-2"></span>Looking up “' +
    escHtml(word) +
    '”…</p>';
  try {
    // A word in another script (for example Bangla) is first turned into English to find its dictionary entry.
    let en = word;
    if (!/[A-Za-z]/.test(word)) {
      const r = await trRun([word], 'en', 'auto');
      en = (r && r[0] && r[0].text) || word;
    }
    en = en
      .trim()
      .replace(/^(the|a|an|to)\s+/i, '')
      .replace(/[.!?]+$/, '');
    let defs = await wnDefine(en.toLowerCase()).catch(() => []);
    if (!defs.length && en !== en.toLowerCase()) defs = await wnDefine(en).catch(() => []);
    let extra = '';
    if (!defs.length) {
      const s = await libroWiki(en).catch(() => null);
      if (s && s.extract && !/may refer to/i.test(s.extract))
        extra = s.extract
          .split(/(?<=\.)\s/)
          .slice(0, 2)
          .join(' ');
    }
    if (id !== WN.seq && WN.last !== word) return;
    const labels = ['Meaning', 'Explanation', 'Example', 'In your language', 'means'];
    const texts = [
      en,
      ...defs.map((d) => d.def),
      ...defs.map((d) => d.ex).filter(Boolean),
      extra,
      ...labels,
    ].filter(Boolean);
    let tr = {};
    if (lang !== 'en') {
      const res = await trRun(texts, lang, 'en');
      if (res)
        texts.forEach((t, i) => {
          if (res[i] && res[i].text) tr[t] = res[i].text;
        });
    }
    const T = (s) => tr[s] || s;
    WN.data = { word, en, lang, defs, extra, T };
    wnRender();
    // Narrate: the word in English, then its meaning, explanation and example in the learner's language.
    const parts = [
      [en, 'en'],
      [T(en) + '.', lang],
    ];
    if (defs[0]) parts.push([T('Explanation') + ': ' + T(defs[0].def), lang]);
    else if (extra) parts.push([T(extra), lang]);
    const ex = defs.find((d) => d.ex);
    if (ex) {
      parts.push([T('Example') + ':', lang], [ex.ex, 'en'], [T(ex.ex), lang]);
    }
    narrate(parts);
  } catch (e) {
    pop.querySelector('#wn-body').innerHTML =
      '<p class="text-sm text-rose-600 py-4">Could not look up “' +
      escHtml(word) +
      '” — check your internet connection.</p>';
  }
}
function wnRender() {
  const D = WN.data;
  if (!D) return;
  const T = D.T,
    other = D.lang !== 'en';
  const say = (t, l) =>
    `narrate([[${JSON.stringify(String(t)).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')},'${l}']])`;
  document.getElementById('wn-body').innerHTML = `
    <div class="flex items-start gap-3">
      <div class="flex-1 min-w-0">
        <div class="text-2xl font-extrabold text-slate-900 break-words" data-notr>${escHtml(D.en)} <button onclick="${say(D.en, 'en')}" class="text-base align-middle" title="Hear it in English">🔊</button></div>
        ${D.word !== D.en ? `<div class="text-xs text-slate-400" data-notr>you looked up: ${escHtml(D.word)}</div>` : ''}
        ${other ? `<div class="mt-2 rounded-xl bg-violet-50 border border-violet-200 px-3 py-2"><div class="text-[11px] font-bold uppercase tracking-wider text-violet-500" data-notr>${escHtml(T('In your language'))} · ${escHtml(wnLangName(D.lang))}</div><div class="text-xl font-extrabold text-violet-900" data-notr>${escHtml(T(D.en))} <button onclick="${say(T(D.en), D.lang)}" class="text-base align-middle">🔊</button></div></div>` : ''}
      </div>
    </div>
    ${
      D.defs.length
        ? `<p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-4 mb-1" data-notr>${escHtml(T('Explanation'))}</p>
      <ol class="space-y-2 list-decimal ml-5">${D.defs
        .map(
          (
            d,
          ) => `<li class="text-sm"><span class="text-[11px] font-bold text-slate-400">${escHtml(d.pos || '')}</span>
        <div class="text-slate-900 font-medium" data-notr>${escHtml(T(d.def))}</div>${other ? `<div class="text-xs text-slate-500" data-notr>${escHtml(d.def)}</div>` : ''}</li>`,
        )
        .join('')}</ol>`
        : D.extra
          ? `<p class="text-sm text-slate-800 mt-4" data-notr>${escHtml(T(D.extra))}</p>`
          : '<p class="text-sm text-slate-500 mt-4">No dictionary entry found for this word.</p>'
    }
    ${D.defs
      .filter((d) => d.ex)
      .slice(0, 2)
      .map(
        (
          d,
        ) => `<div class="mt-3 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2"><div class="text-[11px] font-bold uppercase tracking-wider text-amber-600" data-notr>✏️ ${escHtml(T('Example'))}</div>
      <div class="text-sm text-slate-900 italic" data-notr>“${escHtml(d.ex)}” <button onclick="${say(d.ex, 'en')}">🔊</button></div>${other ? `<div class="text-sm text-slate-700" data-notr>${escHtml(T(d.ex))} <button onclick="${say(T(d.ex), D.lang)}">🔊</button></div>` : ''}</div>`,
      )
      .join('')}
    ${window.ViloxAI && ViloxAI.enabled() ? `<button onclick="wnClose();openAIStudio({fresh:true,mode:'language',ask:'Explain the English word &quot;${escHtml(D.en.replace(/"/g, ''))}&quot; to me in ${escHtml(wnLangName(D.lang))}: its meaning, how to pronounce it, 3 example sentences with translations, and similar words.'})" class="mt-3 w-full bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold py-2 rounded-xl">🤖 Explain this word more with AI</button>` : ''}`;
}
function wnOpen(word) {
  const pop = document.getElementById('wn-pop');
  pop.classList.remove('hidden');
  const sel = document.getElementById('wn-lang');
  sel.innerHTML = LANGS.filter((l) => l.c !== 'en')
    .map(
      (l) =>
        `<option value="${l.c}" ${l.c === wnLang() ? 'selected' : ''}>${escHtml(l.n.replace(' (original)', ''))}${l.nat && l.nat !== l.n ? ' · ' + escHtml(l.nat) : ''}</option>`,
    )
    .join('');
  sel.disabled = TR.lang && TR.lang !== 'en';
  if (word) {
    document.getElementById('wn-input').value = word;
    wnLookup(word);
  } else if (!WN.data)
    document.getElementById('wn-body').innerHTML =
      '<p class="text-sm text-slate-500 py-4">Type a word above, or double-click any word on the site. You will see and hear its meaning in your own language.</p>';
}
function wnClose() {
  narrateStop();
  document.getElementById('wn-pop').classList.add('hidden');
}

/* ---------- triggers: double-click a word, or select a few words ---------- */
function wnIgnore(t) {
  return (
    !t ||
    t.closest(
      'input,textarea,select,[contenteditable],#gl-code,iframe,#wn-pop,#keyboard,canvas,button',
    )
  );
}
document.addEventListener('dblclick', (e) => {
  if (wnIgnore(e.target)) return;
  const s = (window.getSelection() || '').toString().trim();
  if (s && s.length < 60 && !/\s{2,}/.test(s)) wnOpen(s.split(/\s+/)[0]);
});
let wnSelTimer = null;
document.addEventListener('selectionchange', () => {
  clearTimeout(wnSelTimer);
  wnSelTimer = setTimeout(() => {
    const btn = document.getElementById('wn-fab'),
      sel = window.getSelection(),
      s = sel ? sel.toString().trim() : '';
    if (
      !s ||
      s.length > 60 ||
      s.split(/\s+/).length > 4 ||
      !sel.rangeCount ||
      wnIgnore(sel.anchorNode && sel.anchorNode.parentElement)
    ) {
      btn.classList.add('hidden');
      return;
    }
    const r = sel.getRangeAt(0).getBoundingClientRect();
    if (!r.width) {
      btn.classList.add('hidden');
      return;
    }
    btn.style.left = Math.max(8, Math.min(innerWidth - 150, r.left + r.width / 2 - 60)) + 'px';
    btn.style.top = Math.max(60, r.top - 42) + 'px';
    btn.dataset.word = s;
    btn.classList.remove('hidden');
  }, 250);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') wnClose();
});
GUIDE.splice(GUIDE.findIndex((g) => g.id === 'lesson') + 1, 0, {
  id: 'wordnarrator',
  icon: '🗣️',
  title: 'Word meanings with a voice narrator',
  open: 'wnOpen()',
  what: 'Ask the meaning of any word and hear it explained in your own language. The narrator says the English word, then its meaning, explanation and an example — all in your language. Works on every screen, and is built into the Languages subject.',
  steps: [
    'Double-click any word on the site — or select a few words and tap 📖 Meaning.',
    'Or tap 📖 in the top bar (or "Ask the meaning of a word" in the Languages subject) and type any word — even a word in your own language.',
    'The pop-up shows the meaning in your language, the dictionary explanation and an example sentence, each with 🔊.',
    '🔊 Narrate reads everything aloud; ⏹ stops it.',
    'If the site is in English, choose your own language in the pop-up — it is remembered.',
  ],
  example:
    'Double-click "photosynthesis" → "সালোকসংশ্লেষণ" in Bangla, the explanation in Bangla and an example sentence — read aloud.',
});
