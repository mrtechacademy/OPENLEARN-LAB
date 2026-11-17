/* ==================== QUIZ ARENA ==================== */
const KSHAPES = [
  { bg: '#e21b3c', sh: '▲' },
  { bg: '#1368ce', sh: '◆' },
  { bg: '#d89e00', sh: '●' },
  { bg: '#26890c', sh: '■' },
];
const Q_TIME = 20;
let quiz = null,
  quizSelTopic = 'all',
  quizCount = 10,
  cdTimer = null,
  audioCtx = null,
  quizNextTimer = null;
function beep(freq, dur, type, vol) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(),
      g = audioCtx.createGain();
    o.frequency.value = freq;
    o.type = type || 'sine';
    g.gain.value = vol || 0.12;
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}
function openQuizHome() {
  showScreen('quiz');
}
function renderQuizHome() {
  document.getElementById('quiz-topic-chips').innerHTML =
    `<button onclick="selQuizTopic('all')" class="qchip ${quizSelTopic === 'all' ? 'sel' : ''}">${moduleIcon('globe')} Mixed (all topics)</button>` +
    TOPIC_KEYS.map(
      (k) =>
        `<button onclick="selQuizTopic('${k}')" class="qchip ${quizSelTopic === k ? 'sel' : ''}">${topicIcon(k, 'sm')} ${LIB[k].n}</button>`,
    ).join('');
  document
    .querySelectorAll('.qcount')
    .forEach((b) => b.classList.toggle('sel', +b.dataset.n === quizCount));
  const entries = TOPIC_KEYS.concat('all')
    .map((k) =>
      store.quizBest[k] != null
        ? `<span class="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-full px-3 py-1 mr-1 mb-1">${LIB[k] ? topicIcon(k, 'sm') : moduleIcon('globe')} <b>${LIB[k] ? LIB[k].n : 'Mixed'}:</b> ${store.quizBest[k].toLocaleString()}</span>`
        : '',
    )
    .filter(Boolean);
  document.getElementById('quiz-best-list').innerHTML = entries.length
    ? entries.join('')
    : 'No best scores yet — play your first quiz!';
}
function selQuizTopic(k) {
  quizSelTopic = k;
  renderQuizHome();
}
function setQuizCount(n) {
  quizCount = n;
  renderQuizHome();
}
function launchQuiz() {
  startQuiz(quizSelTopic, quizCount);
}
// Fill-in-the-missing-word questions generated from lesson text (uses explore.js's cloze builder).
function lessonQuestions(key, n) {
  if (typeof buildClozeQuiz !== 'function') return [];
  const keys = key === 'all' ? TOPIC_KEYS : [key];
  // Many lessons at once, so wrong answers come from related lessons and are plausible.
  const text = shuffle(keys.flatMap((k) => LIB[k].L))
    .slice(0, n * 4)
    .map((L) => L._p || (L._p = stripHTML(L.b)))
    .join('\n');
  return buildClozeQuiz(text, n)
    .filter((q) => q.opts.length >= 3)
    .map((q) => ({
      q: `${q.before} _____ ${q.after}`,
      a: [q.ans, ...q.opts.filter((o) => o !== q.ans)].slice(0, 4),
      c: 0,
    }));
}
function startQuiz(key, count) {
  const authored =
    key === 'all' ? TOPIC_KEYS.flatMap((k) => QUIZ_BANK[k] || []) : QUIZ_BANK[key] || [];
  // Top up with questions made from the lessons themselves, so every quiz draws on every lesson in the subject.
  const pool = authored.concat(lessonQuestions(key, Math.max(count * 2, 20)));
  if (!pool || !pool.length) {
    trAlert('No questions available for this topic.');
    return;
  }
  const qs = shuffle(pool.slice())
    .slice(0, Math.min(count, pool.length))
    .map((q) => {
      const opts = shuffle(q.a.map((t, ix) => ({ t, ok: ix === q.c })));
      return { q: q.q, opts };
    });
  quiz = {
    key,
    count: qs.length,
    qs,
    i: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    res: [],
    timeLeft: Q_TIME,
    timer: null,
    locked: true,
    bots: ['Nova 🤖', 'Byte 🤖', 'Zap 🤖'].map((n) => ({
      name: n,
      skill: 0.45 + Math.random() * 0.35,
      score: 0,
    })),
  };
  showScreen('quiz-play');
  document.getElementById('quiz-leaderboard').innerHTML = '';
  renderQuizLeaderboard();
  runCountdown(() => renderQ());
}
function runCountdown(cb) {
  const ov = document.getElementById('quiz-countdown'),
    num = document.getElementById('quiz-countdown-num');
  ov.classList.remove('hidden');
  let n = 3;
  num.textContent = n;
  beep(600, 0.12);
  cdTimer = setInterval(() => {
    n--;
    if (n > 0) {
      num.textContent = n;
      num.classList.remove('kpop');
      void num.offsetWidth;
      num.classList.add('kpop');
      beep(600, 0.12);
    } else if (n === 0) {
      num.textContent = 'GO!';
      beep(900, 0.25);
    } else {
      clearInterval(cdTimer);
      ov.classList.add('hidden');
      cb();
    }
  }, 700);
}
function renderQ() {
  const q = quiz.qs[quiz.i];
  quiz.locked = false;
  quiz.timeLeft = Q_TIME;
  document.getElementById('quiz-qnum').textContent = `Q${quiz.i + 1}/${quiz.count}`;
  document.getElementById('quiz-score').textContent = quiz.score.toLocaleString();
  const qEl = document.getElementById('quiz-question');
  qEl.textContent = q.q;
  qEl.classList.remove('fadein');
  void qEl.offsetWidth;
  qEl.classList.add('fadein');
  document.getElementById('quiz-answers').innerHTML = q.opts
    .map((o, ix) => {
      const c = KSHAPES[ix % 4];
      return `<button id="kans-${ix}" onclick="answerQuiz(${ix})" class="k-btn fadein" style="background:${c.bg}"><span class="text-xl">${c.sh}</span><span>${o.t}</span></button>`;
    })
    .join('');
  document.getElementById('quiz-feedback').className = 'hidden';
  document.getElementById('quiz-streak').textContent =
    quiz.streak > 1 ? `🔥 ${quiz.streak} in a row — keep going!` : '';
  updateTimerUI();
  clearInterval(quiz.timer);
  quiz.timer = setInterval(() => {
    quiz.timeLeft -= 0.1;
    if (quiz.timeLeft <= 0) {
      quiz.timeLeft = 0;
      answerQuiz(-1);
      return;
    }
    updateTimerUI();
    if (Math.abs(quiz.timeLeft - Math.round(quiz.timeLeft)) < 0.05 && quiz.timeLeft <= 5)
      beep(880, 0.05, 'square', 0.06);
  }, 100);
}
function updateTimerUI() {
  const pct = Math.max(0, (quiz.timeLeft / Q_TIME) * 100);
  document.getElementById('quiz-timerbar').style.width = pct + '%';
  const t = document.getElementById('quiz-timertxt');
  t.textContent = Math.ceil(quiz.timeLeft) + 's';
  t.style.animation = quiz.timeLeft <= 5 ? 'timerpulse 1s infinite' : 'none';
}
function answerQuiz(ix) {
  if (!quiz || quiz.locked) return;
  quiz.locked = true;
  clearInterval(quiz.timer);
  const q = quiz.qs[quiz.i],
    timeLeft = quiz.timeLeft;
  const picked = ix >= 0 ? q.opts[ix] : null;
  const ok = !!(picked && picked.ok);
  let gained = 0;
  if (ok) {
    gained = Math.round(500 + 500 * (timeLeft / Q_TIME));
    quiz.streak++;
    quiz.bestStreak = Math.max(quiz.bestStreak, quiz.streak);
    quiz.correct++;
    if (quiz.streak > 1) gained += Math.min((quiz.streak - 1) * 100, 500);
    quiz.score += gained;
    beep(880, 0.15);
    setTimeout(() => beep(1318, 0.2), 140);
  } else {
    quiz.streak = 0;
    beep(180, 0.35, 'sawtooth', 0.12);
  }
  quiz.bots.forEach((b) => {
    if (Math.random() < b.skill) b.score += Math.round(400 + Math.random() * 600);
  });
  q.opts.forEach((o, i2) => {
    const btn = document.getElementById('kans-' + i2);
    if (!btn) return;
    if (o.ok) btn.classList.add('correct');
    else if (i2 === ix) btn.classList.add('wrong');
  });
  const fb = document.getElementById('quiz-feedback');
  fb.className =
    'mt-5 rounded-xl p-4 text-center font-bold fadein ' +
    (ok ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300');
  const correctTxt = q.opts.find((o) => o.ok).t;
  fb.innerHTML = ok
    ? `✅ Correct! <span class="text-yellow-300">+${gained.toLocaleString()} pts</span>${quiz.streak > 1 ? ` · 🔥 streak ×${quiz.streak}` : ''}`
    : ix < 0
      ? `⏰ Time's up! The answer: <span class="text-white">${correctTxt}</span>`
      : `❌ Not quite — the answer: <span class="text-white">${correctTxt}</span>`;
  if (ok) {
    const el = document.createElement('div');
    el.className = 'flyup';
    el.textContent = '+' + gained.toLocaleString();
    el.style.cssText =
      'position:absolute;left:50%;top:40%;z-index:50;color:#fde047;font-weight:900;font-size:28px;pointer-events:none;';
    document.getElementById('screen-quiz-play').appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
  document.getElementById('quiz-score').textContent = quiz.score.toLocaleString();
  renderQuizLeaderboard();
  quiz.res.push({ q: q.q, picked: picked ? picked.t : null, correct: correctTxt, ok, gained });
  const thisQuiz = quiz;
  clearTimeout(quizNextTimer);
  quizNextTimer = setTimeout(() => {
    // Ignore if the player quit or started a new quiz in the meantime.
    if (
      quiz !== thisQuiz ||
      document.getElementById('screen-quiz-play').classList.contains('hidden')
    )
      return;
    quiz.i++;
    if (quiz.i >= quiz.count) endQuiz();
    else renderQ();
  }, 1800);
}
function renderQuizLeaderboard() {
  const rows = [{ name: 'You', score: quiz.score, you: true }, ...quiz.bots].sort(
    (a, b) => b.score - a.score,
  );
  document.getElementById('quiz-leaderboard').innerHTML = rows
    .map(
      (r, i) => `
    <div class="flex-1 rounded-lg px-2 py-1.5 ${r.you ? 'bg-violet-500/30 text-violet-200' : 'bg-white/10 text-slate-300'} truncate">
      <span>${['🥇', '🥈', '🥉', ''][i] || ''} </span><b>${r.name}</b> <span class="opacity-75">${r.score.toLocaleString()}</span>
    </div>`,
    )
    .join('');
}
function endQuiz() {
  clearInterval(quiz.timer);
  const all = [{ name: 'You', score: quiz.score, you: true }, ...quiz.bots].sort(
    (a, b) => b.score - a.score,
  );
  const rank = all.findIndex((r) => r.you) + 1;
  const prevBest = store.quizBest[quiz.key] || 0;
  const isBest = quiz.score > prevBest;
  if (isBest) {
    store.quizBest[quiz.key] = quiz.score;
    save();
  }
  document.getElementById('quiz-result-label').textContent =
    `${quiz.key === 'all' ? 'Mixed' : LIB[quiz.key].n} · ${quiz.count} questions`;
  document.getElementById('podium').innerHTML = buildPodium(all);
  const stat = (v, l, e) =>
    `<div class="bg-white/10 border border-white/10 rounded-xl p-3 text-center"><div class="text-xl">${e}</div><div class="text-lg font-black">${v}</div><div class="text-[11px] text-slate-400">${l}</div></div>`;
  document.getElementById('quiz-result-stats').innerHTML =
    stat(quiz.score.toLocaleString(), 'Final score', '🏆') +
    stat(Math.round((quiz.correct / quiz.count) * 100) + '%', 'Accuracy', '🎯') +
    stat('×' + quiz.bestStreak, 'Best streak', '🔥') +
    stat('#' + rank, 'Rank', '🚩');
  document.getElementById('quiz-newbest').classList.toggle('hidden', !isBest);
  document.getElementById('quiz-review').innerHTML = quiz.res
    .map(
      (r, i) => `
    <div class="rounded-xl border border-slate-700 bg-slate-800/60 p-3">
      <div class="text-sm font-bold ${r.ok ? 'text-emerald-400' : 'text-rose-400'}">${r.ok ? '✅' : '❌'} ${i + 1}. ${r.q}</div>
      <div class="text-xs text-slate-400 mt-1">Your answer: <span class="${r.ok ? 'text-emerald-300' : 'text-rose-300'}">${r.picked || '— (timed out)'}</span></div>
      ${r.ok ? '' : `<div class="text-xs text-slate-400">Correct answer: <span class="text-white">${r.correct}</span></div>`}
    </div>`,
    )
    .join('');
  showScreen('quiz-result');
  if (isBest) confetti();
}
function buildPodium(all) {
  const meds = ['🥇', '🥈', '🥉'],
    hs = ['h-40', 'h-28', 'h-20'],
    gs = [
      'from-yellow-400 to-amber-500',
      'from-slate-400 to-slate-600',
      'from-amber-700 to-amber-900',
    ];
  const col = (r, rank) =>
    r
      ? `<div class="w-24 sm:w-32 flex flex-col items-center">
      <div class="text-2xl mb-1">${r.you ? '🙂' : '🤖'}</div>
      <div class="text-xs font-bold ${r.you ? 'text-violet-300' : 'text-slate-300'} text-center truncate w-full">${r.name}</div>
      <div class="text-sm font-black">${r.score.toLocaleString()}</div>
      <div class="${hs[rank]} w-full mt-2 rounded-t-xl bg-gradient-to-t ${gs[rank]} flex items-start justify-center pt-2 text-xl">${meds[rank]}</div>
    </div>`
      : '<div class="w-24 sm:w-32"></div>';
  return col(all[1], 1) + col(all[0], 0) + col(all[2], 2);
}
function confetti() {
  const chars = ['🎉', '🎊', '⭐', '🏆', '✨', '💥'];
  for (let i = 0; i < 36; i++) {
    const s = document.createElement('span');
    s.className = 'confetti';
    s.textContent = chars[i % chars.length];
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDuration = 2.4 + Math.random() * 2 + 's';
    s.style.animationDelay = Math.random() * 0.8 + 's';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 5500);
  }
}
function quitQuiz() {
  if (quiz && quiz.timer) clearInterval(quiz.timer);
  clearTimeout(quizNextTimer);
  showScreen('quiz');
}

/* ==================== LIBRO AI CHATBOT ==================== */
let chatStarted = false;
const CHAT_CHIPS = [
  'How do black holes work?',
  'Translate good morning to Bangla',
  'What is 15% of 240?',
  'Define curiosity',
  'Quiz me',
  'Open the Game Lab',
  'Recommend a lesson',
];
function toggleChat() {
  const p = document.getElementById('chat-panel');
  if (!p.classList.contains('hidden')) {
    closeChat(true);
    return;
  }
  p.classList.remove('hidden');
  document.getElementById('vilox-chat-toggle').setAttribute('aria-expanded', 'true');
  if (!chatStarted) {
    chatStarted = true;
    botSay(
      `Hi! I'm <b>Vilox</b> 🤖, your learning assistant. I can help with lesson topics, supported skills, translation, definitions, maths, quizzes, and site features. When advanced AI is connected, I can help with a wider range of questions.<br><br>Try: <i>"Explain photosynthesis"</i>, <i>"translate thank you to Spanish"</i>, or <i>"quiz me"</i>. Tap ⚙️ to check AI settings.`,
    );
    renderChips();
  }
  document.getElementById('chat-input').focus({ preventScroll: true });
}
function closeChat(restoreFocus = false) {
  const panel = document.getElementById('chat-panel');
  if (panel.classList.contains('hidden')) return;
  panel.classList.add('hidden');
  const trigger = document.getElementById('vilox-chat-toggle');
  trigger.setAttribute('aria-expanded', 'false');
  if (restoreFocus) trigger.focus({ preventScroll: true });
}
document.getElementById('chat-panel').addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeChat(true);
});
function addMsg(who, html) {
  const body = document.getElementById('chat-body');
  const div = document.createElement('div');
  div.className = 'flex gap-2 items-start' + (who === 'user' ? ' flex-row-reverse' : '');
  div.innerHTML = `<div class="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-sm ${who === 'bot' ? 'bg-violet-100 text-violet-600' : 'bg-emerald-100 text-emerald-600'}">${who === 'bot' ? '🤖' : '🙂'}</div>
    <div class="${who === 'bot' ? 'bg-white border border-slate-200 text-slate-700' : 'bg-emerald-500 text-white'} rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed max-w-[80%] shadow-sm">${html}</div>`;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}
