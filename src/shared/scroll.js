export const SCROLL_REQUEST_EVENT = "vky:scroll-request";

export function getStickyOffset() {
  const header = document.querySelector(".header");
  if (!header) return 88;
  const top = Number.parseFloat(window.getComputedStyle(header).top) || 0;
  return top + header.offsetHeight + 18;
}

export function scrollToSection(sectionName) {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const behavior = reduceMotion ? "auto" : "smooth";

  const begin = () => {
    window.dispatchEvent(
      new CustomEvent(SCROLL_REQUEST_EVENT, { detail: sectionName })
    );
  };

  if (sectionName === "home") {
    begin();
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const section = document.getElementById(sectionName);
  if (!section) return;

  const top =
    section.getBoundingClientRect().top + window.scrollY - getStickyOffset();

  begin();
  window.scrollTo({
    top: Math.max(0, top),
    behavior,
  });
}
