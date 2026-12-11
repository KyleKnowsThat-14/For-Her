/*
  IMPORTANT:
  - This password gate is only casual privacy and can be bypassed.
  - The password digest below only hides the plain text from the source.
*/
const PASSWORD_SHA256 = "37a20cf6ad22f09b4c8820453e3e2f16053d78056aead692813affd07dae897e";

const lockScreen = document.getElementById("lockScreen");
const site = document.getElementById("site");
const unlockForm = document.getElementById("unlockForm");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");

unlockForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!crypto.subtle) {
    passwordError.textContent = "Password checking is unavailable. Open this site over HTTPS in a modern browser.";
    return;
  }
  const passwordBytes = new TextEncoder().encode(passwordInput.value);
  const digest = await crypto.subtle.digest("SHA-256", passwordBytes);
  const passwordHash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  if (passwordHash === PASSWORD_SHA256) {
    passwordError.textContent = "";
    lockScreen.classList.add("d-none");
    site.classList.remove("d-none");
    sessionStorage.setItem("memoriesUnlocked", "yes");
  } else {
    passwordError.textContent = "That password doesn't match. Try again ♡";
    passwordInput.select();
  }
});

function lockWebsite() {
  sessionStorage.removeItem("memoriesUnlocked");
  site.classList.add("d-none");
  lockScreen.classList.remove("d-none");
  passwordInput.value = "";
  passwordInput.focus();
}

if (sessionStorage.getItem("memoriesUnlocked") === "yes") {
  lockScreen.classList.add("d-none");
  site.classList.remove("d-none");
}

// Fade-in paragraphs of the letter as she scrolls.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); revealObserver.unobserve(e.target); } });
}, { threshold: 0.3 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

