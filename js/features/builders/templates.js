'use strict';
(() => {
  const requestedMode = new URLSearchParams(location.search).get('mode');
  const mode = ['app', 'web', 'game'].includes(requestedMode) ? requestedMode : 'app';
  const $ = (id) => document.getElementById(id);
  const base =
    'body{font-family:system-ui,sans-serif;margin:0;padding:32px;background:#ecfdf5;color:#0f172a}main{max-width:700px;margin:auto}button{background:#047857;color:white;border:0;border-radius:10px;padding:12px 20px;font:inherit;cursor:pointer}input{padding:12px;font:inherit;border:1px solid #94a3b8;border-radius:8px}';
  const templates = {
    app: [
      {
        name: 'To-do app',
        html: '<main><h1>My daily goals</h1><p>Add a goal, then tap it when you finish.</p><form id="form"><input id="task" aria-label="New goal" placeholder="What will you learn?" required maxlength="200"> <button>Add goal</button></form><ul id="list"></ul></main>',
        css: base + 'li{padding:12px;cursor:pointer}.done{text-decoration:line-through;opacity:.5}',
        js: 'document.getElementById("form").onsubmit = event => {\n  event.preventDefault();\n  const input = document.getElementById("task");\n  if (!input.value.trim()) return;\n  const item = document.createElement("li");\n  const button = document.createElement("button");\n  button.textContent = input.value.trim();\n  button.onclick = () => button.classList.toggle("done");\n  item.append(button);\n  document.getElementById("list").append(item);\n  input.value = "";\n};',
      },
      {
        name: 'Clicker game',
        html: '<main><h1>Star collector</h1><p>Collect as many stars as you can in 10 seconds.</p><h2 id="score">Stars: 0</h2><p id="time">Ready?</p><button id="start">Start game</button> <button id="star" disabled>⭐ Collect</button></main>',
        css: base + '#star{font-size:24px;background:#7c3aed}button:disabled{opacity:.4}',
        js: 'let score = 0, timer;\nconst star = document.getElementById("star");\ndocument.getElementById("start").onclick = () => {\n clearInterval(timer); score = 0; let seconds = 10;\n document.getElementById("score").textContent = "Stars: 0";\n document.getElementById("time").textContent = seconds + " seconds left";\n star.disabled = false;\n timer = setInterval(() => {\n  seconds--; document.getElementById("time").textContent = seconds + " seconds left";\n  if (!seconds) { clearInterval(timer); star.disabled = true; document.getElementById("time").textContent = "Finished! Play again?"; }\n }, 1000);\n};\nstar.onclick = () => { document.getElementById("score").textContent = "Stars: " + (++score); };',
      },
    ],
    game: [
      {
        name: 'Star Catcher',
        html: '<main><h1>Star Catcher</h1><p>Tap the button and reach 20 stars.</p><h2 id="score">Stars: 0</h2><button id="star">Catch a star ⭐</button><p id="message" aria-live="polite"></p></main>',
        css:
          base +
          'body{background:#eef2ff}main{text-align:center;padding:48px 16px}h1{color:#4338ca}#star{background:#7c3aed;font-size:20px}#message{font-weight:700;color:#047857}',
        js: 'let score=0;document.getElementById("star").onclick=()=>{if(score>=20)return;score++;document.getElementById("score").textContent="Stars: "+score;if(score===20)document.getElementById("message").textContent="You win! Play again by refreshing the preview.";};',
      },
      {
        name: 'Quick Quiz',
        html: '<main><h1>Quick Quiz</h1><p id="question"></p><div id="answers"></div><p id="score" aria-live="polite">Score: 0</p><button id="next">Restart quiz</button></main>',
        css:
          base +
          'body{background:#fff7ed}main{text-align:center;padding:40px 16px}#answers{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}#answers button{background:#ea580c}',
        js: 'const questions=[{q:"Which planet is known as the Red Planet?",a:["Venus","Mars","Jupiter"],c:1},{q:"How many sides has a hexagon?",a:["Five","Six","Eight"],c:1},{q:"Which ocean is the largest?",a:["Pacific","Atlantic","Indian"],c:0}];let n=0,score=0;function showQuestion(){if(n>=questions.length){document.getElementById("question").textContent="Quiz finished!";document.getElementById("answers").innerHTML="";document.getElementById("next").textContent="Play again";document.getElementById("score").textContent="Final score: "+score+" / "+questions.length;return}const x=questions[n];document.getElementById("question").textContent=x.q;document.getElementById("answers").innerHTML=x.a.map((a,i)=>"<button data-i=\""+i+"\">"+a+"</button>").join("");document.getElementById("score").textContent="Score: "+score+" / "+questions.length}document.getElementById("next").onclick=()=>{n=0;score=0;showQuestion()};document.getElementById("answers").onclick=e=>{const b=e.target.closest("button[data-i]");if(!b)return;if(Number(b.dataset.i)===questions[n].c)score++;n++;showQuestion()};showQuestion();',
      },
    ],
    web: [
      {
        name: 'Personal portfolio',
        html: '<main><p>HELLO, I AM</p><h1>A curious creator.</h1><p>I build games, websites and things that help people learn.</p><a href="#projects">See my projects ↓</a><section id="projects"><h2>My projects</h2><article><h3>My first website</h3><p>A little idea turned into something real.</p></article><article><h3>My game</h3><p>Play, explore and discover.</p></article></section><footer>Made by me · 2026</footer></main>',
        css:
          base +
          'h1{font-size:clamp(36px,8vw,72px);line-height:1.05}a{color:#047857}section{margin:60px 0}article{padding:20px;background:white;border-radius:16px;margin:14px 0}footer{color:#64748b}',
        js: '',
      },
      {
        name: 'Product landing page',
        html: '<main><p>SMALL IDEAS. BIG POSSIBILITIES.</p><h1>Make something wonderful.</h1><p>A space for your next great project.</p><button id="learn">Tell me more</button><section id="details" hidden><h2>Built for curious minds</h2><p>Simple to start. Fun to explore. Yours to create.</p></section></main>',
        css:
          base +
          'body{background:#eff6ff}main{padding-top:60px}h1{font-size:56px;line-height:1.1}section{background:white;padding:24px;border-radius:16px;margin-top:24px}',
        js: 'document.getElementById("learn").onclick = () => { document.getElementById("details").hidden = false; };',
      },
    ],
  };
  const key = 'olab-builder-v1-' + mode;
  let dirty = false;
  const labels = {
    app: ['smartphone', 'App Builder'],
    web: ['panel-top', 'Web Builder'],
    game: ['gamepad-2', 'Game Builder'],
  };
  const [icon, title] = labels[mode];
  $('title').innerHTML = `${moduleIcon(icon, 'md')} ${title}`;
  document.title = title + ' · OPENLEARN LAB';
  $(mode + '-link').setAttribute('aria-current', 'page');
  $('builder-back').href =
    mode === 'web'
      ? 'index.html?topic=webdev'
      : mode === 'game'
        ? 'index.html?topic=gamedev'
        : 'index.html';
  $('builder-back').textContent =
    '← Back to ' +
    (mode === 'web'
      ? 'Web Development'
      : mode === 'game'
        ? 'Game Development'
        : 'Learning Library');
  if (mode === 'game') {
    $('game-ai').hidden = false;
    $('builder-tip').textContent =
      'Choose a starter, change the code, and run your game. Ask Vilox for ideas or code feedback, then copy changes back here.';
  }
  templates[mode].forEach((t, i) => {
    const o = document.createElement('option');
    o.value = i;
    o.textContent = t.name;
    $('template').append(o);
  });
  function notice(message) {
    $('status').textContent = message;
  }
  function code() {
    return { html: $('html').value, css: $('css').value, js: $('js').value };
  }
  function documentCode() {
    const c = code();
    return (
      '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My project</title><style>' +
      c.css.replace(/<\/style/gi, (tag) => '<\\/' + tag.slice(2)) +
      '</style></head><body>' +
      c.html +
      '<script>' +
      c.js.replace(/<\/script/gi, (tag) => '<\\/' + tag.slice(2)) +
      '<\/script></body></html>'
    );
  }
  function run() {
    $('preview').srcdoc = documentCode();
    notice('Preview updated. Try your project on the right.');
  }
  function setCode(c) {
    ['html', 'css', 'js'].forEach((id) => ($(id).value = c[id]));
    run();
  }
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(code()));
      dirty = false;
      notice('Saved in this browser.');
    } catch (e) {
      notice('Browser storage is unavailable. Download HTML to keep your work.');
    }
  }
  $('run').onclick = run;
  $('save').onclick = save;
  $('load').onclick = () => {
    if (dirty && !confirm('Replace your unsaved code with this starter?')) return;
    setCode(templates[mode][Number($('template').value)]);
    dirty = true;
    notice('Starter loaded. Save locally when you are ready.');
  };
  $('size').onclick = () => {
    const phone = $('preview-wrap').classList.toggle('phone');
    $('size').setAttribute('aria-pressed', String(phone));
    $('size').textContent = phone ? 'Desktop preview' : 'Phone preview';
  };
  $('download').onclick = () => {
    const url = URL.createObjectURL(new Blob([documentCode()], { type: 'text/html' }));
    const a = document.createElement('a');
    a.href = url;
    a.download =
      mode === 'web' ? 'my-website.html' : mode === 'game' ? 'my-game.html' : 'my-app.html';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notice('HTML download started. Open the file in a browser to run your project.');
  };
  if (mode === 'game')
    $('game-ai').onclick = () => {
      try {
        const project = code();
        localStorage.setItem(key, JSON.stringify(project));
        localStorage.setItem('olab_game_builder_ai_context', JSON.stringify(project));
        dirty = false;
        location.href = 'index.html?topic=gamedev&gamebuilder=help';
      } catch (e) {
        notice(
          'Could not save this game for AI help. Copy your code, then open Vilox from the learning library.',
        );
      }
    };
  ['html', 'css', 'js'].forEach((id) =>
    $(id).addEventListener('input', () => {
      dirty = true;
      notice('Unsaved changes · Run preview to see your edits.');
    }),
  );
  window.addEventListener('beforeunload', (e) => {
    if (dirty) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch (e) {}
  if (saved && ['html', 'css', 'js'].every((id) => typeof saved[id] === 'string')) {
    setCode(saved);
    notice('Restored your saved project from this browser.');
  } else {
    setCode(templates[mode][0]);
  }
})();
