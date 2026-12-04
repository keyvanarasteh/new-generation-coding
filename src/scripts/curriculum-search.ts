const search = document.querySelector<HTMLElement>('[data-curriculum-search]');
const field = search?.querySelector<HTMLInputElement>('input');
const status = search?.querySelector<HTMLElement>('[role="status"]');
const root = document.querySelector<HTMLUListElement>('.home-curriculum .topic-list-root');

if (search && field && status && root) {
  const locale = document.documentElement.lang;
  const numbers = new Intl.NumberFormat(locale);
  const original = new Map<HTMLDetailsElement, boolean>();

  function normalize(value: string) {
    return value.toLocaleLowerCase(locale).normalize('NFKD')
      .replace(/\p{Mark}|\u0640/gu, '')
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[\u200c\u200d]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const lessons = Array.from(root.querySelectorAll<HTMLAnchorElement>('.lesson-row a'), (link) => {
    const row = link.closest<HTMLLIElement>('li')!;
    const topics: HTMLDetailsElement[] = [];
    for (let node = row.parentElement; node && node !== root; node = node.parentElement) {
      if (node instanceof HTMLDetailsElement) topics.push(node);
    }
    const labels = topics.map((topic) => topic.querySelector('summary')!.textContent);
    return { row, topics, text: normalize([...labels, link.textContent].join(' ')) };
  });

  const topics = [...new Set(lessons.flatMap((lesson) => lesson.topics))];
  const entries = new Map(topics.map((topic) => [topic, topic.closest<HTMLLIElement>('li')!]));
  search.hidden = false;

  function filter() {
    const words = normalize(field!.value).split(' ').filter(Boolean);
    if (words.length === 0) {
      for (const { row } of lessons) row.hidden = false;
      for (const [topic, entry] of entries) {
        entry.hidden = false;
        topic.open = original.get(topic) ?? topic.open;
      }
      original.clear();
      status!.textContent = '';
      return;
    }

    const matches = new Set<HTMLDetailsElement>();
    let count = 0;
    for (const { row, topics, text } of lessons) {
      const match = words.every((word) => text.includes(word));
      row.hidden = !match;
      if (match) {
        count += 1;
        for (const topic of topics) matches.add(topic);
      }
    }
    for (const [topic, entry] of entries) {
      if (!original.has(topic)) original.set(topic, topic.open);
      entry.hidden = !matches.has(topic);
      topic.open = matches.has(topic);
    }
    status!.textContent = count === 0 ? search!.dataset.empty! :
      search!.dataset.results!.replace('{count}', numbers.format(count));
  }

  field.addEventListener('input', filter);
  field.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && field.value) {
      field.value = '';
      filter();
    }
  });
  window.addEventListener('pageshow', filter);
  filter();
}
