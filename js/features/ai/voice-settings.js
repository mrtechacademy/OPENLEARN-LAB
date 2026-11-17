/* ==================== VOICE & ACCENT: choose how Read Aloud sounds ====================
   Pick an accent (American, British, Indian, Australian… or Bangladesh / India Bangla, Brazil / Portugal…),
   or any exact voice installed on this device, plus pitch and speed. The choice is remembered and used by
   every Read Aloud, Listen, Narrate and AI-call voice on the site (see speech-fix.js → SpeechPrefs). */

const VP_ACCENTS = {
  en: [
    ['en-US', '🇺🇸', 'American'],
    ['en-GB', '🇬🇧', 'British'],
    ['en-IN', '🇮🇳', 'Indian'],
    ['en-AU', '🇦🇺', 'Australian'],
    ['en-CA', '🇨🇦', 'Canadian'],
    ['en-IE', '🇮🇪', 'Irish'],
    ['en-ZA', '🇿🇦', 'South African'],
    ['en-NZ', '🇳🇿', 'New Zealand'],
  ],
  bn: [
    ['bn-BD', '🇧🇩', 'Bangladesh'],
    ['bn-IN', '🇮🇳', 'India (Kolkata)'],
  ],
  es: [
    ['es-ES', '🇪🇸', 'Spain'],
    ['es-MX', '🇲🇽', 'Mexico'],
    ['es-US', '🇺🇸', 'United States'],
  ],
  fr: [
    ['fr-FR', '🇫🇷', 'France'],
    ['fr-CA', '🇨🇦', 'Canada'],
  ],
  pt: [
    ['pt-BR', '🇧🇷', 'Brazil'],
    ['pt-PT', '🇵🇹', 'Portugal'],
  ],
  zh: [
    ['zh-CN', '🇨🇳', 'Mainland China'],
    ['zh-TW', '🇹🇼', 'Taiwan'],
  ],
  ar: [
    ['ar-SA', '🇸🇦', 'Saudi Arabia'],
    ['ar-EG', '🇪🇬', 'Egypt'],
  ],
  hi: [['hi-IN', '🇮🇳', 'India']],
  ur: [
    ['ur-PK', '🇵🇰', 'Pakistan'],
    ['ur-IN', '🇮🇳', 'India'],
  ],
  de: [
    ['de-DE', '🇩🇪', 'Germany'],
    ['de-AT', '🇦🇹', 'Austria'],
  ],
};
const VP_SAMPLE = {
  en: 'Hello! This is how I will read your lessons aloud.',
  bn: 'হ্যালো! আমি এভাবেই তোমার পাঠগুলো পড়ে শোনাব।',
  hi: 'नमस्ते! मैं आपके पाठ इसी तरह पढ़कर सुनाऊँगा।',
  es: '¡Hola! Así leeré tus lecciones en voz alta.',
  fr: 'Bonjour ! Voici comment je lirai tes leçons à voix haute.',
  pt: 'Olá! É assim que vou ler as tuas lições em voz alta.',
  ar: 'مرحبًا! هكذا سأقرأ لك الدروس بصوت عالٍ.',
  zh: '你好！我会这样为你朗读课程。',
  ur: 'ہیلو! میں آپ کے اسباق اسی طرح پڑھ کر سناؤں گا۔',
  de: 'Hallo! So lese ich dir deine Lektionen vor.',
};
const VP = { lang: null };
const vpLangName = (c) => {
  const L = (typeof LANGS !== 'undefined' ? LANGS : []).find((x) => x.c === c);
  return L
    ? L.n.replace(' (original)', '')
    : { en: 'English', bn: 'Bangla', zh: 'Chinese' }[c] || c;
};
function vpPrefs() {
  const p = window.SpeechPrefs ? SpeechPrefs.get() : {};
  p.accent = p.accent || {};
  p.voice = p.voice || {};
  return p;
}
function vpSave(p) {
  if (window.SpeechPrefs) SpeechPrefs.set(p);
}

