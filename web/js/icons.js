// SolRP line icons on a 24x24 grid, the same paths as szn_hud, design/mockups and ox_lib-solrp.
// An option's Font Awesome icon is swapped for one of ours when we have a matching drawing,
// so the common actions look like the rest of the SolRP UI; any other icon stays Font Awesome.
const PATHS = {
  car: "M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v5h-3v-2H6v2H3zM3 13h18M7 16h.01M17 16h.01",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
  wrench: "M15 4a5 5 0 0 0-4.6 7L4 17.4 6.6 20l6.4-6.4A5 5 0 0 0 20 9l-3 3-3-1-1-3 3-3z",
  box: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
  invoice: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  hood: "M3 16h18M5 16l2-5h8l4 5M7 11l3-7 9 5",
  trunk: "M4 9h16v10H4zM4 9l2-4h12l2 4M10 13h4",
  bank: "M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18",
  "chevron-left": "M15 6l-6 6 6 6",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  pin: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
};

// Font Awesome names (without "fa-") that we draw ourselves.
const FROM_FONT_AWESOME = {
  car: "car",
  hood: "hood",
  "car-side": "car",
  "car-rear": "trunk",
  lock: "lock",
  "lock-open": "lock",
  key: "lock",
  wrench: "wrench",
  screwdriver: "wrench",
  "screwdriver-wrench": "wrench",
  toolbox: "wrench",
  box: "box",
  "box-open": "box",
  "boxes-stacked": "box",
  "file-invoice": "invoice",
  "file-invoice-dollar": "invoice",
  receipt: "invoice",
  "magnifying-glass": "search",
  search: "search",
  "building-columns": "bank",
  "circle-chevron-left": "chevron-left",
  "chevron-left": "chevron-left",
  user: "user",
  "location-dot": "pin",
};

const SVG = "http://www.w3.org/2000/svg";

// Returns an element for the option's icon: our svg when we have the drawing, otherwise the
// Font Awesome <i>. `icon` is ox_target's class string, e.g. "fa-solid fa-car".
export function createIcon(icon) {
  const classes = typeof icon === "string" ? icon.split(/\s+/).filter(Boolean) : [];
  const ours = classes.map((c) => FROM_FONT_AWESOME[c.replace(/^fa-/, "")]).find(Boolean);

  if (ours) {
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "option-icon");
    const path = document.createElementNS(SVG, "path");
    path.setAttribute("d", PATHS[ours]);
    svg.appendChild(path);
    return svg;
  }

  const i = document.createElement("i");
  i.className = `fa-fw option-icon ${classes.join(" ")}`;
  return i;
}
