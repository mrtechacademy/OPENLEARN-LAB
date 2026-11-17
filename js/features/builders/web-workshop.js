(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const css =
    'body{margin:0;font-family:system-ui,sans-serif;color:#17243c;background:#f5f8fc;line-height:1.7}main{max-width:960px;margin:auto;padding:48px 24px}h1{font-size:clamp(36px,7vw,68px);line-height:1.1}section,article{padding:24px;background:white;border-radius:18px;margin:20px 0}a{color:#0f766e}button{background:#0f766e;color:white;border:0;padding:12px 20px;border-radius:10px;font:inherit}';
  const samples = [
    [
      'Portfolio',
      'Share your skills and projects.',
      '<p>MY CREATIVE SPACE</p><h1>Hello, I make things.</h1><p>Welcome to my collection of ideas, experiments and discoveries.</p><section><h2>My work</h2><article><h3>Project one</h3><p>Tell the story of something you created.</p></article></section>',
    ],
    [
      'Learning club',
      'A welcoming page for your community.',
      '<p>LEARN TOGETHER</p><h1>Curiosity belongs to everyone.</h1><p>Join our friendly learning club, where every question is welcome.</p><section><h2>What we do</h2><p>Read books, build projects and share new ideas.</p></section><section><h2>Next gathering</h2><p>Add your meeting details here.</p></section>',
    ],
    [
      'Small business',
      'Introduce a service or local business.',
      '<p>MADE WITH CARE</p><h1>Good things, close to home.</h1><p>We help our community with thoughtful products and friendly service.</p><section><h2>Our services</h2><p>Describe what you offer and how it helps.</p></section><section><h2>Get in touch</h2><p>Add your preferred contact details here.</p></section>',
    ],
    [
      'Game showcase',
      'Present a game you have built.',
      '<p>PLAY. EXPLORE. DISCOVER.</p><h1>Your next adventure starts here.</h1><p>A game made with imagination.</p><section><h2>How to play</h2><p>Describe the controls, the goal and your favorite features.</p></section><section><h2>Behind the scenes</h2><p>Share sketches and what you learned while building.</p></section>',
    ],
  ];
  const area = document.createElement('section');
  area.className = 'workshop';
  area.setAttribute('aria-label', 'Website templates, builder tools and AI');
  area.innerHTML =
    '<h2>Make your idea real</h2><p>1. Choose a template · 2. Make it yours · 3. Preview and download</p><div class="template-gallery" id="template-gallery"></div><div class="workshop-tools"><section><h3>Builder tools</h3><label for="design-heading">Main heading</label><input id="design-heading" placeholder="Give your website a title"><label for="design-color">Accent color</label><input id="design-color" type="color" value="#0f766e"><div class="workshop-actions"><button id="apply-design" type="button">Apply heading & color</button><button id="add-section" type="button">+ Add a section</button></div></section><section><h3>AI coding assistant</h3><p id="workshop-ai-state" role="status">Checking AI availability…</p><label for="design-question">What would you like help with?</label><textarea id="design-question" placeholder="Example: Help me add a navigation menu" rows="3"></textarea><label class="share-code"><input id="share-project" type="checkbox"> Include my current HTML, CSS and JavaScript</label><p class="workshop-note">The assistant opens in the learning site. If cloud AI is connected, prompts and included code are sent to the AI provider when you send the message.</p><button id="open-design-ai" type="button">Open AI assistant →</button></section></div><p id="workshop-status" role="status" aria-live="polite"></p>';
  const main = document.querySelector('main');
  main.prepend(area);
  const notify = (t) => ($('workshop-status').textContent = t);
  const run = () => $('run').click();
  const change = (id, value) => {
    $(id).value = value;
    $(id).dispatchEvent(new Event('input', { bubbles: true }));
  };
  samples.forEach(([name, desc, html]) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'template-choice';
    const title = document.createElement('strong');
    title.textContent = name;
    const detail = document.createElement('span');
    detail.textContent = desc;
    card.append(title, detail);
    card.onclick = () => {
      if (
        !confirm(
          'Replace the code in this editor with the ' +
            name +
            ' template? Save your current work first if you want to keep it.',
        )
      )
        return;
      change('html', '<main>' + html + '</main>');
      change('css', css);
      change('js', '');
      run();
      notify(name + ' template loaded. Edit it below or use the builder tools.');
    };
    $('template-gallery').append(card);
  });
  $('apply-design').onclick = () => {
    const doc = new DOMParser().parseFromString($('html').value, 'text/html');
    const heading = $('design-heading').value.trim();
    if (heading) {
      let h = doc.querySelector('h1');
      if (!h) {
        h = doc.createElement('h1');
        doc.body.prepend(h);
      }
      h.textContent = heading;
      change('html', doc.body.innerHTML);
    }
    const color = $('design-color').value;
    change(
      'css',
      $('css').value +
        '\n/* Builder accent */\na{color:' +
        color +
        '}button{background:' +
        color +
        ';color:white}',
    );
    run();
    notify('Design updated. Save locally to keep your changes.');
  };
  $('add-section').onclick = () => {
    change(
      'html',
      $('html').value + '\n<section><h2>A new idea</h2><p>Write your story here.</p></section>',
    );
    run();
    notify('Section added. Edit its heading and text in the HTML editor.');
  };
  $('open-design-ai').onclick = () => {
    try {
      const q = $('design-question').value.trim() || 'Help me improve my website step by step.';
      const context = $('share-project').checked
        ? 'HTML:\n' +
          $('html').value +
          '\nCSS:\n' +
          $('css').value +
          '\nJavaScript:\n' +
          $('js').value
        : '';
      sessionStorage.setItem(
        'olab-web-ai-request',
        JSON.stringify({ question: q, code: context.slice(0, 60000) }),
      );
      location.href = 'index.html?web-assistant=1';
    } catch (e) {
      notify('Could not open the assistant. Your browser storage may be unavailable.');
    }
  };
  fetch('/api/health')
    .then((r) => {
      if (!r.ok) throw Error();
      return r.json();
    })
    .then((h) => {
      $('workshop-ai-state').textContent = h.ai
        ? 'Cloud AI is available to signed-in learners.'
        : 'Cloud AI is not configured. The assistant offers built-in learning help; advanced code generation needs a connected AI service.';
    })
    .catch(() => {
      $('workshop-ai-state').textContent =
        'AI server unavailable. You can still use templates and builder tools.';
    });
})();
