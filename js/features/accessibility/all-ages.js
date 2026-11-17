(() => {
  'use strict';
  const root = document.documentElement;
  const storageKey = 'olab-reading-size';
  let saved = 'standard';
  try {
    saved = localStorage.getItem(storageKey) || 'standard';
  } catch {}

  const settings = document.getElementById('reading-settings');
  const trigger = document.getElementById('reading-settings-toggle');
  const panel = document.getElementById('reading-settings-panel');
  const options = [
    ['standard', 'Standard'],
    ['large', 'Large'],
    ['largest', 'Extra large'],
  ];
  const themeKey = 'olab-display-theme';
  const colorScheme = matchMedia('(prefers-color-scheme: dark)');
  const theme = document.getElementById('reading-settings-theme');
  const spacing = document.getElementById('reading-settings-spacing');
  const motion = document.getElementById('reading-settings-motion');
  const reset = document.getElementById('reading-settings-reset');

  function preference(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch {
      return fallback;
    }
  }
  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  }
  function applyDisplay() {
    root.dataset.displayTheme =
      theme.value === 'system' ? (colorScheme.matches ? 'dark' : 'light') : theme.value;
    root.toggleAttribute('data-reading-spacing', spacing.checked);
    root.toggleAttribute('data-reduce-motion', motion.checked);
  }
  function choose(size, persist) {
    if (!options.some((o) => o[0] === size)) size = 'standard';
    if (size === 'standard') delete root.dataset.readingSize;
    else root.dataset.readingSize = size;
    for (const button of panel.querySelectorAll('[data-size]')) {
      button.setAttribute('aria-pressed', String(button.dataset.size === size));
    }
    if (persist) savePreference(storageKey, size);
  }
  for (const [size, text] of options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.size = size;
    button.textContent = text;
    button.addEventListener('click', () => choose(size, true));
    document.getElementById('reading-settings-sizes').append(button);
  }

  theme.value = preference(themeKey, 'light');
  if (!theme.value) theme.value = 'light';
  spacing.checked = preference('olab-reading-spacing', 'false') === 'true';
  motion.checked = preference('olab-reduce-motion', 'false') === 'true';
  for (const [control, key] of [[theme, themeKey], [spacing, 'olab-reading-spacing'], [motion, 'olab-reduce-motion']]) {
    control.addEventListener('change', () => {
      savePreference(key, control === theme ? theme.value : String(control.checked));
      applyDisplay();
    });
  }
  colorScheme.addEventListener('change', applyDisplay);
  reset.addEventListener('click', () => {
    theme.value = 'light';
    spacing.checked = false;
    motion.checked = false;
    savePreference(themeKey, 'light');
    savePreference('olab-reading-spacing', 'false');
    savePreference('olab-reduce-motion', 'false');
    choose('standard', true);
    applyDisplay();
  });

  function setOpen(open) {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  }

  trigger.addEventListener('click', () => setOpen(panel.hidden));
  panel.addEventListener('click', (event) => {
    if (event.target.closest('.reading-settings-action')) {
      setOpen(false);
      trigger.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!panel.hidden && !settings.contains(event.target)) setOpen(false);
  });
  settings.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || panel.hidden) return;
    event.preventDefault();
    setOpen(false);
    trigger.focus();
  });
  settings.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !settings.contains(event.relatedTarget)) setOpen(false);
  });
  choose(saved, false);
  applyDisplay();
  settings.hidden = false;
})();
