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
  const defaultTheme = 'sunset';
  const themes = {
    light: { label: 'Light', mode: 'light' },
    dark: { label: 'Dark', mode: 'dark' },
    ocean: { label: 'Ocean', mode: 'light' },
    forest: { label: 'Forest', mode: 'light' },
    lavender: { label: 'Lavender', mode: 'light' },
    sunset: { label: 'Sunset', mode: 'light' },
    midnight: { label: 'Midnight', mode: 'dark' },
    sepia: { label: 'Sepia', mode: 'light' },
    system: { label: 'Use device setting', mode: 'system' },
  };
  const colorScheme = matchMedia('(prefers-color-scheme: dark)');
  const theme = document.getElementById('reading-settings-theme');
  const spacing = document.getElementById('reading-settings-spacing');
  const motion = document.getElementById('reading-settings-motion');
  const reset = document.getElementById('reading-settings-reset');
  const themePicker = document.getElementById('site-theme-picker');
  const themeTrigger = document.getElementById('site-theme-toggle');
  const themePanel = document.getElementById('site-theme-panel');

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
  let selectedTheme = preference(themeKey, defaultTheme);
  function applyTheme(value = selectedTheme) {
    selectedTheme = Object.hasOwn(themes, value) ? value : defaultTheme;
    root.dataset.colorTheme = selectedTheme;
    root.toggleAttribute('data-theme-palette', !['light', 'dark', 'system'].includes(selectedTheme));
    root.dataset.displayTheme = selectedTheme === 'system'
      ? (colorScheme.matches ? 'dark' : 'light')
      : themes[selectedTheme].mode;
    root.style.colorScheme = root.dataset.displayTheme;
    if (theme) theme.value = selectedTheme;
    if (themePicker) {
      for (const button of themePicker.querySelectorAll('[data-site-theme]')) {
        button.setAttribute('aria-pressed', String(button.dataset.siteTheme === selectedTheme));
      }
      const label = themes[selectedTheme].label;
      themeTrigger.title = `Change theme. Current choice: ${label}`;
    }
  }
  applyTheme();
  colorScheme.addEventListener('change', () => applyTheme());
  window.addEventListener('storage', (event) => {
    if (event.key === themeKey || event.key === null) applyTheme(preference(themeKey, defaultTheme));
  });
  window.addEventListener('pageshow', () => applyTheme(preference(themeKey, selectedTheme)));

  if (themePicker) {
    function openThemePicker(open) {
      themePanel.hidden = !open;
      themeTrigger.setAttribute('aria-expanded', String(open));
      if (open && panel && trigger) {
        panel.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
      }
    }
    themeTrigger.addEventListener('click', () => openThemePicker(themePanel.hidden));
    for (const button of themePicker.querySelectorAll('[data-site-theme]')) {
      button.addEventListener('click', () => {
        savePreference(themeKey, button.dataset.siteTheme);
        applyTheme(button.dataset.siteTheme);
        openThemePicker(false);
        themeTrigger.focus();
      });
    }
    document.addEventListener('click', (event) => {
      if (!themePicker.contains(event.target)) openThemePicker(false);
    });
    themePicker.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !themePanel.hidden) {
        event.preventDefault();
        openThemePicker(false);
        themeTrigger.focus();
      }
    });
    themePicker.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !themePicker.contains(event.relatedTarget)) openThemePicker(false);
    });
    themePicker.hidden = false;
  }

  // Standalone pages share the theme without needing the main Settings panel.
  if (!settings) return;

  function applyDisplay() {
    applyTheme(theme.value);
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

  theme.value = preference(themeKey, defaultTheme);
  if (!theme.value) theme.value = defaultTheme;
  spacing.checked = preference('olab-reading-spacing', 'false') === 'true';
  motion.checked = preference('olab-reduce-motion', 'false') === 'true';
  for (const [control, key] of [[theme, themeKey], [spacing, 'olab-reading-spacing'], [motion, 'olab-reduce-motion']]) {
    control.addEventListener('change', () => {
      savePreference(key, control === theme ? theme.value : String(control.checked));
      applyDisplay();
    });
  }
  reset.addEventListener('click', () => {
    theme.value = defaultTheme;
    spacing.checked = false;
    motion.checked = false;
    savePreference(themeKey, defaultTheme);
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
