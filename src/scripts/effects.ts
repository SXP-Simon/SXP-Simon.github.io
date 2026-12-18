import { initSky } from "./sky";
import { initEggs } from "./eggs";

let revealObserver: IntersectionObserver | null = null;

function initReveal() {
  revealObserver?.disconnect();
  const els = document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("is-in"));
    return;
  }
  revealObserver = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -4% 0px", threshold: 0.04 }
  );
  els.forEach(el => revealObserver!.observe(el));
}

function mountPageEffects() {
  document.documentElement.classList.add("js");
  initReveal();
  initSky();
  initEggs();
}

document.addEventListener("astro:page-load", mountPageEffects);
mountPageEffects();
