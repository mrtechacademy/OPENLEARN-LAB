/* ==================== FEEDBACK, BUG REPORTS & QUICK FIXES ====================
   A 🐞 button on every screen opens a form to report a bug, a problem, an idea or praise.
   Reports are saved in this browser (there is no server) and can be downloaded or copied to share.
   Recent errors are captured automatically so a report can include them, and one-click fixes
   solve the most common problems (stuck translation, broken game code, slow games…). */

const FB = { errors: [] };
function fbStore() {
  store.feedback = store.feedback || [];
  return store.feedback;
}
function fbLogError(msg) {
  FB.errors.push({ t: new Date().toISOString(), msg: String(msg).slice(0, 300) });
  if (FB.errors.length > 20) FB.errors.shift();
}
window.addEventListener('error', (e) =>
  fbLogError(
    (e.message || 'Error') +
      (e.filename ? ' @' + e.filename.split('/').pop() + ':' + e.lineno : ''),
  ),
);
window.addEventListener('unhandledrejection', (e) =>
  fbLogError('Promise: ' + ((e.reason && e.reason.message) || e.reason)),
);

function fbScreen() {
  const s = Object.entries(SCREENS).find(([k, id]) => {
    const el = document.getElementById(id);
    return el && !el.classList.contains('hidden');
  });
  return s ? s[0] : 'library';
}
function fbWhere() {
  const s = fbScreen();
  if (s === 'lesson' && LIB[state.topic])
    return 'Lesson: ' + LIB[state.topic].n + ' — ' + LIB[state.topic].L[state.idx].t;
  if (s === 'topic' && LIB[state.topic]) return 'Subject: ' + LIB[state.topic].n;
  if (s === 'gamelab' && typeof glGame === 'function') return 'Game Lab: ' + glGame().n;
  if (s === 'reader' && typeof RD !== 'undefined' && RD.book) return 'Book: ' + RD.book.t;
  return 'Screen: ' + s;
}
function fbDiag() {
  return {
    url: location.href.split('#')[0],
    screen: fbScreen(),
    language: TR.lang || 'en',
    browser: navigator.userAgent,
    viewport: innerWidth + '×' + innerHeight,
    online: navigator.onLine,
    fastMode: !!store.gamelabFast,
    recentErrors: FB.errors.slice(-8),
  };
}
const FB_KINDS = { bug: '🐞 Bug', problem: '⚠️ Problem', idea: '💡 Idea', praise: '❤️ Praise' };
let fbState = { kind: 'bug', stars: 0, tab: 'new', where: '' };
function openFeedback(opts) {
  opts = opts || {};
  fbState = { kind: opts.kind || 'bug', stars: 0, tab: 'new', where: opts.where || fbWhere() };
  renderFeedback();
  document.getElementById('fb-modal').classList.remove('hidden');
}
function closeFeedback() {
  document.getElementById('fb-modal').classList.add('hidden');
}
function renderFeedback() {
  const list = fbStore(),
    body = document.getElementById('fb-body');
  const tabBtn = (k, l) =>
    `<button onclick="fbState.tab='${k}';renderFeedback()" class="px-3 py-1.5 rounded-lg text-sm font-bold ${fbState.tab === k ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">${l}</button>`;
  let html = `<div class="flex items-center gap-2 mb-4">${tabBtn('new', '✍️ New report')}${tabBtn('fix', '🛠 Quick fixes')}${tabBtn('mine', '📂 My reports (' + list.length + ')')}</div>`;
  if (fbState.tab === 'new') {
    html += `<h2 class="text-xl font-extrabold text-slate-900">Tell us what happened</h2>
      <p class="text-sm text-slate-500 mt-1 mb-3">Bugs, problems, ideas or things you love — every report helps make the site better.</p>
      <div class="flex flex-wrap gap-2 mb-3">${Object.entries(FB_KINDS)
        .map(
          ([k, l]) =>
            `<button onclick="fbState.kind='${k}';renderFeedback()" class="px-3 py-1.5 rounded-full text-sm font-bold border ${fbState.kind === k ? 'bg-violet-600 text-white border-violet-600' : 'bg-white text-slate-600 border-slate-200'}">${l}</button>`,
        )
        .join('')}</div>
      <label class="text-xs font-bold text-slate-500">Where?</label>
      <input id="fb-where" value="${escHtml(fbState.where)}" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mb-3 mt-1">
      <label class="text-xs font-bold text-slate-500">${fbState.kind === 'bug' || fbState.kind === 'problem' ? 'What went wrong? What did you expect to happen?' : fbState.kind === 'idea' ? 'What is your idea?' : 'What do you like?'}</label>
      <textarea id="fb-text" rows="4" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mt-1 mb-3" placeholder="${fbState.kind === 'bug' ? 'e.g. In Neon Slope the ball falls through the track after level 3' : 'Write here…'}"></textarea>
      <div class="flex items-center gap-1 mb-3"><span class="text-xs font-bold text-slate-500 mr-2">Rating</span>${[1, 2, 3, 4, 5].map((n) => `<button onclick="fbState.stars=${n};document.querySelectorAll('.fb-star').forEach((b,i)=>b.style.opacity=i<${n}?1:.3)" class="fb-star text-2xl" style="opacity:${n <= fbState.stars ? 1 : 0.3}">⭐</button>`).join('')}</div>
      <label class="flex items-center gap-2 text-sm text-slate-600 mb-1"><input id="fb-diag" type="checkbox" checked class="w-4 h-4 accent-violet-600"> Include technical details (screen, browser, recent errors: ${FB.errors.length})</label>
      <div class="flex gap-2 mt-4"><button onclick="fbSubmit()" class="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-bold py-2.5 rounded-xl">Save report</button><button onclick="closeFeedback()" class="pbtn">Cancel</button></div>
      <p id="fb-msg" class="text-sm mt-3"></p>`;
  }
  if (fbState.tab === 'fix') {
    const inLab = fbScreen() === 'gamelab';
    const fix = (fn, t, d) =>
      `<button onclick="${fn}" class="text-left bg-white border border-slate-200 hover:border-violet-400 rounded-xl p-3"><b class="text-sm text-slate-900">${t}</b><span class="block text-xs text-slate-500 mt-0.5">${d}</span></button>`;
    html += `<h2 class="text-xl font-extrabold text-slate-900">🛠 Quick fixes</h2><p class="text-sm text-slate-500 mt-1 mb-3">Try these first — they solve most problems in one click.</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${inLab ? fix('closeFeedback();glOpenFix()', '🩺 Open the Bug Doctor', "Explains the game's error and can fix the code (also with AI).") : ''}
        ${inLab ? fix('closeFeedback();glRestoreNow()', "↺ Restore this game's original code", 'Undo your edits if the game stopped working.') : ''}
        ${fix("fbFix('fast')", '⚡ Turn ' + (store.gamelabFast ? 'off' : 'on') + ' Fast mode', 'Higher frame rate for games on slower devices.')}
        ${fix("fbFix('english')", '🔤 Switch the site to English', 'If a translation looks wrong or stuck.')}
        ${fix("fbFix('trcache')", '🧹 Clear saved translations', 'Translates everything again from scratch.')}
        ${fix("fbFix('covers')", '🖼 Reload book covers', 'If book covers look wrong or missing.')}
        ${fix("fbFix('reload')", '🔄 Reload the page', 'Fixes most screen glitches. Your progress is kept.')}
        ${fix("fbFix('backup')", '💾 Save a backup of my progress', 'Download your progress before trying bigger fixes.')}
      </div>
      <p id="fb-msg" class="text-sm mt-3"></p>`;
  }
  if (fbState.tab === 'mine') {
    html += `<h2 class="text-xl font-extrabold text-slate-900">📂 My reports</h2>
      <p class="text-sm text-slate-500 mt-1 mb-3">Reports are saved on this device. Download or copy them to send to the site's team (for example by email or chat).</p>
      <div class="flex flex-wrap gap-2 mb-3"><button onclick="fbExport('json')" class="pbtn">⬇️ Download (.json)</button><button onclick="fbExport('txt')" class="pbtn">⬇️ Download (.txt)</button><button onclick="fbCopy()" class="pbtn">📋 Copy all</button></div>
      <div class="space-y-2 max-h-[45vh] overflow-y-auto">${
        list.length
          ? list
              .slice()
              .reverse()
              .map(
                (r) => `<div class="border border-slate-200 rounded-xl p-3 bg-white">
        <div class="flex items-center gap-2 text-xs"><b>${FB_KINDS[r.kind] || r.kind}</b><span class="text-slate-400">${new Date(r.t).toLocaleString()}</span>${r.stars ? '<span>' + '⭐'.repeat(r.stars) + '</span>' : ''}
          <select onchange="fbStatus('${r.id}',this.value)" class="ml-auto border border-slate-200 rounded px-1 text-xs">${['open', 'fixed', 'closed'].map((s) => `<option ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
          <button onclick="fbDelete('${r.id}')" class="text-slate-400 hover:text-rose-500">✕</button></div>
        <div class="text-xs text-slate-500 mt-1">${escHtml(r.where)}</div><div class="text-sm text-slate-800 mt-1 whitespace-pre-wrap" data-notr>${escHtml(r.text)}</div>
        ${r.diag && r.diag.recentErrors && r.diag.recentErrors.length ? `<details class="mt-1 text-xs text-slate-500"><summary>${r.diag.recentErrors.length} error(s) attached</summary><pre class="whitespace-pre-wrap" data-notr>${escHtml(r.diag.recentErrors.map((e) => e.msg).join('\n'))}</pre></details>` : ''}</div>`,
              )
              .join('')
          : '<p class="text-sm text-slate-400 text-center py-6">No reports yet.</p>'
      }</div>`;
  }
  body.innerHTML = html;
}
function fbSubmit() {
  const text = document.getElementById('fb-text').value.trim(),
    msg = document.getElementById('fb-msg');
  if (text.length < 3) {
    msg.className = 'text-sm mt-3 text-rose-600';
    msg.textContent = 'Please write a few words first.';
    return;
  }
  const r = {
    id: 'f' + Date.now().toString(36),
    kind: fbState.kind,
    where: document.getElementById('fb-where').value.trim(),
    text,
    stars: fbState.stars,
    t: Date.now(),
    status: 'open',
  };
  if (document.getElementById('fb-diag').checked) r.diag = fbDiag();
  fbStore().push(r);
  save();
  beep(880, 0.12, 'triangle');
  fbState.tab = fbState.kind === 'bug' || fbState.kind === 'problem' ? 'fix' : 'mine';
  renderFeedback();
  const m = document.getElementById('fb-msg');
  if (m) {
    m.className = 'text-sm mt-3 text-emerald-700 font-bold';
    m.textContent =
      '✅ Thank you! Your report is saved' +
      (fbState.tab === 'fix' ? ' — meanwhile, these quick fixes may help:' : '.');
  }
}
function fbStatus(id, s) {
  const r = fbStore().find((x) => x.id === id);
  if (r) {
    r.status = s;
    save();
  }
}
function fbDelete(id) {
  store.feedback = fbStore().filter((x) => x.id !== id);
  save();
  renderFeedback();
}
function fbText() {
  return fbStore()
    .map(
      (r) =>
        `[${(FB_KINDS[r.kind] || r.kind).replace(/^\S+ /, '')}] ${new Date(r.t).toLocaleString()} · ${r.status}${r.stars ? ' · ' + r.stars + '/5' : ''}\nWhere: ${r.where}\n${r.text}${r.diag ? '\nTechnical: ' + r.diag.language + ' · ' + r.diag.viewport + ' · ' + r.diag.browser + (r.diag.recentErrors.length ? '\nErrors:\n  ' + r.diag.recentErrors.map((e) => e.msg).join('\n  ') : '') : ''}`,
    )
    .join('\n\n----------\n\n');
}
function fbExport(kind) {
  if (!fbStore().length) {
    trAlert('There are no reports yet.');
    return;
  }
  const txt =
    kind === 'json'
      ? JSON.stringify(fbStore(), null, 2)
      : 'OPENLEARN LAB — feedback & bug reports\n\n' + fbText();
  const blob = new Blob([txt], {
      type: kind === 'json' ? 'application/json' : 'text/plain;charset=utf-8',
    }),
    a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'openlearn-feedback.' + kind;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function fbCopy() {
  navigator.clipboard &&
    navigator.clipboard
      .writeText(fbText())
      .then(() => trAlert('Copied! Paste it into an email or message.'));
}
function fbFix(what) {
  const msg = (t) => {
    const m = document.getElementById('fb-msg');
    if (m) {
      m.className = 'text-sm mt-3 text-emerald-700 font-bold';
      m.textContent = t;
    }
  };
  if (what === 'fast') {
    store.gamelabFast = !store.gamelabFast;
    save();
    if (typeof glFastBtn === 'function') glFastBtn();
    msg(
      '⚡ Fast mode is now ' + (store.gamelabFast ? 'ON' : 'OFF') + '. Restart a game to feel it.',
    );
    renderFeedback();
  }
  if (what === 'english') {
    setSiteLang('en');
    msg('🔤 The site is back in English.');
  }
  if (what === 'trcache') {
    try {
      TR.cache = {};
      localStorage.removeItem('libro_tr_cache');
      Object.keys(localStorage)
        .filter((k) => /tr|transl/i.test(k) && !/libro_reader/.test(k))
        .forEach((k) => {
          localStorage.removeItem(k);
        });
    } catch (e) {}
    msg('🧹 Saved translations cleared. Pick a language again to re-translate.');
  }
  if (what === 'covers') {
    try {
      localStorage.removeItem('libro_covers');
    } catch (e) {}
    if (typeof BOOK_COVERS !== 'undefined') for (const k in BOOK_COVERS) delete BOOK_COVERS[k];
    msg('🖼 Book covers will reload the next time you open the Book Library.');
  }
  if (what === 'reload') {
    location.reload();
  }
  if (what === 'backup') {
    if (typeof downloadBackup === 'function') downloadBackup();
    msg('💾 Backup downloaded.');
  }
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeFeedback();
});
GUIDE.push({
  id: 'feedback',
  icon: '🐞',
  title: 'Report a bug, problem or idea',
  open: 'openFeedback()',
  what: 'Found something broken, confusing or slow — or have an idea? Tap 🐞 in the top bar on any screen. The report remembers where you were and can include technical details automatically. Quick fixes solve the most common problems in one click.',
  steps: [
    'Tap 🐞 in the top bar (or 🐞 above any game in the Game Lab).',
    'Choose Bug, Problem, Idea or Praise, write what happened, add a rating if you like.',
    'Keep "Include technical details" ticked so the report contains the screen, browser and any recent errors.',
    "After saving, try the 🛠 Quick fixes: Fast mode, switch to English, clear translations, reload, restore a game's code or open the Bug Doctor.",
    "📂 My reports lists everything you reported; download or copy them to send to the site's team, and mark each one open, fixed or closed.",
  ],
  example:
    'Game Lab → a game freezes → 🐞 → "Bug: the car stops after the first lap" → Save → 🩺 Bug Doctor explains the error.',
});
