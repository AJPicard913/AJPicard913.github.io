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
  const section = document.querySelector('#example');
  section.tabIndex = -1;
  section.focus({preventScroll: true});
  section.scrollIntoView({block: 'start'});
});

document.querySelector('.brief-tool').hidden = false;

const clip = document.querySelector('#demo-video');
const chapters = document.querySelector('.chapters');
const chapterButtons = [...chapters.querySelectorAll('button')];
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let wantsPlayback = !motion.matches;
let visible = false;

let fallback;
let startupTimer;
let autoplayTimer;
let playbackRequested = false;
let attempt = 0;

function clearFallback() {
  clearTimeout(startupTimer);
  fallback?.remove();
  fallback = undefined;
  chapters.hidden = false;
  labelPlayback();
}

function showFallback() {
  if (!playbackRequested || !visible || document.hidden || !wantsPlayback || fallback) return;
  fallback = new Image();
  fallback.alt = '';
  fallback.className = 'demo-motion';
  fallback.src = 'packing-motion.webp';
  clip.after(fallback);
  chapters.hidden = true;
  labelPlayback();
}

function watchForStall() {
  clearTimeout(startupTimer);
  const startTime = clip.currentTime;
  startupTimer = setTimeout(() => {
    if (clip.paused || clip.currentTime === startTime) showFallback();
  }, 3000);
}

function playDemo() {
  clearTimeout(autoplayTimer);
  playbackRequested = true;
  const currentAttempt = ++attempt;
  watchForStall();
  clip.play().catch(() => {
    if (currentAttempt === attempt) showFallback();
  });
}

function pauseDemo() {
  clearTimeout(autoplayTimer);
  playbackRequested = false;
  attempt++;
  clip.pause();
  clearFallback();
}

chapters.hidden = false;
clip.tabIndex = 0;
clip.setAttribute('role', 'button');
function labelPlayback() {
  clip.setAttribute('aria-label', clip.paused && !fallback ? 'Play packing app demo' : 'Pause packing app demo');
}
labelPlayback();
clip.addEventListener('play', labelPlayback);
clip.addEventListener('pause', labelPlayback);
clip.addEventListener('error', showFallback);
clip.addEventListener('waiting', watchForStall);

function togglePlayback() {
  wantsPlayback = clip.paused && !fallback;
  if (wantsPlayback) playDemo();
  else pauseDemo();
}
clip.addEventListener('click', togglePlayback);
clip.addEventListener('keydown', event => {
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    togglePlayback();
  }
});
clip.addEventListener('timeupdate', () => {
  if (!clip.paused && clip.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) clearFallback();
  const active = chapterButtons.filter(button => Number(button.dataset.start) <= clip.currentTime).pop();
  chapterButtons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
});
chapterButtons.forEach(button => button.addEventListener('click', () => {
  wantsPlayback = true;
  clip.currentTime = Number(button.dataset.start);
  playDemo();
}));
function updatePlayback() {
  clearTimeout(autoplayTimer);
  if (!visible || document.hidden || !wantsPlayback) {
    pauseDemo();
  } else if (!playbackRequested) {
    autoplayTimer = setTimeout(playDemo, 3000);
  }
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updatePlayback();
}, { threshold: 0 }).observe(clip);
document.addEventListener('visibilitychange', updatePlayback);
motion.addEventListener('change', () => {
  wantsPlayback = !motion.matches;
  updatePlayback();
});
