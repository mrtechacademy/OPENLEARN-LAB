/* ==================== TRANSLATOR TOOL (any text, 110+ languages) ==================== */
const TRT = { from: 'auto', to: null };
const TRT_MAX_LENGTH = 5000;

// Uses the site's provider chain (with automatic backups); paragraphs are translated
// as one batch so line breaks survive exactly.
async function translateAny(text, from, to) {
  if (from === to) return { text, detected: null };
  const lines = text.split('\n').map((line) => line.trim() ? trSplitLongText(line) : []);
  const results = new Map();
  const parts = [...new Set(lines.flat())];
  let detected = null;
  for (const batch of trBatches(parts)) {
    const translations = await trRun(batch, to, from || 'auto');
    if (!translations) throw new Error('Translation unavailable');
    translations.forEach((result, i) => {
      results.set(batch[i], result.text);
      detected ||= Array.isArray(result.detected) ? result.detected[0] : result.detected;
    });
  }
  const translated = lines.map((chunks) => chunks.map((chunk) => results.get(chunk)).join(' '));
  return { text: translated.join('\n'), detected };
}
function langName(c) {
  const l = LANGS.find((x) => x.c === c);
  return l ? l.n.replace(' (original)', '') : c;
}
function langOptions(sel, withAuto) {
  return (
    (withAuto
      ? `<option data-notr value="auto" ${sel === 'auto' ? 'selected' : ''}>Detect language</option>`
      : '') +
    LANGS.slice()
      .sort((a, b) => a.n.localeCompare(b.n))
      .map(
        (l) =>
          `<option data-notr value="${l.c}" ${l.c === sel ? 'selected' : ''}>${l.f} ${l.n.replace(' (original)', '')}${l.nat ? ' · ' + l.nat : ''}</option>`,
      )
      .join('')
  );
}

function renderTranslator() {
  const root = document.getElementById('screen-translate');
  if (!TRT.to) TRT.to = TR.lang && TR.lang !== 'en' ? TR.lang : 'bn';
  if (!root.dataset.built) {
    root.dataset.built = '1';
    root.innerHTML = `
    <div class="bg-white border-b border-slate-200 px-4 py-3">
      <button onclick="showScreen('library')" class="text-xs font-medium text-slate-500 hover:text-slate-900 flex items-center gap-1.5"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Back to Library</button>
    </div>
    <div class="max-w-4xl mx-auto w-full px-4 py-8 flex-1">
      <div class="text-center mb-6">
        <div class="text-5xl mb-2">${moduleIcon('languages', 'lg')}</div>
        <h1 class="text-3xl font-extrabold text-slate-900">Translator</h1>
        <p class="text-slate-500 text-sm mt-2">Translate any word, sentence or paragraph between 110+ languages — then listen to it.</p>
      </div>
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-3">
        <select id="trt-from" aria-label="From language" onchange="TRT.from=this.value; runTranslator()" class="flex-1 min-w-0 bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-sky-400"></select>
        <button id="trt-swap" onclick="swapTranslator()" aria-label="Swap languages" title="Swap languages" class="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold hover:border-sky-400 transition">⇄</button>
        <select id="trt-to" aria-label="To language" onchange="TRT.to=this.value; runTranslator()" class="flex-1 min-w-0 bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-sky-400"></select>
        <button id="trt-gender" onclick="trToggleGender()" title="Voice for both languages" class="shrink-0 bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold hover:border-sky-400 transition whitespace-nowrap">${trGender() === 'male' ? '👨 Male voice' : '👩 Female voice'}</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <textarea id="trt-in" aria-label="Text to translate" dir="auto" maxlength="${TRT_MAX_LENGTH}" rows="8" oninput="scheduleTranslate()" placeholder="Type or paste text here…" class="flex-1 w-full p-4 text-sm rounded-t-2xl outline-none resize-y min-h-[180px]"></textarea>
          <div class="flex items-center justify-between gap-2 px-3 py-2 border-t border-slate-100">
            <span id="trt-count" class="text-[11px] text-slate-400">0 / 5000</span>
            <div class="flex gap-1.5">
              <button aria-label="Listen to original text" onclick="speakText(document.getElementById('trt-in').value, TRT.from==='auto'?(TRT.detected||'en'):TRT.from)" class="pbtn">🔊</button>
              <button aria-label="Clear text" onclick="document.getElementById('trt-in').value=''; runTranslator()" class="pbtn">✕</button>
            </div>
          </div>
        </div>
        <div class="bg-sky-50 rounded-2xl border border-sky-200 shadow-sm flex flex-col">
          <div data-notr id="trt-out" dir="auto" class="flex-1 p-4 text-sm text-slate-800 whitespace-pre-wrap break-words min-h-[180px]" hidden></div>
          <p id="trt-status" role="status" class="flex-1 p-4 text-sm text-slate-700">Translation appears here.</p>
          <div class="flex items-center justify-between gap-2 px-3 py-2 border-t border-sky-100">
            <span id="trt-detected" class="text-[11px] text-sky-700"></span>
            <div class="flex gap-1.5">
              <button id="trt-listen" aria-label="Listen to translation" disabled onclick="speakText(TRT.result, TRT.to)" class="pbtn disabled:opacity-50">🔊</button>
              <button id="trt-copy" disabled onclick="copyTranslation()" class="pbtn disabled:opacity-50">Copy</button>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-3 flex justify-end">
        <button onclick="runTranslator(true)" class="bg-sky-700 hover:bg-sky-800 text-white px-5 py-2.5 rounded-xl font-bold">Translate</button>
      </div>
      <div class="mt-5">
        <p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">⚡ Quick phrases</p>
        <div class="flex flex-wrap gap-2" id="trt-phrases" data-notr></div>
      </div>
      <p class="text-[11px] text-slate-400 text-center mt-6">Translation needs an internet connection. Want the whole site in your language? Tap the 🌐 button.</p>
    </div>`;
    const phrases = [
      'Hello, how are you?',
      'Thank you very much',
      'Where is the library?',
      'I am learning something new today',
      'What does this word mean?',
      'Good morning',
      'Can you help me?',
      'I love science',
    ];
    document.getElementById('trt-phrases').innerHTML = phrases
      .map(
        (p) =>
          `<button class="pbtn" onclick="document.getElementById('trt-in').value=this.textContent; runTranslator()">${escHtml(p)}</button>`,
      )
      .join('');
  }
  document.getElementById('trt-from').innerHTML = langOptions(TRT.from, true);
  document.getElementById('trt-to').innerHTML = langOptions(TRT.to, false);
  document.getElementById('trt-swap').disabled = !TRT.result || !translatorSource();
  refreshIcons();
}