function botSay(html) {
  const body = document.getElementById('chat-body');
  const t = document.createElement('div');
  t.className = 'flex gap-2 items-start';
  t.innerHTML =
    '<div class="w-7 h-7 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-sm shrink-0">🤖</div><div class="bg-white border border-slate-200 rounded-2xl px-3.5 py-3 shadow-sm text-slate-400 text-[13px]">● ● ●</div>';
  body.appendChild(t);
  body.scrollTop = body.scrollHeight;
  setTimeout(
    () => {
      t.remove();
      addMsg('bot', html);
      if (TR.lang !== 'en')
        setTimeout(() => translateDOM(document.getElementById('chat-body'), true), 250);
    },
    500 + Math.random() * 600,
  );
}
function renderChips() {
  document.getElementById('chat-chips').innerHTML = CHAT_CHIPS.map(
    (c) =>
      `<button onclick="chipAsk('${c.replace(/'/g, "\\'")}')" class="text-[11px] font-bold text-violet-700 bg-violet-50 border border-violet-200 rounded-full px-3 py-1 hover:bg-violet-100 transition shrink-0">${c}</button>`,
  ).join('');
}
function chipAsk(q) {
  addMsg('user', escHtml(q));
  botReply(q);
}
function sendChat() {
  const inp = document.getElementById('chat-input');
  const txt = inp.value.trim();
  if (!txt) return;
  addMsg('user', escHtml(txt));
  inp.value = '';
  botReply(txt);
}
function lessonCardHtml(h) {
  const L = h.L,
    T = LIB[h.k];
  return `📖 <b>${escHtml(L.t)}</b> <span class="text-[11px] text-slate-400">(${topicIcon(h.k, 'sm')} ${T.n} · ${L.m} min)</span><br><br>${escHtml(stripHTML(L.b)).slice(0, 320)}…<br><br>💡 <b>${escHtml(L.i)}</b><br><br><button onclick="openLessonFromChat('${h.k}',${h.i})" class="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg">Open this lesson →</button>`;
}
function openLessonFromChat(k, i) {
  openLesson(k, i);
}
function randomPick() {
  const k = TOPIC_KEYS[Math.floor(Math.random() * TOPIC_KEYS.length)];
  const i = Math.floor(Math.random() * LIB[k].L.length);
  return { k, i, L: LIB[k].L[i] };
}
const TOPIC_ALIASES = {
  arduino: ['arduino'],
  esp32: ['esp32', 'esp 32'],
  blender: ['blender', '3d modeling', '3d'],
  webdev: ['web dev', 'web development', 'website', 'html', 'css', 'javascript', 'web design'],
  gamedev: ['game dev', 'game development', 'gaming', 'unity', 'godot', 'unreal', 'make a game'],
};
function botReply(q) {
  const ql = q.toLowerCase();
  if (/^(hi|hello|hey|salam|assalam|hola)\b/.test(ql)) {
    botSay(
      'Hello! 👋 I\'m Vilox, your learning assistant. Ask me about a lesson, site feature, translation, maths, or quiz. You can also say <b>"surprise me"</b> for a lesson recommendation.',
    );
    return;
  }
  if (/(what can you do|who are you|help me|what do you know)/.test(ql)) {
    botSay(
      `Here's what I can do 🤖:<br>• 📚 Answer from <b>${TOTAL_LESSONS} lessons</b> across ${TOPIC_KEYS.length} subjects<br>• 🎯 Recommend and open lessons for you<br>• ⚡ Take you to the <b>Coding Academy</b> to write real Processing code<br>• 💾 Explain saving, restoring and resetting your work<br>• 🌐 Explain translation, read-aloud and the on-screen keyboard<br>• 🎮 Tell you how the Quiz Arena works<br><br>Try: <i>"What is Arduino?"</i> · <i>"teach me about black holes"</i> · <i>"recommend a lesson"</i>`,
    );
    return;
  }
  if (
    /(academy|processing|p5|creative coding|write code|coding|practice code|live canvas)/.test(ql)
  ) {
    botSay(
      `⚡ <b>The InclusiveCode Academy</b><br><br>A hands-on coding lab right inside OPENLEARN LAB:<br>• 🎨 8 Processing (p5.js) lessons — from a glowing circle to a playable Pong game<br>• 🌐 An HTML/CSS mode with a live preview<br>• ▶ A live canvas that runs your code instantly<br>• 📞 A hands-free AI voice mentor in 12 languages<br><br><button onclick="openAcademy()" class="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg">Open the Coding Academy →</button>`,
    );
    return;
  }
  if (/(surprise|random|any fact|teach me something|give me something)/.test(ql)) {
    botSay("🎲 Here's something worth knowing:<br><br>" + lessonCardHtml(randomPick()));
    return;
  }
  if (/(recommend|suggest|what should (i|we) (learn|read|study)|what to learn)/.test(ql)) {
    // Prefer a lesson the learner hasn't finished yet.
    const unread = TOPIC_KEYS.flatMap((k) => LIB[k].L.map((L, i) => ({ k, i, L }))).filter(
      (h) => !store.learned[h.k + '-' + h.i],
    );
    const p = unread.length ? unread[Math.floor(Math.random() * unread.length)] : randomPick();
    botSay(
      `Based on what you haven't explored yet, here's a great next step:<br><br>${lessonCardHtml(p)}<br><br>Want another? Just say <b>"recommend"</b> again 🎯`,
    );
    return;
  }
  if (/(save|backup|restore my)/.test(ql)) {
    botSay(
      '💾 <b>Saving your work:</b><br><br>Your progress auto-saves in this browser. To move it to another device:<br>1. Open <b>My Work</b> (💾 card on the home screen)<br>2. <b>Save Backup File</b> — downloads a small .json file (it includes your saved Coding Academy sketch too)<br>3. On the other device, choose <b>Restore from File</b><br><br>You can also copy a backup code and paste it. Reset Everything is there too — careful, it wipes everything!',
    );
    return;
  }
  if (/(quiz|kahoot|score|points)/.test(ql)) {
    botSay(
      "🎮 <b>The Quiz Arena:</b><br><br>A Kahoot-style game — 20 seconds per question, 4 colored answers.<br>• Answer fast = more points (up to 1000)<br>• 🔥 Streaks give bonus points<br>• You compete against 3 bots live<br>• Best scores are saved per subject<br><br>Open it from the home screen or ask me to open a subject's quiz.",
    );
    return;
  }
  if (/(video|youtube|watch)/.test(ql)) {
    botSay(
      `🎬 <b>The Video Zone</b> has our featured OPENLEARN LAB video plus 100+ educational channels — Dr. Binocs, Mark Rober, Kurzgesagt and more, sorted by subject.<br><br><button onclick="toggleChat(); showScreen('videos')" class="bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg">Open Video Zone →</button>`,
    );
    return;
  }
  if (/(translate|language|bangla|bengali|hindi|arabic|spanish)/.test(ql)) {
    botSay(
      "🌐 <b>Translation:</b><br><br>Tap the 🌐 button anywhere and pick from <b>110 languages</b> — the whole site (lessons, buttons, quizzes, even my answers) changes language. First-time translation needs internet, then it's cached and instant.<br><br>There's also 🔊 read-aloud in lessons and a ⌨️ on-screen keyboard for typing without a physical one.",
    );
    return;
  }
  if (/(keyboard)/.test(ql)) {
    botSay(
      '⌨️ <b>The on-screen keyboard:</b><br><br>Tap the floating ⌨️ button — a full keyboard appears at the bottom. Tap any text box (search, language picker, or this chat) and type by tapping keys. Works on touch screens and any browser, no install needed.',
    );
    return;
  }
  if (/(offline|internet|no wifi|data)/.test(ql)) {
    botSay(
      '📶 <b>Internet and data:</b><br><br>The site needs an internet connection to load. Once a page is open, lessons, quizzes and reading tools keep working on a slow connection, and your progress is saved on this device. Translation, Explore, videos and AI answers need a live connection. To move your progress to another device, save a backup file from <b>My Work</b>.',
    );
    return;
  }
  // subject overview
  let subjectKey = null;
  TOPIC_KEYS.forEach((k) => {
    if (ql.includes(LIB[k].n.toLowerCase())) subjectKey = subjectKey || k;
  });
  if (!subjectKey) {
    Object.keys(TOPIC_ALIASES).forEach((k) => {
      TOPIC_ALIASES[k].forEach((a) => {
        if (ql.includes(a)) subjectKey = subjectKey || k;
      });
    });
  }
  if (
    subjectKey &&
    /(what is|about|teach|learn|list|show|lessons|start|overview|subject)/.test(ql)
  ) {
    const T = LIB[subjectKey];
    const firstSix = T.L.slice(0, 6)
      .map((L, i) => `${i + 1}. ${L.t}`)
      .join('<br>');
    botSay(
      `${topicIcon(subjectKey, 'sm')} <b>${T.n}</b> — ${T.L.length} lessons<br><br>${T.tag}<br><br>${firstSix}<br>…and ${T.L.length - 6} more.<br><br><button onclick="openTopicFromChat('${subjectKey}')" class="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg">Open ${T.n} →</button>`,
    );
    return;
  }
  // lesson search
  const { results } = searchLessons(q, 'all');
  if (results.length) {
    let html = lessonCardHtml(results[0]);
    if (results.length > 1) {
      html += `<br><div class="mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-400">Also found: ${results
        .slice(1, 4)
        .map((r) => escHtml(r.L.t))
        .join(' · ')}</div>`;
    }
    botSay(html);
    return;
  }
  botSay(
    `I couldn't find a reliable answer for <b>${escHtml(q)}</b> in the lessons I can access right now. I don't want to guess.<br><br>Try asking about a specific lesson topic, or choose a subject such as <b>Arduino, ESP32, Blender, web development, game development, science, history, or languages</b>. You can also say <b>"recommend a lesson"</b> to browse the library.`,
  );
}
function openTopicFromChat(k) {
  openTopic(k);
}

/* ==================== INIT ==================== */
document.getElementById('lib-search').value = '';
renderHome();
applyPrefs();
renderKeys();
updateLangPill();
refreshIcons();
trMo.observe(document.body, { childList: true, subtree: true, characterData: true });
if (TR.lang !== 'en') {
  setTimeout(() => translateDOM(visibleRoot()), 500);
}
// Deep links: index.html#videos, #explore, #gamelab … open that screen directly.
// Runs after every script (including explore/translator/gamelab) has loaded.
document.addEventListener('DOMContentLoaded', () => {
  const h = (location.hash || '').slice(1);
  if (
    [
      'videos',
      'quiz',
      'reading',
      'settings',
      'explore',
      'translate',
      'gamelab',
      'guide',
      'books',
      'study',
    ].includes(h)
  )
    showScreen(h);
});
