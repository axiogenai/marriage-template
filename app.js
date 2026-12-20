/**
 * Sanctuary Purple Wedding Invitation — Interactive Application
 */

import {
  WEDDING_DATA,
  GALLERY_PHOTOS,
  INITIAL_WISHES,
  WISH_RELATIONSHIPS,
  WISH_CATEGORIES,
  SUGGESTED_WISHES,
  MINI_GIFT_COLORS,
} from "./data.js";
import { SVG_ASSETS } from "./assets.js";

const STORAGE_WISHES = "sp_invite_wishes_v1";
const STORAGE_RSVP = "sp_invite_rsvp_v1";

/* ============================================================
   1. HYDRATE INLINE SVGs & COVER PARTICLES
   ============================================================ */
function hydrateSvgs() {
  document.querySelectorAll("[data-svg]").forEach((el) => {
    const key = el.getAttribute("data-svg");
    if (SVG_ASSETS[key]) {
      el.innerHTML = SVG_ASSETS[key];
    }
  });
}

function initCoverParticles() {
  const container = document.getElementById("cover-particles");
  if (!container) return;
  const glyphs = ["\u2727", "\u22C6", "\u00B7", "\u2022"];
  const count = 20;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "ambient-particle";
    span.textContent = glyphs[i % glyphs.length];
    span.style.setProperty("--p-left", `${(i * 19 + 7) % 98}%`);
    span.style.setProperty("--p-size", `${10 + (i % 4) * 4}px`);
    span.style.setProperty("--p-dur", `${9 + (i % 6) * 2.1}s`);
    span.style.setProperty("--p-delay", `${-(i * 0.85)}s`);
    span.style.setProperty("--p-sway", `${(i % 2 === 0 ? 1 : -1) * (20 + (i % 5) * 10)}px`);
    frag.appendChild(span);
  }
  container.appendChild(frag);
}

/* ============================================================
   2. GENTLE AMBIENT HARP AUDIO ENGINE (OFFLINE WEB AUDIO API)
   ============================================================ */
