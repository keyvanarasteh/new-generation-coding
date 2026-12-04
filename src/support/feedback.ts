import { submitToCore } from './api';

const form = document.querySelector<HTMLFormElement>('[data-feedback-form]');
if (form) {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const status = form.querySelector<HTMLElement>('[data-support-status]')!;
  const categories = new Set(['bug', 'feature', 'content', 'accessibility', 'feedback']);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const fields = new FormData(form);
    const subject = String(fields.get('subject') ?? '').trim();
    const message = String(fields.get('message') ?? '').trim();
    const category = String(fields.get('category') ?? '');
    if (!subject || subject.length > 160 || !message || message.length > 3000 ||
        !categories.has(category) || fields.get('acknowledge') !== 'yes') {
      status.textContent = status.dataset.invalid!;
      return;
    }

    status.textContent = '';
    button.disabled = true;
    const result = await submitToCore('/public-feedback', {
      app_id: 'new-generation-coding',
      type: category,
      message: `${subject}\n\n${message}`,
      metadata: JSON.stringify({ locale: document.documentElement.lang }),
    });
    if (result === 'success') form.reset();
    status.textContent = status.dataset[result]!;
    button.disabled = false;
  });

  form.hidden = false;
}
