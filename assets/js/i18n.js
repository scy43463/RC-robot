(() => {
  const FALLBACK_LANGS = {
    zh: {
      meta: { title: "scy | 个人作品集" },
      nav: { home: "首页", projects: "项目", thoughts: "文章", langSwitch: "English" },
      intro: {
        avatarAlt: "个人头像",
        title: "你好，我是 scy",
        desc: "大二在校生 · 电子信息工程本科在读<br>深耕 STM32 嵌入式系统开发与底层驱动架构设计<br>专注于机器人运动控制、机械臂与龙门架机构协同及整机系统联调",
        contacts: { email: "邮箱", github: "GitHub", bilibili: "哔哩哔哩", videos: "项目展示" }
      },
      sections: { projects: "个人项目", notes: "写作", timeline: "经历时间轴", skills: "技术栈" },
      projects: {
        p1: {
          title: "灵足电机 2 轴机械臂重力补偿与整机控制",
          desc: "基于 STM32 与灵足（Robstride）关节电机的 2 轴机械臂控制系统，完成动力学重力补偿前馈控制、龙门架机构协同与底层 CAN 驱动调试。实机测试中 2 轴机械臂可在工作空间内任意位姿稳定悬停与柔顺拖动。",
          codeLabel: "stm32-robot-control",
          detailLabel: "实机视频"
        },
        p2: {
          title: "代表项目二（线稿 / 设计风）",
          desc: "支持像参考站一样的线稿/CAD 风格封面（深色模式下自动反色适配），适合展示算法、结构设计、硬件原理或架构图类作品。",
          codeLabel: "项目仓库",
          detailLabel: "查看详情"
        },
        p3: {
          title: "代表项目三（仿真 / 演示）",
          desc: "适合展示带数据评测、可视化界面、仿真演示或交互原型的作品。点击下方按钮可跳转至项目详情页查看完整演示与指标表格。",
          codeLabel: "项目仓库",
          detailLabel: "查看详情"
        },
        p4: {
          title: "代表项目四（综合工程）",
          desc: "可灵活增删项目数量。每张卡片均支持自定义标签、开源仓库链接、在线预览链接以及锚点跳转至项目页对应展区。",
          codeLabel: "项目仓库",
          detailLabel: "查看详情"
        }
      },
      notes: {
        kicker: "长文 / 文档 · 2026",
        title: "我的代表文章 / 技术文档标题（待替换）",
        desc: "这里可以放置你的代表性长文、技术总结、设计规范或 PDF/Word 文档下载入口。"
      },
      timeline: {
        t1: { date: "2026.06 – 至今", title: "当前核心项目 / 角色（待替换）", desc: "简要描述你目前正在负责或深入钻研的方向与项目成果。" },
        t2: { date: "2025.09 – 2026.05", title: "重要竞赛 / 实习 / 科研经历", desc: "记录你在该阶段承担的核心职责、解决的关键问题以及取得的成绩。" },
        t3: { date: "2025.03", title: "加入实验室 / 技术团队", desc: "从基础开发起步，逐步深入核心领域并完成多个完整工程项目落地。" },
        t4: { date: "2024.09", title: "电子信息工程本科在读", desc: "开启嵌入式系统与机器人控制方向的学习与工程实践。" }
      },
      skills: { cat1: "核心方向", cat2: "工程与算法", cat3: "设计与仿真", cat4: "软件与工具" },
      footer: { copyright: "© 2026 scy · 嵌入式开发 / 机器人运控 / 机械臂与龙门架" }
    },
    en: {
      meta: { title: "scy | Portfolio" },
      nav: { home: "Home", projects: "Projects", thoughts: "Writing", langSwitch: "中文" },
      intro: {
        avatarAlt: "Profile Avatar",
        title: "Hi, I'm scy",
        desc: "Sophomore · B.Eng. in Electronic Information Engineering<br>Focused on STM32 Embedded Systems &amp; Low-Level Driver Architecture<br>Dedicated to Robot Motion Control, Manipulator &amp; Gantry Coordination, and Full-System Integration",
        contacts: { email: "Email", github: "GitHub", bilibili: "Bilibili", videos: "Showcase" }
      },
      sections: { projects: "Projects", notes: "Writing", timeline: "Timeline", skills: "Tech Stack" },
      projects: {
        p1: {
          title: "2-Axis Robstride Robotic Arm Gravity Compensation & Control",
          desc: "STM32-based 2-axis robotic arm control system powered by Robstride (灵足) actuators, featuring dynamic feedforward gravity compensation, gantry mechanism coordination, and low-level CAN driver tuning for smooth compliant positioning and zero-drift hovering.",
          codeLabel: "stm32-robot-control",
          detailLabel: "Hardware Video"
        },
        p2: {
          title: "Featured Project 02 (Lineart / CAD)",
          desc: "Supports lineart/CAD-style thumbnails with automatic dark-mode inversion, ideal for algorithms, mechanical/hardware schematics, or system diagrams.",
          codeLabel: "Repository",
          detailLabel: "View Details"
        },
        p3: {
          title: "Featured Project 03 (Demo / Eval)",
          desc: "Great for projects with benchmarks, simulation demos, or interactive visualizations. Links directly to its dedicated section on the projects showcase page.",
          codeLabel: "Repository",
          detailLabel: "View Details"
        },
        p4: {
          title: "Featured Project 04 (Systems)",
          desc: "Easily add or remove cards. Each project supports custom tags, external repo/demo links, and anchored detail views.",
          codeLabel: "Repository",
          detailLabel: "View Details"
        }
      },
      notes: {
        kicker: "ARTICLE / DOC · 2026",
        title: "Featured Article or Technical Document (Placeholder)",
        desc: "Highlight a flagship essay, technical whitepaper, design spec, or downloadable document here."
      },
      timeline: {
        t1: { date: "2026.06 – Present", title: "Current Focus / Role (Placeholder)", desc: "Brief summary of your current project responsibilities and technical focus." },
        t2: { date: "2025.09 – 2026.05", title: "Key Competition / Internship / Research", desc: "Core contributions, engineering milestones, and measurable outcomes." },
        t3: { date: "2025.03", title: "Joined Lab / Engineering Team", desc: "Progressed from foundational development to end-to-end project delivery." },
        t4: { date: "2024.09", title: "B.Eng. in Electronic Information Engineering", desc: "Started undergraduate studies and hands-on engineering in embedded systems and robotics." }
      },
      skills: { cat1: "Core Focus", cat2: "Engineering", cat3: "Design & Sim", cat4: "Tools & Workflow" },
      footer: { copyright: "© 2026 scy · Embedded Systems / Robot Control / Manipulator & Gantry" }
    }
  };

  let currentLang = localStorage.getItem("lang") || "zh";
  let translations = FALLBACK_LANGS[currentLang] || FALLBACK_LANGS.zh;

  function resolveKey(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function t(key, fallback = "") {
    const val = resolveKey(translations, key);
    return val !== undefined ? val : fallback;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    const pageTitle = t("meta.title");
    if (pageTitle) document.title = pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = resolveKey(translations, key);
      if (val === undefined) return;
      if (el.tagName === "IMG") {
        el.alt = val;
      } else {
        el.innerHTML = val;
      }
    });

    document.dispatchEvent(new CustomEvent("i18nLoaded", { detail: { lang: currentLang } }));
  }

  async function loadLanguage(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    localStorage.setItem("lang", currentLang);

    // Render immediately with built-in fallback to avoid empty-section flash
    translations = FALLBACK_LANGS[currentLang] || FALLBACK_LANGS.zh;
    applyTranslations();

    try {
      const res = await fetch(`lang/${currentLang}.json?t=${Date.now()}`);
      if (!res.ok) throw new Error("Failed to fetch locale file");
      translations = await res.json();
      applyTranslations();
    } catch (_) {
      // Keep fallback translations (e.g. file:// local preview)
    }
  }

  function toggleLanguage() {
    loadLanguage(currentLang === "zh" ? "en" : "zh");
  }

  window.i18n = {
    t,
    loadLanguage,
    toggleLanguage,
    getLang: () => currentLang
  };

  document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.querySelector(".lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", toggleLanguage);
    }
    loadLanguage(currentLang);
  });
})();
