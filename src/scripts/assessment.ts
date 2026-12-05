const number = new Intl.NumberFormat(document.documentElement.lang);

for (const form of document.querySelectorAll<HTMLFormElement>('[data-assessment]')) {
  const submit = form.querySelector<HTMLButtonElement>('[data-assessment-submit]')!;
  const score = form.querySelector<HTMLElement>('[data-assessment-score]')!;
  const questions = form.querySelectorAll<HTMLFieldSetElement>('[data-assessment-question]');
  submit.disabled = false;
  submit.hidden = false;

  form.addEventListener('change', (event) => {
    score.textContent = '';
    const question = (event.target as Element).closest('[data-assessment-question]');
    const answer = question?.querySelector<HTMLDetailsElement>('[data-assessment-answer]');
    if (answer) answer.open = false;
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const choices = new FormData(form);
    let earned = 0;
    let total = 0;

    for (const question of questions) {
      const points = Number(question.dataset.points);
      total += points;
      if (choices.get(question.dataset.assessmentQuestion!) === question.dataset.correctOption) {
        earned += points;
      }
      question.querySelector<HTMLDetailsElement>('[data-assessment-answer]')!.open = true;
    }

    score.textContent = form.dataset.scoreMessage!
      .replace('{earned}', number.format(earned)).replace('{total}', number.format(total));
  });
}
