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
const playback = document.querySelector('#playback');
const chapters = document.querySelector('.chapters');
const chapterButtons = [...chapters.querySelectorAll('button')];
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let allowAutomaticPlay = !motion.matches;
let visible = false;

function playDemo() {
  clip.play().catch(() => { playback.textContent = 'Play demo'; });
}

clip.controls = false;
clip.loop = true;
playback.hidden = false;
chapters.hidden = false;
clip.addEventListener('play', () => { playback.textContent = 'Pause demo'; });
clip.addEventListener('pause', () => { playback.textContent = 'Play demo'; });
clip.addEventListener('error', () => {
  playback.hidden = true;
  chapters.hidden = true;
  clip.controls = true;
});
playback.addEventListener('click', () => {
  allowAutomaticPlay = false;
  if (clip.paused) playDemo();
  else clip.pause();
});
clip.addEventListener('timeupdate', () => {
  const active = chapterButtons.filter(button => Number(button.dataset.start) <= clip.currentTime).pop();
  chapterButtons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
});
chapterButtons.forEach(button => button.addEventListener('click', () => {
  clip.currentTime = Number(button.dataset.start);
  playDemo();
}));
function updatePlayback() {
  if (!visible || document.hidden) clip.pause();
  else if (allowAutomaticPlay) playDemo();
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updatePlayback();
}, { threshold: 0.22 }).observe(clip);
document.addEventListener('visibilitychange', updatePlayback);
motion.addEventListener('change', () => {
  if (motion.matches) { allowAutomaticPlay = false; clip.pause(); }
});
