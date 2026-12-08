(() => {
  const track = document.querySelector('#ambient-audio');
  const controls = Array.from(document.querySelectorAll('[data-ambient]'));
  // Silencing applies only while the current page stays open.
  let silenced = false;
  let failed = false;
  function paint() {
    const enabled = !silenced && !failed;
    const label = failed ? 'Música indisponível' : enabled ? 'Silenciar música' : 'Ativar música';
    for (const control of controls) {
      control.setAttribute('aria-label', label);
      control.classList.toggle('is-playing', enabled);
      if (enabled && track.paused) control.setAttribute('aria-description', 'Música ligada, à espera de reprodução.');
      else control.removeAttribute('aria-description');
      control.disabled = failed;
    }
  }
  function start() {
    if (silenced || failed || !track.paused) return;
    track.play().catch(paint);
  }
  controls.forEach(control => control.addEventListener('click', () => {
    if (!silenced) {
      silenced = true;
      track.autoplay = false;
      track.pause();
    } else {
      silenced = false;
      start();
    }
    paint();
  }));
  function firstGesture(event) {
    if (!event.isTrusted || event.defaultPrevented || silenced || failed || !track.paused) return;
    if (event.target instanceof Element && event.target.closest('[data-ambient], .ambient-credit')) return;
    if (event.type === 'pointerdown' && event.pointerType !== 'mouse') return;
    if (event.type === 'keydown' && !['Enter', ' '].includes(event.key)) return;
    start();
  }
  document.addEventListener('pointerdown', firstGesture, true);
  document.addEventListener('pointerup', firstGesture, true);
  document.addEventListener('touchend', firstGesture, { capture: true, passive: true });
  document.addEventListener('click', firstGesture, true);
  document.addEventListener('keydown', firstGesture, true);
  track.addEventListener('playing', paint);
  track.addEventListener('pause', paint);
  track.addEventListener('error', () => { failed = true; paint(); });
  paint();
  window.addEventListener("load", () => setTimeout(start, 500), {once:true});
})();
