/* ==================== LIBRO AI — smarter brain ==================== */
// Layered answering: private DeepSeek (on the signed-in local site) → built-in skills
// (math, translate, define, follow-ups, quizzes) → library lessons → world knowledge
// (Wikipedia) → the original rule-based replies (which also work offline).
const libroBasicReply = botReply;
const LIBRO = { lastTopic: null, lastLang: 'en', moreIdx: 0, history: [] };

function libroThinking() {
  const body = document.getElementById('chat-body');
  const t = document.createElement('div');
  t.className = 'flex gap-2 items-start';
  t.setAttribute('data-notr', '');
  t.innerHTML =
    '<div class="w-7 h-7 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-sm shrink-0">🤖</div><div class="bg-white border border-slate-200 rounded-2xl px-3.5 py-3 shadow-sm text-slate-400 text-[13px]"><span class="animate-pulse">● ● ●</span></div>';
  body.appendChild(t);
  body.scrollTop = body.scrollHeight;
  return () => t.remove();
}
function libroSay(html) {
  addMsg('bot', html);
  if (TR.lang !== 'en')
    setTimeout(() => translateDOM(document.getElementById('chat-body'), true), 250);
}
function libroLangCode(name) {
  const n = name.toLowerCase().trim();
  const alias = {
    bangla: 'bn',
    bengali: 'bn',
    chinese: 'zh-CN',
    mandarin: 'zh-CN',
    farsi: 'fa',
    filipino: 'tl',
    tagalog: 'tl',
    burmese: 'my',
  };
  if (alias[n]) return alias[n];
  const l = LANGS.find(
    (x) =>
      x.c.toLowerCase() === n ||
      x.n.toLowerCase().replace(' (original)', '') === n ||
      (x.nat || '').toLowerCase() === n ||
      x.n.toLowerCase().startsWith(n),
  );
  return l ? l.c : null;
}

