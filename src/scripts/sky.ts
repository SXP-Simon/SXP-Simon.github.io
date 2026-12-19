/**
 * 昼夜双氛围画布：
 * - 夜（dark）：闪烁星点、偶发流星与轻柔发光白羽
 * - 昼（light / 西哈诺与天空）：缓慢漂移的柔和透明白云 + 发光纯白羽毛
 */

type Star = { x: number; y: number; r: number; tw: number; sp: number };
type Cloud = {
  x: number;
  y: number;
  vx: number;
  scale: number;
  alpha: number;
  puffs: { dx: number; dy: number; r: number }[];
};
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
  let clouds: Cloud[] = [];
  const feathers: Feather[] = [];
  const meteors: Meteor[] = [];
  let mouseX = -9999;
  let mouseY = -9999;
  let lastMouseX = 0;
  let windX = 0;
  let nextMeteor = performance.now() + 5000;
  let running = true;
  let scrollY = window.scrollY;

  const isNight = () => document.documentElement.dataset.theme !== "light";

  function makeCloud(randomX = true): Cloud {
    const scale = 0.75 + Math.random() * 1.1;
    const puffCount = 4 + Math.floor(Math.random() * 3);
    const puffs = Array.from({ length: puffCount }, (_, idx) => {
      const spread = (idx - (puffCount - 1) / 2) * 52 * scale;
      return {
        dx: spread + (Math.random() - 0.5) * 26 * scale,
        dy: (Math.random() - 0.5) * 22 * scale - Math.abs(spread) * 0.08,
        r: (58 + Math.random() * 48) * scale,
      };
    });
    return {
      x: randomX ? Math.random() * (w + 360) - 180 : -260 * scale,
      y: h * (0.08 + Math.random() * 0.52),
      vx: 0.08 + Math.random() * 0.14,
      scale,
      alpha: 0.34 + Math.random() * 0.24,
      puffs,
    };
  }

  function resize(force = false) {
    const rect = canvas!.getBoundingClientRect();
    const nextW = Math.max(1, Math.round(rect.width || window.innerWidth));
    const nextH = Math.max(1, Math.round(rect.height || window.innerHeight));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

    // 移动端滚动时地址栏收起/展开仅造成高度微变，忽略避免清空画布导致整屏闪烁
    if (
      !force &&
      Math.abs(nextW - w) <= 1 &&
      Math.abs(nextH - h) < 160 &&
      nextDpr === dpr
    ) {
      return;
    }

    dpr = nextDpr;
    w = nextW;
    h = nextH;
    canvas!.width = w * dpr;
    canvas!.height = h * dpr;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.round((w * h) / 7200);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() ** 3 * 1.45 + 0.25,
      tw: Math.random() * Math.PI * 2,
      sp: 0.5 + Math.random() * 1.8,
    }));

    const cloudCount = w < 700 ? 4 : 7;
    clouds = Array.from({ length: cloudCount }, () => makeCloud(true));
  }

  function spawnFeather(top = true, kind: Feather["kind"] = "feather") {
    const size =
      kind === "petal" ? 6 + Math.random() * 7 : 10 + Math.random() * 14;
    feathers.push({
      x: Math.random() * w,
      y: top ? -36 - Math.random() * h * 0.25 : Math.random() * h,
      vx: (Math.random() - 0.5) * 0.24,
      vy:
        kind === "petal"
          ? 0.68 + Math.random() * 1
          : 0.22 + Math.random() * 0.38,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.016,
      size,
      sway: 0.34 + Math.random() * 0.68,
      phase: Math.random() * Math.PI * 2,
      kind,
      life: kind === "petal" ? 1 : Infinity,
    });
  }

  const featherTarget = () => (w < 700 ? 6 : 12);

  function drawCloud(cloud: Cloud) {
    const c = ctx!;
    const py = cloud.y - scrollY * 0.04;
    for (const p of cloud.puffs) {
      const cx = cloud.x + p.dx;
      const cy = py + p.dy;
      const grad = c.createRadialGradient(cx, cy, p.r * 0.12, cx, cy, p.r);
      grad.addColorStop(0, `rgba(255, 255, 255, ${cloud.alpha})`);
      grad.addColorStop(0.55, `rgba(248, 252, 255, ${cloud.alpha * 0.58})`);
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      c.fillStyle = grad;
      c.beginPath();
      c.arc(cx, cy, p.r, 0, Math.PI * 2);
      c.fill();
    }
  }

  function drawFeather(f: Feather, night: boolean) {
    const c = ctx!;
    c.save();
    c.translate(f.x, f.y);
    c.rotate(f.rot);
    const s = f.size;
    if (f.kind === "petal") {
      c.fillStyle = `rgba(226, 180, 109, ${0.84 * Math.min(1, f.life)})`;
      c.shadowColor = "rgba(226,180,109,.65)";
      c.shadowBlur = 7;
      c.beginPath();
      c.ellipse(0, 0, s * 0.35, s, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
      return;
    }
    c.shadowColor = night
      ? "rgba(180,196,230,.55)"
      : "rgba(38, 108, 178, 0.28)";
    c.shadowBlur = night ? 8 : 7;
    c.fillStyle = night
      ? "rgba(232, 236, 246, 0.65)"
      : "rgba(255, 255, 255, 0.94)";
    c.beginPath();
    c.moveTo(0, -s);
    c.bezierCurveTo(s * 0.42, -s * 0.58, s * 0.38, s * 0.35, 0, s * 0.8);
    c.bezierCurveTo(-s * 0.3, s * 0.3, -s * 0.36, -s * 0.54, 0, -s);
    c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = night
      ? "rgba(160, 172, 200, 0.45)"
      : "rgba(128, 176, 220, 0.52)";
    c.lineWidth = 0.7;
    c.beginPath();
    c.moveTo(0, -s * 0.94);
    c.quadraticCurveTo(s * 0.05, 0, 0, s * 1.14);
    c.stroke();
    c.restore();
  }

  function frame(t: number) {
    if (!running) return;
    const c = ctx!;
    const night = isNight();
    c.clearRect(0, 0, w, h);

    if (night) {
      const drift = (t * 0.003) % w;
      for (const s of stars) {
        const a = 0.25 + 0.55 * Math.abs(Math.sin(s.tw + t * 0.001 * s.sp));
        let x = s.x - drift * (s.r * 0.14);
        if (x < 0) x += w;
        const y = (((s.y - scrollY * 0.04 * s.r) % h) + h) % h;
        c.globalAlpha = a;
        c.fillStyle = s.r > 1.15 ? "#f5ead4" : "#d8e0f0";
        c.beginPath();
        c.arc(x, y, s.r, 0, Math.PI * 2);
        c.fill();
        if (s.r > 1.32) {
          c.globalAlpha = a * 0.3;
          c.fillRect(x - s.r * 3.6, y - 0.3, s.r * 7.2, 0.6);
          c.fillRect(x - 0.3, y - s.r * 3.6, 0.6, s.r * 7.2);
        }
      }
      c.globalAlpha = 1;

      if (!reduce && t > nextMeteor) {
        nextMeteor = t + 6500 + Math.random() * 10000;
        const ang = Math.PI * (0.15 + Math.random() * 0.15);
        const sp = 8.5 + Math.random() * 5.5;
        meteors.push({
          x: Math.random() * w * 0.8 + w * 0.2,
          y: Math.random() * h * 0.32,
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
          m.x - m.vx * 11,
          m.y - m.vy * 11
        );
        g.addColorStop(0, `rgba(255,255,255,${m.life * 0.85})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        c.strokeStyle = g;
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(m.x, m.y);
        c.lineTo(m.x - m.vx * 11, m.y - m.vy * 11);
        c.stroke();
        if (m.life <= 0) meteors.splice(i, 1);
      }
    } else {
      // 昼间：缓慢漂移的柔和白云
      for (const cloud of clouds) {
        if (!reduce) {
          cloud.x += cloud.vx;
          if (cloud.x > w + 280 * cloud.scale) {
            cloud.x = -260 * cloud.scale;
            cloud.y = h * (0.08 + Math.random() * 0.52);
          }
        }
        drawCloud(cloud);
      }
    }

    windX *= 0.96;
    for (let i = feathers.length - 1; i >= 0; i--) {
      const f = feathers[i];
      if (!reduce) {
        f.phase += 0.011;
        f.x += f.vx + Math.sin(f.phase) * f.sway + windX;
        f.y += f.vy;
        f.rot += f.vr + Math.cos(f.phase) * 0.003;
        const dx = f.x - mouseX;
        const dy = f.y - mouseY;
        const d2 = dx * dx + dy * dy;
        if (d2 < 110 * 110) {
          const d = Math.sqrt(d2) || 1;
          f.x += (dx / d) * 1.5;
          f.y += (dy / d) * 0.75;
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

  resize(true);
  for (let i = 0; i < featherTarget(); i++) spawnFeather(false);

  window.addEventListener("resize", () => resize(false));
  window.addEventListener("scroll", () => (scrollY = window.scrollY), {
    passive: true,
  });
  window.addEventListener(
    "pointermove",
    e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      windX += (e.clientX - lastMouseX) * 0.0018;
      windX = Math.max(-1.8, Math.min(1.8, windX));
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
    for (let i = 0; i < 75; i++) spawnFeather(true, "petal");
    if (reduce) requestAnimationFrame(frame);
  });

  requestAnimationFrame(frame);
}
