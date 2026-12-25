import "./theme.js";
import { createOptions } from "./createOptions.js";

const optionsWrapper = document.getElementById("options-wrapper");
const heading = document.getElementById("target-heading");
const body = document.body;
const eye = document.getElementById("eye");

const list = document.getElementById("target-list");
const line = document.getElementById("target-line");

function clear() {
  optionsWrapper.innerHTML = "";
  heading.replaceChildren();
  heading.hidden = true;
  line.setAttribute("hidden", "");
  list.style.top = "";
  list.style.transform = "";
  list.classList.remove("lifted");
}

// SolRP: what the player looks at, above the list ("Lebegő" style; the plain style hides it).
function setHeading(target) {
  heading.replaceChildren();
  heading.hidden = !target || typeof target.title !== "string";
  if (heading.hidden) return;
  const title = document.createElement("span");
  title.className = "target-title";
  title.textContent = target.title;
  heading.append(title);
  // The number plate, on a plate.
  if (typeof target.sub === "string" && target.sub) {
    const sub = document.createElement("span");
    sub.className = "target-sub";
    sub.textContent = target.sub;
    heading.append(sub);
  }
}

// SolRP, "Lebegő" style: the list stands up and to the right of the aim, and a line goes from the aim to its first row, so that it does not cover what the
// player looks at. Where it does not fit (many rows, a narrow screen) it stays beside the aim, as in the plain style.
function lift() {
  const first = optionsWrapper.firstElementChild;
  if (!first || document.documentElement.dataset.theme !== "lebego") return;
  const px = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16; // one px at 1080p, with the player's interface size
  const x = window.innerWidth / 2;
  const y = window.innerHeight / 2;
  const row = y - 270 * px;
  list.classList.add("lifted");
  const top = row - (first.offsetTop + first.offsetHeight / 2);
  if (top < 16 * px || top + list.offsetHeight > window.innerHeight - 24 * px || list.offsetLeft + list.offsetWidth > window.innerWidth - 24 * px) {
    list.classList.remove("lifted");
    // Taller than the screen: all of it a little smaller, so that every row can be reached.
    const most = window.innerHeight - 32 * px;
    if (list.offsetHeight > most) list.style.transform = `translateY(-50%) scale(${most / list.offsetHeight})`;
    return;
  }
  list.style.top = `${top}px`;
  const elbow = x + 60 * px;
  const from = (26 * px) / Math.hypot(elbow - x, row - y);
  const d = `M${x + (elbow - x) * from} ${y + (row - y) * from}L${elbow} ${row}H${list.offsetLeft}`;
  for (const path of line.children) path.setAttribute("d", d);
  line.removeAttribute("hidden");
}

window.addEventListener("message", (event) => {
  switch (event.data.event) {
    case "visible": {
      clear();
      body.style.visibility = event.data.state ? "visible" : "hidden";
      return eye.classList.remove("eye-hover");
    }

    case "leftTarget": {
      clear();
      return eye.classList.remove("eye-hover");
    }

    // SolRP: the number keys 1-6 (sent by client/main.lua) pick the n-th visible option.
    case "pressKey": {
      const option = optionsWrapper.children[Number(event.data.index) - 1];
      return option && option.click();
    }

    case "setTarget": {
      clear();
      eye.classList.add("eye-hover");
      setHeading(event.data.target);

      if (event.data.options) {
        for (const type in event.data.options) {
          event.data.options[type].forEach((data, id) => {
            createOptions(type, data, id + 1);
          });
        }
      }

      if (event.data.zones) {
        for (let i = 0; i < event.data.zones.length; i++) {
          event.data.zones[i].forEach((data, id) => {
            createOptions("zones", data, id + 1, i + 1);
          });
        }
      }

      lift();
    }
  }
});

// SolRP: browser preview with sample data (?demo=target, ?demo=zone, ?demo=aim).
if (typeof GetParentResourceName !== "function") import("./demo.js");
