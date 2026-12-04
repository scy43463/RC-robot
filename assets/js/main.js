(() => {
  /* =========================================================
     Portfolio Configuration & Data
     发送你的作品后，直接修改这里的配置即可快速更新全站内容
     ========================================================= */
  const CONTACT_LINKS = [
    { key: "intro.contacts.email", href: "mailto:your-email@example.com", icon: "fa-solid fa-envelope", external: false },
    { key: "intro.contacts.github", href: "https://github.com/scy43463", icon: "fa-brands fa-github", external: true },
    { key: "intro.contacts.bilibili", href: "https://space.bilibili.com/", icon: "fa-solid fa-tv", external: true },
    { key: "intro.contacts.videos", href: "projects.html", icon: "fa-solid fa-video", external: false }
  ];

  const PROJECTS = [
    {
      id: "project-1",
      titleKey: "projects.p1.title",
      descKey: "projects.p1.desc",
      videoPreview: "assets/videos/arm-gravity-comp.mp4#t=0.5",
      thumbnail: "assets/images/project-1.svg",
      lineart: false,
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
      lineart: false,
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
      lineart: false,
      tags: ["Autonomous Grasp", "Bezier", "Analytic IK", "Dynamics FF", "STM32"],
      actions: [
        { labelKey: "projects.p3.codeLabel", href: "https://github.com/scy43463/stm32-robot-control", icon: "fa-brands fa-github", external: true },
        { labelKey: "projects.p3.detailLabel", href: "projects.html#project-3", icon: "fa-solid fa-play", external: false }
      ]
    },
    {
      id: "project-4",
      titleKey: "projects.p4.title",
      descKey: "projects.p4.desc",
      thumbnail: "assets/images/project-4.svg",
      lineart: false,
      tags: ["Full Stack", "Hardware", "Real-time", "Control"],
      actions: [
        { labelKey: "projects.p4.codeLabel", href: "https://github.com/your-username", icon: "fa-brands fa-github", external: true },
        { labelKey: "projects.p4.detailLabel", href: "projects.html#project-4", icon: "fa-solid fa-play", external: false }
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
        { name: "C / C++", icon: "fa-solid fa-code" },
        { name: "Python", icon: "fa-brands fa-python" },
        { name: "STM32 / HAL", icon: "fa-solid fa-microchip" },
        { name: "RTOS / Linux", icon: "fa-brands fa-linux" }
      ]
    },
    {
      categoryKey: "skills.cat2",
      items: [
        { name: "PyTorch", icon: "fa-solid fa-brain" },
        { name: "OpenCV", icon: "fa-solid fa-eye" },
        { name: "Control / Algo", icon: "fa-solid fa-sliders" },
        { name: "Data Pipeline", icon: "fa-solid fa-diagram-project" }
      ]
    },
    {
      categoryKey: "skills.cat3",
      items: [
        { name: "ROS 2", icon: "fa-solid fa-robot" },
        { name: "MuJoCo / Sim", icon: "fa-solid fa-cube" },
        { name: "MATLAB", icon: "fa-solid fa-wave-square" },
        { name: "Figma / CAD", icon: "fa-solid fa-compass-drafting" }
      ]
    },
    {
      categoryKey: "skills.cat4",
      items: [
        { name: "Git", icon: "fa-brands fa-git-alt" },
        { name: "Docker", icon: "fa-brands fa-docker" },
        { name: "CMake", icon: "fa-solid fa-gears" },
        { name: "VS Code", icon: "fa-solid fa-terminal" }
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

    container.innerHTML = PROJECTS.map((proj) => {
      const title = window.i18n.t(proj.titleKey, proj.id);
      const desc = window.i18n.t(proj.descKey, "");
      const imgClass = proj.lineart ? "project-thumbnail project-thumbnail--lineart" : "project-thumbnail";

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

      const mediaHtml = proj.videoPreview
        ? `<video class="${imgClass}" src="${proj.videoPreview}" muted playsinline preload="metadata" aria-label="${title}"></video>`
        : `<img class="${imgClass}" src="${proj.thumbnail}" alt="${title}" loading="lazy">`;

      return `
        <article class="card project-card reveal">
          <div class="project-thumbnail-wrapper">
            ${mediaHtml}
          </div>
          <div class="project-body">
            <h3>${title}</h3>
            <p>${desc}</p>
            <div class="project-tags">${tagsHtml}</div>
            <div class="project-actions">${actionsHtml}</div>
          </div>
        </article>
      `;
    }).join("");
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
     Scroll Reveal & Smooth Anchor Scroll
     ========================================================= */
  let revealObserver = null;

  function initRevealAnimations() {
    if (revealObserver) {
      revealObserver.disconnect();
    }

    const targets = document.querySelectorAll(".projects-grid .card, .timeline-item, .skill-category, .note-card");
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
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    targets.forEach((el, index) => {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", `${(index % 6) * 60}ms`);
      revealObserver.observe(el);
    });
  }

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const hash = anchor.getAttribute("href");
        if (!hash || hash === "#") return;
        const target = document.querySelector(hash);
        if (!target) return;

        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: "smooth" });

        document.querySelectorAll(".nav-links a").forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === hash);
        });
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

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initSmoothScroll();
  });

  document.addEventListener("i18nLoaded", renderAllDynamicSections);
})();
