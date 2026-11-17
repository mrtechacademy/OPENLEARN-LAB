/* ==================== WHOLE-SITE LANGUAGE SUPPORT ==================== */
// Completes the translator: pop-up messages, tooltips, page direction (RTL), read-aloud voice,
// and an on-screen keyboard that types in the chosen language's own script.

/* ---------- translated pop-ups ---------- */
function trTimeout(p, ms) {
  return Promise.race([p, new Promise((r) => setTimeout(() => r(null), ms))]);
}
async function trMsg(msg) {
  if (TR.lang === 'en') return msg;
  const t = await trTimeout(translateText(msg), 2500);
  return t || msg;
}
async function trAlert(msg) {
  alert(await trMsg(msg));
}
async function trConfirm(msg) {
  return confirm(await trMsg(msg));
}

/* ---------- direction, lang attribute, tooltips ---------- */
const RTL_LANGS = ['ar', 'he', 'iw', 'fa', 'ur', 'ps', 'sd', 'ug', 'yi'];
function applyLangAttrs(code) {
  const base = (code || 'en').split('-')[0];
  document.documentElement.lang = code || 'en';
  document.documentElement.dir = RTL_LANGS.includes(base) ? 'rtl' : 'ltr';
}
async function translateAttrs(roots) {
  if (TR.lang === 'en') return;
  const lang = TR.lang,
    jobs = [];
  roots.flatMap((root) => [...root.querySelectorAll('[title],[aria-label]')])
    .filter((el) => !el.closest('[data-notr]'))
    .forEach((el) => {
      ['title', 'aria-label'].forEach((a) => {
        const orig = el.getAttribute('data-orig-' + a) || el.getAttribute(a);
        if (!orig || !/[a-z]{2,}/i.test(orig) || el.getAttribute('data-tr-' + a) === lang) return;
        el.setAttribute('data-orig-' + a, orig);
        jobs.push({ el, a, orig });
      });
    });
  if (!jobs.length) return;
  const map = await translateMany([...new Set(jobs.map((j) => j.orig))]); // one batched request
  if (TR.lang !== lang) return;
  jobs.forEach((j) => {
    if (!j.el.isConnected || !map[j.orig] || map[j.orig] === j.orig) return;
    j.el.setAttribute(j.a, map[j.orig]);
    j.el.setAttribute('data-tr-' + j.a, lang);
  });
}
function restoreAttrs() {
  document
    .querySelectorAll('[data-orig-title]')
    .forEach((el) => el.setAttribute('title', el.getAttribute('data-orig-title')));
  document
    .querySelectorAll('[data-orig-aria-label]')
    .forEach((el) => el.setAttribute('aria-label', el.getAttribute('data-orig-aria-label')));
  document.querySelectorAll('[data-tr-title],[data-tr-aria-label]').forEach((el) => {
    el.removeAttribute('data-tr-title');
    el.removeAttribute('data-tr-aria-label');
  });
}
const DOC_TITLE = document.title;
async function translateTitle() {
  const lang = TR.lang;
  const title = lang === 'en' ? DOC_TITLE : (await translateText(DOC_TITLE)) || DOC_TITLE;
  if (TR.lang === lang) document.title = title;
}

// Wrap the existing translator so every pass also handles attributes; wrap language switching
// so direction, title, tooltips and the keyboard follow the new language.
const _translateDOM = translateDOM;
translateDOM = async function (root, silent) {
  if (TR.lang === 'en') return;
  root = root || visibleRoot();
  if (trBusy) return _translateDOM(root, silent);
  const lang = TR.lang;
  // Parts of the page that live outside the screens: top bar, keyboard, chat, help pop-up.
  const extras = [
    'topnav',
    'keyboard',
    'chat-panel',
    'help-modal',
    'book-modal',
    'mod-dl',
    'fb-modal',
    'gl-fix',
    'wn-pop',
    'acct-modal',
  ]
    .map((id) => document.getElementById(id))
    .filter((el) => el && root && !el.contains(root) && !root.contains(el));
  const roots = [root, ...extras];
  await _translateDOM(roots, silent);
  if (TR.lang !== lang) return;
  translateAttrs(roots);
  // Forget originals of elements that were re-rendered away, so memory stays small.
  if (TR_ORIG.size > 3000)
    TR_ORIG.forEach((v, n) => {
      if (!n.isConnected) TR_ORIG.delete(n);
    });
};
const _setSiteLang = setSiteLang;
setSiteLang = function (code) {
  if (!LANGS.some((language) => language.c === code)) return;
  applyLangAttrs(code);
  restoreAttrs();
  _setSiteLang(code);
  translateTitle();
  kb.mode = KB_LAYOUT_FOR(code) ? 'native' : 'en';
  if (!document.getElementById('keyboard').classList.contains('hidden')) renderKeys();
};

