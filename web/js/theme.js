// SolRP: the player's interface settings, a plain-JS copy of rp-szerver design/theme/theme.ts
// (keep the two in step). In the game the page asks once ("szn:ui:get", answered by
// @szn_sound/client/style_bridge.lua) and follows every change (message action "szn:ui").
// In the browser: ?theme=lebego | solrp, ?scale=1.2, ?backdrop=1, ?calm=1.
const inGame = typeof GetParentResourceName === "function";
const root = document.documentElement;

function clean(value) {
  const v = value && typeof value === "object" ? value : {};
  const n = typeof v.scale === "number" && Number.isFinite(v.scale) ? v.scale : 1;
  return {
    style: v.style === "lebego" ? "lebego" : "solrp",
    scale: Math.round(Math.min(1.3, Math.max(0.8, n)) * 20) / 20,
    backdrop: v.backdrop === true,
    reduceMotion: v.reduceMotion === true,
  };
}

function apply(value) {
  const p = clean(value);
  if (p.style === "lebego") {
    root.dataset.brand = "solrp";
    root.dataset.theme = "lebego";
  } else {
    delete root.dataset.theme;
    delete root.dataset.brand;
  }
  root.style.setProperty("--ui-scale", String(p.scale));
  root.toggleAttribute("data-backdrop", p.backdrop);
  root.toggleAttribute("data-reduce-motion", p.reduceMotion);
}

window.addEventListener("message", (event) => {
  if (event.data && event.data.action === "szn:ui") apply(event.data.data);
});

if (inGame) {
  fetch(`https://${GetParentResourceName()}/szn:ui:get`, { method: "POST", body: "{}" })
    .then((response) => response.json())
    .then(apply)
    .catch(() => apply(null));
} else {
  const url = new URLSearchParams(location.search);
  apply({ style: url.get("theme"), scale: Number(url.get("scale") ?? 1), backdrop: url.get("backdrop") === "1", reduceMotion: url.get("calm") === "1" });
}
