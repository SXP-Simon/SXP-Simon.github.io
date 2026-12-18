const THEME_KEY = "theme";
const LIGHT = "light";
const DARK = "dark";

function getForcedTheme(): string | null {
  const forced = document.documentElement.dataset.forcedTheme;
  return forced === LIGHT || forced === DARK ? forced : null;
}

function getPreferredTheme(): string {
  const forced = getForcedTheme();
  if (forced) return forced;
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === LIGHT || stored === DARK) return stored;
  } catch {
    // ignore storage errors
  }
  return DARK;
}

let themeValue: string =
  (window as unknown as { __theme?: { value: string } }).__theme?.value ??
  getPreferredTheme();

function reflect(): void {
  const root = document.documentElement;
  const active = getForcedTheme() ?? themeValue;
  root.setAttribute("data-theme", active);
  root.classList.toggle("dark", active === DARK);

  document
    .querySelectorAll<HTMLButtonElement>("#theme-btn, [data-theme-toggle]")
    .forEach(btn => {
      btn.setAttribute("aria-pressed", String(active === DARK));
      btn.dataset.state = active === DARK ? "night" : "day";
    });

  const bg = window.getComputedStyle(document.body).backgroundColor;
  document
    .querySelector("meta[name='theme-color']")
    ?.setAttribute("content", bg || (active === DARK ? "#06071a" : "#d8ecf8"));

  document.dispatchEvent(new CustomEvent("subahibi:theme", { detail: active }));
}

function persist(): void {
  try {
    localStorage.setItem(THEME_KEY, themeValue);
  } catch {
    // ignore storage errors
  }
  reflect();
}

export function toggleTheme(): void {
  if (getForcedTheme()) return;
  themeValue = themeValue === LIGHT ? DARK : LIGHT;
  persist();
}

let bound = false;
function setup(): void {
  themeValue = getPreferredTheme();
  reflect();

  if (!bound) {
    bound = true;
    document.addEventListener("click", event => {
      const btn = (event.target as Element | null)?.closest(
        "#theme-btn, [data-theme-toggle]"
      );
      if (btn) toggleTheme();
    });
    document.addEventListener("subahibi:toggle-theme", () => toggleTheme());
  }
}

setup();

document.addEventListener("astro:after-swap", setup);

document.addEventListener("astro:before-swap", event => {
  const newDoc = (event as { newDocument: Document }).newDocument;
  const forced = newDoc.documentElement.dataset.forcedTheme;
  const currentTheme =
    forced === LIGHT || forced === DARK
      ? forced
      : (() => {
          try {
            return localStorage.getItem(THEME_KEY);
          } catch {
            return null;
          }
        })() ||
        document.documentElement.getAttribute("data-theme") ||
        DARK;

  newDoc.documentElement.setAttribute("data-theme", currentTheme);
  newDoc.documentElement.classList.toggle("dark", currentTheme === DARK);

  const fx = document.documentElement.dataset.fx;
  if (fx) newDoc.documentElement.dataset.fx = fx;

  const color = document
    .querySelector("meta[name='theme-color']")
    ?.getAttribute("content");
  if (color) {
    newDoc
      .querySelector("meta[name='theme-color']")
      ?.setAttribute("content", color);
  }
});

window.addEventListener("storage", event => {
  if (event.key === THEME_KEY || event.key === null) {
    themeValue = getPreferredTheme();
    reflect();
  }
});
