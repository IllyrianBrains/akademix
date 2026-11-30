import { canonicalCountry } from "../data/countries.js";
import { groupForField } from "../data/field-groups.js";
import { profileOf } from "../data/profiles.js";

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

/** A filter value as a list: a string, a list or nothing are all accepted. */
const toList = (value) => [value ?? []].flat().filter((item) => item.trim());

/** Filters with several choices; a listing matches any of them unless set to all. */
export const MULTI_FILTER_KEYS = ["category", "profile", "field", "location", "deadline"];

/** Filters that can require all choices. */
export const MATCH_KEYS = ["profileMatch", "categoryMatch", "fieldMatch"];

export function matchesOpportunity(data, filters, today = new Date()) {
  const state = deadlineState(data.deadline, today);
  const any = (selected, matches, mode) => {
    const values = toList(selected);
    if (mode === "all") return values.every(matches);
    return !values.length || values.some(matches);
  };
  return (
    normalize(data.search).includes(normalize(filters.query)) &&
    any(filters.profile, (value) => (data.profile || "").split("|").includes(value), filters.profileMatch) &&
    any(filters.category, (value) => (data.category || "").split("|").includes(value), filters.categoryMatch) &&
    any(filters.field, (value) => (data.fields || "").split("|").includes(value), filters.fieldMatch) &&
    any(filters.location, (value) => data.country === value) &&
    (!filters.network || data.network === filters.network) &&
    (!filters.city || normalize(data.city) === normalize(filters.city)) &&
    any(filters.deadline, (value) =>
      value === "open"
        ? state !== "passed" && state !== "unknown"
        : state === value)
  );
}

/**
 * How well a matching listing fits the filters, most important first: its title
 * answers the search, its deadline has not passed, it has more of the selected
 * choices, and it is for little else besides them.
 */
export function fitScore(data, filters, today = new Date()) {
  const query = normalize(filters.query);
  const title = normalize(data.title);
  const inTitle = !query || !title.includes(query) ? 0 : title === query ? 2 : 1;
  let hits = 0;
  let focus = 0;
  for (const [key, value] of [["profile", data.profile], ["category", data.category], ["field", data.fields]]) {
    const selected = toList(filters[key]);
    if (!selected.length) continue;
    const own = (value || "").split("|").filter(Boolean);
    const shared = own.filter((item) => selected.includes(item)).length;
    hits += shared;
    if (own.length) focus += shared / own.length;
  }
  return [inTitle, deadlineState(data.deadline, today) === "passed" ? 0 : 1, hits, focus];
}

/** The items with the best fit first; equal fits keep their order. */
export function sortByFit(items, filters, today = new Date(), dataOf = (item) => item) {
  return items
    .map((item) => ({ item, score: fitScore(dataOf(item), filters, today) }))
    .sort((a, b) => {
      const index = a.score.findIndex((value, at) => value !== b.score[at]);
      return index < 0 ? 0 : b.score[index] - a.score[index];
    })
    .map(({ item }) => item);
}

/** Filter keys that are written to / read from the page URL. */
export const URL_FILTER_KEYS = ["query", "profile", "category", "field", "location", "deadline", "network", "city", ...MATCH_KEYS];

/** Builds the search string for a filter state, keeping unrelated params. */
export function filtersToSearch(filters, currentSearch = "") {
  const params = new URLSearchParams(currentSearch);
  for (const key of URL_FILTER_KEYS) {
    // Several choices repeat the key, as labels can contain commas.
    params.delete(key);
    for (const value of toList(filters[key])) params.append(key, value.trim());
  }
  const search = params.toString();
  return search ? `?${search}` : "";
}

