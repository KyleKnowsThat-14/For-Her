// Loading screen: shows a heart until the page (and the video, if any) is ready.
(function () {
  const MIN_MS = 1500;   // show at least this long (change if you like)
  const MAX_MS = 8000;   // never wait longer than this
  const start = Date.now();
  const el = document.createElement("div");
  el.className = "page-loader";
  el.setAttribute("role", "status");
  el.innerHTML = '<div><div class="loader-heart" aria-hidden="true">♡</div>' +
    '<p class="loader-text">Loading our memories…</p><div class="loader-bar"><span></span></div></div>';
  document.body.prepend(el);

  let done = false;
  function finish() {
    if (done) return; done = true;
    setTimeout(() => { el.classList.add("hide"); setTimeout(() => el.remove(), 800); },
      Math.max(0, MIN_MS - (Date.now() - start)));
  }
  const video = document.querySelector("video");
  const ready = [new Promise(r => window.addEventListener("load", r))];
  if (video && video.readyState < 3) ready.push(new Promise(r => video.addEventListener("canplay", r, { once: true })));
  Promise.all(ready).then(finish);
  setTimeout(finish, MAX_MS);
})();
