/* ==================== VIDEO ZONE RENDERING ==================== */
function openGameBuilderAI() {
  let project = null;
  try {
    project = JSON.parse(localStorage.getItem('olab_game_builder_ai_context') || 'null');
  } catch (e) {}
  const text = project
    ? `Current Game Builder draft. Review it as code context.\n\nHTML:\n${String(project.html || '').slice(0, 6000)}\n\nCSS:\n${String(project.css || '').slice(0, 6000)}\n\nJavaScript:\n${String(project.js || '').slice(0, 9000)}`
    : 'The learner is creating a browser game in the Game Builder. Help them plan and build it step by step.';
  openAIStudio({
    fresh: true,
    mode: 'code',
    context: { title: 'Game Builder project', text },
    ask: 'I am making a browser game. Look at my current project and suggest three useful improvements. Ask me which one I want before rewriting code.',
  });
}
function openVideo(url) {
  window.open(url, '_blank', 'noopener');
}
function openVideosFor(topicKey) {
  showScreen('videos');
  setTimeout(() => {
    const el = document.getElementById('vid-sec-' + topicKey);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}
function renderVideos() {
  const totalCh =
    VIDEO_LIB.featured.length + Object.values(VIDEO_LIB.channels).reduce((s, l) => s + l.length, 0);
  document.getElementById('video-count').textContent = totalCh + ' creator listings';
  document.getElementById('video-featured').innerHTML = VIDEO_LIB.featured
    .map(
      (f) => `
    <div data-video-card data-search="${escHtml([f.t, f.ch, f.tag, f.d, f.alias || ''].join(' '))}" class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${f.grad} flex items-center justify-center text-2xl shrink-0">${f.e}</div>
        <div><div class="font-extrabold text-slate-900 leading-tight">${f.t}</div><div class="text-[11px] text-slate-400">${f.ch} · ${f.tag}</div></div>
      </div>
      <p class="text-xs text-slate-500 mt-3 leading-relaxed">${f.d}</p>
      <div class="flex gap-2 mt-4">
        <button onclick="openVideo('${f.u}')" class="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs py-2.5 rounded-xl transition">${f.btn}</button>
        <button onclick="openVideo('${f.u2}')" class="flex-1 bg-white border border-slate-200 hover:border-slate-300 text-slate-600 font-bold text-xs py-2.5 rounded-xl transition">${f.btn2}</button>
      </div>
    </div>`,
    )
    .join('');
  document.getElementById('video-channels').innerHTML = Object.entries(VIDEO_LIB.channels)
    .map(
      ([cat, list]) => `
    <div class="mb-5">
      <p class="text-xs font-bold text-slate-500 mb-2">${cat} <span class="text-slate-300 font-normal">(${list.length})</span></p>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        ${list
          .map(
            (c) => `
        <button data-video-card data-search="${escHtml([c.t, c.d, cat].join(' '))}" onclick="openVideo('${c.u}')" class="text-left bg-white rounded-2xl border border-slate-200 p-4 hover:border-rose-300 hover:shadow-md transition shadow-sm">
          <div class="text-2xl">${c.e}</div>
          <div class="font-bold text-sm text-slate-800 mt-1.5">${c.t}</div>
          <div class="text-[11px] text-slate-400 mt-1">${c.d}</div>
        </button>`,
          )
          .join('')}
      </div>
    </div>`,
    )
    .join('');
  document.getElementById('video-topics').innerHTML = TOPIC_KEYS.filter((k) => VIDEO_LIB.topics[k]?.length).map((k) => {
    const T = LIB[k],
      vids = VIDEO_LIB.topics[k] || [];
    return `<div id="vid-sec-${k}" class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm scroll-mt-16">
      <div class="flex items-center gap-2 mb-3"><span class="text-xl">${topicIcon(k, 'sm')}</span><h4 class="font-bold text-slate-800">${T.n}</h4></div>
      <div class="flex flex-wrap gap-2">
        ${vids.map((v) => `<button data-video-card data-search="${escHtml([v.t, T.n].join(' '))}" onclick="openVideo('${v.u}')" class="pbtn">${v.e} ${v.t} ↗</button>`).join('')}
      </div>
    </div>`;
  }).join('');
  refreshIcons();
}

/* ==================== CODING ACADEMY LINK ==================== */
function openAcademy() {
  window.location.href = 'academy.html';
}
const ACADEMY_KEYS = [
  'inclusive_code_saved_code',
  'inclusive_code_saved_lesson',
  'inclusive_code_saved_mode',
  'inclusive_code_saved_lang',
  'inclusive_code_course_v1',
];

/* ==================== BUILT-IN TRANSLATOR (whole site) ==================== */
const LANGS = [
  { c: 'af', f: '🇿🇦', n: 'Afrikaans' },
  { c: 'sq', f: '🇦🇱', n: 'Albanian', nat: 'Shqip' },
  { c: 'am', f: '🇪🇹', n: 'Amharic', nat: 'አማርኛ' },
  { c: 'ar', f: '🇸🇦', n: 'Arabic', nat: 'العربية' },
  { c: 'hy', f: '🇦🇲', n: 'Armenian', nat: 'Հայերեն' },
  { c: 'az', f: '🇦🇿', n: 'Azerbaijani' },
  { c: 'eu', f: '🇪🇸', n: 'Basque' },
  { c: 'be', f: '🇧🇾', n: 'Belarusian' },
  { c: 'bn', f: '🇧🇩', n: 'Bangla', nat: 'বাংলা' },
  { c: 'bs', f: '🇧🇦', n: 'Bosnian' },
  { c: 'bg', f: '🇧🇬', n: 'Bulgarian', nat: 'Български' },
  { c: 'ca', f: '🇪🇸', n: 'Catalan' },
  { c: 'ceb', f: '🇵🇭', n: 'Cebuano' },
  { c: 'ny', f: '🇲🇼', n: 'Chichewa' },
  { c: 'zh-CN', f: '🇨🇳', n: 'Chinese (Simplified)', nat: '简体中文' },
  { c: 'zh-TW', f: '🇹🇼', n: 'Chinese (Traditional)', nat: '繁體中文' },
  { c: 'co', f: '🇫🇷', n: 'Corsican' },
  { c: 'hr', f: '🇭🇷', n: 'Croatian' },
  { c: 'cs', f: '🇨🇿', n: 'Czech', nat: 'Čeština' },
  { c: 'da', f: '🇩🇰', n: 'Danish', nat: 'Dansk' },
  { c: 'nl', f: '🇳🇱', n: 'Dutch', nat: 'Nederlands' },
  { c: 'en', f: '🇬🇧', n: 'English (original)' },
  { c: 'eo', f: '🌍', n: 'Esperanto' },
  { c: 'et', f: '🇪🇪', n: 'Estonian' },
  { c: 'tl', f: '🇵🇭', n: 'Filipino' },
  { c: 'fi', f: '🇫🇮', n: 'Finnish', nat: 'Suomi' },
  { c: 'fr', f: '🇫🇷', n: 'French', nat: 'Français' },
  { c: 'fy', f: '🇳🇱', n: 'Frisian' },
  { c: 'gl', f: '🇪🇸', n: 'Galician' },
  { c: 'ka', f: '🇬🇪', n: 'Georgian' },
  { c: 'de', f: '🇩🇪', n: 'German', nat: 'Deutsch' },
  { c: 'el', f: '🇬🇷', n: 'Greek', nat: 'Ελληνικά' },
  { c: 'gu', f: '🇮🇳', n: 'Gujarati' },
  { c: 'ht', f: '🇭🇹', n: 'Haitian Creole' },
  { c: 'ha', f: '🇳🇬', n: 'Hausa' },
  { c: 'haw', f: '🌺', n: 'Hawaiian' },
  { c: 'he', f: '🇮🇱', n: 'Hebrew', nat: 'עברית' },
  { c: 'hi', f: '🇮🇳', n: 'Hindi', nat: 'हिन्दी' },
  { c: 'hmn', f: '🌍', n: 'Hmong' },
  { c: 'hu', f: '🇭🇺', n: 'Hungarian', nat: 'Magyar' },
  { c: 'is', f: '🇮🇸', n: 'Icelandic' },
  { c: 'ig', f: '🇳🇬', n: 'Igbo' },
  { c: 'id', f: '🇮🇩', n: 'Indonesian', nat: 'Bahasa Indonesia' },
  { c: 'ga', f: '🇮🇪', n: 'Irish' },
  { c: 'it', f: '🇮🇹', n: 'Italian', nat: 'Italiano' },
  { c: 'ja', f: '🇯🇵', n: 'Japanese', nat: '日本語' },
  { c: 'jv', f: '🇮🇩', n: 'Javanese' },
  { c: 'kn', f: '🇮🇳', n: 'Kannada' },
  { c: 'kk', f: '🇰🇿', n: 'Kazakh' },
  { c: 'km', f: '🇰🇭', n: 'Khmer' },
  { c: 'rw', f: '🇷🇼', n: 'Kinyarwanda' },
  { c: 'ko', f: '🇰🇷', n: 'Korean', nat: '한국어' },
  { c: 'ku', f: '🌍', n: 'Kurdish' },
  { c: 'ky', f: '🇰🇬', n: 'Kyrgyz' },
  { c: 'lo', f: '🇱🇦', n: 'Lao' },
  { c: 'la', f: '🏛️', n: 'Latin', nat: 'Latina' },
  { c: 'lv', f: '🇱🇻', n: 'Latvian' },
  { c: 'lt', f: '🇱🇹', n: 'Lithuanian' },
  { c: 'lb', f: '🇱🇺', n: 'Luxembourgish' },
  { c: 'mk', f: '🇲🇰', n: 'Macedonian' },
  { c: 'mg', f: '🇲🇬', n: 'Malagasy' },
  { c: 'ms', f: '🇲🇾', n: 'Malay' },
  { c: 'ml', f: '🇮🇳', n: 'Malayalam' },
  { c: 'mt', f: '🇲🇹', n: 'Maltese' },
  { c: 'mi', f: '🇳🇿', n: 'Maori' },
  { c: 'mr', f: '🇮🇳', n: 'Marathi' },
  { c: 'mn', f: '🇲🇳', n: 'Mongolian' },
  { c: 'my', f: '🇲🇲', n: 'Myanmar (Burmese)' },
  { c: 'ne', f: '🇳🇵', n: 'Nepali' },
  { c: 'no', f: '🇳🇴', n: 'Norwegian', nat: 'Norsk' },
  { c: 'or', f: '🇮🇳', n: 'Odia' },
  { c: 'ps', f: '🇦🇫', n: 'Pashto' },
  { c: 'fa', f: '🇮🇷', n: 'Persian', nat: 'فارسی' },
  { c: 'pl', f: '🇵🇱', n: 'Polish', nat: 'Polski' },
  { c: 'pt', f: '🇵🇹', n: 'Portuguese', nat: 'Português' },
  { c: 'pa', f: '🇮🇳', n: 'Punjabi' },
  { c: 'ro', f: '🇷🇴', n: 'Romanian', nat: 'Română' },
  { c: 'ru', f: '🇷🇺', n: 'Russian', nat: 'Русский' },
  { c: 'sm', f: '🇼🇸', n: 'Samoan' },
  { c: 'gd', f: '🏴', n: 'Scots Gaelic' },
  { c: 'sr', f: '🇷🇸', n: 'Serbian' },
  { c: 'st', f: '🇱🇸', n: 'Sesotho' },
  { c: 'sn', f: '🇿🇼', n: 'Shona' },
  { c: 'sd', f: '🇵🇰', n: 'Sindhi' },
  { c: 'si', f: '🇱🇰', n: 'Sinhala' },
  { c: 'sk', f: '🇸🇰', n: 'Slovak' },
  { c: 'sl', f: '🇸🇮', n: 'Slovenian' },
  { c: 'so', f: '🇸🇴', n: 'Somali' },
  { c: 'es', f: '🇪🇸', n: 'Spanish', nat: 'Español' },
  { c: 'su', f: '🇮🇩', n: 'Sundanese' },
  { c: 'sw', f: '🇰🇪', n: 'Swahili' },
  { c: 'sv', f: '🇸🇪', n: 'Swedish', nat: 'Svenska' },
  { c: 'tg', f: '🇹🇯', n: 'Tajik' },
  { c: 'ta', f: '🇮🇳', n: 'Tamil', nat: 'தமிழ்' },
  { c: 'tt', f: '🌍', n: 'Tatar' },
  { c: 'te', f: '🇮🇳', n: 'Telugu' },
  { c: 'th', f: '🇹🇭', n: 'Thai', nat: 'ไทย' },
  { c: 'tr', f: '🇹🇷', n: 'Turkish', nat: 'Türkçe' },
  { c: 'tk', f: '🇹🇲', n: 'Turkmen' },
  { c: 'uk', f: '🇺🇦', n: 'Ukrainian', nat: 'Українська' },
  { c: 'ur', f: '🇵🇰', n: 'Urdu', nat: 'اردو' },
  { c: 'ug', f: '🌍', n: 'Uyghur' },
  { c: 'uz', f: '🇺🇿', n: 'Uzbek' },
  { c: 'vi', f: '🇻🇳', n: 'Vietnamese', nat: 'Tiếng Việt' },
  { c: 'cy', f: '🏴', n: 'Welsh' },
  { c: 'xh', f: '🇿🇦', n: 'Xhosa' },
  { c: 'yi', f: '✡️', n: 'Yiddish' },
  { c: 'yo', f: '🇳🇬', n: 'Yoruba' },
  { c: 'zu', f: '🇿🇦', n: 'Zulu', nat: 'isiZulu' },
];
const TR = {
  lang: (function () {
    try {
      return localStorage.getItem('mugdho_lang') || 'en';
    } catch (e) {
      return 'en';
    }
  })(),
  cache: (function () {
    try {
      return JSON.parse(localStorage.getItem('mugdho_tr')) || {};
    } catch (e) {
      return {};
    }
  })(),
  pending: new Map(),
};
let trBusy = false,
  trQueued = false;
const TR_ORIG = new Map(),
  TR_ORIG_PH = new Map(); // translated node → original English
let TR_DONE = new WeakMap(),
  TR_DONE_PH = new WeakMap(); // node → the translation we wrote (skip next pass)
function restoreOriginalText() {
  TR_DONE = new WeakMap();
  TR_DONE_PH = new WeakMap();
  TR_ORIG.forEach((v, n) => {
    if (n.isConnected) n.nodeValue = v;
  });
  TR_ORIG_PH.forEach((v, el) => {
    if (el.isConnected) el.setAttribute('placeholder', v);
  });
  TR_ORIG.clear();
  TR_ORIG_PH.clear();
}
function trKey(t) {
  return TR.lang + '||' + t;
}
// Only English-looking text is worth sending: skips numbers, emoji and text already in the target script.
function trNeeds(t) {
  return !!t && /[A-Za-z]{2,}/.test(t);
}

// Save the cache at most once a second (rewriting it after every string froze big pages).
let trSaveTimer = null;
function trSaveCache() {
  clearTimeout(trSaveTimer);
  trSaveTimer = setTimeout(() => {
    let keys = Object.keys(TR.cache);
    if (keys.length > 6000) keys.slice(0, keys.length - 4000).forEach((k) => delete TR.cache[k]);
    try {
      localStorage.setItem('mugdho_tr', JSON.stringify(TR.cache));
    } catch (e) {
      // storage full: keep the newest half
      keys = Object.keys(TR.cache);
      keys.slice(0, keys.length >> 1).forEach((k) => delete TR.cache[k]);
      try {
        localStorage.setItem('mugdho_tr', JSON.stringify(TR.cache));
      } catch (e2) {}
    }
  }, 1000);
}

/* Translation providers, tried in order. A provider that fails or rate-limits us is
   rested for a few minutes, so one blocked service never breaks the whole site. */
const TR_REST = {}; // provider name → time until which it is skipped
const TR_BATCH_LIMIT = 3500;
const TR_BATCH_COUNT = 25;
const trSignal = () => AbortSignal.timeout(8000);
function trRetryProviders() {
  Object.keys(TR_REST).forEach((provider) => delete TR_REST[provider]);
}
const trResting = (p) => (TR_REST[p] || 0) > Date.now();
const trRest = (p, ms) => {
  TR_REST[p] = Date.now() + ms;
};
const TR_PROVIDERS = [
  {
    name: 'google-batch',
    max: 40,
    chars: 4000,
    // Many texts per request (repeated q fields), one translation returned per text — exact batching.
    async run(texts, lang, from) {
      const body = new URLSearchParams();
      texts.forEach((t) => body.append('q', t));
      const r = await fetch(
        'https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=' +
          encodeURIComponent(from || 'en') +
          '&tl=' +
          encodeURIComponent(lang),
        { method: 'POST', body, signal: trSignal() },
      );
      if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status });
      const d = await r.json();
      const arr = Array.isArray(d) ? d : [d];
      if (arr.length !== texts.length) throw new Error('count mismatch');
      return arr.map((x) => (Array.isArray(x) ? { text: x[0], detected: x[1] } : { text: x }));
    },
  },
  {
    name: 'google-single',
    max: 1,
    chars: 4000,
    async run(texts, lang, from) {
      const r = await fetch(
        'https://translate.googleapis.com/translate_a/single?client=gtx&sl=' +
          encodeURIComponent(from || 'en') +
          '&tl=' +
          encodeURIComponent(lang) +
          '&dt=t&q=' +
          encodeURIComponent(texts[0]),
        { signal: trSignal() },
      );
      if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status });
      const d = await r.json();
      return [
        {
          text: Array.isArray(d?.[0]) ? d[0].map((s) => s?.[0] || '').join('') : '',
          detected: d && d[2],
        },
      ];
    },
  },
  {
    name: 'mymemory',
    max: 1,
    chars: 450,
    async run(texts, lang, from) {
      if (!from || from === 'auto' || new TextEncoder().encode(texts[0]).length > 500) return null;
      const r = await fetch(
        'https://api.mymemory.translated.net/get?q=' +
          encodeURIComponent(texts[0]) +
          '&langpair=' +
          encodeURIComponent(from + '|' + lang),
        { signal: trSignal() },
      );
      if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status });
      const d = await r.json();
      if (d.quotaFinished || d.responseStatus >= 400)
        throw Object.assign(new Error('quota'), { status: 429 });
      return [{ text: d.responseData?.translatedText }];
    },
  },
];
let trProviderUsed = '';
// Translate a group of texts with the first provider that works; returns [{text, detected}] or null.
async function trRun(texts, lang, from) {
  for (const p of TR_PROVIDERS) {
    if (trResting(p.name) || texts.length > p.max || texts.some((t) => t.length > p.chars))
      continue;
    try {
      const res = await p.run(texts, lang, from);
      if (!res) continue;
      if (res.length !== texts.length || res.some((item) => typeof item?.text !== 'string' || !item.text.trim())) {
        throw new Error('Incomplete translation');
      }
      trProviderUsed = p.name;
      return res;
    } catch (e) {
      trRest(p.name, e.status === 429 ? 10 * 60000 : 60000);
    }
  }
  // Large groups the batch provider couldn't take: fall back to one at a time (capped).
  if (texts.length > 1) {
    const out = [];
    for (let i = 0; i < texts.length; i += 2) {
      const pair = await Promise.all(texts.slice(i, i + 2).map((t) => trRun([t], lang, from)));
      if (pair.some((one) => !one)) return null;
      out.push(...pair.map((one) => one[0]));
    }
    return out;
  }
  return null;
}
async function trFetch(text, lang, from) {
  const r = await trRun([text], lang, from);
  return r ? r[0] : null;
}

