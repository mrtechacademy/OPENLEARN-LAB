/* Private conversation. Opening Call AI starts it, and End call stops it. */
const CALL = { open: false, generation: 0, state: 'idle', language: '', history: [], voiceEnabled: false, missed: 0, deviceId: '' };
const callElement = id => document.getElementById('call-' + id);

function callState(state, message) {
  CALL.state = state;
  callElement('ui').dataset.state = state;
  callElement('status').textContent = message;
  callElement('type').disabled = ['transcribing', 'thinking'].includes(state);
  callElement('meter').hidden = state !== 'recording';
  callElement('meter').value = 0;
  callElement('mic').hidden = !['idle', 'recording'].includes(state);
  callElement('mic').textContent = state === 'recording' ? 'Send voice' : 'Retry microphone';
}

function callCancel() {
  CALL.generation++;
  CALL.request?.abort();
  CALL.request = null;
  clearTimeout(CALL.listenTimer);
  LocalSpeech.cancel();
}

function endAICall() {
  if (!CALL.open) return;
  callCancel();
  LocalSpeech.close();
  CALL.open = false;
  CALL.voiceEnabled = false;
  CALL.history = [];
  const dialog = callElement('ui');
  if (dialog.open) dialog.close();
  dialog.remove();
  CALL.returnFocus?.focus();
  CALL.returnFocus = null;
}

async function showCallMicrophones(id) {
  if (!navigator.mediaDevices?.enumerateDevices) return;
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    if (id !== CALL.generation) return;
    const microphones = devices.filter(device => device.kind === 'audioinput' && device.deviceId && device.deviceId !== 'default' && device.deviceId !== 'communications');
    const select = callElement('device');
    select.replaceChildren(new Option('System microphone', ''), ...microphones.map((device, index) =>
      new Option(device.label || `Microphone ${index + 1}`, device.deviceId)));
    if (CALL.deviceId && !microphones.some(device => device.deviceId === CALL.deviceId)) {
      select.add(new Option('Previously selected microphone', CALL.deviceId));
    }
    select.value = CALL.deviceId;
    callElement('input-choice').hidden = !microphones.length && !CALL.deviceId;
  } catch {
    // Browsers can hide device names until microphone access is allowed.
  }
}

function openAICall() {
  if (CALL.open) return;
  if (window.OLAB?.staticSite) {
    toastTr('Vilox calls are available on the local Windows edition.');
    return;
  }
  if (!window.OLAB?.token || window.OLAB.pending) { openAccount(); return; }
  const dialog = document.createElement('dialog');
  dialog.id = 'call-ui';
  dialog.setAttribute('aria-labelledby', 'call-title');
  dialog.innerHTML = `
    <div class="call-shell">
      <header class="call-header">
        <div class="call-brand">
          <span class="call-mark" aria-hidden="true">V</span>
          <div><h2 id="call-title">${moduleIcon('phone', 'md')} Call with Vilox</h2><p class="call-note">Audio stays on this computer. Weather looks up the city you give.</p></div>
        </div>
        <div class="call-header-actions">
          <label for="call-language" class="call-visually-hidden">Call language</label>
          <select id="call-language"><option value="en-US">English</option><option value="bn-BD" lang="bn">বাংলা · Bangla</option></select>
          <div id="call-input-choice" hidden>
            <label for="call-device" class="call-visually-hidden">Microphone input</label>
            <select id="call-device"><option value="">System microphone</option></select>
          </div>
        </div>
      </header>
      <div class="call-stage">
        <div class="call-stage-inner">
          <div class="call-orb" aria-hidden="true"></div>
          <p id="call-status" role="status"></p>
          <meter id="call-meter" min="0" max="1" value="0" aria-label="Microphone input level" hidden></meter>
          <p class="call-note call-guide">Speak when Vilox is listening. A short pause sends your words.</p>
          <div id="call-log" role="log" aria-label="Conversation" hidden></div>
        </div>
      </div>
      <div class="call-dock">
        <div class="call-controls">
          <button id="call-mic" type="button" hidden>Retry microphone</button>
          <button id="call-end" type="button">End call</button>
        </div>
        <form id="call-form">
          <label for="call-type">Or type a message and press Enter</label>
          <input id="call-type" maxlength="700" autocomplete="off" enterkeyhint="send" placeholder="Type a message">
        </form>
        <p class="call-note call-reminder">Vilox can make mistakes. Check important answers with a grown-up.</p>
      </div>
    </div>`;
  CALL.returnFocus = document.activeElement;
  document.body.append(dialog);
  CALL.open = true;
  CALL.voiceEnabled = false;
  CALL.missed = 0;
  const defaultLanguage = typeof TR !== 'undefined' && TR.lang === 'bn' ? 'bn-BD' : 'en-US';
  const selected = CALL.language || defaultLanguage;
  CALL.language = selected;
  callElement('language').value = selected;
  callElement('device').onchange = event => {
    callCancel();
    CALL.deviceId = event.target.value;
    CALL.missed = 0;
    CALL.voiceEnabled = true;
    callListen();
  };
  callElement('language').onchange = event => {
    callCancel();
    CALL.language = event.target.value;
    CALL.history = [];
    CALL.missed = 0;
    if (CALL.voiceEnabled) callListen();
    else callState('idle', 'You can type your question below.');
  };
  callElement('end').onclick = endAICall;
  callElement('mic').onclick = () => {
    if (CALL.state === 'recording') {
      if (!LocalSpeech.finishListening()) callElement('status').textContent = 'No voice detected yet. Speak closer to your microphone, then tap Send voice.';
      return;
    }
    callCancel();
    CALL.missed = 0;
    CALL.voiceEnabled = true;
    callListen();
  };
  callElement('form').onsubmit = event => {
    event.preventDefault();
    const input = callElement('type');
    if (!input.value.trim() || input.disabled) return;
    const text = input.value.trim();
    input.value = '';
    callAsk(text);
  };
  dialog.addEventListener('cancel', event => { event.preventDefault(); endAICall(); });
  dialog.addEventListener('close', () => {
    if (callElement('ui') === dialog && !dialog.open) endAICall();
  });
  dialog.showModal();
  callElement('end').focus();
  // Start microphone permission and audio during the original click. The
  // speech endpoints can also work while the conversation model warms up.
  CALL.voiceEnabled = true;
  callListen();
}

