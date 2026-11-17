/* ==================== GAME AI STUDIO: an AI helper, a place to improve the game, and a bug finder ====================
   Under every game in the Game Lab:
   • 💬 Ask the AI   — chat about this game. With DeepSeek connected it can rewrite the code (Apply & run / Undo);
                        without a key, the built-in coach explains the code and points to the right lines.
   • ✨ Improve       — 🎚️ Game Tuner: sliders, switches and colour pickers for every setting at the top of the code
                        (works offline), plus one-tap upgrades (sound, power-ups, levels, particles, touch controls…).
   • 🐞 Find bugs     — 🤖 Robot playtester: plays the game for you, presses random keys and taps, catches every error,
                        measures the frame rate, then checks the code for common mistakes.
   • 🕘 Versions      — every AI change, tuning or fix is saved; restore any earlier version. */

const GAI = {
  tab: 'improve',
  chat: {},
  busy: false,
  stream: null,
  testing: false,
  lastTest: {},
  runSeq: 900000000,
};

/* ---------- shared helpers ---------- */
const gaiCode = () => document.getElementById('gl-code').value;
const gaiAI = () => !!(window.ViloxAI && ViloxAI.enabled());
function gaiHist(id) {
  store.gamelabHist = store.gamelabHist || {};
  return (store.gamelabHist[id] = store.gamelabHist[id] || []);
}
function gaiSnapshot(label) {
  const g = glGame(),
    h = gaiHist(g.id),
    code = gaiCode();
  if (h.length && h[h.length - 1].code === code) return;
  h.push({ t: Date.now(), label, code });
  if (h.length > 15) h.splice(0, h.length - 15);
  save();
}
function gaiSetCode(code, label) {
  gaiSnapshot('Before: ' + label);
  document.getElementById('gl-code').value = code;
  glSaveCode();
  gaiHist(glGame().id).push({ t: Date.now(), label, code });
  save();
  glRun();
}

