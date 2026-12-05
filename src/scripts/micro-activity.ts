for (const activity of document.querySelectorAll<HTMLElement>('[data-activity]')) {
  const outcome = activity.querySelector<HTMLElement>('[data-outcome]')!;
  switch (activity.dataset.activity) {
    case 'compare':
      setupComparison(activity, outcome);
      break;
    case 'trace':
      setupTrace(activity, outcome);
      break;
    case 'order':
      setupOrdering(activity, outcome);
      break;
    case 'classify':
      setupClassification(activity, outcome);
      break;
  }
  activity.hidden = false;
}

function notifyPassed(activity: HTMLElement) {
  activity.dispatchEvent(new CustomEvent('ngc:step-passed', { bubbles: true }));
}

function report(outcome: HTMLElement, text: string, tone?: 'success' | 'error') {
  outcome.textContent = text;
  if (tone) outcome.dataset.tone = tone;
  else delete outcome.dataset.tone;
}

function setupComparison(activity: HTMLElement, outcome: HTMLElement) {
  const choices = [...activity.querySelectorAll<HTMLButtonElement>('[data-compare]')];
  const capacity = activity.querySelector<HTMLElement>('[data-capacity]');
  const boundaries = activity.querySelector<HTMLOListElement>('[data-boundaries]');
  const rows = [...activity.querySelectorAll<HTMLTableRowElement>('[data-case-row]')];
  const visualFlow = activity.closest('.micro-guide')?.querySelector<HTMLElement>('[data-micro-visual="compare"] .mv-flow');
  const visualInput = visualFlow?.querySelector<HTMLElement>('[data-visual-input]');
  const visualOutput = visualFlow?.querySelector<HTMLElement>('[data-visual-output]');

  for (const [index, choice] of choices.entries()) {
    choice.addEventListener('click', () => {
      for (const item of choices) item.setAttribute('aria-pressed', String(item === choice));
      report(outcome, choice.dataset.compare!);
      for (const [rowIndex, row] of rows.entries()) row.toggleAttribute('data-selected', rowIndex === index);
      rows[index].cells[1].textContent = choice.dataset.compare!;
      if (visualFlow && visualInput && visualOutput) {
        visualInput.textContent = choice.textContent?.trim() ?? '';
        visualOutput.textContent = choice.dataset.compare!;
        visualFlow.dataset.visualState = 'idle';
        void visualFlow.offsetWidth;
        visualFlow.dataset.visualState = 'active';
      }
      if (boundaries) {
        for (const [position, boundary] of [...boundaries.children].entries()) {
          boundary.toggleAttribute('data-selected', position === index);
        }
        boundaries.hidden = false;
      }
      if (capacity) {
        const seats = capacity.querySelectorAll<HTMLElement>('[data-seat]');
        seats.forEach((seat, slot) => seat.toggleAttribute('data-free', slot < index));
        capacity.hidden = false;
      }
      notifyPassed(activity);
    });
  }
}

