/**
 * ============================================================================
 * FARES NOSAIR — LINK HUB CONFIGURATION
 * ============================================================================
 * Edit this file to update your bio, contact details, links, or projects.
 * Changes take effect immediately after saving and pushing to GitHub.
 */

window.LINKS_CONFIG = {
  // Default language: "ar" or "en" (visitors can toggle anytime, or pass ?lang=ar / ?lang=en)
  defaultLang: "ar",

  // Profile identity
  profile: {
    avatarUrl: "./assets/avatar.jpg",
    fallbackAvatarUrl: "https://avatars.githubusercontent.com/u/181909029?v=4",
    handle: "@Fares-Nosair",
    nameEn: "Fares Nosair",
    nameAr: "فارس نصير",
    roleEn: "AI Engineer • Data Analyst • Web Developer",
    roleAr: "مهندس ذكاء اصطناعي • محلل بيانات • مطور مواقع",
    bioEn:
      "Data Science @ MNU. Building interactive dashboards, web experiences, automation workflows, and open-source AI tools.",
    bioAr:
      "علوم بيانات (MNU) — أبني مواقع تفاعلية، لوحات بيانات، حلول أتمتة، وأدوات ذكاء اصطناعي مفتوحة المصدر.",
    statusEn: "Available for freelance & collaborations",
    statusAr: "متاح للعمل الحر والمشاريع عن بُعد",
    locationEn: "Remote Worldwide • EN / AR",
    locationAr: "متاح عالمياً عن بُعد • عربي / إنجليزي",
    tagsEn: ["AI Tooling", "Data & BI", "Web Dev", "Automation"],
    tagsAr: ["ذكاء اصطناعي", "تحليل بيانات", "تطوير مواقع", "أتمتة"],
  },

  // Direct contact details (used for vCard download & copy buttons)
  contact: {
    email: "faresnoser92@gmail.com",
    whatsappNumber: "201554612439",
    whatsappDisplay: "+20 155 461 2439",
    telegramUrl: "https://t.me/Jvlock",
    discordUsername: "fares_noser",
    // Optional: Add your 17-19 digit Discord User ID here to open your DM profile directly via discord.com/users/<ID>
    discordUserId: "",
    portfolioUrl: "https://fares-nosair.github.io/freelance-portfolio/",
    linkedinUrl: "https://www.linkedin.com/in/fares-nosair/",
    githubUrl: "https://github.com/Fares-Nosair",
  },

  // Top quick-icon buttons under the bio
  quickActions: [
    {
      id: "whatsapp",
      icon: "whatsapp",
      labelEn: "WhatsApp",
      labelAr: "واتساب",
      url: "https://wa.me/201554612439",
      accent: "#25D366",
    },
    {
      id: "telegram",
      icon: "telegram",
      labelEn: "Telegram",
      labelAr: "تيليجرام",
      url: "https://t.me/Jvlock",
      accent: "#26A5E4",
    },
    {
      id: "discord",
      icon: "discord",
      labelEn: "Discord (fares_noser)",
      labelAr: "ديسكورد (fares_noser)",
      url: "https://discord.com/channels/@me",
      copyValue: "fares_noser",
      copyOnClick: true,
      accent: "#5865F2",
    },
    {
      id: "linkedin",
      icon: "linkedin",
      labelEn: "LinkedIn",
      labelAr: "لينكدإن",
      url: "https://www.linkedin.com/in/fares-nosair/",
      accent: "#0A66C2",
    },
    {
      id: "github",
      icon: "github",
      labelEn: "GitHub",
      labelAr: "جيت هب",
      url: "https://github.com/Fares-Nosair",
      accent: "#E2E8F0",
    },
    {
      id: "email",
      icon: "email",
      labelEn: "Email",
      labelAr: "البريد",
      url: "mailto:faresnoser92@gmail.com",
      accent: "#38BDF8",
    },
  ],

  // Featured primary spotlight card
  featured: {
    badgeEn: "Featured Portfolio",
    badgeAr: "الأبرز • معرض الأعمال",
    titleEn: "Freelance Portfolio & Live Demos",
    titleAr: "معرض الأعمال والنماذج التفاعلية",
    subtitleEn: "Websites, Interactive Dashboards, Automation & ROI Calculators",
    subtitleAr: "مواقع احترافية، لوحات بيانات تفاعلية، وأنظمة أتمتة",
    url: "https://fares-nosair.github.io/freelance-portfolio/",
    icon: "portfolio",
  },

  // Grouped link sections
  sections: [
    {
      id: "direct",
      titleEn: "Direct Contact",
      titleAr: "التواصل المباشر",
      links: [
        {
          icon: "whatsapp",
          accent: "#25D366",
          titleEn: "WhatsApp",
          titleAr: "تواصل عبر واتساب",
          subtitleEn: "+20 155 461 2439 • Fast reply",
          subtitleAr: "+20 155 461 2439 • رد سريع",
          url: "https://wa.me/201554612439",
          copyValue: "+201554612439",
        },
        {
          icon: "telegram",
          accent: "#26A5E4",
          titleEn: "Telegram",
          titleAr: "تواصل عبر تيليجرام",
          subtitleEn: "@Jvlock • Direct message",
          subtitleAr: "@Jvlock • رسالة مباشرة",
          url: "https://t.me/Jvlock",
          copyValue: "@Jvlock",
        },
        {
          icon: "discord",
          accent: "#5865F2",
          titleEn: "Discord",
          titleAr: "تواصل عبر ديسكورد",
          subtitleEn: "fares_noser • Direct message",
          subtitleAr: "fares_noser • رسالة مباشرة",
          url: "https://discord.com/channels/@me",
          copyValue: "fares_noser",
          copyOnClick: true,
        },
        {
          icon: "phone",
          accent: "#2DD4BF",
          titleEn: "Phone Call",
          titleAr: "اتصال هاتفي مباشر",
          subtitleEn: "+20 155 461 2439",
          subtitleAr: "+20 155 461 2439",
          url: "tel:+201554612439",
          copyValue: "+201554612439",
        },
        {
          icon: "email",
          accent: "#38BDF8",
          titleEn: "Email Me",
          titleAr: "راسلني بالبريد الإلكتروني",
          subtitleEn: "faresnoser92@gmail.com",
          subtitleAr: "faresnoser92@gmail.com",
          url: "mailto:faresnoser92@gmail.com",
          copyValue: "faresnoser92@gmail.com",
        },
      ],
    },
    {
      id: "profiles",
      titleEn: "Professional Profiles",
      titleAr: "حساباتي المهنية",
      links: [
        {
          icon: "linkedin",
          accent: "#0A66C2",
          titleEn: "LinkedIn",
          titleAr: "لينكدإن (LinkedIn)",
          subtitleEn: "Connect, experience & certifications",
          subtitleAr: "الخبرات، الشهادات، والتواصل المهني",
          url: "https://www.linkedin.com/in/fares-nosair/",
        },
        {
          icon: "github",
          accent: "#A78BFA",
          titleEn: "GitHub",
          titleAr: "جيت هب (GitHub)",
          subtitleEn: "@Fares-Nosair • Open-source AI tools & code",
          subtitleAr: "@Fares-Nosair • المشاريع والأدوات مفتوحة المصدر",
          url: "https://github.com/Fares-Nosair",
        },
      ],
    },
    {
      id: "freelance",
      titleEn: "Hire Me on Freelance Platforms",
      titleAr: "وظفني عبر منصات العمل الحر",
      layout: "grid",
      links: [
        {
          icon: "upwork",
          accent: "#14A800",
          titleEn: "Upwork",
          titleAr: "أب وورك",
          subtitleEn: "Global Freelance",
          subtitleAr: "عمل حر عالمي",
          url: "https://www.upwork.com/freelancers/~015b189c84e6384fe6",
        },
        {
          icon: "fiverr",
          accent: "#1DBF73",
          titleEn: "Fiverr",
          titleAr: "فايفر",
          subtitleEn: "Fixed-Price Gigs",
          subtitleAr: "خدمات مصغرة عالمية",
          url: "https://www.fiverr.com/newmix455",
        },
        {
          icon: "mostaql",
          accent: "#2386C8",
          titleEn: "Mostaql",
          titleAr: "مستقل",
          subtitleEn: "MENA Projects",
          subtitleAr: "مشاريع عربية احترافية",
          url: "https://mostaql.com/u/fares_nosair",
        },
        {
          icon: "khamsat",
          accent: "#F59E0B",
          titleEn: "Khamsat",
          titleAr: "خمسات",
          subtitleEn: "Fast Micro-Services",
          subtitleAr: "خدمات سريعة ومصغرة",
          url: "https://khamsat.com/user/faresnoser",
        },
      ],
    },
  ],

  // Compact open-source showcase from GitHub profile
  projects: {
    titleEn: "Open-Source Highlights",
    titleAr: "أبرز المشاريع مفتوحة المصدر",
    items: [
      {
        name: "opencode-agentrouter-support",
        tagEn: "AI Tooling",
        tagAr: "أدوات AI",
        descEn: "Use AgentRouter models seamlessly inside OpenCode",
        descAr: "تشغيل نماذج AgentRouter بسلاسة داخل OpenCode",
        url: "https://github.com/Fares-Nosair/opencode-agentrouter-support",
      },
      {
        name: "opencode-model-manager",
        tagEn: "Windows App",
        tagAr: "تطبيق ويندوز",
        descEn: "Local dashboard to manage OpenCode providers & models",
        descAr: "لوحة محلية لإدارة مزودي ونماذج OpenCode مباشرة",
        url: "https://github.com/Fares-Nosair/opencode-model-manager",
      },
      {
        name: "color-trigger",
        tagEn: "Python • CV",
        tagAr: "بايثون • أتمتة",
        descEn: "Color-based screen detection & automation with visual debug",
        descAr: "أداة أتمتة واكتشاف ألوان الشاشة مع عرض مباشر",
        url: "https://github.com/Fares-Nosair/color-trigger",
      },
    ],
  },
};
