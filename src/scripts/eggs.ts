/** 键盘彩蛋、Logo 连点彩蛋与控制台留言 */

let initialized = false;

export function denpaToast(msg: string, ms = 3200) {
  document.querySelector(".denpa-toast")?.remove();
  const el = document.createElement("div");
  el.className = "denpa-toast";
  el.textContent = msg;
  document.body.append(el);
  window.setTimeout(() => el.remove(), ms);
}

export function triggerDiscontinuity(text = "不連続存在") {
  const el = document.createElement("div");
  el.className = "discontinuity";
  const span = document.createElement("span");
  span.textContent = text;
  el.append(span);
  document.body.append(el);
  window.setTimeout(() => el.remove(), 1500);
}

export function triggerEgg(code: "sora" | "alice" | "kofuku" | "0720") {
  const html = document.documentElement;
  if (code === "sora") {
    if (html.classList.contains("falling")) return;
    html.classList.add("falling");
    denpaToast("空に落ちていく——");
    window.setTimeout(() => html.classList.remove("falling"), 4200);
  } else if (code === "alice") {
    html.classList.remove("rabbit-hole");
    void html.offsetWidth;
    html.classList.add("rabbit-hole");
    denpaToast("Down the Rabbit-Hole ……");
    window.setTimeout(() => html.classList.remove("rabbit-hole"), 3300);
  } else if (code === "kofuku") {
    document.dispatchEvent(new CustomEvent("subahibi:sunflower"));
    denpaToast("幸福に生きよ！");
  } else if (code === "0720") {
    triggerDiscontinuity("7月20日");
  }
}

export function initEggs() {
  if (initialized) return;
  initialized = true;

  let buf = "";
  const map: Record<string, () => void> = {
    sora: () => triggerEgg("sora"),
    alice: () => triggerEgg("alice"),
    kofuku: () => triggerEgg("kofuku"),
    koufuku: () => triggerEgg("kofuku"),
    "0720": () => triggerEgg("0720"),
  };

  window.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement | null;
    if (
      t &&
      (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))
    ) {
      return;
    }
    if (e.key.length !== 1) return;
    buf = (buf + e.key.toLowerCase()).slice(-12);
    for (const k of Object.keys(map)) {
      if (buf.endsWith(k)) {
        map[k]();
        buf = "";
        break;
      }
    }
  });

  // Delegated 5x logo click so it survives View Transitions
  let clicks = 0;
  let timer = 0;
  document.addEventListener("click", e => {
    const logo = (e.target as Element | null)?.closest("[data-logo]");
    if (!logo) return;
    clicks++;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      clicks = 0;
    }, 900);
    if (clicks >= 5) {
      e.preventDefault();
      clicks = 0;
      triggerDiscontinuity("不連続存在");
    }
  });

  document.addEventListener("subahibi:egg", event => {
    const detail = (event as CustomEvent<string>).detail;
    if (
      detail === "sora" ||
      detail === "alice" ||
      detail === "kofuku" ||
      detail === "0720"
    ) {
      triggerEgg(detail);
    }
  });

  const css =
    "font: 13px/1.8 serif; color: #f4c34d; background:#06071a; padding:6px 12px;";
  // eslint-disable-next-line no-console -- Intentional Subahibi denpa easter egg greeting in DevTools.
  console.log(
    "%cHelian Nuits · 素晴らしき日々 ～不連続存在～\n%c你也听见电波了吗？试着在页面上输入：sora / alice / kofuku / 0720，或按 Ctrl+K 呼出电波指令面板。",
    css + "font-size:18px;",
    css
  );
}
