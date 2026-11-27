// Cat mascot. For now the cat only has its sleeping pose (breathing is done in CSS).
// Clicking or pressing Enter/Space on it floats a small heart.
// Waking up and wandering needs extra sprites (wake, walk, sit, jump); see website-handoff.md section 6.
export function initCat() {
  const cat = document.getElementById("cat");
  const bubble = document.getElementById("cat-bubble");
  if (!cat || !bubble) return;
  let timer;
  const react = () => {
    bubble.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => bubble.classList.remove("show"), 1400);
  };
  cat.addEventListener("click", react);
  cat.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); react(); }
  });
}