function trBatches(texts) {
  const batches = [];
  let current = [], length = 0;
  for (const text of texts) {
    if (current.length && (length + text.length > TR_BATCH_LIMIT || current.length >= TR_BATCH_COUNT)) {
      batches.push(current);
      current = [];
      length = 0;
    }
    current.push(text);
    length += text.length;
  }
  if (current.length) batches.push(current);
  return batches;
}

function trSplitLongText(text) {
  const chunks = [];
  while (text.length > TR_BATCH_LIMIT) {
    const head = text.slice(0, TR_BATCH_LIMIT);
    const breakAt = Math.max(head.lastIndexOf(' '), head.lastIndexOf('\t'));
    let end = breakAt > TR_BATCH_LIMIT / 2 ? breakAt : TR_BATCH_LIMIT;
    if (/[\uD800-\uDBFF]/.test(text[end - 1])) end--;
    chunks.push(text.slice(0, end));
    text = text.slice(end);
  }
  if (text) chunks.push(text);
  return chunks;
}

// Translate many strings with small batches and reuse completed translations.
async function translateMany(texts, onFailure) {
  const lang = TR.lang,
    out = {};
  const todo = [];
  texts.forEach((t) => {
    if (!trNeeds(t)) {
      out[t] = t;
      return;
    }
    const c = TR.cache[lang + '||' + t];
    if (c != null) out[t] = c;
    else if (!todo.includes(t)) todo.push(t);
  });
  const batches = trBatches(todo);
  const runBatch = async (b) => {
    const res = await trRunBatch(b, lang);
    if (res)
      b.forEach((t, i) => {
        const v = (res[i] && res[i].text) || t;
        out[t] = v;
        TR.cache[lang + '||' + t] = v;
      });
    else {
      onFailure?.();
      b.forEach((t) => {
        out[t] = t;
      });
    }
  };
  for (let i = 0; i < batches.length; i += 2)
    await Promise.all(batches.slice(i, i + 2).map(runBatch));
  if (todo.length) trSaveCache();
  return out;
}
async function trRunBatch(batch, lang) {
  if (batch.length !== 1 || batch[0].length <= TR_BATCH_LIMIT) return trRun(batch, lang, 'en');
  const parts = [];
  for (const chunk of trSplitLongText(batch[0])) {
    const result = await trFetch(chunk, lang, 'en');
    if (!result) return null;
    parts.push(result.text);
  }
  return [{ text: parts.join(' ') }];
}
async function translateText(text) {
  if (TR.lang === 'en' || !text || !text.trim()) return text;
  return (await translateMany([text]))[text];
}
function visibleRoot() {
  const el = Object.values(SCREENS)
    .map((id) => document.getElementById(id))
    .find((e) => e && !e.classList.contains('hidden'));
  return el || document.body;
}
async function translateDOM(root, silent) {
  if (TR.lang === 'en') return;
  if (trBusy) {
    trQueued = true;
    return;
  }
  trBusy = true;
  const lang = TR.lang;
  let incomplete = false;
  let textsWereRequested = false;
  try {
    root = root || visibleRoot();
    const nodes = [],
      inputs = [];
    const roots = Array.isArray(root) ? root : [root];
    const filter = {
      acceptNode(n) {
        if (!n.nodeValue || !trNeeds(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        // Already translated by us and unchanged since — never send our own output back for translation.
        if (TR_DONE.get(n) === n.nodeValue) return NodeFilter.FILTER_REJECT;
        const p = n.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest('script,style,noscript,template,[data-notr],pre,code'))
          return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    };
    for (const section of roots) {
      const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT, filter);
      while (walker.nextNode()) nodes.push(walker.currentNode);
      section.querySelectorAll('input[placeholder],textarea[placeholder]').forEach((el) => {
        if (!el.closest('[data-notr]') && TR_DONE_PH.get(el) !== el.getAttribute('placeholder'))
          inputs.push(el);
      });
    }
    const seen = new Set(),
      texts = [];
    nodes.forEach((n) => {
      const t = n.nodeValue.trim();
      if (t && !seen.has(t)) {
        seen.add(t);
        texts.push(t);
      }
    });
    inputs.forEach((el) => {
      const t = el.getAttribute('placeholder');
      if (trNeeds(t) && !seen.has(t)) {
        seen.add(t);
        texts.push(t);
      }
    });
    if (!texts.length) return;
    textsWereRequested = true;
    if (!silent) showTrStatus();
    const map = await translateMany(texts, () => { incomplete = true; });
    if (TR.lang !== lang) return;
    // Remember each original before replacing it, so switching language (or back to English) can restore it.
    nodes.forEach((n) => {
      const o = n.nodeValue.trim();
      const t = map[o];
      if (t && t !== o) {
        if (!TR_ORIG.has(n)) TR_ORIG.set(n, n.nodeValue);
        n.nodeValue = n.nodeValue.replace(o, t);
        TR_DONE.set(n, n.nodeValue);
      }
    });
    inputs.forEach((el) => {
      const o = el.getAttribute('placeholder');
      const t = map[o];
      if (t && t !== o) {
        if (!TR_ORIG_PH.has(el)) TR_ORIG_PH.set(el, o);
        el.setAttribute('placeholder', t);
        TR_DONE_PH.set(el, t);
      }
    });
  } catch {
    incomplete = true;
  } finally {
    trBusy = false;
    if (!silent && textsWereRequested) {
      if (incomplete && TR.lang === lang) toastTr('Some text couldn’t be translated. Try selecting the language again.');
      else hideTrStatus();
    }
    if (trQueued) {
      trQueued = false;
      setTimeout(() => translateDOM(visibleRoot()), 300);
    }
  }
}
let trMoTimer = null;
const trMo = new MutationObserver((changes) => {
  if (TR.lang === 'en' || !changes.some(({target, type}) => {
    if (type === 'characterData' && TR_DONE.get(target) === target.nodeValue) return false;
    const element = type === 'characterData' ? target.parentElement : target;
    return element && !element.closest('[data-notr], #tr-status, script, style, noscript, template');
  })) return;
  if (trBusy) {
    trQueued = true;
    return;
  } // content added mid-translation gets its own pass afterwards
  clearTimeout(trMoTimer);
  trMoTimer = setTimeout(() => translateDOM(visibleRoot()), 400);
});
function showTrStatus(txt) {
  document.getElementById('tr-status-text').textContent =
    txt || 'Translating to ' + (LANGS.find((l) => l.c === TR.lang) || { n: '' }).n + '…';
  document.getElementById('tr-status').classList.remove('hidden');
}
function hideTrStatus() {
  document.getElementById('tr-status').classList.add('hidden');
}
function toastTr(msg) {
  document.getElementById('tr-status-text').textContent = msg;
  document.getElementById('tr-status').classList.remove('hidden');
  setTimeout(() => {
    if (!trBusy) hideTrStatus();
  }, 3500);
}
function updateLangPill() {
  const code = (TR.lang || 'en').split('-')[0];
  const pill = document.getElementById('lang-pill');
  if (pill) pill.textContent = code.toUpperCase();
  const cur = document.getElementById('lang-cur');
  if (cur) cur.textContent = (LANGS.find((l) => l.c === TR.lang) || { n: 'English' }).n;
}
function openLangModal() {
  document.getElementById('lang-modal').classList.remove('hidden');
  renderLangList();
  if (!document.getElementById('keyboard').classList.contains('hidden'))
    kb.target = document.getElementById('lang-search');
  updateKbTargetName();
}
function closeLangModal() {
  document.getElementById('lang-modal').classList.add('hidden');
}
function renderLangList() {
  const q = (document.getElementById('lang-search').value || '').toLowerCase();
  const list = LANGS.filter(
    (l) =>
      !q ||
      l.n.toLowerCase().includes(q) ||
      (l.nat || '').toLowerCase().includes(q) ||
      l.c.toLowerCase().includes(q),
  );
  document.getElementById('lang-list').innerHTML = list.length
    ? list
        .map(
          (l) => `
    <button onclick="setSiteLang('${l.c}')" class="langbtn ${l.c === TR.lang ? 'langsel' : ''}">
      <span class="text-xl">${l.f}</span>
      <span class="text-[11px] font-bold leading-tight text-center">${l.n}</span>
      ${l.nat ? `<span class="text-[10px] text-slate-400 leading-tight text-center">${l.nat}</span>` : ''}
      ${l.c === TR.lang ? '<span class="text-[9px] text-emerald-600 font-bold">✓ current</span>' : ''}
    </button>`,
        )
        .join('')
    : '<p class="text-sm text-slate-400 text-center py-4 col-span-4">No language found.</p>';
  updateLangPill();
}
function rerenderCurrent() {
  const name = Object.keys(SCREENS).find(
    (n) => !document.getElementById(SCREENS[n]).classList.contains('hidden'),
  );
  if (!name) return;
  if (name === 'library') renderHome();
  else if (name === 'topic') renderTopic();
  else if (name === 'lesson') renderLesson();
  else if (name === 'reading') renderReading();
  else if (name === 'videos') renderVideos();
  else if (name === 'settings') renderSettings();
  else if (name === 'quiz') renderQuizHome();
  else if (name === 'explore') renderExplore();
  else if (name === 'translate') renderTranslator();
}
function setSiteLang(code) {
  if (!LANGS.some((language) => language.c === code)) return;
  if (code === TR.lang) trRetryProviders();
  TR.lang = code;
  try {
    localStorage.setItem('mugdho_lang', code);
  } catch (e) {}
  closeLangModal();
  updateLangPill();
  restoreOriginalText(); // always translate from the English original, never from another translation
  rerenderCurrent();
  if (code !== 'en') translateDOM(visibleRoot());
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLangModal();
});

