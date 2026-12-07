(() => {
  /* =========================================================
     Interactive 2R Robotic Arm Kinematics & Gravity Playground
     Uses EXACT identified parameters from LGRobotSystem:
       L1 = 0.350 m, L2 = 0.147 m
       6-param phase gravity model (2026-11-23 bench sweep)
       INIT / PICK / HOME taught poses + Bezier grasp cycle
     ========================================================= */
  const canvas = document.getElementById("arm-demo-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Exact LGRobotSystem parameters
  const L1 = 0.350;
  const L2 = 0.147;
  const R_MIN = Math.abs(L1 - L2);
  const R_MAX = L1 + L2;
  const Q1_MIN = 0.05, Q1_MAX = 1.580;
  const Q2_MIN = 0.00, Q2_MAX = 3.20;

  const GA_C = 5.08891, GA_S = 0.54998;
  const GB_C = -0.82410, GB_S = -0.40497;
  const GC1 = 0.17205, GC2 = -0.01861;

  const POSES = {
    init: { q1: 1.57437, q2: 0.00346 },
    pick: { q1: 0.61671, q2: 0.46541 },
    home: { q1: 1.25776, q2: 1.41632 }
  };

  const fk = (q1, q2) => ({
    j1x: L1 * Math.cos(q1),
    j1y: L1 * Math.sin(q1),
    x: L1 * Math.cos(q1) + L2 * Math.cos(q1 + q2),
    y: L1 * Math.sin(q1) + L2 * Math.sin(q1 + q2)
  });

  const gravity = (q1, q2) => {
    const t2 = GB_C * Math.cos(q1 + q2) - GB_S * Math.sin(q1 + q2);
    return {
      tau1: GA_C * Math.cos(q1) - GA_S * Math.sin(q1) + t2 + GC1,
      tau2: t2 + GC2
    };
  };

  function solveIK(tx, ty) {
    let r = Math.hypot(tx, ty);
    let x = tx, y = ty;
    let clamped = false;
    if (r < R_MIN + 0.006) {
      const s = (R_MIN + 0.006) / Math.max(r, 1e-5);
      x *= s; y *= s; r = R_MIN + 0.006; clamped = true;
    } else if (r > R_MAX - 0.003) {
      const s = (R_MAX - 0.003) / r;
      x *= s; y *= s; r = R_MAX - 0.003; clamped = true;
    }
    let c2 = (x * x + y * y - L1 * L1 - L2 * L2) / (2 * L1 * L2);
    c2 = Math.max(-1, Math.min(1, c2));
    const s2 = Math.sqrt(Math.max(0, 1 - c2 * c2)); // elbow +1
    let q2 = Math.atan2(s2, c2);
    let q1 = Math.atan2(y, x) - Math.atan2(L2 * s2, L1 + L2 * c2);

    if (q1 < Q1_MIN || q1 > Q1_MAX || q2 < Q2_MIN || q2 > Q2_MAX) {
      q1 = Math.max(Q1_MIN, Math.min(Q1_MAX, q1));
      q2 = Math.max(Q2_MIN, Math.min(Q2_MAX, q2));
      clamped = true;
    }
    return { q1, q2, clamped };
  }

  // State
  let curQ1 = POSES.home.q1;
  let curQ2 = POSES.home.q2;
  let tgtQ1 = POSES.home.q1;
  let tgtQ2 = POSES.home.q2;
  let dragging = false;
  let autoCycle = true;
  let cycleTime = 0;
  let trail = [];

  // Readout elements
  const elQ1 = document.getElementById("armValQ1");
  const elQ2 = document.getElementById("armValQ2");
  const elXY = document.getElementById("armValXY");
  const elT1 = document.getElementById("armValT1");
  const elT2 = document.getElementById("armValT2");
  const modeBtns = document.querySelectorAll("[data-arm-preset]");

  // Canvas coordinate mapping
  let W = 540, H = 340, dpr = 1;
  let originX = 210, originY = 295, scale = 500;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    W = rect.width;
    H = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    scale = Math.min(W * 0.56, H * 0.80) / R_MAX;
    originX = W * 0.42;
    originY = H * 0.87;
  }

  const worldToScreen = (x, y) => ({
    sx: originX + x * scale,
    sy: originY - y * scale
  });

  const screenToWorld = (sx, sy) => ({
    x: (sx - originX) / scale,
    y: (originY - sy) / scale
  });

  function setActivePreset(name) {
    modeBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-arm-preset") === name));
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.getAttribute("data-arm-preset");
      setActivePreset(preset);
      if (preset === "cycle") {
        autoCycle = true;
        cycleTime = 0;
        trail = [];
      } else if (POSES[preset]) {
        autoCycle = false;
        tgtQ1 = POSES[preset].q1;
        tgtQ2 = POSES[preset].q2;
      }
    });
  });

  function handlePointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const { x, y } = screenToWorld(clientX - rect.left, clientY - rect.top);
    const ik = solveIK(x, y);
    autoCycle = false;
    setActivePreset("");
    tgtQ1 = ik.q1;
    tgtQ2 = ik.q2;
  }

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    canvas.setPointerCapture(e.pointerId);
    handlePointer(e.clientX, e.clientY);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    handlePointer(e.clientX, e.clientY);
  });

  const stopDrag = () => { dragging = false; };
  canvas.addEventListener("pointerup", stopDrag);
  canvas.addEventListener("pointercancel", stopDrag);

  const quintic = (u) => 10 * u * u * u - 15 * u * u * u * u + 6 * u * u * u * u * u;
  const pPick = fk(POSES.pick.q1, POSES.pick.q2);
  const pHome = fk(POSES.home.q1, POSES.home.q2);
  const pCtrl = { x: 0.5 * (pPick.x + pHome.x) + 0.02, y: 0.5 * (pPick.y + pHome.y) + 0.09 };

  let lastTs = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;

    if (autoCycle) {
      cycleTime = (cycleTime + dt) % 3.6;
      if (cycleTime < 1.1) {
        const s = quintic(cycleTime / 1.1);
        tgtQ1 = POSES.init.q1 + (POSES.pick.q1 - POSES.init.q1) * s;
        tgtQ2 = POSES.init.q2 + (POSES.pick.q2 - POSES.init.q2) * s;
      } else if (cycleTime < 1.5) {
        tgtQ1 = POSES.pick.q1;
        tgtQ2 = POSES.pick.q2;
      } else if (cycleTime < 2.6) {
        const s = quintic((cycleTime - 1.5) / 1.1);
        const bx = (1 - s) * (1 - s) * pPick.x + 2 * (1 - s) * s * pCtrl.x + s * s * pHome.x;
        const by = (1 - s) * (1 - s) * pPick.y + 2 * (1 - s) * s * pCtrl.y + s * s * pHome.y;
        const ik = solveIK(bx, by);
        tgtQ1 = ik.q1;
        tgtQ2 = ik.q2;
      } else {
        const s = quintic((cycleTime - 2.6) / 1.0);
        tgtQ1 = POSES.home.q1 + (POSES.init.q1 - POSES.home.q1) * s;
        tgtQ2 = POSES.home.q2 + (POSES.init.q2 - POSES.home.q2) * s;
      }
    }

    // Smooth critically-damped tracking
    const alpha = Math.min(1, dt * 14);
    curQ1 += (tgtQ1 - curQ1) * alpha;
    curQ2 += (tgtQ2 - curQ2) * alpha;

    const p = fk(curQ1, curQ2);
    const g = gravity(curQ1, curQ2);

    trail.push({ x: p.x, y: p.y });
    if (trail.length > 75) trail.shift();

    // Update live telemetry numbers
    if (elQ1) elQ1.textContent = `${(curQ1 * 180 / Math.PI).toFixed(1)}°`;
    if (elQ2) elQ2.textContent = `${(curQ2 * 180 / Math.PI).toFixed(1)}°`;
    if (elXY) elXY.textContent = `(${(p.x * 1000).toFixed(0)}, ${(p.y * 1000).toFixed(0)}) mm`;
    if (elT1) elT1.textContent = `${g.tau1 >= 0 ? "+" : ""}${g.tau1.toFixed(2)} N·m`;
    if (elT2) elT2.textContent = `${g.tau2 >= 0 ? "+" : ""}${g.tau2.toFixed(2)} N·m`;

    draw(p, g);
    requestAnimationFrame(tick);
  }

  function draw(p, g) {
    const dark = document.documentElement.getAttribute("data-theme") !== "light";
    ctx.clearRect(0, 0, W, H);

    // Subtle workspace grid
    ctx.strokeStyle = dark ? "rgba(148, 163, 184, 0.08)" : "rgba(15, 23, 42, 0.07)";
    ctx.lineWidth = 1;
    const stepPx = 0.1 * scale;
    for (let x = originX % stepPx; x < W; x += stepPx) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = originY % stepPx; y < H; y += stepPx) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Outer & inner workspace rings
    ctx.save();
    ctx.strokeStyle = dark ? "rgba(52, 211, 153, 0.22)" : "rgba(15, 138, 126, 0.24)";
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(originX, originY, R_MAX * scale, Math.PI, 0.15, false);
    ctx.stroke();

    ctx.strokeStyle = dark ? "rgba(148, 163, 184, 0.18)" : "rgba(15, 23, 42, 0.16)";
    ctx.beginPath();
    ctx.arc(originX, originY, R_MIN * scale, Math.PI, 0.15, false);
    ctx.stroke();
    ctx.restore();

    // Base floor line
    ctx.strokeStyle = dark ? "rgba(148, 163, 184, 0.26)" : "rgba(15, 23, 42, 0.20)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(20, originY);
    ctx.lineTo(W - 20, originY);
    ctx.stroke();

    // Reference waypoints (INIT, PICK, HOME)
    const drawDot = (pose, label, color) => {
      const fp = fk(pose.q1, pose.q2);
      const s = worldToScreen(fp.x, fp.y);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(s.sx, s.sy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "600 11px Consolas, monospace";
      ctx.fillStyle = dark ? "rgba(226, 232, 240, 0.72)" : "rgba(15, 23, 42, 0.72)";
      ctx.fillText(label, s.sx + 8, s.sy + 4);
    };
    drawDot(POSES.init, "INIT", "#a78bfa");
    drawDot(POSES.pick, "PICK", "#f472b6");
    drawDot(POSES.home, "HOME", "#22d3ee");

    // End-effector luminous trail
    if (trail.length > 2) {
      for (let i = 1; i < trail.length; i++) {
        const a = i / trail.length;
        const p0 = worldToScreen(trail[i - 1].x, trail[i - 1].y);
        const p1 = worldToScreen(trail[i].x, trail[i].y);
        ctx.strokeStyle = `rgba(45, 212, 191, ${(a * 0.65).toFixed(3)})`;
        ctx.lineWidth = 1.5 + a * 2;
        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.lineTo(p1.sx, p1.sy);
        ctx.stroke();
      }
    }

    const s0 = worldToScreen(0, 0);
    const s1 = worldToScreen(p.j1x, p.j1y);
    const s2 = worldToScreen(p.x, p.y);

    // Link 1 (Robstride J1 -> J2)
    ctx.lineCap = "round";
    ctx.strokeStyle = dark ? "#38bdf8" : "#0284c7";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(s0.sx, s0.sy);
    ctx.lineTo(s1.sx, s1.sy);
    ctx.stroke();

    // Link 2 (J2 -> End Effector)
    ctx.strokeStyle = dark ? "#34d399" : "#0f8a7e";
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(s1.sx, s1.sy);
    ctx.lineTo(s2.sx, s2.sy);
    ctx.stroke();

    // Gravity torque visual arc around J1
    const tauNorm = Math.min(1, Math.abs(g.tau1) / 6.0);
    ctx.strokeStyle = `rgba(251, 191, 36, ${(0.35 + tauNorm * 0.55).toFixed(2)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(s0.sx, s0.sy, 24, -Math.PI * 0.5, -Math.PI * 0.5 + (g.tau1 >= 0 ? -1 : 1) * tauNorm * Math.PI * 0.9, g.tau1 >= 0);
    ctx.stroke();

    // Base & Elbow joints
    [s0, s1].forEach((pt, idx) => {
      ctx.fillStyle = dark ? "#0b111c" : "#ffffff";
      ctx.strokeStyle = idx === 0 ? "#38bdf8" : "#34d399";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, idx === 0 ? 10 : 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Glowing End-Effector target handle
    const glow = ctx.createRadialGradient(s2.sx, s2.sy, 2, s2.sx, s2.sy, 20);
    glow.addColorStop(0, "rgba(52, 211, 153, 0.85)");
    glow.addColorStop(1, "rgba(52, 211, 153, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(s2.sx, s2.sy, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(s2.sx, s2.sy, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(tick);
})();
