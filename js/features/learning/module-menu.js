/* ==================== MODULE TOOLS: slides, revision and downloads for every subject ====================
   Slides   — a presenter for the whole module: a title slide, a slide per unit, one slide per lesson
              (summary, key idea, example) and a "check yourself" slide after each unit.
   Revision — key ideas for each unit, a 10-question self-test made from the lessons, and a tracker.
   Download — offline files: the module book, the slide deck, revision notes and plain text. If the site
              language is not English, the file can be translated into that language first. */

function moduleUnits(k) {
  const T = LIB[k],
    order = (UNIT_ORDER[k] || ['Foundations']).slice(),
    map = {};
  T.L.forEach((L, i) => {
    const u = L.u || 'Foundations';
    (map[u] = map[u] || []).push({ L, i });
    if (!order.includes(u)) order.push(u);
  });
  return order.filter((u) => map[u]).map((u) => ({ name: u, lessons: map[u] }));
}
const plain = (L) => L._p || (L._p = stripHTML(L.b));
function shortText(s, max) {
  s = s.replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return end > max * 0.5 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, '') + '…';
}
function unitQuestions(lessons, n) {
  if (typeof buildClozeQuiz !== 'function') return [];
  const text = lessons.map((o) => plain(o.L)).join('\n');
  return buildClozeQuiz(text, n)
    .filter((q) => q.opts && q.opts.length >= 3)
    .slice(0, n)
    .map((q) => ({
      q: q.before + ' _____ ' + q.after,
      ans: q.ans,
      opts: shuffle([q.ans, ...q.opts.filter((o) => o !== q.ans)].slice(0, 4)),
    }));
}

