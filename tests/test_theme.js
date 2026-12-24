"use strict";
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const code = fs.readFileSync(path.join(__dirname, "../assets/js/theme.js"), "utf8");
const values = new Map();
const key = "my-checklists:theme";

function run({systemDark = false, blocked = false} = {}) {
  const handlers = {};
  const media = { matches: systemDark, addEventListener(name, fn) { handlers[name] = fn; } };
  const root = {dataset: {}};
  const select = {hidden:true, value:"", addEventListener(name, fn) { this.change = fn; }};
  const storage = {
    getItem(k) { if (blocked) throw Error("Denied"); return values.get(k); },
    setItem(k,v) { if (blocked) throw Error("Denied"); values.set(k,v); }
  };
  const document = { documentElement: root, querySelector: () => null, getElementById: () => select, addEventListener(name, fn) { handlers[name] = fn; } };
  vm.runInNewContext(code, {document, window:{localStorage:storage, matchMedia:()=>media}});
  handlers.DOMContentLoaded();
  return {root, select, media, handlers};
}
let p=run();
assert.equal(p.root.dataset.theme, "dark");
assert.equal(p.select.hidden, false);
p.select.value="light"; p.select.change();
assert.equal(p.root.dataset.theme,"light");
assert.equal(values.get(key),"light");
p=run();
assert.equal(p.root.dataset.theme,"light");
p.select.value="system"; p.select.change();
assert.equal(p.root.dataset.theme,"light");
p.media.matches=true; p.handlers.change();
assert.equal(p.root.dataset.theme,"dark");
assert.equal(values.get(key),"system");
p=run({blocked:true});
assert.equal(p.root.dataset.theme,"dark");
p.select.value="light"; p.select.change();
assert.equal(p.root.dataset.theme,"light");
console.log("PASS: default dark, manual selection, persistence, system theme and unavailable storage.");
