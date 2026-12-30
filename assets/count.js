/* Counts a visit in GoatCounter (antoine-savelli.goatcounter.com), with no cookies. The only script on most pages; see rows.js.
   To leave your own visits out, open antoine-savelli.com/#skip-me once in each browser you use. */
(() => {
  let skip = false;
  try {
    if (location.hash === "#skip-me") {
      localStorage.setItem("skip-me", "1");
      alert("Visits from this browser are no longer counted.");
    }
    skip = localStorage.getItem("skip-me");
  } catch { /* storage is blocked, so there is no flag: count the visit */ }
  if (skip || location.hostname !== "antoine-savelli.com") return;

  const page = document.querySelector("link[rel=canonical]")?.href ?? location.href;
  const count = () => navigator.sendBeacon("https://antoine-savelli.goatcounter.com/count?" + new URLSearchParams({
    p: new URL(page).pathname,
    t: document.title,
    r: document.referrer,
    q: location.search,
    s: screen.width,
    b: navigator.webdriver ? 153 : 0, // GoatCounter's code for an automated browser
    rnd: Math.random(), // stops a cached answer
  }));
  if (document.visibilityState === "visible") count();
  else document.addEventListener("visibilitychange", count, { once: true });
})();
