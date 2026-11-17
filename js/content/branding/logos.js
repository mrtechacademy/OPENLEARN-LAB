// Local artwork shared by the module directory, navigation and lesson screens.
const TOPIC_ICONS = {
  history: 'landmark',
  science: 'microscope',
  inventions: 'lightbulb',
  computers: 'monitor',
  languages: 'languages',
  general: 'globe',
  arduino: 'brand-arduino',
  esp32: 'brand-espressif',
  blender: 'brand-blender',
  uoi: 'search-check',
  chemistry: 'flask-conical',
  physics: 'atom',
  socialstudies: 'map',
  webdev: 'brand-html5',
  browsers: 'globe',
  gamedev: 'brand-godotengine',
  roblox: 'brand-robloxstudio',
  math: 'calculator',
};
const TOPIC_TECHNOLOGIES = {
  webdev: ['brand-css', 'brand-javascript'],
  gamedev: ['brand-unity'],
};

function moduleIcon(name, size = 'sm') {
  const sizeClass = size === 'sm' ? '' : ` module-icon--${size}`;
  return `<svg class="module-icon${sizeClass}" aria-hidden="true" focusable="false"><use href="assets/module-icons.svg?v=20261112-icons-2#${name}"></use></svg>`;
}

function topicIcon(topic, size = 'md') {
  const name = TOPIC_ICONS[topic] || 'book-open';
  return moduleIcon(name, size);
}

function topicBannerIcon(topic) {
  const primary = TOPIC_ICONS[topic];
  if (!primary?.startsWith('brand-')) return topicIcon(topic, 'lg');
  const marks = [primary, ...(TOPIC_TECHNOLOGIES[topic] || [])];
  return `<span class="module-icon-group bg-white rounded-2xl p-3 shadow-lg">${marks
    .map((name) => moduleIcon(name, 'lg'))
    .join('')}</span>`;
}
