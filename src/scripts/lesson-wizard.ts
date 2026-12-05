const wizard = document.querySelector<HTMLElement>('[data-lesson-wizard]');

if (wizard) {
  const steps = [...wizard.querySelectorAll<HTMLElement>('[data-wizard-step]')];
  const bar = wizard.querySelector<HTMLElement>('[data-wizard-bar]');
  const pills = [...wizard.querySelectorAll<HTMLButtonElement>('[data-wizard-pill]')];
  const prevBtn = wizard.querySelector<HTMLButtonElement>('[data-wizard-prev]');
  const nextBtn = wizard.querySelector<HTMLButtonElement>('[data-wizard-next]');
  const stepText = wizard.querySelector<HTMLElement>('[data-wizard-status]');
  const number = new Intl.NumberFormat(document.documentElement.lang);

  if (steps.length > 1 && bar && prevBtn && nextBtn) {
    let current = 0;
    let maxUnlocked = 0;
    const hasInteractiveFirst = Boolean(
      steps[0].querySelector('[data-activity], [data-trace-controls]'),
    );
    const stepPassed = new Set<number>(hasInteractiveFirst ? [] : [0]);

    // Step 1 (Your Turn) is a reflection/practice card, so it can always advance once reached.
    if (steps.length >= 2) stepPassed.add(1);

    // If the learner already completed this lesson earlier, unlock all wizard steps for review.
    const completionCheckbox = wizard.querySelector<HTMLInputElement>('input[data-lesson]');
    const isAlreadyDone = () => {
      if (!completionCheckbox) return false;
      if (completionCheckbox.checked) return true;
      try {
        const key = `new-generation-coding:${import.meta.env.BASE_URL}:done:${completionCheckbox.dataset.lesson}`;
        return localStorage.getItem(key) === 'true';
      } catch {
        return false;
      }
    };
    if (isAlreadyDone()) {
      for (let i = 0; i < steps.length; i++) stepPassed.add(i);
      maxUnlocked = steps.length - 1;
    }

    function sync() {
      steps.forEach((step, index) => {
        const active = index === current;
        step.hidden = !active;
        step.toggleAttribute('data-wizard-active', active);
      });
      pills.forEach((pill, index) => {
        const unlocked = index <= maxUnlocked || stepPassed.has(index - 1);
        pill.disabled = !unlocked && index > current;
        pill.setAttribute('aria-current', index === current ? 'step' : 'false');
        pill.toggleAttribute('data-done', index < current || stepPassed.has(index));
      });
      if (stepText && stepText.dataset.template) {
        stepText.textContent = stepText.dataset.template
          .replace('{step}', number.format(current + 1))
          .replace('{total}', number.format(steps.length));
      }
      prevBtn!.hidden = current === 0;
      const isLast = current === steps.length - 1;
      nextBtn!.hidden = isLast;
      const canAdvance = stepPassed.has(current) || current < maxUnlocked;
      nextBtn!.disabled = !canAdvance;
      nextBtn!.toggleAttribute('data-ready', canAdvance);
    }

    function goTo(index: number, focusHeading = false) {
      const target = Math.max(0, Math.min(steps.length - 1, index));
      current = target;
      if (target > maxUnlocked) maxUnlocked = target;
      sync();
      if (focusHeading) {
        steps[current].querySelector<HTMLElement>('h2, h3, [tabindex="-1"]')?.focus({ preventScroll: false });
      }
    }

    wizard.addEventListener('ngc:step-passed', () => {
      stepPassed.add(current);
      if (current + 1 > maxUnlocked) maxUnlocked = Math.min(steps.length - 1, current + 1);
      sync();
    });

    // Also unlock step 0 when user interacts with first-decision flowchart trace buttons
    const traceNext = steps[0].querySelector<HTMLButtonElement>('[data-trace-next]');
    traceNext?.addEventListener('click', () => {
      stepPassed.add(0);
      if (maxUnlocked < 1) maxUnlocked = 1;
      sync();
    });

    // Clicking any pill lets user revisit unlocked steps
    pills.forEach((pill, index) => {
      pill.addEventListener('click', () => {
        if (!pill.disabled) goTo(index, true);
      });
    });

    prevBtn.addEventListener('click', () => goTo(current - 1, true));
    nextBtn.addEventListener('click', () => {
      if (!nextBtn.disabled) goTo(current + 1, true);
    });

    // Keep in-lesson jump links working by switching to the step containing the target
    for (const jump of document.querySelectorAll<HTMLAnchorElement>('.lesson-jumps a[href^="#"]')) {
      jump.addEventListener('click', () => {
        const targetId = jump.getAttribute('href')?.slice(1);
        if (!targetId) return;
        const targetEl = document.getElementById(targetId);
        const ownerIndex = steps.findIndex((step) => targetEl && step.contains(targetEl));
        if (ownerIndex >= 0) {
          maxUnlocked = Math.max(maxUnlocked, ownerIndex);
          goTo(ownerIndex, false);
        }
      });
    }

    bar.hidden = false;
    wizard.dataset.wizardReady = '1';
    sync();
  }
}
