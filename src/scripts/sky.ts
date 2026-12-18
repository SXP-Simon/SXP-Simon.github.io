/**
 * 天空画布：銀河（dark）模式下的星空与流星，以及昼夜皆缓缓飘落的白色羽毛。
 * 触发 kofuku 彩蛋时会飘落金色向日葵花瓣。
 */

type Star = { x: number; y: number; r: number; tw: number; sp: number };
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
type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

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
  let stars: Star[] = [];
  const feathers: Feather[] = [];
  const meteors: Meteor[] = [];
  let mouseX = -9999;
  let mouseY = -9999;
  let lastMouseX = 0;
  let windX = 0;
  let nextMeteor = performance.now() + 4200;
  let running = true;
  let scrollY = window.scrollY;

  const isNight = () => document.documentElement.dataset.theme !== "light";
  const isCalm = () => document.documentElement.dataset.fx === "calm";

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas!.width = w * dpr;
    canvas!.height = h * dpr;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((w * h) / 5600);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() ** 3 * 1.6 + 0.25,
      tw: Math.random() * Math.PI * 2,
      sp: 0.5 + Math.random() * 2,
    }));
  }

  function spawnFeather(top = true, kind: Feather["kind"] = "feather") {
    const size =
      kind === "petal" ? 6 + Math.random() * 8 : 10 + Math.random() * 15;
    feathers.push({
      x: Math.random() * w,
      y: top ? -40 - Math.random() * h * 0.3 : Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy:
        kind === "petal"
          ? 0.72 + Math.random() * 1.15
          : 0.24 + Math.random() * 0.42,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.018,
      size,
      sway: 0.38 + Math.random() * 0.85,
      phase: Math.random() * Math.PI * 2,
      kind,
      life: kind === "petal" ? 1 : Infinity,
    });
  }

  const featherTarget = () => (isCalm() ? 4 : w < 700 ? 7 : 13);

  function drawFeather(f: Feather, night: boolean) {
    const c = ctx!;
    c.save();
    c.translate(f.x, f.y);
    c.rotate(f.rot);
    const s = f.size;
    if (f.kind === "petal") {
      c.fillStyle = `rgba(244, 195, 77, ${0.86 * Math.min(1, f.life)})`;
      c.shadowColor = "rgba(244,195,77,.7)";
      c.shadowBlur = 8;
      c.beginPath();
      c.ellipse(0, 0, s * 0.35, s, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
      return;
    }
    c.shadowColor = night ? "rgba(170,190,255,.85)" : "rgba(80,120,180,.3)";
    c.shadowBlur = night ? 11 : 6;
    c.fillStyle = night ? "rgba(235,240,255,.8)" : "rgba(255,255,255,.94)";
    c.beginPath();
    c.moveTo(0, -s);
    c.bezierCurveTo(s * 0.42, -s * 0.6, s * 0.38, s * 0.35, 0, s * 0.8);
    c.bezierCurveTo(-s * 0.3, s * 0.3, -s * 0.36, -s * 0.55, 0, -s);
    c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = night ? "rgba(160,170,230,.68)" : "rgba(120,150,190,.55)";
    c.lineWidth = 0.7;
    c.beginPath();
    c.moveTo(0, -s * 0.95);
    c.quadraticCurveTo(s * 0.05, 0, 0, s * 1.15);
    c.stroke();
    c.restore();
  }

  function frame(t: number) {
    if (!running) return;
    const c = ctx!;
    const night = isNight();
    c.clearRect(0, 0, w, h);

    if (night) {
      const drift = (t * 0.004) % w;
      for (const s of stars) {
        const a = 0.34 + 0.66 * Math.abs(Math.sin(s.tw + t * 0.001 * s.sp));
        let x = s.x - drift * (s.r * 0.15);
        if (x < 0) x += w;
        const y = (s.y - scrollY * 0.05 * s.r + h * 4) % h;
        c.globalAlpha = a;
        c.fillStyle = s.r > 1.2 ? "#fff6dc" : "#dfe6ff";
        c.beginPath();
        c.arc(x, y, s.r, 0, Math.PI * 2);
        c.fill();
        if (s.r > 1.45) {
          c.globalAlpha = a * 0.35;
          c.fillRect(x - s.r * 4, y - 0.3, s.r * 8, 0.6);
          c.fillRect(x - 0.3, y - s.r * 4, 0.6, s.r * 8);
        }
      }
      c.globalAlpha = 1;

      if (!reduce && !isCalm() && t > nextMeteor) {
        nextMeteor = t + 5200 + Math.random() * 9000;
        const ang = Math.PI * (0.15 + Math.random() * 0.15);
        const sp = 9 + Math.random() * 6;
        meteors.push({
          x: Math.random() * w * 0.8 + w * 0.2,
          y: Math.random() * h * 0.35,
          vx: -Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp,
          life: 1,
        });
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.018;
        const g = c.createLinearGradient(
          m.x,
          m.y,
          m.x - m.vx * 12,
          m.y - m.vy * 12
        );
        g.addColorStop(0, `rgba(255,255,255,${m.life})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        c.strokeStyle = g;
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(m.x, m.y);
        c.lineTo(m.x - m.vx * 12, m.y - m.vy * 12);
        c.stroke();
        if (m.life <= 0) meteors.splice(i, 1);
      }
    }

    windX *= 0.96;
    for (let i = feathers.length - 1; i >= 0; i--) {
      const f = feathers[i];
      if (!reduce) {
        f.phase += 0.012;
        f.x += f.vx + Math.sin(f.phase) * f.sway + windX;
        f.y += f.vy;
        f.rot += f.vr + Math.cos(f.phase) * 0.004;
        const dx = f.x - mouseX;
        const dy = f.y - mouseY;
        const d2 = dx * dx + dy * dy;
        if (d2 < 120 * 120) {
          const d = Math.sqrt(d2) || 1;
          f.x += (dx / d) * 1.5;
          f.y += (dy / d) * 0.75;
          f.vr += (Math.random() - 0.5) * 0.004;
        }
        if (f.kind === "petal" && f.y > h * 0.75) f.life -= 0.02;
      }
      drawFeather(f, night);
      if (f.y > h + 40 || f.life <= 0 || f.x < -80 || f.x > w + 80) {
        feathers.splice(i, 1);
      }
    }
    const featherCount = feathers.filter(f => f.kind === "feather").length;
    if (!reduce && featherCount < featherTarget() && Math.random() < 0.02) {
      spawnFeather(true);
    }

    if (!reduce) requestAnimationFrame(frame);
  }

  resize();
  for (let i = 0; i < featherTarget(); i++) spawnFeather(false);

  window.addEventListener("resize", resize);
  window.addEventListener("scroll", () => (scrollY = window.scrollY), {
    passive: true,
  });
  window.addEventListener(
    "pointermove",
    e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      windX += (e.clientX - lastMouseX) * 0.002;
      windX = Math.max(-2, Math.min(2, windX));
      lastMouseX = e.clientX;
    },
    { passive: true }
  );
  document.addEventListener("visibilitychange", () => {
    const was = running;
    running = !document.hidden;
    if (running && !was && !reduce) requestAnimationFrame(frame);
  });
  document.addEventListener("subahibi:theme", () => {
    if (reduce) requestAnimationFrame(frame);
  });
  document.addEventListener("subahibi:sunflower", () => {
    for (let i = 0; i < 90; i++) spawnFeather(true, "petal");
    if (reduce) requestAnimationFrame(frame);
  });

  requestAnimationFrame(frame);
}
