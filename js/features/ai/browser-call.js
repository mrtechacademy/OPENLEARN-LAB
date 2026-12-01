/* Public Vilox voice and answers. Speech, typed questions and conversation history stay in the browser. */
const BrowserCall = (() => {
  let worker,
    pending,
    version = 0;
  const isPublic = () =>
    Boolean(document.querySelector('meta[name="openlearn-mode"][content="static"]'));

  function close() {
    worker?.terminate();
    worker = null;
    pending?.reject(new DOMException('Call stopped', 'AbortError'));
  }

  function job(action, language, value, signal, onProgress) {
    if (signal.aborted) return Promise.reject(signal.reason);
    if (pending) close();
    worker ||= new Worker(
      new URL('js/features/ai/browser-speech-worker.js?v=20261124-sound1', location.href),
      { type: 'module' },
    );
    const id = ++version;
    return new Promise((resolve, reject) => {
      const cleanup = () => {
        clearTimeout(timeout);
        signal.removeEventListener('abort', close);
        pending = null;
      };
      const fail = (error) => {
        cleanup();
        reject(error);
      };
      const timeout = setTimeout(
        () => {
          fail(
            new Error(
              action === 'transcribe'
                ? 'The speech model took too long to load. Check your connection and try again.'
                : 'The local voice took too long to load.',
            ),
          );
          close();
        },
        action === 'transcribe' ? 240000 : 40000,
      );
      pending = { reject: fail };
      signal.addEventListener('abort', close, { once: true });
      worker.onmessage = ({ data }) => {
        if (data.id !== id) return;
        if (data.progress !== undefined || data.processing) {
          onProgress?.(data);
          return;
        }
        cleanup();
        if (data.failed) {
          console.warn('Vilox local speech:', data.reason);
          reject(
            new Error(
              action === 'transcribe'
                ? 'The offline speech model could not start. Check your connection and tap Retry microphone.'
                : 'The local voice could not play.',
            ),
          );
        } else resolve(data.result);
      };
      worker.onerror = () => {
        fail(new Error('The offline audio engine could not start. Try a current browser.'));
        close();
      };
      worker.postMessage(
        { id, action, language: language.slice(0, 2), value },
        value instanceof ArrayBuffer ? [value] : [],
      );
    });
  }

  function localVoice(language) {
    const voices = (window.speechSynthesis?.getVoices() || []).filter(
      (voice) =>
        voice.localService && voice.lang.toLowerCase().split('-')[0] === language.slice(0, 2),
    );
    const female = (voice) =>
      window.SpeechPrefs?.genderOf(voice) === 'female' ||
      /zira|hazel|susan|heera|kalpana|nabanita|tanishaa|swara|samantha|karen|moira|tessa|veena|sonia|libby|natasha|clara|catherine|aria|jenny/i.test(
        voice.name,
      );
    return (
      voices.find(
        (voice) => female(voice) && voice.lang.toLowerCase() === language.toLowerCase(),
      ) ||
      voices.find(female) ||
      voices.find(
        (voice) => voice.localService && voice.lang.toLowerCase() === language.toLowerCase(),
      ) ||
      voices.find(
        (voice) =>
          voice.localService && voice.lang.toLowerCase().split('-')[0] === language.slice(0, 2),
      )
    );
  }

  const sources = {
    sky: 'https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/why-the-sky-blue',
    earth:
      'https://spdf.gsfc.nasa.gov/pub/documents/archived_websites/pwg.gsfc.nasa.gov/stargaze/StarFAQ21.htm',
    jupiter: 'https://science.nasa.gov/jupiter/',
  };

  function reviewed(text, previous, bn) {
    const sky = /\bsky\b|আকাশ/u;
    if (sky.test(text) && /blue|নীল/u.test(text))
      return {
        reply: bn
          ? 'বাতাসের ছোট ছোট অণু লাল আলোর চেয়ে নীল আলো বেশি ছড়িয়ে দেয়। তাই আকাশ নীল দেখায়।'
          : 'Tiny molecules in the air scatter blue light more than red light. That scattered blue light makes the sky look blue.',
        source: sources.sky,
      };
    if (
      (sky.test(text) || sky.test(previous)) &&
      /sunset|সূর্য ডোবা|সূর্যাস্ত/u.test(text) &&
      /red|orange|লাল|কমলা/u.test(text)
    )
      return {
        reply: bn
          ? 'সূর্য ডোবার সময় আলো বায়ুমণ্ডলের ভেতর দিয়ে বেশি দূর যায়। নীল আলো বেশি ছড়িয়ে যায় বলে লাল আর কমলা বেশি দেখা যায়।'
          : 'Sunlight travels farther through the atmosphere at sunset. More blue light scatters away, leaving more red and orange light to reach your eyes.',
        source: sources.sky,
      };
    const earthRotation = /earth|পৃথিবী/u.test(text) && /spin|rotat|ঘুর|ঘূর্ণ|ঘরছে/u.test(text);
    if (earthRotation && /feel|notice|টের|বুঝ|বোঝা|অনুভব|সেটা বো[।?\s]*$/u.test(text))
      return {
        reply: bn
          ? 'আমরা পৃথিবীর সঙ্গে ঘুরি। এই ঘোরার প্রভাব মাধ্যাকর্ষণের তুলনায় খুব ছোট, তাই আমরা তা টের পাই না।'
          : 'We turn along with Earth. The effect of the rotation is small compared with gravity, so we hardly notice it.',
        source: sources.earth,
      };
    if (/(largest|biggest) planet|বড় গ্রহ|বৃহত্তম গ্রহ/u.test(text))
      return {
        reply: bn
          ? 'বৃহস্পতি আমাদের সৌরজগতের সবচেয়ে বড় গ্রহ।'
          : 'Jupiter is the largest planet in our solar system.',
        source: sources.jupiter,
      };
    if (/^(hi|hello|hey|হ্যালো|হাই)[.!?।]*$/u.test(text))
      return {
        reply: bn ? 'হ্যালো! আজ কী জানতে চাও?' : 'Hello! What would you like to learn about today?',
      };
    return null;
  }

  async function answer(history, language, signal, lesson) {
    const text = history.at(-1).content.toLowerCase().normalize('NFC');
    const previous =
      history
        .slice(0, -1)
        .findLast((turn) => turn.role === 'user')
        ?.content.toLowerCase() || '';
    const bn = language === 'bn-BD';
    const fact = reviewed(text, previous, bn);
    if (fact) return fact;
    const model = window.LanguageModel;
    if (model) {
      const lang = language.slice(0, 2);
      const options = {
        expectedInputs: [{ type: 'text', languages: [lang] }],
        expectedOutputs: [{ type: 'text', languages: [lang] }],
      };
      let session;
      try {
        if ((await model.availability(options)) === 'available') {
          session = await model.create({
            ...options,
            signal,
            initialPrompts: [
              {
                role: 'system',
                content: bn
                  ? 'তুমি ভিলক্স, শিক্ষাসহায়ক। সহজ বাংলায় সর্বোচ্চ দুইটি ছোট বাক্যে উত্তর দাও। নিশ্চিত না হলে বলো। ব্যক্তিগত তথ্য চেয়ো না।'
                  : 'You are Vilox, a learning tutor for all ages. Answer in at most two short sentences. Be clear when unsure. Never request personal details or invent live data.',
              },
            ],
          });
          const reply = (await session.prompt(history, { signal })).trim().slice(0, 700);
          if (reply && (!bn || /[\u0980-\u09ff]/u.test(reply))) return { reply };
        }
      } catch (error) {
        if (signal.aborted) throw error;
      } finally {
        session?.destroy();
      }
    }
    if (lesson && !bn)
      return {
        reply: stripHTML(lesson.b)
          .split(/(?<=[.!?])\s+/)
          .slice(0, 2)
          .join(' ')
          .slice(0, 500),
      };
    return {
      reply: bn
        ? 'এই প্রশ্নের উত্তর আমার স্থানীয় পাঠে নেই। আকাশ, পৃথিবী বা গণিত নিয়ে আরেকটি প্রশ্ন করতে পারো।'
        : 'I don’t have a reliable answer in my local lessons. Try asking about a lesson topic or a math problem.',
    };
  }

  return { isPublic, job, localVoice, answer, close };
})();