/* ---------- slides ---------- */
const SL = { k: null, slides: [], i: 0, speaking: false };
function buildSlides(k) {
  const T = LIB[k],
    units = moduleUnits(k),
    s = [];
  s.push({ type: 'title' });
  s.push({ type: 'overview', units });
  units.forEach((u, ui) => {
    s.push({ type: 'unit', u, ui });
    u.lessons.forEach((o) => s.push({ type: 'lesson', u, ui, L: o.L, i: o.i }));
    s.push({ type: 'check', u, ui });
  });
  s.push({ type: 'end' });
  return s;
}
function openSlides(k, at) {
  SL.k = k;
  SL.slides = buildSlides(k);
  SL.i = at || 0;
  showScreen('slides');
}
function slideHTML(sl, k) {
  const T = LIB[k];
  const units = moduleUnits(k),
    total = T.L.length;
  if (sl.type === 'title')
    return `<div class="sl-center"><div class="sl-icon">${topicBannerIcon(k)}</div><h1>${escHtml(T.n)}</h1><p class="sl-sub">${total} lessons in ${units.length} units — from the very first idea to advanced topics.</p><p class="sl-small">OPENLEARN LAB · Free learning for everyone</p></div>`;
  if (sl.type === 'overview')
    return `<h2>What you will learn</h2><ol class="sl-units">${sl.units.map((u, i) => `<li><b>${escHtml(u.name)}</b> <span>${u.lessons.length} lessons</span></li>`).join('')}</ol>`;
  if (sl.type === 'unit')
    return `<div class="sl-center"><p class="sl-kicker">Unit ${sl.ui + 1} of ${units.length}</p><h1>${escHtml(sl.u.name)}</h1><ul class="sl-list">${sl.u.lessons
      .slice(0, 8)
      .map((o) => `<li>${escHtml(o.L.t)}</li>`)
      .join(
        '',
      )}${sl.u.lessons.length > 8 ? `<li>…and ${sl.u.lessons.length - 8} more</li>` : ''}</ul></div>`;
  if (sl.type === 'lesson') {
    const L = sl.L,
      ex = L.x && L.x.code ? L.x : null;
    return `<p class="sl-kicker">${escHtml(sl.u.name)} · Lesson ${sl.i + 1}</p><h2>${escHtml(L.t)}</h2><p class="sl-body">${escHtml(shortText(plain(L), ex ? 300 : 460))}</p>
      ${ex ? `<pre class="sl-code" data-notr>${escHtml(ex.code.split('\n').slice(0, 9).join('\n'))}${ex.code.split('\n').length > 9 ? '\n…' : ''}</pre>` : ''}
      <div class="sl-idea">💡 <b>Key idea:</b> ${escHtml(L.i)}</div>`;
  }
  if (sl.type === 'check') {
    const qs = sl.qs || (sl.qs = unitQuestions(sl.u.lessons, 3));
    return `<p class="sl-kicker">Check yourself · ${escHtml(sl.u.name)}</p><h2>Can you fill the gaps?</h2>${qs.length ? `<ol class="sl-q">${qs.map((q) => `<li><p>${escHtml(q.q)}</p><details><summary>Show answer</summary><b>${escHtml(q.ans)}</b></details></li>`).join('')}</ol>` : '<p class="sl-body">Explain each lesson title of this unit to a friend in one sentence.</p>'}`;
  }
  return `<div class="sl-center"><div class="sl-icon">${moduleIcon('graduation-cap', 'lg')}</div><h1>Well done!</h1><p class="sl-sub">You reached the end of ${escHtml(T.n)}. Try the revision test, then the topic quiz.</p></div>`;
}
const SLIDE_CSS = `
.sl-card{position:relative;aspect-ratio:16/9;width:100%;border-radius:18px;overflow:hidden;background:linear-gradient(135deg,#1e1b4b,#312e81 55%,#4338ca);color:#f8fafc;padding:clamp(16px,4vw,48px);box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;font-family:Inter,system-ui,sans-serif}
.sl-card h1{font-size:clamp(22px,4.4vw,52px);font-weight:800;margin:.2em 0;line-height:1.1}
.sl-card h2{font-size:clamp(18px,3vw,36px);font-weight:800;margin:.2em 0 .5em;line-height:1.15}
.sl-center{text-align:center}
.sl-icon{font-size:clamp(36px,7vw,80px)}
.sl-icon img{width:clamp(48px,8vw,90px);height:auto}
.sl-sub{font-size:clamp(13px,1.8vw,22px);opacity:.9}
.sl-small{font-size:clamp(10px,1.2vw,14px);opacity:.6;margin-top:1em}
.sl-kicker{font-size:clamp(10px,1.3vw,15px);text-transform:uppercase;letter-spacing:.12em;color:#a5b4fc;font-weight:700;margin:0}
.sl-body{font-size:clamp(13px,1.9vw,22px);line-height:1.5;margin:0 0 .6em}
.sl-idea{margin-top:auto;background:rgba(250,204,21,.16);border:1px solid rgba(250,204,21,.5);border-radius:12px;padding:.6em .9em;font-size:clamp(12px,1.7vw,20px)}
.sl-code{background:#020617;color:#6ee7b7;border-radius:10px;padding:.6em .9em;font-size:clamp(9px,1.25vw,14px);overflow:hidden;margin:0 0 .6em;white-space:pre}
.sl-units{columns:2;font-size:clamp(12px,1.7vw,20px);line-height:1.7;margin:0;padding-left:1.4em}
.sl-units span{opacity:.6;font-size:.8em}
.sl-list{display:inline-block;text-align:left;font-size:clamp(12px,1.6vw,19px);line-height:1.6;margin:.6em 0 0}
.sl-q{font-size:clamp(12px,1.7vw,20px);line-height:1.45;padding-left:1.3em;margin:0}
.sl-q li{margin-bottom:.6em}.sl-q p{margin:0}
.sl-q summary{cursor:pointer;color:#a5b4fc;font-size:.85em}
`;
function renderSlides() {
  const root = document.getElementById('screen-slides'),
    k = SL.k;
  if (!k) return;
  const units = moduleUnits(k),
    sl = SL.slides[SL.i],
    n = SL.slides.length;
  if (!root.dataset.built) {
    root.dataset.built = '1';
    const st = document.createElement('style');
    st.textContent = SLIDE_CSS;
    document.head.appendChild(st);
  }
  root.innerHTML = `
  <div class="bg-white border-b border-slate-200 px-4 py-3 flex flex-wrap items-center gap-2">
    <button onclick="openTopic(SL.k)" class="text-xs font-medium text-slate-500 hover:text-slate-900 flex items-center gap-1.5"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Back to ${escHtml(LIB[k].n)}</button>
    <span class="flex-1"></span>
    <select onchange="SL.i=+this.value;renderSlides()" class="bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs max-w-[14rem]">
      ${SL.slides.map((s, i) => (s.type === 'unit' ? `<option value="${i}" ${sl.ui === s.ui ? 'selected' : ''}>Unit ${s.ui + 1}: ${escHtml(s.u.name)}</option>` : '')).join('')}
    </select>
    <button onclick="slideSpeak()" id="sl-speak" class="pbtn">${SL.speaking ? '⏹ Stop' : '🔊 Read'}</button>
    <button onclick="slideFull()" class="pbtn">⛶ Full screen</button>
    <button onclick="openModuleDownload(SL.k,'slides')" class="pbtn">⬇️ Download</button>
  </div>
  <div class="max-w-5xl mx-auto w-full px-4 py-6 flex-1">
    <div id="sl-stage" class="sl-card select-text">${slideHTML(sl, k)}</div>
    <div class="flex items-center justify-between gap-3 mt-4">
      <button onclick="slideGo(-1)" class="pbtn" ${SL.i === 0 ? 'disabled' : ''}>◀ Previous</button>
      <div class="flex-1 max-w-md"><div class="h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full bg-indigo-500" style="width:${((SL.i + 1) / n) * 100}%"></div></div>
        <p class="text-[11px] text-slate-500 text-center mt-1">Slide ${SL.i + 1} of ${n}${sl.type === 'lesson' ? ` · <button onclick="openLesson('${k}',${sl.i})" class="text-indigo-600 font-bold hover:underline">open the full lesson →</button>` : ''}</p></div>
      <button onclick="slideGo(1)" class="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-4 py-2 rounded-xl" ${SL.i >= n - 1 ? 'disabled' : ''}>Next ▶</button>
    </div>
    <p class="text-[11px] text-slate-400 text-center mt-3">Use ← → on the keyboard. In full screen, click the right or left side of a slide to move.</p>
  </div>`;
  document.getElementById('sl-stage').onclick = (e) => {
    if (document.fullscreenElement && !e.target.closest('summary,details,a,button'))
      slideGo(e.clientX > innerWidth / 2 ? 1 : -1);
  };
  refreshIcons();
}
function slideGo(d) {
  slideStop();
  SL.i = clamp(SL.i + d, 0, SL.slides.length - 1);
  renderSlides();
}
function slideFull() {
  const el = document.getElementById('sl-stage');
  (el.requestFullscreen || el.webkitRequestFullscreen || function () {}).call(el);
}
function slideSpeak() {
  if (SL.speaking) {
    slideStop();
    renderSlides();
    return;
  }
  if (!('speechSynthesis' in window)) return;
  const txt = document.getElementById('sl-stage').innerText.replace(/Show answer/g, '');
  const u = new SpeechSynthesisUtterance(txt);
  u.lang = TR.lang && TR.lang !== 'en' ? TR.lang : 'en';
  u.rate = 0.95;
  u.onend = () => {
    SL.speaking = false;
    const b = document.getElementById('sl-speak');
    if (b) b.textContent = '🔊 Read';
  };
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  SL.speaking = true;
  document.getElementById('sl-speak').textContent = '⏹ Stop';
}
function slideStop() {
  if (SL.speaking) {
    try {
      speechSynthesis.cancel();
    } catch (e) {}
    SL.speaking = false;
  }
}
document.addEventListener('keydown', (e) => {
  if (document.getElementById('screen-slides').classList.contains('hidden')) return;
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
    e.preventDefault();
    slideGo(1);
  }
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    slideGo(-1);
  }
});

