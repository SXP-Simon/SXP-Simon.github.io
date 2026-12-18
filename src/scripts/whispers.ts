import { WHISPERS } from "@/data/subahibi";

let started = false;

/** 不定期在屏幕边缘浮现、打字、然后撕裂消失的电波低语 */
export function initWhispers() {
  if (started) return;
  const root = document.querySelector<HTMLElement>(".whispers");
  if (!root) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  started = true;

  let active = 0;
  let last = -1;

  const pick = () => {
    let i: number;
    do i = Math.floor(Math.random() * WHISPERS.length);
    while (i === last && WHISPERS.length > 1);
    last = i;
    return WHISPERS[i];
  };

  function spawn() {
    if (
      document.hidden ||
      document.documentElement.dataset.fx === "calm" ||
      document.querySelector("night-broadcast") ||
      active >= 2
    ) {
      return schedule();
    }
    active++;
    const text = pick();
    const el = document.createElement("div");
    const vertical = Math.random() < 0.42;
    el.className = "whisper" + (vertical ? " v" : "");

    const toc = document.querySelector<HTMLElement>(
      "aside[aria-label], .toc-sidebar"
    );
    const rightBlocked = !!toc && toc.offsetParent !== null;
    const edge = Math.random();

    if (vertical) {
      const useLeft = rightBlocked ? true : edge < 0.5;
      el.style.left =
        (useLeft ? 1.4 + Math.random() * 3.2 : 92.5 + Math.random() * 3.5) +
        "vw";
      el.style.top = 16 + Math.random() * 38 + "vh";
    } else {
      el.style.left = 3 + Math.random() * 52 + "vw";
      el.style.top =
        (edge < 0.5 ? 11 + Math.random() * 7 : 84 + Math.random() * 7) + "vh";
    }

    const span = document.createElement("span");
    const cursor = document.createElement("i");
    cursor.className = "cursor";
    el.append(span, cursor);
    root!.append(el);

    const chars = Array.from(text);
    let n = 0;
    const type = window.setInterval(() => {
      span.textContent = chars.slice(0, ++n).join("");
      if (n >= chars.length) {
        window.clearInterval(type);
        window.setTimeout(() => {
          el.classList.add("out");
          window.setTimeout(() => {
            el.remove();
            active = Math.max(0, active - 1);
          }, 650);
        }, 2500);
      }
    }, 88);
    schedule();
  }

  function schedule() {
    window.setTimeout(spawn, 8000 + Math.random() * 9500);
  }

  window.setTimeout(spawn, 4200);
}