function openVoicePicker(lang) {
  VP.lang =
    lang ||
    VP.lang ||
    (typeof TR !== 'undefined' && TR.lang && TR.lang !== 'en' ? TR.lang.split('-')[0] : 'en');
  let m = document.getElementById('vp-modal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'vp-modal';
    m.className =
      'fixed inset-0 z-[70] bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-3';
    m.onclick = (e) => {
      if (e.target === m) closeVoicePicker();
    };
    m.innerHTML = `<div class="bg-white rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto p-5 relative"><button onclick="closeVoicePicker()" class="absolute top-3 right-3 w-9 h-9 rounded-lg bg-slate-100 text-slate-600 font-bold hover:text-rose-500" aria-label="Close">✕</button><div id="vp-body"></div></div>`;
    document.body.appendChild(m);
  }
  m.classList.remove('hidden');
  vpRender();
  if (window.speechSynthesis)
    speechSynthesis.onvoiceschanged = () => {
      if (!m.classList.contains('hidden')) vpRender();
    };
}
function closeVoicePicker() {
  const m = document.getElementById('vp-modal');
  if (m) m.classList.add('hidden');
  try {
    speechSynthesis.cancel();
  } catch (e) {}
}
function vpRender() {
  const body = document.getElementById('vp-body');
  if (!body) return;
  const base = VP.lang,
    p = vpPrefs(),
    acc = p.accent[base],
    vname = p.voice[base];
  const voices = (window.SpeechPrefs ? SpeechPrefs.voices() : []).filter(
    (v) => v.lang && v.lang.toLowerCase().replace('_', '-').split('-')[0] === base,
  );
  const site = typeof TR !== 'undefined' && TR.lang ? TR.lang.split('-')[0] : 'en';
  const langs = [...new Set(['en', site, base, ...Object.keys(VP_ACCENTS)])];
  const rate = (typeof store !== 'undefined' && store.prefs && store.prefs.rate) || 1,
    pitch = isFinite(p.pitch) ? p.pitch : 1;
  const chip = (on, label, click) =>
    `<button onclick="${click}" class="px-3 py-2 rounded-xl border-2 text-sm font-bold ${on ? 'border-violet-500 bg-violet-50 text-violet-800' : 'border-slate-200 hover:border-violet-300 text-slate-700'}">${label}</button>`;
  body.innerHTML = `
    <h2 class="text-xl font-extrabold text-slate-900">🗣️ Voice & accent</h2>
    <p class="text-sm text-slate-500 mb-4">Choose how Read Aloud sounds. Your choice is used everywhere on the site.</p>
    <label class="block text-xs font-bold text-slate-500 mb-1">Language</label>
    <select onchange="VP.lang=this.value;vpRender()" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mb-4" data-notr>${langs.map((c) => `<option value="${c}" ${c === base ? 'selected' : ''}>${vpLangName(c)}${c === site && c !== 'en' ? ' (site language)' : ''}</option>`).join('')}</select>
    <p class="text-xs font-bold text-slate-500 mb-2">Accent</p>
    <div class="flex flex-wrap gap-2 mb-4">
      ${chip(!acc && !vname, '✨ Automatic', `vpAccent('')`)}
      ${(VP_ACCENTS[base] || []).map(([code, flag, name]) => chip(acc === code && !vname, `${flag} ${name}`, `vpAccent('${code}')`)).join('')}
    </div>
    <p class="text-xs font-bold text-slate-500 mb-2">Voice type</p>
    <div class="flex flex-wrap gap-2 mb-4">${[
      ['auto', '✨ Automatic'],
      ['male', '👨 Man'],
      ['female', '👩 Woman'],
    ]
      .map(([g, l]) => chip((p.gender || 'auto') === g, l, `vpGender('${g}')`))
      .join('')}</div>
    <p class="text-xs font-bold text-slate-500 mb-2">Or pick an exact voice <span class="font-normal">(${voices.length} on this device)</span></p>
    <div class="space-y-1.5 mb-4 max-h-56 overflow-y-auto pr-1">
      ${voices
        .map(
          (
            v,
          ) => `<div class="flex items-center gap-2 rounded-xl border ${vname === v.name ? 'border-violet-500 bg-violet-50' : 'border-slate-200'} px-3 py-2">
        <button onclick="vpVoice(${JSON.stringify(v.name).replace(/"/g, '&quot;')})" class="flex-1 text-left min-w-0"><span class="block text-sm font-bold text-slate-800 truncate" data-notr>${escHtml(v.name)}</span><span class="text-[11px] text-slate-500">${v.lang} · ${v.localService ? 'on this device' : 'online voice'}${SpeechPrefs.genderOf(v) === 'male' ? ' · 👨 man' : SpeechPrefs.genderOf(v) === 'female' ? ' · 👩 woman' : ''}</span></button>
        <button onclick="vpTry(${JSON.stringify(v.name).replace(/"/g, '&quot;')})" class="pbtn !py-1">▶</button></div>`,
        )
        .join('')}
      <div class="flex items-center gap-2 rounded-xl border ${vname === '__online' ? 'border-violet-500 bg-violet-50' : 'border-slate-200'} px-3 py-2">
        <button onclick="vpVoice('__online')" class="flex-1 text-left"><span class="block text-sm font-bold text-slate-800">🌐 Online voice</span><span class="text-[11px] text-slate-500">Natural voice from the internet${acc ? ' — ' + acc : ''}. Works for languages your device doesn't have.</span></button>
        <button onclick="vpTry('__online')" class="pbtn !py-1">▶</button></div>
      ${voices.length ? '' : `<p class="text-xs text-amber-700 bg-amber-50 rounded-lg p-2">No ${vpLangName(base)} voice is installed on this device, so the online voice is used. On Windows you can add one in Settings → Time & language → Speech.</p>`}
    </div>
    <div class="grid grid-cols-2 gap-4 mb-4">
      <label class="text-xs font-bold text-slate-500">Speed <span id="vp-rate">${(+rate).toFixed(1)}×</span><input type="range" min="0.6" max="1.6" step="0.1" value="${rate}" oninput="vpRate(this.value)" class="w-full accent-violet-600"></label>
      <label class="text-xs font-bold text-slate-500">Pitch <span id="vp-pitch">${(+pitch).toFixed(1)}</span><input type="range" min="0.5" max="1.5" step="0.1" value="${pitch}" oninput="vpPitch(this.value)" class="w-full accent-violet-600"></label>
    </div>
    <div class="flex gap-2"><button onclick="vpTry()" class="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-bold py-2.5 rounded-xl">▶ Hear it</button><button onclick="vpReset()" class="pbtn">↺ Reset</button></div>`;
}
function vpSpeak(text, lang) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = (store.prefs && store.prefs.rate) || 1;
    speechSynthesis.speak(u);
  } catch (e) {}
}
function vpTry(name) {
  const base = VP.lang,
    p = vpPrefs();
  if (name !== undefined) {
    const old = p.voice[base];
    p.voice[base] = name;
    vpSave(p);
    vpSpeak(VP_SAMPLE[base] || VP_SAMPLE.en, base);
    setTimeout(() => {
      const q = vpPrefs();
      if (old === undefined) delete q.voice[base];
      else q.voice[base] = old;
      vpSave(q);
    }, 60);
    return;
  }
  vpSpeak(VP_SAMPLE[base] || VP_SAMPLE.en, base);
}
function vpAccent(code) {
  const p = vpPrefs();
  delete p.voice[VP.lang];
  if (code) p.accent[VP.lang] = code;
  else delete p.accent[VP.lang];
  vpSave(p);
  vpRender();
  vpTry();
}
function vpVoice(name) {
  const p = vpPrefs();
  p.voice[VP.lang] = name;
  vpSave(p);
  vpRender();
  vpTry();
}
function vpGender(g) {
  const p = vpPrefs();
  if (g === 'auto') delete p.gender;
  else p.gender = g;
  delete p.voice[VP.lang];
  vpSave(p);
  vpRender();
  vpTry();
}
function vpPitch(v) {
  const p = vpPrefs();
  p.pitch = +v;
  vpSave(p);
  const s = document.getElementById('vp-pitch');
  if (s) s.textContent = (+v).toFixed(1);
}
function vpRate(v) {
  if (typeof setRate === 'function') setRate(v);
  const s = document.getElementById('vp-rate');
  if (s) s.textContent = (+v).toFixed(1) + '×';
}
function vpReset() {
  vpSave({});
  vpRender();
}

/* ---------- buttons that open it ---------- */
(function () {
  const tts = document.getElementById('tts-btn');
  if (tts && !document.getElementById('vp-btn')) {
    const b = document.createElement('button');
    b.id = 'vp-btn';
    b.title = 'Voice & accent';
    b.setAttribute('aria-label', 'Voice and accent');
    b.className = tts.className.replace('text-emerald-600', 'text-violet-600');
    b.textContent = '🗣️';
    b.onclick = () => openVoicePicker();
    tts.parentNode.insertBefore(b, tts.nextSibling);
  }
  const rateRow = document.getElementById('pref-rate-input');
  if (rateRow && !document.getElementById('vp-row')) {
    const row = rateRow.closest('.flex.items-center.justify-between');
    if (row) {
      const r = document.createElement('div');
      r.id = 'vp-row';
      r.className = 'flex items-center justify-between py-2.5';
      r.innerHTML =
        '<span class="text-sm text-slate-600">Read-aloud voice & accent</span><button onclick="openVoicePicker()" class="pbtn">🗣️ Change</button>';
      row.parentNode.insertBefore(r, row.nextSibling);
    }
  }
})();
if (typeof GUIDE !== 'undefined')
  GUIDE.push({
    id: 'voice',
    icon: '🗣️',
    title: 'Change the read-aloud voice & accent',
    open: 'openVoicePicker()',
    what: 'Choose the accent and voice used by every Read Aloud button: American, British, Indian, Australian, Irish and more for English; Bangladesh or Kolkata Bangla; Brazil or Portugal Portuguese… or any exact voice on your device, plus speed and pitch.',
    steps: [
      'Tap 🗣️ next to the 🔊 Read aloud button on any lesson (or My Work → Reading comfort → Voice & accent).',
      'Choose a language, then an accent — you hear a sample at once.',
      'Or pick an exact voice from the list (▶ to preview). 🌐 Online voice works even when your device has no voice for that language.',
      'Change speed and pitch, then close. Every read-aloud on the site uses your choice.',
    ],
    example: 'English → 🇬🇧 British → every lesson is now read in a British accent.',
  });