/* ==================== ON-SCREEN KEYBOARD ==================== */
const kb = { caps: false, target: null };
function kbTargetEl() {
  return kb.target || document.getElementById('lib-search');
}
function toggleKeyboard() {
  const k = document.getElementById('keyboard');
  const opening = k.classList.contains('hidden');
  k.classList.toggle('hidden');
  if (opening) {
    if (!kb.target) {
      if (!document.getElementById('lang-modal').classList.contains('hidden'))
        kb.target = document.getElementById('lang-search');
      else if (!document.getElementById('chat-panel').classList.contains('hidden'))
        kb.target = document.getElementById('chat-input');
      else kb.target = document.getElementById('lib-search');
    }
    renderKeys();
    updateKbTargetName();
  }
}
function kbAfterInput(el) {
  if (!el) return;
  if (el.id === 'lib-search') renderHome();
  if (el.id === 'lang-search') renderLangList();
  if (el.id === 'trt-in') scheduleTranslate();
}
function kbKey(ch) {
  const el = kbTargetEl();
  if (!el) return;
  const disp = /^[a-z]$/.test(ch) && kb.caps ? ch.toUpperCase() : ch;
  const s = el.selectionStart != null ? el.selectionStart : el.value.length;
  const e2 = el.selectionEnd != null ? el.selectionEnd : s;
  el.value = el.value.slice(0, s) + disp + el.value.slice(e2);
  const np = s + disp.length;
  try {
    el.focus();
    el.setSelectionRange(np, np);
  } catch (err) {}
  kbAfterInput(el);
}
function kbBackspace() {
  const el = kbTargetEl();
  if (!el) return;
  const s = el.selectionStart != null ? el.selectionStart : el.value.length;
  const e2 = el.selectionEnd != null ? el.selectionEnd : s;
  if (s === e2 && s > 0) {
    el.value = el.value.slice(0, s - 1) + el.value.slice(s);
    try {
      el.focus();
      el.setSelectionRange(s - 1, s - 1);
    } catch (err) {}
  } else {
    el.value = el.value.slice(0, s) + el.value.slice(e2);
    try {
      el.focus();
      el.setSelectionRange(s, s);
    } catch (err) {}
  }
  kbAfterInput(el);
}
function kbSpace() {
  kbKey(' ');
}
function kbShift() {
  kb.caps = !kb.caps;
  renderKeys();
}
function kbEnter() {
  const el = kbTargetEl();
  if (!el) return;
  if (el.tagName === 'TEXTAREA') {
    kbKey('\n');
    return;
  }
  if (el.id === 'chat-input') {
    sendChat();
    return;
  }
  kbAfterInput(el);
}
function updateKbTargetName() {
  const el = kbTargetEl();
  const name = !el
    ? '—'
    : el.id === 'lib-search'
      ? 'Search'
      : el.id === 'lang-search'
        ? 'Language search'
        : el.id === 'chat-input'
          ? 'AI chat'
          : el.id === 'restore-code-area'
            ? 'Backup code'
            : 'text box';
  document.getElementById('kb-target-name').textContent = name;
}
function renderKeys() {
  const rows = ['1234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  let html = '';
  rows.forEach((row, ri) => {
    html += '<div class="flex gap-1 sm:gap-1.5 justify-center">';
    row.split('').forEach((ch) => {
      const disp = /^[a-z]$/.test(ch) && kb.caps ? ch.toUpperCase() : ch;
      html += `<button onclick="kbKey('${ch}')" class="kbkey">${disp}</button>`;
    });
    if (ri === 3) html += `<button onclick="kbBackspace()" class="kbkey kbkey-wide">⌫</button>`;
    html += '</div>';
  });
  html += `<div class="flex gap-1 sm:gap-1.5 justify-center">
    <button onclick="kbShift()" class="kbkey kbkey-wide ${kb.caps ? 'kbkey-on' : ''}">⇧</button>
    <button onclick="kbKey(',')" class="kbkey">,</button>
    <button onclick="kbKey('.')" class="kbkey">.</button>
    <button onclick="kbKey('?')" class="kbkey">?</button>
    <button onclick="kbKey('!')" class="kbkey">!</button>
    <button onclick="kbSpace()" class="kbkey kbkey-space">space</button>
    <button onclick="kbEnter()" class="kbkey kbkey-wide">↵</button>
  </div>`;
  document.getElementById('kb-keys').innerHTML = html;
}
document.addEventListener('focusin', (e) => {
  const t = e.target;
  if (
    t &&
    (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && (t.type === 'text' || !t.type)))
  ) {
    kb.target = t;
    updateKbTargetName();
  }
});

