"use strict";

const $ = id => document.getElementById(id);
const sidebar = $("sidebar");
const menuButton = $("menu-toggle");

menuButton?.addEventListener("click", () => {
  const open = sidebar.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
$("print")?.addEventListener("click", () => window.print());

// Build a recursive folder tree using the actual source paths from Jekyll.
// No category-specific code, JSON catalog, or custom Jekyll plugin is needed.
function newFolder(name = "") {
  return { name, folders: new Map(), pages: [] };
}

function buildTree(entries) {
  const root = newFolder();
  for (const entry of entries) {
    const parts = entry.path.split("/").filter(Boolean);
    if (parts[0] === "checklists") parts.shift();
    parts.pop(); // Filename
    let node = root;
    for (const folder of parts) {
      if (!node.folders.has(folder)) node.folders.set(folder, newFolder(folder));
      node = node.folders.get(folder);
    }
    node.pages.push(entry);
  }
  return root;
}

function sortedFolders(node) {
  return [...node.folders.values()].sort((a,b) => a.name.localeCompare(b.name));
}
function sortedPages(node) {
  return [...node.pages].sort((a,b) => a.order - b.order || a.title.localeCompare(b.title));
}
function isActive(node) {
  return node.pages.some(page=>page.active) || [...node.folders.values()].some(isActive);
}

function enhanceNavigation() {
  const trees = document.querySelectorAll("[data-tree]");
  for (const container of trees) {
    const home = container.dataset.tree === "home";
    const entries = [...container.querySelectorAll("a[data-path]")].map(link => ({
      path: link.dataset.path,
      title: link.dataset.title,
      order: Number.isFinite(Number(link.dataset.order)) ? Number(link.dataset.order) : 9999,
      active: link.getAttribute("aria-current") === "page",
      link
    }));
    if (!entries.length) continue;
    const root = buildTree(entries);
    function renderNode(node, level = 0) {
      const fragment = document.createDocumentFragment();
      for (const entry of sortedPages(node)) fragment.append(entry.link);
      for (const folder of sortedFolders(node)) {
        const group = document.createElement("details");
        group.className = "folder";
        group.open = home || level === 0 || isActive(folder);
        const summary = document.createElement("summary");
        summary.textContent = folder.name;
        const body = document.createElement("div");
        body.className = "folder-content";
        body.append(renderNode(folder, level + 1));
        group.append(summary, body);
        fragment.append(group);
      }
      return fragment;
    }
    container.replaceChildren(renderNode(root));
  }
}
enhanceNavigation();

function stepKeys(texts) {
  const occurrences = new Map();
  return texts.map(text => {
    const normalized = text.replace(/\s+/g, " ").trim();
    const count = (occurrences.get(normalized) || 0) + 1;
    occurrences.set(normalized, count);
    return normalized + "#" + count;
  });
}

function restoreProgress(storage, key) {
  try {
    const saved = JSON.parse(storage.getItem(key) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter(x => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

function persistProgress(storage, key, values) {
  try {
    storage.setItem(key, JSON.stringify([...values]));
    return true;
  } catch {
    return false;
  }
}

function initChecklist() {
  const procedure = $("procedure");
  if (!procedure) return;

  // Kramdown GFM produces native, disabled task-list inputs.
  const inputs = [...procedure.querySelectorAll('input[type="checkbox"]')].filter(input => input.closest("li"));
  if (!inputs.length) return;

  const key = "my-checklists:v1:" + procedure.dataset.checklist;
  let storage;
  try { storage = window.localStorage; } catch { storage = null; }
  let saved = restoreProgress(storage, key);
  const items = inputs.map(input => input.closest("li"));
  const keys = stepKeys(items.map(item => item.textContent));
  const names = items.map(item => {
    const name = item.querySelector("strong");
    const value = item.querySelector("code");
    return name && value ? name.textContent + " · " + value.textContent : item.textContent.trim();
  });

  function update() {
    const done = inputs.filter(input => input.checked).length;
    $("percent").textContent = Math.round(done / inputs.length * 100) + "%";
    $("progress-count").textContent = done + " of " + inputs.length + " tasks";
    $("progress").max = inputs.length;
    $("progress").value = done;
    const next = inputs.findIndex(input => !input.checked);
    $("next-step").textContent = next === -1 ? "Checklist complete." : "Next: " + names[next];
  }

  inputs.forEach((input, i) => {
    const item = items[i];
    input.disabled = false;
    input.checked = saved.has(keys[i]);
    input.setAttribute("aria-label", names[i]);
    item.classList.toggle("checked", input.checked);
    item.classList.toggle("wait", /\bWait:/i.test(item.textContent));

    item.addEventListener("click", event => {
      if (event.target.closest('input, a, button, label')) return;
      if (event.target.closest("li") !== item) return;
      input.click();
    });

    input.addEventListener("change", () => {
      item.classList.toggle("checked", input.checked);
      if (input.checked) saved.add(keys[i]); else saved.delete(keys[i]);
      persistProgress(storage, key, saved);
      update();
    });
  });

  $("reset")?.addEventListener("click", () => $("reset-dialog").showModal());
  $("cancel-reset")?.addEventListener("click", () => $("reset-dialog").close());
  $("confirm-reset")?.addEventListener("click", () => {
    saved = new Set();
    inputs.forEach((input, i) => {
      input.checked = false;
      items[i].classList.remove("checked");
    });
    persistProgress(storage, key, saved);
    $("reset-dialog").close();
    update();
  });
  $("progress-panel").hidden = false;
  update();
}
initChecklist();