class AmbientMusicPlayer {
  constructor(btnEl) {
    this.btn = btnEl;
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.step = 0;
    // Soft romantic arpeggio chords in F major / D minor (frequencies in Hz)
    this.chords = [
      [174.61, 220.0, 261.63, 349.23], // F
      [146.83, 220.0, 261.63, 329.63], // Dm7
      [196.0, 233.08, 293.66, 349.23], // Gm7
      [130.81, 196.0, 261.63, 329.63], // C
    ];
    this.btn?.addEventListener("click", () => this.toggle());
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playNote(freq, startOffset = 0, duration = 2.6, gainLevel = 0.045) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc2.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  tick() {
    if (!this.isPlaying) return;
    const chord = this.chords[this.step % this.chords.length];
    chord.forEach((f, idx) => {
      this.playNote(f, idx * 0.42, 3.2, idx === 0 ? 0.05 : 0.032);
    });
    this.step++;
  }

  start() {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.isPlaying = true;
    this.updateUI();
    this.tick();
    this.timer = setInterval(() => this.tick(), 2600);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.updateUI();
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
  }

  updateUI() {
    if (!this.btn) return;
    this.btn.classList.toggle("is-playing", this.isPlaying);
    this.btn.setAttribute("aria-pressed", String(this.isPlaying));
    this.btn.setAttribute("aria-label", this.isPlaying ? "Pause music" : "Play music");
  }
}

/* ============================================================
   3. COVER GATE & SCROLL REVEAL
   ============================================================ */
function initCoverGate(music) {
  const cover = document.getElementById("cover-gate");
  const main = document.getElementById("invitation-shell");
  const openBtn = document.getElementById("open-invite-btn");
  const replayBtn = document.getElementById("replay-cover-btn");

  const openInvitation = () => {
    cover.classList.add("is-opening");
    main.hidden = false;
    window.scrollTo({ top: 0, behavior: "auto" });
    music.start();
    setTimeout(() => {
      cover.hidden = true;
      initScrollReveal();
    }, 620);
  };

  openBtn?.addEventListener("click", openInvitation);
  replayBtn?.addEventListener("click", () => {
    cover.hidden = false;
    cover.classList.remove("is-opening");
    window.scrollTo({ top: 0, behavior: "auto" });
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  items.forEach((el) => obs.observe(el));
}

/* ============================================================
   4. COUNTDOWN TIMER & MINI CALENDAR + .ICS
   ============================================================ */
function initCountdown() {
  const target = new Date(WEDDING_DATA.targetISO).getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  const update = () => {
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    if (daysEl) daysEl.textContent = String(days);
    if (hoursEl) hoursEl.textContent = String(hours);
    if (minsEl) minsEl.textContent = String(mins);
    if (secsEl) secsEl.textContent = String(secs);
  };
  update();
  setInterval(update, 1000);
}

function renderCalendar() {
  const grid = document.getElementById("cal-grid");
  if (!grid) return;
  const year = WEDDING_DATA.year;
  const month = WEDDING_DATA.monthIndex; // 10 = Nov
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun..6=Sat
  const offset = (firstDay + 6) % 7; // Monday-first offset
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const frag = document.createDocumentFragment();
  for (let i = 0; i < offset; i++) {
    const empty = document.createElement("span");
    empty.className = "cal-cell";
    frag.appendChild(empty);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("span");
    cell.className = "cal-cell";
    if (d === WEDDING_DATA.dayNumber) {
      cell.classList.add("is-wedding");
      cell.innerHTML = `<span class="cal-heart-bg">${SVG_ASSETS.calendarHeart}</span><span class="cal-day-num">${d}</span>`;
      cell.setAttribute("aria-label", `Wedding day: November ${d}, ${year}`);
    } else {
      cell.textContent = String(d);
    }
    frag.appendChild(cell);
  }
  grid.appendChild(frag);
}

function initIcsDownload() {
  const btn = document.getElementById("download-ics-btn");
  btn?.addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Sanctuary Purple//Wedding Invitation//EN",
      "BEGIN:VEVENT",
      "UID:ankit-ananya-2027@sanctuarypurple",
      "DTSTAMP:20261220T000000Z",
      "DTSTART:20271111T130000Z",
      "DTEND:20271111T183000Z",
      `SUMMARY:${WEDDING_DATA.groomFull} & ${WEDDING_DATA.brideFull}'s Wedding`,
      `LOCATION:${WEDDING_DATA.venueQuery}`,
      "DESCRIPTION:Wedding Ceremony and Reception at Trident Udaipur.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ankit-and-ananya-wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
}

/* ============================================================
   5. 3D COVERFLOW PHOTO GALLERY & FULLSCREEN LIGHTBOX
   ============================================================ */
function initGallery() {
  const track = document.getElementById("coverflow-track");
  const viewport = document.getElementById("coverflow-viewport");
  const prevBtn = document.getElementById("cf-prev");
  const nextBtn = document.getElementById("cf-next");
  const counterEl = document.getElementById("cf-counter");
  if (!track || !viewport) return;

  const total = GALLERY_PHOTOS.length;
  let active = 0;

  const slides = GALLERY_PHOTOS.map((photo, idx) => {
    const slide = document.createElement("div");
    slide.className = "cf-slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-label", `${idx + 1} of ${total}: ${photo.alt}`);

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.alt;
    img.loading = idx < 5 || idx > total - 3 ? "eager" : "lazy";
    img.onerror = () => {
      slide.innerHTML = `<div class="cf-fallback" style="background:linear-gradient(145deg, ${photo.tone}, #3d2445)"><span class="cf-fallback-mono">A &amp; A</span><span class="cf-fallback-cap">${photo.alt}</span></div>`;
    };
    slide.appendChild(img);

    slide.addEventListener("click", () => {
      if (idx === active) {
        openLightbox(active);
      } else {
        active = idx;
        layout();
      }
    });

    track.appendChild(slide);
    return slide;
  });

  function circularDelta(i) {
    let d = i - active;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  }

  function layout() {
    const isDesktop = window.innerWidth >= 768;
    const stepX = isDesktop ? 168 : 112;
    slides.forEach((slide, i) => {
      const d = circularDelta(i);
      const absD = Math.abs(d);
      if (absD > 3) {
        slide.style.opacity = "0";
        slide.style.pointerEvents = "none";
        slide.style.zIndex = "0";
        slide.style.transform = `translate(-50%, -50%) translateX(${d * stepX}px) translateZ(-360px) scale(0.55)`;
        slide.classList.remove("is-active");
        return;
      }
      const x = d * stepX * (absD === 1 ? 1 : 0.88);
      const z = -absD * (isDesktop ? 130 : 95);
      const rotY = d === 0 ? 0 : d > 0 ? Math.min(-28 - (absD - 1) * 14, -18) : Math.max(28 + (absD - 1) * 14, 18);
      const scale = d === 0 ? 1 : Math.max(0.68, 1 - absD * 0.14);
      const opacity = d === 0 ? 1 : Math.max(0.28, 1 - absD * 0.28);

      slide.style.transform = `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) rotateY(${rotY}deg) scale(${scale})`;
      slide.style.opacity = String(opacity);
      slide.style.zIndex = String(10 - absD);
      slide.style.pointerEvents = "auto";
      slide.classList.toggle("is-active", d === 0);
    });
    if (counterEl) {
      counterEl.textContent = `${active + 1} / ${total}`;
    }
  }

  const go = (dir) => {
    active = (active + dir + total) % total;
    layout();
  };

  prevBtn?.addEventListener("click", () => go(-1));
  nextBtn?.addEventListener("click", () => go(1));

  // Touch swipe support
  let startX = 0;
  let swiping = false;
  viewport.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    swiping = true;
  });
  viewport.addEventListener("pointerup", (e) => {
    if (!swiping) return;
    swiping = false;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) {
      go(dx < 0 ? 1 : -1);
    }
  });

  window.addEventListener("resize", layout);
  layout();

  // Lightbox
  const lb = document.getElementById("lightbox-modal");
  const lbImg = document.getElementById("lightbox-img");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbClose = document.getElementById("lb-close");
  const lbZoomIn = document.getElementById("lb-zoom-in");
  const lbZoomOut = document.getElementById("lb-zoom-out");

  let lbIndex = 0;
  let lbZoom = 1;

  function updateLightbox() {
    const p = GALLERY_PHOTOS[lbIndex];
    if (!p) return;
    lbImg.src = p.src;
    lbImg.alt = p.alt;
    lbCaption.textContent = p.alt;
    lbCounter.textContent = `${lbIndex + 1} / ${total}`;
    lbZoom = 1;
    lbImg.style.transform = "scale(1)";
  }

  function openLightbox(idx) {
    lbIndex = idx;
    updateLightbox();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = "";
    active = lbIndex;
    layout();
  }

  lbClose?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + total) % total;
    updateLightbox();
  });
  lbNext?.addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % total;
    updateLightbox();
  });
  lbZoomIn?.addEventListener("click", () => {
    lbZoom = Math.min(2.6, +(lbZoom + 0.35).toFixed(2));
    lbImg.style.transform = `scale(${lbZoom})`;
  });
  lbZoomOut?.addEventListener("click", () => {
    lbZoom = Math.max(1, +(lbZoom - 0.35).toFixed(2));
    lbImg.style.transform = `scale(${lbZoom})`;
  });
  lb?.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lbPrev?.click();
    if (e.key === "ArrowRight") lbNext?.click();
  });
}