/* ==================== APP STATE & STORAGE ==================== */
const TOPIC_KEYS = Object.keys(LIB);
const TOTAL_LESSONS = TOPIC_KEYS.reduce((s, k) => s + LIB[k].L.length, 0);
const TOPIC_STYLE = {
  uoi: { grad: 'from-emerald-500 to-teal-600', badge: 'bg-emerald-100 text-emerald-700' },
  chemistry: { grad: 'from-violet-600 to-slate-800', badge: 'bg-violet-100 text-violet-700' },
  physics: { grad: 'from-sky-500 to-indigo-700', badge: 'bg-sky-100 text-sky-700' },
  socialstudies: { grad: 'from-amber-500 to-orange-700', badge: 'bg-amber-100 text-amber-700' },
  history: { grad: 'from-amber-500 to-orange-700', badge: 'bg-amber-100 text-amber-700' },
  science: { grad: 'from-sky-500 to-indigo-700', badge: 'bg-sky-100 text-sky-700' },
  inventions: { grad: 'from-yellow-500 to-amber-600', badge: 'bg-yellow-100 text-yellow-800' },
  computers: { grad: 'from-violet-600 to-slate-800', badge: 'bg-violet-100 text-violet-700' },
  languages: { grad: 'from-rose-500 to-fuchsia-700', badge: 'bg-rose-100 text-rose-700' },
  general: { grad: 'from-emerald-500 to-teal-700', badge: 'bg-emerald-100 text-emerald-700' },
  arduino: { grad: 'from-teal-500 to-emerald-600', badge: 'bg-teal-100 text-teal-700' },
  esp32: { grad: 'from-indigo-500 to-purple-700', badge: 'bg-indigo-100 text-indigo-700' },
  blender: { grad: 'from-orange-500 to-blue-600', badge: 'bg-orange-100 text-orange-700' },
  webdev: { grad: 'from-cyan-500 to-sky-700', badge: 'bg-cyan-100 text-cyan-700' },
  browsers: { grad: 'from-sky-600 to-indigo-700', badge: 'bg-sky-100 text-sky-700' },
  gamedev: { grad: 'from-fuchsia-500 to-rose-600', badge: 'bg-fuchsia-100 text-fuchsia-700' },
  roblox: { grad: 'from-red-500 to-slate-800', badge: 'bg-red-100 text-red-700' },
  math: { grad: 'from-blue-500 to-indigo-700', badge: 'bg-blue-100 text-blue-700' },
};
const STORE_KEY = 'mugdho2_v2';
const FRESH = () => ({
  learned: {},
  quizBest: {},
  read: { log: [], last: null, recent: [], day: null, dayCount: 0 },
  prefs: { scale: 1, theme: 'light', serif: false, rate: 1 },
});
let store = loadStore();
function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      return Object.assign(FRESH(), s, {
        prefs: Object.assign(FRESH().prefs, s.prefs || {}),
        read: Object.assign(FRESH().read, s.read || {}),
      });
    }
  } catch (e) {}
  return FRESH();
}
function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch (e) {}
}
const state = { topic: null, idx: 0 };
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function refreshIcons() {
  if (window.lucide && lucide.createIcons) lucide.createIcons();
}
function todayStr() {
  return new Date().toISOString().slice(0, 10);
}
function countTopic(k) {
  return LIB[k].L.filter((_, i) => store.learned[k + '-' + i]).length;
}
function totalCount() {
  return TOPIC_KEYS.reduce((s, k) => s + countTopic(k), 0);
}
function stripHTML(h) {
  const d = document.createElement('div');
  d.innerHTML = h;
  return d.textContent || '';
}

