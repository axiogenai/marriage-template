/**
 * Dynamic Theme Loader for invite.html?template=<slug>
 * Applies the selected template's colors, couple details, venue,
 * dress code, schedule, calendar, and cover background before app.bundle.js initializes.
 */
(function () {
  const templates = window.INVITE_TEMPLATES || [];
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("template") || "sanctuary-purple";
  const tpl = templates.find((t) => t.id === requestedId) || templates[0];
  if (!tpl) return;

  window.SP_ACTIVE_TEMPLATE = tpl;

  // 1. Apply CSS theme variables
  const root = document.documentElement;
  root.style.setProperty("--canvas", tpl.theme.canvas);
  root.style.setProperty("--outer-bg", tpl.theme.outerBg);
  root.style.setProperty("--plum", tpl.theme.plum);
  root.style.setProperty("--plum-dark", tpl.theme.plumDark);
  root.style.setProperty("--bronze", tpl.theme.bronze);
  root.style.setProperty("--gold", tpl.theme.gold);

  // 2. Apply cover backdrop gradient & optional non-watercolor clean texture
  const applyThemeDom = () => {
    const w = tpl.wedding;
    document.title = `${w.groomShort} & ${w.brideShort} — ${tpl.name} | Wedding Invitation`;

    const coverGate = document.getElementById("cover-gate");
    if (coverGate && tpl.theme.coverGrad) {
      coverGate.style.background = tpl.theme.coverGrad;
    }

    // Hide lavender watercolor photos on non-lavender themes for cohesive palette
    if (!tpl.useWatercolorAssets) {
      document.querySelectorAll(".invitation-sheet, .cover-card").forEach((el) => {
        el.style.backgroundImage = "none";
      });
      document
        .querySelectorAll(
          ".cover-decor-floral, .cover-decor-church, .hero-floral-tl, .hero-floral-ml, .hero-floral-bl, .hero-floral-tr, .hero-church-br, .card-sprig, .finale-floral-left, .finale-church-right"
        )
        .forEach((el) => {
          el.style.display = "none";
        });
    }

    // Couple names on cover & hero
    document.querySelectorAll(".cover-name-main, .hero-name").forEach((el, idx) => {
      el.textContent = idx % 2 === 0 ? w.groomShort : w.brideShort;
    });
    const fullNames = document.querySelectorAll(".couple-full-name");
    if (fullNames[0]) fullNames[0].textContent = w.groomFull;
    if (fullNames[1]) fullNames[1].textContent = w.brideFull;

    // Cover date
    const coverDate = document.querySelector(".cover-date");
    if (coverDate) coverDate.textContent = w.dateDisplay;

    // Parents grid
    const parentCols = document.querySelectorAll(".parent-col");
    if (parentCols[0]) {
      const ps = parentCols[0].querySelectorAll("p");
      if (ps[0]) ps[0].textContent = w.groomParents.honorific;
      if (ps[1]) ps[1].textContent = w.groomParents.father;
      if (ps[2]) ps[2].textContent = w.groomParents.mother;
      if (ps[3]) ps[3].textContent = w.groomParents.address;
    }
    if (parentCols[1]) {
      const ps = parentCols[1].querySelectorAll("p");
      if (ps[0]) ps[0].textContent = w.brideParents.honorific;
      if (ps[1]) ps[1].textContent = w.brideParents.father;
      if (ps[2]) ps[2].textContent = w.brideParents.mother;
      if (ps[3]) ps[3].textContent = w.brideParents.address;
    }

    // Ceremony & Reception venues/times/dates
    const cVenue = document.querySelector(".ceremony-venue");
    if (cVenue) cVenue.textContent = w.venueName;
    const vName = document.querySelector(".venue-name");
    if (vName) vName.textContent = w.venueName;
    const vCity = document.querySelector(".venue-city");
    if (vCity) vCity.textContent = w.venueCity;

    document.querySelectorAll(".date-day").forEach((el) => (el.textContent = String(w.dayNumber).padStart(2, "0")));
    document.querySelectorAll(".date-month").forEach((el) => (el.textContent = w.monthName));
    document.querySelectorAll(".date-year").forEach((el) => (el.textContent = String(w.year)));

    const timeRows = document.querySelectorAll(".ceremony-time-row");
    if (timeRows[0]) {
      const sp = timeRows[0].querySelectorAll("span");
      if (sp[0]) sp[0].textContent = `AT ${w.ceremonyTime}`;
      if (sp[2]) sp[2].textContent = w.weekday;
    }
    if (timeRows[1]) {
      const sp = timeRows[1].querySelectorAll("span");
      if (sp[0]) sp[0].textContent = w.ceremonyTime;
      if (sp[2]) sp[2].textContent = w.weekday;
    }

    const hTimes = document.querySelectorAll(".highlight-time");
    if (hTimes[0]) hTimes[0].textContent = w.welcomeTime;
    if (hTimes[1]) hTimes[1].textContent = w.receptionTime;

    const calTitle = document.querySelector(".cal-title");
    if (calTitle) calTitle.textContent = w.monthTitle;

    // Google Map & Directions
    const iframe = document.querySelector(".map-frame iframe");
    if (iframe) {
      iframe.src = w.gmapsEmbedUrl;
      iframe.title = `${w.venueName} Location Map`;
    }
    const dirBtn = document.querySelector(".directions-btn");
    if (dirBtn) dirBtn.href = w.gmapsDirectionsUrl;

    // Google Calendar link
    const calLink = document.getElementById("add-calendar-link");
    if (calLink) {
      const startDate = new Date(w.targetISO);
      const endDate = new Date(startDate.getTime() + 3 * 60 * 60 * 1000);
      const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      calLink.href =
        `https://calendar.google.com/calendar/render?action=TEMPLATE` +
        `&text=${encodeURIComponent(`${w.groomFull} & ${w.brideFull}'s Wedding`)}` +
        `&dates=${fmt(startDate)}/${fmt(endDate)}` +
        `&location=${encodeURIComponent(w.venueQuery)}`;
    }

    // Dress code subtitle & swatches
    const dcSub = document.querySelector(".dresscode-sub");
    if (dcSub) dcSub.textContent = w.dressCode.subtitle;
    const swRow = document.querySelector(".swatches-row");
    if (swRow) {
      swRow.innerHTML = w.dressCode.swatches
        .map(
          (s) => `
          <div class="swatch-item" role="listitem">
            <span class="swatch-circle${s.border ? " swatch-bordered" : ""}" style="background-color:${s.hex}" title="${s.name}"></span>
            <span class="swatch-label">${s.name}</span>
          </div>`
        )
        .join("");
    }

    // Footer label
    const brandSpan = document.querySelector("#replay-cover-btn span:last-child");
    if (brandSpan) brandSpan.textContent = tpl.name.toLowerCase();

    // Populate studio switcher select
    const sel = document.getElementById("studio-template-select");
    if (sel) {
      sel.innerHTML = "";
      templates.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.href || `invite.html?template=${encodeURIComponent(item.id)}`;
        opt.textContent = item.name;
        if (item.id === tpl.id) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", () => {
        window.location.href = sel.value;
      });
    }

    // Mobile frame toggle
    const frameToggle = document.getElementById("studio-frame-toggle");
    frameToggle?.addEventListener("click", () => {
      const active = document.body.classList.toggle("preview-mobile");
      frameToggle.classList.toggle("is-active", active);
      frameToggle.setAttribute("aria-pressed", String(active));
      frameToggle.textContent = active ? "Full View" : "Mobile View";
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyThemeDom);
  } else {
    applyThemeDom();
  }
})();