/* ---------- read-aloud in the reader's language ---------- */
function speechLang() {
  return TR.lang === 'en' ? 'en-US' : TR.lang;
}
function pickVoice(lang) {
  const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  const base = lang.split('-')[0].toLowerCase();
  return (
    vs.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
    vs.find((v) => v.lang.toLowerCase().startsWith(base))
  );
}
// Redefines the lesson reader's helpers: when the page is translated, read the translated text.
lessonText = function () {
  if (TR.lang === 'en') {
    const L = LIB[state.topic].L[state.idx];
    return `${L.t}. ${stripHTML(L.b)} One new idea. ${L.i}`;
  }
  const g = (id) => document.getElementById(id).innerText;
  return `${g('lesson-title')}. ${g('lesson-body')} ${g('lesson-idea-label')}. ${g('lesson-idea-text')}`;
};
speakNext = function () {
  if (tts.i >= tts.queue.length) {
    stopSpeech();
    return;
  }
  const u = new SpeechSynthesisUtterance(tts.queue[tts.i]);
  u.rate = store.prefs.rate;
  u.lang = speechLang();
  const v = pickVoice(u.lang);
  if (v) u.voice = v;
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
};
// Sentence splitting that also understands । ۔ 。 ؟ and other scripts' full stops.
splitSentences = function (t) {
  return t.replace(/\s+/g, ' ').match(/[^.!?।۔。؟！？]+[.!?।۔。؟！？]+["”']?/g) || [t];
};

/* ---------- on-screen keyboard in every major script ---------- */
const sp = (s) => s.split(' ');
const KB_NATIVE = {
  bn: {
    name: 'বাংলা',
    rows: [
      sp('অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ'),
      sp('ক খ গ ঘ ঙ চ ছ জ ঝ ঞ'),
      sp('ট ঠ ড ঢ ণ ত থ দ ধ ন'),
      sp('প ফ ব ভ ম য র ল শ ষ স হ'),
      sp('ড় ঢ় য় ৎ ং ঃ ঁ া ি ী ু ূ ৃ ে ৈ ো ৌ ্'),
      sp('০ ১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯ ।'),
    ],
  },
  hi: {
    name: 'हिन्दी',
    rows: [
      sp('अ आ इ ई उ ऊ ऋ ए ऐ ओ औ'),
      sp('क ख ग घ ङ च छ ज झ ञ'),
      sp('ट ठ ड ढ ण त थ द ध न'),
      sp('प फ ब भ म य र ल व श ष स ह'),
      sp('ा ि ी ु ू ृ े ै ो ौ ं ः ँ ्'),
      sp('० १ २ ३ ४ ५ ६ ७ ८ ९ ।'),
    ],
  },
  ar: {
    name: 'العربية',
    rows: [
      sp('ض ص ث ق ف غ ع ه خ ح ج'),
      sp('ش س ي ب ل ا ت ن م ك ط'),
      sp('ئ ء ؤ ر ى ة و ز ظ د ذ'),
      sp('أ إ آ ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ، ؟'),
    ],
  },
  ur: {
    name: 'اردو',
    rows: [
      sp('ا ب پ ت ٹ ث ج چ ح خ د'),
      sp('ڈ ذ ر ڑ ز ژ س ش ص ض ط'),
      sp('ظ ع غ ف ق ک گ ل م ن ں'),
      sp('و ہ ھ ء ی ے ۔ ، ؟ ۱ ۲ ۳'),
    ],
  },
  fa: {
    name: 'فارسی',
    rows: [
      sp('ض ص ث ق ف غ ع ه خ ح ج چ'),
      sp('ش س ی ب ل ا ت ن م ک گ'),
      sp('ظ ط ز ر ذ د پ و ژ آ ء'),
      sp('۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹ ، ؟'),
    ],
  },
  ru: {
    name: 'Русский',
    rows: [sp('й ц у к е н г ш щ з х ъ'), sp('ф ы в а п р о л д ж э'), sp('я ч с м и т ь б ю ё')],
    caps: true,
  },
  uk: {
    name: 'Українська',
    rows: [sp('й ц у к е н г ш щ з х ї'), sp('ф і в а п р о л д ж є'), sp('я ч с м и т ь б ю ґ')],
    caps: true,
  },
  el: {
    name: 'Ελληνικά',
    rows: [sp('ς ε ρ τ υ θ ι ο π'), sp('α σ δ φ γ η ξ κ λ'), sp('ζ χ ψ ω β ν μ ά έ ή ί ό ύ ώ')],
    caps: true,
  },
  he: {
    name: 'עברית',
    rows: [sp('ק ר א ט ו ן ם פ'), sp('ש ד ג כ ע י ח ל ך ף'), sp('ז ס ב ה נ מ צ ת ץ')],
  },
  ta: {
    name: 'தமிழ்',
    rows: [
      sp('அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ'),
      sp('க ங ச ஞ ட ண த ந ப ம'),
      sp('ய ர ல வ ழ ள ற ன ஜ ஷ ஸ ஹ'),
      sp('ா ி ீ ு ூ ெ ே ை ொ ோ ௌ ்'),
    ],
  },
  te: {
    name: 'తెలుగు',
    rows: [
      sp('అ ఆ ఇ ఈ ఉ ఊ ఋ ఎ ఏ ఐ ఒ ఓ ఔ'),
      sp('క ఖ గ ఘ ఙ చ ఛ జ ఝ ఞ'),
      sp('ట ఠ డ ఢ ణ త థ ద ధ న'),
      sp('ప ఫ బ భ మ య ర ల వ శ ష స హ'),
      sp('ా ి ీ ు ూ ృ ె ే ై ొ ో ౌ ్ ం'),
    ],
  },
  gu: {
    name: 'ગુજરાતી',
    rows: [
      sp('અ આ ઇ ઈ ઉ ઊ ઋ એ ઐ ઓ ઔ'),
      sp('ક ખ ગ ઘ ઙ ચ છ જ ઝ ઞ'),
      sp('ટ ઠ ડ ઢ ણ ત થ દ ધ ન'),
      sp('પ ફ બ ભ મ ય ર લ વ શ ષ સ હ'),
      sp('ા િ ી ુ ૂ ૃ ે ૈ ો ૌ ં ્'),
    ],
  },
  pa: {
    name: 'ਪੰਜਾਬੀ',
    rows: [
      sp('ਅ ਆ ਇ ਈ ਉ ਊ ਏ ਐ ਓ ਔ'),
      sp('ਕ ਖ ਗ ਘ ਙ ਚ ਛ ਜ ਝ ਞ'),
      sp('ਟ ਠ ਡ ਢ ਣ ਤ ਥ ਦ ਧ ਨ'),
      sp('ਪ ਫ ਬ ਭ ਮ ਯ ਰ ਲ ਵ ਸ ਹ ੜ'),
      sp('ਾ ਿ ੀ ੁ ੂ ੇ ੈ ੋ ੌ ਂ ੰ ੱ ੍'),
    ],
  },
  ja: {
    name: 'ひらがな',
    rows: [
      sp('あ い う え お か き く け こ'),
      sp('さ し す せ そ た ち つ て と'),
      sp('な に ぬ ね の は ひ ふ へ ほ'),
      sp('ま み む め も や ゆ よ ら り'),
      sp('る れ ろ わ を ん ゃ ゅ ょ っ'),
      sp('が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ で ど'),
      sp('ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ ー 。 、'),
    ],
  },
  ko: {
    name: '한국어',
    rows: [
      sp('ㅂ ㅈ ㄷ ㄱ ㅅ ㅛ ㅕ ㅑ ㅐ ㅔ'),
      sp('ㅁ ㄴ ㅇ ㄹ ㅎ ㅗ ㅓ ㅏ ㅣ'),
      sp('ㅋ ㅌ ㅊ ㅍ ㅠ ㅜ ㅡ'),
      sp('ㅃ ㅉ ㄸ ㄲ ㅆ ㅒ ㅖ ㅘ ㅝ ㅢ ㅚ ㅟ'),
    ],
    hangul: true,
  },
  th: {
    name: 'ไทย',
    rows: [
      sp('ๆ ไ ำ พ ะ ั ี ร น ย บ ล'),
      sp('ฟ ห ก ด เ ้ ่ า ส ว ง'),
      sp('ผ ป แ อ ิ ื ท ม ใ ฝ'),
      sp('ภ ถ ุ ึ ค ต จ ข ช โ ซ ษ ศ'),
    ],
  },
  ka: {
    name: 'ქართული',
    rows: [sp('ა ბ გ დ ე ვ ზ თ ი კ ლ'), sp('მ ნ ო პ ჟ რ ს ტ უ ფ ქ'), sp('ღ ყ შ ჩ ც ძ წ ჭ ხ ჯ ჰ')],
  },
  hy: {
    name: 'Հայերեն',
    rows: [
      sp('ա բ գ դ ե զ է ը թ ժ ի'),
      sp('լ խ ծ կ հ ձ ղ ճ մ յ ն'),
      sp('շ ո չ պ ջ ռ ս վ տ ր ց'),
      sp('ւ փ ք օ ֆ և'),
    ],
    caps: true,
  },
};
const KB_NATIVE_ALIAS = {
  mr: 'hi',
  ne: 'hi',
  sa: 'hi',
  bg: 'ru',
  be: 'ru',
  sr: 'ru',
  mk: 'ru',
  kk: 'ru',
  ky: 'ru',
  mn: 'ru',
  tg: 'ru',
  yi: 'he',
  iw: 'he',
  ps: 'fa',
  sd: 'ur',
  ug: 'ar',
};
const KB_ACCENTS = {
  es: 'á é í ó ú ñ ü ¿ ¡',
  fr: 'é è ê à â ç ë î ï ô ù û œ',
  de: 'ä ö ü ß',
  pt: 'á â ã à ç é ê í ó ô õ ú',
  it: 'à è é ì ò ù',
  tr: 'ç ğ ı İ ö ş ü',
  vi: 'ă â đ ê ô ơ ư á à ả ã ạ é è ó ò',
  pl: 'ą ć ę ł ń ó ś ź ż',
  cs: 'á č ď é ě í ň ó ř š ť ú ů ý ž',
  sk: 'á ä č ď é í ľ ň ó ô ŕ š ť ú ý ž',
  ro: 'ă â î ș ț',
  hu: 'á é í ó ö ő ú ü ű',
  nl: 'é ë ï ó ö ü',
  sv: 'å ä ö',
  no: 'å æ ø',
  da: 'å æ ø',
  fi: 'ä ö å',
  is: 'á ð é í ó ú ý þ æ ö',
  eo: 'ĉ ĝ ĥ ĵ ŝ ŭ',
  lv: 'ā č ē ģ ī ķ ļ ņ š ū ž',
  lt: 'ą č ę ė į š ų ū ž',
  et: 'ä ö õ ü š ž',
  hr: 'č ć đ š ž',
  bs: 'č ć đ š ž',
  sl: 'č š ž',
  ga: 'á é í ó ú',
  cy: 'â ê î ô û ŵ ŷ',
  ca: 'à è é í ï ò ó ú ü ç',
  gl: 'á é í ó ú ñ',
  eu: 'ñ ç',
  az: 'ç ə ğ ı ö ş ü',
  tl: 'ñ',
  mt: 'ċ ġ ħ ż à è ì ò ù',
  haw: 'ā ē ī ō ū ʻ',
  mi: 'ā ē ī ō ū',
  yo: 'ẹ ọ ṣ á à é è',
  ha: 'ɓ ɗ ƙ ƴ',
  ig: 'ị ọ ụ ṅ',
};
function KB_LAYOUT_FOR(code) {
  const base = (code || 'en').split('-')[0];
  return KB_NATIVE[base] || KB_NATIVE[KB_NATIVE_ALIAS[base]] || null;
}
kb.mode = KB_LAYOUT_FOR(TR.lang) ? 'native' : 'en';
let KB_FLAT = [];

renderKeys = function () {
  const base = (TR.lang || 'en').split('-')[0];
  const native = KB_LAYOUT_FOR(TR.lang);
  const useNative = native && kb.mode === 'native';
  let rows;
  if (useNative) {
    rows = native.rows.map((r) => r.map((ch) => (native.caps && kb.caps ? ch.toUpperCase() : ch)));
  } else {
    rows = ['1234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r) =>
      r.split('').map((ch) => (kb.caps ? ch.toUpperCase() : ch)),
    );
    if (KB_ACCENTS[base])
      rows.push(sp(KB_ACCENTS[base]).map((ch) => (kb.caps ? ch.toUpperCase() : ch)));
  }
  KB_FLAT = [];
  const key = (ch) => {
    KB_FLAT.push(ch);
    return `<button onclick="kbPress(${KB_FLAT.length - 1})" class="kbkey">${escHtml(ch)}</button>`;
  };
  let html = rows
    .map(
      (r) =>
        `<div class="flex flex-wrap gap-1 sm:gap-1.5 justify-center">${r.map(key).join('')}</div>`,
    )
    .join('');
  const langBtn = native
    ? `<button onclick="kbToggleLang()" class="kbkey kbkey-wide" title="Switch keyboard language">${useNative ? 'ABC' : escHtml(native.name)}</button>`
    : '';
  const shift =
    !useNative || native.caps
      ? `<button onclick="kbShift()" class="kbkey kbkey-wide ${kb.caps ? 'kbkey-on' : ''}">⇧</button>`
      : '';
  html += `<div class="flex flex-wrap gap-1 sm:gap-1.5 justify-center">
    ${shift}${langBtn}
    <button onclick="kbKey(',')" class="kbkey">,</button>
    <button onclick="kbKey('.')" class="kbkey">.</button>
    <button onclick="kbKey('?')" class="kbkey">?</button>
    <button onclick="kbSpace()" class="kbkey kbkey-space">␣</button>
    <button onclick="kbBackspace()" class="kbkey kbkey-wide">⌫</button>
    <button onclick="kbEnter()" class="kbkey kbkey-wide">↵</button>
  </div>`;
  const keysEl = document.getElementById('kb-keys');
  keysEl.innerHTML = html;
  keysEl.dir = useNative && RTL_LANGS.includes(base) ? 'rtl' : 'ltr';
  const lbl = document.getElementById('kb-layout-name');
  if (lbl)
    lbl.textContent = useNative
      ? native.name
      : KB_ACCENTS[base]
        ? 'ABC + ' + (LANGS.find(language => language.c === TR.lang)?.n || TR.lang)
        : 'ABC';
};
function kbToggleLang() {
  kb.mode = kb.mode === 'native' ? 'en' : 'native';
  kb.caps = false;
  renderKeys();
}
function kbPress(i) {
  const ch = KB_FLAT[i];
  if (ch == null) return;
  const native = KB_LAYOUT_FOR(TR.lang);
  if (native && native.hangul && kb.mode === 'native') return kbHangul(ch);
  // kbKey would upper-case a-z when caps is on; layout keys are already in the right case.
  const caps = kb.caps;
  kb.caps = false;
  kbKey(ch);
  kb.caps = caps;
}

/* Korean: combine typed jamo into syllable blocks (e.g. ㅎ + ㅏ + ㄴ → 한). */
const H_CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',
  H_JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const H_JONG = [
  '',
  'ㄱ',
  'ㄲ',
  'ㄳ',
  'ㄴ',
  'ㄵ',
  'ㄶ',
  'ㄷ',
  'ㄹ',
  'ㄺ',
  'ㄻ',
  'ㄼ',
  'ㄽ',
  'ㄾ',
  'ㄿ',
  'ㅀ',
  'ㅁ',
  'ㅂ',
  'ㅄ',
  'ㅅ',
  'ㅆ',
  'ㅇ',
  'ㅈ',
  'ㅊ',
  'ㅋ',
  'ㅌ',
  'ㅍ',
  'ㅎ',
];
function kbHangul(ch) {
  const el = kbTargetEl();
  if (!el) return;
  const s = el.selectionStart != null ? el.selectionStart : el.value.length;
  const prev = s > 0 ? el.value[s - 1] : '';
  const code = prev ? prev.charCodeAt(0) - 0xac00 : -1;
  const isSyl = code >= 0 && code < 11172;
  const cho = isSyl ? Math.floor(code / 588) : -1,
    jung = isSyl ? Math.floor((code % 588) / 28) : -1,
    jong = isSyl ? code % 28 : -1;
  const syl = (c, v, f) => String.fromCharCode(0xac00 + (c * 21 + v) * 28 + f);
  let del = 0,
    out = ch;
  const v = H_JUNG.indexOf(ch);
  if (v >= 0) {
    if (H_CHO.includes(prev)) {
      del = 1;
      out = syl(H_CHO.indexOf(prev), v, 0);
    } else if (isSyl && jong > 0 && H_CHO.includes(H_JONG[jong])) {
      del = 1;
      out = syl(cho, jung, 0) + syl(H_CHO.indexOf(H_JONG[jong]), v, 0);
    }
  } else if (isSyl && jong === 0 && H_JONG.includes(ch)) {
    del = 1;
    out = syl(cho, jung, H_JONG.indexOf(ch));
  }
  el.value =
    el.value.slice(0, s - del) +
    out +
    el.value.slice(el.selectionEnd != null ? el.selectionEnd : s);
  const np = s - del + out.length;
  try {
    el.focus();
    el.setSelectionRange(np, np);
  } catch (e) {}
  kbAfterInput(el);
}

/* ---------- start-up ---------- */
applyLangAttrs(TR.lang);
if (TR.lang !== 'en') {
  translateTitle();
}
renderKeys();
