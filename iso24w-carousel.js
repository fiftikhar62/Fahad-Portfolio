(() => {
  document.querySelectorAll('.iso-rotation').forEach(root => {
    const slides = [...root.querySelectorAll('.iso-rotation-slide')];
    const caption = root.querySelector('[data-caption]');
    const pause = root.querySelector('[data-pause]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0, paused = reduced.matches, hovering = false, focused = false, timer;
    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s,j) => { s.hidden = j !== index; s.classList.toggle('is-active', j === index); });
      caption.textContent = slides[index].alt + ' · ' + (index + 1) + '/' + slides.length;
    }
    function schedule() {
      clearInterval(timer);
      if (!paused && !hovering && !focused && !document.hidden) timer = setInterval(() => show(index + 1), 4500);
    }
    function updatePause() {
      pause.textContent = paused ? '▶' : 'Ⅱ';
      pause.setAttribute('aria-label', paused ? 'Play automatic rotation' : 'Pause automatic rotation');
      pause.setAttribute('aria-pressed', String(paused));
      schedule();
    }
    root.querySelector('[data-prev]').addEventListener('click', () => {show(index - 1); schedule();});
    root.querySelector('[data-next]').addEventListener('click', () => {show(index + 1); schedule();});
    pause.addEventListener('click', () => {paused = !paused; updatePause();});
    root.addEventListener('mouseenter', () => {hovering = true; schedule();});
    root.addEventListener('mouseleave', () => {hovering = false; schedule();});
    root.addEventListener('focusin', () => {focused = true; schedule();});
    root.addEventListener('focusout', e => {if (!root.contains(e.relatedTarget)) {focused = false; schedule();}});
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', e => {paused = e.matches; updatePause();});
    show(0); updatePause();
  });
})();
