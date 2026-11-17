/* ==================== SITE CHROME: top navigation, guide screen, small finishing touches ==================== */
SCREENS.guide = 'screen-guide';

const NAV_FOR = { 'quiz-play': 'quiz', 'quiz-result': 'quiz', topic: 'library', lesson: 'library' };
function updateNav(name) {
  const active = NAV_FOR[name] || name;
  document.querySelectorAll('#topnav [data-nav]').forEach((b) => {
    const on = b.dataset.nav === active;
    b.classList.toggle('navlink-on', on);
    if (on) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}
const _showScreenBase = showScreen;
showScreen = function (name) {
  closeHelp();
  _showScreenBase(name);
  if (name === 'guide') renderGuide();
  updateNav(name);
  refreshIcons();
};

// Keep the top bar's language label in step with the site language.
const _updateLangPillBase = updateLangPill;
updateLangPill = function () {
  _updateLangPillBase();
  const el = document.getElementById('nav-lang');
  if (el) el.textContent = (TR.lang || 'en').split('-')[0].toUpperCase();
};

document.getElementById('year').textContent = new Date().getFullYear();
updateLangPill();
updateNav('library');
