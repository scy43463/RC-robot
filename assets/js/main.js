(() => {
  /* =========================================================
     Portfolio Configuration & Data (100% Real Robotics Works)
     ========================================================= */
  const CONTACT_LINKS = [
    { key: "intro.contacts.github", href: "https://github.com/scy43463", icon: "fa-brands fa-github", external: true },
    { key: "intro.contacts.repo", href: "https://github.com/scy43463/stm32-robot-control", icon: "fa-solid fa-code-branch", external: true },
    { key: "intro.contacts.videos", href: "projects.html", icon: "fa-solid fa-video", external: false }
  ];

  const PROJECTS = [
    {
      id: "project-1",
      titleKey: "projects.p1.title",
      descKey: "projects.p1.desc",
      videoPreview: "assets/videos/arm-gravity-comp.mp4#t=0.5",
      thumbnail: "assets/images/project-1.svg",
      badgeType: "real",
      badgeZh: "实机 · 1x 无声",
      badgeEn: "REAL · 1x MUTED",
      metrics: [
        { k: "辨识模型", v: "6 参数相位重力" },
        { k: "拟合 RMS", v: "0.28 N·m" },
        { k: "驱动", v: "灵足 Robstride" }
      ],
      tags: ["STM32", "灵足电机", "2-DoF Arm", "Gravity Comp", "Gantry"],
      actions: [
        { labelKey: "projects.p1.codeLabel", href: "https://github.com/scy43463/stm32-robot-control", icon: "fa-brands fa-github", external: true },
        { labelKey: "projects.p1.detailLabel", href: "projects.html#project-1", icon: "fa-solid fa-play", external: false }
      ]
    },
    {
      id: "project-2",
      titleKey: "projects.p2.title",
      descKey: "projects.p2.desc",
      thumbnail: "assets/images/matlab-arm-sim.png",
      zoomable: true,
      badgeType: "sim",
      badgeZh: "MATLAB R2024b 仿真",
      badgeEn: "MATLAB R2024b SIM",
      metrics: [
        { k: "可达半径", v: "203–497 mm" },
        { k: "高速残差", v: "-26%" },
        { k: "峰值前馈", v: "J1 5.70 / J2 1.18 N·m" }
      ],
      tags: ["MATLAB", "2R Kinematics", "Gravity ID", "Bezier", "Dynamics FF"],
      actions: [
        { labelKey: "projects.p2.codeLabel", href: "https://github.com/scy43463/stm32-robot-control", icon: "fa-brands fa-github", external: true },
        { labelKey: "projects.p2.detailLabel", href: "projects.html#project-2", icon: "fa-solid fa-chart-line", external: false }
      ]
    },
    {
      id: "project-3",
      titleKey: "projects.p3.title",
      descKey: "projects.p3.desc",
      videoPreview: "assets/videos/arm-grasp.mp4#t=0.6",
      thumbnail: "assets/images/project-3.svg",
      badgeType: "real",
      badgeZh: "实机 · 1x 无声",
      badgeEn: "REAL · 1x MUTED",
      metrics: [
        { k: "抓取周期", v: "INIT → PICK → HOME" },
        { k: "单程规划", v: "0.90 s 贝塞尔" },
        { k: "控制律", v: "全量前馈 + MIT" }
      ],
      tags: ["Autonomous Grasp", "Bezier", "Analytic IK", "Dynamics FF", "STM32"],
      actions: [
        { labelKey: "projects.p3.codeLabel", href: "https://github.com/scy43463/stm32-robot-control", icon: "fa-brands fa-github", external: true },
        { labelKey: "projects.p3.detailLabel", href: "projects.html#project-3", icon: "fa-solid fa-play", external: false }
      ]
    }
  ];

  const TIMELINE_EVENTS = [
    { dateKey: "timeline.t1.date", titleKey: "timeline.t1.title", descKey: "timeline.t1.desc" },
    { dateKey: "timeline.t2.date", titleKey: "timeline.t2.title", descKey: "timeline.t2.desc" },
    { dateKey: "timeline.t3.date", titleKey: "timeline.t3.title", descKey: "timeline.t3.desc" }
  ];

  const TECH_STACK = [
    {
      categoryKey: "skills.cat1",
      items: [
        { name: "STM32H7", icon: "fa-solid fa-microchip" },
        { name: "C / C++", icon: "fa-solid fa-code" },
        { name: "FreeRTOS", icon: "fa-solid fa-layer-group" },
        { name: "FDCAN / RS485", icon: "fa-solid fa-right-left" }
      ]
    },
    {
      categoryKey: "skills.cat2",
      items: [
        { name: "PID / MIT 闭环", icon: "fa-solid fa-sliders" },
        { name: "重力与动力学前馈", icon: "fa-solid fa-wave-square" },
        { name: "DOB 负载观测器", icon: "fa-solid fa-bullseye" },
        { name: "2R 运动学 / 贝塞尔", icon: "fa-solid fa-bezier-curve" }
      ]
    },
    {
      categoryKey: "skills.cat3",
      items: [
        { name: "灵足 Robstride", icon: "fa-solid fa-gear" },
        { name: "2 轴机械臂", icon: "fa-solid fa-robot" },
        { name: "三轴龙门架", icon: "fa-solid fa-arrows-up-down-left-right" },
        { name: "全向麦轮 / 4阶爬梯", icon: "fa-solid fa-stairs" }
      ]
    },
    {
      categoryKey: "skills.cat4",
      items: [
        { name: "MATLAB R2024b", icon: "fa-solid fa-chart-area" },
        { name: "CubeMX / CMake", icon: "fa-solid fa-gears" },
        { name: "OpenOCD / SWD", icon: "fa-solid fa-terminal" },
        { name: "Python / Git", icon: "fa-brands fa-git-alt" }
      ]
    }
  ];

  /* =========================================================
     Theme Management
     ========================================================= */
  function initTheme() {
    const saved = localStorage.getItem("theme");
    const theme = saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.setAttribute("data-theme", theme);

    const toggleBtn = document.querySelector(".theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
      });
    }
  }

  /* =========================================================
     Dynamic Section Renderers
     ========================================================= */
  function renderContacts() {
    const container = document.querySelector(".intro-contact-links");
    if (!container || !window.i18n) return;

    container.innerHTML = CONTACT_LINKS.map((item) => {
      const label = window.i18n.t(item.key, item.key);
      const extAttrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `
        <a class="intro-contact-link" href="${item.href}"${extAttrs}>
          <span>${label}</span>
          <i class="${item.icon}" aria-hidden="true"></i>
        </a>
      `;
    }).join("");
  }

  function renderProjects() {
    const container = document.querySelector(".projects-grid");
    if (!container || !window.i18n) return;

    const isEn = window.i18n.getLang() === "en";

    container.innerHTML = PROJECTS.map((proj) => {
      const title = window.i18n.t(proj.titleKey, proj.id);
      const desc = window.i18n.t(proj.descKey, "");
      const badgeText = isEn ? proj.badgeEn : proj.badgeZh;
      const badgeClass = proj.badgeType === "real" ? "media-badge media-badge--real" : "media-badge media-badge--sim";

      const hintText = proj.videoPreview
        ? (isEn ? "Hover to preview" : "悬停预览视频")
        : (proj.zoomable ? (isEn ? "Click to zoom" : "点击放大查看") : "");

      const mediaHtml = proj.videoPreview
        ? `<video class="project-thumbnail" src="${proj.videoPreview}" muted loop playsinline preload="metadata" aria-label="${title}"></video>`
        : `<img class="project-thumbnail" src="${proj.thumbnail}" alt="${title}" loading="lazy">`;

      const metricsHtml = proj.metrics
        ? `<div class="project-metrics">${proj.metrics
            .map((m) => `<span class="project-metric">${m.k}: <strong>${m.v}</strong></span>`)
            .join("")}</div>`
        : "";

      const tagsHtml = proj.tags
        .map((tag) => `<span class="project-tag">${tag}</span>`)
        .join("");

      const actionsHtml = proj.actions
        .map((act) => {
          const label = window.i18n.t(act.labelKey, "");
          const extAttrs = act.external ? ' target="_blank" rel="noopener noreferrer"' : "";
          return `
            <a class="project-action" href="${act.href}"${extAttrs}>
              <i class="${act.icon}" aria-hidden="true"></i>
              <span>${label}</span>
            </a>
          `;
        })
        .join("");

      const wrapClass = proj.zoomable ? "project-thumbnail-wrapper is-zoomable" : "project-thumbnail-wrapper";
      const zoomAttr = proj.zoomable ? ` data-zoom-src="${proj.thumbnail}"` : "";

      return `
        <article class="card project-card reveal">
          <div class="${wrapClass}"${zoomAttr}>
            <span class="${badgeClass}"><span class="media-badge-dot"></span>${badgeText}</span>
            ${mediaHtml}
            ${hintText ? `<span class="media-hint">${hintText}</span>` : ""}
          </div>
          <div class="project-body">
            <h3>${title}</h3>
            <p>${desc}</p>
            ${metricsHtml}
            <div class="project-tags">${tagsHtml}</div>
            <div class="project-actions">${actionsHtml}</div>
          </div>
        </article>
      `;
    }).join("");

    bindProjectInteractions();
  }

  function bindProjectInteractions() {
    // Hover-to-Play muted preview on video cards
    document.querySelectorAll(".project-card").forEach((card) => {
      const video = card.querySelector("video.project-thumbnail");
      if (!video) return;
      card.addEventListener("mouseenter", () => {
        video.play().catch(() => {});
      });
      card.addEventListener("mouseleave", () => {
        video.pause();
      });
    });

    // Click-to-Zoom Lightbox on zoomable images
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    if (!lightbox || !lightboxImg) return;

    document.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.addEventListener("click", () => {
        lightboxImg.src = el.getAttribute("data-zoom-src");
        lightbox.classList.add("is-open");
      });
    });
  }

  function renderTimeline() {
    const container = document.querySelector(".timeline-container");
    if (!container || !window.i18n) return;

    container.innerHTML = TIMELINE_EVENTS.map((ev) => {
      const date = window.i18n.t(ev.dateKey, "");
      const title = window.i18n.t(ev.titleKey, "");
      const desc = window.i18n.t(ev.descKey, "");
      return `
        <div class="timeline-item reveal">
          <div class="timeline-dot"></div>
          <div class="timeline-date">${date}</div>
          <h3>${title}</h3>
          <p>${desc}</p>
        </div>
      `;
    }).join("");
  }

  function renderSkills() {
    const container = document.querySelector(".skills-wrapper");
    if (!container || !window.i18n) return;

    container.innerHTML = TECH_STACK.map((cat) => {
      const catName = window.i18n.t(cat.categoryKey, "");
      const badgesHtml = cat.items
        .map(
          (skill) => `
          <span class="skill-badge">
            <i class="${skill.icon}" aria-hidden="true"></i>
            <span>${skill.name}</span>
          </span>
        `
        )
        .join("");

      return `
        <div class="skill-category reveal">
          <h3>${catName}</h3>
          <div class="skill-list">${badgesHtml}</div>
        </div>
      `;
    }).join("");
  }

  /* =========================================================
     Lightbox, ScrollSpy, Back-to-Top & Reveal
     ========================================================= */
  let revealObserver = null;

  function initRevealAnimations() {
    if (revealObserver) revealObserver.disconnect();

    const targets = document.querySelectorAll(".arm-lab-card, .projects-grid .card, .timeline-item, .skill-category");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    targets.forEach((el, index) => {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", `${(index % 6) * 55}ms`);
      revealObserver.observe(el);
    });
  }

  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const closeBtn = document.getElementById("lightboxClose");
    if (!lightbox) return;

    const close = () => lightbox.classList.remove("is-open");
    if (closeBtn) closeBtn.addEventListener("click", close);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  function initScrollFeatures() {
    const backToTop = document.getElementById("backToTop");
    const sections = ["intro", "projects", "timeline", "skills"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const onScroll = () => {
      const y = window.scrollY;
      if (backToTop) backToTop.classList.toggle("is-visible", y > 420);

      let currentId = "intro";
      for (const sec of sections) {
        if (y >= sec.offsetTop - 160) currentId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    navLinks.forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const hash = anchor.getAttribute("href");
        const target = document.querySelector(hash);
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }

  function renderAllDynamicSections() {
    renderContacts();
    renderProjects();
    renderTimeline();
    renderSkills();
    initRevealAnimations();
  }

  function initSpotlightAndTicker() {
    // Cursor-tracking Aurora Spotlight on glass cards
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".project-card, .skill-category, .timeline-item");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }, { passive: true });

    // Subtle cycling robotics status ticker in Hero
    const tickerEl = document.getElementById("liveTickerText");
    if (!tickerEl) return;
    const phrases = [
      "STM32H7 · 灵足 2R 机械臂重力补偿",
      "MATLAB R2024b · 运动学与动力学前馈仿真",
      "麦轮全向底盘 · 4 阶楼梯攀爬联调",
      "三轴龙门架协同 · 0–600g 未知负载 DOB"
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % phrases.length;
      tickerEl.style.opacity = "0";
      setTimeout(() => {
        tickerEl.textContent = phrases[idx];
        tickerEl.style.opacity = "1";
      }, 240);
    }, 3600);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLightbox();
    initScrollFeatures();
    initSpotlightAndTicker();
  });

  document.addEventListener("i18nLoaded", renderAllDynamicSections);
})();
