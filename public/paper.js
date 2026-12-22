function setupLivingPaper(paper) {
  // Tile one small grain sample independently of the moving light.
  const tile = document.createElement('canvas');
  tile.width = tile.height = 150;
  const context = tile.getContext('2d');
  if (context) {
    const pixels = context.createImageData(150, 150);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const value = Math.random() * 255;
      pixels.data.set([value, value, value, 255], i);
    }
    context.putImageData(pixels, 0, 0);
    paper.style.setProperty('--grain', 'url(' + tile.toDataURL() + ')');
  }
  const still = matchMedia(
    '(prefers-reduced-motion: reduce), (max-width: 48rem), (pointer: coarse), (forced-colors: active)',
  );
  const enabled = () =>
    !document.hidden &&
    !still.matches &&
    document.documentElement.dataset.motion !== 'off';
  let frame = 0;
  let previous = 0;
  let x, y, targetX, targetY;
  function reset() {
    cancelAnimationFrame(frame);
    frame = previous = 0;
    x = innerWidth * 0.79;
    y = innerHeight * 0.32;
    paper.style.removeProperty('--light-x');
    paper.style.removeProperty('--light-y');
  }
  function tick(time) {
    frame = 0;
    if (!enabled()) {
      reset();
      return;
    }
    const elapsed = previous ? time - previous : 16;
    const ease = 1 - Math.exp(-elapsed / 125);
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    if (Math.hypot(targetX - x, targetY - y) < 0.5) {
      x = targetX;
      y = targetY;
      previous = 0;
    } else {
      previous = time;
      frame = requestAnimationFrame(tick);
    }
    paper.style.setProperty('--light-x', x + 'px');
    paper.style.setProperty('--light-y', y + 'px');
  }
  reset();
  window.addEventListener(
    'pointermove',
    (event) => {
      if (!enabled() || event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!frame) frame = requestAnimationFrame(tick);
    },
    { passive: true },
  );
  still.addEventListener('change', reset);
  window.addEventListener('resize', reset);
  window.addEventListener('paper-preference', reset);
  document.addEventListener('visibilitychange', reset);
}
const paperLayer = document.querySelector('.paper-layers');
if (paperLayer) setupLivingPaper(paperLayer);
