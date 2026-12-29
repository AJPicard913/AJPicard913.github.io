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

function playDemo() {
  // Browsers can require a gesture, even for muted video. Tapping the phone retries.
  clip.play().catch(() => {});
}

clip.autoplay = wantsPlayback;
if (!wantsPlayback) clip.pause();
chapters.hidden = false;
clip.tabIndex = 0;
clip.setAttribute('role', 'button');
function labelPlayback() {
  clip.setAttribute('aria-label', clip.paused ? 'Play packing app demo' : 'Pause packing app demo');
}
labelPlayback();
clip.addEventListener('play', labelPlayback);
clip.addEventListener('pause', labelPlayback);
clip.addEventListener('error', () => { chapters.hidden = true; });

function togglePlayback() {
  wantsPlayback = clip.paused;
  if (wantsPlayback) playDemo();
  else clip.pause();
}
clip.addEventListener('click', togglePlayback);
clip.addEventListener('keydown', event => {
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    togglePlayback();
  }
});
clip.addEventListener('timeupdate', () => {
  const active = chapterButtons.filter(button => Number(button.dataset.start) <= clip.currentTime).pop();
  chapterButtons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
});
chapterButtons.forEach(button => button.addEventListener('click', () => {
  wantsPlayback = true;
  clip.currentTime = Number(button.dataset.start);
  playDemo();
}));
function updatePlayback() {
  if (!visible || document.hidden) clip.pause();
  else if (wantsPlayback) playDemo();
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updatePlayback();
}, { threshold: 0 }).observe(clip);
document.addEventListener('visibilitychange', updatePlayback);
motion.addEventListener('change', () => {
  wantsPlayback = !motion.matches;
  clip.autoplay = wantsPlayback;
  if (wantsPlayback) updatePlayback();
  else clip.pause();
});
