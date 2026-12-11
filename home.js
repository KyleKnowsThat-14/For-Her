// Same casual gate: if not unlocked, go back to the lock screen.
if (sessionStorage.getItem("memoriesUnlocked") !== "yes") location.replace("index.html");
document.getElementById("lockButton").addEventListener("click", () => {
  sessionStorage.removeItem("memoriesUnlocked");
  location.href = "index.html";
});

// ===== "Open the bouquet": starry night + blooming flowers =====
(function () {
  const openBtn = document.getElementById("openBouquet");
  const scene = document.getElementById("bloomScene");
  if (!openBtn || !scene) return;
  const stars = document.getElementById("bloomStars");
  const garden = document.getElementById("bloomGarden");
  const closeBtn = document.getElementById("bloomClose");
  const bouquetImg = document.getElementById("bloomBouquet");
  bouquetImg.addEventListener("error", () => scene.classList.add("no-bouquet"));

  // EDIT: x = left position (%), h = stem height (% of garden), hue = colour, sc = bloom size
  const FLOWERS = [
    { x: 8,  h: 42, hue: 285, sc: .8 },  { x: 20, h: 62, hue: 320, sc: 1.05 },
    { x: 33, h: 48, hue: 265, sc: .95 }, { x: 46, h: 76, hue: 300, sc: 1.25 },
    { x: 59, h: 52, hue: 340, sc: 1 },   { x: 72, h: 64, hue: 275, sc: 1.1 },
    { x: 84, h: 44, hue: 310, sc: .85 }, { x: 93, h: 56, hue: 255, sc: .8 }
  ];

  function build() {
    stars.innerHTML = ""; garden.innerHTML = "";
    for (let i = 0; i < 90; i++) {
      const s = document.createElement("span");
      const size = Math.random() * 2.2 + 0.8;
      s.className = "bloom-star";
      s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*85}%;width:${size}px;height:${size}px;--d:${2+Math.random()*4}s;--dl:${Math.random()*4}s`;
      stars.appendChild(s);
    }
    FLOWERS.forEach((f, i) => {
      const el = document.createElement("div");
      el.className = "bloom-flower";
      el.style.cssText = `--x:${f.x}%;--h:${f.h}%;--hue:${f.hue};--sc:${f.sc};--delay:${(0.4 + i * 0.35).toFixed(2)}s`;
      let petals = "";
      for (let p = 0; p < 9; p++) petals += `<i style="--r:${p * 40}deg"></i>`;
      el.innerHTML = `<div class="bloom-stem"></div><div class="bloom-head">${petals}<b></b></div>`;
      garden.appendChild(el);
    });
  }

  function open() {
    build();
    scene.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => scene.classList.add("open"));
    closeBtn.focus({ preventScroll: true });
  }
  function close() {
    scene.classList.remove("open");
    scene.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    openBtn.focus({ preventScroll: true });
  }

  openBtn.addEventListener("click", e => { e.preventDefault(); open(); });
  closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && scene.classList.contains("open")) close(); });
})();
