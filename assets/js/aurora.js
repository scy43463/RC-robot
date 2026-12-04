(() => {
  /* =========================================================
     Arctic Aurora Borealis + Subtle Starfield Canvas
     Silky 60fps curtains, theme-aware (Dark Night / Arctic Dawn)
     ========================================================= */
  const canvas = document.getElementById("aurora-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let stars = [];
  let rafId = null;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(85, Math.floor((width * height) / 18000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.72,
      r: Math.random() * 1.3 + 0.35,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.9
    }));
  }

  function isDark() {
    return document.documentElement.getAttribute("data-theme") !== "light";
  }

  function drawRibbon(t, cfg, dark) {
    const {
      baseY,
      amp,
      freq,
      speed,
      curtainH,
      colorTop,
      colorMid,
      colorBot,
      phaseOffset
    } = cfg;

    const steps = 48;
    const dx = width / steps;

    ctx.save();
    ctx.globalCompositeOperation = dark ? "screen" : "multiply";

    // Draw vertical translucent light shafts along a flowing sine ridge
    for (let i = 0; i < steps; i++) {
      const x0 = i * dx;
      const x1 = x0 + dx + 1.5;
      const nx = i / steps;

      const wave =
        Math.sin(nx * Math.PI * freq + t * speed + phaseOffset) * amp +
        Math.sin(nx * Math.PI * (freq * 1.9) - t * speed * 0.7 + phaseOffset * 1.7) * (amp * 0.42);

      const yRidge = height * baseY + wave;
      const h = curtainH * (0.78 + 0.28 * Math.sin(nx * Math.PI * 2.4 + t * speed * 1.2 + phaseOffset));

      // Fade smoothly at horizontal screen edges
      const edgeFade = Math.sin(nx * Math.PI);
      const alphaScale = Math.pow(Math.max(0, edgeFade), 0.65);

      const grad = ctx.createLinearGradient(x0, yRidge - h, x0, yRidge + h * 0.28);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(0.28, colorTop.replace("ALPHA", (alphaScale * (dark ? 0.14 : 0.08)).toFixed(3)));
      grad.addColorStop(0.68, colorMid.replace("ALPHA", (alphaScale * (dark ? 0.28 : 0.13)).toFixed(3)));
      grad.addColorStop(0.88, colorBot.replace("ALPHA", (alphaScale * (dark ? 0.34 : 0.14)).toFixed(3)));
      grad.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = grad;
      ctx.fillRect(x0, yRidge - h, x1 - x0, h * 1.28);
    }

    ctx.restore();
  }

  const RIBBONS_DARK = [
    {
      baseY: 0.30,
      amp: 46,
      freq: 2.1,
      speed: 0.32,
      curtainH: 250,
      colorTop: "rgba(139, 92, 246, ALPHA)",
      colorMid: "rgba(45, 212, 191, ALPHA)",
      colorBot: "rgba(16, 185, 129, ALPHA)",
      phaseOffset: 0.0
    },
    {
      baseY: 0.24,
      amp: 54,
      freq: 1.6,
      speed: -0.24,
      curtainH: 230,
      colorTop: "rgba(236, 72, 153, ALPHA)",
      colorMid: "rgba(139, 92, 246, ALPHA)",
      colorBot: "rgba(34, 211, 238, ALPHA)",
      phaseOffset: 2.2
    },
    {
      baseY: 0.37,
      amp: 34,
      freq: 2.8,
      speed: 0.20,
      curtainH: 190,
      colorTop: "rgba(34, 211, 238, ALPHA)",
      colorMid: "rgba(52, 211, 153, ALPHA)",
      colorBot: "rgba(16, 185, 129, ALPHA)",
      phaseOffset: 4.1
    }
  ];

  const RIBBONS_LIGHT = [
    {
      baseY: 0.28,
      amp: 40,
      freq: 2.0,
      speed: 0.26,
      curtainH: 220,
      colorTop: "rgba(124, 58, 237, ALPHA)",
      colorMid: "rgba(13, 148, 136, ALPHA)",
      colorBot: "rgba(16, 185, 129, ALPHA)",
      phaseOffset: 0.4
    },
    {
      baseY: 0.22,
      amp: 48,
      freq: 1.5,
      speed: -0.20,
      curtainH: 200,
      colorTop: "rgba(219, 39, 119, ALPHA)",
      colorMid: "rgba(59, 130, 246, ALPHA)",
      colorBot: "rgba(20, 184, 166, ALPHA)",
      phaseOffset: 2.6
    }
  ];

  function render(now) {
    const t = now * 0.001;
    const dark = isDark();

    ctx.clearRect(0, 0, width, height);

    // Subtle twinkling stars in dark mode
    if (dark) {
      for (const s of stars) {
        const tw = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = `rgba(226, 238, 255, ${tw.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const ribbons = dark ? RIBBONS_DARK : RIBBONS_LIGHT;
    for (const r of ribbons) {
      drawRibbon(t, r, dark);
    }

    if (!reducedMotion) {
      rafId = requestAnimationFrame(render);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  render(0);

  // Re-render immediately when theme toggles
  const observer = new MutationObserver(() => {
    if (reducedMotion) render(performance.now());
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
