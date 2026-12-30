// UI Helper Script

// Keep tab aria-selected in sync with virtualcam.js tab switching
document.querySelectorAll(".radioitem[role='tab']").forEach((tab) => {
  tab.addEventListener("click", function () {
    document.querySelectorAll(".radioitem[role='tab']").forEach((t) => {
      t.setAttribute("aria-selected", t === tab ? "true" : "false");
    });
  });
});

// Theme toggle (light/dark). Initial theme is set synchronously in
// popup.html's <head> via localStorage to avoid a flash on open.
document.getElementById("themeToggle").addEventListener("click", function () {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("nori-theme", next);
});

// Rate-us banner: dismissing it (X or clicking through) snoozes it for a
// week, rather than hiding it for good.
(function () {
  const banner = document.getElementById("rateBanner");
  const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
  const dismissedAt = parseInt(localStorage.getItem("nori-rate-dismissed"), 10);
  if (dismissedAt && Date.now() - dismissedAt < WEEK_MS) {
    banner.classList.add("hidden");
    return;
  }
  function dismiss() {
    banner.classList.add("hidden");
    localStorage.setItem("nori-rate-dismissed", Date.now());
  }
  document.getElementById("rateBannerClose").addEventListener("click", dismiss);
  document.getElementById("rateBannerLink").addEventListener("click", dismiss);
})();

const STORE_URL = "https://chromewebstore.google.com/detail/infinityvcam/kckmcaholkgphbbjcijcghjgciagndab";

document.getElementById("share").addEventListener("click", async function () {
  try {
    await navigator.clipboard.writeText(STORE_URL);
    notif("success", "Link copied to clipboard!");
  } catch (e) {
    notif("alert", "Could not copy link to clipboard.");
  }
});

document.getElementById("popout").addEventListener("click", function () {
  chrome.windows.create({
    url: chrome.runtime.getURL("popup.html?standalone=1"),
    type: "popup",
    width: 482,
    height: 700
  });
});

var notifs = [];
const notifcont = document.getElementById("notification");

function updateNotifsUI() {
  var ns = "";
  notifs.forEach((elem) => {
    const isAlert = elem.type === "alert";
    const icon = isAlert ? "error" : "check_circle";
    const cls = isAlert ? "notif-alert" : "notif-success";
    ns += `<div class="notifications ${cls}">
        <span class="material-symbols-outlined notif-icon">${icon}</span>
        <span>${elem.text}</span>
      </div>`;
  });
  notifcont.innerHTML = ns;
}

function notif(type, text) {
  var id = Date.now();

  notifs.push({ id, type, text });
  updateNotifsUI();

  setTimeout(() => {
    notifs = notifs.filter(n => n.id !== id);
    updateNotifsUI();
  }, 3000);
}