/* ============================================================
   6. WEDDING DAY SCHEDULE TIMELINE
   ============================================================ */
function renderSchedule() {
  const container = document.getElementById("schedule-timeline");
  if (!container) return;
  const motifMap = {
    candle: SVG_ASSETS.candle,
    ink: SVG_ASSETS.inkwell,
    picture: SVG_ASSETS.pictureFrames,
  };
  const frag = document.createDocumentFragment();
  WEDDING_DATA.schedule.forEach((item) => {
    const row = document.createElement("div");
    row.className = "tl-row";
    const motifHtml = item.motif && motifMap[item.motif]
      ? `<span class="tl-motif" aria-hidden="true">${motifMap[item.motif]}</span>`
      : "";
    row.innerHTML = `
      <div class="tl-time-col">
        ${motifHtml}
        <span class="tl-time">${item.time}</span>
      </div>
      <div class="tl-axis" aria-hidden="true"><span class="tl-dot"></span></div>
      <div class="tl-label-col">
        <span class="tl-label">${item.label}</span>
      </div>`;
    frag.appendChild(row);
  });
  container.appendChild(frag);
}

/* ============================================================
   7. GUESTBOOK & SUGGESTED WISHES MODAL
   ============================================================ */
function loadWishes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_WISHES) || "[]");
    if (Array.isArray(saved) && saved.length) {
      return [...saved, ...INITIAL_WISHES];
    }
  } catch {
    // ignore storage errors
  }
  return [...INITIAL_WISHES];
}

function saveUserWish(wish) {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_WISHES) || "[]");
    existing.unshift(wish);
    localStorage.setItem(STORAGE_WISHES, JSON.stringify(existing.slice(0, 50)));
  } catch {
    // ignore storage errors
  }
}

