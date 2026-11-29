import { normalize } from "./opportunity-browser.js";

/** Filter keys written to / read from the page URL. */
export const TRAINING_FILTER_KEYS = ["query", "topic", "format", "cost"];

export function matchesTraining(data, filters) {
  const cost = filters.cost;
  return (
    normalize(data.search).includes(normalize(filters.query)) &&
    (!filters.topic || data.topic === filters.topic) &&
    (!filters.format || data.format === filters.format) &&
    (!cost ||
      (cost === "free-or-partial"
        ? data.cost === "free" || data.cost === "partial"
        : data.cost === cost))
  );
}

export function initTrainingBrowser() {
  const form = document.querySelector("#training-filters");
  const cards = [...document.querySelectorAll("[data-training-card]")];
  if (!form || !cards.length) return;

  const pageSize = 10;
  let currentPage = 1;
  const controls = {
    query: form.querySelector("#training-search"),
    topic: form.querySelector("#training-topic"),
    format: form.querySelector("#training-format"),
    cost: form.querySelector("#training-cost"),
  };
  const results = document.querySelector("#training-results");
  const empty = document.querySelector("#training-empty");
  const list = document.querySelector("#training-list");
  const pagination = document.querySelector("#training-pagination");
  const paginationPages = pagination?.querySelector("[data-pagination-pages]");
  const previousButton = pagination?.querySelector("[data-pagination-previous]");
  const nextButton = pagination?.querySelector("[data-pagination-next]");

  // Initial state from the URL, so a filtered view can be shared.
  const params = new URLSearchParams(window.location.search);
  for (const key of TRAINING_FILTER_KEYS) {
    const value = params.get(key) || "";
    const control = controls[key];
    if (control.tagName === "SELECT") {
      if ([...control.options].some((option) => option.value === value)) control.value = value;
    } else {
      control.value = value;
    }
  }

  const currentFilters = () =>
    Object.fromEntries(Object.entries(controls).map(([key, control]) => [key, control.value]));

  const renderPagination = (pageCount) => {
    if (!pagination || !paginationPages || !previousButton || !nextButton) return;
    pagination.hidden = pageCount <= 1;
    previousButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === pageCount;
    paginationPages.replaceChildren();
    for (let page = 1; page <= pageCount; page += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = String(page);
      button.setAttribute("aria-label", `Faqja ${page}`);
      if (page === currentPage) button.setAttribute("aria-current", "page");
      button.addEventListener("click", () => goToPage(page));
      paginationPages.append(button);
    }
  };

  const render = (resetPage = false) => {
    if (resetPage) currentPage = 1;
    const filters = currentFilters();
    const matching = cards.filter((card) => matchesTraining(card.dataset, filters));
    const count = matching.length;
    const pageCount = Math.max(1, Math.ceil(count / pageSize));
    currentPage = Math.min(currentPage, pageCount);
    const firstIndex = (currentPage - 1) * pageSize;
    const pageCards = matching.slice(firstIndex, firstIndex + pageSize);
    const visible = new Set(pageCards);
    pageCards.forEach((card, index) => {
      const number = card.querySelector(".opportunity-card__index");
      if (number) number.textContent = String(firstIndex + index + 1).padStart(2, "0");
    });
    cards.forEach((card) => {
      card.hidden = !visible.has(card);
    });
    results.textContent = count
      ? `${count} trajnime · Faqja ${currentPage} nga ${pageCount}`
      : "0 trajnime";
    empty.hidden = count !== 0;
    renderPagination(pageCount);

    const search = new URLSearchParams(window.location.search);
    for (const key of TRAINING_FILTER_KEYS) {
      const value = (filters[key] || "").trim();
      if (value) search.set(key, value);
      else search.delete(key);
    }
    const query = search.toString() ? `?${search}` : "";
    if (query !== window.location.search) {
      history.replaceState(history.state, "", `${window.location.pathname}${query}${window.location.hash}`);
    }
  };

  const goToPage = (page) => {
    currentPage = page;
    render();
    list?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  form.addEventListener("input", () => render(true));
  form.addEventListener("change", () => render(true));
  form.addEventListener("reset", () => requestAnimationFrame(() => render(true)));
  document.querySelector("#training-empty-reset")?.addEventListener("click", () => form.reset());
  previousButton?.addEventListener("click", () => goToPage(currentPage - 1));
  nextButton?.addEventListener("click", () => goToPage(currentPage + 1));
  render();
}
