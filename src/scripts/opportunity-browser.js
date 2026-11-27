export const normalize = (value = "") =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export function deadlineState(deadline, today = new Date()) {
  if (!deadline) return "unknown";
  const end = new Date(`${deadline}T23:59:59Z`);
  const now = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()),
  );
  const days = Math.ceil((end - now) / 86400000);
  if (days < 0) return "passed";
  if (days <= 30) return "next30";
  if (days <= 90) return "next90";
  return "open";
}

export function matchesOpportunity(data, filters, today = new Date()) {
  const state = deadlineState(data.deadline, today);
  return (
    normalize(data.search).includes(normalize(filters.query)) &&
    (!filters.category || data.category === filters.category) &&
    (!filters.field ||
      (data.fields || "").split("|").includes(filters.field)) &&
    (!filters.location || data.location === filters.location) &&
    (!filters.deadline ||
      (filters.deadline === "open"
        ? state !== "passed" && state !== "unknown"
        : state === filters.deadline))
  );
}

export function initOpportunityBrowser() {
  const form = document.querySelector("#opportunity-filters");
  const cards = [...document.querySelectorAll("[data-opportunity-card]")];
  if (!form || !cards.length) return;

  const pageSize = 10;
  let currentPage = 1;

  const controls = {
    query: form.querySelector("#opportunity-search"),
    category: form.querySelector("#opportunity-category"),
    field: form.querySelector("#opportunity-field"),
    location: form.querySelector("#opportunity-location"),
    deadline: form.querySelector("#opportunity-deadline"),
  };
  const results = document.querySelector("#opportunity-results");
  const empty = document.querySelector("#opportunity-empty");
  const list = document.querySelector("#opportunity-list");
  const pagination = document.querySelector("#opportunity-pagination");
  const paginationPages = pagination?.querySelector("[data-pagination-pages]");
  const previousButton = pagination?.querySelector("[data-pagination-previous]");
  const nextButton = pagination?.querySelector("[data-pagination-next]");

  const params = new URLSearchParams(window.location.search);
  const location = normalize(params.get("location") || "");
  const locationOptions = [...controls.location.options];
  const matchedLocation = locationOptions.find(
    (option) => normalize(option.value) === location,
  );
  const requestedValues = {
    query: [params.get("query") || "", matchedLocation ? "" : location]
      .filter(Boolean)
      .join(" "),
    category: normalize(params.get("category") || ""),
    location: matchedLocation?.value || normalize(params.get("location") || ""),
  };
  Object.entries(requestedValues).forEach(([key, value]) => {
    const control = controls[key];
    if (!control || !value) return;
    if (control instanceof HTMLSelectElement) {
      const matchingOption = [...control.options].find(
        (option) => normalize(option.value) === value,
      );
      if (matchingOption) control.value = matchingOption.value;
      return;
    }
    control.value = value;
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
    const filters = Object.fromEntries(
      Object.entries(controls).map(([key, control]) => [key, control.value]),
    );
    const matchingCards = cards.filter((card) =>
      matchesOpportunity(card.dataset, filters),
    );
    const count = matchingCards.length;
    const pageCount = Math.max(1, Math.ceil(count / pageSize));
    currentPage = Math.min(currentPage, pageCount);
    const firstIndex = (currentPage - 1) * pageSize;
    const visibleCards = new Set(
      matchingCards.slice(firstIndex, firstIndex + pageSize),
    );
    cards.forEach((card) => {
      card.hidden = !visibleCards.has(card);
    });
    results.textContent = count
      ? `${count} mundësi · Faqja ${currentPage} nga ${pageCount}`
      : "0 mundësi";
    empty.hidden = count !== 0;
    renderPagination(pageCount);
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

  form.addEventListener("input", () => render(true));
  form.addEventListener("change", () => render(true));
  form.addEventListener("reset", () => requestAnimationFrame(() => render(true)));
  document.querySelector("#empty-reset")?.addEventListener("click", () => {
    form.reset();
    requestAnimationFrame(() => render(true));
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