function initGuestbook() {
  const form = document.getElementById("guestbook-form");
  const nameInput = document.getElementById("wish-name");
  const msgInput = document.getElementById("wish-message");
  const feedback = document.getElementById("gb-feedback");
  const listEl = document.getElementById("wishes-list");

  const wishes = loadWishes();

  function renderWishes() {
    if (!listEl) return;
    listEl.innerHTML = "";
    const frag = document.createDocumentFragment();
    wishes.forEach((w) => {
      const card = document.createElement("article");
      card.className = "wish-card";
      const head = document.createElement("div");
      head.className = "wish-card-head";
      const author = document.createElement("p");
      author.className = "wish-author";
      author.textContent = w.name;
      const time = document.createElement("p");
      time.className = "wish-time";
      time.textContent = w.timestamp;
      const body = document.createElement("p");
      body.className = "wish-body";
      body.textContent = w.message;
      head.append(author, time);
      card.append(head, body);
      frag.appendChild(card);
    });
    listEl.appendChild(frag);
  }

  renderWishes();

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const message = msgInput.value.trim();
    if (!name || !message) {
      feedback.textContent = "Please enter both your name and wishes.";
      return;
    }
    const newWish = {
      id: `u-${Date.now()}`,
      name,
      timestamp: new Date().toLocaleString("en-US"),
      message,
    };
    wishes.unshift(newWish);
    saveUserWish(newWish);
    renderWishes();
    nameInput.value = "";
    msgInput.value = "";
    feedback.textContent = "Thank you! Your wish has been added.";
    setTimeout(() => {
      if (feedback.textContent.includes("added")) feedback.textContent = "";
    }, 3500);
  });

  // Suggested Wishes Modal
  const openBtn = document.getElementById("open-suggested-wishes-btn");
  const modal = document.getElementById("wishes-modal");
  const relSelect = document.getElementById("wish-rel-select");
  const chipRow = document.getElementById("wish-chip-row");
  const sugList = document.getElementById("suggested-list");
  const showMoreBtn = document.getElementById("show-more-wishes-btn");

  let selectedCat = "all";
  let showAllCats = false;
  let visibleCount = 10;

  WISH_RELATIONSHIPS.forEach((r) => {
    const opt = document.createElement("option");
    opt.value = r.value;
    opt.textContent = r.label;
    relSelect?.appendChild(opt);
  });

  function renderChips() {
    if (!chipRow) return;
    chipRow.innerHTML = "";
    const cats = showAllCats ? WISH_CATEGORIES : WISH_CATEGORIES.filter((c) => c.primary);
    cats.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `wish-chip${selectedCat === c.id ? " is-active" : ""}`;
      btn.textContent = c.label;
      btn.addEventListener("click", () => {
        selectedCat = c.id;
        visibleCount = 10;
        renderChips();
        renderSuggested();
      });
      chipRow.appendChild(btn);
    });
    if (!showAllCats) {
      const extraCount = WISH_CATEGORIES.filter((c) => !c.primary).length;
      const more = document.createElement("button");
      more.type = "button";
      more.className = "wish-chip";
      more.textContent = `+${extraCount}`;
      more.addEventListener("click", () => {
        showAllCats = true;
        renderChips();
      });
      chipRow.appendChild(more);
    }
  }

  function renderSuggested() {
    if (!sugList) return;
    const rel = relSelect?.value || "friend";
    let filtered = SUGGESTED_WISHES.filter((w) => {
      const catOk = selectedCat === "all" || w.cat === selectedCat;
      return catOk;
    });
    // Sort relationship matches first
    filtered.sort((a, b) => Number(b.rel.includes(rel)) - Number(a.rel.includes(rel)));

    sugList.innerHTML = "";
    filtered.slice(0, visibleCount).forEach((w) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "suggested-item";
      btn.textContent = w.text;
      btn.addEventListener("click", () => {
        if (msgInput) {
          msgInput.value = w.text;
          msgInput.focus();
        }
        closeModal("wishes-modal");
      });
      sugList.appendChild(btn);
    });

    if (showMoreBtn) {
      showMoreBtn.hidden = filtered.length <= visibleCount;
    }
  }

  openBtn?.addEventListener("click", () => {
    renderChips();
    renderSuggested();
    openModal("wishes-modal");
  });
  relSelect?.addEventListener("change", renderSuggested);
  showMoreBtn?.addEventListener("click", () => {
    visibleCount += 10;
    renderSuggested();
  });
}

/* ============================================================
   8. RSVP MODAL
   ============================================================ */
