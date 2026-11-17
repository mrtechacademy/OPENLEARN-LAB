/* ==================== RELIABLE READ-ALOUD ====================
   Every "Read aloud", "Listen" and "Narrate" button on the site uses the browser's speechSynthesis.
   On its own it often stays silent: the device may have no voice for the language (e.g. Bangla on
   Windows), Chrome's speech engine can get stuck "paused", and Chrome's online voices stop after
   ~15 seconds. This file wraps speechSynthesis once, so every button gets the fixes:
   • picks a matching voice for the utterance's language automatically
   • if there is no voice (or the engine never starts) the text is played with an online voice
     (through the site server's /api/tts when available, otherwise directly)
   • pause/resume work reliably (the current sentence restarts on resume)
   • keeps Chrome's online voices alive past 15 seconds
   Load this before every other script. */
(function () {
  if (!('speechSynthesis' in window) || window.__speechFix) return;
  window.__speechFix = true;
  const ss = window.speechSynthesis,
    P = SpeechSynthesis.prototype;
  const nSpeak = P.speak.bind(ss),
    nCancel = P.cancel.bind(ss),
    nPause = P.pause.bind(ss),
    nResume = P.resume.bind(ss);
  const nGet = (k) => {
    const d = Object.getOwnPropertyDescriptor(P, k);
    return d && d.get ? d.get.call(ss) : false;
  };
  const S = {
    q: [],
    cur: null,
    audio: null,
    abort: null,
    paused: false,
    voices: [],
    keep: null,
    voice: null,
    noted: {},
  };

  const loadVoices = () => {
    try {
      S.voices = ss.getVoices() || [];
    } catch (e) {
      S.voices = [];
    }
  };
  loadVoices();
  try {
    ss.addEventListener('voiceschanged', loadVoices);
  } catch (e) {}

  const normLang = (l) => {
    l = String(l || '').trim() || document.documentElement.lang || 'en';
    return l === 'en' ? 'en-US' : l;
  };
  function voiceFor(lang) {
    loadVoices();
    const L = lang.toLowerCase(),
      base = L.split('-')[0];
    const vs = S.voices.filter(
      (v) => v.lang && v.lang.toLowerCase().replace('_', '-').split('-')[0] === base,
    );
    return (
      vs.find((v) => v.lang.toLowerCase().replace('_', '-') === L && v.localService) ||
      vs.find((v) => v.lang.toLowerCase().replace('_', '-') === L) ||
      vs.find((v) => v.localService) ||
      vs[0] ||
      null
    );
  }
  function fire(u, type, err) {
    const e = new Event(type);
    if (err)
      try {
        Object.defineProperty(e, 'error', { value: err });
      } catch (x) {}
    try {
      u.dispatchEvent(e);
    } catch (x) {
      const h = u['on' + type];
      if (typeof h === 'function')
        try {
          h.call(u, e);
        } catch (y) {}
    }
  }
  function note(lang) {
    if (S.noted[lang]) return;
    S.noted[lang] = true;
    let n = document.getElementById('speech-note');
    if (!n) {
      n = document.createElement('div');
      n.id = 'speech-note';
      n.style.cssText =
        'position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:9999;background:#0f172a;color:#fff;padding:10px 16px;border-radius:12px;font:600 13px system-ui,sans-serif;max-width:90vw;box-shadow:0 6px 24px rgba(0,0,0,.3)';
      document.body.appendChild(n);
    }
    n.textContent =
      '🔇 No voice for "' +
      lang +
      '" on this device and the online voice is unreachable. Install a voice in your system settings, or use Chrome/Edge while online.';
    n.style.display = 'block';
    clearTimeout(n._t);
    n._t = setTimeout(() => {
      n.style.display = 'none';
    }, 7000);
  }

  function keepAlive(on) {
    clearInterval(S.keep);
    S.keep = null;
    // Chrome cuts off online (non-local) voices after ~15 s unless nudged.
    if (on && S.voice && !S.voice.localService)
      S.keep = setInterval(() => {
        if (nGet('speaking') && !S.paused) {
          nPause();
          nResume();
        }
      }, 9000);
  }
  function finish(u, type, err) {
    if (S.cur !== u) return;
    S.cur = null;
    S.audio = null;
    S.abort = null;
    keepAlive(false);
    fire(u, type, err);
    next();
  }
  function next() {
    if (S.cur || S.paused) return;
    const u = S.q.shift();
    if (!u) return;
    S.cur = u;
    play(u);
  }
  // The learner's chosen accent / voice per language, e.g. { accent:{ en:'en-GB' }, voice:{ en:'Microsoft Sonia…' }, pitch:1 }
  let PREF = {};
  try {
    PREF = JSON.parse(localStorage.getItem('olab_voice') || '{}') || {};
  } catch (e) {}
  window.SpeechPrefs = {
    get: () => PREF,
    set(p) {
      PREF = p || {};
      try {
        localStorage.setItem('olab_voice', JSON.stringify(PREF));
      } catch (e) {}
    },
    voices: () => {
      loadVoices();
      return S.voices.slice();
    },
    genderOf: (v) => genderOf(v),
    pick: (lang, g) => genderVoice(normLang(lang), g),
  };
  const exactVoice = (l) => {
    loadVoices();
    const L = l.toLowerCase();
    return S.voices.find((v) => v.lang && v.lang.toLowerCase().replace('_', '-') === L) || null;
  };
  // Voice gender. Browsers don't report it, so it comes from well-known voice names.
  const MALE =
    /\b(male|man|david|mark|guy|james|george|ravi|hemant|pradeep|bashkar|prabhat|daniel|thomas|alex|fred|ryan|christopher|eric|roger|brian|andrew|aaron|arthur|oliver|liam|william|stefan|davis|tony|jason|guillaume|paul|henri|claude|diego|jorge|pablo|raul|alvaro|conrad|killian|hamed|shakir|salman|asad|uzair|keita|ichiro|kenji|yunxi|yunyang|kangkang|injoon|duc|an|niranjan|madhur|valluvar|mohan|sagar|gagan|thomas|jacques|reed|rocko|grandpa|ralph|albert|bruce|junior)\b/i;
  const FEMALE =
    /\b(female|woman|zira|aria|jenny|hazel|susan|heera|kalpana|nabanita|tanishaa|swara|samantha|karen|moira|tessa|veena|sonia|libby|natasha|clara|catherine|elsa|eva|hortense|julie|helena|laura|sabina|paulina|elena|monica|haruka|ayumi|huihui|yaoyao|xiaoxiao|heami|sunhi|zeynep|irina|ekaterina|salma|zariyah|hoda|nanami|kyoko|amelie|anna|alice|ellen|fiona|kate|serena|victoria|google us english|google uk english female)\b/i;
  const genderOf = (v) =>
    !v ? '' : FEMALE.test(v.name) ? 'female' : MALE.test(v.name) ? 'male' : '';
  function genderVoice(lang, g) {
    loadVoices();
    const L = lang.toLowerCase(),
      base = L.split('-')[0];
    const vs = S.voices.filter(
      (v) =>
        v.lang &&
        v.lang.toLowerCase().replace('_', '-').split('-')[0] === base &&
        genderOf(v) === g,
    );
    return (
      vs.find((v) => v.lang.toLowerCase().replace('_', '-') === L && v.localService) ||
      vs.find((v) => v.lang.toLowerCase().replace('_', '-') === L) ||
      vs.find((v) => v.localService) ||
      vs[0] ||
      null
    );
  }
  function play(u) {
    let lang = normLang(u.lang);
    const base = lang.split('-')[0].toLowerCase(),
      acc = PREF.accent && PREF.accent[base],
      vname = PREF.voice && PREF.voice[base];
    const gender = u.voiceGender || (PREF.gender && PREF.gender !== 'auto' ? PREF.gender : '');
    if (gender && !vname) {
      // a man's or woman's voice was asked for
      const want = acc || lang,
        v = genderVoice(want, gender) || (acc ? null : genderVoice(lang, gender));
      if (v) return native(u, v, v.lang);
      if (gender === 'male') return online(u, want, true); // no male voice on this device: a deepened online voice
    }
    if (vname === '__online') return online(u, acc || lang);
    let v = vname ? (loadVoices(), S.voices.find((x) => x.name === vname)) : null;
    if (!v && acc) {
      lang = acc;
      v = exactVoice(acc);
      if (!v && S.voices.length) return online(u, acc);
    } // the accent the learner chose, even if only online
    if (!v && !vname && !acc) v = u.voice || voiceFor(lang);
    if (!v && vname) v = voiceFor(lang);
    if (v || !S.voices.length) native(u, v, lang);
    else online(u, lang);
  }

  function native(u, v, lang) {
    const n = new SpeechSynthesisUtterance(u.text);
    n.lang = v ? v.lang : lang;
    if (v) n.voice = v;
    n.rate = isFinite(u.rate) && u.rate > 0 ? u.rate : 1;
    n.pitch = isFinite(PREF.pitch) ? PREF.pitch : isFinite(u.pitch) ? u.pitch : 1;
    n.volume = isFinite(u.volume) ? u.volume : 1;
    let started = false,
      over = false;
    const stop = () => {
      over = true;
      clearTimeout(wd);
    };
    S.abort = stop;
    S.voice = v;
    // If the engine never starts (stuck, or no real voice), switch to the online voice.
    const wd = setTimeout(() => {
      if (!started && !over && S.cur === u && !S.paused) {
        stop();
        nCancel();
        online(u, lang);
      }
    }, 4000);
    n.onstart = () => {
      if (over) return;
      started = true;
      fire(u, 'start');
    };
    n.onboundary = (e) => {
      if (!over)
        try {
          const b = new Event('boundary');
          Object.defineProperty(b, 'charIndex', { value: e.charIndex });
          u.dispatchEvent(b);
        } catch (x) {}
    };
    n.onend = () => {
      if (over) return;
      stop();
      finish(u, 'end');
    };
    n.onerror = (e) => {
      if (over) return;
      stop();
      if (e.error === 'interrupted' || e.error === 'canceled') return;
      online(u, lang);
    };
    if (nGet('paused')) nResume(); // Chrome sometimes stays "paused" and swallows everything
    nSpeak(n);
    keepAlive(true);
  }

  function chunks(text) {
    const out = [];
    let t = String(text).replace(/\s+/g, ' ').trim();
    while (t.length > 180) {
      let cut = Math.max(
        t.lastIndexOf('. ', 180),
        t.lastIndexOf(', ', 180),
        t.lastIndexOf('। ', 180),
        t.lastIndexOf(' ', 180),
      );
      if (cut < 40) cut = 180;
      out.push(t.slice(0, cut + 1).trim());
      t = t.slice(cut + 1).trim();
    }
    if (t) out.push(t);
    return out;
  }
  /* A man's voice from the (female) online voice: shorten the sound without changing its pitch (WSOLA),
     then play it slower, which lowers the pitch while keeping normal speed. */
  function wsola(x, ratio) {
    const N = 1024,
      Hs = 256,
      Ha = Math.round(Hs / ratio),
      tol = 160,
      outLen = Math.floor(x.length * ratio) + N;
    const y = new Float32Array(outLen),
      wsum = new Float32Array(outLen),
      w = new Float32Array(N);
    for (let i = 0; i < N; i++) w[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (N - 1));
    let prev = 0;
    for (let k = 0, out = 0; out + N < outLen; k++, out += Hs) {
      const target = k * Ha;
      if (target + N + tol >= x.length) break;
      let best = 0;
      if (k > 0) {
        // the start most similar to how the previous grain naturally continues
        let bestC = -Infinity;
        const nat = prev + Hs;
        for (let d = -tol; d <= tol; d += 4) {
          const s = target + d;
          if (s < 0) continue;
          let c = 0;
          for (let i = 0; i < 256; i += 2) c += x[s + i] * x[nat + i];
          if (c > bestC) {
            bestC = c;
            best = d;
          }
        }
      }
      const s = Math.max(0, target + best);
      prev = s;
      for (let i = 0; i < N; i++) {
        y[out + i] += x[s + i] * w[i];
        wsum[out + i] += w[i];
      }
    }
    for (let i = 0; i < outLen; i++) if (wsum[i] > 1e-3) y[i] /= wsum[i];
    return y;
  }
  let actx = null;
  async function deepVoice(url, rate) {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const buf = await actx.decodeAudioData(await (await fetch(url)).arrayBuffer());
    const pitch = 0.78,
      ratio = pitch / rate,
      out = actx.createBuffer(1, Math.floor(buf.length * ratio) + 1024, buf.sampleRate);
    out.getChannelData(0).set(wsola(buf.getChannelData(0), ratio).subarray(0, out.length));
    return out;
  }
  function online(u, lang, male) {
    if (S.cur !== u) return;
    let tl = lang.split('-')[0].toLowerCase();
    if (/^zh-(tw|hk)/i.test(lang)) tl = 'zh-TW';
    else if (tl === 'zh') tl = 'zh-CN';
    else if (/^(en|es|fr|pt|bn)-[a-z]{2}$/i.test(lang) && !/^en-us$/i.test(lang))
      tl = lang.toLowerCase(); // keep the chosen accent (en-gb, en-in, pt-br…)
    const parts = chunks(u.text),
      google = (q) =>
        'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' +
        encodeURIComponent(tl) +
        '&q=' +
        encodeURIComponent(q);
    const proxy = (q) => '/api/tts?tl=' + encodeURIComponent(tl) + '&q=' + encodeURIComponent(q);
    const canProxy = /^https?:$/.test(location.protocol);
    let over = false;
    S.abort = () => {
      over = true;
      if (S.audio)
        try {
          S.audio.pause();
        } catch (e) {}
    };
    const rate = isFinite(u.rate) && u.rate > 0 ? Math.min(2, Math.max(0.5, u.rate)) : 1;
    const step = () => {
      if (over || S.cur !== u) return;
      if (!parts.length) {
        finish(u, 'end');
        return;
      }
      const q = parts.shift();
      if (male && canProxy && (window.AudioContext || window.webkitAudioContext)) {
        deepVoice(proxy(q), rate)
          .then((buf) => {
            if (over || S.cur !== u) return;
            const src = actx.createBufferSource(),
              g = actx.createGain();
            src.buffer = buf;
            src.playbackRate.value = 0.78;
            g.gain.value = isFinite(u.volume) ? u.volume : 1;
            src.connect(g).connect(actx.destination);
            S.audio = {
              pause() {
                actx.suspend();
              },
              play() {
                return actx.resume();
              },
            };
            src.onended = () => {
              if (S.audio && !over) step();
            };
            S.abort = () => {
              over = true;
              try {
                src.stop();
              } catch (e) {}
              actx.resume();
            };
            actx.resume().then(() => src.start());
          })
          .catch(() => {
            male = false;
            parts.unshift(q);
            step();
          }); // fall back to the normal online voice
        return;
      }
      const a = new Audio();
      S.audio = a;
      a.playbackRate = Math.min(2, Math.max(0.5, isFinite(u.rate) && u.rate > 0 ? u.rate : 1));
      a.volume = isFinite(u.volume) ? Math.min(1, Math.max(0, u.volume)) : 1;
      let tries = canProxy ? [proxy(q), google(q)] : [google(q)];
      const fail = () => {
        if (over || S.cur !== u) return;
        if (tries.length) {
          a.src = tries.shift();
          a.play().catch(() => {});
          return;
        }
        over = true;
        note(tl);
        finish(u, 'error', 'synthesis-failed');
      };
      a.onended = step;
      a.onerror = fail;
      a.src = tries.shift();
      a.play().catch((e) => {
        if (e && e.name === 'NotAllowedError') {
          over = true;
          finish(u, 'error', 'not-allowed');
        }
      });
    };
    fire(u, 'start');
    step();
  }

  ss.speak = function (u) {
    if (!(u instanceof SpeechSynthesisUtterance)) return nSpeak(u);
    S.q.push(u);
    next();
  };
  ss.cancel = function () {
    S.q = [];
    S.paused = false;
    if (S.abort)
      try {
        S.abort();
      } catch (e) {}
    S.cur = null;
    S.audio = null;
    S.abort = null;
    keepAlive(false);
    nCancel();
  };
  ss.pause = function () {
    if (!S.cur || S.paused) return;
    S.paused = true;
    if (S.audio) {
      try {
        S.audio.pause();
      } catch (e) {}
    } else {
      if (S.abort) S.abort();
      nCancel();
      keepAlive(false);
    } // native: restart this sentence on resume
  };
  ss.resume = function () {
    if (!S.paused) {
      nResume();
      return;
    }
    S.paused = false;
    if (S.audio) {
      S.audio.play().catch(() => {});
      return;
    }
    if (S.cur) play(S.cur);
    else next();
  };
  const def = (k, f) => {
    try {
      Object.defineProperty(ss, k, { configurable: true, get: f });
    } catch (e) {}
  };
  def('speaking', () => !!S.cur || S.q.length > 0);
  def('pending', () => S.q.length > 0);
  def('paused', () => S.paused);
  window.addEventListener('pagehide', () => {
    try {
      ss.cancel();
    } catch (e) {}
  });
})();