function setupTrace(activity: HTMLElement, outcome: HTMLElement) {
  const examples = [...activity.querySelectorAll<HTMLElement>('[data-trace-example]')];
  const counter = activity.querySelector<HTMLElement>('[data-trace-count]')!;
  const labels = activity.querySelector<HTMLElement>('[data-trace-step]')!;
  const previous = activity.querySelector<HTMLButtonElement>('[data-previous-step]')!;
  const next = activity.querySelector<HTMLButtonElement>('[data-next-step]')!;
  const number = new Intl.NumberFormat(document.documentElement.lang);
  const remaining = activity.querySelector<HTMLElement>('[data-remaining]');
  const nodes = activity.querySelectorAll<HTMLElement>('[data-path-node]');
  const visualSteps = [...(activity.closest('.micro-guide')?.querySelectorAll<HTMLElement>('[data-visual-step]') ?? [])];
  let step = 0;

  function render() {
    for (const [index, example] of examples.entries()) {
      if (index === step) example.setAttribute('aria-current', 'step');
      else example.removeAttribute('aria-current');
      const state = example.querySelector<HTMLElement>('[data-step-state]');
      if (state) state.textContent = index <= step ? example.dataset.traceExample! : '—';
    }
    for (const [index, vStep] of visualSteps.entries()) {
      vStep.toggleAttribute('data-done', index < step);
      if (index === step) vStep.setAttribute('aria-current', 'step');
      else vStep.removeAttribute('aria-current');
    }
    counter.textContent = labels.dataset.traceStep!
      .replace('{step}', number.format(step + 1))
      .replace('{total}', number.format(examples.length));
    report(outcome, examples[step].dataset.traceExample!);
    if (remaining) remaining.textContent = number.format(Math.max(0, examples.length - 2 - step));
    for (const node of nodes) node.toggleAttribute('data-active', Number(node.dataset.pathNode) === step);
    previous.setAttribute('aria-disabled', String(step === 0));
    next.setAttribute('aria-disabled', String(step === examples.length - 1));
    if (step === examples.length - 1) notifyPassed(activity);
  }

  previous.addEventListener('click', () => {
    if (step > 0) {
      step -= 1;
      render();
    }
  });
  next.addEventListener('click', () => {
    if (step < examples.length - 1) {
      step += 1;
      render();
    }
  });
  render();
}

function setupOrdering(activity: HTMLElement, outcome: HTMLElement) {
  const order = activity.querySelector<HTMLElement>('[data-order]')!;
  const choices = [...activity.querySelectorAll<HTMLButtonElement>('[data-order-choice]')];
  const selection = activity.querySelector<HTMLOListElement>('[data-order-selection]')!;
  const run = activity.querySelector<HTMLButtonElement>('[data-run-order]')!;
  const reset = activity.querySelector<HTMLButtonElement>('[data-reset-order]')!;
  const visualSlots = [...(activity.closest('.micro-guide')?.querySelectorAll<HTMLElement>('[data-visual-slot]') ?? [])];
  const selected: HTMLButtonElement[] = [];
  let cursor = 0;
  report(outcome, order.dataset.ready!);

  function syncVisualOrder(blockedIndex = -1) {
    visualSlots.forEach((slot, index) => {
      const label = slot.querySelector<HTMLElement>('[data-visual-slot-label]');
      if (label) label.textContent = selected[index]?.textContent?.trim() ?? '…';
      slot.toggleAttribute('data-filled', Boolean(selected[index]));
      slot.toggleAttribute('data-done', index < cursor);
      slot.toggleAttribute('data-error', index === blockedIndex);
      if (index === cursor - 1 && blockedIndex === -1) slot.setAttribute('aria-current', 'step');
      else slot.removeAttribute('aria-current');
    });
  }

  for (const choice of choices) {
    choice.addEventListener('click', () => {
      if (choice.getAttribute('aria-pressed') === 'true') return;
      const item = document.createElement('li');
      item.dir = 'auto';
      item.textContent = choice.textContent;
      selection.append(item);
      selected.push(choice);
      choice.setAttribute('aria-pressed', 'true');
      syncVisualOrder();
      if (selected.length === choices.length) {
        const correct = selected.every((button, index) => Number(button.dataset.orderChoice) === index);
        report(outcome, correct ? order.dataset.correct! : order.dataset.retry!, correct ? 'success' : 'error');
        run.setAttribute('aria-disabled', 'false');
        if (correct) notifyPassed(activity);
      }
    });
    choice.setAttribute('aria-pressed', 'false');
  }

  run.addEventListener('click', () => {
    if (run.getAttribute('aria-disabled') === 'true') return;
    const active = selected[cursor];
    const item = selection.children[cursor];
    const required = Number(active.dataset.orderChoice) - 1;
    const predecessor = choices.find((button) => Number(button.dataset.orderChoice) === required);
    selection.querySelector('[aria-current]')?.removeAttribute('aria-current');
    item.setAttribute('aria-current', 'step');
    if (predecessor && !selected.slice(0, cursor).includes(predecessor)) {
      item.setAttribute('data-blocked-step', '');
      syncVisualOrder(cursor);
      report(outcome, `${order.dataset.blocked} · ${predecessor.textContent?.trim()}`, 'error');
      run.setAttribute('aria-disabled', 'true');
      return;
    }
    cursor += 1;
    syncVisualOrder();
    const finished = cursor === selected.length;
    report(outcome, finished ? `${active.dataset.orderResult} · ${order.dataset.end}` : active.dataset.orderResult!,
      finished ? 'success' : undefined);
    run.setAttribute('aria-disabled', String(finished));
    run.textContent = order.dataset.next!;
    if (finished) notifyPassed(activity);
  });

  reset.addEventListener('click', () => {
    for (const choice of choices) choice.setAttribute('aria-pressed', 'false');
    selection.replaceChildren();
    selected.length = 0;
    cursor = 0;
    syncVisualOrder();
    run.setAttribute('aria-disabled', 'true');
    run.textContent = order.dataset.run!;
    report(outcome, order.dataset.ready!);
    choices[0].focus();
  });
}

