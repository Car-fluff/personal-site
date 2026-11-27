import { initCat } from "./cat.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const safe = (fn) => { try { return fn(); } catch { return null; } };

/* ---------- Projects dropdown (hover handled by CSS; click/keyboard here) ---------- */
const menu = $("#projects-menu");
if (menu) {
  const btn = $("button", menu);
  const setOpen = (open) => { menu.dataset.open = String(open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => setOpen(menu.dataset.open !== "true"));
  document.addEventListener("click", (e) => { if (!menu.contains(e.target)) setOpen(false); });
  menu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { setOpen(false); btn.focus(); }
    if (e.key === "ArrowDown" && document.activeElement === btn) { e.preventDefault(); setOpen(true); $("a", menu)?.focus(); }
  });
  menu.addEventListener("focusout", (e) => { if (!menu.contains(e.relatedTarget)) setOpen(false); });
}

/* ---------- Work / Life toggle ---------- */
const toast = $("#toast");
let toastTimer;
const showToast = (msg) => {
  toast.textContent = msg; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
};
const setMode = (mode) => {
  $$(".mode-toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
  document.documentElement.dataset.mode = mode;
};
$$(".mode-toggle button").forEach((b) =>
  b.addEventListener("click", () => {
    if (b.dataset.mode === "life") {
      // Life (dark) mode isn't designed yet, so stay in Work mode and say so.
      showToast("Life mode is coming soon.");
      return;
    }
    setMode("work");
    safe(() => localStorage.setItem("mode", "work"));
  })
);
setMode("work");

/* ---------- Pause animations while the tab is hidden ---------- */
document.addEventListener("visibilitychange", () => {
  $("#stage").classList.toggle("paused", document.hidden);
});

initCat();
