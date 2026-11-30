// Play the muted cover while it is in view; keep the visitor's pause choice.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-animated-cover]').forEach(video => {
  let visible = false;
  let manuallyPaused = false;
  let automaticPause = false;
  video.muted = true;

  function updatePlayback() {
    const shouldPlay = visible && !document.hidden && !reducedMotion.matches && !manuallyPaused;
    if (shouldPlay) {
      video.play().catch(() => { /* Native controls remain available if autoplay is blocked. */ });
    } else if (!video.paused) {
      automaticPause = true;
      video.pause();
    }
  }

  video.addEventListener('pause', () => {
    if (!automaticPause) manuallyPaused = true;
    automaticPause = false;
  });
  video.addEventListener('play', () => { manuallyPaused = false; });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      updatePlayback();
    }, { threshold: 0.25 }).observe(video);
  }
  reducedMotion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
});