function callListen(hint) {
  const id = CALL.generation;
  callState('opening', 'Opening your microphone…');
  LocalSpeech.listen(CALL.language, {
    ready() {
      if (id !== CALL.generation) return;
      callState('recording', hint || (CALL.language === 'bn-BD' ? 'শুনছি… এখন বলুন।' : 'Listening… speak now.'));
      showCallMicrophones(id);
    },
    level(volume) {
      if (id === CALL.generation) callElement('meter').value = Math.min(1, volume * 20);
    },
    processing() {
      if (id === CALL.generation) callState('transcribing', 'Vilox is working out what you said…');
    },
    text(text) {
      if (id !== CALL.generation) return;
      if (/\p{L}|\p{N}/u.test(text)) {
        CALL.missed = 0;
        callAsk(text.slice(0, 700));
      } else {
        callListen(++CALL.missed < 2
          ? 'I didn’t catch that. Try saying it again, or type below.'
          : 'Still listening. Try speaking closer to the microphone, or type below.');
      }
    },
    quiet(silentInput) {
      if (id !== CALL.generation) return;
      if (silentInput) {
        CALL.voiceEnabled = false;
        callState('idle', 'No sound reached Vilox. Check the microphone mute switch and Windows input, then tap Retry microphone.');
        return;
      }
      callListen('Still listening. Speak when you’re ready.');
    },
    transcriptionError(error) {
      if (id !== CALL.generation) return;
      if (error.status === 401) { endAICall(); openAccount(); return; }
      callResumeListening(id, error.name === 'AbortError' ? 'Speech recognition took too long. Try a shorter sentence.' : error.message, 900);
    },
    error(message) {
      if (id !== CALL.generation) return;
      CALL.voiceEnabled = false;
      callState('idle', message);
      showCallMicrophones(id);
    },
  }, CALL.deviceId);
}

function callLog(who, text) {
  const line = document.createElement('p');
  line.textContent = `${who}: ${text}`;
  const log = callElement('log');
  log.hidden = false;
  log.append(line);
  log.scrollTop = log.scrollHeight;
  log.scrollIntoView({block: 'nearest', inline: 'nearest'});
}