function openTranslator(text) {
  showScreen('translate');
  if (text) {
    document.getElementById('trt-in').value = text.slice(0, TRT_MAX_LENGTH);
    runTranslator();
  }
  setTimeout(() => document.getElementById('trt-in').focus(), 100);
}
let trtTimer = null;
let trtRevision = 0;
function resetTranslatorResult(message) {
  TRT.result = '';
  TRT.detected = null;
  const out = document.getElementById('trt-out');
  out.textContent = '';
  out.hidden = true;
  const status = document.getElementById('trt-status');
  status.textContent = message;
  status.hidden = false;
  document.getElementById('trt-detected').textContent = '';
  document.getElementById('trt-copy').disabled = true;
  document.getElementById('trt-listen').disabled = true;
  document.getElementById('trt-swap').disabled = true;
}
function scheduleTranslate() {
  trtRevision++;
  clearTimeout(trtTimer);
  const text = document.getElementById('trt-in').value;
  document.getElementById('trt-count').textContent = `${text.length} / ${TRT_MAX_LENGTH}`;
  resetTranslatorResult(text.trim() ? 'Waiting for you to finish typing…' : 'Translation appears here.');
  if (!text.trim()) return;
  trtTimer = setTimeout(runTranslator, 500);
}
async function runTranslator(retry = false) {
  clearTimeout(trtTimer);
  const revision = ++trtRevision;
  const { from, to } = TRT;
  const input = document.getElementById('trt-in');
  const text = input.value.slice(0, TRT_MAX_LENGTH);
  input.value = text;
  document.getElementById('trt-count').textContent = `${text.length} / ${TRT_MAX_LENGTH}`;
  resetTranslatorResult(text.trim() ? 'Translating…' : 'Translation appears here.');
  if (!text.trim()) return;
  if (retry) trRetryProviders();
  try {
    const result = await translateAny(text, from, to);
    if (revision !== trtRevision) return;
    const out = document.getElementById('trt-out');
    TRT.result = out.textContent = result.text;
    TRT.detected = result.detected;
    document.getElementById('trt-swap').disabled = !translatorSource();
    out.lang = to;
    out.hidden = false;
    document.getElementById('trt-status').hidden = true;
    document.getElementById('trt-copy').disabled = false;
    document.getElementById('trt-listen').disabled = false;
    document.getElementById('trt-detected').textContent =
      from === 'auto' && result.detected ? 'Detected: ' + langName(result.detected) : '';
  } catch {
    if (revision === trtRevision) resetTranslatorResult('Translation is temporarily unavailable. Check your connection or choose the source language, then select Translate to retry.');
  }
}
function translatorSource() {
  const from = TRT.from === 'auto' ? TRT.detected : TRT.from;
  return LANGS.some((language) => language.c === from) ? from : null;
}
function swapTranslator() {
  const inp = document.getElementById('trt-in');
  const from = translatorSource();
  if (!from || !TRT.result) return;
  TRT.from = TRT.to;
  TRT.to = from;
  inp.value = TRT.result.slice(0, TRT_MAX_LENGTH);
  renderTranslator();
  runTranslator();
}
function copyTranslation() {
  const t = TRT.result;
  if (!t) return;
  if (navigator.clipboard)
    navigator.clipboard
      .writeText(t)
      .then(() => toastTr('📋 Copied!'))
      .catch(() => fallbackCopy(t, () => toastTr('📋 Copied!')));
  else fallbackCopy(t, () => toastTr('📋 Copied!'));
}
// Both sides of the translator speak with the same voice type — a man's voice unless the learner switches it.
function trGender() {
  try {
    return localStorage.getItem('trt_gender') || 'male';
  } catch (e) {
    return 'male';
  }
}
function trToggleGender() {
  const g = trGender() === 'male' ? 'female' : 'male';
  try {
    localStorage.setItem('trt_gender', g);
  } catch (e) {}
  const b = document.getElementById('trt-gender');
  if (b) b.textContent = g === 'male' ? '👨 Male voice' : '👩 Female voice';
  speakText(g === 'male' ? 'This is the male voice.' : 'This is the female voice.', 'en');
}
function speakText(text, lang) {
  if (!text || !text.trim() || !('speechSynthesis' in window)) return;
  stopSpeech();
  const u = new SpeechSynthesisUtterance(text.slice(0, 3000));
  u.lang = lang || 'en';
  u.rate = store.prefs.rate;
  if (!document.getElementById('screen-translate').classList.contains('hidden'))
    u.voiceGender = trGender();
  window.speechSynthesis.speak(u);
}
