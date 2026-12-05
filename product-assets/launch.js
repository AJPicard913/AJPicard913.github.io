for (const tour of document.querySelectorAll('[data-tour]')) {
  const controls = tour.querySelector('.example-controls');
  const buttons = [...controls.querySelectorAll('button')];
  const panels = [...tour.querySelectorAll('[data-panel]')];
  function select(index) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
  }
  for (const [index, button] of buttons.entries()) button.addEventListener('click', () => select(index));
  select(0);
  controls.hidden = false;
}
