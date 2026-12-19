export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToId(id: string) {
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
  if (!id) {
    window.scrollTo({ top: 0, behavior });
    return true;
  }
  const element = document.getElementById(id);
  if (!element) return false;
  element.scrollIntoView({ behavior, block: "start" });
  return true;
}

function clearHash() {
  history.replaceState(null, "", location.pathname + location.search);
}

function isPlainLeftClick(event: MouseEvent) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

function handleAnchorClick(event: MouseEvent) {
  if (!isPlainLeftClick(event)) return;
  const anchor = (event.target as Element | null)?.closest?.('a[href^="#"]');
  if (!anchor) return;
  const id = decodeURIComponent((anchor.getAttribute("href") ?? "#").slice(1));
  if (id && !document.getElementById(id)) return;
  event.preventDefault();
  setTimeout(() => scrollToId(id), 0);
  if (location.hash) clearHash();
}

function scrollToInitialHash() {
  if (!location.hash) return;
  const id = decodeURIComponent(location.hash.slice(1));
  const go = () => {
    clearHash();
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
  };
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
}

export function setupCleanAnchors() {
  document.addEventListener("click", handleAnchorClick);
  scrollToInitialHash();
  return () => document.removeEventListener("click", handleAnchorClick);
}
