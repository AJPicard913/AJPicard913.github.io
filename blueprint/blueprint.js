const sketch = document.querySelector('#sketch');
const idea = document.querySelector('#idea');
const starter = document.querySelector('#starter');
const sample = 'Build a packing checklist for day hikes. Let me add gear, check it off, and reuse the list next time.';
sketch.hidden = false;
starter.hidden = false;
document.querySelector('#starter-button').addEventListener('click', () => {
  idea.value = sample;
  idea.focus();
});
sketch.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = idea.value.trim();
  const brief = document.querySelector('#preview-brief');
  document.querySelector('#brief-copy').textContent = value;
  brief.hidden = !value;
  if (location.hash !== '#example') history.pushState(null, '', '#example');
  const section = brief.hidden ? document.querySelector('#example') : brief;
  section.tabIndex = -1;
  section.focus({preventScroll: true});
  section.scrollIntoView({block: 'start'});
});

document.querySelector('.brief-tool').hidden = false;

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setupDemo(clip) {
  let wantsPlayback = !motion.matches;
  let visible = false;
  let fallback;
  let startupTimer;
  let autoplayTimer;
  let playbackRequested = false;
  let attempt = 0;

  function labelPlayback() {
    const action = playbackRequested ? 'Pause' : 'Play';
    clip.setAttribute('aria-label', action + ' ' + clip.dataset.demo + ' demo');
  }

  function showFallback() {
    if (!playbackRequested || !visible || document.hidden || fallback) return;
    const image = new Image();
    fallback = image;
    image.alt = '';
    image.className = 'demo-motion';
    image.onload = () => {
      if (fallback !== image) return;
      clip.after(image);
      clip.pause();
    };
    image.onerror = () => {
      if (fallback === image) pauseDemo();
    };
    image.src = clip.dataset.motion;
  }

  function watchForStall() {
    clearTimeout(startupTimer);
    if (!playbackRequested || fallback) return;
    const startTime = clip.currentTime;
    startupTimer = setTimeout(() => {
      if (clip.paused || clip.currentTime === startTime) showFallback();
    }, 3000);
  }

  function playDemo() {
    clearTimeout(autoplayTimer);
    playbackRequested = true;
    const currentAttempt = ++attempt;
    labelPlayback();
    watchForStall();
    clip.play().catch(() => {
      if (currentAttempt === attempt) showFallback();
    });
  }

  function pauseDemo() {
    clearTimeout(autoplayTimer);
    clearTimeout(startupTimer);
    playbackRequested = false;
    attempt++;
    clip.pause();
    fallback?.remove();
    fallback = undefined;
    labelPlayback();
  }

  function togglePlayback() {
    wantsPlayback = !playbackRequested;
    if (wantsPlayback) playDemo();
    else pauseDemo();
  }

  function updatePlayback() {
    clearTimeout(autoplayTimer);
    if (!visible || document.hidden || !wantsPlayback) pauseDemo();
    else if (!playbackRequested) autoplayTimer = setTimeout(playDemo, 3000);
  }

  clip.tabIndex = 0;
  clip.setAttribute('role', 'button');
  labelPlayback();
  clip.addEventListener('click', togglePlayback);
  clip.addEventListener('keydown', event => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      togglePlayback();
    }
  });
  clip.addEventListener('error', showFallback);
  clip.addEventListener('waiting', watchForStall);
  clip.addEventListener('timeupdate', () => {
    if (!clip.paused && clip.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) clearTimeout(startupTimer);
  });

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(clip);
  document.addEventListener('visibilitychange', updatePlayback);
  motion.addEventListener('change', () => {
    wantsPlayback = !motion.matches;
    updatePlayback();
  });
}

document.querySelectorAll('video[data-demo]').forEach(setupDemo);
