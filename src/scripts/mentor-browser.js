export const normalize = (value = '') =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export function matchesMentor(data, filters) {
  return (
    normalize(data.search).includes(normalize(filters.query)) &&
    (!filters.field ||
      (data.fields || '').split('|').includes(filters.field)) &&
    (!filters.city || data.city === filters.city) &&
    (!filters.available || data.available === filters.available)
  );
}

export function paginate(items, requestedPage, columns) {
  const size = Math.max(1, columns) * 4;
  const pages = Math.max(1, Math.ceil(items.length / size));
  const page = Math.max(1, Math.min(requestedPage, pages));
  const start = (page - 1) * size;
  return { page, pages, start, items: items.slice(start, start + size) };
}

export function initMentorBrowser() {
  const list = document.querySelector('#mentor-list');
  const controls = document.querySelector('#mentor-filters');
  if (!list || !controls) return;
  const cards = [...list.querySelectorAll('[data-mentor-card]')];
  const search = document.querySelector('#mentor-search');
  const field = document.querySelector('#mentor-field');
  const city = document.querySelector('#mentor-city');
  const available = document.querySelector('#mentor-available');
  const filterToggle = document.querySelector('#mentor-filter-toggle');
  const filterPanel = document.querySelector('#mentor-filter-panel');
  const filterCount = document.querySelector('#mentor-filter-count');
  const filterDone = document.querySelector('#mentor-filter-done');
  const mobileFilters = window.matchMedia('(max-width: 800px)');
  const setFiltersOpen = (open) => {
    filterPanel.hidden = mobileFilters.matches && !open;
    filterToggle.setAttribute('aria-expanded', String(open));
  };
  const syncFiltersLayout = () => {
    filterToggle.hidden = !mobileFilters.matches;
    filterDone.hidden = !mobileFilters.matches;
    setFiltersOpen(!mobileFilters.matches);
  };
  filterToggle.addEventListener('click', () =>
    setFiltersOpen(filterToggle.getAttribute('aria-expanded') !== 'true'),
  );
  const closeFilters = () => {
    setFiltersOpen(false);
    filterToggle.focus();
  };
  filterDone.addEventListener('click', closeFilters);
  filterPanel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileFilters.matches) closeFilters();
  });
  mobileFilters.addEventListener('change', syncFiltersLayout);
  syncFiltersLayout();
  const previous = document.querySelector('#mentor-previous');
  const next = document.querySelector('#mentor-next');
  const pagination = document.querySelector('#mentor-pagination');
  const results = document.querySelector('#mentor-results');
  const empty = document.querySelector('#mentor-empty');
  let page = 1;
  let columns = 0;
  const getColumns = () =>
    Math.max(
      1,
      getComputedStyle(list).gridTemplateColumns.split(/\s+/).filter(Boolean)
        .length,
    );
  const matching = () =>
    cards.filter((card) =>
      matchesMentor(card.dataset, {
        query: search.value,
        field: field.value,
        city: city.value,
        available: available.value,
      }),
    );
  const render = () => {
    const activeCount = [field, city, available].filter(
      (select) => select.value,
    ).length;
    filterCount.hidden = activeCount === 0;
    filterCount.textContent = String(activeCount);
    filterToggle.setAttribute(
      'aria-label',
      activeCount ? `Filtrat, ${activeCount} aktivë` : 'Filtrat',
    );
    columns = getColumns();
    const filtered = matching();
    const state = paginate(filtered, page, columns);
    page = state.page;
    const visible = new Set(state.items);
    cards.forEach((card) => {
      card.hidden = !visible.has(card);
    });
    empty.hidden = filtered.length !== 0;
    pagination.hidden = state.pages <= 1;
    previous.disabled = page === 1;
    next.disabled = page === state.pages;
    document.querySelector('#mentor-page').textContent =
      `Faqja ${page} nga ${state.pages}`;
    results.textContent = filtered.length
      ? `${state.start + 1}–${state.start + state.items.length} nga ${filtered.length} mentorë`
      : '0 mentorë';
  };
  const clearValues = () => {
    search.value = '';
    field.value = '';
    city.value = '';
    available.value = '';
  };
  const filter = () => {
    page = 1;
    render();
  };
  search.addEventListener('input', filter);
  [field, city, available].forEach((select) =>
    select.addEventListener('change', filter),
  );
  document.querySelector('#mentor-clear').addEventListener('click', () => {
    clearValues();
    filter();
  });
  const turnPage = (delta) => {
    page += delta;
    render();
    controls.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  previous.addEventListener('click', () => turnPage(-1));
  next.addEventListener('click', () => turnPage(1));
  const revealHash = () => {
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    const card = cards.find((item) => item.id === id);
    if (!card) return;
    clearValues();
    page = Math.floor(cards.indexOf(card) / (getColumns() * 4)) + 1;
    render();
    card.open = true;
    card.scrollIntoView({ block: 'start' });
  };
  window.addEventListener('hashchange', revealHash);
  new ResizeObserver(() => {
    if (columns !== getColumns()) {
      page = 1;
      render();
      revealHash();
    }
  }).observe(list);
  controls.hidden = false;
  render();
  revealHash();
}
