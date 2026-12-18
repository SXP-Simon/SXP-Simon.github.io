/**
 * 极轻氛围画布：仅在标注 data-sky="on" 的视觉页渲染稀疏星点与缓慢飘落的白羽，
 * 在文章阅读页自动停绘以保证零干扰。
 */

type Feather = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  sway: number;
  phase: number;
  kind: "feather" | "petal";
  life: number;
};

let initialized = false;

export function initSky() {
  if (initialized) return;
  const canvas = document.getElementById("sky") as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  initialized = true;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0;
  let h = 0;
  let dpr = 1;
  const feathers: Feather[] = [];
  let running = true;

  const isNight = () => document.documentElement.dataset.theme !== "light";
  const isEnabled = () => document.documentElement.dataset.sky === "on";

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas!.width = w * dpr;
    canvas!.height = h * dpr;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnFeather(top = true, kind: Feather["kind"] = "feather") {
    const size =
      kind === "petal" ? 6 + Math.random() * 6 : 8 + Math.random() * 11;
    feathers.push({
      x: Math.random() * w,
      y: top ? -32 - Math.random() * h * 0.25 : Math.random() * h,
      vx: (Math.random() - 0.5) * 0.2,
      vy:
        kind === "petal"
          ? 0.65 + Math.random() * 0.9
          : 0.18 + Math.random() * 0.28,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.012,
      size,
      sway: 0.25 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      kind,
      life: kind === "petal" ? 1 : Infinity,
    });
  }

  const featherTarget = () => (w < 700 ? 4 : 7);

  function drawFeather(f: Feather, night: boolean) {
    const c = ctx!;
    c.save();
    c.translate(f.x, f.y);
    c.rotate(f.rot);
    const s = f.size;
    if (f.kind === "petal") {
      c.fillStyle = `rgba(226, 180, 109, ${0.75 * Math.min(1, f.life)})`;
      c.beginPath();
      c.ellipse(0, 0, s * 0.35, s, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
      return;
    }
    c.fillStyle = night
      ? "rgba(232, 236, 244, 0.32)"
      : "rgba(90, 105, 130, 0.18)";
    c.beginPath();
    c.moveTo(0, -s);
    c.bezierCurveTo(s * 0.4, -s * 0.58, s * 0.36, s * 0.34, 0, s * 0.78);
    c.bezierCurveTo(-s * 0.28, s * 0.28, -s * 0.34, -s * 0.52, 0, -s);
    c.fill();
    c.restore();
  }

  function frame() {
    if (!running) return;
    const c = ctx!;
    c.clearRect(0, 0, w, h);

    const hasPetals = feathers.some(f => f.kind === "petal");
    if (isEnabled() || hasPetals) {
      const night = isNight();
      for (let i = feathers.length - 1; i >= 0; i--) {
        const f = feathers[i];
        if (!isEnabled() && f.kind === "feather") continue;
        if (!reduce) {
          f.phase += 0.01;
          f.x += f.vx + Math.sin(f.phase) * f.sway;
          f.y += f.vy;
          f.rot += f.vr;
          if (f.kind === "petal" && f.y > h * 0.75) f.life -= 0.02;
        }
        drawFeather(f, night);
        if (f.y > h + 40 || f.life <= 0 || f.x < -80 || f.x > w + 80) {
          feathers.splice(i, 1);
        }
      }
      const featherCount = feathers.filter(f => f.kind === "feather").length;
      if (
        !reduce &&
        isEnabled() &&
        featherCount < featherTarget() &&
        Math.random() < 0.015
      ) {
        spawnFeather(true);
      }
    }

    if (!reduce) requestAnimationFrame(frame);
  }

  resize();
  for (let i = 0; i < featherTarget(); i++) spawnFeather(false);

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    const was = running;
    running = !document.hidden;
    if (running && !was && !reduce) requestAnimationFrame(frame);
  });
  document.addEventListener("subahibi:sunflower", () => {
    for (let i = 0; i < 65; i++) spawnFeather(true, "petal");
    if (reduce) requestAnimationFrame(frame);
  });

  requestAnimationFrame(frame);
}
