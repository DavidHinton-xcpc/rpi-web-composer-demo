/* Shared theme + tiny helpers for the rpi-web composer redesign demo.
   Tokens are copied verbatim from packages/rpi-web/frontend/src/styles.css. */
(function () {
  var root = document.documentElement;
  var key = "rpi-composer-demo-theme";
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  function apply(t) {
    var dark = t === "dark" || (t === "system" && mq.matches);
    root.setAttribute("data-theme", dark ? "dark" : "light");
    document.querySelectorAll(".theme-mode button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.t === t));
    });
    try { localStorage.setItem(key, t); } catch (e) {}
  }
  var saved = "system";
  try { saved = localStorage.getItem(key) || "system"; } catch (e) {}
  apply(saved);
  document.querySelectorAll(".theme-mode button").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.dataset.t); });
  });
  mq.addEventListener("change", function () {
    var t = "system";
    try { t = localStorage.getItem(key) || "system"; } catch (e) {}
    if (t === "system") apply("system");
  });
})();