/* ---------- 🎚️ Game Tuner: the settings at the top of the code ---------- */
function gaiSettings(code) {
  const out = [];
  code.split('\n').forEach((line, n) => {
    const m = line.match(
      /^(const|let|var)\s+([A-Z][A-Z0-9_]*|[a-z][A-Za-z0-9]*)\s*=\s*(-?\d+(?:\.\d+)?|true|false|'#[0-9a-fA-F]{3,8}'|"#[0-9a-fA-F]{3,8}")\s*;?\s*(?:\/\/\s*(.*))?$/,
    );
    if (!m) return;
    const [, kw, name, val, note] = m;
    if (/^__/.test(name)) return;
    const type = /^(true|false)$/.test(val) ? 'bool' : /^['"]#/.test(val) ? 'color' : 'num';
    if (type === 'num' && !/^[A-Z]/.test(name) && !note) return; // only real settings (CAPS names or commented)
    out.push({ n, kw, name, val, note: note || '', type });
  });
  return out.slice(0, 24);
}
function gaiRange(v) {
  const x = Math.abs(+v),
    isInt = Number.isInteger(+v);
  const max = x === 0 ? 10 : x <= 1 && !isInt ? 1 : Math.ceil(x * 3);
  const step = isInt ? 1 : x < 1 ? 0.01 : 0.1;
  return { min: +v < 0 ? -max : 0, max, step };
}
function gaiTune(lineNo, value) {
  const lines = gaiCode().split('\n'),
    s = gaiSettings(gaiCode()).find((x) => x.n === lineNo);
  if (!s) return;
  const v = s.type === 'color' ? `'${value}'` : s.type === 'bool' ? String(!!value) : String(value);
  lines[lineNo] = lines[lineNo].replace(
    /=\s*(-?\d+(?:\.\d+)?|true|false|'#[0-9a-fA-F]{3,8}'|"#[0-9a-fA-F]{3,8}")/,
    '= ' + v,
  );
  document.getElementById('gl-code').value = lines.join('\n');
  glSaveCode();
  clearTimeout(GAI.tuneTimer);
  GAI.tuneTimer = setTimeout(() => {
    gaiHist(glGame().id).push({ t: Date.now(), label: `Tuned ${s.name} → ${v}`, code: gaiCode() });
    save();
    glRun();
  }, 500);
  const lab = document.getElementById('gai-v-' + lineNo);
  if (lab) lab.textContent = v.replace(/'/g, '');
}
function gaiTunerHTML() {
  const set = gaiSettings(gaiCode());
  if (!set.length)
    return `<p class="text-sm text-slate-500">This game keeps its settings inside the code. Ask the AI (💬) to “make it faster” or “give me 5 lives”, or edit the numbers in the code yourself.</p>`;
  return `<div class="grid sm:grid-cols-2 gap-x-5 gap-y-3">${set
    .map((s) => {
      const label = `<span class="font-mono font-bold text-slate-800">${escHtml(s.name)}</span>${s.note ? ` <span class="text-slate-400">— ${escHtml(s.note)}</span>` : ''}`;
      if (s.type === 'bool')
        return `<label class="flex items-center gap-2 text-xs"><input type="checkbox" ${s.val === 'true' ? 'checked' : ''} onchange="gaiTune(${s.n}, this.checked)" class="w-4 h-4 accent-fuchsia-600"> ${label}</label>`;
      if (s.type === 'color')
        return `<label class="flex items-center gap-2 text-xs"><input type="color" value="${s.val.replace(/['"]/g, '').slice(0, 7)}" oninput="gaiTune(${s.n}, this.value)" class="w-8 h-8 rounded border border-slate-200"> ${label}</label>`;
      const r = gaiRange(s.val);
      return `<label class="block text-xs">${label} = <b id="gai-v-${s.n}" class="text-fuchsia-700">${s.val}</b><input type="range" min="${r.min}" max="${r.max}" step="${r.step}" value="${s.val}" oninput="gaiTune(${s.n}, +this.value)" class="w-full accent-fuchsia-600"></label>`;
    })
    .join('')}</div>
  <p class="text-[11px] text-slate-400 mt-3">Moving a slider changes the matching line at the top of the code and restarts the game. Every change is saved in 🕘 Versions.</p>`;
}

/* ---------- ✨ one-tap upgrades ---------- */
const GAI_UPGRADES = [
  [
    '🔊',
    'Sound effects',
    'Add short beep() sound effects for the important moments: scoring, jumping or shooting, getting hit, and game over.',
    "Find the line where the score goes up and add  beep(880, 0.08)  under it. Add  beep(220, 0.3, 'sawtooth')  where the game ends.",
  ],
  [
    '⭐',
    'Power-ups',
    'Add a power-up that appears sometimes and gives the player a short bonus (for example speed, a shield or double points), with a timer shown on screen.',
    'Make a variable  let power = 0;  — when the player touches the power-up set  power = 5;  and in update(dt) do  power = Math.max(0, power - dt);  Use  if(power > 0)  to give the bonus.',
  ],
  [
    '📈',
    'Levels that get harder',
    'Add levels: every time the player reaches a target score, go to the next level, show "Level N" for a moment, and make the game a little faster or harder.',
    "Add  let level = 1;  When  score >= level * 10  do  level++;  and multiply the speed setting by 1.15. Show it with  text('Level '+level, 10, 40, 16, '#fde047');",
  ],
  [
    '✨',
    'Particles & screen shake',
    'Add juicy effects: a burst of small particles when something is hit or collected, and a short screen shake when the player is hurt.',
    'Keep an array  parts = [];  push 12 objects {x, y, vx:rand(-90,90), vy:rand(-90,90), life:0.6} on a hit, then move and draw them each frame and remove them when life < 0.',
  ],
  [
    '📱',
    'Touch controls',
    'Make the game fully playable on phones and tablets with tap / swipe controls (use mouseX, mouseY, mouseDown and onClick).',
    'In update(dt) check  if(mouseDown){ if(mouseX < W/2) /* left */ else /* right */ }  — that gives simple left/right touch control.',
  ],
  [
    '⏸️',
    'Pause key',
    'Add a pause: pressing P pauses and resumes the game, with a "Paused" overlay.',
    "Add  let paused = false;  in onKey:  if(k==='p') paused = !paused;  and at the top of update(dt):  if(paused){ overlay('Paused','Press P'); return; }",
  ],
  [
    '🏆',
    'High score & menu',
    'Add a start menu that shows the best score (keep it in a variable) and "Press SPACE to start", and a nicer game-over screen.',
    'Keep  let best = 0;  and when the game ends  best = Math.max(best, score);  Show it on the start screen with text().',
  ],
  [
    '🎨',
    'Make it look great',
    'Improve the look: a nicer colour palette, a background with simple shapes or stars, shadows or outlines, and smoother movement — without changing how it plays.',
    'Change the colour settings with the 🎚️ Game Tuner, and draw a few background circles or stars before everything else in update(dt).',
  ],
];
function gaiUpgrade(i) {
  const [icon, name, ask, howto] = GAI_UPGRADES[i];
  if (gaiAI()) {
    GAI.tab = 'chat';
    gaiRender();
    gaiSend(`${icon} ${name}: ${ask}`);
    return;
  }
  const box = document.getElementById('gai-howto');
  if (!box) return;
  box.innerHTML = `<div class="rounded-xl border border-fuchsia-200 bg-fuchsia-50 p-3 text-sm"><p class="font-bold text-fuchsia-900">${icon} ${name} — do it yourself</p><p class="text-slate-700 mt-1" data-notr>${escHtml(howto)}</p>
    <p class="text-[11px] text-slate-500 mt-2">Tip: start local DeepSeek and the AI will add it to the code for you in one tap.</p></div>`;
}
function gaiImproveHTML() {
  return `<p class="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">🎚️ Game Tuner — change the game without coding</p>
    <div id="gai-tuner">${gaiTunerHTML()}</div>
    <p class="text-xs font-black uppercase tracking-wider text-slate-400 mt-5 mb-2">✨ Upgrade the game ${gaiAI() ? '<span class="normal-case font-bold text-emerald-600">— the AI writes the code</span>' : '<span class="normal-case font-bold text-slate-400">— step-by-step how-to</span>'}</p>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${GAI_UPGRADES.map(([i, n], j) => `<button onclick="gaiUpgrade(${j})" class="rounded-xl border border-slate-200 bg-white hover:border-fuchsia-300 hover:bg-fuchsia-50 p-2.5 text-left"><span class="text-xl">${i}</span><span class="block text-xs font-bold text-slate-800 mt-0.5">${n}</span></button>`).join('')}</div>
    <div id="gai-howto" class="mt-3"></div>
    <form onsubmit="event.preventDefault();const v=document.getElementById('gai-idea').value.trim();if(v){GAI.tab='chat';gaiRender();gaiSend(v);}" class="flex gap-2 mt-3" data-notr><input id="gai-idea" placeholder="Your own idea… e.g. add a second player, make enemies chase me" class="flex-1 min-w-0 border border-slate-200 rounded-xl px-3 py-2 text-sm"><button class="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold px-4 rounded-xl text-sm">✨ Do it</button></form>`;
}

/* ---------- 🤖 robot playtester ---------- */
// Runs code in a small visible frame for a few seconds, pressing random keys and tapping, and reports what happened.
function gaiAutoTest(code, is3D, secs, host) {
  return new Promise((resolve) => {
    const run = ++GAI.runSeq,
      errors = [],
      scores = [];
    let fps = 0,
      frames = 0;
    const driver = `
