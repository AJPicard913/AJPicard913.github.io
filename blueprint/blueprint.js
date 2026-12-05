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
