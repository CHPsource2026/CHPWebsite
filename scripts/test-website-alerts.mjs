import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";
import ts from "typescript";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const storage = new Map();
let request;
let response = { ok: true, json: async () => ({ success: true, alerts: [] }) };
const context = {
  URL, Date, Set, Number, Error,
  sessionStorage: {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  },
  fetch: async (...args) => { request = args; return response; },
};
function load(path, dependencies = {}, globals = {}) {
  const module = { exports: {} };
  const output = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  vm.runInNewContext(output, {
    ...context, ...globals, module, exports: module.exports,
    require: name => dependencies[name] ?? require(name),
  });
  return module.exports;
}
const api = load("src/app/data/websiteAlerts.ts");
const { WebsiteAlertCard } = load("src/app/components/WebsiteAlerts.tsx", { "../data/websiteAlerts": api });
const alert = {
  id: "test-only", title: "Test announcement", description: "Complete message.\nSecond line.",
  hyperlink: "", publishStart: "2026-12-02T14:00:00.000Z", publishEnd: "2027-01-01T22:00:00.000Z",
};
const now = Date.parse("2026-12-15T12:00:00Z");
assert.equal(api.parseWebsiteAlerts({ success: true, alerts: [] }).length, 0);
for (const bad of [null, {}, { success: false, alerts: [] }, { success: true, alerts: "wrong" }]) {
  assert.throws(() => api.parseWebsiteAlerts(bad));
}
assert.equal(api.parseWebsiteAlerts({ success: true, alerts: [alert, alert, { ...alert, id: "bad", publishEnd: "invalid" }] }).length, 1);
const second = { ...alert, id: "older" };
assert.deepEqual(Array.from(api.getVisibleAlerts([alert, second], new Set(), now), item => item.id), ["test-only", "older"]);
assert.equal(api.getVisibleAlerts([alert], new Set(["test-only"]), now).length, 0);
assert.equal(api.getVisibleAlerts([alert], new Set(), Date.parse(alert.publishStart) - 1).length, 0);
assert.equal(api.getVisibleAlerts([alert], new Set(), Date.parse(alert.publishEnd)).length, 0);
for (const link of ["", "  ", "javascript:alert(1)", "data:text/html,unsafe", "/relative", "//example.com", "https://user:pass@example.com"]) {
  assert.equal(api.getAlertLink(link), undefined);
}
assert.equal(api.getAlertLink(" https://example.com/info "), "https://example.com/info");
assert.equal(api.getAlertLink("http://example.com"), "http://example.com/");
const renderCard = item => renderToStaticMarkup(React.createElement(WebsiteAlertCard, { alert: item, onDismiss() {} }));
const html = renderCard(alert);
assert.ok(html.includes(alert.title) && html.includes(alert.description));
assert.ok(!html.includes("<a ") && !html.includes("Learn more"));
assert.ok(renderCard({ ...alert, hyperlink: "https://example.com" }).includes("Learn more"));
const escaped = renderCard({ ...alert, description: '<script>alert("unsafe")</script>' });
assert.ok(!escaped.includes("<script>") && escaped.includes("&lt;script&gt;"));
api.saveDismissedAlerts(new Set(["test-only"]));
assert.ok(api.readDismissedAlerts().has("test-only"));
context.sessionStorage.getItem = () => { throw new Error("Storage blocked"); };
assert.ok(api.readDismissedAlerts().has("test-only"));
const controller = new AbortController();
await api.fetchWebsiteAlerts(controller.signal);
assert.equal(request[0], api.CRM_ALERTS_ENDPOINT);
assert.equal(request[1].headers.Authorization, `Bearer ${api.CRM_SUPABASE_PUBLIC_ANON_KEY}`);
assert.deepEqual(Object.keys(request[1].headers), ["Authorization"], "Authorization must be the only explicit request header");
assert.equal(request[1].signal, controller.signal);
assert.equal(request[1].method, undefined, "Use fetch's default GET");
response = { ok: false, status: 500 };
await assert.rejects(api.fetchWebsiteAlerts(controller.signal));