/* ==================== SAVE / RESTORE / RESET ==================== */
function renderSettings() {
  const done = totalCount(),
    mins = totalMinutes(),
    streak = readingStreak(),
    qk = Object.keys(store.quizBest);
  const card = (v, l, e) =>
    `<div class="bg-white rounded-2xl border border-slate-200 p-4 text-center shadow-sm"><div class="text-2xl">${e}</div><div class="text-2xl font-extrabold text-slate-900 mt-1">${v}</div><div class="text-[11px] text-slate-400 mt-0.5">${l}</div></div>`;
  document.getElementById('settings-stats').innerHTML =
    card(done + '/' + TOTAL_LESSONS, 'Lessons completed', '✓') +
    card(mins + ' min', 'Reading time', '⏱') +
    card(qk.length, 'Quiz bests', '🏆') +
    card(streak + (streak === 1 ? ' day' : ' days'), 'Current streak', '🔥');
  refreshIcons();
}
// The backup carries library progress and Academy drafts and completion.
function backupData() {
  const academy = {};
  try {
    ACADEMY_KEYS.forEach((k) => {
      const v = localStorage.getItem(k);
      if (v != null) academy[k] = v;
    });
  } catch (e) {}
  return JSON.stringify(Object.assign({}, store, { academy }));
}
function downloadBackup() {
  const blob = new Blob([backupData()], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'openlearn-lab-backup-' + todayStr() + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  trAlert('💾 Backup saved! Keep the file safe — you can restore it any time from My Work.');
}
function copyBackup() {
  const text = backupData();
  const done = () =>
    trAlert(
      '📋 Backup code copied! Keep it safe — paste it via "Paste Backup Code" on any device to restore.',
    );
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(done)
      .catch(() => fallbackCopy(text, done));
  } else fallbackCopy(text, done);
}
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    done();
  } catch (e) {
    trAlert('Copy failed — use "Save Backup File" instead.');
  }
  ta.remove();
}
function toggleRestoreArea() {
  document.getElementById('restore-code-wrap').classList.toggle('hidden');
}
function restoreFromFile(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => tryRestore(String(e.target.result));
  reader.readAsText(file);
  input.value = '';
}
function restoreFromCode() {
  tryRestore(document.getElementById('restore-code-area').value);
}
async function tryRestore(text) {
  try {
    const data = JSON.parse((text || '').trim());
    if (
      typeof data !== 'object' ||
      data === null ||
      (!data.learned && !data.quizBest && !data.prefs && !data.read)
    )
      throw new Error('invalid');
    if (
      !(await trConfirm(
        'Restore this backup? It will replace your current progress on this device.',
      ))
    )
      return;
    const academy = data.academy;
    delete data.academy;
    store = Object.assign(FRESH(), data, {
      prefs: Object.assign(FRESH().prefs, data.prefs || {}),
      read: Object.assign(FRESH().read, data.read || {}),
    });
    save();
    if (academy && typeof academy === 'object') {
      try {
        if (typeof academy.inclusive_code_course_v1 !== 'string' &&
            typeof academy.inclusive_code_saved_code === 'string') {
          localStorage.removeItem('inclusive_code_course_v1');
        }
        ACADEMY_KEYS.forEach((k) => {
          if (typeof academy[k] === 'string') localStorage.setItem(k, academy[k]);
        });
      } catch (e) {}
    }
    applyPrefs();
    renderHome();
    trAlert('✅ Your work has been restored successfully!');
    showScreen('library');
  } catch (e) {
    trAlert("❌ That doesn't look like a valid backup. Check the file/code and try again.");
  }
}
async function resetAll() {
  if (
    !(await trConfirm(
      'Reset ALL progress? This erases completed lessons, quiz scores, streaks and settings from this browser. Save a backup first!',
    ))
  )
    return;
  if (!(await trConfirm('Are you 100% sure? This cannot be undone.'))) return;
  try {
    localStorage.removeItem(STORE_KEY);
  } catch (e) {}
  store = FRESH();
  save();
  applyPrefs();
  renderHome();
  trAlert('🔄 Everything has been reset. Fresh start!');
}

