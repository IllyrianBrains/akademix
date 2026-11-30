/** Runs `start` once, when `target` is about to scroll into view. */
export function whenNearViewport(target: HTMLElement, start: () => void) {
  if (!("IntersectionObserver" in window)) return start();
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      start();
    },
    { rootMargin: "400px 0px" },
  );
  observer.observe(target);
}
