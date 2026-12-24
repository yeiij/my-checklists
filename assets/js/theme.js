"use strict";

// Dark is the default. Keep appearance separate from checklist progress.
(() => {
  const key = "my-checklists:theme";
  const options = ["dark", "light", "system"];
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let preference = "dark";
  try {
    const stored = window.localStorage.getItem(key);
    if (options.includes(stored)) preference = stored;
  } catch { /* The theme still works if storage is unavailable. */ }

  function applyTheme() {
    const actual = preference === "system" ? (media.matches ? "dark" : "light") : preference;
    document.documentElement.dataset.theme = actual;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", actual === "dark" ? "#10151c" : "#f8fafc");
  }
  applyTheme();
  media.addEventListener("change", () => { if (preference === "system") applyTheme(); });

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("theme-select");
    if (!select) return;
    select.value = preference;
    select.hidden = false;
    select.addEventListener("change", () => {
      if (!options.includes(select.value)) return;
      preference = select.value;
      applyTheme();
      try { window.localStorage.setItem(key, preference); } catch { /* Optional persistence. */ }
    });
  });
})();
