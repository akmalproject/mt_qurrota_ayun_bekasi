/* ==========================================================================
   REUSABLE UI COMPONENTS (Bilingual ID/AR + Full LTR/RTL)
   - Navbar + Top Utility Bar + Mobile Drawer + Language Switcher
   - Page Hero + Breadcrumb
   - CTA Banner + Footer + Floating WhatsApp Button
   - Reusable Cards (Activity, Facility, News, Status Badge)
   ========================================================================== */

window.MTQA = window.MTQA || {};

window.MTQA.Components = (function () {
  const esc = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function getWaUrl(message) {
    const num = window.MTQA.SITE_META.whatsappInternational;
    return `https://wa.me/${num}${message ? "?text=" + encodeURIComponent(message) : ""}`;
  }

  function renderStatusBadge(type, lang) {
    const t = window.MTQA.CONTENT[lang].badges;
    const iconMap = {
      confirmed: "checkCircle",
      draft: "alertTriangle",
      placeholder: "info"
    };
    return `<span class="status-badge status-${type}">${window.MTQA.icon(iconMap[type] || "info")}<span>${esc(t[type] || type)}</span></span>`;
  }

  function renderLangSwitcher(lang, light = false) {
    return `
      <div class="lang-switcher ${light ? "lang-switcher-light" : ""}" role="group" aria-label="${lang === "ar" ? "تغيير اللغة" : "Pilih Bahasa"}">
        <button type="button" class="lang-btn ${lang === "id" ? "active" : ""}" data-set-lang="id" aria-pressed="${lang === "id"}">ID</button>
        <button type="button" class="lang-btn ${lang === "ar" ? "active" : ""}" data-set-lang="ar" aria-pressed="${lang === "ar"}">العربية</button>
      </div>
    `;
  }

  function renderBrand(lang, inFooter = false) {
    const meta = window.MTQA.SITE_META;
    const title = lang === "ar" ? meta.shortTitleAr : meta.shortTitleId;
    const sub = lang === "ar" ? meta.shortSubAr : meta.shortSubId;
    const logoContent = meta.assets.logoUrl
      ? `<img src="${esc(meta.assets.logoUrl)}" alt="${esc(lang === "ar" ? meta.institutionNameAr : meta.institutionNameId)}">`
      : window.MTQA.icon("emblem");

    return `
      <a href="index.html" class="brand" aria-label="${esc(lang === "ar" ? meta.institutionNameAr : meta.institutionNameId)}">
        <span class="brand-emblem" title="${esc(lang === "ar" ? meta.institutionNameAr : meta.institutionNameId)}">${logoContent}</span>
        <span class="brand-text">
          <span class="brand-title" style="${inFooter ? "color:#FFFFFF;" : ""}">${esc(title)}</span>
          <span class="brand-subtitle" style="${inFooter ? "color:#E1F4EA;" : ""}">${esc(sub)}</span>
        </span>
      </a>
    `;
  }

  function renderHeader(lang, activePage) {
    const t = window.MTQA.CONTENT[lang];
    const meta = window.MTQA.SITE_META;

    const navHtml = t.nav
      .map((item) => {
        const isActive = item.id === activePage ? "active" : "";
        if (item.children && item.children.length) {
          return `
            <li class="nav-item">
              <a href="${item.href}" class="nav-link ${isActive}">
                <span>${esc(item.label)}</span>
                ${window.MTQA.icon("chevronDown")}
              </a>
              <div class="nav-dropdown" role="menu">
                ${item.children
                  .map((sub) => `<a href="${sub.href}" role="menuitem">${esc(sub.label)}</a>`)
                  .join("")}
              </div>
            </li>
          `;
        }
        return `
          <li class="nav-item">
            <a href="${item.href}" class="nav-link ${isActive}">${esc(item.label)}</a>
          </li>
        `;
      })
      .join("");

    const mobileNavHtml = t.nav
      .map((item) => {
        const isActive = item.id === activePage ? "active" : "";
        return `<li><a href="${item.href}" class="${isActive}"><span>${esc(item.label)}</span>${window.MTQA.icon("chevronRight")}</a></li>`;
      })
      .join("");

    return `
      <a href="#main-content" class="skip-link">${esc(t.skipToContent)}</a>

      <!-- Main Sticky Navbar (Single Clean White Bar + Scroll Progress Line) -->
      <header class="site-header" id="siteHeader">
        <div class="scroll-progress-track" aria-hidden="true"><div class="scroll-progress-bar" id="scrollProgressBar"></div></div>
        <div class="container navbar">
          ${renderBrand(lang, false)}

          <nav aria-label="${lang === "ar" ? "القائمة الرئيسية" : "Navigasi Utama"}">
            <ul class="nav-menu">
              ${navHtml}
            </ul>
          </nav>

          <div class="nav-actions">
            ${renderLangSwitcher(lang, true)}
            <a href="pendaftaran.html" class="btn btn-primary nav-cta-desktop">
              <span>${esc(t.ctaNav)}</span>
            </a>
            <button type="button" class="mobile-toggle" id="mobileMenuOpen" aria-label="${lang === "ar" ? "فتح القائمة" : "Buka Menu"}" aria-expanded="false">
              ${window.MTQA.icon("menu")}
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Drawer -->
      <div class="mobile-drawer-overlay" id="mobileDrawerOverlay"></div>
      <aside class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer-header">
          ${renderBrand(lang, false)}
          <button type="button" class="mobile-drawer-close" id="mobileMenuClose" aria-label="${lang === "ar" ? "إغلاق القائمة" : "Tutup Menu"}">
            ${window.MTQA.icon("x")}
          </button>
        </div>
        <div class="mobile-drawer-body">
          <div style="margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);">${lang === "ar" ? "اختر اللغة" : "Bahasa / اللغة"}</span>
            ${renderLangSwitcher(lang, true)}
          </div>
          <ul class="mobile-nav-list">
            ${mobileNavHtml}
          </ul>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <a href="pendaftaran.html" class="btn btn-gold" style="width:100%;">
              <span>${esc(t.ctaNav)}</span>
              ${window.MTQA.icon("arrowRight")}
            </a>
            <a href="${getWaUrl()}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="width:100%;">
              ${window.MTQA.icon("whatsapp")}
              <span>WhatsApp: ${esc(meta.whatsappDisplay)}</span>
            </a>
          </div>
        </div>
      </aside>
    `;
  }

  function renderPageHero(lang, title, subtitle, breadcrumbItems) {
    const homeLabel = lang === "ar" ? "الرئيسية" : "Beranda";
    const crumbs = [
      `<a href="index.html">${esc(homeLabel)}</a>`,
      ...breadcrumbItems.map((b, idx) =>
        idx === breadcrumbItems.length - 1 || !b.href
          ? `<span aria-current="page" style="color:#FFFFFF;font-weight:600;">${esc(b.label)}</span>`
          : `<a href="${b.href}">${esc(b.label)}</a>`
      )
    ].join(`<span class="breadcrumb-sep">${window.MTQA.icon("chevronRight")}</span>`);

    return `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">${crumbs}</nav>
          <h1>${esc(title)}</h1>
          <p>${esc(subtitle)}</p>
        </div>
      </section>
    `;
  }

  function renderCtaBanner(lang) {
    const t = window.MTQA.CONTENT[lang].ctaBanner;
    const waMsg = "DAFTAR";

    return `
      <section class="cta-banner-wrap">
        <div class="container">
          <div class="cta-banner reveal">
            <div class="cta-banner-left">
              <div class="cta-banner-icon">${window.MTQA.icon("graduationCap")}</div>
              <div>
                <h2 class="cta-banner-title">${esc(t.title)}</h2>
                <p class="cta-banner-text">${esc(t.text)}</p>
                <div style="margin-top:10px;">
                  <span class="status-badge" style="background:rgba(255,255,255,0.14);color:#E1F4EA;border:1px solid rgba(255,255,255,0.28);">
                    ${window.MTQA.icon("checkCircle")}
                    <span>${esc(t.note)}</span>
                  </span>
                </div>
              </div>
            </div>
            <div class="cta-banner-actions">
              <a href="pendaftaran.html" class="btn btn-gold">
                <span>${esc(t.btnPrimary)}</span>
                ${window.MTQA.icon("arrowRight")}
              </a>
              <a href="${getWaUrl(waMsg)}" target="_blank" rel="noopener" class="btn btn-outline-light">
                ${window.MTQA.icon("whatsapp")}
                <span>${esc(t.btnSecondary)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderFooter(lang) {
    const t = window.MTQA.CONTENT[lang];
    const meta = window.MTQA.SITE_META;
    const address = lang === "ar" ? meta.addressAr : meta.addressId;

    const quickLinks = t.nav.slice(0, 5);
    const infoLinks = [
      ...t.nav.slice(5),
      { label: t.ctaNav, href: "pendaftaran.html" }
    ];

    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              ${renderBrand(lang, true)}
              <p class="footer-brand-desc">${esc(t.footer.desc)}</p>
              <div class="footer-socials">
                <a href="${getWaUrl()}" target="_blank" rel="noopener" class="social-circle" aria-label="WhatsApp" title="WhatsApp ${esc(meta.whatsappDisplay)}">
                  ${window.MTQA.icon("whatsapp")}
                </a>
                <a href="${meta.instagramUrl}" target="_blank" rel="noopener" class="social-circle" aria-label="Instagram" title="${esc(meta.instagramHandle)}">
                  ${window.MTQA.icon("instagram")}
                </a>
                <a href="kontak.html" class="social-circle" aria-label="Facebook" title="${esc(meta.facebookName)}">
                  ${window.MTQA.icon("facebook")}
                </a>
              </div>
            </div>

            <div>
              <h3 class="footer-heading">${esc(t.footer.quickNavTitle)}</h3>
              <ul class="footer-links">
                ${quickLinks.map((l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join("")}
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">${esc(t.footer.infoTitle)}</h3>
              <ul class="footer-links">
                ${infoLinks.map((l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join("")}
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">${esc(t.footer.contactTitle)}</h3>
              <ul class="footer-contact-list">
                <li>
                  ${window.MTQA.icon("mapPin")}
                  <div>
                    <div>${esc(address)}</div>
                    <a href="${esc(meta.mapsUrl)}" target="_blank" rel="noopener" style="display:inline-block;margin-top:4px;color:var(--accent-gold);font-weight:600;font-size:0.82rem;text-decoration:underline;">
                      ${esc(t.footer.mapLinkLabel)}
                    </a>
                  </div>
                </li>
                <li>
                  ${window.MTQA.icon("phone")}
                  <a href="${getWaUrl()}" target="_blank" rel="noopener" dir="ltr">${esc(meta.whatsappDisplay)}</a>
                </li>
                <li>
                  ${window.MTQA.icon("instagram")}
                  <a href="${meta.instagramUrl}" target="_blank" rel="noopener" dir="ltr">${esc(meta.instagramHandle)}</a>
                </li>
                <li>
                  ${window.MTQA.icon("facebook")}
                  <span>${esc(meta.facebookName)}</span>
                </li>
                <li>
                  ${window.MTQA.icon("clock")}
                  <span style="opacity:0.78;">${esc(t.footer.hoursPlaceholder)}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <div>
              <div>${esc(t.footer.copyright)}</div>
              <div style="font-size:0.76rem;opacity:0.7;margin-top:3px;">${esc(t.footer.dataStatusNote)}</div>
            </div>
            <div>${renderLangSwitcher(lang, false)}</div>
          </div>
        </div>
      </footer>

      <!-- Floating Quick Controls Stack (Back-to-Top + Quick Section Jump Drop-up + Animated WhatsApp) -->
      <div class="floating-controls" id="floatingControls">
        <div class="quick-nav-wrap" id="backToTopWrap">
          <div class="quick-jump-menu" id="quickJumpMenu" role="menu" aria-hidden="true">
            <div class="quick-jump-header">
              <span>${lang === "ar" ? "تنقل سريع في الصفحة" : "Navigasi Cepat Halaman"}</span>
            </div>
            <div class="quick-jump-list" id="quickJumpList"></div>
          </div>

          <div class="back-top-group">
            <button type="button" class="quick-jump-toggle" id="quickJumpToggle" aria-haspopup="true" aria-expanded="false" aria-label="${lang === "ar" ? "قائمة التنقل السريع" : "Menu Lompat Bagian"}" title="${lang === "ar" ? "أقسام الصفحة" : "Lompat ke Bagian"}">
              ${window.MTQA.icon("chevronDown")}
            </button>
            <button type="button" class="back-top-btn" id="backToTopBtn" aria-label="${lang === "ar" ? "العودة إلى الأعلى" : "Kembali ke Atas"}" title="${lang === "ar" ? "العودة إلى الأعلى" : "Kembali ke Atas"}">
              <svg class="back-top-ring" viewBox="0 0 44 44" aria-hidden="true">
                <circle class="back-top-ring-bg" cx="22" cy="22" r="19" />
                <circle class="back-top-ring-fill" id="backTopRingFill" cx="22" cy="22" r="19" />
              </svg>
              <span class="back-top-arrow">${window.MTQA.icon("arrowUp")}</span>
            </button>
          </div>
        </div>

        <a href="${getWaUrl()}" target="_blank" rel="noopener" class="wa-float" aria-label="${esc(t.waFloatLabel)}">
          ${window.MTQA.icon("whatsapp")}
          <span>${esc(t.waFloatLabel)}</span>
        </a>
      </div>
    `;
  }

  function renderActivityCard(item) {
    const mediaHtml = item.imageSrc
      ? `<div class="activity-media has-photo">
          <span class="activity-cat-tag">${esc(item.categoryLabel)}</span>
          <img class="activity-media-img" src="${esc(item.imageSrc)}" alt="${esc(item.title)}" loading="lazy">
        </div>`
      : `<div class="activity-media">
          <span class="activity-cat-tag">${esc(item.categoryLabel)}</span>
          ${window.MTQA.icon(item.icon)}
          <span class="activity-photo-note">${esc(item.photoPlaceholder || "")}</span>
        </div>`;
    return `
      <article class="activity-card reveal">
        ${mediaHtml}
        <div class="activity-content">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.desc)}</p>
          <div class="activity-meta">
            ${window.MTQA.icon("clock")}
            <span>${esc(item.schedule)}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderGalleryCard(item, idx) {
    const mediaIcon = item.type === "video" ? "play" : "image";
    if (item.imageSrc) {
      return `
        <button type="button" class="gallery-card has-photo reveal" data-lightbox-index="${idx}" aria-label="${esc(item.title)}">
          <img class="gallery-card-img" src="${esc(item.imageSrc)}" alt="${esc(item.title)}" loading="lazy">
          <span class="gallery-zoom-icon" style="z-index:3;">${window.MTQA.icon("zoomIn")}</span>
          <div class="gallery-card-overlay" style="z-index:2;">
            <span class="gallery-card-title">${esc(item.title)}</span>
            <span class="gallery-card-cat">${esc(item.categoryLabel)}</span>
          </div>
        </button>
      `;
    }
    return `
      <button type="button" class="gallery-card reveal" data-lightbox-index="${idx}" aria-label="${esc(item.title)}">
        <span class="gallery-zoom-icon">${window.MTQA.icon(item.type === "video" ? "play" : "zoomIn")}</span>
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px;opacity:0.9;margin-bottom:28px;">
          <span style="width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,0.14);display:flex;align-items:center;justify-content:center;">
            ${window.MTQA.icon(mediaIcon)}
          </span>
          <span style="font-size:0.72rem;background:rgba(255,255,255,0.14);padding:3px 10px;border-radius:999px;border:1px dashed rgba(255,255,255,0.4);">
            ${esc(item.placeholderCode)}
          </span>
        </div>
        <div class="gallery-card-overlay">
          <span class="gallery-card-title">${esc(item.title)}</span>
          <span class="gallery-card-cat">${esc(item.categoryLabel)}</span>
        </div>
      </button>
    `;
  }

  function renderNewsCard(article, lang) {
    const t = window.MTQA.CONTENT[lang].newsSection;
    const thumbHtml = article.imageSrc
      ? `<div class="news-thumb has-photo">
          <img src="${esc(article.imageSrc)}" alt="${esc(article.title)}" loading="lazy">
        </div>`
      : `<div class="news-thumb">
          <div style="margin-bottom:8px;">${window.MTQA.icon("newspaper")}</div>
          <strong style="font-size:0.82rem;">${esc(article.photoLabel || "")}</strong>
        </div>`;
    return `
      <article class="news-card reveal">
        ${thumbHtml}
        <div class="news-body">
          <div class="news-meta">
            <span class="status-badge status-confirmed">${esc(article.categoryLabel)}</span>
            <span>${esc(article.date)}</span>
          </div>
          <h3><a href="berita-detail.html?slug=${encodeURIComponent(article.slug)}">${esc(article.title)}</a></h3>
          <p>${esc(article.summary)}</p>
          <a href="berita-detail.html?slug=${encodeURIComponent(article.slug)}" class="news-link">
            <span>${esc(t.readMore)}</span>
            ${window.MTQA.icon("arrowRight")}
          </a>
        </div>
      </article>
    `;
  }

  return {
    esc,
    getWaUrl,
    renderStatusBadge,
    renderLangSwitcher,
    renderHeader,
    renderPageHero,
    renderCtaBanner,
    renderFooter,
    renderActivityCard,
    renderGalleryCard,
    renderNewsCard
  };
})();