/* ---------- revision ---------- */
const RV = { k: null, ui: 0, test: null };
function revDone() {
  store.revised = store.revised || {};
  return store.revised;
}
function openRevision(k, ui) {
  RV.k = k;
  RV.ui = ui || 0;
  RV.test = null;
  showScreen('revision');
}
function renderRevision() {
  const root = document.getElementById('screen-revision'),
    k = RV.k;
  if (!k) return;
  const units = moduleUnits(k),
    u = units[RV.ui] || units[0],
    done = revDone();
  const nDone = units.filter((x) => done[k + '|' + x.name]).length;
  root.innerHTML = `
  <div class="bg-white border-b border-slate-200 px-4 py-3 flex flex-wrap items-center gap-2">
    <button onclick="openTopic(RV.k)" class="text-xs font-medium text-slate-500 hover:text-slate-900 flex items-center gap-1.5"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Back to ${escHtml(LIB[k].n)}</button>
    <span class="flex-1"></span>
    <button onclick="openSlides(RV.k, SL.k===RV.k ? 0 : 0)" class="pbtn">🖼️ Slides</button>
    <button onclick="openModuleDownload(RV.k,'revision')" class="pbtn">⬇️ Download notes</button>
  </div>
  <div class="max-w-4xl mx-auto w-full px-4 py-6 flex-1">
    <div class="text-center mb-5">
      <div class="text-4xl mb-1">📝</div>
      <h1 class="text-2xl font-extrabold text-slate-900">Revision: ${escHtml(LIB[k].n)}</h1>
      <p class="text-sm text-slate-500 mt-1">Read the key ideas of a unit, test yourself, then mark it as revised. <b>${nDone}/${units.length}</b> units revised.</p>
      <div class="max-w-sm mx-auto mt-2 h-2 bg-slate-200 rounded-full overflow-hidden"><div class="h-full bg-emerald-500" style="width:${(nDone / units.length) * 100}%"></div></div>
    </div>
    <div class="flex flex-wrap gap-2 justify-center mb-5">${units.map((x, i) => `<button onclick="RV.ui=${i};RV.test=null;renderRevision()" class="px-3 py-1.5 rounded-full text-xs font-bold border ${i === RV.ui ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}">${done[k + '|' + x.name] ? '✅ ' : ''}${escHtml(x.name)}</button>`).join('')}</div>
    <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <div class="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-5">
        <h2 class="font-extrabold text-slate-900 mb-1">🔑 Key ideas — ${escHtml(u.name)}</h2>
        <p class="text-xs text-slate-400 mb-3">${u.lessons.length} lessons. Cover the right side and try to remember each idea from its title.</p>
        <ol class="space-y-2">${u.lessons.map((o) => `<li class="flex gap-3 text-sm"><button onclick="openLesson('${k}',${o.i})" class="font-bold text-indigo-700 hover:underline text-left w-2/5 shrink-0">${escHtml(o.L.t)}</button><span class="text-slate-600">${escHtml(o.L.i)}</span></li>`).join('')}</ol>
      </div>
      <div class="lg:col-span-2 flex flex-col gap-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-5" id="rv-test">${revTestHTML(u)}</div>
        <button onclick="revMark()" class="rounded-2xl p-4 font-bold text-sm ${done[k + '|' + u.name] ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-emerald-600 text-white hover:bg-emerald-700'}">${done[k + '|' + u.name] ? '✅ Revised on ' + new Date(done[k + '|' + u.name]).toLocaleDateString() + ' — tap to undo' : '✔ Mark this unit as revised'}</button>
        <button onclick="startQuiz(RV.k,10)" class="pbtn">🎯 Full topic quiz</button>
      </div>
    </div>
  </div>`;
  refreshIcons();
}
function revTestHTML(u) {
  if (!RV.test)
    return `<h2 class="font-extrabold text-slate-900 mb-1">🧪 Self-test</h2><p class="text-sm text-slate-500 mb-3">10 fill-the-gap questions made from this unit's lessons.</p><button onclick="revStart()" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2.5 rounded-xl">Start the test</button>`;
  const t = RV.test;
  if (t.i >= t.qs.length)
    return `<h2 class="font-extrabold text-slate-900 mb-1">Result: ${t.score}/${t.qs.length}</h2><p class="text-sm text-slate-600 mb-3">${t.score >= t.qs.length * 0.8 ? 'Excellent — you know this unit! Mark it as revised.' : t.score >= t.qs.length * 0.5 ? 'Good. Re-read the key ideas you missed, then try again.' : 'Read the key ideas again, then retry.'}</p><button onclick="revStart()" class="w-full pbtn">↺ New test</button>`;
  const q = t.qs[t.i];
  return `<p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Question ${t.i + 1} of ${t.qs.length} · Score ${t.score}</p>
    <p class="text-sm text-slate-800 my-3 leading-relaxed">${escHtml(q.q)}</p>
    <div class="space-y-2">${q.opts
      .map((o, oi) => {
        let c = 'bg-white border-slate-200 hover:border-indigo-400';
        if (t.picked != null) {
          if (o === q.ans) c = 'bg-emerald-100 border-emerald-400';
          else if (o === t.picked) c = 'bg-rose-100 border-rose-400';
        }
        return `<button ${t.picked != null ? 'disabled' : ''} onclick="revPick(${oi})" class="w-full text-left text-sm border rounded-xl px-3 py-2 ${c}">${escHtml(o)}</button>`;
      })
      .join('')}</div>
    ${t.picked != null ? `<button onclick="RV.test.i++;RV.test.picked=null;document.getElementById('rv-test').innerHTML=revTestHTML(moduleUnits(RV.k)[RV.ui])" class="w-full mt-3 bg-slate-900 text-white font-bold text-sm py-2 rounded-xl">Next →</button>` : ''}`;
}
function revStart() {
  const u = moduleUnits(RV.k)[RV.ui],
    qs = unitQuestions(u.lessons, 10);
  if (!qs.length) {
    trAlert('Not enough text in this unit for a test — read the key ideas instead.');
    return;
  }
  RV.test = { qs, i: 0, score: 0, picked: null };
  document.getElementById('rv-test').innerHTML = revTestHTML(u);
}
function revPick(oi) {
  const t = RV.test,
    q = t.qs[t.i],
    o = q.opts[oi];
  t.picked = o;
  if (o === q.ans) {
    t.score++;
    beep(880, 0.08);
  } else beep(300, 0.12, 'triangle', 0.08);
  document.getElementById('rv-test').innerHTML = revTestHTML(moduleUnits(RV.k)[RV.ui]);
}
function revMark() {
  const name = moduleUnits(RV.k)[RV.ui].name,
    d = revDone(),
    key = RV.k + '|' + name;
  if (d[key]) delete d[key];
  else d[key] = Date.now();
  save();
  renderRevision();
}

