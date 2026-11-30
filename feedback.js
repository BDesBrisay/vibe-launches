const form = document.querySelector('form[data-project]');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(form);
  const detail = fields.get('detail').trim();
  const input = form.elements.detail;
  if (!detail) {
    input.setCustomValidity('Tell us a little about what happened.');
    input.reportValidity();
    return;
  }
  const url = new URL(form.action);
  url.searchParams.set('title', '[Vibe feedback] ' + fields.get('topic'));
  url.searchParams.set('body', [
    '<!-- vibe-feedback:' + form.dataset.project + ' -->',
    '### ' + fields.get('topic'),
    detail,
    fields.get('context').trim() ? '### Setup\n' + fields.get('context').trim() : '',
  ].filter(Boolean).join('\n\n'));
  location.assign(url);
});
form?.elements.detail.addEventListener('input', event => event.target.setCustomValidity(''));
