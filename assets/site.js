// Dog Due site: shared behaviour. Loaded with defer on every page.

// ---- the campaign: a valid ?ct= on any page replaces ct=site on every App Store badge, for the whole visit ----
(() => {
  const ok = v => typeof v === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(v);
  let ct = new URLSearchParams(location.search).get("ct");
  try {
    if (ok(ct)) sessionStorage.setItem("ct", ct);
    else ct = sessionStorage.getItem("ct");
  } catch (e) { /* storage blocked: this page still uses its own ct */ }
  if (!ok(ct)) return;
  document.querySelectorAll('a.badge[href^="https://apps.apple.com/"]').forEach(a => {
    const u = new URL(a.href);
    u.searchParams.set("ct", ct);
    a.href = u.href;
  });
})();

// ---- the Menu: native <details>; this adds Escape, click-outside, close-on-choose and a short close fade ----
(() => {
  const menu = document.getElementById("menu"), btn = menu.querySelector("summary");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const close = (refocus) => {
    if (!menu.open) return;
    if (refocus) btn.focus();
    if (still) { menu.open = false; return; }
    menu.classList.add("closing");
    setTimeout(() => { menu.open = false; menu.classList.remove("closing"); }, 120);
  };
  btn.addEventListener("click", e => { if (menu.open) { e.preventDefault(); close(false); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.open) close(true); });
  document.addEventListener("click", e => { if (menu.open && !menu.contains(e.target)) close(false); });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => close(false)));
})();

// ---- the one-badge rule (Home): the floating badge shows only while the hero's is out of view ----
(() => {
  // the image, not its padded link: the link's 12 px of clear space would leave a band with no badge in view
  const float = document.getElementById("float"), heroBadge = document.querySelector("#hero-badge img");
  if (!float || !heroBadge) return;
  const root = document.documentElement;
  float.hidden = false;
  const check = () => {
    const r = heroBadge.getBoundingClientRect();
    root.classList.toggle("badge-out", r.bottom <= 0 || r.top >= innerHeight);
  };
  // the scroll listener backs up the observer: jump scrolls can skip its callback
  if ("IntersectionObserver" in window) new IntersectionObserver(check).observe(heroBadge);
  addEventListener("scroll", check, { passive: true });
  addEventListener("resize", check);
  check();
})();
