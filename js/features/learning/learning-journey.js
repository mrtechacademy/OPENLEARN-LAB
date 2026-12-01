/* My Learning connects existing lessons, quizzes, builders, and account services. */
const Journey = (() => {
  const tabs = {
    dashboard: 'Dashboard',
    paths: 'Learning paths',
    projects: 'Guided projects',
    review: 'Review',
    portfolio: 'Portfolio',
    assignments: 'Assignments',
    badges: 'Badges',
    offline: 'Offline packs',
    tour: 'Read along',
    cloud: 'Save & sync',
  };
  let current = 'dashboard',
    projectId = null,
    review = null,
    answered = false,
    tourId = 0;
  const M = LearningModel,
    esc = escHtml;
  const root = document.createElement('section');
  root.id = 'screen-learning';
  root.className = 'hidden';
  document.getElementById('screen-library').after(root);
  SCREENS.learning = root.id;
  if (typeof NAV_FOR !== 'undefined') NAV_FOR.learning = 'learning';
  const button = (text, action, value = '', primary = false) =>
    `<button type="button" data-journey="${action}" data-value="${esc(value)}"${primary ? ' class="journey-primary"' : ''}>${esc(text)}</button>`;
  const subjectOptions = (selected) =>
    TOPIC_KEYS.map(
      (k) => `<option value="${k}"${k === selected ? ' selected' : ''}>${esc(LIB[k].n)}</option>`,
    ).join('');
  const card = (title, body) =>
    `<section class="journey-card"><h2>${esc(title)}</h2>${body}</section>`;
  const meta = () => M.data(store);
  const status = (text) => {
    const element = document.getElementById('journey-status');
    if (element) element.textContent = text;
  };
  function persist() {
    save();
    homeSummary();
  }
  function open(tab = 'dashboard') {
    current = Object.hasOwn(tabs, tab) ? tab : 'dashboard';
    showScreen('learning');
    render();
  }
  function progress(key) {
    const units = M.path(LIB, key),
      all = units.flatMap((u) => u.lessons);
    return {
      units,
      all,
      done: all.filter((l) => store.learned[l.id]).length,
      next: all.find((l) => !store.learned[l.id]) || all[0],
    };
  }
  function dashboard() {
    const j = meta(),
      m = M.metrics(store, LIB),
      p = progress(Object.hasOwn(LIB, j.favorite) ? j.favorite : 'science');
    const recent = store.read?.last;
    const next =
      recent && LIB[recent.topic]?.L?.[recent.idx]
        ? { k: recent.topic, i: recent.idx, title: LIB[recent.topic].L[recent.idx].t }
        : {
            k: j.favorite,
            i: p.next?.index || 0,
            title: p.next?.title || 'Choose your first lesson',
          };
    const due = M.due(store).length,
      earned = M.badges(store, LIB, GUIDED_PROJECTS).filter((b) => b.earned).length;
    const assignments = (j.assignments || []).filter(
      (a) => !a.archived && !store.learned[a.lesson],
    ).length;
    return `<div class="journey-grid">${card('Today’s small goal', `<p class="journey-number">${m.today} / ${j.goal}</p><p class="journey-muted">Lessons completed today</p><progress max="${j.goal}" value="${Math.min(m.today, j.goal)}" aria-label="Daily lesson goal"></progress><label>Daily goal<select id="journey-goal">${[1, 2, 3, 5, 10].map((n) => `<option value="${n}"${n === j.goal ? ' selected' : ''}>${n} lesson${n === 1 ? '' : 's'}</option>`).join('')}</select></label>`)}
      ${card('Pick up your learning', `<p>${esc(next.title)}</p><p class="journey-muted">${esc(LIB[next.k]?.n || 'Science')}</p>${button(recent ? 'Continue reading' : 'Start learning', 'lesson', `${next.k}:${next.i}`, true)}`)}
      ${card('Your progress', `<p class="journey-number">${m.total.toLocaleString()}</p><p class="journey-muted">Lessons completed · ${earned} badges earned</p><p>${due} review question${due === 1 ? '' : 's'} ready · ${assignments} assignment${assignments === 1 ? '' : 's'} to finish</p>${button('Practise missed questions', 'tab', 'review')}`)}</div>
      <div class="journey-grid two journey-section">${card('Make something yours', `<p>Follow a guided website, game, or Arduino project. Keep your finished builds together.</p><div class="journey-actions">${button('Choose a project', 'tab', 'projects', true)}${button('View portfolio', 'tab', 'portfolio')}</div>`)}
      ${card('Your next steps', `<p>Choose a path, finish one small activity, then check what you learned.</p><div class="journey-actions">${button('Explore paths', 'tab', 'paths')}${button('Assignments', 'tab', 'assignments')}${button('Save & sync', 'tab', 'cloud')}</div><p class="journey-muted">${esc(window.LearningCloud?.message || 'Progress is saved on this device.')}</p>`)}</div>`;
  }
  function paths() {
    const j = meta(),
      k = Object.hasOwn(LIB, j.favorite) ? j.favorite : 'science',
      p = progress(k);
    return card(
      'Choose your learning path',
      `<p>Start with the first unit. Move at your own pace and revisit any lesson.</p><label>Subject<select id="journey-path">${subjectOptions(k)}</select></label><p>${p.done} of ${p.all.length} path lessons completed</p><progress value="${p.done}" max="${p.all.length}" aria-label="Path progress"></progress>
      <div class="journey-actions">${button(p.done ? 'Continue path' : 'Start path', 'lesson', `${k}:${p.next?.index || 0}`, true)}${button('Open the subject', 'topic', k)}</div>
      ${p.units
        .map((u) => {
          const done = u.lessons.filter((l) => store.learned[l.id]).length;
          return `<div class="journey-unit"><div><p class="journey-kicker">${esc(u.stage)}</p><h3>${esc(u.title)}</h3><p class="journey-muted">${done} of ${u.lessons.length} lessons completed</p></div>${button('Open unit', 'lesson', `${k}:${u.lessons.find((l) => !store.learned[l.id])?.index ?? u.lessons[0].index}`)}<progress max="${u.lessons.length}" value="${done}" aria-label="${esc(u.title)} progress"></progress></div>`;
        })
        .join('')}`,
    );
  }
  function projects() {
    const j = meta();
    const project = GUIDED_PROJECTS.find((p) => p.id === projectId);
    if (!project)
      return `<div class="journey-grid">${GUIDED_PROJECTS.map((p) => card(p.title, `<p>${esc(p.description)}</p><p class="journey-muted">${(j.projects[p.id]?.steps || []).filter(Boolean).length} of ${p.steps.length} steps checked${j.projects[p.id]?.completed ? ' · Finished' : ''}</p>${button(j.projects[p.id] ? 'Continue project' : 'Start project', 'project', p.id, true)}`)).join('')}</div>`;
    const draft = (j.projects[project.id] ||= {
      steps: [],
      code: project.code,
      reflection: '',
      updated: Date.now(),
    });
    return `${button('All guided projects', 'project', '')}<div class="journey-grid two journey-section">${card(project.title, `<p>${esc(project.description)}</p><p class="journey-note">Check a step after trying it. Completion is your own learning record.</p><div class="journey-steps">${project.steps.map(([title, text], i) => `<details${!draft.steps[i] ? ' open' : ''}><summary>${esc(title)}</summary><p>${esc(text)}</p><label><input type="checkbox" data-project-step="${i}"${draft.steps[i] ? ' checked' : ''}>I tried this step</label></details>`).join('')}</div><div class="journey-actions">${button('Open the subject', 'topic', project.topic)}${project.tool === 'circuit' ? button('Open Circuit Lab', 'circuit') : `<a class="journey-link" href="${project.tool}" target="_blank" rel="noopener">Open builder</a>`}</div>`)}
      ${card('Your working draft', `<label for="journey-project-code">${project.type === 'Circuit' ? 'UNO R3 sketch' : 'HTML project'}</label><textarea id="journey-project-code" class="journey-code" spellcheck="false">${esc(draft.code)}</textarea><div class="journey-actions">${project.type !== 'Circuit' ? button('Run safe preview', 'preview') : ''}${button('Download draft', 'project-download')}${button('Save draft', 'project-save')}</div><div id="journey-preview"></div><label for="journey-reflection">What did you learn? Write one problem you solved and your next improvement.</label><textarea id="journey-reflection" maxlength="2000">${esc(draft.reflection)}</textarea><div class="journey-actions">${button('Finish & save to portfolio', 'project-finish', '', true)}</div><p class="journey-muted">Check every step and write at least 20 characters about your learning before finishing.</p>`)}</div>`;
  }
  function reviewPage() {
    const due = M.due(store);
    if (!review || !meta().reviews[review.key]) review = due[0] || null;
    if (!review)
      return card(
        'Your review queue is clear',
        `<p>Missed answers from lesson checks, practice, exams, and Quiz Arena appear here. Correct reviews return after a longer break.</p><p class="journey-muted">${Object.keys(meta().reviews).length} questions saved for future practice.</p>${button('Choose a lesson', 'tab', 'paths', true)}`,
      );
    return card(
      'Practise a missed question',
      `<p class="journey-muted">${due.length} question${due.length === 1 ? '' : 's'} ready · ${esc(LIB[review.k]?.n || 'Mixed subjects')}</p><h3>${esc(review.q)}</h3>${review.opts.map((o, i) => `<button class="journey-review-answer" type="button" data-journey="review-answer" data-value="${i}"${answered ? ' disabled' : ''}>${esc(o)}</button>`).join('')}<div id="journey-review-feedback" role="status"></div><div class="journey-actions">${answered ? button('Next review question', 'review-next', '', true) : ''}${LIB[review.k]?.L?.[review.i] ? button('Read the lesson', 'lesson', `${review.k}:${review.i}`) : ''}</div>`,
    );
  }
  function portfolioItems() {
    try {
      const items = JSON.parse(localStorage.getItem('openlearn_portfolio_v1') || '[]');
      return Array.isArray(items)
        ? items
            .filter((p) => p && typeof p.id === 'string' && typeof p.title === 'string')
            .slice(0, 30)
        : [];
    } catch {
      return [];
    }
  }
  function portfolio() {
    const items = portfolioItems();
    return `<p class="journey-note">Your portfolio is private on this device. Builders have a Save to portfolio button. Download snapshots to keep an extra copy.</p><div class="journey-grid journey-section">${items.map((p) => card(p.title, `<p class="journey-muted">${esc(String(p.type || 'Project'))} · ${esc(new Date(p.updated || p.created).toLocaleDateString())}</p>${p.reflection ? `<p>${esc(p.reflection)}</p>` : ''}<div class="journey-actions">${button('Download snapshot', 'portfolio-download', p.id)}${p.guided ? button('Open project', 'project', p.guided) : ''}${p.archived ? button('Restore', 'portfolio-archive', p.id) : button('Archive', 'portfolio-archive', p.id)}</div>${p.archived ? '<p class="journey-muted">Archived. Your snapshot is still saved.</p>' : ''}`)).join('') || card('Your first project belongs here', `<p>Finish a guided project or save a snapshot from the builder or Coding Academy.</p>${button('Choose a project', 'tab', 'projects', true)}`)}</div>
      <div class="journey-grid two journey-section">${['uno', 'esp32']
        .filter((k) => store.electronicsProjects?.[k])
        .map((k) =>
          card(
            k === 'uno' ? 'Arduino circuit draft' : 'ESP32 circuit draft',
            `<p>${esc(store.electronicsProjects[k].name || 'My circuit')}</p><p class="journey-muted">${store.electronicsProjects[k].parts?.length || 0} parts placed</p><div class="journey-actions">${button('Open Circuit Lab', 'circuit')}${button('Download circuit plan', 'circuit-download', k)}</div>`,
          ),
        )
        .join('')}</div>`;
  }
  function assignments() {
    const list = meta().assignments,
      m = M.metrics(store, LIB);
    return `<p class="journey-note">For parents, teachers, and learners using this device. Share an assignment file for another device; it contains lesson choices, not private notes or account details.</p>
      <div class="journey-grid two journey-section">${card('Assign a small lesson', `<form id="journey-assignment-form"><label>Subject<select id="assignment-subject">${subjectOptions(meta().favorite)}</select></label><label>Lesson<select id="assignment-lesson"></select></label><label>Due date (optional)<input id="assignment-due" type="date"></label><label>A helpful note (optional)<input id="assignment-note" maxlength="200" placeholder="Try the activity and explain your answer."></label><button type="submit" class="journey-primary">Add assignment</button></form>`)}
      ${card('Learning summary', `<p>${m.total} lessons completed.</p><p>${m.answered} knowledge-check answers, ${m.correct} correct.</p><p>${list.filter((a) => store.learned[a.lesson]).length} of ${list.length} assigned lessons completed.</p><div class="journey-actions">${button('Print learning report', 'print')}${button('Export assignments', 'assignments-export')}${button('Import assignments', 'assignments-import')}</div><p class="journey-muted">A completed lesson is marked by the learner. Quiz results help you discuss their understanding.</p>`)}</div>
      <div class="journey-section">${list
        .map((a) => {
          const match = a.lesson.match(/^([a-z0-9]+)-(\d+)$/),
            L = match && LIB[match[1]]?.L?.[+match[2]];
          if (!L) return '';
          return card(
            L.t,
            `<p>${store.learned[a.lesson] ? 'Completed' : 'To do'}${a.due ? ' · Due ' + esc(a.due) : ''}</p>${a.note ? `<p>${esc(a.note)}</p>` : ''}<div class="journey-actions">${button('Open lesson', 'lesson', `${match[1]}:${match[2]}`)}${button(a.archived ? 'Restore assignment' : 'Archive assignment', 'assignment-archive', a.id)}</div>${a.archived ? '<p class="journey-muted">Archived</p>' : ''}`,
          );
        })
        .join('')}</div>`;
  }
  function badges() {
    return `<p>Celebrate what you have completed. These badges are personal learning records.</p><div class="journey-grid journey-section">${M.badges(
      store,
      LIB,
      GUIDED_PROJECTS,
    )
      .map(
        (b) =>
          `<section class="journey-card journey-badge" data-earned="${b.earned}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 3h8v5a4 4 0 0 1-8 0V3Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 12v7m-4 2h8M8 19h8"/></svg><div><h2>${esc(b.title)}</h2><p>${esc(b.description)}</p><p class="journey-muted">${b.earned ? 'Earned' : 'Keep exploring'}</p>${b.earned ? button('Download badge record', 'badge-download', b.id) : ''}</div></section>`,
      )
      .join('')}</div>`;
  }
  function offline() {
    return `<div class="journey-grid two">${card('Take lessons with you', `<p>Download a complete subject as one HTML lesson pack. It opens in your browser without internet and includes text, activities, and code examples.</p><label>Subject<select id="offline-subject">${subjectOptions(meta().favorite)}</select></label>${button('Download offline pack', 'offline-download', '', true)}<p class="journey-muted">AI calls, external videos, and live simulators need their usual connection or setup. Packs do not contain sign-in details or personal notes.</p>`)}
      ${card('Bring back your progress', `<p>Inside your downloaded pack, mark finished lessons and choose Download progress file. Import that file here to add completed lessons to your dashboard.</p>${button('Import offline progress', 'offline-import')}<p class="journey-muted">Import adds valid completed lessons. It keeps your existing progress.</p>`)}</div>`;
  }
  function tour() {
    return card(
      'Read along in English and Bangla',
      `<p>An original OpenLearn audio guide with a visible transcript. The current sentence is highlighted during local narration.</p><label>Guide language<select id="tour-language"><option value="en">English</option><option value="bn">বাংলা · Bangla</option></select></label><div class="journey-actions">${button('Play guide', 'tour-play', '', true)}${button('Stop guide', 'tour-stop')}${button('Download transcript', 'tour-download')}</div><ol id="tour-transcript" class="journey-transcript">${LEARNING_TOUR.map((p) => `<li>${esc(p.en)}</li>`).join('')}</ol><p class="journey-muted">Audio uses an available on-device voice. If a voice is unavailable, read the full transcript. For creator videos, captions and languages depend on the original creator’s player.</p><div class="journey-actions"><a class="journey-link" href="voice-diagnostics.html">Check your microphone</a>${button('Open Call AI', 'call')}</div>`,
    );
  }
  function cloud() {
    return card(
      'Keep your learning safe',
      `<p id="learning-cloud-status" role="status">${esc(window.LearningCloud?.message || 'Checking the private saving service…')}</p><p>Cloud saving includes your lessons, notes, review queue, assignments, guided projects, and portfolio. Voice recordings and chat conversations are excluded.</p><div class="journey-actions">${button('Enable private cloud saving', 'cloud-enable', '', true)}${button('Sync now', 'cloud-sync')}${button('Pause cloud saving', 'cloud-pause')}</div><div id="cloud-conflict" hidden class="journey-note"><p>Another device has a newer save. Choose which copy to use. Your current device copy can be downloaded first.</p>${button('Download this device backup', 'backup')}${button('Load the cloud copy', 'cloud-load')}${button('Save this device copy instead', 'cloud-replace')}</div><h3 class="journey-section">A backup you control</h3><p>Export a file for safekeeping or move it to another device. Backup files may contain your private notes and project code.</p><div class="journey-actions">${button('Download learning backup', 'backup')}${button('Import learning backup', 'backup-import')}</div><p class="journey-muted">Cloud saving uses your signed-in account and stays off until you enable it.</p>`,
    );
  }
  function render() {
    const views = {
      dashboard,
      paths,
      projects,
      review: reviewPage,
      portfolio,
      assignments,
      badges,
      offline,
      tour,
      cloud,
    };
    root.innerHTML = `<div class="journey-shell"><header class="journey-heading"><div><p class="journey-kicker">One small step, every day</p><h1>My Learning</h1><p class="journey-muted">Your lessons, projects, and next discovery.</p></div><div class="journey-actions">${button('Back to library', 'library')}</div></header>
      <nav class="journey-tabs" aria-label="My Learning sections">${Object.entries(tabs)
        .map(
          ([key, label]) =>
            `<button type="button" data-journey="tab" data-value="${key}"${key === current ? ' aria-current="page"' : ''}>${label}</button>`,
        )
        .join(
          '',
        )}</nav><div id="journey-content">${views[current]()}</div><p id="journey-status" class="journey-status" role="status" aria-live="polite"></p><input id="journey-file" type="file" accept=".json,application/json" hidden></div>`;
    if (current === 'assignments') assignmentLessons();
    if (current === 'cloud') window.LearningCloud?.paint();
  }
  function assignmentLessons() {
    const k = document.getElementById('assignment-subject').value;
    document.getElementById('assignment-lesson').innerHTML = LIB[k].L.map(
      (l, i) => `<option value="${k}-${i}">${i + 1}. ${esc(l.t)}</option>`,
    ).join('');
  }
  function saveDraft() {
    const p = GUIDED_PROJECTS.find((p) => p.id === projectId),
      draft = meta().projects[projectId];
    if (!p || !draft) return;
    draft.code = document.getElementById('journey-project-code').value.slice(0, 100000);
    draft.reflection = document.getElementById('journey-reflection').value.slice(0, 2000);
    draft.updated = Date.now();
    persist();
  }
  function readFile(kind) {
    const input = document.getElementById('journey-file');
    input.value = '';
    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      if (file.size > 1500000) {
        status('Choose a file smaller than 1.5 MB.');
        return;
      }
      try {
        const value = JSON.parse(await file.text());
        if (kind === 'offline') {
          const count = M.mergePack(store, LIB, value);
          persist();
          render();
          status(`${count} completed lesson${count === 1 ? '' : 's'} added.`);
        }
        if (kind === 'assignments') {
          if (
            value.format !== 'openlearn-assignments' ||
            value.version !== 1 ||
            !Array.isArray(value.items)
          )
            throw Error('Choose an OpenLearn assignment file.');
          let count = 0;
          for (const a of value.items.slice(0, 50)) {
            const match = String(a.lesson).match(/^([a-z0-9]+)-(\d+)$/);
            if (!match || !LIB[match[1]]?.L?.[+match[2]]) continue;
            if (meta().assignments.some((x) => x.lesson === a.lesson && !x.archived)) continue;
            meta().assignments.push({
              id: crypto.randomUUID(),
              lesson: a.lesson,
              due: /^\d{4}-\d{2}-\d{2}$/.test(a.due) ? a.due : '',
              note: String(a.note || '').slice(0, 200),
              created: Date.now(),
            });
            count++;
          }
          persist();
          render();
          status(`${count} assignment${count === 1 ? '' : 's'} added.`);
        }
        if (kind === 'backup') await LearningCloud.importBackup(value);
      } catch (error) {
        status(error.message || 'This file could not be imported.');
      }
    };
    input.click();
  }
  function transcript() {
    const language = document.getElementById('tour-language').value;
    const host = document.getElementById('tour-transcript');
    host.lang = language;
    host.innerHTML = LEARNING_TOUR.map((p) => `<li>${esc(p[language])}</li>`).join('');
    return language;
  }
  function stopTour() {
    tourId++;
    if (typeof LocalSpeech !== 'undefined') LocalSpeech.cancel();
  }
  function playTour() {
    stopTour();
    const language = transcript(),
      token = tourId;
    let i = 0;
    const next = () => {
      if (token !== tourId || current !== 'tour' || root.classList.contains('hidden')) return;
      document
        .querySelectorAll('#tour-transcript li')
        .forEach((line, index) => line.setAttribute('aria-current', String(index === i)));
      if (i >= LEARNING_TOUR.length) {
        status('Guide finished.');
        return;
      }
      const text = LEARNING_TOUR[i++][language];
      status(`Reading sentence ${i} of ${LEARNING_TOUR.length}.`);
      LocalSpeech.speak(text, language === 'bn' ? 'bn-BD' : 'en-US', next, (message) =>
        status(message + ' The transcript is available below.'),
      );
    };
    Promise.resolve(LocalSpeech.unlock())
      .then(next)
      .catch(() => status('Audio could not start. The full transcript is available below.'));
  }
  async function act(action, value) {
    if (action === 'tab') {
      stopTour();
      current = Object.hasOwn(tabs, value) ? value : 'dashboard';
      review = null;
      answered = false;
      render();
      return;
    }
    if (action === 'library') {
      showScreen('library');
      return;
    }
    if (action === 'lesson') {
      const [k, i] = value.split(':');
      if (LIB[k]?.L?.[+i]) openLesson(k, +i);
      return;
    }
    if (action === 'topic') {
      if (LIB[value]) openTopic(value);
      return;
    }
    if (action === 'circuit') {
      showScreen('circuit');
      return;
    }
    if (action === 'call') {
      openAICall();
      return;
    }
    if (action === 'project') {
      projectId = value;
      current = 'projects';
      render();
      return;
    }
    if (action === 'project-save') {
      saveDraft();
      status('Draft saved on this device.');
      return;
    }
    if (action === 'preview') {
      saveDraft();
      const frame = document.createElement('iframe');
      frame.title = 'Guided project preview';
      frame.setAttribute('sandbox', 'allow-scripts');
      frame.srcdoc =
        `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'">` +
        meta().projects[projectId].code;
      document.getElementById('journey-preview').replaceChildren(frame);
      return;
    }
    if (action === 'project-download') {
      saveDraft();
      const p = GUIDED_PROJECTS.find((p) => p.id === projectId);
      OfflinePacks.download(
        projectId + (p.type === 'Circuit' ? '.ino' : '.html'),
        meta().projects[projectId].code,
      );
      return;
    }
    if (action === 'project-finish') {
      saveDraft();
      const p = GUIDED_PROJECTS.find((p) => p.id === projectId),
        d = meta().projects[projectId];
      if (
        d.steps.filter(Boolean).length !== p.steps.length ||
        d.reflection.trim().length < 20 ||
        d.code.trim().length < 20
      ) {
        status(
          'Try every step, keep a working draft, and write at least 20 characters about what you learned.',
        );
        return;
      }
      d.completed = Date.now();
      const items = portfolioItems(),
        snapshot = {
          id: 'guided-' + p.id,
          guided: p.id,
          title: p.title,
          type: p.type,
          content: { code: d.code },
          reflection: d.reflection,
          created: d.completed,
          updated: Date.now(),
        };
      const next = [snapshot, ...items.filter((x) => x.id !== snapshot.id)].slice(0, 30);
      try {
        localStorage.setItem('openlearn_portfolio_v1', JSON.stringify(next));
      } catch {
        status('Portfolio storage is unavailable. Download your draft before leaving.');
        return;
      }
      persist();
      status('Project finished and saved to your private portfolio.');
      return;
    }
    if (action === 'review-answer') {
      if (answered || !review) return;
      const pick = review.opts[+value];
      if (typeof pick !== 'string') return;
      answered = true;
      const ok = pick === review.ans;
      M.record(store, review, ok);
      persist();
      render();
      document.getElementById('journey-review-feedback').innerHTML =
        `<div class="journey-review-result"><strong>${ok ? 'Correct. Review it again after a break.' : 'Let’s learn from this answer.'}</strong><p>The answer is: ${esc(review.ans)}</p>${review.why ? `<p>${esc(review.why)}</p>` : ''}</div>`;
      return;
    }
    if (action === 'review-next') {
      const previous = review?.key;
      review = M.due(store).find((q) => q.key !== previous) || null;
      answered = false;
      if (!review && M.due(store).length) {
        status('You reviewed every ready question. Come back after a break, or reread the lesson.');
        return;
      }
      render();
      return;
    }
    if (action === 'portfolio-download') {
      const p = portfolioItems().find((x) => x.id === value);
      if (!p) return;
      if (p.content?.html !== undefined) {
        const html = `<!doctype html><html><meta charset="utf-8"><style>${p.content.css || ''}</style>${p.content.html}<script>${String(p.content.js || '').replace(/<\/script/gi, '<\\/script')}<\/script></html>`;
        OfflinePacks.download('my-project.html', html, 'text/html');
      } else
        OfflinePacks.download(
          'my-project' + (p.type === 'Circuit' ? '.ino' : '.txt'),
          String(p.content?.code || ''),
        );
      return;
    }
    if (action === 'portfolio-archive') {
      const items = portfolioItems(),
        p = items.find((x) => x.id === value);
      if (p) {
        p.archived = !p.archived;
        localStorage.setItem('openlearn_portfolio_v1', JSON.stringify(items));
        LearningCloud?.changed();
        render();
      }
      return;
    }
    if (action === 'circuit-download') {
      const p = store.electronicsProjects?.[value];
      if (p)
        OfflinePacks.download('circuit-plan.json', JSON.stringify(p, null, 2), 'application/json');
      return;
    }
    if (action === 'assignments-export') {
      OfflinePacks.download(
        'openlearn-assignments.json',
        JSON.stringify(
          {
            format: 'openlearn-assignments',
            version: 1,
            items: meta()
              .assignments.filter((a) => !a.archived)
              .map(({ lesson, due, note }) => ({ lesson, due, note })),
          },
          null,
          2,
        ),
        'application/json',
      );
      return;
    }
    if (action === 'assignments-import') {
      readFile('assignments');
      return;
    }
    if (action === 'assignment-archive') {
      const a = meta().assignments.find((a) => a.id === value);
      if (a) {
        a.archived = !a.archived;
        persist();
        render();
      }
      return;
    }
    if (action === 'print') {
      window.print();
      return;
    }
    if (action === 'badge-download') {
      const b = M.badges(store, LIB, GUIDED_PROJECTS).find((b) => b.id === value && b.earned);
      if (!b) return;
      OfflinePacks.download(
        'openlearn-badge.html',
        `<!doctype html><meta charset="utf-8"><title>OpenLearn learning record</title><style>body{font:20px/1.7 system-ui;max-width:650px;margin:50px auto;padding:35px;border:3px solid #176452;color:#15332f}h1{font-size:2.5rem}</style><p>OPENLEARN LAB</p><h1>${esc(b.title)}</h1><p>${esc(b.description)}</p><p>Recorded ${esc(new Date().toLocaleDateString())}</p><p>This is a personal learning record, not a formal qualification.</p>`,
        'text/html',
      );
      return;
    }
    if (action === 'offline-download') {
      OfflinePacks.create(document.getElementById('offline-subject').value);
      status('Your offline pack download has started.');
      return;
    }
    if (action === 'offline-import') {
      readFile('offline');
      return;
    }
    if (action === 'tour-play') {
      playTour();
      return;
    }
    if (action === 'tour-stop') {
      stopTour();
      status('Guide stopped.');
      return;
    }
    if (action === 'tour-download') {
      const language = transcript();
      OfflinePacks.download(
        'openlearn-guide-' + language + '.txt',
        LEARNING_TOUR.map((p) => p[language]).join('\n\n'),
      );
      return;
    }
    if (action === 'backup') {
      LearningCloud.backup();
      return;
    }
    if (action === 'backup-import') {
      readFile('backup');
      return;
    }
    if (action.startsWith('cloud-')) {
      await LearningCloud.action(action.slice(6));
      return;
    }
  }
  root.addEventListener('click', (event) => {
    const target = event.target.closest('[data-journey]');
    if (!target) return;
    Promise.resolve(act(target.dataset.journey, target.dataset.value)).catch((error) =>
      status(error.message || 'That action could not finish. Your existing work is still saved.'),
    );
  });
  root.addEventListener('change', (event) => {
    const el = event.target;
    if (el.id === 'journey-goal') {
      meta().goal = Number(el.value);
      persist();
      render();
    }
    if (el.id === 'journey-path') {
      meta().favorite = el.value;
      persist();
      render();
    }
    if (el.id === 'assignment-subject') assignmentLessons();
    if (el.dataset.projectStep !== undefined) {
      const d = meta().projects[projectId];
      d.steps[+el.dataset.projectStep] = el.checked;
      d.updated = Date.now();
      persist();
    }
    if (el.id === 'tour-language') {
      stopTour();
      transcript();
    }
  });
  root.addEventListener('input', (event) => {
    if (['journey-project-code', 'journey-reflection'].includes(event.target.id)) saveDraft();
  });
  root.addEventListener('submit', (event) => {
    if (event.target.id !== 'journey-assignment-form') return;
    event.preventDefault();
    if (meta().assignments.length >= 100) {
      status('You have 100 saved assignments. Export them before creating another set.');
      return;
    }
    meta().assignments.push({
      id: crypto.randomUUID(),
      lesson: document.getElementById('assignment-lesson').value,
      due: document.getElementById('assignment-due').value,
      note: document.getElementById('assignment-note').value.slice(0, 200),
      created: Date.now(),
    });
    persist();
    render();
    status('Assignment added.');
  });
  const previousShow = showScreen;
  showScreen = function (name) {
    if (name !== 'learning') stopTour();
    previousShow.apply(this, arguments);
    if (name === 'learning') render();
  };
  const oldHubRecord = hubRecord;
  hubRecord = function (q, ok) {
    oldHubRecord.apply(this, arguments);
    M.record(store, q, ok);
  };
  const oldAnswer = answerQuiz;
  answerQuiz = function (index) {
    if (quiz && !quiz.locked) {
      const q = quiz.qs[quiz.i];
      M.record(
        store,
        {
          q: q.q,
          k: quiz.key,
          i: -1,
          opts: q.opts.map((o) => o.t),
          ans: q.opts.find((o) => o.ok).t,
        },
        !!q.opts[index]?.ok,
      );
    }
    const result = oldAnswer.apply(this, arguments);
    persist();
    return result;
  };
  const nav = document.createElement('button');
  nav.className = 'navlink';
  nav.type = 'button';
  nav.dataset.nav = 'learning';
  nav.innerHTML = `${moduleIcon('book-open-text')} My Learning`;
  nav.onclick = () => open();
  document.querySelector('#navlinks [data-nav="library"]').after(nav);
  const summary = document.createElement('section');
  summary.className = 'landing-container journey-section';
  summary.id = 'learning-home-summary';
  document.getElementById('welcome-paths').after(summary);
  function homeSummary() {
    const m = M.metrics(store, LIB);
    summary.innerHTML = `<div class="journey-card"><p class="journey-kicker">Your next discovery</p><h2>${m.total ? 'Keep your learning moving.' : 'A small step starts here.'}</h2><p>${m.total} lessons completed · ${M.due(store).length} review questions ready</p><button type="button" class="landing-button landing-button-primary" id="open-learning-dashboard">Open My Learning</button></div>`;
    summary.querySelector('button').onclick = () => open();
  }
  const previousHome = renderHome;
  renderHome = function () {
    previousHome.apply(this, arguments);
    homeSummary();
  };
  homeSummary();
  return { open, render, record: (q, ok) => M.record(store, q, ok), homeSummary };
})();
