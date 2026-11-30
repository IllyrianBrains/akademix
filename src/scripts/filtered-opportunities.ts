/**
 * Calls back with the ids of all opportunities matching the catalogue filters:
 * now, if the catalogue has already rendered, and whenever the matches change.
 * Changing the results page alone does not call back.
 */
export function onOpportunitiesFiltered(callback: (ids: Set<string>) => void) {
  let last: string | undefined;
  const notify = (ids: string[]) => {
    const key = ids.join("|");
    if (key === last) return;
    last = key;
    callback(new Set(ids));
  };
  document.addEventListener("akademix:opportunities-filtered", (event) => {
    notify((event as CustomEvent<{ ids: string[] }>).detail.ids);
  });
  const current = (window as Window & { akademixOpportunityFilterIds?: string[] }).akademixOpportunityFilterIds;
  if (current) notify(current);
}
