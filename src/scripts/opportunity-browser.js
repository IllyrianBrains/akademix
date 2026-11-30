import { canonicalCountry } from "../data/countries.js";
import { groupForField } from "../data/field-groups.js";

export const normalize = (value = "") =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** Whole calendar days from today (UTC) to the deadline day: 0 = today, null = no date. */
export function daysUntil(deadline, today = new Date()) {
  if (!deadline) return null;
  const due = Date.parse(`${deadline}T00:00:00Z`);
  if (Number.isNaN(due)) return null;
  const now = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  return Math.round((due - now) / 86400000);
}

export function deadlineState(deadline, today = new Date()) {
  const days = daysUntil(deadline, today);
  if (days === null) return "unknown";
  if (days < 0) return "passed";
  if (days <= 30) return "next30";
  if (days <= 90) return "next90";
  return "open";
}

/** Short badge text for a deadline, or "" when no badge should show. */
export function deadlineBadge(deadline, today = new Date()) {
  const days = daysUntil(deadline, today);
  if (days === null || days > 30) return "";
  if (days < 0) return "Afati ka kaluar";
  if (days === 0) return "Mbyllet sot";
  if (days === 1) return "Mbyllet nesër";
  return `Mbyllet për ${days} ditë`;
}

export function matchesOpportunity(data, filters, today = new Date()) {
  const state = deadlineState(data.deadline, today);
  return (
    normalize(data.search).includes(normalize(filters.query)) &&
    (!filters.category || data.category === filters.category) &&
    (!filters.field ||
      (data.fields || "").split("|").includes(filters.field)) &&
    (!filters.location || data.country === filters.location) &&
    (!filters.network || data.network === filters.network) &&
    (!filters.city || normalize(data.city) === normalize(filters.city)) &&
    (!filters.deadline ||
      (filters.deadline === "open"
        ? state !== "passed" && state !== "unknown"
        : state === filters.deadline))
  );
}

/** Filter keys that are written to / read from the page URL. */
export const URL_FILTER_KEYS = ["query", "category", "field", "location", "deadline", "network", "city"];