// Exercise the real component effects with a deterministic hook/timer harness.
let clock = now;
let cursor = 0;
let timerId = 0;
let feed = [{ ...alert, publishEnd: new Date(now + 5_000).toISOString() }, second];
let fail = false;
let lastSignal;
const slots = [];
const effects = [];
const timers = new Map();
const listeners = new Map();
const sessionDismissals = new Set();
const hooks = {
  useState(initial) {
    const index = cursor++;
    if (!(index in slots)) slots[index] = typeof initial === "function" ? initial() : initial;
    return [slots[index], value => { slots[index] = typeof value === "function" ? value(slots[index]) : value; }];
  },
  useEffect(effect, deps) {
    const index = cursor++;
    const previous = slots[index];
    if (!previous || deps.some((value, i) => !Object.is(previous.deps[i], value))) {
      effects.push(() => {
        previous?.cleanup?.();
        slots[index] = { deps, cleanup: effect() };
      });
    }
  },
};
class ClockDate extends Date { static now() { return clock; } }
const schedule = (callback, delay, repeat) => {
  const id = ++timerId;
  timers.set(id, { callback, deadline: clock + delay, repeat });
  return id;
};
const { WebsiteAlerts } = load("src/app/components/WebsiteAlerts.tsx", {
  react: hooks,
  "../data/websiteAlerts": {
    ...api,
    readDismissedAlerts: () => new Set(sessionDismissals),
    saveDismissedAlerts: ids => { for (const id of ids) sessionDismissals.add(id); },
    fetchWebsiteAlerts: async signal => {
      lastSignal = signal;
      if (fail) throw new Error("Test network failure");
      return feed;
    },
  },
}, {
  Date: ClockDate, AbortController,
  setTimeout: (callback, delay) => schedule(callback, delay, 0),
  setInterval: (callback, delay) => schedule(callback, delay, delay),
  clearTimeout: id => timers.delete(id), clearInterval: id => timers.delete(id),
  document: {
    visibilityState: "visible",
    addEventListener: (name, callback) => listeners.set(name, callback),
    removeEventListener: name => listeners.delete(name),
  },
});
function render() {
  cursor = 0;
  const tree = WebsiteAlerts();
  while (effects.length) effects.shift()();
  return tree;
}
async function settle() {
  // Drain cross-VM promise jobs before committing the next simulated render.
  await new Promise(resolve => setImmediate(resolve));
  return render();
}
async function tick(ms) {
  clock += ms;
  for (const [id, timer] of [...timers]) {
    if (timer.deadline > clock) continue;
    if (timer.repeat) timer.deadline = clock + timer.repeat;
    else timers.delete(id);
    timer.callback();
  }
  return settle();
}
const cards = tree => tree?.props.children.props.children ?? [];
assert.equal(render(), null, "No empty banner during initial request");
assert.equal(cards(await settle()).length, 2, "Both alerts appear on initial entry");
assert.equal(cards(render()).length, 2, "A rerender/navigation does not duplicate alerts");
assert.equal(cards(await tick(5_000)).length, 1, "Expiry removes an alert before the refresh");
feed = [];
assert.equal(await tick(55_000), null, "The 60-second refresh hides empty responses");
feed = [second];
assert.equal(cards(await tick(60_000)).length, 1, "A subsequent active alert can appear");
cards(render())[0].props.onDismiss();
assert.equal(render(), null, "Dismissal hides the alert");
assert.equal(await tick(60_000), null, "Polling does not reopen a dismissed alert");
feed = [{ ...second, id: "new-test-only" }];
assert.equal(cards(await tick(60_000)).length, 1);
fail = true;
assert.equal(await tick(60_000), null, "Network errors hide the UI without sample content");
for (const slot of slots) slot?.cleanup?.();
assert.equal(timers.size, 0, "Unmount cleans up refresh, request and expiry timers");
assert.equal(listeners.size, 0, "Unmount removes visibility listeners");
assert.equal(lastSignal.aborted, true, "Unmount aborts the request controller");
for (const path of ["Root.tsx", "data/websiteAlerts.ts", "components/WebsiteAlerts.tsx"]) {
  assert.equal(fs.readFileSync(`src/app/${path}`, "utf8"), fs.readFileSync(`carolina-horse-park-nextjs/src/app/${path}`, "utf8"));
}
console.log("PASS: validation, order, safe text/links, complete messages, auth headers, session dismissal, initial display, 60-second refresh, exact expiry, failures, cleanup and source parity.");
