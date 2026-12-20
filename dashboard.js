/**
 * Atelier Multi-Template Studio Dashboard
 * Renders all handcrafted wedding invitation templates with live search,
 * category filters, bespoke vector poster art, and direct click-to-open preview.
 */
(function () {
  const templates = window.INVITE_TEMPLATES || [];
  const grid = document.getElementById("template-grid");
  const filterGroup = document.getElementById("category-filters");
  const searchInput = document.getElementById("template-search");
  const headerCount = document.getElementById("header-count");
  const emptyState = document.getElementById("empty-state");
  const resetBtn = document.getElementById("reset-filters-btn");

  const categories = ["All", "Royal Indian", "Botanical", "Minimalist", "Nocturne"];
  let activeCat = "All";
  let query = "";

  function posterSvg(tpl) {
    const stroke = tpl.cardBorder;
    const accent = tpl.cardAccent;
    switch (tpl.motifType) {
      case "mandap":
        return `
          <svg class="tpl-poster-svg" viewBox="0 0 300 420" fill="none" aria-hidden="true">
            <path d="M22 396V128C22 72 92 66 150 26C208 66 278 72 278 128V396H22Z" stroke="${stroke}" stroke-width="1.4" stroke-opacity="0.72"/>
            <path d="M32 386V134C32 82 96 76 150 40C204 76 268 82 268 134V386H32Z" stroke="${accent}" stroke-width="0.75" stroke-opacity="0.45"/>
            <circle cx="150" cy="40" r="3" fill="${accent}"/>
            <path d="M126 364H174" stroke="${accent}" stroke-width="1" stroke-opacity="0.5"/>
          </svg>`;
      case "oval-botanical":
        return `
          <svg class="tpl-poster-svg" viewBox="0 0 300 420" fill="none" aria-hidden="true">
            <ellipse cx="150" cy="210" rx="112" ry="164" stroke="${stroke}" stroke-width="1.3" stroke-opacity="0.75"/>
            <ellipse cx="150" cy="210" rx="104" ry="156" stroke="${accent}" stroke-width="0.6" stroke-opacity="0.42"/>
            <path d="M44 102C68 86 84 62 96 36" stroke="${accent}" stroke-width="1.1" stroke-opacity="0.55"/>
            <path d="M256 318C232 334 216 358 204 384" stroke="${accent}" stroke-width="1.1" stroke-opacity="0.55"/>
            <circle cx="96" cy="36" r="3" fill="${accent}" opacity="0.6"/>
            <circle cx="204" cy="384" r="3" fill="${accent}" opacity="0.6"/>
          </svg>`;
      case "envelope":
        return `
          <svg class="tpl-poster-svg" viewBox="0 0 300 420" fill="none" aria-hidden="true">
            <rect x="26" y="34" width="248" height="352" rx="6" stroke="${stroke}" stroke-width="1.1" stroke-opacity="0.6"/>
            <path d="M26 290L150 226L274 290V386H26V290Z" fill="${stroke}" fill-opacity="0.08" stroke="${stroke}" stroke-width="0.9" stroke-opacity="0.35"/>
            <circle cx="150" cy="252" r="10" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="0.9"/>
          </svg>`;
      case "minimal-frame":
        return `
          <svg class="tpl-poster-svg" viewBox="0 0 300 420" fill="none" aria-hidden="true">
            <rect x="24" y="24" width="252" height="372" stroke="${stroke}" stroke-width="1.1" stroke-opacity="0.58"/>
            <rect x="32" y="32" width="236" height="356" stroke="${accent}" stroke-width="0.55" stroke-opacity="0.32"/>
            <path d="M138 64H162M138 356H162" stroke="${accent}" stroke-width="1" stroke-opacity="0.7"/>
          </svg>`;
      case "arch-gold":
      default:
        return `
          <svg class="tpl-poster-svg" viewBox="0 0 300 420" fill="none" aria-hidden="true">
            <path d="M28 390V152C28 84.6 82.6 30 150 30C217.4 30 272 84.6 272 152V390H28Z" stroke="${stroke}" stroke-width="1.35" stroke-opacity="0.75"/>
            <path d="M36 382V154C36 91 87 40 150 40C213 40 264 91 264 154V382H36Z" stroke="${accent}" stroke-width="0.7" stroke-opacity="0.45"/>
            <circle cx="150" cy="30" r="2.6" fill="${accent}"/>
          </svg>`;
    }
  }

  function renderFilters() {
    filterGroup.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${activeCat === cat ? " is-active" : ""}`;
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCat = cat;
        renderFilters();
        renderGrid();
      });
      filterGroup.appendChild(btn);
    });
  }

  function renderGrid() {
    const q = query.trim().toLowerCase();
    const list = templates.filter((t) => {
      const catOk = activeCat === "All" || t.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${t.name} ${t.category} ${t.tag} ${t.description} ${t.wedding.groomFull} ${t.wedding.brideFull} ${t.wedding.venueName} ${t.wedding.venueCity}`.toLowerCase();
      return hay.includes(q);
    });

    headerCount.textContent = String(list.length).padStart(2, "0");
    grid.innerHTML = "";

    if (!list.length) {
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    const frag = document.createDocumentFragment();
    list.forEach((t) => {
      const card = document.createElement("a");
      card.className = "tpl-card";
      card.href = t.href || `invite.html?template=${encodeURIComponent(t.id)}`;
      card.setAttribute("aria-label", `Open ${t.name} wedding invitation template`);

      const prefix = t.assetPrefix || "";
      const watercolorMarkup = t.useWatercolorAssets
        ? `
          <img src="${prefix}assets/paper-bg.jpg" alt="" class="tpl-poster-bg-img" aria-hidden="true" />
          <img src="${prefix}assets/floral-spray.jpg" alt="" class="tpl-poster-decor-tl" aria-hidden="true" />
          <img src="${prefix}assets/church-sanctuary.jpg" alt="" class="tpl-poster-decor-br" aria-hidden="true" />
        `
        : "";

      const swatches = t.palette
        .map((hex) => `<span class="swatch-dot" style="background:${hex}"></span>`)
        .join("");

      card.innerHTML = `
        <div class="tpl-poster" style="background:${t.cardBg};color:${t.cardText}">
          ${watercolorMarkup}
          ${posterSvg(t)}
          <span class="tpl-badge">${t.tag}</span>
          <div class="tpl-poster-content">
            <span class="tpl-poster-eyebrow" style="color:${t.cardSub}">SAVE THE DATE</span>
            <div class="tpl-poster-names">
              <span class="tpl-poster-name">${t.wedding.groomShort}</span>
              <span class="tpl-poster-amp" style="color:${t.cardAccent}">&amp;</span>
              <span class="tpl-poster-name">${t.wedding.brideShort}</span>
            </div>
            <span class="tpl-poster-rule" style="background:${t.cardAccent}"></span>
            <span class="tpl-poster-date" style="color:${t.cardSub}">${t.wedding.dateDisplay}</span>
            <span class="tpl-poster-venue" style="color:${t.cardSub}">${t.wedding.venueCity}</span>
          </div>
          <div class="tpl-hover-cta" aria-hidden="true">
            <span class="tpl-hover-btn">Open Template</span>
          </div>
        </div>
        <div class="tpl-meta">
          <div class="tpl-meta-top">
            <h2 class="tpl-title">${t.name}</h2>
            <span class="tpl-cat">${t.category}</span>
          </div>
          <p class="tpl-desc">${t.description}</p>
          <div class="tpl-meta-bottom">
            <span class="swatch-strip" aria-label="Color palette">${swatches}</span>
            <span class="tpl-open-label">Preview &rarr;</span>
          </div>
        </div>
      `;

      frag.appendChild(card);
    });

    grid.appendChild(frag);
  }

  searchInput?.addEventListener("input", (e) => {
    query = e.target.value || "";
    renderGrid();
  });

  resetBtn?.addEventListener("click", () => {
    activeCat = "All";
    query = "";
    if (searchInput) searchInput.value = "";
    renderFilters();
    renderGrid();
  });

  renderFilters();
  renderGrid();
})();