export function initOpportunityBrowser() {
  const form = document.querySelector("#opportunity-filters");
  const cards = [...document.querySelectorAll("[data-opportunity-card]")];
  if (!form || !cards.length) return;

  // Similar schemes share a block, e.g. ERC. Most blocks hold a single card.
  const blocks = [...document.querySelectorAll("[data-opportunity-group]")].map((element) => ({
    element,
    cards: cards.filter((card) => element.contains(card)),
  }));
  // Same order as compareOpportunities, for the block leads.
  const deadlineRank = ({ dataset: { deadline } }) => {
    const state = deadlineState(deadline);
    return state === "unknown" ? 1 : state === "passed" ? 2 : 0;
  };
  const byDeadline = (a, b) => {
    const rank = deadlineRank(a);
    if (rank !== deadlineRank(b)) return rank - deadlineRank(b);
    const order = a.dataset.deadline.localeCompare(b.dataset.deadline);
    return rank === 2 ? -order : order;
  };
  /** Moves elements into the given order only when it changed. */
  const arrange = (parent, elements) => {
    const current = [...parent.children].filter((child) => elements.includes(child));
    if (elements.some((element, index) => current[index] !== element)) parent.append(...elements);
  };

  // Pages count blocks, so a block is never split between pages.
  const pageSize = 10;
  let currentPage = 1;
  // City filter has no form control; it is set from the map or the graph and
  // shown as a removable chip.
  let city = "";

  const controls = {
    query: form.querySelector("#opportunity-search"),
    category: form.querySelector("#opportunity-category"),
    profile: form.querySelector("#opportunity-profile"),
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

  const boxesOf = (control) => [...control.querySelectorAll("input[type=checkbox]")];
  const readMulti = (key) => boxesOf(controls[key]).filter((box) => box.name === key && box.checked).map((box) => box.value);
  const setMulti = (key, values) => {
    const wanted = new Set(toList(values).map(normalize));
    for (const box of boxesOf(controls[key]).filter(({ name }) => name === key)) box.checked = wanted.has(normalize(box.value));
  };
  const matchRadios = (key) => [...form.querySelectorAll(`input[name="${key}"]`)];
  const readMatch = (key) => matchRadios(key).find((radio) => radio.checked)?.value ?? "";
  const setMatch = (key, value) => {
    for (const radio of matchRadios(key)) radio.checked = radio.value === (value === "all" ? "all" : "");
  };
  const showMultiValue = (control) => {
    const checked = boxesOf(control).filter((box) => box.checked);
    const first = checked[0]?.nextElementSibling.textContent;
    control.querySelector("[data-multi-value]").textContent = !checked.length
      ? control.dataset.placeholder
      : checked.length === 1 ? first : `${first} +${checked.length - 1}`;
    control.classList.toggle("is-active", checked.length > 0);
  };

  // One filter list is open at a time; Escape or a click elsewhere closes it.
  const lists = MULTI_FILTER_KEYS.map((key) => controls[key]);
  const closeLists = (except) => {
    for (const item of lists) if (item !== except) item.open = false;
  };
  document.addEventListener("click", (event) => closeLists(event.target.closest?.("[data-multi-filter]")));
  for (const item of lists) {
    item.addEventListener("focusin", () => closeLists(item));
    item.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !item.open) return;
      item.open = false;
      item.querySelector("summary").focus();
    });
  }

  /** Applies a filter object to the controls; missing keys are cleared. */
  const applyFilters = (filters) => {
    controls.query.value = filters.query || "";
    setSelect(controls.network, filters.network || "");
    setMulti("location", toList(filters.location).map(canonicalCountry));
    setMulti("deadline", filters.deadline);
    // Older links have profiles such as Master among the fields.
    const fields = toList(filters.field);
    for (const key of MATCH_KEYS) setMatch(key, filters[key]);
    setMulti("category", filters.category);
    setMulti("profile", [...toList(filters.profile), ...fields.map(profileOf)]);
    setMulti("field", fields.filter((field) => !profileOf(field)).map(groupForField));
    city = (filters.city || "").trim();
  };

  // Initial state from the URL (also used by the hero search form).
  const params = new URLSearchParams(window.location.search);
  const initial = Object.fromEntries(URL_FILTER_KEYS.map((k) => [k, MULTI_FILTER_KEYS.includes(k) ? params.getAll(k) : params.get(k) || ""]));
  applyFilters(initial);
  // A free-text "Ku" from the hero that is not an exact location joins the search.
  if (initial.location.length && !readMulti("location").length) {
    controls.query.value = [initial.query, ...initial.location].filter(Boolean).join(" ");
  }

  const currentFilters = () => ({
    ...Object.fromEntries(
      Object.entries(controls).map(([key, control]) => [key, MULTI_FILTER_KEYS.includes(key) ? readMulti(key) : control.value]),
    ),
    ...Object.fromEntries(MATCH_KEYS.map((key) => [key, readMatch(key)])),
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
      const active = [...MULTI_FILTER_KEYS, "network"].flatMap((key) => toList(filters[key])).length;
      filterLabel.textContent = active ? `Filtrat (${active})` : "Filtrat";
    }
    lists.forEach(showMultiValue);
    const matchingCards = cards.filter((card) =>
      matchesOpportunity(card.dataset, filters),
    );
    const count = matchingCards.length;
    const matching = new Set(matchingCards);
    // Within a block the best fit comes first; blocks follow its deadline.
    const matchingBlocks = blocks
      .map((block) => ({
        ...block,
        visible: sortByFit(block.cards.filter((card) => matching.has(card)), filters, undefined, (card) => card.dataset),
      }))
      .filter(({ visible }) => visible.length)
      .sort((a, b) => byDeadline(a.visible[0], b.visible[0]));
    const pageCount = Math.max(1, Math.ceil(matchingBlocks.length / pageSize));
    currentPage = Math.min(currentPage, pageCount);
    const firstIndex = (currentPage - 1) * pageSize;
    const pageBlocks = matchingBlocks.slice(firstIndex, firstIndex + pageSize);
    const shown = new Set(pageBlocks.map(({ element }) => element));
    for (const { element } of blocks) element.hidden = !shown.has(element);
    if (list) arrange(list, matchingBlocks.map(({ element }) => element));
    pageBlocks.forEach(({ element, cards: members, visible }, index) => {
      for (const card of members) card.hidden = !matching.has(card);
      arrange(element, visible);
      visible.forEach((card, position) => {
        card.classList.toggle("is-stacked", position > 0);
        card.style.setProperty("--stack", String(visible.length - position));
      });
      // Number blocks by their position in the filtered list, not the full catalogue.
      const number = visible[0].querySelector(".opportunity-card__index");
      if (number) number.textContent = String(firstIndex + index + 1).padStart(2, "0");
      element.classList.toggle("is-stack", visible.length > 1);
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
  // event. Search, field, location and city are replaced; category, profile, date and network stay.
  document.addEventListener("akademix:set-filters", (event) => {
    const detail = event.detail || {};
    const kept = currentFilters();
    applyFilters({ category: kept.category, profile: kept.profile, categoryMatch: kept.categoryMatch, profileMatch: kept.profileMatch, deadline: kept.deadline, network: kept.network, ...detail });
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
