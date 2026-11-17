/* Gemini Live browser transport. The permanent API key stays on the server. */
(function attachViloxLiveAudio(global) {
  'use strict';

  const ENDPOINT =
    'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained';
  const OUTPUT_RATE = 24000;
  const INPUT_RATE = 16000;

  function appendTranscript(current, next) {
    const text = String(next || '').trim();
    if (!text) return current;
    if (text.startsWith(current)) return text;
    if (current.endsWith(text)) return current;
    return current ? `${current} ${text}` : text;
  }

  function audioFromBase64(encoded, context) {
    const binary = atob(encoded);
    const frames = Math.floor(binary.length / 2);
    const buffer = context.createBuffer(1, frames, OUTPUT_RATE);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < frames; i++) {
      const sample = (binary.charCodeAt(i * 2) | (binary.charCodeAt(i * 2 + 1) << 8)) << 16;
      output[i] = (sample >> 16) / 32768;
    }
    return buffer;
  }

  function pcm16Base64(samples, sampleRate) {
    const ratio = sampleRate / INPUT_RATE;
    const length = Math.floor(samples.length / ratio);
    if (!length) return '';
    const bytes = new Uint8Array(length * 2);
    const view = new DataView(bytes.buffer);
    for (let outIndex = 0; outIndex < length; outIndex++) {
      const start = Math.floor(outIndex * ratio);
      const end = Math.min(samples.length, Math.floor((outIndex + 1) * ratio));
      let total = 0;
      for (let index = start; index < end; index++) total += samples[index];
      const value = Math.max(-1, Math.min(1, total / Math.max(1, end - start)));
      view.setInt16(outIndex * 2, value < 0 ? value * 32768 : value * 32767, true);
    }
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(i, Math.min(i + 0x8000, bytes.length)));
    }
    return btoa(binary);
  }

  class ViloxLiveAudio {
    constructor(options) {
      this.options = options;
      this.socket = null;
      this.stream = null;
      this.context = null;
      this.source = null;
      this.processor = null;
      this.silentOutput = null;
      this.sources = new Set();
      this.playhead = 0;
      this.userText = '';
      this.assistantText = '';
      this.muted = false;
      this.closed = false;
      this.ready = false;
      this.onEnded = null;
    }

    async connect() {
      if (!navigator.mediaDevices?.getUserMedia || !window.WebSocket) {
        throw new Error('Live voice needs a current browser with microphone support.');
      }
      const tokenResponse = await fetch('/api/ai/live-token', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${window.OLAB?.token || ''}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ language: this.options.language }),
      });
      if (!tokenResponse.ok) {
        let problem = {};
        try {
          problem = await tokenResponse.json();
        } catch {}
        throw new Error(problem.error || `Gemini Live setup failed (${tokenResponse.status}).`);
      }
      const credentials = await tokenResponse.json();
      if (!credentials.token) throw new Error('Gemini did not return a short-lived voice token.');

      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false,
      });
      await this.openSocket(credentials.token);
      await this.startMicrophone();
      this.send({ realtimeInput: { text: this.greeting() } });
      this.options.onState?.('listening', 'Listening in ' + this.languageName() + '…');
      return this;
    }

    languageName() {
      if (this.options.language === 'bn-BD') return 'Bangla';
      return this.options.language.split('-')[0];
    }

    greeting() {
      if (this.options.language === 'bn-BD') {
        return 'Say one short, friendly greeting in natural Bangladeshi Bangla. Tell the learner you are Vilox and ask what they would like to learn. Then wait.';
      }
      return `Say one short, friendly greeting in ${this.languageName()}. Tell the learner you are Vilox and ask what they would like to learn. Then wait.`;
    }

    openSocket(token) {
      return new Promise((resolve, reject) => {
        const socket = new WebSocket(`${ENDPOINT}?access_token=${encodeURIComponent(token)}`);
        this.socket = socket;
        const timeout = setTimeout(() => reject(new Error('Gemini Live did not finish connecting in time.')), 18000);
        socket.onopen = () => {
          const setup = {
            setup: {
              model: 'models/gemini-3.8-live',
              generationConfig: {
                responseModalities: ['AUDIO'],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Aoede' } } },
              },
              inputAudioTranscription: { languageCodes: [this.options.language] },
              outputAudioTranscription: {},
              realtimeInputConfig: {
                automaticActivityDetection: { prefixPaddingMs: 40, silenceDurationMs: 700 },
              },
              systemInstruction: {
                parts: [{ text: this.options.systemInstruction }],
              },
              sessionResumption: {},
            },
          };
          socket.send(JSON.stringify(setup));
        };
        socket.onmessage = (event) => {
          let message;
          try {
            message = JSON.parse(event.data);
          } catch {
            return;
          }
          if (message.setupComplete) {
            clearTimeout(timeout);
            this.ready = true;
            resolve();
            return;
          }
          if (message.error) {
            const reason = message.error.message || 'Gemini Live could not start this call.';
            if (!this.ready) {
              clearTimeout(timeout);
              reject(new Error(reason));
            } else this.options.onError?.(new Error(reason));
            return;
          }
          this.receive(message);
        };
        socket.onerror = () => {
          if (!this.ready) {
            clearTimeout(timeout);
            reject(new Error('Could not connect to Gemini Live. Check the network and Live API access.'));
          }
        };
        socket.onclose = (event) => {
          clearTimeout(timeout);
          if (!this.closed && this.ready) {
            this.options.onEnded?.(event.reason || 'The Gemini Live session ended.');
          } else if (!this.ready) {
            reject(new Error(event.reason || 'Gemini Live closed before setup finished.'));
          }
        };
      });
    }

    receive(message) {
      const content = message.serverContent;
      if (!content) return;
      if (content.interrupted) this.stopPlayback();
      if (content.interimInputTranscription?.text) {
        this.options.onUserTranscript?.(content.interimInputTranscription.text, false);
      }
      if (content.inputTranscription?.text) {
        this.userText = appendTranscript(this.userText, content.inputTranscription.text);
        this.options.onUserTranscript?.(this.userText, true);
      }
      if (content.outputTranscription?.text) {
        this.assistantText = appendTranscript(this.assistantText, content.outputTranscription.text);
        this.options.onAssistantTranscript?.(this.assistantText, true);
      }
      const parts = content.modelTurn?.parts || [];
      for (const part of parts) {
        const data = part.inlineData?.data;
        if (data) this.playAudio(data);
      }
      if (content.turnComplete) {
        const turn = { user: this.userText, assistant: this.assistantText };
        this.options.onTurnComplete?.(turn);
        this.userText = '';
        this.assistantText = '';
        if (!this.sources.size) this.options.onState?.('listening', 'Listening… speak naturally, or type below.');
      }
      if (content.waitingForInput && !this.sources.size) {
        this.options.onState?.('listening', 'Listening… speak naturally, or type below.');
      }
    }

    async startMicrophone() {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) throw new Error('This browser does not support live audio.');
      this.context = new Context();
      await this.context.resume();
      this.source = this.context.createMediaStreamSource(this.stream);
      this.processor = this.context.createScriptProcessor(1024, 1, 1);
      this.silentOutput = this.context.createGain();
      this.silentOutput.gain.value = 0;
      this.processor.onaudioprocess = (event) => {
        if (!this.ready || this.muted || this.socket?.readyState !== WebSocket.OPEN) return;
        const data = pcm16Base64(event.inputBuffer.getChannelData(0), this.context.sampleRate);
        if (data) this.send({ realtimeInput: { audio: { data, mimeType: 'audio/pcm;rate=16000' } } });
      };
      this.source.connect(this.processor);
      this.processor.connect(this.silentOutput);
      this.silentOutput.connect(this.context.destination);
    }

    playAudio(encoded) {
      if (!this.context || this.closed) return;
      let buffer;
      try {
        buffer = audioFromBase64(encoded, this.context);
      } catch {
        return;
      }
      const source = this.context.createBufferSource();
      source.buffer = buffer;
      source.connect(this.context.destination);
      const startAt = Math.max(this.playhead, this.context.currentTime + 0.02);
      this.playhead = startAt + buffer.duration;
      this.sources.add(source);
      source.onended = () => {
        this.sources.delete(source);
        if (!this.sources.size && this.ready) this.options.onState?.('listening', 'Listening… speak naturally, or type below.');
      };
      this.options.onState?.('speaking', 'Vilox is speaking. You can interrupt at any time.');
      source.start(startAt);
    }

    stopPlayback() {
      for (const source of this.sources) {
        try {
          source.stop();
        } catch {}
      }
      this.sources.clear();
      this.playhead = this.context?.currentTime || 0;
    }

    sendText(text) {
      const clean = String(text || '').trim();
      if (!clean) return false;
      return this.send({ realtimeInput: { text: clean } });
    }

    setMuted(muted) {
      this.muted = !!muted;
      if (this.muted) this.send({ realtimeInput: { audioStreamEnd: true } });
      this.options.onState?.(this.muted ? 'muted' : 'listening', this.muted ? 'Microphone off — type below or tap the microphone to resume.' : 'Listening… speak naturally.');
    }

    interrupt() {
      this.stopPlayback();
      this.options.onState?.('listening', 'Speak now to interrupt Vilox.');
    }

    send(message) {
      if (this.socket?.readyState !== WebSocket.OPEN) return false;
      try {
        this.socket.send(JSON.stringify(message));
        return true;
      } catch {
        return false;
      }
    }

    async close() {
      this.closed = true;
      this.ready = false;
      this.stopPlayback();
      try {
        this.processor && (this.processor.onaudioprocess = null);
        this.source?.disconnect();
        this.processor?.disconnect();
        this.silentOutput?.disconnect();
        this.stream?.getTracks().forEach((track) => track.stop());
        await this.context?.close();
      } catch {}
      try {
        this.socket?.close(1000, 'Call ended');
      } catch {}
    }
  }

  global.ViloxLiveAudio = {
    create(options) {
      return new ViloxLiveAudio(options);
    },
  };
})(window);