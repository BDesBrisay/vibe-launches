const preview = document.querySelector('[data-posture]');
const control = preview.querySelector('button');
const status = preview.querySelector('.posture-status');
const states = [
  { mode: 'steady', title: 'On track', detail: 'Near your baseline', next: 'Preview a nudge' },
  { mode: 'drift', title: 'Drifting', detail: 'A small change from baseline', next: 'See the reminder' },
  {
    mode: 'nudge',
    title: 'Ease back up',
    detail: 'Return to a comfortable position',
    next: 'Reset preview',
  },
];
let current = 0;
control.addEventListener('click', () => {
  current = (current + 1) % states.length;
  const { mode, title, detail, next } = states[current];
  preview.dataset.posture = mode;
  status.querySelector('strong').textContent = title;
  status.querySelector('small').textContent = detail;
  control.textContent = next;
});
