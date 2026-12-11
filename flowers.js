// Keep the same casual password gate: go back to the lock screen if not unlocked.
if (sessionStorage.getItem("memoriesUnlocked") !== "yes") location.replace("index.html");

// ---- EDIT THESE ----
const BOUQUETS = [
  { icon: "💐", name: "Classic Bouquet", msg: "Flowers fade, but what I feel for you doesn't." },
  { icon: "🌹", name: "Red Roses", msg: "Still choosing you, every single day." },
  { icon: "🌷", name: "Tulips", msg: "You make ordinary days feel like spring." },
  { icon: "🌻", name: "Sunflowers", msg: "You're my sunshine, even on cloudy days." },
  { icon: "🌸", name: "Cherry Blossoms", msg: "Every moment with you is one I want to keep." },
  { icon: "🪻", name: "Lavender", msg: "With you, I feel at home." }
];
// Put your pictures in assets/photos/ and list them here.
const PHOTOS = [
  { src: "assets/photos/photo1.jpg", caption: "Our first memory" },
  { src: "assets/photos/photo2.jpg", caption: "Another favorite day" },
  { src: "assets/photos/photo3.jpg", caption: "Just us" },
  { src: "assets/photos/photo4.jpg", caption: "Adventures" },
  { src: "assets/photos/photo5.jpg", caption: "Laughing together" },
  { src: "assets/photos/photo6.jpg", caption: "Home is you" }
];
// --------------------

const bq = document.getElementById("bouquets");
const note = document.getElementById("bouquetNote");
BOUQUETS.forEach(b => {
  const el = document.createElement("button");
  el.className = "bouquet-card";
  el.innerHTML = `<div class="big" aria-hidden="true">${b.icon}</div><h3>${b.name}</h3>`;
  el.onclick = () => { note.textContent = b.msg; };
  bq.appendChild(el);
});

const grid = document.getElementById("photos");
const lb = document.getElementById("lightbox"), lbImg = document.getElementById("lbImg"),
      lbCap = document.getElementById("lbCap"), lbCount = document.getElementById("lbCount");
let cur = 0;
PHOTOS.forEach((p, i) => {
  const t = document.createElement("button");
  t.className = "photo-tile";
  t.setAttribute("aria-label", "Open " + p.caption);
  const img = new Image();
  img.src = p.src; img.alt = p.caption; img.loading = "lazy";
  img.onerror = () => { t.className = "photo-tile empty-photo"; t.textContent = "♡"; t.onclick = null; };
  t.appendChild(img);
  t.onclick = () => show(i);
  grid.appendChild(t);
});
function show(i) {
  cur = (i + PHOTOS.length) % PHOTOS.length;
  lbImg.src = PHOTOS[cur].src; lbImg.alt = PHOTOS[cur].caption;
  lbCap.textContent = PHOTOS[cur].caption;
  lbCount.textContent = `${cur + 1} / ${PHOTOS.length}`;
  lb.classList.remove("d-none");
}
const close = () => lb.classList.add("d-none");
document.getElementById("lbClose").onclick = close;
document.getElementById("lbPrev").onclick = () => show(cur - 1);
document.getElementById("lbNext").onclick = () => show(cur + 1);
lb.addEventListener("click", e => { if (e.target === lb) close(); });
document.addEventListener("keydown", e => {
  if (lb.classList.contains("d-none")) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});
