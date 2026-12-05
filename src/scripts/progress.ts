const lessonMarkers = [...document.querySelectorAll<HTMLElement>('[data-completed]')];
const lessonCheckboxes = [...document.querySelectorAll<HTMLInputElement>('input[data-lesson]')];
const start = document.querySelector<HTMLAnchorElement>('[data-course-start]');
const resume = document.querySelector<HTMLAnchorElement>('[data-course-continue]');
const resumeTitle = resume?.querySelector<HTMLElement>('[data-continue-title]');
const storageKey = `new-generation-coding:${import.meta.env.BASE_URL}:done:`;
const sessionValues = new Map<string, boolean>();
let storageUnavailable = false;

function isDone(id: string) {
  if (sessionValues.has(id)) return sessionValues.get(id) === true;
  try {
    return localStorage.getItem(storageKey + id) === 'true';
  } catch {
    storageUnavailable = true;
    return false;
  }
}

function renderProgress() {
  let completed = 0;
  let nextLesson: HTMLAnchorElement | null = null;
  for (const marker of lessonMarkers) {
    const done = isDone(marker.dataset.completed!);
    marker.hidden = !done;
    if (done) completed += 1;
    else if (resume && !nextLesson) nextLesson = marker.parentElement?.querySelector('a') ?? null;
  }
  for (const checkbox of lessonCheckboxes) {
    checkbox.checked = isDone(checkbox.dataset.lesson!);
    checkbox.closest<HTMLElement>('[data-completion]')!.hidden = false;
  }
  if (start && resume && resumeTitle) {
    const continuation = completed > 0 ? nextLesson : null;
    if (continuation) {
      resume.href = continuation.href;
      resumeTitle.textContent = continuation.textContent;
    }
    resume.hidden = !continuation;
    start.hidden = completed > 0;
  }
  const overview = document.querySelector<HTMLElement>('[data-progress]');
  if (overview && lessonMarkers.length) {
    const text = overview.querySelector<HTMLElement>('[data-progress-text]')!;
    const meter = overview.querySelector('progress')!;
    const number = new Intl.NumberFormat(document.documentElement.lang);
    text.textContent = text.dataset.progressText!
      .replace('{done}', number.format(completed))
      .replace('{total}', number.format(lessonMarkers.length));
    meter.max = lessonMarkers.length;
    meter.value = completed;
    overview.hidden = false;
  }
  for (const progressive of document.querySelectorAll<HTMLElement>('[data-progressive-curriculum]')) {
    const markers = [...progressive.querySelectorAll<HTMLElement>('[data-completed]')];
    let previousPassed = true;
    for (const marker of markers) {
      const id = marker.dataset.completed!;
      const done = isDone(id);
      const item = marker.closest<HTMLElement>('li');
      const isCurrent = Boolean(item?.querySelector('a[aria-current="page"]'));
      const unlocked = previousPassed || done || isCurrent;
      if (item) item.hidden = !unlocked;
      previousPassed = previousPassed && done;
    }
    const groups = [...progressive.querySelectorAll<HTMLDetailsElement>('details')].reverse();
    for (const group of groups) {
      const hasVisibleLesson = [...group.querySelectorAll<HTMLElement>('[data-completed]')]
        .some((marker) => !marker.closest<HTMLElement>('li')?.hidden);
      const item = group.closest<HTMLElement>('li');
      if (item) item.hidden = !hasVisibleLesson;
      if (hasVisibleLesson) group.open = true;
    }
  }
  for (const note of document.querySelectorAll<HTMLElement>('[data-storage-warning]')) {
    note.hidden = !storageUnavailable;
  }
}

for (const checkbox of lessonCheckboxes) {
  checkbox.addEventListener('change', () => {
    const id = checkbox.dataset.lesson!;
    try {
      if (checkbox.checked) localStorage.setItem(storageKey + id, 'true');
      else localStorage.removeItem(storageKey + id);
      sessionValues.delete(id);
    } catch {
      sessionValues.set(id, checkbox.checked);
      storageUnavailable = true;
    }
    renderProgress();
  });
}

window.addEventListener('storage', (event) => {
  if (event.key === null || event.key.startsWith(storageKey)) renderProgress();
});
window.addEventListener('pageshow', renderProgress);
renderProgress();
