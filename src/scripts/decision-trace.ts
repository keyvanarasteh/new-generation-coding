for (const chart of document.querySelectorAll<HTMLElement>('[data-trace]')) {
  const controls = chart.querySelector<HTMLElement>('[data-trace-controls]')!;
  const status = controls.querySelector<HTMLElement>('[data-trace-status]')!;
  const next = controls.querySelector<HTMLButtonElement>('[data-trace-next]')!;
  const restart = controls.querySelector<HTMLButtonElement>('[data-trace-restart]')!;
  const scores = controls.querySelectorAll<HTMLInputElement>('input[name="score"]');
  const number = new Intl.NumberFormat(document.documentElement.lang);
  let step = 0;

  function showStep() {
    const score = Number(controls.querySelector<HTMLInputElement>('input[name="score"]:checked')!.value);
    const branch = score >= 60 ? 'pass' : 'retry';
    const selector = step <= 2 ? `[data-step="${step}"]` : `[data-branch="${branch}"] [data-step="${step}"]`;
    const node = chart.querySelector<HTMLElement>(selector)!;

    chart.querySelector('[data-active]')?.removeAttribute('data-active');
    node.setAttribute('data-active', '');
    status.textContent = step === 1 ? `${node.textContent!.trim()} (${number.format(score)})` : node.textContent;
    next.disabled = step === 5;
  }

  function startOver() {
    step = 0;
    showStep();
  }

  next.addEventListener('click', () => {
    step += 1;
    showStep();
    if (next.disabled) restart.focus();
  });
  restart.addEventListener('click', () => {
    startOver();
    next.focus();
  });
  for (const score of scores) score.addEventListener('change', startOver);

  showStep();
  controls.hidden = false;
}
