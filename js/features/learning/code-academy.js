const ACADEMY_MODULE_ICONS = {
  "html": "brand-html5",
  "css": "brand-css",
  "js-basics": "brand-javascript",
  "dom": "mouse-pointer-2",
  "data": "layers",
  "web-project": "panel-top",
  "drawing": "brand-p5dotjs",
  "motion": "orbit",
  "game-basics": "gamepad-2",
  "creative-project": "palette"
};

(() => {
  const course = ACADEMY_COURSE;
  const storageKey = 'inclusive_code_course_v1';
  const legacyKeys = ['code', 'lesson', 'mode', 'lang'].map((key) => 'inclusive_code_saved_' + key);
  const byId = (id) => document.getElementById(id);
  const editor = byId('raw-code');
  const trackSelect = byId('course-track');
  const mount = byId('preview-mount');
  const saveStatus = byId('save-status');
  const previewStatus = byId('preview-status');
  const trackLessons = Object.fromEntries(
    Object.entries(course).map(([id, track]) => [id, track.modules.flatMap((module) =>
      module.lessons.map((lesson) => ({ ...lesson, module })))]),
  );
  let state = load();
  let saveTimer;
  let runNumber = 0;
  let frame;
  let libraryPromise;

  function fresh() {
    return { track: 'html', selected: {}, drafts: {}, completed: [] };
  }

  function load() {
    const initial = fresh();
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (stored && Object.hasOwn(course, stored.track)) {
        return {
          ...initial,
          track: stored.track,
          selected: stored.selected || {},
          drafts: stored.drafts || {},
          completed: Array.isArray(stored.completed) ? stored.completed : [],
        };
      }
      const [code, index, mode] = legacyKeys.map((key) => localStorage.getItem(key));
      if (mode && Object.hasOwn(course, mode)) {
        const lesson = course[mode].legacy[Number(index) || 0];
        if (lesson) {
          initial.track = mode;
          initial.selected[mode] = lesson;
          if (code !== null) initial.drafts[lesson] = code;
        }
      }
    } catch {
      // A blocked storage API or damaged save still allows a fresh course session.
    }
    return initial;
  }

  function persist(announce = false) {
    clearTimeout(saveTimer);
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      if (announce) saveStatus.textContent = 'Draft saved on this device.';
    } catch {
      if (announce) saveStatus.textContent = 'Browser storage is unavailable. Copy your code before leaving.';
    }
  }

  function current() {
    const lessons = trackLessons[state.track];
    return lessons.find(({ id }) => id === state.selected[state.track]) || lessons[0];
  }

  function remember() {
    const { id, code } = current();
    if (editor.value === code) delete state.drafts[id];
    else state.drafts[id] = editor.value;
  }

  function showLesson(id, moveFocus = false) {
    remember();
    state.selected[state.track] = id;
    render();
    if (moveFocus) byId('lesson-title').focus();
  }

  function renderNavigation(lesson) {
    trackSelect.value = state.track;
    byId('track-description').textContent = course[state.track].outcome;
    const modules = course[state.track].modules.map((module) => {
      const section = document.createElement('details');
      section.open = module.id === lesson.module.id;
      const summary = document.createElement('summary');
      summary.innerHTML = moduleIcon(ACADEMY_MODULE_ICONS[module.id]);
      summary.append(' ', module.title);
      const level = document.createElement('span');
      level.className = 'module-level';
      const complete = module.lessons.filter(({ id }) => state.completed.includes(id)).length;
      level.textContent = `${module.level} · ${complete}/${module.lessons.length} complete`;
      summary.append(level);
      const outcome = document.createElement('p');
      outcome.className = 'module-goal';
      outcome.textContent = module.outcome;
      section.append(summary, outcome);
      for (const item of module.lessons) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'lesson-link';
        button.textContent = state.completed.includes(item.id) ? '✓ ' + item.title : item.title;
        if (item.id === lesson.id) button.setAttribute('aria-current', 'step');
        button.addEventListener('click', () => showLesson(item.id, true));
        section.append(button);
      }
      return section;
    });
    byId('course-modules').replaceChildren(...modules);
  }

  function renderProgress(lesson) {
    let total = 0;
    let finished = 0;
    for (const [id, lessons] of Object.entries(trackLessons)) {
      const count = lessons.filter((item) => state.completed.includes(item.id)).length;
      byId(id + '-progress').textContent = `${count} / ${lessons.length}`;
      total += lessons.length;
      finished += count;
    }
    byId('course-progress').max = total;
    byId('course-progress').value = finished;
    byId('total-progress').textContent = `${finished} of ${total} lessons complete`;
    byId('continue-course').textContent = finished || Object.keys(state.drafts).length ? 'Continue learning' : 'Start learning';
    const completed = state.completed.includes(lesson.id);
    const button = byId('complete-lesson');
    button.setAttribute('aria-pressed', String(completed));
    button.textContent = completed ? 'Completed ✓' : 'Mark complete';
  }

  function render() {
    const lesson = current();
    const lessons = trackLessons[state.track];
    const position = lessons.indexOf(lesson);
    renderNavigation(lesson);
    renderProgress(lesson);
    byId('lesson-module').textContent = `${lesson.module.level} · ${lesson.module.title} · Lesson ${position + 1} of ${lessons.length}`;
    byId('lesson-title').textContent = lesson.title;
    byId('lesson-concept').textContent = lesson.concept;
    byId('lesson-check').textContent = lesson.check;
    byId('lesson-tasks').replaceChildren(...lesson.tasks.map((task) => {
      const item = document.createElement('li');
      item.textContent = task;
      return item;
    }));
    byId('editor-label').textContent = state.track === 'html' ? 'index.html' : 'sketch.js';
    byId('previous-lesson').disabled = position === 0;
    byId('next-lesson').disabled = position === lessons.length - 1;
    editor.value = typeof state.drafts[lesson.id] === 'string' ? state.drafts[lesson.id] : lesson.code;
    saveStatus.textContent = '';
    persist();
    run();
  }

  function inlineScript(source) {
    return '<script>' + source.replace(/<\/script/gi, (tag) => '<\\/' + tag.slice(2)) + '</script>';
  }

  const errorReporter = inlineScript(`(() => {
    const report = (message) => parent.postMessage({ academyError: String(message).slice(0, 300) }, '*');
    addEventListener('error', (event) => report(event.message || 'A resource could not load.'));
    addEventListener('unhandledrejection', (event) => report(event.reason));
  })();`);

  function p5Library() {
    if (!libraryPromise) {
      libraryPromise = fetch('js/vendor/p5-1.9.0.min.js').then((response) => {
        if (!response.ok) throw new Error('The p5.js library could not load.');
        return response.text();
      }).catch((error) => {
        libraryPromise = null;
        throw error;
      });
    }
    return libraryPromise;
  }

  async function run() {
    const id = ++runNumber;
    const code = editor.value;
    mount.replaceChildren();
    frame = null;
    previewStatus.textContent = 'Running…';
    try {
      let documentCode;
      if (state.track === 'p5') {
        const library = await p5Library();
        const sketch = `new p5((p) => {
          with (p) {
            ${code}
            if (typeof setup === 'function') p.setup = setup;
            if (typeof draw === 'function') p.draw = draw;
            if (typeof mousePressed === 'function') p.mousePressed = mousePressed;
            if (typeof mouseReleased === 'function') p.mouseReleased = mouseReleased;
            if (typeof keyPressed === 'function') p.keyPressed = keyPressed;
          }
        });`;
        documentCode = '<!doctype html><meta charset="utf-8"><style>' +
          'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a}' +
          'canvas{display:block;max-width:100%;height:auto!important}</style>' +
          errorReporter + inlineScript(library) + inlineScript(sketch);
      } else {
        const openingHead = /^(\s*(?:<!doctype[^>]*>\s*)?(?:<html\b[^>]*>\s*)?<head\b[^>]*>)/i;
        documentCode = openingHead.test(code)
          ? code.replace(openingHead, (head) => head + errorReporter)
          : '<!doctype html>' + errorReporter + code.replace(/^\s*<!doctype[^>]*>/i, '');
      }
      if (id !== runNumber) return;
      const preview = document.createElement('iframe');
      preview.title = 'Preview of ' + current().title;
      preview.setAttribute('sandbox', 'allow-scripts');
      preview.addEventListener('load', () => {
        if (frame === preview && !preview.dataset.failed) previewStatus.textContent = 'Preview ready';
      });
      preview.srcdoc = documentCode;
      frame = preview;
      mount.replaceChildren(preview);
    } catch (error) {
      if (id === runNumber) previewStatus.textContent = error.message + ' Try Run code again.';
    }
  }

  window.addEventListener('message', (event) => {
    if (frame && event.source === frame.contentWindow && typeof event.data?.academyError === 'string') {
      frame.dataset.failed = 'true';
      previewStatus.textContent = 'Preview error: ' + event.data.academyError.slice(0, 300);
    }
  });

  trackSelect.addEventListener('change', () => {
    remember();
    state.track = trackSelect.value;
    render();
  });
  editor.addEventListener('input', () => {
    remember();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => persist(true), 350);
  });
  editor.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      run();
    }
  });
  window.addEventListener('pagehide', () => persist());
  byId('run-code').addEventListener('click', run);
  byId('restore-starter').addEventListener('click', () => {
    const lesson = current();
    if (editor.value !== lesson.code && !confirm('Replace this lesson draft with its starter code?')) return;
    delete state.drafts[lesson.id];
    render();
  });
  for (const [id, step] of [['previous-lesson', -1], ['next-lesson', 1]]) {
    byId(id).addEventListener('click', () => {
      const lessons = trackLessons[state.track];
      const target = lessons[lessons.indexOf(current()) + step];
      if (target) showLesson(target.id, true);
    });
  }
  byId('complete-lesson').addEventListener('click', () => {
    const lesson = current();
    state.completed = state.completed.includes(lesson.id)
      ? state.completed.filter((id) => id !== lesson.id)
      : [...state.completed, lesson.id];
    renderNavigation(lesson);
    renderProgress(lesson);
    persist();
  });
  byId('reset-course').addEventListener('click', () => {
    if (!confirm('Reset all academy drafts and lesson progress on this device?')) return;
    state = fresh();
    try { legacyKeys.forEach((key) => localStorage.removeItem(key)); } catch {}
    render();
  });
  byId('read-lesson').addEventListener('click', () => {
    const speech = window.speechSynthesis;
    const voice = speech?.getVoices().find((item) => item.localService && item.lang.startsWith('en'));
    if (!voice) {
      saveStatus.textContent = 'An on-device English reading voice is unavailable in this browser.';
      return;
    }
    const lesson = current();
    const utterance = new SpeechSynthesisUtterance([lesson.title, lesson.concept, ...lesson.tasks, lesson.check].join('. '));
    utterance.voice = voice;
    speech.cancel();
    speech.speak(utterance);
  });
  render();
})();
