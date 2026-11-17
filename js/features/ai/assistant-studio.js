/* ==================== AI STUDIO: the advanced, full-screen AI chatbot ====================
   • server-managed local DeepSeek replies, or the built-in learning helpers
   • 8 modes (tutor, homework helper, quiz master, explain simply, coding, writing coach, language partner, revision)
   • Many saved chats, stop / regenerate / copy / read aloud, voice input, "ask about this lesson" */

const AI_MODES = {
  tutor: {
    icon: '🎓',
    name: 'Tutor',
    hint: 'Ask about anything you want to learn.',
    prompt:
      'Act as a patient, encouraging tutor. Explain clearly, check understanding, and offer a next step.',
    chips: [
      'Explain photosynthesis simply',
      'Why did the Mughal Empire decline?',
      'How does Wi-Fi work?',
      'What is a black hole?',
    ],
  },
  homework: {
    icon: '🧮',
    name: 'Homework helper',
    hint: 'Step-by-step help that teaches — not just answers.',
    prompt:
      'Act as a homework coach. Do not just give the final answer. Break the problem into steps, give a hint for each step, ask the learner to try, and only reveal the full solution if they ask or are stuck after trying.',
    chips: [
      'Solve 3x + 7 = 22 step by step',
      'How do I find the area of a circle?',
      'Help me balance H2 + O2 → H2O',
      'How do I write a good essay introduction?',
    ],
  },
  quiz: {
    icon: '🎯',
    name: 'Quiz master',
    hint: 'Name a topic and get quizzed, one question at a time.',
    prompt:
      'Act as a friendly quiz master. Ask ONE question at a time (multiple choice with A–D, or short answer), wait for the answer, say whether it is right and why, keep score, and adjust difficulty to how the learner is doing.',
    chips: [
      'Quiz me on the solar system',
      'Quiz me on world capitals',
      'Quiz me on Bangladesh history',
      'Quiz me on Python basics',
    ],
  },
  simple: {
    icon: '🧒',
    name: 'Explain simply',
    hint: 'Explanations a 10-year-old would understand.',
    prompt:
      'Explain everything as if to a curious 10-year-old: short sentences, everyday comparisons, no jargon (or explain any jargon immediately), and one fun example.',
    chips: [
      'What is electricity?',
      'How do vaccines work?',
      'Why is the sky blue?',
      'What is the internet?',
    ],
  },
  code: {
    icon: '💻',
    name: 'Coding helper',
    hint: 'Write, explain and debug code.',
    prompt:
      'Act as a coding mentor. Give working, well-commented code in fenced code blocks with the language name, explain how it works, point out common mistakes, and suggest a small challenge to extend it.',
    chips: [
      'Write a Python number-guessing game',
      'Explain JavaScript arrays with examples',
      'Why does my loop never stop?',
      'Make an Arduino LED blink faster',
    ],
  },
  writing: {
    icon: '✍️',
    name: 'Writing coach',
    hint: 'Feedback on essays, letters and stories.',
    prompt:
      'Act as a kind writing coach. When the learner shares writing, give: 2 strengths, 3 specific improvements with examples, and corrected sentences for any grammar mistakes. Encourage them to rewrite rather than rewriting everything for them.',
    chips: [
      'Check my paragraph for grammar',
      'Help me write a leave application',
      'Give me a story idea about a river',
      'How can I make my essay more persuasive?',
    ],
  },
  language: {
    icon: '🗣️',
    name: 'Language partner',
    hint: 'Practise a language in conversation, with gentle corrections.',
    prompt:
      'Act as a friendly language-exchange partner. Ask which language the learner wants to practise and their level, then chat in that language with short, simple messages. After each learner message, gently correct mistakes (show the corrected sentence) before replying, and add a translation in brackets if they are a beginner.',
    chips: [
      'I want to practise English (beginner)',
      "Let's practise Spanish",
      'Help me practise Arabic greetings',
      'Correct my English: I goes to school yesterday',
    ],
  },
  revise: {
    icon: '🧠',
    name: 'Exam revision',
    hint: 'Summaries, flashcards and practice questions.',
    prompt:
      'Act as an exam revision coach. Produce compact summaries with key facts, mnemonics, 5 flashcards (Q → A), and 3 exam-style practice questions with model answers. Keep it organised and easy to revise from.',
    chips: [
      'Revise the water cycle',
      'Make flashcards on the French Revolution',
      "Summarise Newton's laws",
      'Practice questions on fractions',
    ],
  },
};
const AIS = {
  chats: [],
  cur: null,
  busy: false,
  stream: null,
  ctx: null,
  listening: false,
  rec: null,
  side: false,
};
const AIS_KEY = 'libro_chats';
function aisLoad() {
  try {
    AIS.chats = JSON.parse(localStorage.getItem(AIS_KEY) || '[]');
  } catch (e) {
    AIS.chats = [];
  }
}
function aisSave() {
  try {
    localStorage.setItem(AIS_KEY, JSON.stringify(AIS.chats.slice(0, 30)));
  } catch (e) {
    /* storage full: keep the newest chats */ AIS.chats = AIS.chats.slice(0, 10);
    try {
      localStorage.setItem(AIS_KEY, JSON.stringify(AIS.chats));
    } catch (_) {}
  }
}
aisLoad();
const aisChat = () => AIS.chats.find((c) => c.id === AIS.cur);
function aisNew(mode) {
  const c = {
    id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
    title: 'New chat',
    mode: mode || (aisChat() || {}).mode || 'tutor',
    msgs: [],
    t: Date.now(),
  };
  AIS.chats.unshift(c);
  AIS.cur = c.id;
  aisSave();
  return c;
}
const aisLocalAI = () => !!(window.ViloxAI && window.ViloxAI.enabled());

