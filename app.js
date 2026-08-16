const button = document.querySelector('#run');
const result = document.querySelector('#result');
button.addEventListener('click', () => {
  const label = document.querySelector('#label').value.trim() || 'record';
  const value = Number(document.querySelector('#value').value);
  if (!Number.isFinite(value)) { result.textContent = 'Enter a valid numeric value.'; return; }
  const score = Math.round((value / (Math.abs(value) + 10)) * 100);
  result.textContent = `${label} processed. Workflow score: ${score}/100. Vendor results and request confirmation.`;
});