/* ---------- downloads ---------- */
const DL = { k: null, busy: false };
function openModuleDownload(k, preset) {
  DL.k = k;
  const m = document.getElementById('mod-dl'),
    T = LIB[k],
    other = TR.lang && TR.lang !== 'en';
  const langName = other ? (LANGS.find((l) => l.c === TR.lang) || { n: TR.lang }).n : '';
  const opt = (id, ic, title, desc, sel) =>
    `<label class="flex gap-3 items-start border rounded-xl p-3 cursor-pointer hover:border-indigo-400 has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50"><input type="radio" name="dlkind" value="${id}" ${sel ? 'checked' : ''} class="mt-1 accent-indigo-600"><span><b class="text-slate-900">${ic} ${title}</b><span class="block text-xs text-slate-500 mt-0.5">${desc}</span></span></label>`;
  m.querySelector('#mod-dl-body').innerHTML = `
    <h2 class="text-xl font-extrabold text-slate-900">⬇️ Download ${escHtml(T.n)}</h2>
    <p class="text-sm text-slate-500 mt-1 mb-4">Files open in any web browser and work without the internet. To make a PDF, open the file and choose <b>Print → Save as PDF</b>.</p>
    <div class="space-y-2">
      ${opt('book', '📘', 'Module book', 'All ' + T.L.length + ' lessons by unit, with a contents page, key ideas and code examples.', !preset || preset === 'book')}
      ${opt('slides', '🖼️', 'Slide deck', 'Every unit and lesson as presentation slides. Use ← → to present; prints one slide per page.', preset === 'slides')}
      ${opt('revision', '📝', 'Revision notes', 'Key ideas for each unit plus practice questions with hidden answers.', preset === 'revision')}
      ${opt('text', '📄', 'Plain text (.txt)', 'Simple text of every lesson — small, and opens on any device.', preset === 'text')}
    </div>
    ${other ? `<label class="flex items-center gap-2 mt-4 text-sm text-slate-700"><input id="dl-tr" type="checkbox" checked class="w-4 h-4 accent-indigo-600"> Translate the file into <b>${escHtml(langName)}</b> <span class="text-xs text-slate-400">(needs internet; may take a minute)</span></label>` : ''}
    <div id="dl-progress" class="hidden mt-4"><div class="h-2 bg-slate-200 rounded-full overflow-hidden"><div id="dl-bar" class="h-full bg-indigo-500 transition-all" style="width:0"></div></div><p id="dl-msg" class="text-xs text-slate-500 mt-1"></p></div>
    <div class="flex gap-2 mt-5">
      <button onclick="doModuleDownload()" id="dl-go" class="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl">⬇️ Download</button>
      <button onclick="closeModuleDownload()" class="pbtn">Close</button>
    </div>
    <p class="text-[11px] text-slate-400 mt-3">Tip: the whole site's lessons are free to share for learning. Images and logos are not included in the files.</p>`;
  m.classList.remove('hidden');
}
function closeModuleDownload() {
  if (!DL.busy) document.getElementById('mod-dl').classList.add('hidden');
}
function saveFile(name, text, type) {
  const blob = new Blob([text], { type: type || 'text/html;charset=utf-8' }),
    url = URL.createObjectURL(blob),
    a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
// Translate a list of strings in chunks with a progress bar; anything that fails stays in English.
async function dlTranslate(list) {
  const uniq = [...new Set(list.filter((s) => s && s.trim()))],
    map = {};
  const bar = document.getElementById('dl-bar'),
    msg = document.getElementById('dl-msg');
  for (let i = 0; i < uniq.length; i += 60) {
    const part = uniq.slice(i, i + 60);
    try {
      Object.assign(map, await translateMany(part));
    } catch (e) {}
    bar.style.width = Math.round(Math.min(1, (i + 60) / uniq.length) * 100) + '%';
    msg.textContent =
      'Translating… ' + Math.min(uniq.length, i + 60) + ' of ' + uniq.length + ' pieces of text';
  }
  return (s) => (map[s] && map[s] !== s ? map[s] : s);
}
async function doModuleDownload() {
  if (DL.busy) return;
  const k = DL.k,
    T = LIB[k],
    kind = (document.querySelector('input[name=dlkind]:checked') || {}).value || 'book';
  const doTr = !!(document.getElementById('dl-tr') && document.getElementById('dl-tr').checked);
  const units = moduleUnits(k);
  DL.busy = true;
  document.getElementById('dl-go').disabled = true;
  document.getElementById('dl-progress').classList.remove('hidden');
  document.getElementById('dl-msg').textContent = 'Preparing…';
  try {
    let tr = (s) => s;
    // Collect every string the file will contain, so it can be translated in one go.
    const qsByUnit = units.map((u) => unitQuestions(u.lessons, kind === 'revision' ? 8 : 3));
    if (doTr) {
      const strings = [T.n, ...units.map((u) => u.name)];
      units.forEach((u) =>
        u.lessons.forEach((o) => {
          strings.push(o.L.t, o.L.i);
          if (kind !== 'revision')
            strings.push(
              kind === 'slides'
                ? shortText(plain(o.L), o.L.x && o.L.x.code ? 300 : 460)
                : plain(o.L).replace(/\s+/g, ' ').trim(),
            );
        }),
      );
      qsByUnit.forEach((qs) => qs.forEach((q) => strings.push(q.q, q.ans)));
      strings.push(...DL_UI);
      tr = await dlTranslate(strings);
    }
    const lang = doTr ? TR.lang : 'en',
      dir = ['ar', 'he', 'fa', 'ur', 'yi', 'ps', 'sd', 'ug'].includes(lang) ? 'rtl' : 'ltr';
    const slug = T.n
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const date = new Date().toLocaleDateString();
    if (kind === 'text') {
      const out = [tr(T.n) + ' — OPENLEARN LAB', '='.repeat(40), ''];
      units.forEach((u, ui) => {
        out.push('', ui + 1 + '. ' + tr(u.name).toUpperCase(), '-'.repeat(30));
        u.lessons.forEach((o) => {
          out.push(
            '',
            '• ' + tr(o.L.t),
            tr(plain(o.L).replace(/\s+/g, ' ').trim()),
            '  ' + tr('Key idea') + ': ' + tr(o.L.i),
          );
          if (o.L.x && o.L.x.code) out.push('', o.L.x.code);
        });
      });
      saveFile(
        slug + (doTr ? '-' + lang : '') + '.txt',
        out.join('\n'),
        'text/plain;charset=utf-8',
      );
    } else {
      const html =
        kind === 'book'
          ? dlBook(k, units, tr)
          : kind === 'slides'
            ? dlSlides(k, units, qsByUnit, tr)
            : dlRevision(k, units, qsByUnit, tr);
      saveFile(
        slug + '-' + kind + (doTr ? '-' + lang : '') + '.html',
        `<!DOCTYPE html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escHtml(tr(T.n))} — OPENLEARN LAB</title>${html.head}</head><body>${html.body}<footer>${escHtml(tr('Made with OPENLEARN LAB'))} · ${date}</footer></body></html>`,
      );
    }
    document.getElementById('dl-bar').style.width = '100%';
    document.getElementById('dl-msg').textContent = '✅ Downloaded. Look in your Downloads folder.';
  } catch (e) {
    document.getElementById('dl-msg').textContent = '⚠️ Could not make the file: ' + e.message;
  }
  DL.busy = false;
  document.getElementById('dl-go').disabled = false;
}
const DL_UI = [
  'Contents',
  'Key idea',
  'Example',
  'lessons',
  'Unit',
  'Check yourself',
  'Show answer',
  'Answers',
  'Practice questions',
  'Made with OPENLEARN LAB',
  'Print or save as PDF',
  'Use the arrow keys to move between slides',
  'Revision notes',
  'Key ideas',
];
const DL_BASE_CSS = `<style>
body{font-family:Inter,system-ui,"Segoe UI",Roboto,sans-serif;color:#0f172a;max-width:860px;margin:0 auto;padding:24px;line-height:1.6;background:#fff}
h1{font-size:2.1em;margin:.2em 0}h2{margin-top:1.8em;border-bottom:3px solid #6366f1;padding-bottom:.2em}h3{margin:1.2em 0 .3em}
.idea{background:#fef9c3;border-left:4px solid #eab308;padding:.4em .8em;border-radius:6px}
pre{background:#0f172a;color:#a7f3d0;padding:12px;border-radius:8px;overflow:auto;font-size:13px;direction:ltr;text-align:left}
.toc a{color:#4338ca;text-decoration:none}.toc li{margin:.15em 0}
.btn{display:inline-block;background:#4f46e5;color:#fff;border:0;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer}
footer{margin-top:3em;color:#94a3b8;font-size:12px;text-align:center}
details summary{cursor:pointer;color:#4338ca}
@media print{.noprint{display:none}h2{page-break-before:always}h2:first-of-type{page-break-before:auto}}
</style>`;
function dlBook(k, units, tr) {
  const T = LIB[k];
  const body = `<p class="noprint"><button class="btn" onclick="print()">🖨️ ${escHtml(tr('Print or save as PDF'))}</button></p>
    <h1>${escHtml(tr(T.n))}</h1><p>${T.L.length} ${escHtml(tr('lessons'))} · OPENLEARN LAB</p>
    <h2>${escHtml(tr('Contents'))}</h2><ol class="toc">${units.map((u, ui) => `<li><a href="#u${ui}">${escHtml(tr(u.name))}</a> (${u.lessons.length})</li>`).join('')}</ol>
    ${units
      .map(
        (u, ui) =>
          `<h2 id="u${ui}">${escHtml(tr('Unit'))} ${ui + 1}: ${escHtml(tr(u.name))}</h2>${u.lessons
            .map((o) => {
              const L = o.L,
                raw = plain(L).replace(/\s+/g, ' ').trim(),
                t = tr(raw);
              return `<h3>${o.i + 1}. ${escHtml(tr(L.t))}</h3>${t === raw ? L.b : '<p>' + escHtml(t) + '</p>'}<p class="idea">💡 <b>${escHtml(tr('Key idea'))}:</b> ${escHtml(tr(L.i))}</p>${L.x && L.x.code ? `<p><b>${escHtml(tr('Example'))}</b> (${escHtml(L.x.lang || '')}):</p><pre>${escHtml(L.x.code)}</pre>` : ''}`;
            })
            .join('')}`,
      )
      .join('')}`;
  return { head: DL_BASE_CSS, body };
}
function dlSlides(k, units, qsByUnit, tr) {
  const T = LIB[k],
    s = [];
  s.push(
    `<div class="sl-center"><h1>${escHtml(tr(T.n))}</h1><p class="sl-sub">${T.L.length} ${escHtml(tr('lessons'))}</p><p class="sl-small">OPENLEARN LAB</p></div>`,
  );
  s.push(
    `<h2>${escHtml(tr('Contents'))}</h2><ol class="sl-units">${units.map((u) => `<li><b>${escHtml(tr(u.name))}</b> <span>${u.lessons.length}</span></li>`).join('')}</ol>`,
  );
  units.forEach((u, ui) => {
    s.push(
      `<div class="sl-center"><p class="sl-kicker">${escHtml(tr('Unit'))} ${ui + 1}</p><h1>${escHtml(tr(u.name))}</h1></div>`,
    );
    u.lessons.forEach((o) => {
      const L = o.L;
      s.push(
        `<p class="sl-kicker">${escHtml(tr(u.name))}</p><h2>${escHtml(tr(L.t))}</h2><p class="sl-body">${escHtml(tr(shortText(plain(L), L.x && L.x.code ? 300 : 460)))}</p>${L.x && L.x.code ? `<pre class="sl-code">${escHtml(L.x.code.split('\n').slice(0, 9).join('\n'))}</pre>` : ''}<div class="sl-idea">💡 <b>${escHtml(tr('Key idea'))}:</b> ${escHtml(tr(L.i))}</div>`,
      );
    });
    const qs = qsByUnit[ui];
    if (qs.length)
      s.push(
        `<p class="sl-kicker">${escHtml(tr('Check yourself'))}</p><ol class="sl-q">${qs.map((q) => `<li><p>${escHtml(tr(q.q))}</p><details><summary>${escHtml(tr('Show answer'))}</summary><b>${escHtml(tr(q.ans))}</b></details></li>`).join('')}</ol>`,
      );
  });
  const head = `<style>${SLIDE_CSS}
body{margin:0;background:#0f172a;font-family:Inter,system-ui,sans-serif}
.deck{max-width:1100px;margin:0 auto;padding:16px}
.sl-card{display:none}.sl-card.on{display:flex}
.bar{display:flex;gap:8px;align-items:center;justify-content:center;color:#cbd5e1;padding:12px;font-size:14px}
.bar button{background:#4f46e5;color:#fff;border:0;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer}
footer{color:#64748b;text-align:center;font-size:12px;padding:10px}
@media print{body{background:#fff}.bar,footer{display:none}.deck{max-width:none;padding:0}.sl-card{display:flex!important;page-break-after:always;border-radius:0;width:100%;height:100vh;aspect-ratio:auto;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style>`;
  const body = `<div class="deck">${s.map((h, i) => `<section class="sl-card${i ? '' : ' on'}">${h}</section>`).join('')}</div>
    <div class="bar"><button onclick="go(-1)">◀</button><span id="n"></span><button onclick="go(1)">▶</button><button onclick="document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()">⛶</button><button onclick="print()">🖨️</button></div>
    <p class="bar" style="font-size:12px">${escHtml(tr('Use the arrow keys to move between slides'))}</p>
    <script>var c=document.querySelectorAll('.sl-card'),i=0;function show(){c.forEach(function(e,j){e.classList.toggle('on',j===i)});document.getElementById('n').textContent=(i+1)+' / '+c.length;}function go(d){i=Math.max(0,Math.min(c.length-1,i+d));show();}document.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'||e.key==='PageUp')go(-1)});document.querySelector('.deck').addEventListener('click',function(e){if(e.target.closest('details'))return;go(e.clientX>innerWidth/2?1:-1)});show();<\/script>`;
  return { head, body };
}
function dlRevision(k, units, qsByUnit, tr) {
  const T = LIB[k];
  const body = `<p class="noprint"><button class="btn" onclick="print()">🖨️ ${escHtml(tr('Print or save as PDF'))}</button></p>
    <h1>${escHtml(tr(T.n))} — ${escHtml(tr('Revision notes'))}</h1>
    ${units
      .map(
        (
          u,
          ui,
        ) => `<h2>${ui + 1}. ${escHtml(tr(u.name))}</h2><h3>${escHtml(tr('Key ideas'))}</h3><ul>${u.lessons.map((o) => `<li><b>${escHtml(tr(o.L.t))}</b> — ${escHtml(tr(o.L.i))}</li>`).join('')}</ul>
      ${qsByUnit[ui].length ? `<h3>${escHtml(tr('Practice questions'))}</h3><ol>${qsByUnit[ui].map((q) => `<li>${escHtml(tr(q.q))}<details><summary>${escHtml(tr('Show answer'))}</summary><b>${escHtml(tr(q.ans))}</b></details></li>`).join('')}</ol>` : ''}`,
      )
      .join('')}`;
  return { head: DL_BASE_CSS + '<style>li{margin:.3em 0}</style>', body };
}

/* ---------- register screens, nav and help ---------- */
SCREENS.slides = 'screen-slides';
SCREENS.revision = 'screen-revision';
NAV_FOR.slides = 'library';
NAV_FOR.revision = 'library';
const _showScreenModules = showScreen;
showScreen = function (name) {
  if (name !== 'slides') slideStop();
  _showScreenModules(name);
  if (name === 'slides') renderSlides();
  if (name === 'revision') renderRevision();
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModuleDownload();
});
GUIDE.splice(
  GUIDE.findIndex((g) => g.id === 'topic') + 1,
  0,
  {
    id: 'slides',
    icon: '🖼️',
    title: 'Slides for every subject',
    screen: 'slides',
    open: "openSlides(state.topic||'science')",
    what: 'Turns a whole subject into a slide presentation: a title slide, a slide for each unit, one slide per lesson (summary, key idea, example) and a "check yourself" slide after every unit.',
    steps: [
      'Open any subject and tap 🖼️ Slides.',
      'Use ◀ ▶ or the arrow keys to move; pick a unit from the menu to jump.',
      '⛶ Full screen presents to a class — click the right or left side of the slide to move.',
      '🔊 Read reads the slide aloud (in your chosen language when the site is translated).',
      '"Open the full lesson" goes to the complete lesson.',
    ],
    example: 'Open Arduino → 🖼️ Slides → choose "Unit 3" → present it in full screen.',
  },
  {
    id: 'revision',
    icon: '📝',
    title: 'Revision',
    screen: 'revision',
    open: "openRevision(state.topic||'science')",
    what: 'Revise one unit at a time: every key idea on one page, a 10-question self-test made from the lessons, and a tracker of the units you have revised.',
    steps: [
      'Open any subject and tap 📝 Revision.',
      'Choose a unit at the top.',
      'Read the key ideas — cover the right side and test your memory.',
      'Tap Start the test for 10 fill-the-gap questions.',
      'Mark the unit as revised; the progress bar shows how much of the subject you have revised.',
    ],
    example:
      'History → 📝 Revision → "Ancient Civilizations" → Start the test → 9/10 → Mark as revised.',
  },
  {
    id: 'download',
    icon: '⬇️',
    title: 'Download a subject',
    open: "openModuleDownload(state.topic||'science')",
    what: 'Save a whole subject to your device to learn offline: the module book, the slide deck, revision notes or plain text. When the site is in another language, the file can be translated too.',
    steps: [
      'Open any subject and tap ⬇️ Download.',
      'Choose Module book, Slide deck, Revision notes or Plain text.',
      'If the site is in another language, keep "Translate the file" ticked.',
      'Tap Download — the file goes to your Downloads folder and opens in any browser, even offline.',
      'To make a PDF, open the file and choose Print → Save as PDF.',
    ],
    example: 'Science → ⬇️ Download → Revision notes → Download → print them before an exam.',
  },
);
