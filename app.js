/* ============================================================================
   FARES NOSAIR — LINK HUB APPLICATION
   ============================================================================ */

(function () {
  "use strict";

  const CFG = window.LINKS_CONFIG;
  if (!CFG) return;

  // Hand-crafted inline SVG icons (zero broken icon font dependencies)
  const ICONS = {
    share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    qr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M18 18h3v3h-3z"/><path d="M18 14h3"/><path d="M14 18v3"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    verified: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 14.9 4.2 18.5 4.4 19.6 7.8 22 10.5 20.6 13.8 21.1 17.4 17.9 19 15.6 21.8 12 20.9 8.4 21.8 6.1 19 2.9 17.4 3.4 13.8 2 10.5 4.4 7.8 5.5 4.4 9.1 4.2 12 2Zm-1.2 13.6 5.2-5.2-1.4-1.4-3.8 3.8-1.7-1.7-1.4 1.4 3.1 3.1Z"/></svg>`,
    vcard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    portfolio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="m9 9 2 2 4-4"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.06 21.8h-.01a9.85 9.85 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.66-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`,
    discord: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/></svg>`,
    upwork: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.56 13.16c-1.1 0-2.12-.46-3.04-1.22l.23-1.08.01-.04c.2-1.14.84-3.06 2.8-3.06 1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7Zm0-7.79c-2.55 0-4.53 1.66-5.34 4.38-1.23-1.85-2.17-4.07-2.72-5.94H7.73v7.21c0 1.42-1.16 2.58-2.58 2.58s-2.58-1.16-2.58-2.58V3.81H0v7.21c0 2.84 2.31 5.15 5.15 5.15s5.15-2.31 5.15-5.15V9.8c.52 1.09 1.17 2.2 1.97 3.19l-1.66 7.82h2.66l1.2-5.67c1.06.68 2.28 1.1 3.69 1.1 2.98 0 5.4-2.42 5.4-5.44 0-3.01-2.42-5.43-5-5.43Z"/></svg>`,
    fiverr: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.25 16.25v-10h-10v-.625c0-1.034.841-1.875 1.875-1.875H10V0H8.125A5.632 5.632 0 0 0 2.5 5.625v.625H0V10h2.5v6.25H0V20h8.75v-3.75h-2.5V10h6.285v6.25H10V20h8.75v-3.75h-2.5Z"/><circle cx="14.375" cy="1.875" r="1.875"/></svg>`,
    mostaql: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M7.5 14.5 10 9.5l2 3.5 2-3.5 2.5 5"/></svg>`,
    khamsat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M15 8H9.8L9 12.2c.7-.5 1.5-.7 2.4-.7 2 0 3.4 1.2 3.4 3s-1.5 3-3.5 3c-1.4 0-2.5-.6-3.1-1.5"/></svg>`,
    repo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
  };

  const UI_STRINGS = {
    ar: {
      share: "مشاركة",
      vcard: "حفظ جهة الاتصال",
      copy: "نسخ",
      copied: "تم النسخ!",
      discordCopied: "تم نسخ يوزر ديسكورد (fares_noser) — جاري فتح Discord!",
      linkCopied: "تم نسخ رابط الصفحة!",
      vcardSaved: "تم تحميل بطاقة التواصل (.vcf)",
      qrTitle: "امسح الكود لمشاركة الصفحة",
      qrDesc: "وجّه كاميرا الموبايل لفتح صفحة الروابط مباشرة",
      copyUrl: "نسخ الرابط",
      downloadQr: "تحميل QR",
      qrDownloaded: "تم تحميل صورة QR!",
      footerCopy: `© ${new Date().getFullYear()} فارس نصير — كل روابط التواصل في مكان واحد`,
      toggleLang: "EN",
    },
    en: {
      share: "Share",
      vcard: "Save Contact",
      copy: "Copy",
      copied: "Copied!",
      discordCopied: "Copied Discord username (fares_noser) — opening Discord!",
      linkCopied: "Page link copied to clipboard!",
      vcardSaved: "Contact card (.vcf) downloaded",
      qrTitle: "Scan to Open Link Hub",
      qrDesc: "Point any phone camera to open Fares Nosair's links",
      copyUrl: "Copy Link",
      downloadQr: "Download QR",
      qrDownloaded: "QR code downloaded!",
      footerCopy: `© ${new Date().getFullYear()} Fares Nosair — All links in one place`,
      toggleLang: "عربي",
    },
  };

  // Resolve initial language (?lang=ar|en -> localStorage -> config default)
  const urlParams = new URLSearchParams(window.location.search);
  const queryLang = urlParams.get("lang");
  let currentLang =
    queryLang === "ar" || queryLang === "en"
      ? queryLang
      : localStorage.getItem("links_lang") || CFG.defaultLang || "en";

  let currentTheme =
    localStorage.getItem("links_theme") ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark");

  // Default to dark unless explicitly chosen light in localStorage (matches brand identity)
  if (!localStorage.getItem("links_theme")) {
    currentTheme = "dark";
  }

  let toastTimer = null;

  function t(en, ar) {
    return currentLang === "ar" ? ar : en;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  async function copyText(text, customMessage) {
    const strings = UI_STRINGS[currentLang];
    try {
      await navigator.clipboard.writeText(text);
      showToast(customMessage || strings.copied);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      showToast(customMessage || strings.copied);
    }
  }

  function getCanonicalShareUrl() {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      return window.location.origin + window.location.pathname;
    }
    return "https://fares-nosair.github.io/links/";
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("links_theme", theme);
    document.getElementById("themeBtnIcon").innerHTML =
      theme === "dark" ? ICONS.sun : ICONS.moon;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#070B14" : "#F4F7FB");
    }
  }

  function resolveLinkUrl(item) {
    if (item.icon === "discord" && CFG.contact && CFG.contact.discordUserId) {
      return `https://discord.com/users/${CFG.contact.discordUserId}`;
    }
    return item.url;
  }

  function renderProfile() {
    const p = CFG.profile;
    const strings = UI_STRINGS[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    document.getElementById("shareBtnIcon").innerHTML = ICONS.share;
    document.getElementById("shareBtnLabel").textContent = strings.share;
    document.getElementById("qrBtnIcon").innerHTML = ICONS.qr;
    document.getElementById("langBtnLabel").textContent = strings.toggleLang;

    const avatar = document.getElementById("profileAvatar");
    avatar.src = p.avatarUrl;
    avatar.alt = t(p.nameEn, p.nameAr);
    avatar.onerror = function () {
      if (p.fallbackAvatarUrl && this.src !== p.fallbackAvatarUrl) {
        this.src = p.fallbackAvatarUrl;
      }
    };

    document.getElementById("statusText").textContent = t(p.statusEn, p.statusAr);
    document.getElementById("profileName").textContent = t(p.nameEn, p.nameAr);
    document.getElementById("verifiedBadge").innerHTML = ICONS.verified;
    document.getElementById("profileHandle").textContent = p.handle;
    document.getElementById("profileRole").textContent = t(p.roleEn, p.roleAr);
    document.getElementById("profileBio").textContent = t(p.bioEn, p.bioAr);

    // Skill tags
    const tags = currentLang === "ar" ? p.tagsAr : p.tagsEn;
    document.getElementById("skillTags").innerHTML = tags
      .map((tag) => `<span class="skill-tag">${tag}</span>`)
      .join("");

    // Quick circular actions
    const quickNav = document.getElementById("quickActions");
    quickNav.innerHTML = CFG.quickActions
      .map((item) => {
        const label = t(item.labelEn, item.labelAr);
        const href = resolveLinkUrl(item);
        const isExternal = href.startsWith("http");
        const needsCopy = item.copyOnClick && !(item.icon === "discord" && CFG.contact.discordUserId);
        return `
          <a
            class="quick-icon-btn"
            href="${href}"
            ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}
            ${needsCopy ? `data-copy-on-click="${item.copyValue}"` : ""}
            aria-label="${label}"
            title="${label}"
            style="--icon-accent: ${item.accent};"
          >
            ${ICONS[item.icon] || ""}
          </a>
        `;
      })
      .join("");

    quickNav.querySelectorAll("[data-copy-on-click]").forEach((el) => {
      el.addEventListener("click", () => {
        const val = el.getAttribute("data-copy-on-click");
        copyText(val, UI_STRINGS[currentLang].discordCopied);
      });
    });

    // vCard CTA
    document.getElementById("vcardBtnIcon").innerHTML = ICONS.vcard;
    document.getElementById("vcardBtnLabel").textContent = strings.vcard;

    // Footer
    document.getElementById("footerLocation").textContent = t(p.locationEn, p.locationAr);
    document.getElementById("footerCopy").textContent = strings.footerCopy;
  }

  function renderFeatured() {
    const f = CFG.featured;
    const wrap = document.getElementById("featuredWrap");
    if (!f || !f.url) {
      wrap.innerHTML = "";
      return;
    }

    wrap.innerHTML = `
      <a class="featured-card" href="${f.url}" target="_blank" rel="noopener noreferrer">
        <div class="featured-icon-box">${ICONS[f.icon] || ICONS.portfolio}</div>
        <div class="featured-body">
          <div class="featured-badge">${t(f.badgeEn, f.badgeAr)}</div>
          <div class="featured-title">${t(f.titleEn, f.titleAr)}</div>
          <div class="featured-subtitle">${t(f.subtitleEn, f.subtitleAr)}</div>
        </div>
        <span class="link-arrow" aria-hidden="true">${ICONS.arrow}</span>
      </a>
    `;
  }

  function formatBidiText(text) {
    // Isolate phone numbers, emails, @handles, and ASCII usernames in LTR so RTL never flips digits or symbols
    return String(text).replace(
      /(\+\d[\d\s-]{6,}\d|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|@[A-Za-z0-9_-]+|[A-Za-z0-9]+_[A-Za-z0-9_]+)/g,
      '<bdi class="ltr-token" dir="ltr">$1</bdi>'
    );
  }

  function renderSections() {
    const stack = document.getElementById("sectionsStack");
    const strings = UI_STRINGS[currentLang];

    stack.innerHTML = CFG.sections
      .map((section) => {
        const isGrid = section.layout === "grid";
        const cardsHtml = section.links
          .map((link) => {
            const href = resolveLinkUrl(link);
            const isExternal = href.startsWith("http");
            const needsCopy = link.copyOnClick && !(link.icon === "discord" && CFG.contact.discordUserId);
            const copyBtn = link.copyValue
              ? `<button
                  type="button"
                  class="copy-inline-btn"
                  data-copy="${link.copyValue}"
                  aria-label="${strings.copy} ${link.copyValue}"
                  title="${strings.copy}"
                >${ICONS.copy}</button>`
              : "";

            return `
              <div class="link-card-wrap" style="--card-accent: ${link.accent || "#38bdf8"};">
                <a
                  class="link-card"
                  href="${href}"
                  ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}
                  ${needsCopy ? `data-copy-on-click="${link.copyValue}"` : ""}
                >
                  <div class="link-icon-box">${ICONS[link.icon] || ICONS.arrow}</div>
                  <div class="link-meta">
                    <div class="link-title">${t(link.titleEn, link.titleAr)}</div>
                    <div class="link-subtitle">${formatBidiText(t(link.subtitleEn, link.subtitleAr))}</div>
                  </div>
                  <span class="link-arrow" aria-hidden="true">${ICONS.arrow}</span>
                </a>
                ${copyBtn}
              </div>
            `;
          })
          .join("");

        return `
          <section class="link-section reveal" aria-label="${t(section.titleEn, section.titleAr)}">
            <h2 class="section-heading">${t(section.titleEn, section.titleAr)}</h2>
            <div class="${isGrid ? "links-grid" : "links-list"}">
              ${cardsHtml}
            </div>
          </section>
        `;
      })
      .join("");

    // Bind inline copy buttons
    stack.querySelectorAll(".copy-inline-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const val = btn.getAttribute("data-copy");
        copyText(val, `${strings.copied} (${val})`);
      });
    });

    // Bind copy-on-click links (e.g. Discord username before numeric ID is configured)
    stack.querySelectorAll("[data-copy-on-click]").forEach((el) => {
      el.addEventListener("click", () => {
        const val = el.getAttribute("data-copy-on-click");
        copyText(val, UI_STRINGS[currentLang].discordCopied);
      });
    });
  }

  function renderProjects() {
    const proj = CFG.projects;
    const container = document.getElementById("projectsSection");
    if (!proj || !proj.items || !proj.items.length) {
      container.innerHTML = "";
      return;
    }

    container.innerHTML = `
      <h2 class="section-heading">${t(proj.titleEn, proj.titleAr)}</h2>
      <div class="projects-list">
        ${proj.items
          .map(
            (item) => `
          <a class="project-card" href="${item.url}" target="_blank" rel="noopener noreferrer">
            <div class="project-body">
              <div class="project-top">
                <span class="project-name" dir="ltr">${item.name}</span>
                <span class="project-tag">${t(item.tagEn, item.tagAr)}</span>
              </div>
              <p class="project-desc">${t(item.descEn, item.descAr)}</p>
            </div>
            <span class="link-arrow" aria-hidden="true">${ICONS.arrow}</span>
          </a>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderModalTexts() {
    const strings = UI_STRINGS[currentLang];
    document.getElementById("qrModalTitle").textContent = strings.qrTitle;
    document.getElementById("qrModalDesc").textContent = strings.qrDesc;
    document.getElementById("copyPageUrlBtn").textContent = strings.copyUrl;
    document.getElementById("downloadQrBtn").textContent = strings.downloadQr;
    document.getElementById("qrUrlText").textContent = getCanonicalShareUrl();
  }

  function renderAll() {
    renderProfile();
    renderFeatured();
    renderSections();
    renderProjects();
    renderModalTexts();
  }

  function downloadVCard() {
    const p = CFG.profile;
    const c = CFG.contact;
    const vcardLines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:Nosair;Fares;;;`,
      `FN:${p.nameEn}`,
      `TITLE:${p.roleEn}`,
      `TEL;TYPE=CELL,VOICE:+${c.whatsappNumber}`,
      `EMAIL;TYPE=INTERNET:${c.email}`,
      `URL:${c.portfolioUrl}`,
      `X-SOCIALPROFILE;TYPE=linkedin:${c.linkedinUrl}`,
      `X-SOCIALPROFILE;TYPE=github:${c.githubUrl}`,
      `NOTE:${p.bioEn}`,
      "END:VCARD",
    ];
    const blob = new Blob([vcardLines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Fares_Nosair.vcf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(UI_STRINGS[currentLang].vcardSaved);
  }

  function renderQrSvg(url) {
    const container = document.getElementById("qrContainer");
    if (typeof window.qrcode === "function") {
      const qr = window.qrcode(0, "M");
      qr.addData(url);
      qr.make();
      container.innerHTML = qr.createSvgTag({ scalable: true, margin: 1 });
      const svg = container.querySelector("svg");
      if (svg) {
        svg.setAttribute("aria-label", "QR Code for " + url);
      }
    } else {
      // Graceful fallback if CDN is blocked offline
      const encoded = encodeURIComponent(url);
      container.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encoded}" alt="QR Code" />`;
    }
  }

  function openQrModal() {
    const modal = document.getElementById("qrModal");
    const url = getCanonicalShareUrl();
    renderModalTexts();
    renderQrSvg(url);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeQrModal() {
    const modal = document.getElementById("qrModal");
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function downloadQrImage() {
    const container = document.getElementById("qrContainer");
    const svg = container.querySelector("svg");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 640;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 36, 36, 568, 568);
      URL.revokeObjectURL(url);

      const pngUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = "Fares_Nosair_Links_QR.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast(UI_STRINGS[currentLang].qrDownloaded);
    };
    img.src = url;
  }

  async function handleShare() {
    const shareUrl = getCanonicalShareUrl();
    const title = t("Fares Nosair — Official Links", "فارس نصير — روابط التواصل");
    if (navigator.share) {
      try {
        await navigator.share({ title, url: shareUrl });
        return;
      } catch {
        // User cancelled or share unavailable; fallback to copy
      }
    }
    copyText(shareUrl, UI_STRINGS[currentLang].linkCopied);
  }

  // Event listeners
  document.getElementById("langBtn").addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    localStorage.setItem("links_lang", currentLang);
    renderAll();
  });

  document.getElementById("themeBtn").addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  document.getElementById("shareBtn").addEventListener("click", handleShare);
  document.getElementById("vcardBtn").addEventListener("click", downloadVCard);
  document.getElementById("qrBtn").addEventListener("click", openQrModal);
  document.getElementById("qrCloseBtn").addEventListener("click", closeQrModal);

  document.getElementById("qrModal").addEventListener("click", (e) => {
    if (e.target.id === "qrModal") closeQrModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeQrModal();
  });

  document.getElementById("copyPageUrlBtn").addEventListener("click", () => {
    copyText(getCanonicalShareUrl(), UI_STRINGS[currentLang].linkCopied);
  });

  document.getElementById("downloadQrBtn").addEventListener("click", downloadQrImage);

  // Initialize
  applyTheme(currentTheme);
  renderAll();
})();
