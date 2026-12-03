// Dog Due site, Home only. Try it: the 8:10 pm moment. Log pee clears the alert and resets the other three surfaces.
(() => {
  const stage = document.getElementById("stage");
  const alertBox = document.getElementById("alert");
  const log = stage.querySelector('[data-try="log-pee"]');
  const again = document.getElementById("again");
  const tap = document.getElementById("tap");
  const alertLabel = document.getElementById("alert-label");
  const status = document.getElementById("try-status");
  const surfaces = [...stage.querySelectorAll("[data-surface]")]; // lock, medium, watch: reset in this order
  const first = Object.fromEntries(surfaces.map(s => [s.dataset.surface, s.innerHTML]));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pose = "assets/img/pose-02-relaxed.webp";
  const pills = '<div class="dd-pills"><span class="dd-pill dd-pill--main">Potty</span><span class="dd-pill">Food</span><span class="dd-pill">Walk</span></div>';
  const plenty = {
    lock: '<div class="dd dd-lock"><div class="dd-name">Mignon</div><div class="dd-label">Pee window in</div><div class="dd-big">2 h 40 min</div><div class="dd-detail">10:50 to 11:20 pm</div></div>',
    medium: `<div class="dd dd-medium"><div class="dd-name">Mignon</div><div class="dd-label">Pee window in</div><div class="dd-big">2 h 40 min</div><div class="dd-detail">10:50 to 11:20 pm</div><img class="dd-pose" src="${pose}" alt="" width="200" height="200">${pills}</div>`,
    watch: `<div class="dd dd-watch"><div class="dd-watch-time">8:10</div><div class="dd-label">Mignon · Pee window in</div><div class="dd-ring" style="--left: 100%;"><span><img src="${pose}" alt="" width="200" height="200"></span></div><div class="dd-big">2 h 40 min</div><div class="dd-detail">10:50 to 11:20 pm</div>${pills}</div>`
  };

  // With no JavaScript the row is plain text; here it becomes the control, with its hint.
  log.setAttribute("role", "button");
  log.tabIndex = 0;
  tap.hidden = false;
  // the hint's nudge starts once the stage is on screen
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { stage.classList.add("in-view"); io.disconnect(); } });
    io.observe(stage);
  } else stage.classList.add("in-view");

  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, still ? 0 : ms));
  const bounce = el => { if (still) return; el.classList.remove("bounce"); void el.offsetWidth; el.classList.add("bounce"); };

  function logPee() {
    if (alertBox.classList.contains("gone")) return;
    alertBox.classList.remove("back");
    alertBox.classList.add("gone");
    tap.hidden = true;
    log.tabIndex = -1;
    alertLabel.classList.add("off");
    later(() => { alertBox.style.visibility = "hidden"; }, 240);
    surfaces.forEach((s, i) => later(() => { s.innerHTML = plenty[s.dataset.surface]; bounce(s); }, 260 + i * 120));
    later(() => { status.textContent = "Logged. Pee window in 2 h 40 min, 10:50 to 11:20 pm."; }, 620);
    later(() => { again.hidden = false; again.focus({ preventScroll: true }); }, 620);
  }

  function startOver() {
    timers.forEach(clearTimeout); timers = [];
    again.hidden = true;
    status.textContent = "";
    surfaces.forEach(s => { s.innerHTML = first[s.dataset.surface]; s.classList.remove("bounce"); });
    alertBox.style.visibility = "";
    alertBox.classList.remove("gone");
    if (!still) { void alertBox.offsetWidth; alertBox.classList.add("back"); }
    tap.hidden = false;
    alertLabel.classList.remove("off");
    log.tabIndex = 0;
    log.focus({ preventScroll: true });
  }

  log.addEventListener("click", logPee);
  log.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); logPee(); } });
  again.addEventListener("click", startOver);
})();
