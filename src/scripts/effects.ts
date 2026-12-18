import { initSky } from "./sky";
import { initWhispers } from "./whispers";
import { initEggs, denpaToast } from "./eggs";

const FX_KEY = "subahibi-fx";

function syncFxButtons() {
  const calm = document.documentElement.dataset.fx === "calm";
  document
    .querySelectorAll<HTMLButtonElement>("[data-fx-toggle]")
    .forEach(b => {
      b.setAttribute("aria-pressed", String(!calm));
      b.dataset.state = calm ? "calm" : "denpa";
      b.title = calm
        ? "当前：纯净阅读（点击开启电波氛围）"
        : "当前：电波氛围（点击切换纯净阅读）";
    });
}

export function setFxMode(mode: "denpa" | "calm", notify = false) {
  document.documentElement.dataset.fx = mode;
  try {
    localStorage.setItem(FX_KEY, mode);
  } catch {
    // ignore storage restrictions
  }
  syncFxButtons();
  if (notify) {
    denpaToast(
      mode === "calm" ? "已切换 · 纯净阅读模式" : "信号接通 · 电波氛围已开启",
      2000
    );
  }
}

export function toggleFxMode(notify = true) {
  const next =
    document.documentElement.dataset.fx === "calm" ? "denpa" : "calm";
  setFxMode(next, notify);
}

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
    { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
  );
  els.forEach(el => revealObserver!.observe(el));
}

let clockTimer: number | undefined;
function initClock() {
  window.clearInterval(clockTimer);
  const tick = () => {
    const els = document.querySelectorAll<HTMLElement>("[data-clock]");
    if (!els.length) return;
    const d = new Date();
    const p = (n: number) => String(n).padStart(2, "0");
    const str = `2012.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
    els.forEach(el => {
      el.textContent = str;
    });
  };
  tick();
  clockTimer = window.setInterval(tick, 1000);
}

let boundGlobal = false;
function bindGlobalControls() {
  if (boundGlobal) return;
  boundGlobal = true;
  document.addEventListener("click", event => {
    const fxBtn = (event.target as Element | null)?.closest("[data-fx-toggle]");
    if (fxBtn) {
      toggleFxMode(true);
    }
  });
  document.addEventListener("subahibi:toggle-fx", () => toggleFxMode(true));
}

function mountPageEffects() {
  document.documentElement.classList.add("js");
  try {
    const savedFx = localStorage.getItem(FX_KEY);
    if (savedFx === "calm" || savedFx === "denpa") {
      document.documentElement.dataset.fx = savedFx;
    }
  } catch {
    // ignore
  }
  bindGlobalControls();
  syncFxButtons();
  initReveal();
  initClock();
  initSky();
  initWhispers();
  initEggs();
}

document.addEventListener("astro:page-load", mountPageEffects);
mountPageEffects();
