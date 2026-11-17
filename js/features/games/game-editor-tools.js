/* ==================== GAME LAB TOOLS: Fast mode, Bug Doctor and AI fixes ==================== */

function glToggleFast() {
  store.gamelabFast = !store.gamelabFast;
  save();
  glFastBtn();
  glLog(
    store.gamelabFast
      ? '⚡ Fast mode ON — less smoothing, more frames per second.'
      : '⚡ Fast mode OFF — best picture quality.',
  );
  glRun();
}
function glFastBtn() {
  const b = document.getElementById('gl-fast');
  if (!b) return;
  b.style.background = store.gamelabFast ? '#f59e0b' : '';
  b.style.color = store.gamelabFast ? '#fff' : '';
}
const _renderGameLabTools = renderGameLab;
renderGameLab = function () {
  _renderGameLabTools();
  glFastBtn();
};

// The Bug Doctor explains the last error in plain words and checks that brackets are balanced.
function glDiagnose(code, err) {
  const tips = [],
    pairs = { '(': ')', '[': ']', '{': '}' },
    stack = [];
  let line = 1,
    inStr = null,
    bad = null;
  for (let i = 0; i < code.length && !bad; i++) {
    const ch = code[i];
    if (ch === '\n') line++;
    if (inStr) {
      if (ch === '\\') {
        i++;
        continue;
      }
      if (ch === inStr) inStr = null;
      else if (ch === '\n' && inStr !== '`') inStr = null;
      continue;
    }
    if (ch === '/' && code[i + 1] === '/') {
      while (i < code.length - 1 && code[i + 1] !== '\n') i++;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inStr = ch;
      continue;
    }
    if (pairs[ch]) stack.push([ch, line]);
    else if (ch === ')' || ch === ']' || ch === '}') {
      const top = stack.pop();
      if (!top || pairs[top[0]] !== ch)
        bad = 'Line ' + line + ': this "' + ch + '" does not match an opening bracket.';
    }
  }
  if (bad) tips.push('🧩 ' + bad);
  else if (stack.length) {
    const s = stack[stack.length - 1];
    tips.push('🧩 Line ' + s[1] + ': a "' + s[0] + '" is never closed.');
  }
  const m = err && err.match(/Line (\d+): (.*)/),
    msg = m ? m[2] : err || '',
    ln = m ? m[1] : null,
    at = ln ? ' (line ' + ln + ')' : '';
  if (/is not defined/.test(msg)) {
    const v = (msg.match(/(\w+) is not defined/) || [])[1];
    tips.push(
      '🔤 "' +
        v +
        '" is used but never created' +
        at +
        '. Check the spelling — capital letters matter — or create it with let or const.',
    );
  }
  if (/Unexpected (token|end|identifier|string|number)|missing \)|Invalid or unexpected/.test(msg))
    tips.push(
      '✏️ There is a typing mistake' +
        (ln ? ' near line ' + ln : '') +
        ': look for a missing bracket, comma or quote mark.',
    );
  if (/is not a function/.test(msg))
    tips.push(
      '📞 Something is used like a function but is not one' +
        at +
        '. Check its name and the brackets after it.',
    );
  if (/Cannot read propert|Cannot set propert/.test(msg))
    tips.push(
      '📦 The code uses a value that does not exist yet' +
        at +
        '. Make sure the object is created before it is used.',
    );
  if (/before initialization/.test(msg))
    tips.push(
      '⏱ A variable is used before the line that creates it' +
        at +
        '. Move its let/const line higher up.',
    );
  if (/already been declared/.test(msg))
    tips.push('👯 The same name is created twice' + at + '. Rename one of them.');
  if (/Maximum call stack/.test(msg))
    tips.push(
      '🔁 A function keeps calling itself forever' + at + '. Add a condition that stops it.',
    );
  if (!tips.length && !err)
    tips.push(
      '✅ No errors were reported. If the game still misbehaves, describe the problem below or try a quick fix.',
    );
  if (!tips.length) tips.push('❓ ' + msg);
  return tips;
}
function glOpenFix() {
  const g = glGame(),
    code = document.getElementById('gl-code').value,
    edited = !!glSaved()[g.id];
  const tips = glDiagnose(code, GL.lastErr),
    aiOn = !!(window.ViloxAI && window.ViloxAI.enabled());
  const m = document.getElementById('gl-fix');
  m.querySelector('#gl-fix-body').innerHTML = `
    <h2 class="text-xl font-extrabold text-slate-900">🛠 Bug Doctor — ${escHtml(g.n)}</h2>
    <p class="text-sm text-slate-500 mt-1 mb-3">${GL.lastErr ? 'Last error: <code class="text-rose-600 bg-rose-50 px-1 rounded" data-notr>' + escHtml(GL.lastErr) + '</code>' : 'No error has been reported in this run.'}</p>
    <ul class="space-y-1.5 text-sm text-slate-700 mb-4">${tips.map((t) => '<li>' + escHtml(t) + '</li>').join('')}</ul>
    <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Quick fixes</p>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
      <button onclick="glCloseFix();glRun()" class="pbtn">▶ Restart the game</button>
      <button onclick="glCloseFix();glToggleFast()" class="pbtn">⚡ ${store.gamelabFast ? 'Turn off' : 'Turn on'} Fast mode</button>
      <button onclick="glCloseFix();glRestoreNow()" class="pbtn" ${edited ? '' : 'disabled title="You have not changed this game"'}>↺ Restore the original code</button>
      <button onclick="glCloseFix();glFull()" class="pbtn">⛶ Play full screen</button>
    </div>
    <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">🤖 Fix it with AI</p>
    <textarea id="gl-fix-note" rows="2" placeholder="Describe the problem (optional), e.g. the ball goes through the paddle" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mb-2"></textarea>
    ${
      aiOn
        ? '<button onclick="glAiFix()" id="gl-ai-btn" class="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm py-2.5 rounded-xl">🤖 Ask DeepSeek to fix the code</button>'
        : '<p class="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-3">To let AI rewrite the code for you, ask the site owner to start local DeepSeek. Without it, use the tips above.</p>'
    }
    <div id="gl-ai-out" class="mt-3"></div>
    <button onclick="glCloseFix();openFeedback({kind:'bug',where:'Game Lab: '+glGame().n})" class="mt-3 text-xs font-bold text-slate-500 hover:text-slate-800">🐞 Still broken? Report it →</button>`;
  m.classList.remove('hidden');
}
function glCloseFix() {
  document.getElementById('gl-fix').classList.add('hidden');
}
function glRestoreNow() {
  delete glSaved()[glGame().id];
  save();
  glGallery();
  glLoad();
  glLog('↺ Original code restored.');
}
async function glAiFix() {
  const btn = document.getElementById('gl-ai-btn'),
    out = document.getElementById('gl-ai-out');
  btn.disabled = true;
  btn.textContent = '🤖 DeepSeek is reading your code…';
  try {
    const res = await window.ViloxAI.fixCode(
      document.getElementById('gl-code').value,
      GL.lastErr,
      document.getElementById('gl-fix-note').value,
      glGame().n,
      gameIs3D(glGame()),
    );
    if (!res.code) {
      out.innerHTML =
        '<p class="text-sm text-slate-700 bg-slate-50 rounded-xl p-3">' +
        escHtml(res.note || 'DeepSeek did not return new code.') +
        '</p>';
    } else {
      GL.aiCode = res.code;
      out.innerHTML =
        '<div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-sm text-emerald-900"><b>DeepSeek\'s fix:</b> ' +
        escHtml(res.note || 'Updated the code.') +
        '</div>' +
        '<div class="flex gap-2 mt-2"><button onclick="glApplyAi()" class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-2 rounded-xl">✔ Apply and run</button><button onclick="glCloseFix()" class="pbtn">Cancel</button></div>';
    }
  } catch (e) {
    out.innerHTML =
      '<p class="text-sm text-rose-600">' +
      escHtml((e && e.message) || 'Could not reach DeepSeek.') +
      '</p>';
  }
  btn.disabled = false;
  btn.textContent = '🤖 Ask DeepSeek to fix the code';
}
function glApplyAi() {
  if (!GL.aiCode) return;
  document.getElementById('gl-code').value = GL.aiCode;
  glSaveCode();
  glCloseFix();
  glRun();
  glLog('🤖 AI fix applied. Not happy with it? Press ↺ Original to get the starting code back.');
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') glCloseFix();
});

