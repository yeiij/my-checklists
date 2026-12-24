"use strict";
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const values = new Map();
const storage = {
  getItem(key) { return values.get(key) || null; },
  setItem(key, value) { values.set(key, value); }
};

class FakeNode {
  constructor(text="") {
    this.textContent=text; this.hidden=true; this.checked=false;
    this.classList={toggle(){},remove(){}};
    this.events={};
  }
  addEventListener(name, fn) { this.events[name]=fn; }
  setAttribute(){}
  showModal(){}
  close(){}
}

const code = fs.readFileSync(path.join(__dirname, "../assets/js/checklist.js"), "utf8");

function run(route, steps) {
  const elements = new Map();
  const element = id => {
    if (!elements.has(id)) elements.set(id,new FakeNode());
    return elements.get(id);
  };
  const inputs = steps.map(text => {
    const input=new FakeNode();
    const item=new FakeNode(text);
    input.closest=()=>item;
    item.querySelector=()=>null;
    return input;
  });
  const procedure=element("procedure");
  procedure.dataset={checklist:route};
  procedure.querySelectorAll=()=>inputs;
  const ctx=vm.createContext({document:{getElementById:element,querySelectorAll:()=>[]},window:{localStorage:storage,print(){}},console});
  vm.runInContext(code,ctx);
  return {ctx,element,inputs};
}

let page=run("/checklists/aircraft/a-10c-ii/cold-start.html",["Battery PWR","APU 100%"]);
assert.equal(page.element("progress-count").textContent,"0 of 2 tasks");
page.inputs[0].checked=true;
page.inputs[0].events.change();
assert.equal(page.element("progress-count").textContent,"1 of 2 tasks");

page=run("/checklists/aircraft/a-10c-ii/cold-start.html",["New Step","Battery PWR","APU 100%"]);
assert.equal(page.inputs[1].checked,true);
assert.equal(page.inputs[0].checked,false);
assert.equal(page.element("progress-count").textContent,"1 of 3 tasks");

const taxi=run("/checklists/aircraft/a-10c-ii/taxi.html",["NWS","Wheel Chocks"]);
assert.equal(taxi.element("progress-count").textContent,"0 of 2 tasks");
taxi.inputs[0].checked=true; taxi.inputs[0].events.change();
page.element("confirm-reset").events.click();
assert.equal(page.element("progress-count").textContent,"0 of 3 tasks");
assert.equal(run("/checklists/aircraft/a-10c-ii/taxi.html",["NWS","Wheel Chocks"]).inputs[0].checked,true);
console.log("PASS: progress, persistence, independent pages, reordering and reset.");

const tree = vm.runInContext(`buildTree([
  {path:"checklists/aircraft/a-10c-ii/cold-start.md", title:"Cold Start", order:1, active:true},
  {path:"checklists/aircraft/a-10c-ii/taxi.md", title:"Taxi", order:2},
  {path:"checklists/homelab/server/monitoring/restart.md", title:"Restart", order:1},
  {path:"checklists/personal/travel.md", title:"Travel", order:1},
  {path:"checklists/server.md", title:"Server", order:1}
])`, page.ctx);
assert.equal(tree.pages.length,1);
assert.equal(tree.folders.size,3);
assert.equal(tree.folders.get("aircraft").folders.get("a-10c-ii").pages.length,2);
assert.equal(tree.folders.get("homelab").folders.get("server").folders.get("monitoring").pages[0].title,"Restart");
page.ctx.testTree=tree;
assert.equal(vm.runInContext('isActive(testTree.folders.get("aircraft"))',page.ctx),true);
assert.equal(vm.runInContext('isActive(testTree.folders.get("homelab"))',page.ctx),false);
console.log("PASS: arbitrary nested folders, independent categories, root checklists and active navigation.");