// Open the studio, optionally with a lesson or other text attached as context.
function openAIStudio(opts) {
  opts = opts || {};
  if (!AIS.cur || !aisChat() || opts.fresh) aisNew(opts.mode);
  if (opts.mode) aisChat().mode = opts.mode;
  AIS.ctx = opts.context || null;
  showScreen('aistudio');
  if (opts.ask) setTimeout(() => aisSend(opts.ask), 100);
}
function askAIAboutLesson() {
  const L = LIB[state.topic].L[state.idx];
  openAIStudio({
    fresh: true,
    mode: 'tutor',
    context: { title: L.t, text: stripHTML(L.b) + '\nKey idea: ' + L.i },
  });
}

/* ---------- safe markdown ---------- */
function aisMd(s) {
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const blocks = [];
  s = s.replace(/```(\w*)\n?([\s\S]*?)(```|$)/g, (m, lang, code) => {
    blocks.push({ lang, code });
    return '\u0000' + (blocks.length - 1) + '\u0000';
  });
  let h = esc(s)
    .replace(/^### (.+)$/gm, '<h4 class="font-extrabold text-slate-900 mt-3 mb-1">$1</h4>')
    .replace(/^## (.+)$/gm, '<h3 class="font-extrabold text-slate-900 text-base mt-3 mb-1">$1</h3>')
    .replace(/^# (.+)$/gm, '<h3 class="font-extrabold text-slate-900 text-lg mt-3 mb-1">$1</h3>')
    .replace(
      /`([^`\n]+)`/g,
      '<code class="bg-slate-100 text-rose-700 rounded px-1 text-[0.85em]">$1</code>',
    )
    .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>')
    .replace(/^\s*[-*•] (.+)$/gm, '<li class="ml-5 list-disc">$1</li>')
    .replace(/^\s*(\d+)[.)] (.+)$/gm, '<li class="ml-5 list-decimal" value="$1">$2</li>')
    .replace(/^---$/gm, '<hr class="my-3 border-slate-200">')
    .replace(/\n/g, '<br>');
  h = h.replace(/(<\/li>)<br>/g, '$1').replace(/(<\/h[34]>)<br>/g, '$1');
  return h.replace(/\u0000(\d+)\u0000/g, (m, i) => {
    const b = blocks[+i];
    return `<div class="my-2 rounded-xl overflow-hidden border border-slate-800" data-notr><div class="flex items-center justify-between bg-slate-800 px-3 py-1 text-[11px] text-slate-300"><span>${esc(b.lang || 'code')}</span><button onclick="aisCopy(this)" class="hover:text-white">📋 Copy</button></div><pre class="bg-slate-950 text-emerald-300 text-[12px] leading-relaxed p-3 overflow-x-auto whitespace-pre">${esc(b.code.replace(/\n$/, ''))}</pre></div>`;
  });
}
function aisCopy(btn) {
  const pre = btn.closest('div').nextElementSibling;
  navigator.clipboard &&
    navigator.clipboard.writeText(pre.textContent).then(() => {
      btn.textContent = '✓ Copied';
      setTimeout(() => (btn.textContent = '📋 Copy'), 1200);
    });
}

/* ---------- screen ---------- */
function renderAIStudio() {
  const root = document.getElementById('screen-aistudio');
  if (!aisChat()) aisNew();
  const c = aisChat(),
    mode = AI_MODES[c.mode] || AI_MODES.tutor,
    localAI = aisLocalAI();
  root.innerHTML = `
  <div class="flex-1 flex min-h-0" style="height:calc(100vh - 3.5rem)">
    <aside id="ais-side" class="${AIS.side ? 'flex' : 'hidden'} md:flex flex-col w-64 shrink-0 bg-slate-900 text-slate-200 p-3 gap-2 absolute md:static inset-y-0 left-0 z-30 top-14 md:top-auto">
      <button onclick="aisNew();renderAIStudio()" class="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm py-2.5 rounded-xl">＋ New chat</button>
      <p class="text-[10px] uppercase tracking-wider text-slate-500 font-bold mt-2">Modes</p>
      <div class="grid grid-cols-2 gap-1">${Object.entries(AI_MODES)
        .map(
          ([k, m]) =>
            `<button onclick="aisMode('${k}')" class="text-left text-[11px] font-bold rounded-lg px-2 py-1.5 ${c.mode === k ? 'bg-violet-600 text-white' : 'bg-slate-800 hover:bg-slate-700'}">${m.icon} ${m.name}</button>`,
        )
        .join('')}</div>
      <p class="text-[10px] uppercase tracking-wider text-slate-500 font-bold mt-2">Your chats</p>
      <div class="flex-1 overflow-y-auto space-y-1" data-notr>${AIS.chats.map((x) => `<div class="group flex items-center rounded-lg ${x.id === AIS.cur ? 'bg-slate-700' : 'hover:bg-slate-800'}"><button onclick="AIS.cur='${x.id}';AIS.side=false;renderAIStudio()" class="flex-1 text-left text-xs px-2 py-2 truncate">${(AI_MODES[x.mode] || AI_MODES.tutor).icon} ${escHtml(x.title)}</button><button onclick="aisDelete('${x.id}')" class="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-400 px-2" title="Delete chat">✕</button></div>`).join('')}</div>
      <button onclick="aisSettings()" aria-haspopup="dialog" class="text-xs text-slate-300 hover:text-white bg-slate-800 rounded-lg py-2">⚙️ AI settings</button>
    </aside>
    <section class="flex-1 flex flex-col min-w-0 bg-slate-50">
      <div class="bg-white border-b border-slate-200 px-3 py-2 flex items-center gap-2">
        <button onclick="AIS.side=!AIS.side;renderAIStudio()" class="md:hidden pbtn !px-2.5">☰</button>
        <div class="min-w-0 flex-1"><div class="font-extrabold text-slate-900 text-sm truncate">${mode.icon} ${mode.name}</div><div class="text-[11px] text-slate-500 truncate">${mode.hint}</div></div>
        <button onclick="aisSettings()" aria-haspopup="dialog" class="text-[11px] font-bold rounded-full px-3 py-1 ${localAI ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}" title="AI settings">${localAI ? '🟢 DeepSeek · ' + escHtml(ViloxAI.config().model) : '⚪ DeepSeek is not connected'}</button>
      </div>
      <div id="ais-msgs" class="flex-1 overflow-y-auto px-3 sm:px-6 py-5 space-y-4">${c.msgs.length ? c.msgs.map((m, i) => aisBubble(m, i)).join('') : aisWelcome(mode)}</div>
      ${AIS.ctx ? `<div class="mx-3 sm:mx-6 mb-1 text-xs bg-indigo-50 border border-indigo-200 text-indigo-800 rounded-lg px-3 py-1.5 flex items-center gap-2"><span class="truncate">📎 Asking about: <b>${escHtml(AIS.ctx.title)}</b></span><button onclick="AIS.ctx=null;renderAIStudio()" class="ml-auto font-bold">✕</button></div>` : ''}
      <div class="bg-white border-t border-slate-200 p-3">
        <div class="flex items-end gap-2 max-w-4xl mx-auto">
          <button onclick="aisMic()" id="ais-mic" class="pbtn !px-3 shrink-0" title="Speak your question" aria-label="Start voice input">🎤</button>
          <span id="ais-mic-status" class="text-xs text-slate-500 shrink-0" role="status" aria-live="polite"></span>
          <textarea id="ais-input" rows="1" placeholder="Message the AI… (Enter to send, Shift+Enter for a new line)" class="flex-1 resize-none border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-violet-400 max-h-40" oninput="this.style.height='auto';this.style.height=Math.min(160,this.scrollHeight)+'px'" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();aisSend()}"></textarea>
          ${AIS.busy ? `<button onclick="aisStop()" class="shrink-0 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl">⏹ Stop</button>` : `<button onclick="aisSend()" class="shrink-0 bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl">Send ➤</button>`}
        </div>
        <p class="text-[10px] text-slate-400 text-center mt-1.5">AI can make mistakes — check important facts. Chats are saved only in this browser.</p>
      </div>
    </section>
  </div>`;
  const box = document.getElementById('ais-msgs');
  box.scrollTop = box.scrollHeight;
  refreshIcons();
}
function aisWelcome(mode) {
  return `<div class="max-w-2xl mx-auto text-center pt-6">
    <div class="text-5xl mb-2">🤖</div>
    <h1 class="text-2xl font-extrabold text-slate-900">${moduleIcon('bot', 'md')} AI Studio</h1>
    <p class="text-sm text-slate-500 mt-1">${mode.icon} <b>${mode.name}</b> — ${mode.hint}</p>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-5">${mode.chips.map((ch) => `<button onclick="aisSend(${escHtml(JSON.stringify(ch))})" class="text-left bg-white border border-slate-200 hover:border-violet-400 rounded-xl px-4 py-3 text-sm text-slate-700">${escHtml(ch)}</button>`).join('')}</div>
    ${aisLocalAI() ? '' : `<div class="mt-6 text-left bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900"><b>Free built-in AI is on.</b> It answers from this site's lessons, Wikipedia, maths and translation. Sign in is required, and the site owner must start local DeepSeek.</div>`}
  </div>`;
}
function aisBubble(m, i) {
  if (m.role === 'user')
    return `<div class="flex justify-end"><div class="max-w-[85%] bg-violet-600 text-white rounded-2xl rounded-br-md px-4 py-2.5 text-sm whitespace-pre-wrap" data-notr>${escHtml(m.text)}${m.ctx ? `<div class="text-[11px] text-violet-200 mt-1">📎 ${escHtml(m.ctx)}</div>` : ''}</div></div>`;
  const body = m.html ? m.html : aisMd(m.text || '');
  const source = typeof m.source === 'string' && /^https:\/\//.test(m.source)
    ? `<a href="${escHtml(m.source)}" target="_blank" rel="noopener noreferrer" class="block mt-2 underline">${escHtml(m.sourceLabel || 'Read the source')}</a>`
    : '';
  return `<div class="flex gap-2 items-start"><div class="w-8 h-8 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">🤖</div>
    <div class="min-w-0 max-w-[88%]"><div id="ais-b${i}" class="bg-white border border-slate-200 rounded-2xl rounded-tl-md px-4 py-3 text-[14px] leading-relaxed text-slate-800 shadow-sm ${m.err ? 'border-rose-200 bg-rose-50' : ''}" ${m.html ? '' : 'data-notr'}>${body || '<span class="text-slate-400 animate-pulse">Thinking…</span>'}${source}</div>
    ${m.pending ? '' : `<div class="flex gap-3 mt-1 ml-1 text-[11px] text-slate-400"><button onclick="aisCopyMsg(${i})" class="hover:text-slate-700">📋 Copy</button><button onclick="aisSpeak(${i})" class="hover:text-slate-700">🔊 Listen</button>${i === aisChat().msgs.length - 1 ? `<button onclick="aisRegen()" class="hover:text-slate-700">↻ Regenerate</button>` : ''}</div>`}</div></div>`;
}
function aisMode(k) {
  const c = aisChat();
  if (c.msgs.length) {
    aisNew(k);
  } else c.mode = k;
  AIS.side = false;
  aisSave();
  renderAIStudio();
}
function aisDelete(id) {
  AIS.chats = AIS.chats.filter((c) => c.id !== id);
  if (AIS.cur === id) AIS.cur = AIS.chats[0] ? AIS.chats[0].id : null;
  aisSave();
  renderAIStudio();
}
function aisCopyMsg(i) {
  const m = aisChat().msgs[i];
  const t = m.text || (document.getElementById('ais-b' + i) || {}).innerText || '';
  navigator.clipboard && navigator.clipboard.writeText(t);
}
function aisSpeak(i) {
  if (!('speechSynthesis' in window)) return;
  const el = document.getElementById('ais-b' + i);
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance((el ? el.innerText : '').replace(/📋 Copy/g, ''));
  u.lang = TR.lang && TR.lang !== 'en' ? TR.lang : 'en';
  speechSynthesis.speak(u);
}
function aisSettings() {
  libroSettings();
}

/* ---------- sending ---------- */
function aisApiMessages(c) {
  const out = [];
  c.msgs.forEach((m) => {
    if (m.err || m.pending) return;
    if (m.role === 'user') out.push({ role: 'user', content: m.api || m.text });
    else out.push({ role: 'assistant', content: m.content || m.text || '…' });
  });
  while (out.length && out[0].role !== 'user') out.shift();
  return out;
}
async function aisSend(text) {
  const input = document.getElementById('ais-input');
  text = (text != null ? text : input ? input.value : '').trim();
  if (!text || AIS.busy) return;
  const c = aisChat(),
    mode = AI_MODES[c.mode] || AI_MODES.tutor;
  const userMsg = { role: 'user', text };
  if (AIS.ctx) {
    userMsg.ctx = AIS.ctx.title;
    userMsg.api =
      'I am reading this lesson on OPENLEARN LAB:\n"""' +
      AIS.ctx.title +
      '\n' +
      AIS.ctx.text +
      '"""\n\nMy question: ' +
      text;
    AIS.ctx = null;
  }
  c.msgs.push(userMsg);
  if (c.title === 'New chat') c.title = text.slice(0, 48);
  c.t = Date.now();
  const bot = { role: 'assistant', text: '', pending: true };
  c.msgs.push(bot);
  AIS.busy = true;
  aisSave();
  renderAIStudio();
  const idx = c.msgs.length - 1,
    el = () => document.getElementById('ais-b' + idx);
  if (aisLocalAI()) {
    const system =
      ViloxAI.systemPrompt() +
      '\n\nCurrent mode — ' +
      mode.name +
      ': ' +
      mode.prompt +
      '\nYou may use markdown: headings, **bold**, lists and fenced code blocks.';
    try {
      const s = ViloxAI.chatStream({
        messages: aisApiMessages(c).concat([]),
        system,
        onText: (t) => {
          bot.text = t;
          const e = el();
          if (e) {
            e.innerHTML = aisMd(t);
            const b = document.getElementById('ais-msgs');
            if (b && b.scrollHeight - b.scrollTop - b.clientHeight < 160)
              b.scrollTop = b.scrollHeight;
          }
        },
      });
      AIS.stream = s.stream;
      const res = await s.done;
      if (res.stop === 'refusal') {
        bot.text =
          "I can't help with that one — but I'm happy to help you learn about something else!";
        bot.err = true;
      } else {
        bot.text = res.text;
        bot.content = res.content;
        bot.source = res.source;
        bot.sourceLabel = res.sourceLabel;
        if (res.stop === 'max_tokens') bot.text += '\n\n*(Answer cut short — ask me to continue.)*';
      }
    } catch (err) {
      bot.text = ViloxAI.errorText(err);
      bot.err = true;
      if (err && err.name === 'AbortError' && bot.text) {
        bot.err = true;
      }
    }
  } else {
    bot.html = await aisOffline(text);
    bot.text = '';
  }
  delete bot.pending;
  AIS.busy = false;
  AIS.stream = null;
  aisSave();
  renderAIStudio();
  if (TR.lang !== 'en' && bot.html)
    setTimeout(() => translateDOM(document.getElementById('ais-msgs'), true), 200);
}
function aisStop() {
  if (AIS.stream) {
    try {
      AIS.stream.abort();
    } catch (e) {}
  }
}
function aisRegen() {
  const c = aisChat();
  if (AIS.busy || c.msgs.length < 2) return;
  c.msgs.pop();
  const u = c.msgs.pop();
  if (u.api) {
    AIS.ctx = { title: u.ctx, text: u.api.split('"""')[1] || '' };
  }
  aisSend(u.text);
}
// Built-in engine: run Vilox's supported skills and capture what it would have said in the small chat.
function aisOffline(q) {
  return new Promise((resolve) => {
    const got = [];
    let timer = null,
      finished = false;
    const real = addMsg;
    const finish = () => {
      if (finished) return;
      finished = true;
      addMsg = real;
      clearTimeout(hard);
      resolve(
        got.length
          ? got.join('<hr class="my-3 border-slate-200">')
          : 'Sorry — I could not find an answer to that. Try asking another way, or ask the site owner to start local DeepSeek.',
      );
    };
    addMsg = function (who, html) {
      if (who === 'bot') {
        got.push(html);
        clearTimeout(timer);
        timer = setTimeout(finish, 500);
      } else real.apply(this, arguments);
    };
    const hard = setTimeout(finish, 15000);
    Promise.resolve()
      .then(() => libroSmartReply(q))
      .catch(() => finish());
  });
}
function aisSpeechLang() {
  const lang = String((TR && TR.lang) || 'en').toLowerCase();
  const prefs = window.SpeechPrefs && SpeechPrefs.get ? SpeechPrefs.get() : {};
  const accent = prefs.accent && prefs.accent[lang.split('-')[0]];
  const defaults = {
    en: 'en-US',
    bn: 'bn-BD',
    hi: 'hi-IN',
    ur: 'ur-PK',
    ar: 'ar-SA',
    es: 'es-ES',
    fr: 'fr-FR',
    de: 'de-DE',
    zh: 'zh-CN',
    ja: 'ja-JP',
    ko: 'ko-KR',
    pt: 'pt-BR',
    ru: 'ru-RU',
    tr: 'tr-TR',
    id: 'id-ID',
  };
  return accent || defaults[lang.split('-')[0]] || lang;
}
function aisMicStatus(message) {
  const status = document.getElementById('ais-mic-status');
  if (status) status.textContent = message;
}
// Keep recognition text editable; show interim words, then leave the final transcript for review before sending.
function aisMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    aisMicStatus('Voice input is not supported here. Type instead.');
    return;
  }
  if (AIS.listening && AIS.rec) {
    AIS.rec.stop();
    return;
  }
  const r = new SR();
  AIS.rec = r;
  r.lang = aisSpeechLang();
  r.interimResults = true;
  r.continuous = false;
  r.maxAlternatives = 3;
  const input = document.getElementById('ais-input'),
    btn = document.getElementById('ais-mic');
  const draft = input ? input.value.trim() : '';
  r.onresult = (e) => {
    const finalParts = [],
      interimParts = [];
    for (let i = 0; i < e.results.length; i++) {
      const alternatives = Array.from(e.results[i]);
      alternatives.sort((a, b) => (b.confidence || 0) - (a.confidence || 0));
      const words =
        alternatives[0] && alternatives[0].transcript ? alternatives[0].transcript.trim() : '';
      if (words) (e.results[i].isFinal ? finalParts : interimParts).push(words);
    }
    const transcript = [...finalParts, ...interimParts].join(' ').trim();
    if (input)
      input.value = [draft, transcript].filter(Boolean).join(draft && transcript ? ' ' : '');
    aisMicStatus(finalParts.length ? 'Review the words, then press Send.' : 'Listening…');
  };
  r.onend = () => {
    if (AIS.rec !== r) return;
    AIS.listening = false;
    AIS.rec = null;
    if (btn) {
      btn.textContent = '🎤';
      btn.setAttribute('aria-label', 'Start voice input');
    }
    if (!document.getElementById('ais-mic-status')?.textContent) aisMicStatus('');
  };
  r.onerror = (e) => {
    AIS.listening = false;
    if (btn) {
      btn.textContent = '🎤';
      btn.setAttribute('aria-label', 'Start voice input');
    }
    const messages = {
      'not-allowed': 'Microphone blocked. Allow it in browser settings.',
      'service-not-allowed': 'Microphone blocked. Allow it in browser settings.',
      'no-speech': 'I didn’t hear speech. Tap 🎤 and try again.',
      network: 'Voice recognition needs internet. Type instead.',
      'audio-capture': 'No microphone was found. Check your device or type instead.',
    };
    aisMicStatus(
      messages[e.error] ||
        (e.error === 'aborted' ? '' : 'Voice input stopped. You can type instead.'),
    );
  };
  AIS.listening = true;
  btn.textContent = '🔴';
  btn.setAttribute('aria-label', 'Stop voice input');
  aisMicStatus(`Listening in ${r.lang}…`);
  try {
    r.start();
  } catch (e) {
    AIS.listening = false;
    AIS.rec = null;
    btn.textContent = '🎤';
    btn.setAttribute('aria-label', 'Start voice input');
    aisMicStatus('Could not start the microphone. Tap 🎤 to retry.');
  }
}
// Buttons inside built-in answers ("Tell me more", "Quiz me") continue in the studio when it is open.
const _chipAskAIS = typeof chipAsk === 'function' ? chipAsk : null;
if (_chipAskAIS)
  chipAsk = function (t) {
    if (!document.getElementById('screen-aistudio').classList.contains('hidden')) return aisSend(t);
    return _chipAskAIS.apply(this, arguments);
  };

/* ---------- register the screen ---------- */
SCREENS.aistudio = 'screen-aistudio';
NAV_FOR.aistudio = 'aistudio';
const _showScreenAIS = showScreen;
showScreen = function (name) {
  _showScreenAIS(name);
  if (name === 'aistudio') renderAIStudio();
};
GUIDE.splice(1, 0, {
  id: 'aistudio',
  icon: '🤖',
  title: 'AI Studio (advanced AI chat)',
  screen: 'aistudio',
  what: 'A full-screen AI assistant with 8 modes: Tutor, Homework helper (step-by-step hints), Quiz master, Explain simply, Coding helper, Writing coach, Language partner and Exam revision. It keeps many chats, streams answers as they are written, reads answers aloud and understands your voice. When the server has DeepSeek connected, each mode gets full conversational answers; otherwise it uses built-in lesson and reference helpers (lessons, Wikipedia, maths, translation).',
  steps: [
    'Open 🤖 AI in the top bar.',
    'Pick a mode on the left (on phones tap ☰), then type or tap a suggestion.',
    'Enter sends, Shift+Enter makes a new line, 🎤 lets you speak.',
    '⏹ Stop ends a long answer; ↻ Regenerate asks again; 📋 copies; 🔊 reads aloud.',
    'On any lesson, tap 🤖 Ask AI about this lesson to chat about exactly what you are reading.',
    '⚙️ AI settings shows the server-managed DeepSeek connection status.',
  ],
  example:
    'Homework helper → "Solve 3x + 7 = 22 step by step" → the AI gives one hint at a time and checks your answers.',
});