/* ---------- 🐞 Bug Hunt: guided debugging challenges ---------- */
function bhState(id) {
  store.bughunt = store.bughunt || {};
  return (store.bughunt[id] = store.bughunt[id] || { fixed: [], hints: {}, sol: {} });
}
function openBugHunt(id) {
  showScreen('gamelab');
  GL.cat = 'Fix the Bugs';
  GL.q = '';
  const q = document.getElementById('gl-q');
  if (q) q.value = '';
  glSelect(id || GAMES.find((g) => g.bugs).id, true);
}
function bhRender() {
  let box = document.getElementById('gl-bughunt');
  if (!box) {
    const st = document.getElementById('gl-stage');
    if (!st) return;
    box = document.createElement('div');
    box.id = 'gl-bughunt';
    st.parentNode.insertBefore(box, st.nextSibling);
  }
  const g = glGame();
  if (!g.bugs) {
    box.innerHTML = '';
    box.className = '';
    return;
  }
  const s = bhState(g.id),
    done = g.bugs.filter((b, i) => s.fixed.includes(i)).length;
  box.className = 'bg-white rounded-2xl border-2 border-rose-200 p-4';
  box.innerHTML = `
    <div class="flex flex-wrap items-center gap-2 mb-2">
      <p class="font-extrabold text-slate-900 flex-1">🐞 Bug Hunt — find and fix ${g.bugs.length} bugs <span class="text-xs font-bold ${done === g.bugs.length ? 'text-emerald-600' : 'text-rose-600'}">(${done}/${g.bugs.length} fixed)</span></p>
      <button onclick="bhCheck()" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-2 rounded-lg">✔ Check my fixes</button>
    </div>
    <p class="text-xs text-slate-500 mb-3">1. Play the game and watch for each problem. 2. Find the broken line in the code on the left. 3. Fix it and press ▶ Run &amp; Test. 4. Press ✔ Check my fixes.</p>
    <div class="space-y-2">${g.bugs
      .map((b, i) => {
        const ok = s.fixed.includes(i),
          nh = s.hints[i] || 0;
        return `<div class="rounded-xl border ${ok ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200'} p-3">
        <div class="flex items-start gap-2"><span class="text-lg leading-none">${ok ? '✅' : '🐞'}</span><div class="flex-1 min-w-0">
          <p class="text-sm font-bold text-slate-900">Bug ${i + 1}: ${escHtml(b.t)}</p>
          <p class="text-xs text-slate-600 mt-0.5"><b>What you see:</b> ${escHtml(b.s)}</p>
          ${b.h
            .slice(0, nh)
            .map(
              (h) =>
                `<p class="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 mt-1">💡 ${escHtml(h)}</p>`,
            )
            .join('')}
          ${s.sol[i] ? `<p class="text-xs text-indigo-900 bg-indigo-50 border border-indigo-200 rounded-lg px-2 py-1 mt-1" data-notr>👀 ${escHtml(b.fix)}</p>` : ''}
          <div class="flex gap-3 mt-1.5 text-[11px] font-bold">${!ok && nh < b.h.length ? `<button onclick="bhHint(${i})" class="text-amber-700 hover:underline">💡 Hint ${nh + 1}</button>` : ''}${!ok && !s.sol[i] ? `<button onclick="bhSolution(${i})" class="text-indigo-700 hover:underline">👀 Show the solution</button>` : ''}</div>
        </div></div></div>`;
      })
      .join('')}</div>
    <p id="bh-msg" class="text-sm font-bold mt-3"></p>`;
}
function bhHint(i) {
  const s = bhState(glGame().id);
  s.hints[i] = (s.hints[i] || 0) + 1;
  save();
  bhRender();
}
function bhSolution(i) {
  const s = bhState(glGame().id);
  s.sol[i] = true;
  save();
  bhRender();
}
function bhCheck() {
  const g = glGame();
  if (!g.bugs) return;
  const code = document
    .getElementById('gl-code')
    .value.split('\n')
    .map((l) => l.replace(/\/\/.*$/, ''))
    .join('\n');
  const s = bhState(g.id);
  s.fixed = g.bugs
    .map((b, i) => {
      const fixed = b.bad ? !new RegExp(b.bad).test(code) : new RegExp(b.ok).test(code);
      return fixed ? i : -1;
    })
    .filter((i) => i >= 0);
  save();
  glRun();
  bhRender();
  const msg = document.getElementById('bh-msg');
  msg.className = 'text-sm font-bold mt-3 text-slate-500';
  msg.textContent = '▶ Testing your game…';
  setTimeout(() => {
    const m = document.getElementById('bh-msg');
    if (!m || glGame() !== g) return;
    const all = s.fixed.length === g.bugs.length;
    if (GL.lastErr) {
      m.className = 'text-sm font-bold mt-3 text-rose-600';
      m.textContent =
        '⚠️ Your code now has an error: ' +
        GL.lastErr.replace(/^❌ /, '') +
        ' — open 🛠 Bug Doctor for help.';
      return;
    }
    if (all) {
      m.className = 'text-sm font-bold mt-3 text-emerald-600';
      m.textContent =
        '🏆 All ' +
        g.bugs.length +
        ' bugs fixed and the game runs with no errors. You are a real game debugger!';
      beep(990, 0.4, 'triangle');
      const used =
        Object.values(s.hints).reduce((a, b) => a + b, 0) + Object.keys(s.sol).length * 2;
      glScore(Math.max(10, 100 - used * 10));
    } else {
      m.className = 'text-sm font-bold mt-3 text-amber-700';
      m.textContent =
        s.fixed.length +
        ' of ' +
        g.bugs.length +
        ' bugs fixed so far — keep hunting! Play the game again to spot the rest.';
    }
  }, 1600);
}
const _glLoadBH = glLoad;
glLoad = function () {
  _glLoadBH.apply(this, arguments);
  bhRender();
};
