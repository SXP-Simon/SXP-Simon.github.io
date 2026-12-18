/** 隐蔽键盘彩蛋（不干扰正常阅读） */

let initialized = false;

export function denpaToast(msg: string, ms = 2600) {
  document.querySelector(".denpa-toast")?.remove();
  const el = document.createElement("div");
  el.className = "denpa-toast";
  el.textContent = msg;
  document.body.append(el);
  window.setTimeout(() => el.remove(), ms);
}

export function triggerEgg(code: "sora" | "alice" | "kofuku") {
  const html = document.documentElement;
  if (code === "sora") {
    if (html.classList.contains("falling")) return;
    html.classList.add("falling");
    denpaToast("向着天空坠落");
    window.setTimeout(() => html.classList.remove("falling"), 3600);
  } else if (code === "alice") {
    html.classList.remove("rabbit-hole");
    void html.offsetWidth;
    html.classList.add("rabbit-hole");
    denpaToast("坠入兔子洞");
    window.setTimeout(() => html.classList.remove("rabbit-hole"), 2900);
  } else if (code === "kofuku") {
    document.dispatchEvent(new CustomEvent("subahibi:sunflower"));
    denpaToast("愿你幸福地活下去");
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
}