async function callAsk(text) {
  if (!window.OLAB?.token) { endAICall(); openAccount(); return; }
  callCancel();
  const id = CALL.generation;
  const request = new AbortController();
  CALL.request = request;
  const timeout = setTimeout(() => request.abort(), 90000);
  const history = [...CALL.history.slice(-6), {role: 'user', content: text}];
  callLog('You', text);
  callState('thinking', 'Vilox is thinking…');
  try {
    const normalized = text.replace(/[০-৯]/g, digit => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)));
    const math = typeof libroMath === 'function' ? libroMath(normalized) : null;
    if (math && Number.isFinite(math.val)) {
      const number = String(Number(math.val.toPrecision(10)));
      callRespond(CALL.language === 'bn-BD' ? `উত্তর হলো ${number}।` : `The answer is ${number}.`, history, id);
      return;
    }
    const topic = typeof libroTopicOf === 'function' ? libroTopicOf(text) : text;
    const match = topic.length > 3 && typeof searchLessons === 'function'
      ? searchLessons(topic, 'all').results.find(item => item.L.t.toLowerCase() === topic.toLowerCase())
      : null;
    const lesson = match ? `${match.L.t}: ${stripHTML(match.L.b)}`.slice(0, 500) : '';
    const response = await fetch('/api/ai/local/chat', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Authorization: 'Bearer ' + window.OLAB.token},
      body: JSON.stringify({messages: history, language: CALL.language, lesson}),
      signal: request.signal,
    });
    const data = await response.json();
    if (id !== CALL.generation) return;
    if (response.status === 401) { endAICall(); openAccount(); return; }
    if (response.status === 502 && CALL.voiceEnabled) {
      const clarification = CALL.language === 'bn-BD'
        ? 'প্রশ্নটি আরেকবার একটু ছোট করে বলবে?'
        : 'Could you ask that again in a shorter sentence?';
      const input = callElement('type');
      if (!input.value.trim()) input.value = text;
      callLog('Vilox', clarification);
      callState('speaking', 'Vilox is asking you to try again…');
      callSpeak(clarification, id);
      return;
    }
    if (!response.ok || !data.reply) throw new Error(data.error || 'Vilox returned no answer.');
    callRespond(data.reply, history, id, data.source, data.sourceLabel);
  } catch (error) {
    if (id !== CALL.generation) return;
    const message = error.name === 'AbortError' ? 'Vilox took too long to answer.' : error.message;
    const input = callElement('type');
    if (!input.value.trim()) input.value = text;
    callResumeListening(id, message + ' Edit your message below and press Enter to try again.', 900);
  } finally {
    clearTimeout(timeout);
    if (CALL.request === request) CALL.request = null;
  }
}

function callRespond(text, history, id, source, sourceLabel) {
  callLog('Vilox', text);
  if (typeof source === 'string' && source.startsWith('https://')) {
    const link = document.createElement('a');
    link.href = source;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = sourceLabel || 'Read the source';
    callElement('log').append(link);
  }
  CALL.history = [...history, {role: 'assistant', content: text.slice(0, 700)}];
  callState('speaking', 'Vilox is replying…');
  callSpeak(text, id);
}

function callResumeListening(id, hint, delay = 300) {
  if (id !== CALL.generation) return;
  if (hint || !CALL.voiceEnabled) callState('idle', hint || 'You can type your next question.');
  if (CALL.voiceEnabled) {
    CALL.listenTimer = setTimeout(() => {
      if (id === CALL.generation) callListen(hint);
    }, delay);
  }
}

function callSpeak(text, id) {
  LocalSpeech.speak(text, CALL.language, () => callResumeListening(id), message => callResumeListening(id,
    CALL.voiceEnabled ? `${message} You can speak again.` : message,
  ));
}

window.addEventListener('pagehide', () => { if (CALL.open) endAICall(); });

/* Existing call buttons and entry points. */
(function () {
  if (document.querySelector('meta[name="openlearn-mode"][content="static"]')) return;
  const nav = document.querySelector('[data-nav="aistudio"]');
  if (nav && !document.querySelector('[data-nav="call"]')) {
    const b = document.createElement('button');
    b.dataset.nav = 'call';
    b.className = 'navlink';
    b.innerHTML = `${moduleIcon('phone')} Call AI`;
    b.onclick = openAICall;
    nav.parentNode.insertBefore(b, nav.nextSibling);
  }
  const set = document.querySelector('#chat-panel [onclick="libroSettings()"]');
  if (set && !document.getElementById('chat-call')) {
    const b = document.createElement('button');
    b.id = 'chat-call';
    b.title = 'Call the AI (voice)';
    b.className = set.className;
    b.innerHTML = moduleIcon('phone');
    b.onclick = openAICall;
    set.parentNode.insertBefore(b, set);
  }
})();
if (typeof renderAIStudio === 'function') {
  const _renderAISCall = renderAIStudio;
  renderAIStudio = function () {
    const r = _renderAISCall.apply(this, arguments);
    const mic = document.getElementById('ais-mic');
    if (mic && !document.getElementById('ais-call')) {
      const b = document.createElement('button');
      b.id = 'ais-call';
      b.className = mic.className;
      b.title = 'Open the Vilox voice call';
      b.innerHTML = moduleIcon('phone');
      b.onclick = openAICall;
      mic.parentNode.insertBefore(b, mic);
    }
    return r;
  };
}
