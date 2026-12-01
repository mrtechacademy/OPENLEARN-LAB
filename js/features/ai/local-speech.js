/* Capture and play speech on this computer. A click opens the audio context. */
const LocalSpeech = (() => {
  let context, worklet, capture, playback, request, opening;
  let generation = 0;
  const publicCall = () => typeof BrowserCall !== 'undefined' && BrowserCall.isPublic();

  function unlock() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) throw new Error('This browser cannot play Vilox audio. Open the site in Chrome.');
    if (!context || context.state === 'closed') context = new Audio();
    const audio = context;
    let timer;
    return Promise.race([
      audio.resume(),
      new Promise((_, reject) => {
        timer = setTimeout(
          () => reject(new Error('Sound is paused by your browser. Tap Test sound to enable it.')),
          2000,
        );
      }),
    ])
      .then(() => {
        if (audio.state !== 'running')
          throw new Error('Sound is paused by your browser. Tap Test sound to enable it.');
        return audio;
      })
      .finally(() => clearTimeout(timer));
  }

  function releaseCapture() {
    if (!capture) return;
    const { node, input, stream, timer, watchdog } = capture;
    capture = null;
    clearTimeout(timer);
    clearTimeout(watchdog);
    node.onaudioprocess = null;
    if (node.port) {
      node.port.onmessage = null;
      node.port.close();
    }
    node.disconnect();
    input.disconnect();
    for (const track of stream.getTracks()) {
      track.onended = null;
      track.stop();
    }
  }

  function releasePlayback() {
    if (!playback) return;
    const { node, timer, utterance } = playback;
    playback = null;
    clearTimeout(timer);
    if (node) {
      node.onended = null;
      try {
        node.stop();
      } catch {}
      node.disconnect();
    } else if (utterance) {
      utterance.onstart = utterance.onend = utterance.onerror = null;
      window.speechSynthesis?.cancel();
    }
  }

  function cancel() {
    generation++;
    request?.abort();
    request = null;
    opening?.getTracks().forEach((track) => track.stop());
    opening = null;
    releaseCapture();
    releasePlayback();
  }

  function close() {
    cancel();
    const audio = context;
    context = null;
    worklet = null;
    if (publicCall()) BrowserCall.close();
    audio?.close().catch(() => {});
  }

  async function post(path, body, timeout) {
    const controller = new AbortController();
    request = controller;
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch('/api/ai/local/' + path, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + (window.OLAB?.token || ''),
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok) {
        const error = new Error(data.error || 'Local speech is unavailable.');
        error.status = response.status;
        throw error;
      }
      return data;
    } finally {
      clearTimeout(timer);
      if (request === controller) request = null;
    }
  }

  function encodeWave(chunks, rate, peak) {
    const input = new Float32Array(chunks.reduce((count, chunk) => count + chunk.length, 0));
    let cursor = 0;
    for (const chunk of chunks) {
      input.set(chunk, cursor);
      cursor += chunk.length;
    }
    const targetRate = 16000;
    const scale = rate / targetRate;
    const count = Math.min(480000, Math.floor(input.length / scale));
    // Pad short utterances to the one-second minimum used by the local API.
    const size = Math.max(targetRate, count);
    const wave = new Uint8Array(44 + size * 2);
    const view = new DataView(wave.buffer);
    const label = (offset, text) =>
      wave.set(
        [...text].map((char) => char.charCodeAt(0)),
        offset,
      );
    label(0, 'RIFF');
    view.setUint32(4, wave.length - 8, true);
    label(8, 'WAVE');
    label(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, targetRate, true);
    view.setUint32(28, targetRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    label(36, 'data');
    view.setUint32(40, size * 2, true);
    const gain = Math.min(4, 0.85 / Math.max(peak, 0.01));
    for (let i = 0; i < count; i++) {
      const start = Math.floor(i * scale);
      const end = Math.max(start + 1, Math.floor((i + 1) * scale));
      let sum = 0;
      for (let j = start; j < end; j++) sum += input[j];
      const sample = Math.max(-1, Math.min(1, (sum / (end - start)) * gain));
      view.setInt16(44 + i * 2, sample * 32767, true);
    }
    return wave;
  }

  function waveToBase64(wave) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = () => reject(new Error('Vilox could not read the recorded audio.'));
      reader.readAsDataURL(new Blob([wave], { type: 'audio/wav' }));
    });
  }

  async function finish(turn) {
    if (capture !== turn) return;
    releaseCapture();
    turn.handlers.processing();
    try {
      const wave = encodeWave(turn.chunks, turn.rate, turn.peak);
      if (turn.id !== generation) return;
      let text;
      if (publicCall()) {
        const pcm = new Int16Array(wave.buffer, 44);
        const samples = Float32Array.from(pcm, (sample) => sample / 32768);
        const controller = new AbortController();
        request = controller;
        try {
          text = await BrowserCall.job(
            'transcribe',
            turn.language,
            samples.buffer,
            controller.signal,
            turn.handlers.model,
          );
        } finally {
          if (request === controller) request = null;
        }
      } else {
        const audio = await waveToBase64(wave);
        if (turn.id !== generation) return;
        ({ text } = await post('transcribe', { audio, language: turn.language }, 95000));
      }
      if (turn.id === generation) turn.handlers.text(String(text || '').trim());
    } catch (error) {
      if (turn.id === generation) turn.handlers.transcriptionError(error);
    }
  }

  function finishListening() {
    const turn = capture;
    if (!turn || !turn.received || turn.peak < 0.001) return false;
    if (!turn.speaking) turn.chunks = turn.before;
    finish(turn);
    return true;
  }

  function captureFrame(turn, samples) {
    if (!turn.received) {
      turn.received = true;
      clearTimeout(turn.watchdog);
      turn.handlers.ready();
    }
    const frameTime = samples.length / turn.rate;
    let energy = 0;
    let peak = 0;
    for (const sample of samples) {
      energy += sample * sample;
      peak = Math.max(peak, Math.abs(sample));
    }
    const volume = Math.sqrt(energy / samples.length);
    turn.peak = Math.max(turn.peak, peak);
    const voiced = volume > Math.max(0.0018, turn.noise * 2.1 + 0.0008);
    turn.levelFrames = (turn.levelFrames + 1) % 4;
    if (!turn.levelFrames) turn.handlers.level?.(volume, turn.speaking);
    if (!turn.speaking) {
      turn.before.push(new Float32Array(samples));
      if (turn.before.length > turn.bufferFrames) turn.before.shift();
      if (voiced) turn.voicedFor += frameTime;
      else {
        turn.voicedFor = Math.max(0, turn.voicedFor - frameTime / 2);
        turn.noise = Math.min(0.018, turn.noise * 0.97 + volume * 0.03);
      }
      if (turn.voicedFor >= 0.1) {
        turn.speaking = true;
        turn.chunks = turn.before.slice(-Math.ceil(0.7 / frameTime));
        turn.before = [];
        clearTimeout(turn.timer);
        turn.timer = setTimeout(() => finish(turn), 26000);
      }
      return;
    }
    turn.chunks.push(new Float32Array(samples));
    turn.peak = Math.max(turn.peak, peak);
    turn.silence = voiced ? 0 : turn.silence + frameTime;
    if (turn.silence >= (turn.language === 'bn-BD' ? 1.5 : 1.15)) {
      // Leave a short tail for the last syllable, and skip the rest of the pause.
      turn.chunks.splice(-Math.floor(0.8 / frameTime));
      finish(turn);
    }
  }

  async function createCaptureNode(audio) {
    if (audio.audioWorklet && typeof AudioWorkletNode === 'function') {
      try {
        worklet ||= audio.audioWorklet.addModule('js/features/ai/microphone-processor.js?v=1');
        await worklet;
        return new AudioWorkletNode(audio, 'vilox-microphone');
      } catch {
        if (context === audio) worklet = null;
      }
    }
    return audio.createScriptProcessor(2048, 1, 1);
  }

  function microphoneError(error) {
    if (['NotAllowedError', 'SecurityError'].includes(error.name)) {
      return 'Microphone access is blocked. Allow Microphone in Chrome’s address bar, then close and reopen the call.';
    }
    if (error.name === 'OverconstrainedError') {
      return 'That microphone is unavailable. Choose System microphone or another input, then try again.';
    }
    if (['NotFoundError', 'NotReadableError'].includes(error.name)) {
      return 'Vilox could not use your microphone. Check your device input, then close and reopen the call.';
    }
    return error.message;
  }

  async function listen(language, handlers, deviceId = '') {
    cancel();
    const id = generation;
    let stream, timeout;
    let expired = false;
    try {
      if (!navigator.mediaDevices?.getUserMedia)
        throw new Error(
          'Microphone access needs a supported browser and a secure HTTPS page. You can type below.',
        );
      const microphone = navigator.mediaDevices
        .getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: false,
            autoGainControl: true,
            ...(deviceId && { deviceId: { exact: deviceId } }),
          },
          video: false,
        })
        .then((result) => {
          if (id !== generation || expired) result.getTracks().forEach((track) => track.stop());
          else opening = stream = result;
        });
      const audioReady = new Promise((resolve) => resolve(unlock()));
      await Promise.race([
        Promise.all([microphone, audioReady]),
        new Promise((_, reject) => {
          timeout = setTimeout(() => {
            expired = true;
            reject(
              new Error(
                'Microphone setup timed out. Check Chrome’s permission prompt, then close and reopen the call.',
              ),
            );
          }, 30000);
        }),
      ]);
      if (id !== generation) return;
      const audio = context;
      const node = await Promise.race([
        createCaptureNode(audio),
        new Promise((_, reject) => {
          clearTimeout(timeout);
          timeout = setTimeout(
            () => reject(new Error('The microphone could not start. Tap Start call.')),
            6000,
          );
        }),
      ]);
      if (id !== generation) {
        node.port?.close();
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      const input = audio.createMediaStreamSource(stream);
      const turn = {
        id,
        language,
        handlers,
        stream,
        input,
        node,
        rate: audio.sampleRate,
        before: [],
        chunks: [],
        noise: 0.001,
        voicedFor: 0,
        silence: 0,
        peak: 0,
        speaking: false,
        received: false,
        levelFrames: 0,
        bufferFrames: Math.ceil(
          (12 * audio.sampleRate) / (node.port ? 1024 : node.bufferSize || 2048),
        ),
      };
      opening = null;
      capture = turn;
      if (node.port) {
        node.port.onmessage = ({ data }) => {
          if (capture === turn) captureFrame(turn, data);
        };
      } else
        node.onaudioprocess = (event) => {
          if (capture !== turn) return;
          event.outputBuffer.getChannelData(0).fill(0);
          captureFrame(turn, event.inputBuffer.getChannelData(0));
        };
      turn.watchdog = setTimeout(() => {
        if (capture !== turn || turn.received) return;
        releaseCapture();
        handlers.error(
          'The microphone opened but sent no audio. Check your selected input, then close and reopen the call.',
        );
      }, 3500);
      for (const track of stream.getAudioTracks()) {
        track.onended = () => {
          if (capture !== turn) return;
          releaseCapture();
          handlers.error('The microphone disconnected. You can type below or restart the call.');
        };
      }
      turn.timer = setTimeout(() => {
        if (capture !== turn) return;
        releaseCapture();
        handlers.quiet(turn.peak < 0.001);
      }, 22000);
      input.connect(node);
      node.connect(audio.destination);
    } catch (error) {
      expired = true;
      if (id !== generation) return;
      releaseCapture();
      opening = null;
      stream?.getTracks().forEach((track) => track.stop());
      handlers.error(microphoneError(error));
    } finally {
      clearTimeout(timeout);
    }
  }

  function deviceVoice(language) {
    const available = () => BrowserCall.localVoice(language);
    const current = available();
    if (current || !window.speechSynthesis?.addEventListener) return Promise.resolve(current);
    return new Promise((resolve) => {
      const finish = () => {
        clearTimeout(timer);
        window.speechSynthesis.removeEventListener('voiceschanged', finish);
        resolve(available());
      };
      const timer = setTimeout(finish, 800);
      window.speechSynthesis.addEventListener('voiceschanged', finish);
    });
  }

  async function speak(text, language, done, failed, useDeviceVoice = true) {
    cancel();
    const id = generation;
    try {
      // Resume on every spoken reply, including typed questions and speaker tests.
      // A previous microphone click does not guarantee that sound is still running.
      await unlock();
      if (id !== generation) return;
      if (publicCall() && useDeviceVoice) {
        const voice = await deviceVoice(language);
        if (id !== generation) return;
        if (voice) {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.voice = voice;
          utterance.lang = language;
          utterance.rate = 0.92;
          const turn = { utterance, timer: null };
          const complete = (callback) => {
            if (id !== generation || playback !== turn) return;
            clearTimeout(turn.timer);
            playback = null;
            utterance.onstart = utterance.onend = utterance.onerror = null;
            callback();
          };
          utterance.onend = () => complete(done);
          const useOfflineVoice = () => {
            window.speechSynthesis.cancel();
            speak(text, language, done, failed, false);
          };
          utterance.onerror = () => complete(useOfflineVoice);
          // Detect a silent native engine quickly instead of waiting 30 seconds.
          utterance.onstart = () => {
            if (id !== generation || playback !== turn) return;
            clearTimeout(turn.timer);
            turn.timer = setTimeout(
              () => complete(useOfflineVoice),
              Math.max(15000, text.length * 110),
            );
          };
          playback = turn;
          turn.timer = setTimeout(() => complete(useOfflineVoice), 2500);
          try {
            // The site's general reading wrapper may select an online voice from
            // saved preferences. Calls must use the selected on-device voice only.
            const native = window.SpeechSynthesis?.prototype;
            if (!native?.speak) throw new Error('No native voice engine.');
            native.resume.call(window.speechSynthesis);
            native.speak.call(window.speechSynthesis, utterance);
          } catch {
            complete(useOfflineVoice);
          }
          return;
        }
      }
      let audioBytes;
      if (publicCall()) {
        const controller = new AbortController();
        request = controller;
        try {
          audioBytes = await BrowserCall.job(
            'speak',
            language,
            text.slice(0, 1600),
            controller.signal,
          );
        } finally {
          if (request === controller) request = null;
        }
      } else {
        const { audio } = await post('speak', { text: text.slice(0, 1600), language }, 30000);
        audioBytes = Uint8Array.from(atob(audio), (char) => char.charCodeAt(0)).buffer;
      }
      if (id !== generation) return;
      const buffer = await context.decodeAudioData(audioBytes);
      if (id !== generation) return;
      await unlock();
      if (id !== generation) return;
      const node = context.createBufferSource();
      node.buffer = buffer;
      node.connect(context.destination);
      node.onended = () => {
        if (id !== generation || playback?.node !== node) return;
        clearTimeout(playback.timer);
        playback = null;
        node.disconnect();
        done();
      };
      playback = {
        node,
        timer: setTimeout(
          () => {
            if (id !== generation || playback?.node !== node) return;
            releasePlayback();
            failed('Audio stopped. Read Vilox’s reply below.');
          },
          (buffer.duration + 3) * 1000,
        ),
      };
      node.start();
    } catch (error) {
      if (id !== generation) return;
      releasePlayback();
      failed(
        error.name === 'AbortError'
          ? 'Spoken audio took too long. Read the reply below.'
          : error.message,
      );
    }
  }

  return { unlock, listen, finishListening, speak, cancel, close };
})();
