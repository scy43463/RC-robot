(() => {
  /* =========================================================
     Photorealistic Arctic Aurora Borealis + Crisp Polar Starfield
     - Sharp twinkling stars (no canvas-wide CSS blur)
     - 3 sweeping S-curve aurora curtains with 140+ fine vertical rays
     - Bright emerald lower rim fading upward into cyan -> violet -> rose
     - Gentle mouse parallax & Dark/Light theme adaptation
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
  let mouseX = 0;
  let mouseY = 0;
  let smoothX = 0;
  let smoothY = 0;

  // Occasional gentle shooting star
  let meteor = null;
  let nextMeteorTime = 4.5;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(130, Math.floor((width * height) / 12000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.78,
      r: Math.random() < 0.15 ? 1.45 : Math.random() * 0.95 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 1.4,
      tint: Math.random() < 0.25 ? "186, 230, 253" : "236, 246, 255"
    }));
  }

  function isDark() {
    return document.documentElement.getAttribute("data-theme") !== "light";
  }

  function getPalette() {
    return document.documentElement.getAttribute("data-palette") || "default";
  }

  function drawSkyGlow(t, dark) {
    const pal = getPalette();
    ctx.save();
    let c1 = dark ? "rgba(16, 185, 129, 0.16)" : "rgba(16, 185, 129, 0.10)";
    let c2 = dark ? "rgba(139, 92, 246, 0.16)" : "rgba(124, 58, 237, 0.08)";
    if (pal === "amber") {
      c1 = "rgba(249, 115, 22, 0.22)";
      c2 = "rgba(56, 189, 248, 0.14)";
    } else if (pal === "cyber") {
      c1 = "rgba(236, 72, 153, 0.24)";
      c2 = "rgba(139, 92, 246, 0.24)";
    } else if (pal === "pearl") {
      c1 = "rgba(56, 189, 248, 0.16)";
      c2 = "rgba(236, 72, 153, 0.12)";
    } else if (pal === "vivid") {
      c1 = "rgba(16, 185, 129, 0.28)";
      c2 = "rgba(139, 92, 246, 0.26)";
    }

    const g1 = ctx.createRadialGradient(
      width * (0.28 + 0.04 * Math.sin(t * 0.18)) + smoothX * 18,
      height * 0.18 + smoothY * 10,
      20,
      width * 0.30,
      height * 0.24,
      Math.max(width, height) * 0.58
    );
    g1.addColorStop(0, c1);
    g1.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);

    const g2 = ctx.createRadialGradient(
      width * (0.76 + 0.04 * Math.cos(t * 0.15)) - smoothX * 16,
      height * 0.14 + smoothY * 10,
      20,
      width * 0.74,
      height * 0.20,
      Math.max(width, height) * 0.52
    );
    g2.addColorStop(0, c2);
    g2.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  function drawAuroraCurtain(t, cfg, dark) {
    const rays = 150;
    const dx = width / rays;

    ctx.save();
    ctx.globalCompositeOperation = dark ? "screen" : "multiply";

    for (let i = 0; i <= rays; i++) {
      const nx = i / rays;
      const x = i * dx + smoothX * cfg.parallax;

      // Flowing S-curve ridge across the sky
      const ridgeY =
        height * cfg.baseY +
        Math.sin(nx * Math.PI * cfg.freq + t * cfg.speed + cfg.phase) * cfg.amp +
        Math.cos(nx * Math.PI * (cfg.freq * 1.85) - t * cfg.speed * 0.65 + cfg.phase * 1.4) * (cfg.amp * 0.45) +
        (nx - 0.5) * cfg.tilt +
        smoothY * (cfg.parallax * 0.55);

      // Vertical curtain ray shimmer (creates authentic northern-lights vertical striations)
      const rayPulse =
        0.55 +
        0.30 * Math.sin(nx * 28.0 + t * (cfg.speed * 2.1) + cfg.phase) +
        0.15 * Math.cos(nx * 54.0 - t * (cfg.speed * 3.0));

      const rayHeight = cfg.curtainH * (0.72 + 0.42 * rayPulse);
      const edgeFade = Math.pow(Math.max(0, Math.sin(nx * Math.PI)), 0.75);
      const intensity = edgeFade * rayPulse * (dark ? cfg.alphaDark : cfg.alphaLight);

      if (intensity < 0.004) continue;

      const grad = ctx.createLinearGradient(x, ridgeY - rayHeight, x, ridgeY + 24);
      grad.addColorStop(0.00, "rgba(0, 0, 0, 0)");
      grad.addColorStop(0.24, `rgba(${cfg.colTop}, ${(intensity * 0.36).toFixed(3)})`);
      grad.addColorStop(0.58, `rgba(${cfg.colMid}, ${(intensity * 0.68).toFixed(3)})`);
      grad.addColorStop(0.84, `rgba(${cfg.colRim}, ${(intensity * 1.00).toFixed(3)})`);
      grad.addColorStop(0.94, `rgba(${cfg.colRim}, ${(intensity * 0.45).toFixed(3)})`);
      grad.addColorStop(1.00, "rgba(0, 0, 0, 0)");

      // Slightly overlapping translucent vertical shafts for silky smoothness
      const shaftW = dx * 2.4;
      ctx.fillStyle = grad;
      ctx.fillRect(x - shaftW * 0.5, ridgeY - rayHeight, shaftW, rayHeight + 24);
    }

    ctx.restore();
  }

  function drawStarsAndMeteor(t, dark) {
    if (!dark) return;

    // Crisp twinkling stars
    for (const s of stars) {
      const tw = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = `rgba(${s.tint}, ${tw.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x + smoothX * 4, s.y + smoothY * 3, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle occasional shooting star
    if (!reducedMotion && t > nextMeteorTime && !meteor) {
      meteor = {
        x: width * (0.18 + Math.random() * 0.65),
        y: height * (0.04 + Math.random() * 0.22),
        vx: 420 + Math.random() * 220,
        vy: 140 + Math.random() * 110,
        start: t,
        life: 0.75
      };
      nextMeteorTime = t + 8 + Math.random() * 10;
    }

    if (meteor) {
      const age = t - meteor.start;
      if (age >= meteor.life) {
        meteor = null;
      } else {
        const p = age / meteor.life;
        const alpha = Math.sin(p * Math.PI) * 0.65;
        const hx = meteor.x + meteor.vx * age;
        const hy = meteor.y + meteor.vy * age;
        const tx = hx - meteor.vx * 0.12;
        const ty = hy - meteor.vy * 0.12;

        const mg = ctx.createLinearGradient(tx, ty, hx, hy);
        mg.addColorStop(0, "rgba(186, 230, 253, 0)");
        mg.addColorStop(1, `rgba(226, 248, 255, ${alpha.toFixed(3)})`);
        ctx.strokeStyle = mg;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();
      }
    }
  }

  const CURTAINS = [
    {
      baseY: 0.34,
      amp: 50,
      freq: 1.7,
      speed: 0.28,
      tilt: -70,
      curtainH: 265,
      colTop: "139, 92, 246",   // Rich Iris Violet
      colMid: "56, 189, 248",   // Electric Sky Cyan
      colRim: "16, 185, 129",   // Luminous Emerald Rim
      alphaDark: 0.28,
      alphaLight: 0.12,
      phase: 0.2,
      parallax: 22
    },
    {
      baseY: 0.26,
      amp: 60,
      freq: 1.35,
      speed: -0.21,
      tilt: 60,
      curtainH: 245,
      colTop: "244, 114, 182",  // Vibrant Aurora Rose-Magenta
      colMid: "167, 139, 250",  // Luminous Polar Violet
      colRim: "45, 212, 191",   // Bright Glacial Teal Rim
      alphaDark: 0.23,
      alphaLight: 0.10,
      phase: 2.4,
      parallax: -16
    },
    {
      baseY: 0.42,
      amp: 34,
      freq: 2.3,
      speed: 0.19,
      tilt: -30,
      curtainH: 195,
      colTop: "56, 189, 248",   // Sky Cyan
      colMid: "52, 211, 153",   // Mint Emerald
      colRim: "16, 185, 129",   // Emerald
      alphaDark: 0.18,
      alphaLight: 0.08,
      phase: 4.3,
      parallax: 12
    }
  ];

  const PALETTE_CURTAINS = {
    amber: [
      { baseY: 0.34, amp: 48, freq: 1.7, speed: 0.28, tilt: -65, curtainH: 260, colTop: "234, 88, 12",   colMid: "249, 115, 22", colRim: "251, 191, 36", alphaDark: 0.34, alphaLight: 0.14, phase: 0.2, parallax: 20 },
      { baseY: 0.26, amp: 56, freq: 1.35, speed: -0.20, tilt: 55, curtainH: 235, colTop: "56, 189, 248",  colMid: "245, 158, 11", colRim: "251, 146, 60", alphaDark: 0.24, alphaLight: 0.11, phase: 2.4, parallax: -16 }
    ],
    cyber: [
      { baseY: 0.34, amp: 52, freq: 1.7, speed: 0.28, tilt: -70, curtainH: 270, colTop: "236, 72, 153",  colMid: "168, 85, 247", colRim: "244, 114, 182", alphaDark: 0.36, alphaLight: 0.14, phase: 0.2, parallax: 22 },
      { baseY: 0.25, amp: 60, freq: 1.35, speed: -0.22, tilt: 60, curtainH: 245, colTop: "56, 189, 248",  colMid: "139, 92, 246", colRim: "232, 121, 249", alphaDark: 0.30, alphaLight: 0.12, phase: 2.5, parallax: -18 }
    ],
    pearl: [
      { baseY: 0.32, amp: 46, freq: 1.6, speed: 0.24, tilt: -55, curtainH: 240, colTop: "236, 72, 153",  colMid: "99, 102, 241", colRim: "6, 182, 212",  alphaDark: 0.18, alphaLight: 0.18, phase: 0.3, parallax: 18 },
      { baseY: 0.24, amp: 52, freq: 1.4, speed: -0.18, tilt: 50, curtainH: 220, colTop: "168, 85, 247",  colMid: "56, 189, 248", colRim: "16, 185, 129", alphaDark: 0.15, alphaLight: 0.15, phase: 2.2, parallax: -14 }
    ],
    vivid: [
      { baseY: 0.34, amp: 52, freq: 1.7, speed: 0.28, tilt: -70, curtainH: 280, colTop: "139, 92, 246",  colMid: "34, 211, 238", colRim: "16, 185, 129", alphaDark: 0.44, alphaLight: 0.16, phase: 0.2, parallax: 22 },
      { baseY: 0.25, amp: 62, freq: 1.35, speed: -0.22, tilt: 60, curtainH: 260, colTop: "244, 114, 182", colMid: "167, 139, 250", colRim: "52, 211, 153", alphaDark: 0.36, alphaLight: 0.14, phase: 2.4, parallax: -16 },
      { baseY: 0.42, amp: 36, freq: 2.3, speed: 0.19, tilt: -30, curtainH: 210, colTop: "56, 189, 248",  colMid: "52, 211, 153", colRim: "16, 185, 129", alphaDark: 0.28, alphaLight: 0.10, phase: 4.3, parallax: 12 }
    ]
  };

  function render(now) {
    const t = now * 0.001;
    const dark = isDark();
    const pal = getPalette();

    smoothX += (mouseX - smoothX) * 0.04;
    smoothY += (mouseY - smoothY) * 0.04;

    ctx.clearRect(0, 0, width, height);
    drawSkyGlow(t, dark);
    drawStarsAndMeteor(t, dark);

    const activeCurtains = PALETTE_CURTAINS[pal] || CURTAINS;
    for (const c of activeCurtains) {
      drawAuroraCurtain(t, c, dark);
    }

    if (!reducedMotion) {
      requestAnimationFrame(render);
    }
  }

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / Math.max(1, width) - 0.5) * 2;
    mouseY = (e.clientY / Math.max(1, height) - 0.5) * 2;
  }, { passive: true });

  resize();
  window.addEventListener("resize", resize);
  render(0);

  const observer = new MutationObserver(() => {
    if (reducedMotion) render(performance.now());
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
