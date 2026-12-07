(() => {
  const FALLBACK_LANGS = {
    zh: {
      meta: { title: "scy | 个人作品集" },
      nav: { home: "首页", projects: "项目", thoughts: "文章", langSwitch: "English" },
      intro: {
        avatarAlt: "个人头像",
        title: "你好，我是 scy",
        desc: "大二在校生 · 电子信息工程本科在读<br>深耕 STM32 嵌入式系统开发与底层驱动架构设计<br>专注于机器人运动控制、机械臂与龙门架机构协同及整机系统联调",
        contacts: { github: "GitHub 主页", repo: "核心代码库", videos: "实机视频合集" }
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
          title: "2R 机械臂 MATLAB 运动学与动力学前馈仿真",
          desc: "基于 LGRobotSystem 实机辨识参数（L1=350 mm, L2=147 mm），在 MATLAB R2024b 中构建 2R 机械臂可达工作空间、6 参数相位重力力矩场、INIT→PICK→HOME 二次贝塞尔抓取周期及「重力 + 刚体动力学 + 库仑摩擦」前馈力矩分解仿真，验证全周期峰值力矩（τ1=5.70 N·m, τ2=1.18 N·m）与平滑性。",
          codeLabel: "stm32-robot-control",
          detailLabel: "查看仿真详情"
        },
        p3: {
          title: "2 轴机械臂自主抓取与贝塞尔轨迹控制",
          desc: "基于 LGRobotSystem 实现机械臂「待机 → 下降对准 → 抓取保压 → 贝塞尔平滑抬升」全自动抓取流程。结合解析逆运动学、重力 + 刚体动力学 + 库仑摩擦综合前馈与 MIT 闭环控制，实机实现高速、低冲击、高重复精度的物体抓取与搬运。",
          codeLabel: "stm32-robot-control",
          detailLabel: "实机抓取视频"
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
        t1: { date: "2026.09 – 2026.12", title: "ROBOCON 2027「女娲补天」全自动机器人 · 运动控制", desc: "负责 ROBOCON 2027 赛季「女娲补天」全自动机器人的运动控制与整机联调，涵盖全向麦轮底盘、麦轮全向机器人攀爬 4 阶楼梯调试、灵足电机 2 轴机械臂及龙门架机构协同控制。" },
        t2: { date: "2025.10", title: "加入桂林航天工业学院机器人实验室", desc: "从嵌入式软件起步，逐步深入传统运动控制领域（运动学解算、PID 闭环控制与底层驱动调试）。" },
        t3: { date: "2025.09", title: "入学桂林航天工业学院", desc: "电子信息工程本科在读。" }
      },
      skills: { cat1: "嵌入式底层", cat2: "运动与控制", cat3: "驱动与机构", cat4: "仿真与工具" },
      footer: { copyright: "© 2026 scy · 嵌入式开发 / 机器人运控 / 机械臂与龙门架" }
    },
    en: {
      meta: { title: "scy | Portfolio" },
      nav: { home: "Home", projects: "Projects", thoughts: "Writing", langSwitch: "中文" },
      intro: {
        avatarAlt: "Profile Avatar",
        title: "Hi, I'm scy",
        desc: "Sophomore · B.Eng. in Electronic Information Engineering<br>Focused on STM32 Embedded Systems &amp; Low-Level Driver Architecture<br>Dedicated to Robot Motion Control, Manipulator &amp; Gantry Coordination, and Full-System Integration",
        contacts: { github: "GitHub Profile", repo: "Main Codebase", videos: "Hardware Demos" }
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
          title: "2R Robotic Arm MATLAB Kinematics & Dynamics Feedforward Simulation",
          desc: "Built in MATLAB R2024b using bench-identified LGRobotSystem parameters (L1=350 mm, L2=147 mm): simulates reachable workspace, 6-parameter phase gravity torque field, INIT→PICK→HOME quadratic Bezier grasp cycle, and full feedforward torque decomposition (gravity + rigid-body M(q)ddq+C(q,dq)dq + Coulomb friction; peak τ1=5.70 N·m, τ2=1.18 N·m).",
          codeLabel: "stm32-robot-control",
          detailLabel: "View Simulation"
        },
        p3: {
          title: "2-Axis Robotic Arm Autonomous Grasp & Bezier Trajectory",
          desc: "Full autonomous pick-and-lift cycle (INIT → PICK → dwell/grasp → Bezier lift) implemented on LGRobotSystem. Combines analytic 2R inverse kinematics, gravity + rigid-body + Coulomb friction feedforward, and MIT impedance control for smooth, low-impact hardware grasping.",
          codeLabel: "stm32-robot-control",
          detailLabel: "Grasp Video"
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
        t1: { date: "2026.09 – 2026.12", title: "ROBOCON 2027 \"Nvwa Mending the Sky\" Autonomous Robot · Motion Control", desc: "Developed and tuned full-machine motion control for the ROBOCON 2027 autonomous robot, covering Mecanum omnidirectional chassis, 4-step stair-climbing tuning, 2-axis Robstride robotic arm, and gantry mechanism coordination." },
        t2: { date: "2025.10", title: "Joined GUAT Robotics Laboratory", desc: "Started from embedded firmware development and progressed into classical motion control (kinematics modeling, closed-loop PID control, and low-level driver tuning)." },
        t3: { date: "2025.09", title: "Enrolled at Guilin University of Aerospace Technology", desc: "B.Eng. student in Electronic Information Engineering." }
      },
      skills: { cat1: "Embedded Firmware", cat2: "Motion & Control", cat3: "Actuators & Mech", cat4: "Simulation & Tools" },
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