;(function(){ var __ks=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter','ArrowUp',' '];
  setInterval(function(){ try{ var k=__ks[Math.floor(Math.random()*__ks.length)]; __press(k,true); setTimeout(function(){ __press(k,false); },110);
    if(Math.random()<0.35){ mouseX=Math.random()*W; mouseY=Math.random()*H; mouseDown=true; clicked=true; if(typeof onClick==='function') onClick(mouseX,mouseY); setTimeout(function(){ mouseDown=false; },90); } }catch(e){} },160); })();`;
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts');
    f.title = 'Robot playtester';
    f.style.cssText = 'width:240px;height:160px;border:0;border-radius:10px;background:#000';
    const listen = (e) => {
      const d = e.data;
      if (!d || !d.gamelab || d.run !== run) return;
      if (d.type === 'error') {
        const m = String(d.msg);
        if (!errors.includes(m)) errors.push(m);
      } else if (d.type === 'fps') {
        fps = +d.msg || fps;
        frames++;
      } else if (d.type === 'score') scores.push(+d.msg);
    };
    window.addEventListener('message', listen);
    (host || gaiRobotHost()).appendChild(f);
    f.srcdoc = GAME_WRAPPER(code + '\n' + driver, run, is3D ? '3d' : '2d', 'en', true);
    setTimeout(
      () => {
        window.removeEventListener('message', listen);
        f.remove();
        gaiRobotDone();
        resolve({ errors, fps, scores, ran: frames > 0 || fps > 0 });
      },
      (secs || 4) * 1000,
    );
  });
}
// The robot's screen floats in a corner while it plays (browsers pause games that are scrolled out of view).
function gaiRobotHost() {
  let h = document.getElementById('gai-robot-float');
  if (!h) {
    h = document.createElement('div');
    h.id = 'gai-robot-float';
    h.className =
      'fixed right-3 bottom-3 z-[90] bg-slate-900 text-white rounded-2xl shadow-2xl p-2 text-xs font-bold';
    h.innerHTML =
      '<p class="px-1 pb-1">🤖 Robot playtester is playing…</p><div id="gai-robot-slot"></div>';
    document.body.appendChild(h);
  }
  h.classList.remove('hidden');
  return document.getElementById('gai-robot-slot');
}
function gaiRobotDone() {
  const h = document.getElementById('gai-robot-float');
  if (h && !h.querySelector('iframe')) h.classList.add('hidden');
}
// Static checks for common game mistakes.
function gaiLint(code, is3D) {
  const out = [];
  if (!/function\s+update\s*\(/.test(code))
    out.push([
      '❌',
      'There is no function update(dt). The game loop calls update(dt) every frame — without it nothing moves.',
    ]);
  if (/function\s+update\s*\(\s*\)/.test(code) && /\bdt\b/.test(code))
    out.push([
      '⚠️',
      "update() uses dt but doesn't take it as a parameter. Write function update(dt).",
    ]);
  if (/while\s*\(\s*true\s*\)/.test(code))
    out.push([
      '❌',
      'while(true) never ends and freezes the game. Use update(dt), which runs every frame, instead.',
    ]);
  if (!/gameOver\s*\(/.test(code))
    out.push([
      '💡',
      "The game never calls gameOver(score). Without it, scores can't be saved or shown on the leaderboard.",
    ]);
  if (!/isStart|onKey|keys\[/.test(code) && !/mouse|onClick/.test(code))
    out.push([
      '⚠️',
      "The game doesn't read any keys or taps — the player may not be able to control anything.",
    ]);
  if (/\bscore\s*=\s*score\s*\+\s*['"]/.test(code))
    out.push(['❌', 'score is being joined to text ("…") instead of added as a number.']);
  if (/=\s*=\s*=?\s*NaN|\bNaN\b/.test(code))
    out.push(['⚠️', 'Comparing with NaN never works. Use Number.isNaN(x).']);
  const opens = (code.match(/\{/g) || []).length,
    closes = (code.match(/\}/g) || []).length;
  if (opens !== closes)
    out.push([
      '❌',
      `Brackets don't match: ${opens} { but ${closes} }. Check the end of each function and if-block.`,
    ]);
  if (/\bdocument\.|\bwindow\.location|\balert\s*\(/.test(code))
    out.push([
      '⚠️',
      "Games run in a safe sandbox: document, alert() and window.location don't work there. Use text() and log() instead.",
    ]);
  if (!is3D && /\bTHREE\./.test(code))
    out.push([
      '❌',
      'This is a 2D game, but the code uses THREE (3D). Only 3D games have Three.js.',
    ]);
  return out;
}
async function gaiRunTests() {
  if (GAI.testing) return;
  GAI.testing = true;
  const g = glGame(),
    code = gaiCode(),
    box = document.getElementById('gai-test');
  box.innerHTML = `<div class="flex flex-col sm:flex-row gap-3 items-start"><div class="text-sm text-slate-600"><p class="font-bold text-slate-800">🤖 The robot is playing ${escHtml(g.n)}…</p><p class="text-xs mt-1">It presses random keys and taps for 5 seconds, watching for errors and slowdowns.</p></div></div>`;
  const r = await gaiAutoTest(code, gameIs3D(g), 5);
  const lint = gaiLint(code, gameIs3D(g));
  GAI.lastTest[g.id] = { ok: !r.errors.length, t: Date.now() };
  GAI.testing = false;
  if (glGame().id !== g.id) return;
  const fpsTxt = r.fps
    ? `${r.fps} fps ${r.fps >= 50 ? '✅ smooth' : r.fps >= 30 ? '🙂 okay' : '🐢 slow — try ⚡ Fast mode'}`
    : r.ran
      ? '—'
      : 'the game did not start';
  box.innerHTML = `<div class="rounded-xl border ${r.errors.length ? 'border-rose-200 bg-rose-50' : 'border-emerald-200 bg-emerald-50'} p-3">
      <p class="font-extrabold ${r.errors.length ? 'text-rose-800' : 'text-emerald-800'}">${r.errors.length ? `🐞 ${r.errors.length} error${r.errors.length > 1 ? 's' : ''} found while playing` : '✅ No errors in 5 seconds of robot play'}</p>
      <p class="text-xs text-slate-600 mt-1">Frame rate: ${fpsTxt}${r.scores.length ? ` · scores reached: ${Math.max(...r.scores)}` : ''}</p>
      ${
        r.errors.length
          ? `<ul class="mt-2 space-y-1 text-xs font-mono text-rose-700" data-notr>${r.errors
              .slice(0, 5)
              .map((e) => '<li>' + escHtml(e) + '</li>')
              .join('')}</ul>`
          : ''
      }
    </div>
    ${lint.length ? `<p class="text-xs font-black uppercase tracking-wider text-slate-400 mt-3 mb-1">🔍 Code check</p><ul class="space-y-1 text-sm">${lint.map(([i, t]) => `<li>${i} ${escHtml(t)}</li>`).join('')}</ul>` : '<p class="text-sm text-emerald-700 mt-3">🔍 Code check: no common mistakes found.</p>'}
    <div class="flex flex-wrap gap-2 mt-3">
      ${r.errors.length || lint.some((x) => x[0] === '❌') ? (gaiAI() ? `<button onclick="GAI.tab='chat';gaiRender();gaiSend('Fix these bugs: '+${JSON.stringify(r.errors.concat(lint.filter((x) => x[0] !== '💡').map((x) => x[1])).join(' | ')).replace(/"/g, '&quot;')})" class="bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm px-4 py-2 rounded-xl">🤖 Fix them with AI</button>` : '') + `<button onclick="glOpenFix()" class="pbtn">🛠 Bug Doctor</button>` : ''}
      ${glSaved()[g.id] ? `<button onclick="if(confirm('Go back to the original code of this game?')){ gaiSnapshot('Before restoring the original'); glRestoreNow(); gaiRender(); }" class="pbtn">↺ Restore original</button>` : ''}
      <button onclick="gaiRunTests()" class="pbtn">↻ Test again</button>
    </div>`;
}

/* ---------- 💬 chat ---------- */
const GAI_SYSTEM = (
  is3D,
) => `You are Vilox, a friendly game-making coach inside the OPENLEARN LAB Game Lab, helping a young learner understand, improve and fix a small browser game.
The game code runs inside a ready-made wrapper and must keep using its API:
${is3D ? '- Three.js r128 as THREE, plus scene, camera, renderer, hud (2D overlay context, also called ctx), W=720, H=480, helpers box(w,h,d,color,x,y,z), ball(r,color,x,y,z), cyl(rt,rb,h,color,x,y,z), mat(color,opts), lights(), remove(mesh), hit3(a,b,r).' : '- A canvas as canvas/ctx with size W x H, helpers rect(x,y,w,h,color), circle(x,y,r,color), clear(color), hit(a,b) for {x,y,w,h} boxes.'}
- keys (object of pressed keys), mouseX, mouseY, mouseDown, clicked, text(s,x,y,size,color,align), overlay(title,subtitle,color), beep(freq,dur,type,vol), rand(a,b), randInt(a,b), clamp, dist, pick, shuffle, gameOver(score,msg), newRound(), log(...), isStart(key).
- The game defines function update(dt) (called every frame, dt in seconds) and optionally onKey(key) and onClick(x,y). Settings are const lines at the top.
How to answer:
- Explain simply and warmly, in short paragraphs. Point to the exact variable or function names.
- If the learner asks for a change, an improvement or a bug fix, return the COMPLETE updated code in ONE \`\`\`js block (never use backticks inside the code), keep everything else working, then 1–3 sentences on what you changed and one idea for what to try next.
- If they only ask a question, answer without code (or a tiny snippet).`;
function gaiChatOf(id) {
  return (GAI.chat[id] = GAI.chat[id] || []);
}
function gaiChatHTML() {
  const g = glGame(),
    msgs = gaiChatOf(g.id);
  const chips = [
    'How does this game work?',
    'Make it a bit harder',
    'Add sound effects',
    'Why is it too fast?',
    'Add a second enemy',
    'Explain update(dt)',
  ];
  return `<div id="gai-msgs" class="space-y-3 max-h-[26rem] overflow-y-auto pr-1">${msgs.length ? msgs.map((m, i) => gaiBubble(m, i)).join('') : `<div class="text-sm text-slate-500 bg-slate-50 rounded-xl p-3">👋 I'm <b>Vilox</b>. Ask me anything about <b>${escHtml(g.n)}</b> — how it works, how to change it, or why something is broken.${gaiAI() ? ' I can also rewrite the code for you.' : ' (Connect DeepSeek in the AI chat ⚙️ settings and I can rewrite the code for you too.)'}</div>`}</div>
    <div class="flex flex-wrap gap-1.5 mt-3">${chips.map((c) => `<button onclick="gaiSend(${JSON.stringify(c).replace(/"/g, '&quot;')})" class="text-xs bg-white border border-slate-200 hover:border-violet-300 rounded-full px-3 py-1">${c}</button>`).join('')}</div>
    <form onsubmit="event.preventDefault();const i=document.getElementById('gai-in');gaiSend(i.value);i.value=''" class="flex gap-2 mt-3" data-notr>
      <input id="gai-in" placeholder="Ask about this game, or ask for a change…" class="flex-1 min-w-0 border border-slate-200 rounded-xl px-3 py-2 text-sm">
      ${GAI.busy ? `<button type="button" onclick="gaiStop()" class="bg-rose-600 text-white font-bold px-4 rounded-xl text-sm">⏹ Stop</button>` : `<button class="bg-violet-600 hover:bg-violet-700 text-white font-bold px-4 rounded-xl text-sm">Send</button>`}
    </form>`;
}
function gaiBubble(m, i) {
  if (m.role === 'user')
    return `<div class="flex justify-end"><div class="max-w-[85%] bg-violet-600 text-white rounded-2xl rounded-br-md px-3 py-2 text-sm">${escHtml(m.content)}</div></div>`;
  const code = (m.content.match(/```(?:js|javascript)?\s*\n([\s\S]*?)```/) || [])[1];
  const text = m.content
    .replace(/```[\s\S]*?```/g, code ? '\n[🧩 new code ready below]\n' : '')
    .trim();
  const html = typeof aisMd === 'function' ? aisMd(text) : escHtml(text).replace(/\n/g, '<br>');
  return `<div class="flex gap-2"><span class="text-xl">⚡</span><div class="max-w-[90%] bg-white border border-slate-200 rounded-2xl rounded-tl-md px-3 py-2 text-sm text-slate-800">${html}
    ${code && !m.streaming ? `<div class="flex flex-wrap gap-2 mt-2"><button onclick="gaiApply(${i})" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg">✔ Apply & run</button><button onclick="gaiShowCode(${i})" class="pbtn !text-xs">👀 See the code</button>${m.applied ? '<span class="text-xs font-bold text-emerald-700">Applied ✓ — 🕘 Versions can undo it</span>' : ''}</div><pre id="gai-code-${i}" class="hidden mt-2 max-h-56 overflow-auto bg-slate-950 text-emerald-300 text-[11px] p-2 rounded-lg" data-notr>${escHtml(code)}</pre>` : ''}</div></div>`;
}
function gaiShowCode(i) {
  const p = document.getElementById('gai-code-' + i);
  if (p) p.classList.toggle('hidden');
}
async function gaiApply(i) {
  const g = glGame(),
    m = gaiChatOf(g.id)[i];
  const code = (m.content.match(/```(?:js|javascript)?\s*\n([\s\S]*?)```/) || [])[1];
  if (!code) return;
  gaiSetCode(code.trim(), 'AI change');
  m.applied = true;
  gaiRender();
  glLog('🤖 AI change applied — the robot is testing it…');
  const r = await gaiAutoTest(code, gameIs3D(g), 4);
  glLog(
    r.errors.length
      ? '❌ The new code has an error: ' +
          r.errors[0] +
          ' — ask the AI to fix it, or undo in 🕘 Versions.'
      : '✅ The robot played the new version for 4 s with no errors.',
    !!r.errors.length,
  );
}
function gaiStop() {
  try {
    GAI.stream && GAI.stream.abort();
  } catch (e) {}
  GAI.busy = false;
  gaiRender();
}
function gaiScroll() {
  const b = document.getElementById('gai-msgs');
  if (b) b.scrollTop = b.scrollHeight;
}
async function gaiSend(text) {
  text = String(text || '').trim();
  if (!text || GAI.busy) return;
  const g = glGame(),
    msgs = gaiChatOf(g.id);
  msgs.push({ role: 'user', content: text });
  if (!gaiAI()) {
    msgs.push({ role: 'assistant', content: gaiCoach(text) });
    GAI.tab = 'chat';
    gaiRender();
    gaiScroll();
    return;
  }
  const bot = { role: 'assistant', content: '', streaming: true };
  msgs.push(bot);
  GAI.busy = true;
  GAI.tab = 'chat';
  gaiRender();
  gaiScroll();
  const api = msgs
    .filter((m) => m !== bot && m.content)
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content }));
  api[api.length - 1] = {
    role: 'user',
    content: `${text}\n\nGame: ${g.n} (${gameIs3D(g) ? '3D' : '2D'})${GL.lastErr ? '\nLast error in the console: ' + GL.lastErr : ''}\nCurrent code:\n\`\`\`js\n${gaiCode()}\n\`\`\``,
  };
  try {
    const s = ViloxAI.chatStream({
      messages: api,
      system: GAI_SYSTEM(gameIs3D(g)),
      onText: (t) => {
        bot.content = t;
        const el = document.getElementById('gai-msgs');
        if (el) {
          el.lastElementChild.outerHTML = gaiBubble(bot, msgs.length - 1);
          gaiScroll();
        }
      },
    });
    GAI.stream = s.stream;
    const res = await s.done;
    bot.content = res.text || bot.content;
  } catch (e) {
    bot.content = ViloxAI.errorText ? ViloxAI.errorText(e) : '⚠️ Could not reach the AI.';
  }
  bot.streaming = false;
  GAI.busy = false;
  GAI.stream = null;
  if (glGame().id === g.id) {
    gaiRender();
    gaiScroll();
  }
}
// The built-in coach (no API key): reads the code and answers common questions.
function gaiCoach(q) {
  const g = glGame(),
    code = gaiCode(),
    set = gaiSettings(code),
    lq = q.toLowerCase();
  const fns = [...code.matchAll(/function\s+([A-Za-z_]\w*)\s*\(/g)].map((m) => m[1]);
  const find = (re) => set.filter((s) => re.test(s.name + ' ' + s.note));
  if (/fast|slow|speed/.test(lq)) {
    const f = find(/speed|fast|vel|rate|time|delay|interval|spawn/i);
    return f.length
      ? `The speed is controlled by **${f.map((s) => s.name + ' = ' + s.val).join(', ')}**. Open ✨ Improve → 🎚️ Game Tuner and drag ${f.length > 1 ? 'those sliders' : 'that slider'}: bigger numbers usually mean faster (for delays and intervals, smaller means faster).`
      : `Look in update(dt): movement is usually *position += speed * dt*. Make the speed number smaller to slow things down, or bigger to speed up.`;
  }
  if (/hard|easy|difficult|lives|life/.test(lq)) {
    const f = find(/live|life|hp|health|enem|spawn|speed|gap|size|gravity/i);
    return `To change the difficulty, try these settings in 🎚️ Game Tuner: **${
      (f.length ? f : set)
        .slice(0, 5)
        .map((s) => s.name)
        .join(', ') || 'the numbers at the top of the code'
    }**. More enemies, more speed or smaller gaps make it harder; more lives make it easier. Change one thing at a time and play again.`;
  }
  if (/bug|broken|error|crash|not work|doesn.t work|wrong/.test(lq)) {
    setTimeout(() => {
      GAI.tab = 'test';
      gaiRender();
      gaiRunTests();
    }, 400);
    return `Let's find the bug! I'm sending the 🤖 robot playtester to play the game and check the code${GL.lastErr ? '. The last error was: ' + GL.lastErr : ''}. If it finds a problem, the Bug Doctor (🛠) can help you fix it.`;
  }
  if (/sound|beep|music/.test(lq))
    return `Use **beep(frequency, seconds)** — for example *beep(880, 0.1)* for a coin sound or *beep(150, 0.3, 'sawtooth')* for a crash. Put it on the line right after the event happens (scoring, jumping, getting hit).`;
  if (/update|dt|loop|how .*work|explain|what does/.test(lq))
    return `**${g.n}** works like every game here:\n\n1. **Settings** at the top: ${
      set
        .slice(0, 6)
        .map((s) => s.name)
        .join(', ') || 'a few const values'
    }.\n2. **update(dt)** runs about 60 times a second: it reads keys, moves things (*x += speed * dt*), checks collisions and draws everything.\n3. ${
      fns.filter((f) => f !== 'update').length
        ? 'Helper functions: **' +
          fns
            .filter((f) => f !== 'update')
            .slice(0, 6)
            .join(', ') +
          '**.'
        : 'Everything happens inside update(dt).'
    }\n4. **gameOver(score)** ends a round and saves your best score.\n\nTry changing one setting with 🎚️ Game Tuner and watch what happens!`;
  return `Good question! Here's what I can see in **${g.n}**: ${
    set.length
      ? set.length +
        ' settings (' +
        set
          .slice(0, 5)
          .map((s) => s.name)
          .join(', ') +
        ')'
      : 'settings inside the code'
  }, and the functions ${fns.slice(0, 6).join(', ') || 'update'}. You can tune it with ✨ Improve, check it with 🐞 Find bugs, or start local DeepSeek so I can write new code for you.`;
}

/* ---------- 🕘 versions ---------- */
function gaiVersionsHTML() {
  const g = glGame(),
    h = gaiHist(g.id).slice().reverse();
  return h.length
    ? `<ul class="space-y-1.5">${h
        .map((v, j) => {
          const idx = gaiHist(g.id).length - 1 - j;
          return `<li class="flex items-center gap-2 text-sm rounded-xl border border-slate-200 bg-white px-3 py-2"><span class="flex-1 min-w-0 truncate"><b class="text-slate-800">${escHtml(v.label)}</b> <span class="text-xs text-slate-400">${new Date(v.t).toLocaleString()}</span></span><button onclick="gaiRestore(${idx})" class="pbtn !text-xs">↺ Restore</button></li>`;
        })
        .join('')}</ul>
    <button onclick="if(confirm('Clear the version history of this game?')){ store.gamelabHist['${g.id}']=[]; save(); gaiRender(); }" class="text-xs text-slate-400 underline mt-2">Clear history</button>`
    : `<p class="text-sm text-slate-500">No versions yet. Every time you tune the game, apply an AI change or restore code, a copy is kept here so you can always go back.</p>`;
}
function gaiRestore(i) {
  const v = gaiHist(glGame().id)[i];
  if (!v) return;
  gaiSnapshot('Before restoring a version');
  document.getElementById('gl-code').value = v.code;
  glSaveCode();
  glRun();
  gaiRender();
  glLog('↺ Restored: ' + v.label);
}

/* ---------- panel ---------- */
function gaiRender() {
  let el = document.getElementById('gai');
  const lab = document.getElementById('gl-lab');
  if (!lab) return;
  if (!el) {
    el = document.createElement('div');
    el.id = 'gai';
    el.className =
      'mt-4 rounded-2xl border-2 border-violet-200 bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 shadow-sm overflow-hidden';
    lab.parentNode.insertBefore(el, lab.nextSibling);
  }
  const g = glGame(),
    tabs = [
      ['chat', '💬 Ask the AI'],
      ['improve', '✨ Improve'],
      ['test', '🐞 Find bugs'],
      ['versions', '🕘 Versions'],
    ];
  el.innerHTML = `<div class="flex flex-wrap items-center gap-2 px-4 pt-4"><h2 class="font-extrabold text-slate-900 flex-1 min-w-[12rem]">🤖 Game AI Studio <span class="text-sm font-bold text-violet-600">— ${escHtml(g.e + ' ' + g.n)}</span></h2>
      <span class="text-[11px] font-bold ${gaiAI() ? 'text-emerald-700 bg-emerald-100' : 'text-slate-500 bg-slate-100'} rounded-full px-2.5 py-1">${gaiAI() ? '🟢 DeepSeek connected' : '⚪ Built-in coach'}</span>
      <button onclick="openTopic('gamedev')" class="text-xs font-bold text-fuchsia-700 underline">📚 Game Development lessons</button></div>
    <div class="flex gap-1 px-3 mt-3 overflow-x-auto no-scrollbar">${tabs.map(([k, l]) => `<button onclick="GAI.tab='${k}';gaiRender()" class="shrink-0 px-3 py-2 rounded-t-xl text-sm font-bold ${GAI.tab === k ? 'bg-white text-violet-800 border border-b-0 border-violet-200' : 'text-slate-500 hover:text-violet-700'}">${l}</button>`).join('')}</div>
    <div class="bg-white border-t border-violet-200 p-4">${GAI.tab === 'chat' ? gaiChatHTML() : GAI.tab === 'improve' ? gaiImproveHTML() : GAI.tab === 'test' ? `<div id="gai-test"><p class="text-sm text-slate-600 mb-3">The 🤖 robot playtester plays <b>${escHtml(g.n)}</b> for you — pressing keys and tapping at random — and reports any errors, the frame rate, and common mistakes in the code.</p><button onclick="gaiRunTests()" class="bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm px-5 py-2.5 rounded-xl">🤖 Start the robot playtester</button></div>` : gaiVersionsHTML()}</div>`;
  if (GAI.tab === 'chat') gaiScroll();
}
function openGameAI(id, tab) {
  showScreen('gamelab');
  if (id && typeof glSelect === 'function') glSelect(id, false);
  GAI.tab = tab || 'improve';
  gaiRender();
  setTimeout(() => {
    const el = document.getElementById('gai');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 300);
}

// Refresh the studio whenever a different game is loaded, and keep the tuner in step with typed code.
const _glLoadGAI = glLoad;
glLoad = function () {
  const r = _glLoadGAI.apply(this, arguments);
  try {
    gaiRender();
  } catch (e) {}
  return r;
};
document.addEventListener('input', (e) => {
  if (e.target && e.target.id === 'gl-code' && GAI.tab === 'improve') {
    clearTimeout(GAI.typeT);
    GAI.typeT = setTimeout(() => {
      const t = document.getElementById('gai-tuner');
      if (t) t.innerHTML = gaiTunerHTML();
    }, 600);
  }
});
if (typeof GUIDE !== 'undefined')
  GUIDE.push({
    id: 'gameai',
    icon: '🤖',
    title: 'Game AI Studio (improve & fix games)',
    open: "openGameAI(null,'improve')",
    what: 'Under every game in the Game Lab: 💬 ask the AI about the game (with DeepSeek connected it rewrites the code for you), ✨ improve it with the 🎚️ Game Tuner sliders and one-tap upgrades, 🐞 let the robot playtester find bugs, and 🕘 undo any change.',
    steps: [
      'Open the Game Lab and pick a game.',
      'Scroll to 🤖 Game AI Studio under the game.',
      '✨ Improve → drag a Game Tuner slider (speed, gravity, lives…) — the game restarts with your change.',
      'Tap an upgrade (sound, power-ups, levels…) — the AI adds it, or shows you how.',
      '🐞 Find bugs → 🤖 Start the robot playtester. It plays for 5 seconds and lists any errors.',
      '🕘 Versions → ↺ Restore brings back any earlier version.',
    ],
    example:
      'Classic Snake → ✨ Improve → SPEED from 8 to 14 → the snake is faster. 🐞 Find bugs → ✅ no errors, 60 fps.',
  });
