/* ==========================================================================
   MA'HAD TAHFIZH QURROTA A'YUN BEKASI — CORE DYNAMIC ENGINE
   - Persistent Bilingual State (ID LTR / AR RTL) without losing current page
   - Dynamic Rendering for All 11 Pages
   - Hero Carousel, Sticky Header, Mobile Drawer, Filterable Grids,
     Lightbox, FAQ Accordion, News Empty State & Detail Loader, WhatsApp Forms
   ========================================================================== */

(function () {
  const STORAGE_KEY = "mtqa_preferred_lang";
  let currentLang = "id";
  let heroTimer = null;
  let activeGalleryItems = [];
  let currentLightboxIdx = 0;

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      if (urlLang === "ar" || urlLang === "id") {
        localStorage.setItem(STORAGE_KEY, urlLang);
        return urlLang;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "id") return saved;
    } catch (e) {
      // Fallback safely if storage blocked
    }
    return "id";
  }

  function applyDocumentLang(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }

  function setLanguage(lang) {
    if (lang !== "id" && lang !== "ar") return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    applyDocumentLang(lang);
    renderApp();
  }

  function updatePageTitle(pageId, lang) {
    const meta = window.MTQA.SITE_META;
    const t = window.MTQA.CONTENT[lang];
    const siteName = lang === "ar" ? meta.institutionNameAr : meta.institutionNameId;
    const pageTitleMap = {
      home: lang === "ar" ? `${siteName} | الموقع الرسمي` : `${siteName} — Website Resmi`,
      profil: `${t.pages.profil.title} | ${siteName}`,
      pendidikan: `${t.pages.pendidikan.title} | ${siteName}`,
      kegiatan: `${t.pages.kegiatan.title} | ${siteName}`,
      galeri: `${t.pages.galeri.title} | ${siteName}`,
      berita: `${t.pages.berita.title} | ${siteName}`,
      "berita-detail": `${t.pages.beritaDetail.title} | ${siteName}`,
      biaya: `${t.pages.biaya.title} | ${siteName}`,
      faq: `${t.pages.faq.title} | ${siteName}`,
      kontak: `${t.pages.kontak.title} | ${siteName}`,
      pendaftaran: `${t.pages.pendaftaran.title} | ${siteName}`
    };
    if (pageTitleMap[pageId]) {
      document.title = pageTitleMap[pageId];
    }
  }

  /* ========================================================================
     PAGE RENDERERS
     ======================================================================== */

  // 1. HOME PAGE (Editorial Multi-Section Architecture)
  function renderHome(lang) {
    const t = window.MTQA.CONTENT[lang];
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;

    const assets = window.MTQA.SITE_META.assets || {};
    const slidesHtml = t.heroSlides
      .map(
        (slide, idx) => {
          const slideImg = slide.imageSrc || assets.heroBuildingUrl;
          const bgStyle = slideImg
            ? `background-image:url('${C.esc(slideImg)}');background-position:center 30%;`
            : "";
          const photoCardHtml = slideImg
            ? `<div class="hero-photo-inner has-photo">
                <img src="${C.esc(slideImg)}" alt="${C.esc(slide.photoLabel)}">
                <div class="hero-photo-caption">${C.esc(slide.photoLabel)}</div>
              </div>`
            : `<div class="hero-photo-inner">
                ${I("image")}
                <span class="hero-photo-label">${C.esc(slide.photoLabel)}</span>
                <span class="hero-photo-sub">${C.esc(slide.photoSub)}</span>
              </div>`;
          return `
        <div class="hero-slide ${idx === 0 ? "active" : ""}" data-slide="${idx}">
          <div class="hero-visual-bg hero-visual-${(idx % 3) + 1}" style="${bgStyle}"></div>
          <div class="hero-pattern"></div>
          <div class="hero-overlay"></div>
          <div class="container hero-content-wrap">
            <div class="hero-inner">
              <div>
                <div class="hero-tag">${I("sparkles")}<span>${C.esc(slide.tag)}</span></div>
                <h1 class="hero-title">${C.esc(slide.titleBefore)}<span class="accent">${C.esc(slide.titleAccent)}</span></h1>
                <p class="hero-desc">${C.esc(slide.desc)}</p>
                <div class="hero-cta-group">
                  <a href="pendaftaran.html" class="btn btn-gold">
                    <span>${C.esc(t.heroButtons.primary)}</span>
                    ${I("arrowRight")}
                  </a>
                  <a href="profil.html" class="btn btn-outline-light">
                    <span>${C.esc(t.heroButtons.secondary)}</span>
                    ${I("arrowRight")}
                  </a>
                </div>
              </div>
              <div class="hero-photo-frame">
                ${photoCardHtml}
              </div>
            </div>
          </div>
        </div>
      `;
        }
      )
      .join("");

    const dotsHtml = t.heroSlides
      .map(
        (_, idx) =>
          `<button type="button" class="hero-dot ${idx === 0 ? "active" : ""}" data-hero-goto="${idx}" aria-label="Slide ${idx + 1}"></button>`
      )
      .join("");

    const highlightsHtml = t.highlights
      .map(
        (h) => `
        <div class="highlight-item">
          <div class="highlight-icon">${I(h.icon)}</div>
          <div class="highlight-text">
            <h3>${C.esc(h.title)}</h3>
            <p>${C.esc(h.desc)}</p>
          </div>
        </div>
      `
      )
      .join("");

    const pb = t.profileBrief;
    const factsHtml = pb.facts
      .map(
        (f) => `
        <div class="fact-box">
          <span class="fact-value">${C.esc(f.value)}</span>
          <span class="fact-label">${C.esc(f.label)}</span>
        </div>
      `
      )
      .join("");

    const pr = t.programsSection;
    const programsHtml = pr.items
      .map(
        (p) => `
        <div class="program-card reveal">
          <div class="program-card-icon">${I(p.icon)}</div>
          <h3>${C.esc(p.title)}</h3>
          <p>${C.esc(p.desc)}</p>
        </div>
      `
      )
      .join("");

    const fac = t.facilitiesSection;
    const renderFacCard = (f, extraClass = "") => `
        <article class="facility-card reveal ${extraClass}">
          ${
            f.imageSrc
              ? `<div class="facility-thumb has-photo">
                  <img src="${C.esc(f.imageSrc)}" alt="${C.esc(f.title)}" loading="lazy">
                </div>`
              : `<div class="facility-thumb facility-thumb-empty" aria-hidden="true"></div>`
          }
          <div class="facility-body">
            <div class="facility-badge-icon">${I(f.icon)}</div>
            <h3>${C.esc(f.title)}</h3>
            <p>${C.esc(f.desc)}</p>
          </div>
        </article>
      `;
    const facilitiesHtml = fac.items
      .map((f, idx) => renderFacCard(f, idx >= 4 ? "facility-extra-item" : ""))
      .join("");

    const act = t.activitiesSection;
    const gal = t.gallerySection;
    const news = t.newsSection;

    activeGalleryItems = gal.items;

    return `
      <!-- B. HERO SECTION -->
      <section class="hero-section" id="heroSlider" aria-label="Hero">
        <div class="hero-slides">${slidesHtml}</div>
        <button type="button" class="hero-arrow hero-arrow-prev" id="heroPrev" aria-label="Previous">${I("chevronLeft")}</button>
        <button type="button" class="hero-arrow hero-arrow-next" id="heroNext" aria-label="Next">${I("chevronRight")}</button>
        <div class="hero-dots">${dotsHtml}</div>
      </section>

      <!-- C. HIGHLIGHT KEUNGGULAN (Floating Card Overlap) -->
      <section class="highlight-strip-wrap" aria-label="${lang === "ar" ? "مميزات المعهد" : "Keunggulan Ma'had"}">
        <div class="container">
          <div class="highlight-strip">${highlightsHtml}</div>
        </div>
      </section>

      <!-- D. PROFIL SINGKAT -->
      <section class="section section-white" id="profil-singkat">
        <div class="container profile-split">
          ${
            assets.profileCampusUrl
              ? `<div class="media-placeholder-card has-photo reveal">
                  <img src="${C.esc(assets.profileCampusUrl)}" alt="${C.esc(pb.photoLabel)}" loading="lazy">
                  <span class="media-photo-badge">${C.esc(pb.photoLabel)}</span>
                </div>`
              : `<div class="media-placeholder-card reveal">
                  <div class="media-placeholder-icon">${I("image")}</div>
                  <div class="media-placeholder-title">${C.esc(pb.photoLabel)}</div>
                  <p class="media-placeholder-sub">${C.esc(pb.photoSub)}</p>
                  ${C.renderStatusBadge("placeholder", lang)}
                </div>`
          }
          <div class="reveal">
            <span class="eyebrow">${C.esc(pb.eyebrow)}</span>
            <h2 class="section-heading">${C.esc(pb.heading)}</h2>
            <p style="color:var(--text-secondary);margin-bottom:14px;">${C.esc(pb.lead)}</p>
            <div class="vision-quote-box">
              <strong style="display:block;font-style:normal;font-size:0.82rem;color:var(--primary-green);margin-bottom:4px;">${C.esc(pb.visionLabel)}</strong>
              “${C.esc(pb.vision)}”
            </div>
            <div class="fact-strip">${factsHtml}</div>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <a href="profil.html" class="btn btn-primary">
                <span>${C.esc(pb.cta)}</span>
                ${I("arrowRight")}
              </a>
              <a href="biaya.html" class="btn btn-outline">
                <span>${C.esc(t.pages.biaya.title)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- E. PROGRAM PENDIDIKAN (Reference Cards + Circular Showcase) -->
      <section class="section section-soft" id="program-pendidikan">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(pr.eyebrow)}</span>
              <h2 class="section-heading">${C.esc(pr.heading)}</h2>
              <p class="section-subtitle">${C.esc(pr.subtitle)}</p>
            </div>
            <a href="pendidikan.html" class="btn btn-outline">
              <span>${C.esc(pr.cta)}</span>
              ${I("arrowRight")}
            </a>
          </div>
          <div class="programs-layout">
            <div class="programs-grid">${programsHtml}</div>
            <div class="circular-showcase reveal">
              ${
                assets.programCircleUrl
                  ? `<div class="circular-frame has-photo">
                      <img src="${C.esc(assets.programCircleUrl)}" alt="${C.esc(pb.photoLabel)}" loading="lazy">
                    </div>`
                  : `<div class="circular-frame">
                      <div class="media-placeholder-icon" style="margin-bottom:12px;">${I("bookOpen")}</div>
                      <strong style="color:var(--dark-green);font-size:0.88rem;">${C.esc(pr.circlePhotoLabel)}</strong>
                      <span style="font-size:0.76rem;color:var(--text-secondary);margin-top:6px;">${C.esc(t.badges.placeholder)}</span>
                    </div>`
              }
              <div class="circular-ribbon">
                <h4>${C.esc(pr.circleTitle)}</h4>
                <p>${C.esc(pr.circleSub)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- F. FASILITAS (9 Fasilitas Resmi Terkonfirmasi) -->
      <section class="section section-white" id="fasilitas">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(fac.eyebrow)}</span>
              <h2 class="section-heading">${C.esc(fac.heading)}</h2>
              <p class="section-subtitle">${C.esc(fac.subtitle)}</p>
            </div>
            <div>${C.renderStatusBadge("confirmed", lang)}</div>
          </div>
          <div class="facilities-grid" id="homeFacilitiesGrid">${facilitiesHtml}</div>
          <div style="text-align:center;margin-top:34px;display:flex;justify-content:center;flex-wrap:wrap;gap:12px;">
            <button type="button" class="btn btn-primary" id="toggleAllFacilitiesBtn" data-expanded="false">
              <span>${C.esc(fac.ctaShowAll)}</span>
              ${I("chevronDown")}
            </button>
            <a href="profil.html#fasilitas" class="btn btn-outline">
              <span>${C.esc(fac.cta)}</span>
              ${I("arrowRight")}
            </a>
          </div>
        </div>
      </section>

      <!-- G. KEGIATAN SANTRIWATI (Filterable) -->
      <section class="section section-tint" id="kegiatan-santriwati">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(act.eyebrow)}</span>
              <h2 class="section-heading">${C.esc(act.heading)}</h2>
              <p class="section-subtitle">${C.esc(act.subtitle)}</p>
            </div>
            <a href="kegiatan.html" class="btn btn-primary">
              <span>${C.esc(act.ctaAll)}</span>
              ${I("arrowRight")}
            </a>
          </div>
          <div class="filter-pills" id="homeActivityFilters">
            ${act.categories
              .map(
                (c, i) =>
                  `<button type="button" class="filter-pill ${i === 0 ? "active" : ""}" data-act-filter="${c.id}">${C.esc(c.label)}</button>`
              )
              .join("")}
          </div>
          <div class="activities-strip" id="homeActivitiesGrid">
            ${act.items.map((item) => C.renderActivityCard(item)).join("")}
          </div>
        </div>
      </section>

      <!-- H. GALERI PREVIEW -->
      <section class="section section-white" id="galeri-preview">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(gal.eyebrow)}</span>
              <h2 class="section-heading">${C.esc(gal.heading)}</h2>
              <p class="section-subtitle">${C.esc(gal.subtitle)}</p>
            </div>
            <a href="galeri.html" class="btn btn-outline">
              <span>${C.esc(gal.cta)}</span>
              ${I("arrowRight")}
            </a>
          </div>
          <div class="gallery-grid" id="homeGalleryGrid">
            ${gal.items.slice(0, 8).map((item, idx) => C.renderGalleryCard(item, idx)).join("")}
          </div>
        </div>
      </section>

      <!-- I. BERITA & PENGUMUMAN RESMI -->
      <section class="section section-soft" id="berita-resmi">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(news.eyebrow)}</span>
              <h2 class="section-heading">${C.esc(news.heading)}</h2>
              <p class="section-subtitle">${C.esc(news.subtitle)}</p>
            </div>
            <a href="berita.html" class="btn btn-outline">
              <span>${C.esc(news.ctaAll)}</span>
              ${I("arrowRight")}
            </a>
          </div>

          <div class="news-grid">
            ${news.articles.map((a) => C.renderNewsCard(a, lang)).join("")}
          </div>
        </div>
      </section>

      <!-- J. CTA PENDAFTARAN -->
      ${C.renderCtaBanner(lang)}
    `;
  }

  // 2. PROFIL PAGE
  function renderProfil(lang) {
    const t = window.MTQA.CONTENT[lang];
    const p = t.pages.profil;
    const pb = t.profileBrief;
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;

    return `
      ${C.renderPageHero(lang, p.title, p.subtitle, [{ label: p.title }])}

      <!-- Visi & Misi Resmi -->
      <section class="section section-white">
        <div class="container">
          <div class="grid-2">
            <div class="card reveal" style="background:linear-gradient(155deg, var(--dark-green), var(--primary-green));color:#FFFFFF;">
              <div style="margin-bottom:14px;">
                <span class="status-badge" style="background:rgba(255,255,255,0.16);color:#E1F4EA;border:1px solid rgba(255,255,255,0.28);">
                  ${I("checkCircle")} <span>${C.esc(t.badges.confirmed)}</span>
                </span>
              </div>
              <h2 class="section-heading" style="color:#FFFFFF;font-size:1.75rem;">${C.esc(p.visionTitle)}</h2>
              <p style="font-size:1.12rem;line-height:1.8;color:#EFF9F3;margin-top:12px;">“${C.esc(pb.vision)}”</p>
            </div>

            <div class="card reveal">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
                <h2 class="section-heading" style="font-size:1.65rem;margin-bottom:0;">${C.esc(p.missionTitle)}</h2>
                ${C.renderStatusBadge("confirmed", lang)}
              </div>
              <ol class="mission-list">
                ${pb.missions
                  .map(
                    (m, idx) => `
                  <li class="mission-item">
                    <span class="mission-num">${idx + 1}</span>
                    <span>${C.esc(m)}</span>
                  </li>
                `
                  )
                  .join("")}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <!-- Identitas Lembaga -->
      <section class="section section-soft">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">${C.esc(pb.eyebrow)}</span>
            <h2 class="section-heading">${C.esc(p.identityHeading)}</h2>
          </div>
          <div class="table-wrap reveal">
            <table class="data-table">
              <tbody>
                ${p.identityRows
                  .map(
                    (row) => `
                  <tr>
                    <th style="width:260px;background:var(--soft-green);color:var(--dark-green);font-weight:700;">${C.esc(row.label)}</th>
                    <td>${C.esc(row.value)}</td>
                    <td style="width:210px;">${C.renderStatusBadge(row.status, lang)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Pembina Ma'had & Tenaga Pengajar (Sambutan dihapus sesuai permintaan) -->
      <section class="section section-white" id="pembina">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(t.badges.confirmed)}</span>
              <h2 class="section-heading">${C.esc(p.leadershipTitle)}</h2>
            </div>
            <div>${C.renderStatusBadge("confirmed", lang)}</div>
          </div>
          <div class="grid-2">
            <article class="card card-hover reveal" style="border-top:4px solid var(--primary-green);">
              <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
                <div class="program-card-icon" style="margin-bottom:0;">${I("users")}</div>
                <div>
                  <span style="font-size:0.78rem;font-weight:700;color:var(--primary-green);text-transform:uppercase;">${C.esc(p.pembinaRole)}</span>
                  <h3 class="card-title" style="margin-bottom:0;font-size:1.25rem;">${C.esc(p.pembinaName)}</h3>
                </div>
              </div>
              <p style="font-size:0.93rem;color:var(--text-secondary);">${C.esc(p.pembinaDesc)}</p>
            </article>

            <article class="card card-hover reveal" style="border-top:4px solid var(--accent-gold);">
              <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
                <div class="program-card-icon" style="margin-bottom:0;">${I("graduationCap")}</div>
                <div>
                  <span style="font-size:0.78rem;font-weight:700;color:var(--primary-green);text-transform:uppercase;">${C.esc(p.pengajarRole)}</span>
                  <h3 class="card-title" style="margin-bottom:0;font-size:1.15rem;">${C.esc(p.pengajarName)}</h3>
                </div>
              </div>
              <p style="font-size:0.93rem;color:var(--text-secondary);">${C.esc(p.pengajarDesc)}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- 9 Fasilitas Resmi Ma'had -->
      <section class="section section-soft" id="fasilitas">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(t.facilitiesSection.eyebrow)}</span>
              <h2 class="section-heading">${C.esc(p.facilitiesTitle)}</h2>
            </div>
            <div>${C.renderStatusBadge("confirmed", lang)}</div>
          </div>
          <div class="grid-3">
            ${t.facilitiesSection.items
              .map(
                (f) => `
              <article class="facility-card reveal">
                ${
                  f.imageSrc
                    ? `<div class="facility-thumb has-photo">
                        <img src="${C.esc(f.imageSrc)}" alt="${C.esc(f.title)}" loading="lazy">
                      </div>`
                    : `<div class="facility-thumb facility-thumb-empty" aria-hidden="true"></div>`
                }
                <div class="facility-body">
                  <div class="facility-badge-icon">${I(f.icon)}</div>
                  <h3>${C.esc(f.title)}</h3>
                  <p>${C.esc(f.desc)}</p>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- Sejarah Ma'had -->
      <section class="section section-white">
        <div class="container" style="max-width:860px;">
          <article class="card reveal">
            <div style="margin-bottom:12px;">${C.renderStatusBadge("placeholder", lang)}</div>
            <h3 class="card-title">${C.esc(p.historyTitle)}</h3>
            <p style="font-weight:700;font-size:0.9rem;color:var(--primary-green);margin-bottom:8px;">${C.esc(p.historyPlaceholderTitle)}</p>
            <p style="font-size:0.92rem;color:var(--text-secondary);">${C.esc(p.historyPlaceholderText)}</p>
          </article>
        </div>
      </section>

      ${C.renderCtaBanner(lang)}
    `;
  }

  // 3. PENDIDIKAN PAGE
  function renderPendidikan(lang) {
    const t = window.MTQA.CONTENT[lang];
    const p = t.pages.pendidikan;
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;

    return `
      ${C.renderPageHero(lang, p.title, p.subtitle, [{ label: p.title }])}

      <!-- Sistem & Masa Pendidikan -->
      <section class="section section-white" id="sistem">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">${C.esc(t.programsSection.eyebrow)}</span>
            <h2 class="section-heading">${C.esc(p.systemTitle)}</h2>
          </div>
          <div class="grid-3">
            ${p.systemCards
              .map(
                (c) => `
              <article class="card card-hover reveal">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
                  <div class="program-card-icon" style="margin-bottom:0;">${I(c.icon)}</div>
                  ${C.renderStatusBadge(c.status, lang)}
                </div>
                <h3 class="card-title">${C.esc(c.title)}</h3>
                <p style="font-size:0.92rem;color:var(--text-secondary);">${C.esc(c.desc)}</p>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- Program Tahfizh -->
      <section class="section section-soft" id="tahfizh">
        <div class="container grid-2" style="align-items:center;">
          <div class="reveal">
            <span class="eyebrow">Tahfizh Al-Qur'an</span>
            <h2 class="section-heading">${C.esc(p.tahfizhTitle)}</h2>
            <p style="color:var(--text-secondary);margin-bottom:20px;">${C.esc(p.tahfizhDesc)}</p>
            <div class="notice-box notice-info">
              ${I("checkCircle")}
              <div>
                <strong style="display:block;margin-bottom:4px;">${C.esc(p.tahfizhTargetLabel)}</strong>
                <span style="font-size:1.02rem;font-weight:700;color:var(--dark-green);">${C.esc(p.tahfizhTargetDesc)}</span>
              </div>
            </div>
          </div>
          <div class="media-placeholder-card has-photo reveal">
            <img src="${C.esc(window.MTQA.SITE_META.assets.tahfizhPhotoUrl)}" alt="${C.esc(p.tahfizhTitle)}" loading="lazy">
            <span class="media-photo-badge">${C.esc(p.tahfizhTitle)}</span>
          </div>
        </div>
      </section>

      <!-- Kurikulum & 14 Mata Pelajaran -->
      <section class="section section-white" id="kurikulum">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(t.badges.confirmed)}</span>
              <h2 class="section-heading">${C.esc(p.curriculumTitle)}</h2>
              <p class="section-subtitle">${C.esc(p.curriculumSubtitle)}</p>
            </div>
          </div>

          <div class="filter-pills" id="subjectFilters">
            ${p.subjectGroups
              .map(
                (g, i) =>
                  `<button type="button" class="filter-pill ${i === 0 ? "active" : ""}" data-subject-group="${g.id}">${C.esc(g.label)}</button>`
              )
              .join("")}
          </div>

          <div class="subjects-grid" id="subjectsGrid">
            ${p.subjects
              .map(
                (s) => `
              <div class="subject-card reveal">
                <div class="subject-dot">${I("bookOpen")}</div>
                <div>
                  <div class="subject-name">${C.esc(s.name)}</div>
                  <div class="subject-group">${C.esc(s.groupLabel)}</div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- Pembinaan Muslimah -->
      <section class="section section-tint" id="muslimah">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">${C.esc(t.badges.confirmed)}</span>
            <h2 class="section-heading">${C.esc(p.muslimahTitle)}</h2>
            <p class="section-subtitle">${C.esc(p.muslimahSubtitle)}</p>
          </div>
          <div class="grid-3">
            ${p.muslimahItems
              .map(
                (m) => `
              <article class="card card-hover reveal">
                <div class="program-card-icon">${I(m.icon)}</div>
                <h3 class="card-title">${C.esc(m.title)}</h3>
                <p style="font-size:0.92rem;color:var(--text-secondary);">${C.esc(m.desc)}</p>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- Pengabdian & Sertifikat -->
      <section class="section section-white" id="sertifikat">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">${C.esc(t.badges.confirmed)}</span>
            <h2 class="section-heading">${C.esc(p.pengabdianTitle)}</h2>
          </div>
          <div class="grid-3">
            ${p.pengabdianCards
              .map(
                (c) => `
              <article class="card card-hover reveal">
                <div class="program-card-icon">${I(c.icon)}</div>
                <h3 class="card-title">${C.esc(c.title)}</h3>
                <p style="font-size:0.92rem;color:var(--text-secondary);">${C.esc(c.desc)}</p>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      ${C.renderCtaBanner(lang)}
    `;
  }

  // 4. KEGIATAN PAGE
  function renderKegiatan(lang) {
    const t = window.MTQA.CONTENT[lang];
    const p = t.pages.kegiatan;
    const act = t.activitiesSection;
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;

    return `
      ${C.renderPageHero(lang, p.title, p.subtitle, [{ label: p.title }])}

      <section class="section section-white">
        <div class="container">
          <div class="filter-pills" id="pageActivityFilters">
            ${act.categories
              .map(
                (c, i) =>
                  `<button type="button" class="filter-pill ${i === 0 ? "active" : ""}" data-act-filter="${c.id}">${C.esc(c.label)}</button>`
              )
              .join("")}
          </div>
          <div class="activities-strip" id="pageActivitiesGrid">
            ${act.items.map((item) => C.renderActivityCard(item)).join("")}
          </div>
        </div>
      </section>

      <section class="section section-soft" id="jadwal-harian">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(t.badges.confirmed)}</span>
              <h2 class="section-heading">${C.esc(p.scheduleTitle)}</h2>
              <p class="section-subtitle">${C.esc(p.scheduleSubtitle)}</p>
            </div>
            <div>${C.renderStatusBadge("confirmed", lang)}</div>
          </div>

          <div class="filter-pills" style="margin-bottom:20px;">
            ${p.scheduleLegend
              .map(
                (lg) =>
                  `<span class="schedule-pill schedule-pill-${lg.type}">${C.esc(lg.label)}</span>`
              )
              .join("")}
          </div>

          <div class="table-wrap reveal">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:190px;">${C.esc(p.scheduleHeaders[0])}</th>
                  <th>${C.esc(p.scheduleHeaders[1])}</th>
                  <th style="width:150px;">${C.esc(p.scheduleHeaders[2])}</th>
                </tr>
              </thead>
              <tbody>
                ${p.scheduleRows
                  .map(
                    (r) => `
                  <tr class="schedule-row-${r.type}">
                    <td dir="ltr"><strong>${C.esc(r.time)}</strong></td>
                    <td><strong>${C.esc(r.activity)}</strong></td>
                    <td><span class="schedule-pill schedule-pill-${r.type}">${C.esc(r.typeLabel)}</span></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <div class="notice-box notice-info reveal" style="margin-top:22px;">
            ${I("clock")}
            <div>
              <strong style="display:block;margin-bottom:6px;">${C.esc(p.scheduleNotesTitle)}</strong>
              <ul style="list-style:disc;padding-inline-start:20px;">
                ${p.scheduleNotes.map((n) => `<li>${C.esc(n)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="wisdom-quote-card reveal">
            <div class="wisdom-quote-ar" dir="rtl">${C.esc(p.scheduleQuoteAr)}</div>
            ${p.scheduleQuoteTrans ? `<p class="wisdom-quote-trans">${C.esc(p.scheduleQuoteTrans)}</p>` : ""}
          </div>
        </div>
      </section>

      <!-- Kajian Rutin Pekanan Masjid Riyadhus Shalihin -->
      <section class="section section-white" id="kajian-pekanan">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(t.badges.confirmed)}</span>
              <h2 class="section-heading">${C.esc(p.kajianTitle)}</h2>
              <p class="section-subtitle">${C.esc(p.kajianSubtitle)}</p>
            </div>
          </div>
          <div class="grid-2">
            ${p.kajianList
              .map(
                (k, idx) => `
              <div class="mission-item reveal" style="justify-content:space-between;align-items:center;">
                <div style="display:flex;align-items:center;gap:12px;">
                  <span class="mission-num">${idx + 1}</span>
                  <strong>${C.esc(k.title)}</strong>
                </div>
                <span class="status-badge ${k.badge.includes("RODJA") ? "status-draft" : "status-confirmed"}">${C.esc(k.badge)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      ${C.renderCtaBanner(lang)}
    `;
  }

  // 5. GALERI PAGE
  function renderGaleri(lang) {
    const t = window.MTQA.CONTENT[lang];
    const p = t.pages.galeri;
    const gal = t.gallerySection;
    const act = t.activitiesSection;
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;

    activeGalleryItems = gal.items;

    return `
      ${C.renderPageHero(lang, p.title, p.subtitle, [{ label: p.title }])}

      <section class="section section-white">
        <div class="container">
          <div class="notice-box notice-info" style="margin-bottom:28px;">
            ${I("image")}
            <div>${C.esc(gal.notice)}</div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
            <div class="filter-pills" id="galleryCategoryFilters" style="margin-bottom:0;">
              ${act.categories
                .map(
                  (c, i) =>
                    `<button type="button" class="filter-pill ${i === 0 ? "active" : ""}" data-gal-cat="${c.id}">${C.esc(c.label)}</button>`
                )
                .join("")}
            </div>
            <div class="filter-pills" id="galleryTypeFilters" style="margin-bottom:0;">
              <button type="button" class="filter-pill active" data-gal-type="all">${C.esc(gal.mediaTabs.all)}</button>
              <button type="button" class="filter-pill" data-gal-type="photo">${C.esc(gal.mediaTabs.photo)}</button>
              <button type="button" class="filter-pill" data-gal-type="brosur">${C.esc(gal.mediaTabs.brosur)}</button>
            </div>
          </div>

          <div class="gallery-grid" id="pageGalleryGrid">
            ${gal.items.map((item, idx) => C.renderGalleryCard(item, idx)).join("")}
          </div>
        </div>
      </section>

      ${C.renderCtaBanner(lang)}
    `;
  }

  // 6. BERITA PAGE
  function renderBerita(lang) {
    const t = window.MTQA.CONTENT[lang];
    const p = t.pages.berita;
    const news = t.newsSection;
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;

    return `
      ${C.renderPageHero(lang, p.title, p.subtitle, [{ label: p.title }])}

      <section class="section section-white">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;margin-bottom:24px;">
            <div class="filter-pills" id="newsCategoryFilters" style="margin-bottom:0;">
              ${news.categories
                .map(
                  (c, i) =>
                    `<button type="button" class="filter-pill ${i === 0 ? "active" : ""}" data-news-cat="${c.id}">${C.esc(c.label)}</button>`
                )
                .join("")}
            </div>
            <div class="search-bar">
              ${I("search")}
              <input type="search" id="newsSearchInput" placeholder="${C.esc(news.searchPlaceholder)}" aria-label="${C.esc(news.searchPlaceholder)}">
            </div>
          </div>

          <div id="pageNewsContainer"></div>
        </div>
      </section>

      ${C.renderCtaBanner(lang)}
    `;
  }

  // 7. BERITA DETAIL PAGE (With Clickable Brochure / Photo Gallery)
  function renderBeritaDetail(lang) {
    const t = window.MTQA.CONTENT[lang];
    const news = t.newsSection;
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const article =
      news.articles.find((a) => a.slug === slug) || news.articles[0];
    const related = news.articles.filter((a) => a.slug !== article.slug);

    const galleryForLightbox = (article.extraImages || []).map((img) => ({
      imageSrc: img.src,
      title: img.label,
      caption: article.title,
      categoryLabel: article.categoryLabel
    }));
    activeGalleryItems = galleryForLightbox.length
      ? galleryForLightbox
      : [{ imageSrc: article.imageSrc, title: article.title, caption: article.summary, categoryLabel: article.categoryLabel }];

    return `
      ${C.renderPageHero(lang, article.title, `${article.categoryLabel} • ${article.date}`, [
        { label: t.pages.berita.title, href: "berita.html" },
        { label: article.categoryLabel }
      ])}

      <section class="section section-white">
        <div class="container article-wrap">
          <div class="media-placeholder-card has-photo" style="margin-bottom:28px;aspect-ratio:16/10;cursor:pointer;" data-lightbox-index="0">
            <img src="${C.esc(article.imageSrc)}" alt="${C.esc(article.title)}" style="object-fit:contain;background:#0E5D43;">
          </div>

          <div class="article-content">
            ${article.paragraphs.map((para) => `<p>${C.esc(para)}</p>`).join("")}
          </div>

          ${
            galleryForLightbox.length
              ? `<div style="margin-top:32px;">
                  <h3 class="card-title" style="margin-bottom:16px;">${C.esc(news.brochureGalleryHeading)}</h3>
                  <div class="brochure-grid">
                    ${galleryForLightbox
                      .map(
                        (img, idx) => `
                      <button type="button" class="brochure-card" data-lightbox-index="${idx}">
                        <img src="${C.esc(img.imageSrc)}" alt="${C.esc(img.title)}" loading="lazy">
                        <div class="brochure-card-caption">
                          <span>${C.esc(img.title)}</span>
                          ${I("zoomIn")}
                        </div>
                      </button>
                    `
                      )
                      .join("")}
                  </div>
                </div>`
              : ""
          }

          <div style="margin-top:32px;padding-top:24px;border-top:1px solid var(--border-light);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">
            <a href="berita.html" class="btn btn-outline">${C.esc(news.backToNews)}</a>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a href="pendaftaran.html" class="btn btn-primary">${C.esc(t.ctaNav)}</a>
              <a href="${C.getWaUrl("DAFTAR")}" target="_blank" rel="noopener" class="btn btn-whatsapp">
                ${I("whatsapp")}
                <span>${C.esc(t.waFloatLabel)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-soft">
        <div class="container">
          <div class="section-header">
            <h2 class="section-heading" style="font-size:1.75rem;">${C.esc(news.relatedHeading)}</h2>
          </div>
          <div class="news-grid" style="grid-template-columns:repeat(2,1fr);">
            ${related.map((a) => C.renderNewsCard(a, lang)).join("")}
          </div>
        </div>
      </section>
    `;
  }

  // 8. BIAYA PENDIDIKAN PAGE
  function renderBiaya(lang) {
    const t = window.MTQA.CONTENT[lang];
    const p = t.pages.biaya;
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;
    const waMsg =
      lang === "ar"
        ? "السلام عليكم، أرغب بالتحقق من الرسوم الدراسية المحدثة في معهد تحفيظ قرة أعين بيكاسي."
        : "Assalamu'alaikum, saya ingin mengonfirmasi informasi biaya pendidikan terbaru Ma'had Tahfizh Qurrota A'yun Bekasi.";

    return `
      ${C.renderPageHero(lang, p.title, p.subtitle, [{ label: p.title }])}

      <section class="section section-white">
        <div class="container">
          <div class="notice-box notice-info reveal" style="margin-bottom:32px;">
            ${I("checkCircle")}
            <div>
              <strong style="display:block;margin-bottom:6px;">${C.esc(p.confirmedBannerTitle)}</strong>
              <p>${C.esc(p.confirmedBannerText)}</p>
            </div>
          </div>

          <div class="section-header-flex">
            <div>
              <h2 class="section-heading" style="font-size:1.75rem;">${C.esc(p.tableHeading)}</h2>
            </div>
            <div>${C.renderStatusBadge("confirmed", lang)}</div>
          </div>

          <div class="table-wrap reveal" style="margin-bottom:44px;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${C.esc(p.colComponent)}</th>
                  <th>${C.esc(p.colNote)}</th>
                  <th class="num-col">${C.esc(p.colAmount)}</th>
                </tr>
              </thead>
              <tbody>
                ${p.rows
                  .map(
                    (r) => `
                  <tr>
                    <td><strong>${C.esc(r.component)}</strong></td>
                    <td style="color:var(--text-secondary);">${C.esc(r.note)}</td>
                    <td class="num-col" dir="ltr">${C.esc(r.amount)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="2">${C.esc(p.totalLabel)}</td>
                  <td class="num-col" dir="ltr">${C.esc(p.totalAmount)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div class="section-header">
            <h2 class="section-heading" style="font-size:1.75rem;">${C.esc(p.paymentInfoTitle)}</h2>
          </div>

          <div class="grid-3" style="margin-bottom:40px;">
            ${p.paymentInfoItems
              .map(
                (item) => `
              <article class="card reveal">
                <div style="margin-bottom:12px;">
                  <span class="status-badge status-${item.badgeType || "placeholder"}">${I(item.badgeType === "confirmed" ? "checkCircle" : "info")}<span>${C.esc(item.badge)}</span></span>
                </div>
                <h3 class="card-title">${C.esc(item.title)}</h3>
                <p style="font-size:0.9rem;color:var(--text-secondary);">${C.esc(item.desc)}</p>
              </article>
            `
              )
              .join("")}
          </div>

          <div class="card reveal" style="background:var(--soft-green);border-color:#BFE0CE;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:20px;">
            <div>
              <h3 class="card-title" style="color:var(--dark-green);margin-bottom:6px;">${C.esc(p.waConfirmTitle)}</h3>
              <p style="color:var(--text-secondary);max-width:640px;">${C.esc(p.waConfirmDesc)}</p>
            </div>
            <a href="${C.getWaUrl(waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp">
              ${I("whatsapp")}
              <span>${C.esc(p.waConfirmBtn)}</span>
            </a>
          </div>
        </div>
      </section>
    `;
  }

  // 9. FAQ PAGE
  function renderFaq(lang) {
    const t = window.MTQA.CONTENT[lang];
    const p = t.pages.faq;
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;

    const topics = [p.allTopics, ...Array.from(new Set(p.items.map((x) => x.topic)))];

    return `
      ${C.renderPageHero(lang, p.title, p.subtitle, [{ label: p.title }])}

      <section class="section section-white">
        <div class="container" style="max-width:940px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:20px;">
            <div class="search-bar" style="max-width:100%;flex:1;min-width:260px;">
              ${I("search")}
              <input type="search" id="faqSearchInput" placeholder="${C.esc(p.searchPlaceholder)}" aria-label="${C.esc(p.searchPlaceholder)}">
            </div>
          </div>

          <div class="filter-pills" id="faqTopicFilters">
            ${topics
              .map(
                (topic, i) =>
                  `<button type="button" class="filter-pill ${i === 0 ? "active" : ""}" data-faq-topic="${i === 0 ? "all" : C.esc(topic)}">${C.esc(topic)}</button>`
              )
              .join("")}
          </div>

          <div class="faq-list" id="faqListContainer"></div>
        </div>
      </section>

      ${C.renderCtaBanner(lang)}
    `;
  }

  // 10. KONTAK PAGE
  function renderKontak(lang) {
    const t = window.MTQA.CONTENT[lang];
    const p = t.pages.kontak;
    const meta = window.MTQA.SITE_META;
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;
    const address = lang === "ar" ? meta.addressAr : meta.addressId;

    return `
      ${C.renderPageHero(lang, p.title, p.subtitle, [{ label: p.title }])}

      <section class="section section-white">
        <div class="container grid-2" style="align-items:start;">
          <div style="display:flex;flex-direction:column;gap:16px;">
            <h2 class="section-heading" style="font-size:1.75rem;margin-bottom:6px;">${C.esc(p.infoHeading)}</h2>

            <div class="contact-item-card reveal">
              <div class="contact-item-icon">${I("mapPin")}</div>
              <div>
                <strong>${C.esc(p.addressLabel)}</strong>
                <p style="font-size:0.9rem;color:var(--text-secondary);margin-top:4px;">${C.esc(address)}</p>
              </div>
            </div>

            <div class="contact-item-card reveal">
              <div class="contact-item-icon">${I("whatsapp")}</div>
              <div>
                <strong>${C.esc(p.waLabel)}</strong>
                <p style="font-size:0.94rem;margin-top:4px;">
                  <a href="${C.getWaUrl()}" target="_blank" rel="noopener" style="color:var(--primary-green);font-weight:700;" dir="ltr">${C.esc(meta.whatsappDisplay)}</a>
                </p>
              </div>
            </div>

            <div class="contact-item-card reveal">
              <div class="contact-item-icon">${I("instagram")}</div>
              <div>
                <strong>${C.esc(p.igLabel)}</strong>
                <p style="font-size:0.92rem;margin-top:4px;">
                  <a href="${meta.instagramUrl}" target="_blank" rel="noopener" style="color:var(--primary-green);font-weight:700;" dir="ltr">${C.esc(meta.instagramHandle)}</a>
                </p>
              </div>
            </div>

            <div class="contact-item-card reveal">
              <div class="contact-item-icon">${I("facebook")}</div>
              <div>
                <strong>${C.esc(p.fbLabel)}</strong>
                <p style="font-size:0.92rem;font-weight:600;margin-top:4px;">${C.esc(meta.facebookName)}</p>
                <p style="font-size:0.8rem;color:var(--text-secondary);margin-top:2px;">${C.esc(p.fbNote)}</p>
              </div>
            </div>

            <div class="notice-box notice-placeholder reveal">
              ${I("info")}
              <div>
                <strong>${C.esc(p.emailLabel)}:</strong> ${C.esc(p.emailPlaceholder)}
              </div>
            </div>
          </div>

          <div class="card reveal">
            <h2 class="card-title" style="font-size:1.45rem;">${C.esc(p.formTitle)}</h2>
            <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:20px;">${C.esc(p.formDesc)}</p>
            <form id="contactForm">
              <div class="form-group">
                <label class="form-label" for="cfName">${C.esc(p.fieldName)}</label>
                <input type="text" id="cfName" class="form-control" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="cfPhone">${C.esc(p.fieldPhone)}</label>
                <input type="tel" id="cfPhone" class="form-control" dir="ltr" placeholder="08xx-xxxx-xxxx" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="cfTopic">${C.esc(p.fieldTopic)}</label>
                <select id="cfTopic" class="form-control">
                  ${p.fieldTopics.map((tp) => `<option value="${C.esc(tp)}">${C.esc(tp)}</option>`).join("")}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="cfMessage">${C.esc(p.fieldMessage)}</label>
                <textarea id="cfMessage" class="form-control" required></textarea>
              </div>
              <button type="submit" class="btn btn-whatsapp" style="width:100%;">
                ${I("send")}
                <span>${C.esc(p.submitBtn)}</span>
              </button>
              <div id="contactFormFeedback" style="margin-top:14px;"></div>
            </form>
          </div>
        </div>
      </section>

      <!-- Official Google Maps Location -->
      <section class="section section-soft">
        <div class="container">
          <div class="section-header-flex">
            <div>
              <span class="eyebrow">${C.esc(t.badges.confirmed)}</span>
              <h2 class="section-heading" style="font-size:1.75rem;">${C.esc(p.mapTitle)}</h2>
            </div>
            <a href="${C.esc(meta.mapsUrl)}" target="_blank" rel="noopener" class="btn btn-primary">
              ${I("mapPin")}
              <span>${C.esc(p.mapBtnLabel)}</span>
              ${I("arrowRight")}
            </a>
          </div>
          <div class="map-card reveal">
            <iframe
              class="map-frame"
              title="${C.esc(p.mapTitle)}"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=${meta.mapsEmbedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed">
            </iframe>
            <div class="map-card-footer">
              <div>
                <strong style="display:block;color:var(--dark-green);margin-bottom:4px;">${C.esc(lang === "ar" ? meta.institutionNameAr : meta.institutionNameId)}</strong>
                <span style="font-size:0.88rem;color:var(--text-secondary);">${C.esc(address)}</span>
              </div>
              <a href="${C.esc(meta.mapsUrl)}" target="_blank" rel="noopener" class="btn btn-gold btn-sm">
                ${I("mapPin")}
                <span>${C.esc(p.mapBtnLabel)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // 11. PENDAFTARAN PAGE (100% Aligned with Official TA 2027-2028 Brochure!)
  function renderPendaftaran(lang) {
    const t = window.MTQA.CONTENT[lang];
    const p = t.pages.pendaftaran;
    const k = t.pages.kontak;
    const meta = window.MTQA.SITE_META;
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;

    const brochures = [
      {
        imageSrc: meta.assets.brosur1Url,
        title: lang === "ar" ? "المطوية الرسمية — الصفحة الأولى" : "Brosur Resmi — Halaman Depan",
        caption: p.title,
        categoryLabel: lang === "ar" ? "المطوية الرسمية" : "Brosur TA 2027–2028"
      },
      {
        imageSrc: meta.assets.brosur2Url,
        title: lang === "ar" ? "المطوية الرسمية — الصفحة الثانية" : "Brosur Resmi — Halaman Belakang",
        caption: p.title,
        categoryLabel: lang === "ar" ? "المطوية الرسمية" : "Brosur TA 2027–2028"
      }
    ];
    activeGalleryItems = brochures;

    return `
      ${C.renderPageHero(lang, p.title, p.subtitle, [{ label: p.title }])}

      <section class="section section-white">
        <div class="container">
          <div class="notice-box notice-info reveal" style="margin-bottom:32px;">
            ${I("checkCircle")}
            <div>
              <strong style="display:block;margin-bottom:6px;">${C.esc(p.statusBannerTitle)}</strong>
              <p>${C.esc(p.statusBannerText)}</p>
            </div>
          </div>

          <!-- Official Timeline -->
          <div class="section-header">
            <span class="eyebrow">${C.esc(t.badges.confirmed)}</span>
            <h2 class="section-heading" style="font-size:1.75rem;">${C.esc(p.timelineTitle)}</h2>
          </div>
          <div class="timeline-grid" style="margin-bottom:40px;">
            ${p.timeline
              .map(
                (item) => `
              <div class="timeline-card reveal">
                <div class="program-card-icon" style="width:42px;height:42px;margin-bottom:12px;">${I(item.icon)}</div>
                <div style="font-size:0.8rem;color:var(--text-secondary);font-weight:600;margin-bottom:4px;">${C.esc(item.label)}</div>
                <div style="font-size:1rem;font-weight:800;color:var(--dark-green);">${C.esc(item.value)}</div>
              </div>
            `
              )
              .join("")}
          </div>

          <!-- Cara Pendaftaran & Syarat Penerimaan -->
          <div class="grid-2" style="margin-bottom:44px;align-items:start;">
            <div class="card reveal">
              <div style="margin-bottom:14px;">${C.renderStatusBadge("confirmed", lang)}</div>
              <h2 class="card-title" style="font-size:1.35rem;">${C.esc(p.stepsTitle)}</h2>
              <ol class="mission-list" style="margin-top:14px;">
                ${p.steps
                  .map(
                    (step, idx) => `
                  <li class="mission-item">
                    <span class="mission-num">${idx + 1}</span>
                    <span>${C.esc(step)}</span>
                  </li>
                `
                  )
                  .join("")}
              </ol>

              <div class="bank-highlight-box">
                <div style="font-size:0.78rem;color:var(--accent-gold);font-weight:700;text-transform:uppercase;margin-bottom:4px;">
                  ${C.esc(meta.bank.name)} • ${C.esc(lang === "ar" ? meta.bank.branchAr : meta.bank.branch)}
                </div>
                <div style="font-size:1.35rem;font-weight:800;letter-spacing:0.04em;" dir="ltr">${C.esc(meta.bank.accountNumber)}</div>
                <div style="font-size:0.9rem;color:var(--light-green);margin-top:4px;">a.n. <strong>${C.esc(meta.bank.holder)}</strong></div>
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;">
                <a href="${C.getWaUrl("DAFTAR")}" target="_blank" rel="noopener" class="btn btn-whatsapp">
                  ${I("whatsapp")}
                  <span>${C.esc(p.btnDaftarWa)}</span>
                </a>
                <a href="biaya.html" class="btn btn-outline btn-sm">${C.esc(p.btnCheckFee)}</a>
              </div>
            </div>

            <div class="card reveal">
              <div style="margin-bottom:14px;">${C.renderStatusBadge("confirmed", lang)}</div>
              <h2 class="card-title" style="font-size:1.35rem;">${C.esc(p.requirementsTitle)}</h2>
              <ol class="mission-list" style="margin-top:14px;">
                ${p.requirements
                  .map(
                    (req, idx) => `
                  <li class="mission-item">
                    <span class="mission-num">${idx + 1}</span>
                    <span>${C.esc(req)}</span>
                  </li>
                `
                  )
                  .join("")}
              </ol>
              <div class="notice-box notice-draft" style="margin-top:18px;font-size:0.86rem;">
                ${I("alertTriangle")}
                <div>${C.esc(p.requirementsNote)}</div>
              </div>
            </div>
          </div>

          <!-- Official Brochure Showcase -->
          <div style="margin-bottom:44px;">
            <div class="section-header">
              <span class="eyebrow">${C.esc(t.badges.confirmed)}</span>
              <h2 class="section-heading" style="font-size:1.75rem;">${C.esc(p.brochureTitle)}</h2>
              <p class="section-subtitle">${C.esc(p.brochureSubtitle)}</p>
            </div>
            <div class="brochure-grid">
              ${brochures
                .map(
                  (b, idx) => `
                <button type="button" class="brochure-card reveal" data-lightbox-index="${idx}">
                  <img src="${C.esc(b.imageSrc)}" alt="${C.esc(b.title)}" loading="lazy">
                  <div class="brochure-card-caption">
                    <span>${C.esc(b.title)}</span>
                    ${I("zoomIn")}
                  </div>
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          <!-- Quick WhatsApp Form -->
          <div class="card reveal" style="max-width:760px;margin-inline:auto;">
            <h2 class="card-title" style="font-size:1.4rem;">${C.esc(p.quickFormTitle)}</h2>
            <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:20px;">${C.esc(p.quickFormDesc)}</p>
            <form id="contactForm">
              <div class="grid-2">
                <div class="form-group">
                  <label class="form-label" for="cfName">${C.esc(k.fieldName)}</label>
                  <input type="text" id="cfName" class="form-control" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="cfPhone">${C.esc(k.fieldPhone)}</label>
                  <input type="tel" id="cfPhone" class="form-control" dir="ltr" placeholder="08xx-xxxx-xxxx" required>
                </div>
              </div>
              <input type="hidden" id="cfTopic" value="${C.esc(k.fieldTopics[0])}">
              <div class="form-group">
                <label class="form-label" for="cfMessage">${C.esc(k.fieldMessage)}</label>
                <textarea id="cfMessage" class="form-control" required></textarea>
              </div>
              <button type="submit" class="btn btn-whatsapp" style="width:100%;">
                ${I("whatsapp")}
                <span>${C.esc(k.submitBtn)}</span>
              </button>
              <div id="contactFormFeedback" style="margin-top:14px;"></div>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     INTERACTIVE CONTROLLERS
     ======================================================================== */
  function initHeroSlider() {
    if (heroTimer) clearInterval(heroTimer);
    const slider = document.getElementById("heroSlider");
    if (!slider) return;
    const slides = slider.querySelectorAll(".hero-slide");
    const dots = slider.querySelectorAll(".hero-dot");
    let current = 0;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
    }

    const prevBtn = document.getElementById("heroPrev");
    const nextBtn = document.getElementById("heroNext");
    if (prevBtn) prevBtn.addEventListener("click", () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(current + 1));
    dots.forEach((d) =>
      d.addEventListener("click", () => goTo(Number(d.dataset.heroGoto)))
    );

    heroTimer = setInterval(() => goTo(current + 1), 6500);
    slider.addEventListener("mouseenter", () => clearInterval(heroTimer));
    slider.addEventListener("mouseleave", () => {
      clearInterval(heroTimer);
      heroTimer = setInterval(() => goTo(current + 1), 6500);
    });
  }

  function initFacilitiesToggle() {
    const btn = document.getElementById("toggleAllFacilitiesBtn");
    const grid = document.getElementById("homeFacilitiesGrid");
    if (!btn || !grid) return;
    btn.addEventListener("click", () => {
      const expanded = btn.dataset.expanded === "true";
      const next = !expanded;
      btn.dataset.expanded = String(next);
      grid.classList.toggle("show-all", next);
      const fac = window.MTQA.CONTENT[currentLang].facilitiesSection;
      const labelSpan = btn.querySelector("span");
      if (labelSpan) labelSpan.textContent = next ? fac.ctaShowLess : fac.ctaShowAll;
      const svg = btn.querySelector("svg");
      if (svg) svg.style.transform = next ? "rotate(180deg)" : "";
      if (next) initScrollReveal();
    });
  }

  function initActivityFilters(filterWrapId, gridId) {
    const wrap = document.getElementById(filterWrapId);
    const grid = document.getElementById(gridId);
    if (!wrap || !grid) return;

    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-act-filter]");
      if (!btn) return;
      wrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.actFilter;
      const items = window.MTQA.CONTENT[currentLang].activitiesSection.items;
      const filtered = cat === "all" ? items : items.filter((i) => i.category === cat);
      grid.innerHTML = filtered.map((i) => window.MTQA.Components.renderActivityCard(i)).join("");
      initScrollReveal();
    });
  }

  function initSubjectFilters() {
    const wrap = document.getElementById("subjectFilters");
    const grid = document.getElementById("subjectsGrid");
    if (!wrap || !grid) return;

    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-subject-group]");
      if (!btn) return;
      wrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const group = btn.dataset.subjectGroup;
      const subjects = window.MTQA.CONTENT[currentLang].pages.pendidikan.subjects;
      const filtered = group === "all" ? subjects : subjects.filter((s) => s.group === group);
      const C = window.MTQA.Components;
      const I = window.MTQA.icon;
      grid.innerHTML = filtered
        .map(
          (s) => `
        <div class="subject-card reveal visible">
          <div class="subject-dot">${I("bookOpen")}</div>
          <div>
            <div class="subject-name">${C.esc(s.name)}</div>
            <div class="subject-group">${C.esc(s.groupLabel)}</div>
          </div>
        </div>
      `
        )
        .join("");
    });
  }

  function renderNewsView(containerId, category = "all", query = "") {
    const container = document.getElementById(containerId);
    if (!container) return;
    const t = window.MTQA.CONTENT[currentLang];
    const news = t.newsSection;
    const C = window.MTQA.Components;

    let list = news.articles || [];
    if (category !== "all") list = list.filter((a) => a.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (a) => a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q)
      );
    }

    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><p>${C.esc(t.pages.faq.notFound)}</p></div>`;
      return;
    }

    container.innerHTML = `<div class="news-grid">${list.map((a) => C.renderNewsCard(a, currentLang)).join("")}</div>`;
    initScrollReveal();
  }

  function initNewsSection(containerId, catWrapId, searchId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let state = { category: "all", query: "" };
    renderNewsView(containerId, state.category, state.query);

    const catWrap = catWrapId ? document.getElementById(catWrapId) : null;
    if (catWrap) {
      catWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-news-cat]");
        if (!btn) return;
        state.category = btn.dataset.newsCat;
        catWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderNewsView(containerId, state.category, state.query);
      });
    }

    const searchInput = searchId ? document.getElementById(searchId) : null;
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        renderNewsView(containerId, state.category, state.query);
      });
    }
  }

  function initGalleryFilters() {
    const catWrap = document.getElementById("galleryCategoryFilters");
    const typeWrap = document.getElementById("galleryTypeFilters");
    const grid = document.getElementById("pageGalleryGrid");
    if (!catWrap || !grid) return;

    let state = { cat: "all", type: "all" };
    function update() {
      const all = window.MTQA.CONTENT[currentLang].gallerySection.items;
      const filtered = all.filter((item) => {
        const matchCat = state.cat === "all" || item.category === state.cat;
        const matchType = state.type === "all" || item.type === state.type;
        return matchCat && matchType;
      });
      activeGalleryItems = filtered;
      grid.innerHTML = filtered.map((it, idx) => window.MTQA.Components.renderGalleryCard(it, idx)).join("");
      initScrollReveal();
    }

    catWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gal-cat]");
      if (!btn) return;
      state.cat = btn.dataset.galCat;
      catWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      update();
    });

    if (typeWrap) {
      typeWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-gal-type]");
        if (!btn) return;
        state.type = btn.dataset.galType;
        typeWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        update();
      });
    }
  }

  function ensureLightboxDOM() {
    if (document.getElementById("mtqaLightbox")) return;
    const div = document.createElement("div");
    div.id = "mtqaLightbox";
    div.className = "lightbox";
    div.setAttribute("role", "dialog");
    div.setAttribute("aria-modal", "true");
    div.innerHTML = `
      <div class="lightbox-content">
        <button type="button" class="lightbox-close" id="lightboxClose" aria-label="Close">${window.MTQA.icon("x")}</button>
        <div class="lightbox-stage" id="lightboxStage"></div>
        <div class="lightbox-caption">
          <div>
            <strong id="lightboxTitle" style="display:block;font-size:1rem;color:var(--text-main);"></strong>
            <span id="lightboxDesc" style="font-size:0.85rem;color:var(--text-secondary);"></span>
          </div>
          <div class="lightbox-nav">
            <button type="button" class="btn btn-outline btn-sm" id="lightboxPrev">${window.MTQA.icon("chevronLeft")}</button>
            <button type="button" class="btn btn-outline btn-sm" id="lightboxNext">${window.MTQA.icon("chevronRight")}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(div);

    const close = () => div.classList.remove("open");
    document.getElementById("lightboxClose").addEventListener("click", close);
    div.addEventListener("click", (e) => {
      if (e.target === div) close();
    });
    document.getElementById("lightboxPrev").addEventListener("click", () => openLightbox(currentLightboxIdx - 1));
    document.getElementById("lightboxNext").addEventListener("click", () => openLightbox(currentLightboxIdx + 1));
    document.addEventListener("keydown", (e) => {
      if (!div.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") openLightbox(currentLightboxIdx - 1);
      if (e.key === "ArrowRight") openLightbox(currentLightboxIdx + 1);
    });
  }

  function openLightbox(idx) {
    if (!activeGalleryItems.length) return;
    ensureLightboxDOM();
    currentLightboxIdx = (idx + activeGalleryItems.length) % activeGalleryItems.length;
    const item = activeGalleryItems[currentLightboxIdx];
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;

    const stage = document.getElementById("lightboxStage");
    if (item.imageSrc) {
      stage.classList.add("has-photo");
      stage.innerHTML = `<img src="${C.esc(item.imageSrc)}" alt="${C.esc(item.title)}">`;
    } else {
      stage.classList.remove("has-photo");
      stage.innerHTML = `
        <div style="width:68px;height:68px;border-radius:50%;background:rgba(255,255,255,0.14);display:flex;align-items:center;justify-content:center;">
          ${I(item.type === "video" ? "play" : "image")}
        </div>
        <strong style="font-size:1.1rem;">${C.esc(item.placeholderCode)}</strong>
        <span style="font-size:0.86rem;opacity:0.85;max-width:460px;">${C.esc(item.caption)}</span>
      `;
    }
    document.getElementById("lightboxTitle").textContent = item.title;
    document.getElementById("lightboxDesc").textContent = item.imageSrc ? item.caption : item.categoryLabel;
    document.getElementById("mtqaLightbox").classList.add("open");
  }

  function initFaqController() {
    const listEl = document.getElementById("faqListContainer");
    if (!listEl) return;
    const searchEl = document.getElementById("faqSearchInput");
    const topicWrap = document.getElementById("faqTopicFilters");
    const C = window.MTQA.Components;
    const I = window.MTQA.icon;
    let state = { topic: "all", query: "" };

    function renderList() {
      const p = window.MTQA.CONTENT[currentLang].pages.faq;
      const filtered = p.items.filter((item) => {
        const matchTopic = state.topic === "all" || item.topic === state.topic;
        const q = state.query.trim().toLowerCase();
        const matchQuery =
          !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
        return matchTopic && matchQuery;
      });

      if (!filtered.length) {
        listEl.innerHTML = `<div class="empty-state"><p>${C.esc(p.notFound)}</p></div>`;
        return;
      }

      listEl.innerHTML = filtered
        .map(
          (item, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
            <span>${C.esc(item.q)}</span>
            <span class="faq-icon">${I("chevronDown")}</span>
          </button>
          <div class="faq-panel" style="${idx === 0 ? "max-height:420px;" : ""}">
            <div class="faq-panel-inner">
              <div style="margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap;">
                <span class="status-badge status-confirmed">${C.esc(item.topic)}</span>
                ${C.renderStatusBadge(item.status, currentLang)}
              </div>
              <p>${C.esc(item.a)}</p>
            </div>
          </div>
        </div>
      `
        )
        .join("");
    }

    renderList();

    listEl.addEventListener("click", (e) => {
      const trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;
      const item = trigger.closest(".faq-item");
      const panel = item.querySelector(".faq-panel");
      const isOpen = item.classList.contains("open");

      listEl.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("open");
        el.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
        el.querySelector(".faq-panel").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + 24 + "px";
      }
    });

    if (topicWrap) {
      topicWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-faq-topic]");
        if (!btn) return;
        state.topic = btn.dataset.faqTopic;
        topicWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderList();
      });
    }

    if (searchEl) {
      searchEl.addEventListener("input", () => {
        state.query = searchEl.value;
        renderList();
      });
    }
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cfName").value.trim();
      const phone = document.getElementById("cfPhone").value.trim();
      const topic = document.getElementById("cfTopic").value.trim();
      const message = document.getElementById("cfMessage").value.trim();
      const k = window.MTQA.CONTENT[currentLang].pages.kontak;

      const composed =
        currentLang === "ar"
          ? `السلام عليكم،\nالاسم: ${name}\nرقم التواصل: ${phone}\nالموضوع: ${topic}\nالرسالة:\n${message}`
          : `Assalamu'alaikum,\nNama: ${name}\nWhatsApp: ${phone}\nTopik: ${topic}\nPesan:\n${message}`;

      const feedback = document.getElementById("contactFormFeedback");
      if (feedback) {
        feedback.innerHTML = `<div class="notice-box notice-info">${window.MTQA.icon("checkCircle")}<span>${window.MTQA.Components.esc(k.formSuccess)}</span></div>`;
      }
      window.open(window.MTQA.Components.getWaUrl(composed), "_blank", "noopener");
    });
  }

  let scrollBound = false;

  function revealVisibleInViewport() {
    const vh = window.innerHeight || 900;
    document.querySelectorAll(".reveal.reveal-pending").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96 && rect.bottom > -40) {
        el.classList.remove("reveal-pending");
        el.classList.add("visible");
      }
    });
  }

  function updateScrollUI() {
    revealVisibleInViewport();
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    const header = document.getElementById("siteHeader");
    if (header) header.classList.toggle("scrolled", scrollY > 24);

    const progressBar = document.getElementById("scrollProgressBar");
    if (progressBar) progressBar.style.width = `${(progress * 100).toFixed(1)}%`;

    const backWrap = document.getElementById("backToTopWrap");
    if (backWrap) {
      const visible = scrollY > 260;
      backWrap.classList.toggle("show", visible);
      if (!visible) {
        const menu = document.getElementById("quickJumpMenu");
        const toggle = document.getElementById("quickJumpToggle");
        if (menu) {
          menu.classList.remove("open");
          menu.setAttribute("aria-hidden", "true");
        }
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    }

    const ring = document.getElementById("backTopRingFill");
    if (ring) {
      const circumference = 119.38;
      ring.style.strokeDashoffset = String((circumference * (1 - progress)).toFixed(2));
    }
  }

  function initQuickJumpMenu() {
    const btnTop = document.getElementById("backToTopBtn");
    const toggle = document.getElementById("quickJumpToggle");
    const menu = document.getElementById("quickJumpMenu");
    const list = document.getElementById("quickJumpList");
    if (!btnTop || !toggle || !menu || !list) return;

    const C = window.MTQA.Components;
    const I = window.MTQA.icon;
    const topLabel = currentLang === "ar" ? "العودة إلى الأعلى" : "Kembali ke Atas";

    // Build dynamic section list from headings inside #main-content
    const sections = Array.from(document.querySelectorAll("#main-content section"));
    const items = [];
    sections.forEach((sec, idx) => {
      const heading = sec.querySelector("h2.section-heading, h2.cta-banner-title");
      if (!heading) return;
      const text = heading.textContent.trim();
      if (!text) return;
      if (!sec.id) sec.id = `bagian-${idx + 1}`;
      items.push({ id: sec.id, label: text.length > 34 ? text.slice(0, 34) + "…" : text });
    });

    list.innerHTML = `
      <button type="button" class="quick-jump-item quick-jump-top" data-jump-target="TOP" role="menuitem">
        ${I("arrowUp")}
        <span>${C.esc(topLabel)}</span>
      </button>
      ${items
        .map(
          (it) => `
        <button type="button" class="quick-jump-item" data-jump-target="${C.esc(it.id)}" role="menuitem">
          ${I("chevronRight")}
          <span>${C.esc(it.label)}</span>
        </button>
      `
        )
        .join("")}
    `;

    function setMenuOpen(open) {
      menu.classList.toggle("open", open);
      menu.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
    }

    btnTop.addEventListener("click", () => {
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenuOpen(!menu.classList.contains("open"));
    });

    list.addEventListener("click", (e) => {
      const itemBtn = e.target.closest("[data-jump-target]");
      if (!itemBtn) return;
      const target = itemBtn.dataset.jumpTarget;
      setMenuOpen(false);
      if (target === "TOP") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(target);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      }
    });

    updateScrollUI();
  }

  function initGlobalEvents() {
    // Sticky header shadow, scroll progress & Back-to-Top (bind once)
    if (!scrollBound) {
      scrollBound = true;
      window.addEventListener("scroll", updateScrollUI, { passive: true });
      window.addEventListener("resize", updateScrollUI, { passive: true });
      // Delegated lightbox click & click-outside close for Quick Jump menu
      document.addEventListener("click", (e) => {
        const card = e.target.closest("[data-lightbox-index]");
        if (card) openLightbox(Number(card.dataset.lightboxIndex));

        const wrap = document.getElementById("backToTopWrap");
        const menu = document.getElementById("quickJumpMenu");
        const toggle = document.getElementById("quickJumpToggle");
        if (menu && menu.classList.contains("open") && wrap && !wrap.contains(e.target)) {
          menu.classList.remove("open");
          menu.setAttribute("aria-hidden", "true");
          if (toggle) toggle.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          const menu = document.getElementById("quickJumpMenu");
          const toggle = document.getElementById("quickJumpToggle");
          if (menu && menu.classList.contains("open")) {
            menu.classList.remove("open");
            menu.setAttribute("aria-hidden", "true");
            if (toggle) toggle.setAttribute("aria-expanded", "false");
          }
        }
      });
    }

    // Mobile drawer
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const drawer = document.getElementById("mobileDrawer");
    const overlay = document.getElementById("mobileDrawerOverlay");

    function setDrawer(open) {
      if (!drawer || !overlay) return;
      drawer.classList.toggle("open", open);
      overlay.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (overlay) overlay.addEventListener("click", () => setDrawer(false));

    // Language switchers
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setDrawer(false);
        setLanguage(btn.dataset.setLang);
      });
    });
  }

  function initScrollReveal() {
    // Also add .reveal automatically to major section headers & highlight strip for cohesive scroll motion
    document
      .querySelectorAll("#main-content .section-header, #main-content .section-header-flex, #main-content .highlight-strip")
      .forEach((el) => {
        if (!el.classList.contains("reveal")) el.classList.add("reveal");
      });

    const els = document.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }

    // Apply subtle stagger delay for sibling cards inside grids
    const staggerMap = new WeakMap();
    const vh = window.innerHeight || 900;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.remove("reveal-pending");
            el.classList.add("visible");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.92) {
        el.classList.add("visible");
      } else {
        const parent = el.parentElement;
        if (parent) {
          const count = staggerMap.get(parent) || 0;
          staggerMap.set(parent, count + 1);
          el.style.transitionDelay = `${Math.min(count, 5) * 65}ms`;
        }
        el.classList.add("reveal-pending");
        io.observe(el);
      }
    });
  }

  /* ========================================================================
     MAIN RENDER ENTRYPOINT
     ======================================================================== */
  function renderApp() {
    const pageId = document.body.dataset.page || "home";
    const C = window.MTQA.Components;

    updatePageTitle(pageId, currentLang);

    const headerRoot = document.getElementById("app-header");
    const mainRoot = document.getElementById("main-content");
    const footerRoot = document.getElementById("app-footer");

    if (headerRoot) headerRoot.innerHTML = C.renderHeader(currentLang, pageId);

    if (mainRoot) {
      const renderers = {
        home: renderHome,
        profil: renderProfil,
        pendidikan: renderPendidikan,
        kegiatan: renderKegiatan,
        galeri: renderGaleri,
        berita: renderBerita,
        "berita-detail": renderBeritaDetail,
        biaya: renderBiaya,
        faq: renderFaq,
        kontak: renderKontak,
        pendaftaran: renderPendaftaran
      };
      const fn = renderers[pageId] || renderHome;
      mainRoot.innerHTML = fn(currentLang);
    }

    if (footerRoot) footerRoot.innerHTML = C.renderFooter(currentLang);

    initGlobalEvents();
    initQuickJumpMenu();
    initHeroSlider();
    initFacilitiesToggle();
    initActivityFilters("homeActivityFilters", "homeActivitiesGrid");
    initActivityFilters("pageActivityFilters", "pageActivitiesGrid");
    initSubjectFilters();
    initNewsSection("pageNewsContainer", "newsCategoryFilters", "newsSearchInput");
    initGalleryFilters();
    initFaqController();
    initContactForm();
    initScrollReveal();

    // Support direct hash navigation (e.g. pendidikan.html#tahfizh, profil.html#fasilitas)
    if (window.location.hash) {
      const hashEl = document.getElementById(window.location.hash.slice(1));
      if (hashEl) {
        setTimeout(() => {
          const y = hashEl.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
          updateScrollUI();
        }, 60);
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Inject official Ma'had logo as browser favicon across all pages
    if (window.MTQA.SITE_META.assets.logoUrl && !document.querySelector('link[rel="icon"]')) {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      link.href = window.MTQA.SITE_META.assets.logoUrl;
      document.head.appendChild(link);
    }
    currentLang = detectInitialLang();
    applyDocumentLang(currentLang);
    renderApp();
  });
})();
