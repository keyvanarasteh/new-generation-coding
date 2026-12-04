const lessonMarkers = [...document.querySelectorAll<HTMLElement>('[data-completed]')];
const lessonCheckboxes = [...document.querySelectorAll<HTMLInputElement>('input[data-lesson]')];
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
  for (const marker of lessonMarkers) {
    const done = isDone(marker.dataset.completed!);
    marker.hidden = !done;
    if (done) completed += 1;
  }
  for (const checkbox of lessonCheckboxes) {
    checkbox.checked = isDone(checkbox.dataset.lesson!);
    checkbox.closest<HTMLElement>('[data-completion]')!.hidden = false;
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
