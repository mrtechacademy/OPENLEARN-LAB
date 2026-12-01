// Only model files and the runtime are fetched. The worker processes audio locally.
const runtimeURL = new URL('../../vendor/vilox-speech/transformers-3.8.1.mjs', import.meta.url);
const voiceURL = new URL('../../vendor/vilox-voice/espeak-ng.mjs', import.meta.url);
const models = {
  en: {
    name: 'onnx-community/whisper-tiny.en',
    revision: '794207fec2761281fe63a23a94b7e9f53a4efbc1',
  },
  bn: {
    name: 'shamim1122/whisper-small-bangla-onnx',
    revision: 'b8430ee6d3da6fc074d77c5396969bc412a17f10',
  },
};
let recognizer;
let activeLanguage;
let activeId;
let runtime;
let speechModule;

async function transcribe(id, language, samples) {
  if (activeLanguage !== language || !recognizer) {
    await recognizer?.dispose();
    recognizer = null;
    activeLanguage = language;
    runtime ||= await import(runtimeURL);
    runtime.env.allowLocalModels = false;
    runtime.env.backends.onnx.wasm.numThreads = 1;
    runtime.env.backends.onnx.wasm.wasmPaths = new URL(
      '../../vendor/vilox-speech/',
      import.meta.url,
    ).href;
    const model = models[language];
    recognizer = await runtime.pipeline('automatic-speech-recognition', model.name, {
      revision: model.revision,
      device: 'wasm',
      dtype: 'q8',
      progress_callback(update) {
        const file = update.file || '';
        if (update.status === 'progress' && file.endsWith('.onnx')) {
          self.postMessage({
            id: activeId,
            progress: Math.floor(update.progress),
            file,
          });
        }
      },
    });
  }
  self.postMessage({ id, processing: true });
  // Bangla text uses more Whisper tokens per word than English. Leave enough room for a full question.
  const options =
    language === 'bn'
      ? { language: 'bengali', task: 'transcribe', max_new_tokens: 240 }
      : { max_new_tokens: 100 };
  const { text } = await recognizer(new Float32Array(samples), options);
  return String(text || '')
    .replace(/\[[^\]]*\]|<\|[^|]*\|>/g, '')
    .trim();
}

async function speak(language, text) {
  speechModule ||= await import(voiceURL);
  const engine = await speechModule.default({
    arguments: [
      '-b',
      '1',
      '-s',
      '145',
      '-v',
      language === 'bn' ? 'bn+f3' : 'en+f3',
      '-f',
      '/vilox.txt',
      '-w',
      '/vilox.wav',
    ],
    preRun: [(module) => module.FS.writeFile('/vilox.txt', new TextEncoder().encode(text))],
    print: () => {},
    printErr: () => {},
  });
  return engine.FS.readFile('/vilox.wav').slice().buffer;
}

self.onmessage = async ({ data: { id, action, language, value } }) => {
  activeId = id;
  try {
    const result =
      action === 'transcribe'
        ? await transcribe(id, language, value)
        : await speak(language, value);
    self.postMessage({ id, result }, result instanceof ArrayBuffer ? [result] : []);
  } catch (error) {
    self.postMessage({
      id,
      failed: true,
      reason: String(error?.message || error),
    });
  }
};
