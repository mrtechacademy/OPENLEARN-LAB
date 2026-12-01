/* CSS/SVG animates only the mug, photographed LEDs and notebook ink. */
(() => {
  const scene = document.querySelector('.landing-photo-scene');
  const button = scene?.querySelector('.photo-motion-toggle');
  if (!scene || !button) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let visible = true;
  function sync() {
    const still = reduced.matches || document.documentElement.hasAttribute('data-reduce-motion');
    const running =
      !still && !paused && visible && !document.hidden && scene.getClientRects().length > 0;
    scene.dataset.sceneMotion = running ? 'running' : 'paused';
    const effects = scene.querySelector('.photo-effects');
    if (running) effects?.unpauseAnimations?.();
    else effects?.pauseAnimations?.();
    button.hidden = still;
    button.setAttribute('aria-pressed', String(paused));
    button.title = paused ? 'Play image animation' : 'Pause image animation';
  }
  button.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-reduce-motion'],
  });
  const library = scene.closest('#screen-library');
  if (library)
    new MutationObserver(sync).observe(library, {
      attributes: true,
      attributeFilter: ['class', 'hidden'],
    });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      sync();
    }).observe(scene);
  }
  sync();
})();