/* ==================== SMART SEARCH ==================== */
const STOPWORDS = new Set([
  'the',
  'a',
  'an',
  'of',
  'is',
  'and',
  'or',
  'to',
  'in',
  'on',
  'for',
  'with',
  'what',
  'who',
  'how',
  'why',
  'when',
  'was',
  'were',
  'are',
  'that',
  'this',
  'it',
  'its',
  'about',
  'from',
  'into',
]);
function tokenize(q) {
  return q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
function highlight(text, toks) {
  let safe = escHtml(text);
  const list = (toks || []).filter((t) => t && t.length > 1).sort((a, b) => b.length - a.length);
  if (!list.length) return safe;
  const re = new RegExp('(' + list.map(escRe).join('|') + ')', 'gi');
  return safe.replace(re, '<mark>$1</mark>');
}
function snippetOf(text, toks, len) {
  const lower = text.toLowerCase();
  let pos = -1;
  toks.forEach((t) => {
    const p = lower.indexOf(t);
    if (p >= 0 && (pos < 0 || p < pos)) pos = p;
  });
  if (pos < 0) return escHtml(text.slice(0, len)) + '…';
  const start = Math.max(0, pos - 40);
  return '…' + highlight(text.slice(start, start + len), toks) + '…';
}
function searchLessons(query, cat) {
  const raw = query.trim().toLowerCase();
  const rawToks = tokenize(query);
  const toks = rawToks.length ? rawToks : raw.length ? [raw] : [];
  const out = [];
  if (!toks.length) return { toks: [], results: [] };
  TOPIC_KEYS.forEach((k) => {
    if (cat !== 'all' && cat !== k) return;
    const T = LIB[k];
    const topicHay = (T.n + ' ' + T.tag).toLowerCase();
    const topicHit = toks.some((t) => topicHay.includes(t));
    T.L.forEach((L, i) => {
      const title = L.t.toLowerCase();
      const body = (L._p || (L._p = stripHTML(L.b))).toLowerCase(); // cached plain text: fast search over all lessons
      const idea = L.i.toLowerCase();
      let score = 0;
      if (raw.length > 2 && title.includes(raw)) score += 100;
      toks.forEach((t) => {
        if (title.includes(t)) score += 15;
        let idx = 0,
          cnt = 0;
        while ((idx = body.indexOf(t, idx)) !== -1) {
          cnt++;
          idx += t.length;
        }
        if (cnt) score += Math.min(cnt, 4) * 3;
        if (idea.includes(t)) score += 8;
      });
      if (topicHit) score += 2;
      if (score > 0) out.push({ k, i, L, score });
    });
  });
  out.sort((a, b) => b.score - a.score);
  return { toks, results: out };
}
function clearSearch() {
  const el = document.getElementById('lib-search');
  el.value = '';
  renderHome();
  el.focus();
}

/* ==================== NAVIGATION ==================== */
const SCREENS = {
  library: 'screen-library',
  topic: 'screen-topic',
  lesson: 'screen-lesson',
  quiz: 'screen-quiz',
  'quiz-play': 'screen-quiz-play',
  'quiz-result': 'screen-quiz-result',
  reading: 'screen-reading',
  videos: 'screen-videos',
  settings: 'screen-settings',
  explore: 'screen-explore',
  translate: 'screen-translate',
  gamelab: 'screen-gamelab',
};
function showScreen(name) {
  const aiSettings = document.getElementById('vilox-settings-dialog');
  if (aiSettings?.open) aiSettings.close();
  if (typeof closeChat === 'function') closeChat();
  stopSpeech();
  if (quiz && quiz.timer) clearInterval(quiz.timer);
  if (cdTimer) clearInterval(cdTimer);
  // Stop a running game (CPU, sound) when leaving the Game Lab.
  const glf = document.getElementById('gl-frame');
  if (glf && name !== 'gamelab') glf.srcdoc = '';
  Object.values(SCREENS).forEach((id) => document.getElementById(id).classList.add('hidden'));
  document.getElementById(SCREENS[name]).classList.remove('hidden');
  window.scrollTo({ top: 0 });
  if (name === 'library') renderHome();
  if (name === 'reading') renderReading();
  if (name === 'quiz') renderQuizHome();
  if (name === 'videos') renderVideos();
  if (name === 'settings') renderSettings();
  if (name === 'explore') renderExplore();
  if (name === 'translate') renderTranslator();
  if (name === 'gamelab') renderGameLab();
  refreshIcons();
}

/* ==================== HOME / LIBRARY ==================== */
function renderHome() {
  const q = (document.getElementById('lib-search').value || '').trim();
  const cat = document.getElementById('lib-category').value;
  const keys = cat === 'all' ? TOPIC_KEYS : [cat];
  document.getElementById('topics-grid').innerHTML = keys
    .map((k) => {
      const T = LIB[k],
        done = countTopic(k),
        pct = (done / T.L.length) * 100;
      const S = TOPIC_STYLE[k] || {
        grad: 'from-emerald-500 to-teal-600',
        badge: 'bg-emerald-100 text-emerald-700',
      };
      return `<button type="button" onclick="openTopic('${k}')" class="topic-card landing-topic">
        <span class="landing-topic-icon ${S.badge}">${topicIcon(k, 'md')}</span>
        <span class="landing-topic-copy">
          <strong>${escHtml(T.n)}</strong>
          <span>${escHtml(T.tag)}</span>
        </span>
        <span class="landing-topic-meta">
          <span>${T.L.length} lessons</span>
          <span>${done ? `${done} completed` : 'Start learning'}</span>
        </span>
        <span class="landing-topic-progress" role="progressbar" aria-label="Progress in ${escHtml(T.n)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}">
          <span style="width:${pct}%"></span>
        </span>
      </button>`;
    })
    .join('');
  const sec = document.getElementById('search-lessons'),
    list = document.getElementById('search-lessons-list');
  if (q) {
    const { toks, results } = searchLessons(q, cat);
    sec.classList.remove('hidden');
    let html = '';
    if (results.length) {
      const shown = results.slice(0, 25);
      html += `<div class="flex items-center justify-between mb-2">
        <p class="text-[11px] text-slate-400">${results.length} lesson${results.length === 1 ? '' : 's'} found for “${escHtml(q)}”${results.length > 25 ? ' · showing top 25' : ''}</p>
        <button onclick="clearSearch()" class="text-[11px] text-slate-400 hover:text-rose-500 underline shrink-0">clear ✕</button>
      </div>`;
      html += shown
        .map(
          (h) => `
        <button onclick="openLesson('${h.k}',${h.i})" class="w-full flex items-start gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-emerald-300 transition text-left">
          <span class="text-xl mt-0.5">${topicIcon(h.k, 'sm')}</span>
          <span class="flex-1 min-w-0">
            <span class="block text-sm font-bold text-slate-800">${highlight(h.L.t, toks)}</span>
            <span class="block text-[11px] text-slate-500 mt-0.5 leading-relaxed">${snippetOf(stripHTML(h.L.b), toks, 90)}</span>
            <span class="block text-[10px] text-slate-400 mt-0.5">${LIB[h.k].n} · ${h.L.m} min read</span>
          </span>
          <i data-lucide="chevron-right" class="w-4 h-4 text-slate-300 mt-1 shrink-0"></i>
        </button>`,
        )
        .join('');
    } else {
      const picks = shuffle(TOPIC_KEYS.flatMap((k) => LIB[k].L.map((L, i) => ({ k, i, L })))).slice(
        0,
        6,
      );
      html += `<div class="bg-white border border-slate-200 rounded-xl px-4 py-3 mb-2 text-sm text-slate-500">
        No lessons match “${escHtml(q)}” — but every shelf here is knowledge. Try one of these:
      </div>`;
      html += picks
        .map(
          (h) => `
        <button onclick="openLesson('${h.k}',${h.i})" class="w-full flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-emerald-300 transition text-left">
          <span class="text-xl">${topicIcon(h.k, 'sm')}</span>
          <span class="flex-1 min-w-0"><span class="block text-sm font-bold text-slate-800 truncate">${h.L.t}</span>
          <span class="block text-[11px] text-slate-400">${LIB[h.k].n} · ${h.L.m} min</span></span>
          <i data-lucide="chevron-right" class="w-4 h-4 text-slate-300 shrink-0"></i>
        </button>`,
        )
        .join('');
    }
    // Every search can continue into world knowledge, so learning never hits a dead end.
    html += `<button onclick="openExplore(document.getElementById('lib-search').value)" class="w-full flex items-center gap-3 bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-3 hover:border-indigo-400 transition text-left mt-2">
      <span class="text-xl">🔭</span>
      <span class="flex-1 min-w-0"><span class="block text-sm font-bold text-indigo-800">Search all world knowledge for “${escHtml(q)}”</span>
      <span class="block text-[11px] text-indigo-500">Millions of articles · read, listen and quiz yourself</span></span>
      <i data-lucide="chevron-right" class="w-4 h-4 text-indigo-300 shrink-0"></i>
    </button>`;
    list.innerHTML = html;
  } else sec.classList.add('hidden');
  const done = totalCount();
  document.getElementById('total-progress').textContent = `${done} of ${TOTAL_LESSONS.toLocaleString()} lessons completed`;
  const qk = Object.keys(store.quizBest);
  document.getElementById('quiz-best-badge').textContent = qk.length
    ? `Best score: ${Math.max(...qk.map((k) => store.quizBest[k])).toLocaleString()}`
    : 'No scores yet — take your first quiz!';
  const st = readingStreak();
  document.getElementById('reading-stats-badge').textContent =
    `${done} lessons read · ${st > 0 ? st + '-day streak' : 'start a streak today'}`;
  document.getElementById('work-stats-badge').textContent =
    `${done} of ${TOTAL_LESSONS.toLocaleString()} lessons · saved in this browser`;
  const ex = (store.explored || []).length;
  document.getElementById('explore-badge').textContent = ex
    ? `${ex} topic${ex === 1 ? '' : 's'} explored`
    : 'Search anything';
  refreshIcons();
}
document.addEventListener('keydown', (e) => {
  if (
    e.key === '/' &&
    document.activeElement.tagName !== 'INPUT' &&
    document.activeElement.tagName !== 'SELECT' &&
    document.activeElement.tagName !== 'TEXTAREA' &&
    !document.getElementById('screen-library').classList.contains('hidden')
  ) {
    e.preventDefault();
    document.getElementById('lib-search').focus();
  }
});

/* ==================== TOPIC SCREEN ==================== */
function openTopic(k) {
  if (state.topic !== k) state.topicFilter = '';
  state.topic = k;
  state.idx = 0;
  renderTopic();
  showScreen('topic');
}
function renderTopic() {
  const T = LIB[state.topic],
    S = TOPIC_STYLE[state.topic];
  document.getElementById('topic-banner').className = `bg-gradient-to-br ${S.grad} text-white`;
  document.getElementById('topic-icon').innerHTML = topicBannerIcon(state.topic);
  document.getElementById('topic-title').textContent = T.n;
  document.getElementById('topic-desc').textContent = T.tag;
  document.getElementById('topic-watch-btn').classList.toggle('hidden', !VIDEO_LIB.topics[state.topic]?.length);
  const resources = document.getElementById('topic-resources');
  resources.classList.toggle('hidden', !T.resources?.length);
  resources.innerHTML = T.resources?.length
    ? `<h2 class="mb-2 text-sm font-bold text-slate-900">Official reference guides</h2><ul class="flex flex-wrap gap-2">${T.resources.map(([name, url]) => `<li><a class="pbtn inline-flex text-sm" href="${escHtml(url)}" target="_blank" rel="noopener noreferrer">${escHtml(name)}</a></li>`).join('')}</ul>`
    : '';
  const done = countTopic(state.topic),
    total = T.L.length;
  document.getElementById('topic-progress-bar').style.width = (done / total) * 100 + '%';
  document.getElementById('topic-progress-text').textContent =
    `${done} of ${total} lessons completed`;
  renderTopicCourse();
  renderTopicLessons();
  document
    .getElementById('web-builder-launch')
    .classList.toggle('hidden', state.topic !== 'webdev');
  document.getElementById('web-builder-launch').classList.toggle('flex', state.topic === 'webdev');
  document
    .getElementById('app-builder-launch')
    .classList.toggle('hidden', state.topic !== 'gamedev');
  document.getElementById('app-builder-launch').classList.toggle('flex', state.topic === 'gamedev');
  document
    .getElementById('topic-builders')
    .classList.toggle('hidden', !['webdev', 'gamedev'].includes(state.topic));
  // Coding subjects all lead naturally into the hands-on academy.
  document
    .getElementById('topic-academy-cta')
    .classList.toggle('hidden', !['computers', 'webdev', 'gamedev'].includes(state.topic));
  document
    .getElementById('topic-gamelab-cta')
    .classList.toggle('hidden', state.topic !== 'gamedev');
  refreshIcons();
}
// Structured course guides use the same stable lesson IDs as the main library.
function renderTopicCourse() {
  const element = document.getElementById('topic-course');
  const course = LIB[state.topic].course;
  element.classList.toggle('hidden', !course);
  if (!course) {
    element.innerHTML = '';
    return;
  }
  const key = state.topic;
  const completed = course.units.reduce((sum, unit) => sum + Array.from({ length: unit.count }, (_, offset) => !!store.learned[key + '-' + (unit.index + offset)]).filter(Boolean).length, 0);
  element.innerHTML = `<p class="maker-course-kicker">200 practical lessons · 20 units · beginner to intermediate</p>
    <h2 id="maker-course-title">${escHtml(course.title)}</h2>
    <p class="maker-course-description">${escHtml(course.description)}</p>
    <div class="maker-course-actions">
      <button class="maker-course-primary" type="button" onclick="continueMakerCourse()">${completed ? completed === course.count ? 'Review the course' : 'Continue the course' : 'Start the course'}</button>
      <button type="button" onclick="showScreen('circuit')">Open Circuit Lab</button>
    </div>
    <p>${completed} of ${course.count} course lessons completed</p>
    <progress max="${course.count}" value="${completed}" aria-label="Arduino Maker Course progress"></progress>
    <p class="maker-course-note">Start with an UNO R3 or follow the diagrams first. Code examples target the UNO R3. Check your board's pinout and voltage before connecting parts. Ask a grown-up to help with tools and power supplies.</p>
    <details><summary>Explore the course roadmap</summary><div class="maker-course-roadmap">${course.units.map((unit) => `<button class="maker-course-unit" type="button" onclick="openLesson('${key}',${unit.index})">${escHtml(unit.title)}<span>${unit.count} lessons</span></button>`).join('')}</div></details>`;
}

function continueMakerCourse() {
  const course = LIB[state.topic].course;
  if (!course) return;
  let next = LIB[state.topic].L.findIndex((_, index) => index >= course.start && index < course.start + course.count && !store.learned[state.topic + '-' + index]);
  if (next < 0) next = course.start;
  openLesson(state.topic, next);
}

// Lessons grouped into units (Foundations → advanced), each collapsible with its own progress.
function renderTopicLessons() {
  const k = state.topic,
    T = LIB[k];
  const q = (state.topicFilter || '').trim().toLowerCase();
  const units = (typeof UNIT_ORDER !== 'undefined' && UNIT_ORDER[k]) || ['Foundations'];
  const row = (L, i) => {
    const isDone = store.learned[k + '-' + i],
      cur = i === state.idx;
    return `<button onclick="openLesson('${k}',${i})" class="w-full flex items-center gap-3 bg-white rounded-xl border px-4 py-3 text-left transition ${cur ? 'border-emerald-400 ring-2 ring-emerald-100' : isDone ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-200 hover:border-slate-300'}">
      <span class="w-8 h-7 shrink-0 rounded-lg flex items-center justify-center text-[11px] font-bold ${isDone ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'}">${isDone ? '✓' : i + 1}</span>
      <span class="flex-1 text-sm font-bold ${isDone ? 'text-emerald-700' : 'text-slate-800'}">${q ? highlight(L.t, [q]) : L.t}${L.x ? ' <span class="text-[10px] font-bold text-sky-600 bg-sky-50 border border-sky-200 rounded px-1.5 py-0.5 ml-1 align-middle">example</span>' : ''}</span>
      <span class="text-[11px] text-slate-400 shrink-0">${L.m} min</span>
    </button>`;
  };
  const head = `<div class="relative mb-4">
      <i data-lucide="search" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"></i>
      <input id="topic-filter" value="${escHtml(state.topicFilter || '')}" oninput="state.topicFilter=this.value; renderTopicLessons(); const f=document.getElementById('topic-filter'); f.focus(); f.setSelectionRange(f.value.length,f.value.length);" type="text" placeholder="Search ${T.L.length} lessons in ${T.n}…" class="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 shadow-sm"/>
    </div>`;
  let body;
  if (q) {
    const hits = T.L.map((L, i) => ({ L, i })).filter(({ L }) =>
      (L.t + ' ' + (L._p || (L._p = stripHTML(L.b)))).toLowerCase().includes(q),
    );
    body = hits.length
      ? `<div class="space-y-2">${hits.map(({ L, i }) => row(L, i)).join('')}</div>`
      : `<p class="text-sm text-slate-400 text-center py-6">No lessons match “${escHtml(q)}”.</p>`;
  } else {
    body = units
      .map((u, ui) => {
        const items = T.L.map((L, i) => ({ L, i })).filter(({ L }) => (L.u || 'Foundations') === u);
        if (!items.length) return '';
        const done = items.filter(({ i }) => store.learned[k + '-' + i]).length;
        const open = items.some(({ i }) => i === state.idx) || (ui === 0 && !store.read.last);
        return `<details class="unit bg-white/60 border border-slate-200 rounded-2xl mb-3 overflow-hidden" ${open ? 'open' : ''}>
        <summary class="cursor-pointer select-none list-none flex items-center gap-3 px-4 py-3.5 hover:bg-white">
          <span class="w-9 h-9 shrink-0 rounded-xl bg-slate-900 text-white text-xs font-black flex items-center justify-center">${ui + 1}</span>
          <span class="flex-1 min-w-0">
            <span class="block font-extrabold text-slate-900 text-sm">${u}</span>
            <span class="block mt-1 h-1.5 bg-slate-100 rounded-full overflow-hidden"><span class="block h-full bg-emerald-500 rounded-full" style="width:${(done / items.length) * 100}%"></span></span>
          </span>
          <span class="text-[11px] font-bold ${done === items.length ? 'text-emerald-600' : 'text-slate-400'} shrink-0">${done === items.length ? '✓ ' : ''}${done}/${items.length}</span>
          <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400 shrink-0 unit-chev"></i>
        </summary>
        <div class="px-3 pb-3 space-y-2">${items.map(({ L, i }) => row(L, i)).join('')}</div>
      </details>`;
      })
      .join('');
  }
  document.getElementById('topic-lessons').innerHTML = head + body;
  refreshIcons();
}
function continueTopic() {
  const T = LIB[state.topic];
  let i = T.L.findIndex((_, idx) => !store.learned[state.topic + '-' + idx]);
  if (i < 0) i = 0;
  openLesson(state.topic, i);
}

/* ==================== LESSON SCREEN ==================== */
function openLesson(k, i) {
  state.topic = k;
  state.idx = i;
  renderLesson();
  showScreen('lesson');
  const today = todayStr();
  if (store.read.day !== today) {
    store.read.day = today;
    store.read.dayCount = 0;
  }
  store.read.dayCount++;
  if (!store.read.log.includes(today)) store.read.log.push(today);
  if (store.read.log.length > 400) store.read.log = store.read.log.slice(-400);
  store.read.last = { topic: k, idx: i, ts: Date.now() };
  store.read.recent = [
    { topic: k, idx: i, ts: Date.now() },
    ...store.read.recent.filter((r) => !(r.topic === k && r.idx === i)),
  ].slice(0, 8);
  save();
}
function renderLesson() {
  const k = state.topic,
    i = state.idx,
    T = LIB[k],
    L = T.L[i],
    S = TOPIC_STYLE[k];
  const badge = document.getElementById('lesson-topic-badge');
  badge.innerHTML = `${topicIcon(k, 'sm')} ${escHtml(T.n)}`;
  badge.className = `text-xs font-bold px-2.5 py-1 rounded-full ${S.badge}`;
  document.getElementById('lesson-title').textContent = L.t;
  document.getElementById('lesson-meta').textContent =
    `Lesson ${i + 1} of ${T.L.length} · ${L.m} min read`;
  document.getElementById('lesson-body').innerHTML = L.b;
  document.getElementById('lesson-idea-text').textContent = L.i;
  const watchButton = document.getElementById('lesson-watch-btn');
  watchButton.classList.toggle('hidden', !VIDEO_LIB.topics[k]?.length);
  watchButton.textContent = `📺 Watch ${T.n} videos`;
  // Worked example (note is translated with the page; code is shown exactly as written)
  const ex = L.x,
    exBox = document.getElementById('lesson-example');
  exBox.classList.toggle('hidden', !ex);
  if (ex) {
    document.getElementById('lesson-example-note').innerHTML = ex.note || '';
    document.getElementById('lesson-example-code-wrap').classList.toggle('hidden', !ex.code);
    document.getElementById('lesson-example-code').textContent = ex.code || '';
    document.getElementById('lesson-example-lang').textContent = ex.lang || 'example';
    document.getElementById('lesson-example-run').classList.toggle('hidden', !ex.run);
    const fr = document.getElementById('lesson-example-frame');
    fr.classList.add('hidden');
    fr.srcdoc = '';
  }
  const done = store.learned[k + '-' + i];
  const btn = document.getElementById('lesson-done-btn');
  btn.textContent = done ? '✓ Marked as read' : 'Mark as read';
  btn.className = `text-sm font-bold py-3 rounded-xl transition ${done ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : 'bg-white border border-emerald-300 text-emerald-700 hover:bg-emerald-50'}`;
  document.getElementById('lesson-prev-btn').style.opacity = i > 0 ? 1 : 0.35;
  document.getElementById('lesson-prev-btn').disabled = i === 0;
  document.getElementById('lesson-next-btn').style.opacity = i < T.L.length - 1 ? 1 : 0.35;
  document.getElementById('lesson-next-btn').disabled = i === T.L.length - 1;
  applyPrefs();
  stopSpeech();
  updateLessonProgressBar();
}
function copyExample() {
  const t = document.getElementById('lesson-example-code').textContent;
  const ok = () => toastTr('📋 Copied!');
  if (navigator.clipboard)
    navigator.clipboard
      .writeText(t)
      .then(ok)
      .catch(() => fallbackCopy(t, ok));
  else fallbackCopy(t, ok);
}
function runExample() {
  const fr = document.getElementById('lesson-example-frame');
  fr.classList.remove('hidden');
  fr.srcdoc =
    '<!DOCTYPE html><html><body style="font-family:sans-serif;padding:12px">' +
    document.getElementById('lesson-example-code').textContent +
    '</body></html>';
}
function prevLesson() {
  if (state.idx > 0) openLesson(state.topic, state.idx - 1);
}
function nextLesson() {
  if (state.idx < LIB[state.topic].L.length - 1) openLesson(state.topic, state.idx + 1);
}
function toggleLearned() {
  const id = state.topic + '-' + state.idx;
  if (store.learned[id]) delete store.learned[id];
  else store.learned[id] = Date.now();
  save();
  renderLesson();
  document.getElementById('total-progress').textContent =
    `✅ ${totalCount()}/${TOTAL_LESSONS} lessons`;
}

/* ==================== READING OPTIONS ==================== */
function applyPrefs() {
  const p = store.prefs;
  document.body.classList.remove('lt-sepia', 'lt-dark');
  if (p.theme === 'sepia') document.body.classList.add('lt-sepia');
  if (p.theme === 'dark') document.body.classList.add('lt-dark');
  const body = document.getElementById('lesson-body');
  body.style.fontSize = Math.round(15 * p.scale) + 'px';
  body.style.lineHeight = p.scale > 1.15 ? '2' : '1.75';
  body.classList.toggle('font-serif', !!p.serif);
  document.getElementById('theme-btn').textContent =
    p.theme === 'light' ? '☀️' : p.theme === 'sepia' ? '📜' : '🌙';
  document.getElementById('serif-btn').classList.toggle('bg-slate-800', !!p.serif);
  document.getElementById('serif-btn').classList.toggle('text-white', !!p.serif);
  const fv = document.getElementById('pref-fontval');
  if (fv) fv.textContent = Math.round(p.scale * 100) + '%';
  const rv = document.getElementById('pref-rate');
  if (rv) rv.textContent = (+p.rate).toFixed(1) + '×';
  const ri = document.getElementById('pref-rate-input');
  if (ri) ri.value = p.rate;
}
function fontStep(d) {
  store.prefs.scale = Math.min(1.6, Math.max(0.8, store.prefs.scale + d * 0.1));
  save();
  applyPrefs();
}
function cycleTheme() {
  const order = ['light', 'sepia', 'dark'];
  store.prefs.theme = order[(order.indexOf(store.prefs.theme) + 1) % 3];
  save();
  applyPrefs();
}
function setTheme(t) {
  store.prefs.theme = t;
  save();
  applyPrefs();
  renderReading();
}
function toggleSerif() {
  store.prefs.serif = !store.prefs.serif;
  save();
  applyPrefs();
  renderReading();
}
function setRate(v) {
  store.prefs.rate = +v;
  save();
  applyPrefs();
}

let tts = { queue: [], i: 0, active: false, paused: false };
function lessonText() {
  const L = LIB[state.topic].L[state.idx];
  return `${L.t}. ${stripHTML(L.b)} One new idea. ${L.i}`;
}
function splitSentences(t) {
  return t.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+["”']?/g) || [t];
}
function toggleSpeech() {
  if (!('speechSynthesis' in window)) {
    trAlert('Your browser does not support read-aloud.');
    return;
  }
  if (tts.active) {
    if (tts.paused) {
      window.speechSynthesis.resume();
      tts.paused = false;
      setTTSUI('playing');
    } else {
      window.speechSynthesis.pause();
      tts.paused = true;
      setTTSUI('paused');
    }
    return;
  }
  tts = { queue: splitSentences(lessonText()), i: 0, active: true, paused: false };
  speakNext();
}
function speakNext() {
  if (tts.i >= tts.queue.length) {
    stopSpeech();
    return;
  }
  const u = new SpeechSynthesisUtterance(tts.queue[tts.i]);
  u.rate = store.prefs.rate;
  u.lang = 'en-US';
  u.onend = () => {
    if (!tts.active) return;
    tts.i++;
    speakNext();
  };
  u.onerror = () => {
    if (!tts.active) return;
    tts.i++;
    speakNext();
  };
  window.speechSynthesis.speak(u);
  setTTSUI('playing');
}
function stopSpeech() {
  tts = { queue: [], i: 0, active: false, paused: false };
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  setTTSUI('off');
}
function setTTSUI(m) {
  const st = document.getElementById('tts-status'),
    b = document.getElementById('tts-btn');
  if (!st || !b) return;
  if (m === 'playing') {
    st.classList.remove('hidden');
    st.textContent = '🔊 Reading…';
    b.innerHTML = '<i data-lucide="pause" class="w-4 h-4"></i>';
  } else if (m === 'paused') {
    st.classList.remove('hidden');
    st.textContent = '⏸ Paused';
    b.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
  } else {
    st.classList.add('hidden');
    b.innerHTML = '<i data-lucide="volume-2" class="w-4 h-4"></i>';
  }
  refreshIcons();
}
window.addEventListener('scroll', () => {
  if (!document.getElementById('screen-lesson').classList.contains('hidden'))
    updateLessonProgressBar();
});
function updateLessonProgressBar() {
  const h = document.documentElement,
    max = h.scrollHeight - h.clientHeight;
  const p = max > 0 ? Math.min(100, Math.round((h.scrollTop / max) * 100)) : 100;
  document.getElementById('lesson-progress-bar').style.width = p + '%';
}

/* ==================== READING LOUNGE ==================== */
function openReadingLounge() {
  showScreen('reading');
}
function readingStreak() {
  const set = new Set(store.read.log);
  let streak = 0;
  const d = new Date();
  if (!set.has(todayStr())) d.setDate(d.getDate() - 1);
  while (set.has(d.toISOString().slice(0, 10))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
function totalMinutes() {
  let m = 0;
  Object.keys(store.learned).forEach((id) => {
    const p = id.split('-');
    const T = LIB[p[0]];
    if (T && T.L[+p[1]]) m += T.L[+p[1]].m;
  });
  return m;
}
function renderReading() {
  const done = totalCount(),
    mins = totalMinutes(),
    streak = readingStreak();
  const card = (v, l, e) =>
    `<div class="bg-white rounded-2xl border border-slate-200 p-4 text-center shadow-sm"><div class="text-2xl">${e}</div><div class="text-2xl font-extrabold text-slate-900 mt-1">${v}</div><div class="text-[11px] text-slate-400 mt-0.5">${l}</div></div>`;
  document.getElementById('reading-stat-cards').innerHTML =
    card(done + '/' + TOTAL_LESSONS, 'Lessons read', '✓') +
    card(mins + ' min', 'Total reading time', '⏱') +
    card(streak + (streak === 1 ? ' day' : ' days'), 'Current streak', '🔥') +
    card(store.read.dayCount || 0, 'Opened today', '📖');
  const el = document.getElementById('reading-continue'),
    last = store.read.last;
  if (last && LIB[last.topic] && LIB[last.topic].L[last.idx]) {
    const L = LIB[last.topic].L[last.idx];
    const when = new Date(last.ts).toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    el.innerHTML = `<div class="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-2xl p-5 flex items-center gap-4 shadow">
      <div class="text-4xl">${topicIcon(last.topic, 'lg')}</div>
      <div class="flex-1 min-w-0">
        <div class="text-[11px] uppercase tracking-wider text-white/70">Continue reading</div>
        <div class="font-extrabold text-lg leading-tight truncate">${L.t}</div>
        <div class="text-xs text-white/70 mt-1">${LIB[last.topic].n} · lesson ${last.idx + 1} · ${L.m} min · ${when}</div>
      </div>
      <button onclick="openLesson('${last.topic}',${last.idx})" class="bg-white text-emerald-700 font-bold text-sm px-4 py-2.5 rounded-xl shrink-0">▶</button>
    </div>`;
  } else
    el.innerHTML = `<div class="bg-white rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-400">Open any lesson and it will appear here.</div>`;
  document.getElementById('reading-recent').innerHTML = store.read.recent.length
    ? store.read.recent
        .map((r) => {
          const L = LIB[r.topic] && LIB[r.topic].L[r.idx];
          if (!L) return '';
          return `<button onclick="openLesson('${r.topic}',${r.idx})" class="w-full flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-emerald-300 transition text-left">
      <span class="text-lg">${topicIcon(r.topic, 'sm')}</span>
      <span class="flex-1 min-w-0"><span class="block text-sm font-bold text-slate-800 truncate">${L.t}</span>
      <span class="block text-[11px] text-slate-400">${LIB[r.topic].n} · ${new Date(r.ts).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span></span>
      <i data-lucide="chevron-right" class="w-4 h-4 text-slate-300 shrink-0"></i>
    </button>`;
        })
        .join('')
    : `<p class="text-sm text-slate-400 text-center py-2">Nothing yet — your last 8 lessons will show up here.</p>`;
  ['light', 'sepia', 'dark'].forEach((t) =>
    document.getElementById('pref-theme-' + t).classList.toggle('sel', store.prefs.theme === t),
  );
  document.getElementById('pref-serif').classList.toggle('sel', !!store.prefs.serif);
  refreshIcons();
}