/** Builds the search string for a filter state, keeping unrelated params. */
export function filtersToSearch(filters, currentSearch = "") {
  const params = new URLSearchParams(currentSearch);
  for (const key of URL_FILTER_KEYS) {
    const value = (filters[key] || "").trim();
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const search = params.toString();
  return search ? `?${search}` : "";
}

export function initOpportunityBrowser() {
  const form = document.querySelector("#opportunity-filters");
  const cards = [...document.querySelectorAll("[data-opportunity-card]")];
  if (!form || !cards.length) return;

  const pageSize = 10;
  let currentPage = 1;
  // City filter has no form control; it is set from the map or the graph and
  // shown as a removable chip.
  let city = "";

  const controls = {
    query: form.querySelector("#opportunity-search"),
    category: form.querySelector("#opportunity-category"),
    field: form.querySelector("#opportunity-field"),
    location: form.querySelector("#opportunity-location"),
    deadline: form.querySelector("#opportunity-deadline"),
    network: form.querySelector("#opportunity-network"),
  };
  const results = document.querySelector("#opportunity-results");
  const empty = document.querySelector("#opportunity-empty");
  const list = document.querySelector("#opportunity-list");
  const cityChip = document.querySelector("#opportunity-city-chip");
  const cityChipLabel = cityChip?.querySelector("[data-city-label]");
  const pagination = document.querySelector("#opportunity-pagination");
  const paginationPages = pagination?.querySelector("[data-pagination-pages]");
  const previousButton = pagination?.querySelector("[data-pagination-previous]");
  const nextButton = pagination?.querySelector("[data-pagination-next]");

  const filterToggle = form.querySelector("#opportunity-filter-toggle");
  const filterLabel = filterToggle?.querySelector("[data-filter-label]");
  if (filterToggle) {
    filterToggle.hidden = false;
    filterToggle.setAttribute("aria-expanded", "false");
    filterToggle.addEventListener("click", () => {
      const open = filterToggle.getAttribute("aria-expanded") === "true";
      filterToggle.setAttribute("aria-expanded", String(!open));
    });
  }

  // Deadline badges depend on the visitor's date, so they are filled in here.
  for (const card of cards) {
    const badge = card.querySelector("[data-deadline-badge]");
    if (!badge) continue;
    const text = deadlineBadge(card.dataset.deadline);
    badge.textContent = text;
    badge.hidden = !text;
    const days = daysUntil(card.dataset.deadline);
    badge.dataset.urgency = days === null || days < 0 ? "passed" : days <= 7 ? "soon" : "later";
  }

  const setSelect = (select, value) => {
    const wanted = normalize(value);
    const option = [...select.options].find((o) => normalize(o.value) === wanted);
    select.value = option ? option.value : "";
    return Boolean(option);
  };

  /** Applies a filter object to the controls; missing keys are cleared. */
  const applyFilters = (filters) => {
    controls.query.value = filters.query || "";
    setSelect(controls.location, canonicalCountry(filters.location || ""));
    for (const key of ["category", "deadline", "network"]) {
      setSelect(controls[key], filters[key] || "");
    }
    setSelect(controls.field, filters.field ? groupForField(filters.field) : "");
    city = (filters.city || "").trim();
  };

  // Initial state from the URL (also used by the hero search form).
  const params = new URLSearchParams(window.location.search);
  const initial = Object.fromEntries(URL_FILTER_KEYS.map((k) => [k, params.get(k) || ""]));
  applyFilters(initial);
  // A free-text "Ku" from the hero that is not an exact location joins the search.
  if (initial.location && !controls.location.value) {
    controls.query.value = [initial.query, initial.location].filter(Boolean).join(" ");
  }

  const currentFilters = () => ({
    ...Object.fromEntries(
      Object.entries(controls).map(([key, control]) => [key, control.value]),
    ),
    city,
  });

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
    if (filterLabel) {
      const active = ["category", "field", "location", "deadline", "network"].filter((key) => filters[key]).length;
      filterLabel.textContent = active ? `Filtrat (${active})` : "Filtrat";
    }
    const matchingCards = cards.filter((card) =>
      matchesOpportunity(card.dataset, filters),
    );
    const count = matchingCards.length;
    const pageCount = Math.max(1, Math.ceil(count / pageSize));
    currentPage = Math.min(currentPage, pageCount);
    const firstIndex = (currentPage - 1) * pageSize;
    const pageCards = matchingCards.slice(firstIndex, firstIndex + pageSize);
    const visibleCards = new Set(pageCards);
    // Number cards by their position in the filtered list, not the full catalogue.
    pageCards.forEach((card, index) => {
      const number = card.querySelector(".opportunity-card__index");
      if (number) number.textContent = String(firstIndex + index + 1).padStart(2, "0");
    });
    cards.forEach((card) => {
      card.hidden = !visibleCards.has(card);
    });
    results.textContent = count
      ? `${count} mundësi · Faqja ${currentPage} nga ${pageCount}`
      : "0 mundësi";
    empty.hidden = count !== 0;
    if (cityChip) {
      cityChip.hidden = !city;
      if (cityChipLabel) cityChipLabel.textContent = city;
    }
    renderPagination(pageCount);

    // Keep the URL shareable without adding history entries.
    const search = filtersToSearch(filters, window.location.search);
    if (search !== window.location.search) {
      history.replaceState(history.state, "", `${window.location.pathname}${search}${window.location.hash}`);
    }

    const filteredIds = matchingCards.map((card) => card.dataset.opportunityId);
    window.akademixOpportunityFilterIds = filteredIds;
    document.dispatchEvent(
      new CustomEvent("akademix:opportunities-filtered", {
        detail: { ids: filteredIds },
      }),
    );
  };

  const goToPage = (page) => {
    currentPage = page;
    render();
    list?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  // Other components (map popups, contact graph) set filters through this
  // event. Search, field, location and city are replaced; category, date and network stay.
  document.addEventListener("akademix:set-filters", (event) => {
    const detail = event.detail || {};
    const kept = currentFilters();
    applyFilters({ category: kept.category, deadline: kept.deadline, network: kept.network, ...detail });
    render(true);
  });

  form.addEventListener("input", () => render(true));
  form.addEventListener("change", () => render(true));
  form.addEventListener("reset", () =>
    requestAnimationFrame(() => {
      city = "";
      render(true);
    }),
  );
  cityChip?.querySelector("button")?.addEventListener("click", () => {
    city = "";
    render(true);
  });
  document.querySelector("#empty-reset")?.addEventListener("click", () => {
    form.reset();
  });
  previousButton?.addEventListener("click", () => goToPage(currentPage - 1));
  nextButton?.addEventListener("click", () => goToPage(currentPage + 1));
  render();
}

export function initOpportunityDialogs() {
  document.querySelectorAll("[data-dialog-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = document.getElementById(button.dataset.dialogTarget);
      if (dialog instanceof HTMLDialogElement) dialog.showModal();
    });
  });
  document.querySelectorAll(".opportunity-dialog").forEach((dialog) => {
    dialog
      .querySelector("[data-dialog-close]")
      ?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
}