function setupClassification(activity: HTMLElement, outcome: HTMLElement) {
  const board = activity.querySelector<HTMLElement>('[data-classify]')!;
  const selects = [...board.querySelectorAll<HTMLSelectElement>('[data-answer]')];
  const check = board.querySelector<HTMLButtonElement>('[data-check-classification]')!;
  const hint = board.querySelector<HTMLElement>('[data-classification-hint]')!;
  const visualSplit = activity.closest('.micro-guide')?.querySelector<HTMLElement>('[data-visual-split]');
  const number = new Intl.NumberFormat(document.documentElement.lang);

  function sync() {
    const ready = selects.every((select) => select.value);
    check.setAttribute('aria-disabled', String(!ready));
    hint.hidden = ready;
    if (visualSplit) {
      const remainingCount = selects.filter((s) => !s.value).length;
      const inCount = selects.filter((s) => s.value === 'input').length;
      const outCount = selects.filter((s) => s.value === 'output').length;
      const remEl = visualSplit.querySelector<HTMLElement>('[data-visual-remaining]');
      const inEl = visualSplit.querySelector<HTMLElement>('[data-visual-count="input"]');
      const outEl = visualSplit.querySelector<HTMLElement>('[data-visual-count="output"]');
      if (remEl) remEl.textContent = number.format(remainingCount);
      if (inEl) inEl.textContent = number.format(inCount);
      if (outEl) outEl.textContent = number.format(outCount);
    }
    report(outcome, '');
  }
  for (const select of selects) {
    select.addEventListener('change', () => {
      const bin = board.querySelector<HTMLElement>(`[data-bin="${select.value}"]`);
      const index = String(selects.indexOf(select));
      board.querySelector(`[data-sorted="${index}"]`)?.remove();
      if (bin) {
        const card = document.createElement('li');
        card.dataset.sorted = index;
        card.dir = 'auto';
        card.textContent = select.closest('label')!.querySelector('span')!.textContent;
        bin.append(card);
      }
      const result = select.closest('.micro-classification')!.querySelector<HTMLElement>('[data-classification-result]')!;
      result.hidden = true;
      sync();
    });
  }
  check.addEventListener('click', () => {
    if (check.getAttribute('aria-disabled') === 'true') return;
    let correct = true;
    for (const select of selects) {
      const result = select.closest('.micro-classification')!.querySelector<HTMLElement>('[data-classification-result]')!;
      const matched = select.value === select.dataset.answer;
      correct &&= matched;
      const label = matched ? board.dataset.correct! : board.dataset.retry!;
      result.textContent = `${label} · ${select.dataset.explanation}`;
      result.hidden = false;
    }
    report(outcome, correct ? board.dataset.correct! : board.dataset.retry!, correct ? 'success' : 'error');
    if (correct) notifyPassed(activity);
  });
  sync();
}
