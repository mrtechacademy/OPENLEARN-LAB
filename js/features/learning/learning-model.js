/* Pure learning rules. Local dates, stable lesson IDs, and bounded review records. */
const LearningModel = (() => {
  const day = (time = Date.now()) => {
    const d = new Date(time);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const id = (text) => {
    let hash = 2166136261;
    for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    return (hash >>> 0).toString(36);
  };
  function data(store) {
    if (!store.journey || typeof store.journey !== 'object' || Array.isArray(store.journey))
      store.journey = {};
    const j = store.journey;
    j.goal = [1, 2, 3, 5, 10].includes(j.goal) ? j.goal : 2;
    if (!j.projects || typeof j.projects !== 'object' || Array.isArray(j.projects)) j.projects = {};
    if (!j.reviews || typeof j.reviews !== 'object' || Array.isArray(j.reviews)) j.reviews = {};
    if (!Array.isArray(j.assignments)) j.assignments = [];
    if (typeof j.favorite !== 'string') j.favorite = 'science';
    return j;
  }
  function record(store, question, correct, now = Date.now()) {
    if (
      !question ||
      typeof question.q !== 'string' ||
      !Array.isArray(question.opts) ||
      !question.opts.includes(question.ans)
    )
      return;
    const j = data(store),
      key = id(`${question.k || 'mixed'}|${question.q}`),
      old = j.reviews[key];
    if (correct && !old) return;
    const streak = correct ? Math.min(5, (old?.streak || 0) + 1) : 0;
    j.reviews[key] = {
      key,
      k: String(question.k || 'mixed').slice(0, 40),
      i: Number.isInteger(question.i) ? question.i : -1,
      q: question.q.slice(0, 600),
      opts: [
        ...new Set(question.opts.filter((o) => typeof o === 'string').map((o) => o.slice(0, 600))),
      ].slice(0, 6),
      ans: question.ans.slice(0, 600),
      why: String(question.why || '').slice(0, 1000),
      streak,
      misses: (old?.misses || 0) + (correct ? 0 : 1),
      updated: now,
      due: correct ? now + [0, 1, 3, 7, 14, 30][streak] * 86400000 : now,
    };
    const records = Object.values(j.reviews)
      .sort((a, b) => b.updated - a.updated)
      .slice(0, 400);
    j.reviews = Object.fromEntries(records.map((r) => [r.key, r]));
  }
  const due = (store, now = Date.now()) =>
    Object.values(data(store).reviews)
      .filter((q) => q.due <= now && q.opts?.includes(q.ans))
      .sort((a, b) => a.due - b.due);
  function path(library, key) {
    const topic = library[key];
    if (!topic) return [];
    const first = topic.course?.start ?? 0,
      last = topic.course ? first + topic.course.count : topic.L.length;
    const groups = new Map();
    topic.L.forEach((lesson, index) => {
      if (index < first || index >= last) return;
      const name = lesson.u || 'Foundations';
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name).push({ id: `${key}-${index}`, index, title: lesson.t });
    });
    return [...groups].map(([title, lessons], index) => ({
      title,
      lessons,
      stage: index < 2 ? 'Start here' : index < 5 ? 'Build skills' : 'Go further',
    }));
  }
  function metrics(store, library, now = Date.now()) {
    const valid = Object.entries(store.learned || {}).filter(([key, time]) => {
      const match = key.match(/^([a-z0-9]+)-(\d+)$/);
      return match && library[match[1]]?.L?.[Number(match[2])] && Number.isFinite(time) && time > 0;
    });
    return {
      total: valid.length,
      today: valid.filter(([, time]) => day(time) === day(now)).length,
      answered: store.hubStats?.answered || 0,
      correct: store.hubStats?.correct || 0,
    };
  }
  function badges(store, library, projects) {
    const m = metrics(store, library),
      done = Object.values(data(store).projects).filter((p) => p.completed).length;
    return [
      {
        id: 'first',
        title: 'First discovery',
        description: 'Complete your first lesson.',
        earned: m.total >= 1,
      },
      {
        id: 'ten',
        title: 'Growing explorer',
        description: 'Complete 10 lessons.',
        earned: m.total >= 10,
      },
      {
        id: 'fifty',
        title: 'Curious mind',
        description: 'Complete 50 lessons.',
        earned: m.total >= 50,
      },
      {
        id: 'quiz',
        title: 'Knowledge builder',
        description: 'Answer 10 knowledge checks correctly.',
        earned: m.correct >= 10,
      },
      {
        id: 'maker',
        title: 'Project maker',
        description: 'Finish a guided project and its reflection.',
        earned: done >= 1,
      },
      {
        id: 'three-builds',
        title: 'Creative builder',
        description: `Finish all ${projects.length} guided projects.`,
        earned: done >= projects.length,
      },
      {
        id: 'path',
        title: 'Course finisher',
        description: 'Complete every lesson in a learning path.',
        earned: Object.keys(library).some((k) =>
          path(library, k).every((u) => u.lessons.every((l) => store.learned?.[l.id])),
        ),
      },
    ];
  }
  function mergePack(store, library, pack) {
    if (
      pack?.format !== 'openlearn-offline-progress' ||
      pack.version !== 1 ||
      !pack.learned ||
      Array.isArray(pack.learned)
    )
      throw Error('Choose an OpenLearn offline progress file.');
    let count = 0;
    for (const [key, time] of Object.entries(pack.learned).slice(0, 10000)) {
      const match = key.match(/^([a-z0-9]+)-(\d+)$/);
      if (
        !match ||
        !library[match[1]]?.L?.[Number(match[2])] ||
        !Number.isFinite(time) ||
        time <= 0 ||
        time > Date.now() + 86400000
      )
        continue;
      if (!store.learned[key]) {
        store.learned[key] = time;
        count++;
      }
    }
    return count;
  }
  return { day, id, data, record, due, path, metrics, badges, mergePack };
})();