function initRsvpModal() {
  const openBtn = document.getElementById("open-rsvp-btn");
  const savedNote = document.getElementById("rsvp-saved-note");
  const form = document.getElementById("rsvp-form");
  const nameInput = document.getElementById("rsvp-name");
  const cardYes = document.getElementById("rsvp-card-yes");
  const cardNo = document.getElementById("rsvp-card-no");
  const conditional = document.getElementById("rsvp-conditional");
  const minusBtn = document.getElementById("guest-minus");
  const plusBtn = document.getElementById("guest-plus");
  const countEl = document.getElementById("guest-count");
  const noteInput = document.getElementById("rsvp-note");
  const submitBtn = document.getElementById("rsvp-submit-btn");
  const successBox = document.getElementById("rsvp-success");
  const successDetail = document.getElementById("rsvp-success-detail");

  let attending = "";
  let guests = 1;

  function loadSavedRsvp() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_RSVP) || "null");
      if (saved && savedNote) {
        savedNote.hidden = false;
        savedNote.textContent =
          saved.attending === "yes"
            ? `RSVP received for ${saved.name} (${saved.guests} guest${saved.guests > 1 ? "s" : ""}).`
            : `RSVP received for ${saved.name} (unable to attend).`;
      }
    } catch {
      // ignore
    }
  }

  function validate() {
    const ok = Boolean(nameInput.value.trim()) && (attending === "yes" || attending === "no");
    submitBtn.disabled = !ok;
  }

  function syncRadios() {
    cardYes.classList.toggle("is-yes", attending === "yes");
    cardNo.classList.toggle("is-no", attending === "no");
    conditional.hidden = attending !== "yes";
    validate();
  }

  form.querySelectorAll('input[name="attending"]').forEach((r) => {
    r.addEventListener("change", () => {
      attending = r.value;
      syncRadios();
    });
  });
  nameInput.addEventListener("input", validate);

  minusBtn?.addEventListener("click", () => {
    guests = Math.max(1, guests - 1);
    countEl.textContent = String(guests);
  });
  plusBtn?.addEventListener("click", () => {
    guests = Math.min(15, guests + 1);
    countEl.textContent = String(guests);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const record = {
      name: nameInput.value.trim(),
      attending,
      guests: attending === "yes" ? guests : 0,
      note: noteInput.value.trim(),
      submittedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_RSVP, JSON.stringify(record));
    } catch {
      // ignore
    }
    form.hidden = true;
    successBox.hidden = false;
    successDetail.textContent =
      attending === "yes"
        ? `We look forward to celebrating with you, ${record.name} (${record.guests} guest${record.guests > 1 ? "s" : ""}).`
        : `We will miss you dearly, ${record.name}. Thank you for letting us know.`;
    loadSavedRsvp();
  });

  openBtn?.addEventListener("click", () => {
    form.hidden = false;
    successBox.hidden = true;
    openModal("rsvp-modal");
  });

  loadSavedRsvp();
}

/* ============================================================
   9. GIFT BOX INTERACTION & MODAL
   ============================================================ */
function initGiftBox() {
  const stage = document.getElementById("open-giftbox-btn");
  const orbit = document.getElementById("giftbox-orbit");
  const mainWrap = document.getElementById("giftbox-main-wrap");

  if (orbit) {
    MINI_GIFT_COLORS.forEach((c, idx) => {
      const el = document.createElement("span");
      el.className = "mini-gift";
      el.innerHTML = SVG_ASSETS.miniGiftBox(c.wrap, c.ribbon);
      el.style.left = `${18 + idx * 11}%`;
      el.style.top = `${52 + (idx % 3) * 8}%`;
      el.style.setProperty("--mg-dur", `${3.8 + (idx % 4) * 0.65}s`);
      el.style.setProperty("--mg-delay", `${-(idx * 0.7)}s`);
      el.style.setProperty("--mg-x", `${(idx % 2 === 0 ? -1 : 1) * (12 + (idx % 3) * 14)}px`);
      orbit.appendChild(el);
    });
  }

  stage?.addEventListener("click", () => {
    mainWrap.classList.remove("is-pop");
    // force reflow to replay pop animation
    void mainWrap.offsetWidth;
    mainWrap.classList.add("is-pop");
    setTimeout(() => openModal("giftbox-modal"), 200);
  });
}

/* ============================================================
   10. MODAL HELPERS
   ============================================================ */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

function initModalClosers() {
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(btn.getAttribute("data-close-modal"));
    });
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".modal-backdrop").forEach((m) => {
      if (!m.hidden) closeModal(m.id);
    });
  });
}

/* ============================================================
   BOOTSTRAP
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  if (window.SP_ACTIVE_TEMPLATE && window.SP_ACTIVE_TEMPLATE.wedding) {
    Object.assign(WEDDING_DATA, window.SP_ACTIVE_TEMPLATE.wedding);
  }
  hydrateSvgs();
  initCoverParticles();
  const music = new AmbientMusicPlayer(document.getElementById("music-toggle-btn"));
  initCoverGate(music);
  initCountdown();
  renderCalendar();
  initIcsDownload();
  initGallery();
  renderSchedule();
  initGuestbook();
  initRsvpModal();
  initGiftBox();
  initModalClosers();
});