/* ---------- skills ---------- */
function libroMath(q) {
  let e = q
    .toLowerCase()
    .replace(/^(what is|what's|calculate|compute|solve|evaluate)\s+/, '')
    .replace(/[=?]\s*$/, '')
    .replace(/\bx\b|×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\bplus\b/g, '+')
    .replace(/\bminus\b/g, '-')
    .replace(/\btimes\b|\bmultiplied by\b/g, '*')
    .replace(/\bdivided by\b/g, '/')
    .replace(/\bsquared\b/g, '^2')
    .replace(/,/g, '')
    .trim();
  const pct = e.match(/^([\d.]+)\s*%\s*of\s*([\d.]+)$/);
  if (pct) return { expr: e, val: (+pct[1] * +pct[2]) / 100 };
  if (!/\d/.test(e) || !/^[\d\s+\-*/().%^a-z]+$/.test(e)) return null;
  const words = e.match(/[a-z]+/g) || [];
  if (
    words.some((w) => !['sqrt', 'sin', 'cos', 'tan', 'log', 'ln', 'pi', 'abs', 'round'].includes(w))
  )
    return null;
  if (!/[+\-*/^%]|sqrt|sin|cos|tan|log|ln|abs|round/.test(e)) return null;
  const js = e
    .replace(/\^/g, '**')
    .replace(/sqrt/g, 'Math.sqrt')
    .replace(/\bln\b/g, 'Math.log')
    .replace(/\blog\b/g, 'Math.log10')
    .replace(/\b(sin|cos|tan|abs|round)\b/g, 'Math.$1')
    .replace(/\bpi\b/g, 'Math.PI');
  try {
    const val = Function('"use strict"; return (' + js + ')')();
    return typeof val === 'number' && isFinite(val) ? { expr: e, val } : null;
  } catch (err) {
    return null;
  }
}
// Wiktionary (Wikimedia, CORS-enabled) — same infrastructure as Explore, so it is reliable.
async function libroDefine(word) {
  const r = await fetch(
    'https://en.wiktionary.org/api/rest_v1/page/definition/' +
      encodeURIComponent(word.toLowerCase()),
  );
  if (!r.ok) return null;
  const d = await r.json();
  const senses = d && d.en;
  if (!senses || !senses.length) return null;
  const meanings = senses
    .slice(0, 3)
    .map((s) => {
      const defs = (s.definitions || [])
        .map((x) => ({
          def: stripTags(x.definition).trim(),
          ex: (x.examples || []).map(stripTags)[0],
        }))
        .filter((x) => x.def)
        .slice(0, 2);
      if (!defs.length) return '';
      return `<b>${escHtml(s.partOfSpeech)}</b><br>${defs.map((x, i) => `${i + 1}. ${escHtml(x.def)}${x.ex ? `<br><i class="text-slate-500">“${escHtml(x.ex)}”</i>` : ''}`).join('<br>')}`;
    })
    .filter(Boolean)
    .join('<br><br>');
  if (!meanings) return null;
  return `📘 <b>${escHtml(word)}</b> <button onclick="speakText('${escHtml(word).replace(/'/g, '')}','en-US')" class="text-xs">🔊</button><br><br>${meanings}`;
}
function libroTopicOf(q) {
  return q
    .replace(/[?!.]+$/, '')
    .replace(
      /^(please\s+)?(can you\s+)?(tell me|teach me|explain( to me)?|show me|i want to (know|learn)|let'?s learn|learn|describe|give me (info|information))\s*(about|on|of)?\s*/i,
      '',
    )
    .replace(
      /^(what|who|where|when|why|how)\s+(is|are|was|were|did|does|do|can|many|much)\s+(a |an |the )?/i,
      '',
    )
    .replace(/^(what|who)'?s\s+(a |an |the )?/i, '')
    .replace(/\s+(simply|in simple words|for kids|briefly)$/i, '')
    .trim();
}
async function libroWiki(topic) {
  const l = wikiLang();
  const tryLang = async (lang) => {
    const s = await wikiApi(lang, { action: 'query', list: 'search', srsearch: topic, srlimit: 1 });
    const hit = s.query && s.query.search && s.query.search[0];
    if (!hit) return null;
    const sum = await wikiRest(
      lang,
      'page/summary/' + encodeURIComponent(hit.title.replace(/ /g, '_')),
    );
    return sum && sum.extract ? Object.assign(sum, { lang }) : null;
  };
  return (await tryLang(l)) || (l !== 'en' ? await tryLang('en') : null);
}
function libroWikiCard(s) {
  const title = s.title.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  return `${s.thumbnail ? `<img src="${s.thumbnail.source}" alt="" class="w-full max-h-40 object-cover rounded-lg mb-2">` : ''}
    🌍 <b>${escHtml(s.title)}</b>${s.description ? ` <span class="text-[11px] text-slate-400">— ${escHtml(s.description)}</span>` : ''}<br><br>${escHtml(s.extract)}
    <div class="flex flex-wrap gap-1.5 mt-3">
      <button onclick="toggleChat(); openWikiArticle('${title}','${s.lang}')" class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg">📖 Read full article</button>
      <button onclick="chipAsk('Tell me more')" class="bg-white border border-slate-200 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-lg">➕ Tell me more</button>
      <button onclick="chipAsk('Quiz me')" class="bg-white border border-slate-200 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-lg">🎯 Quiz me</button>
    </div>`;
}
async function libroMore() {
  if (!LIBRO.lastTopic) return null;
  const art = await fetchWikiArticle(LIBRO.lastTopic, LIBRO.lastLang).catch(() => null);
  if (!art) return null;
  const secs = parseWikiSections(art.text).slice(1);
  if (LIBRO.moreIdx >= secs.length)
    return `That's everything I have on <b>${escHtml(art.title)}</b>! Want the full article? <button onclick="toggleChat(); openWikiArticle('${art.title.replace(/'/g, "\\'")}','${art.lang}')" class="underline text-indigo-600">Open it</button>`;
  const s = secs[LIBRO.moreIdx++];
  return `📖 <b>${escHtml(art.title)} — ${escHtml(s.h)}</b><br><br>${s.paras.slice(0, 3).map(escHtml).join('<br><br>')}
    <div class="mt-3"><button onclick="chipAsk('Tell me more')" class="bg-white border border-slate-200 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-lg">➕ Keep going</button></div>`;
}
let libroQuizN = 0;
async function libroQuiz() {
  let q = null;
  if (LIBRO.lastTopic) {
    const art = await fetchWikiArticle(LIBRO.lastTopic, LIBRO.lastLang).catch(() => null);
    const qs = art ? buildClozeQuiz(art.text, 1) : [];
    if (qs.length)
      q = {
        q: `${qs[0].before} _____ ${qs[0].after}`,
        opts: qs[0].opts,
        ans: qs[0].ans,
        src: art.title,
      };
  }
  if (!q) {
    const all = TOPIC_KEYS.flatMap((k) => QUIZ_BANK[k] || []);
    const pick = all[Math.floor(Math.random() * all.length)];
    q = { q: pick.q, opts: shuffle(pick.a.slice()), ans: pick.a[pick.c] };
  }
  const id = 'lq' + ++libroQuizN;
  return `🎯 <b>Quiz${q.src ? ' on ' + escHtml(q.src) : ''}:</b><br>${escHtml(q.q)}<div id="${id}" class="flex flex-col gap-1.5 mt-2">${q.opts
    .map(
      (o) =>
        `<button onclick="libroAnswer('${id}',this,${o === q.ans})" class="text-left bg-violet-50 hover:bg-violet-100 border border-violet-200 rounded-lg px-3 py-1.5 text-xs font-bold text-violet-800">${escHtml(o)}</button>`,
    )
    .join('')}</div>`;
}
function libroAnswer(id, btn, ok) {
  const box = document.getElementById(id);
  if (!box || box.dataset.done) return;
  box.dataset.done = 1;
  btn.style.background = ok ? '#d1fae5' : '#ffe4e6';
  btn.style.borderColor = ok ? '#10b981' : '#f43f5e';
  if (!ok)
    box.querySelectorAll('button').forEach((b) => {
      if (b.getAttribute('onclick').endsWith('true)')) {
        b.style.background = '#d1fae5';
        b.style.borderColor = '#10b981';
      }
    });
  ok ? beep(880, 0.12) : beep(200, 0.25, 'sawtooth', 0.08);
  libroSay(
    ok
      ? '✅ Correct! Great job. Say <b>"quiz me"</b> for another.'
      : '❌ Not quite — the right answer is highlighted. Say <b>"quiz me"</b> to try another!',
  );
}

// Questions the original rule set already answers well (site features & navigation).
const LIBRO_BASIC_INTENTS =
  /^(hi|hello|hey|salam|assalam|hola)\b|what can you do|who are you|help me|what do you know|academy|processing|creative coding|write code|surprise|random|recommend|suggest|what should (i|we) (learn|read|study)|save|backup|restore my|kahoot|video zone|keyboard|offline|no wifi/;

async function libroSmartReply(q) {
  const ql = q.toLowerCase().trim();
  if (window.ViloxAI && ViloxAI.enabled()) {
    return ViloxAI.reply(q);
  }
  const done = libroThinking();
  try {
    // 1. Math
    const m = libroMath(q);
    if (m) {
      done();
      libroSay(
        `🧮 <b>${escHtml(m.expr)}</b> = <b class="text-emerald-600 text-base">${+m.val.toFixed(10)}</b>`,
      );
      return;
    }
    // 2. Translate "<text>" to <language>
    const tm = q.match(
      /^(?:translate|say)\s+["“]?(.+?)["”]?\s+(?:in|into|to)\s+([\p{L} ()]+?)\??$/iu,
    );
    if (tm) {
      const code = libroLangCode(tm[2]);
      if (code) {
        const r = await translateAny(tm[1], 'auto', code);
        done();
        libroSay(`🌐 <b>${escHtml(langName(code))}:</b><br><span class="text-base" data-notr>${escHtml(r.text)}</span>
          <div class="mt-2 flex gap-1.5"><button onclick="speakText(${JSON.stringify(r.text).replace(/"/g, '&quot;')},'${code}')" class="bg-white border border-slate-200 text-xs font-bold px-3 py-1.5 rounded-lg">🔊 Listen</button>
          <button onclick="toggleChat(); openTranslator(${JSON.stringify(tm[1]).replace(/"/g, '&quot;')})" class="bg-white border border-slate-200 text-xs font-bold px-3 py-1.5 rounded-lg">Open Translator</button></div>`);
        return;
      }
    }
    // 3. Dictionary
    const dm =
      ql.match(
        /^(?:define|definition of|meaning of|what does)\s+["“]?([a-z-]+)["”]?(?:\s+mean)?\??$/,
      ) || ql.match(/^what is the meaning of\s+([a-z-]+)\??$/);
    if (dm) {
      const html = await libroDefine(dm[1]).catch(() => null);
      if (html) {
        done();
        libroSay(html);
        return;
      }
    }
    // 4. Follow-ups on the last topic
    if (/^(tell me more|more|go on|continue|keep going|explain more|and\??)$/.test(ql)) {
      const html = await libroMore();
      if (html) {
        done();
        libroSay(html);
        return;
      }
    }
    if (/^(quiz me|test me|ask me a question|quiz)$/.test(ql)) {
      const html = await libroQuiz();
      done();
      libroSay(html);
      return;
    }
    // 5. Site features & navigation
    if (LIBRO_BASIC_INTENTS.test(ql)) {
      done();
      libroBasicReply(q);
      return;
    }
    if (/game ?lab|test (a |my )?game|play (a )?game/.test(ql)) {
      done();
      libroSay(
        `🕹️ <b>Game Lab</b> — play 273 real games (134 in 3D: racing, flying, football, cricket, mazes, puzzles and more), edit their code and test your changes live.<br><br><button onclick="toggleChat(); showScreen('gamelab')" class="bg-fuchsia-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg">Open Game Lab →</button>`,
      );
      return;
    }
    if (/^(translate|translator)\b/.test(ql)) {
      done();
      libroSay(
        `🌐 Try <b>"translate good morning to Bangla"</b>, or open the full Translator for longer text.<br><br><button onclick="toggleChat(); openTranslator()" class="bg-sky-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg">Open Translator →</button>`,
      );
      return;
    }
    // 6. Knowledge: a strong library lesson first, world knowledge otherwise
    const topic = libroTopicOf(q) || q;
    const local = searchLessons(q, 'all').results;
    const strong = local[0] && local[0].score >= 30 ? local[0] : null;
    const wiki = await libroWiki(topic).catch(() => null);
    done();
    if (wiki) {
      LIBRO.lastTopic = wiki.title;
      LIBRO.lastLang = wiki.lang;
      LIBRO.moreIdx = 0;
      let html = libroWikiCard(wiki);
      if (strong)
        html += `<div class="mt-3 pt-2 border-t border-slate-100 text-[12px]">📚 Also in your library: <button onclick="openLessonFromChat('${strong.k}',${strong.i})" class="underline text-emerald-700 font-bold">${escHtml(strong.L.t)}</button></div>`;
      libroSay(html);
      return;
    }
    // 7. Offline or nothing found: the original replies (library search, suggestions)
    libroBasicReply(q);
  } catch (e) {
    done();
    libroBasicReply(q);
  }
}
botReply = libroSmartReply;

/* ---------- server-managed DeepSeek setup ---------- */
function libroSettings() {
  const ready = !!(window.ViloxAI && ViloxAI.enabled());
  const dialog = document.getElementById('vilox-settings-dialog');
  document.getElementById('vilox-settings-status').textContent = ready
    ? 'Local DeepSeek is selected'
    : 'Built-in learning help is available';
  document.getElementById('vilox-settings-details').textContent = ready
    ? 'Signed-in chat, calls, lesson help and coding tools use the same local AI.'
    : 'Start the website with start-server.bat and sign in to use local DeepSeek.';
  if (!dialog.open) dialog.showModal();
}
