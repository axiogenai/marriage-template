(function () {
  // Curtain Opening
  const curtain = document.getElementById("cm-curtain");
  const openBtn = document.getElementById("cm-open-btn");
  openBtn?.addEventListener("click", () => {
    curtain.classList.add("is-open");
    setTimeout(() => curtain.classList.add("is-done"), 950);
  });

  // Countdown to Dec 4, 2027 19:00 IST
  const target = new Date("2027-12-04T19:00:00+05:30").getTime();
  const dEl = document.getElementById("cm-days");
  const hEl = document.getElementById("cm-hours");
  const mEl = document.getElementById("cm-mins");
  const sEl = document.getElementById("cm-secs");
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    const pad = (n) => String(n).padStart(2, "0");
    if (dEl) dEl.textContent = String(Math.floor(diff / 86400000));
    if (hEl) hEl.textContent = pad(Math.floor((diff / 3600000) % 24));
    if (mEl) mEl.textContent = pad(Math.floor((diff / 60000) % 60));
    if (sEl) sEl.textContent = pad(Math.floor((diff / 1000) % 60));
  };
  tick();
  setInterval(tick, 1000);

  // Multi-Day Itinerary Tabs
  const DAYS = {
    day1: [
      { time: "12:00 PM", title: "Mehendi Courtyard", desc: "Hand-painted henna, marigolds, and afternoon acoustic folk melodies." },
      { time: "04:00 PM", title: "Welcome High Tea", desc: "Warm hospitality, spiced chai, and family introductions beneath the arches." },
    ],
    day2: [
      { time: "10:00 AM", title: "Haldi Utsav", desc: "Turmeric blessings, yellow silks, and celebratory dhol rhythms." },
      { time: "07:30 PM", title: "Sangeet Gala", desc: "Choreographed family performances, live band, and royal cocktail evening." },
    ],
    day3: [
      { time: "06:30 PM", title: "Royal Baraat", desc: "Grand procession arriving at the City Palace courtyard gates." },
      { time: "08:00 PM", title: "Varmala & Pheras", desc: "Sacred vows under the starlit mandap followed by the reception banquet." },
    ],
  };
  const evGrid = document.getElementById("cm-events-grid");
  const renderDay = (key) => {
    if (!evGrid) return;
    evGrid.innerHTML = (DAYS[key] || [])
      .map((e) => `<article class="cm-event-card"><span class="cm-ev-time">${e.time}</span><h3>${e.title}</h3><p>${e.desc}</p></article>`)
      .join("");
  };
  document.querySelectorAll(".cm-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cm-tab").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderDay(btn.getAttribute("data-day"));
    });
  });
  renderDay("day1");

  // Inline RSVP Persistence
  const form = document.getElementById("cm-rsvp-form");
  const fb = document.getElementById("cm-rsvp-feedback");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cm-rsvp-name").value.trim();
    if (!name) {
      fb.textContent = "Please enter your name to confirm.";
      return;
    }
    const guests = document.getElementById("cm-rsvp-guests").value || 1;
    const status = document.getElementById("cm-rsvp-status").value;
    try {
      localStorage.setItem("cm_rsvp_v1", JSON.stringify({ name, guests, status, ts: Date.now() }));
    } catch {}
    fb.textContent = `Thank you, ${name}. Your RSVP (${guests} guest${guests > 1 ? "s" : ""}) has been recorded.`;
    form.reset();
  });
})();
