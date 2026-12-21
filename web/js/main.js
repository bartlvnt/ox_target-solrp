import "./theme.js";
import { createOptions } from "./createOptions.js";
import { createIcon } from "./icons.js";

const optionsWrapper = document.getElementById("options-wrapper");
const heading = document.getElementById("target-heading");
const body = document.body;
const eye = document.getElementById("eye");

// SolRP: what the player looks at, above the list ("Lebegő" style; the plain style hides it).
const KIND_ICON = { vehicle: "fa-solid fa-car", person: "fa-solid fa-user", object: "fa-solid fa-box", place: "fa-solid fa-location-dot" };

function clear() {
  optionsWrapper.innerHTML = "";
  heading.replaceChildren();
  heading.hidden = true;
}

function setHeading(target) {
  heading.replaceChildren();
  heading.hidden = !target || typeof target.title !== "string";
  if (heading.hidden) return;
  const ring = document.createElement("span");
  ring.className = "target-ring";
  ring.appendChild(createIcon(KIND_ICON[target.kind] ?? "fa-solid fa-eye"));
  const text = document.createElement("span");
  text.className = "target-text";
  const title = document.createElement("span");
  title.className = "target-title";
  title.textContent = target.title;
  text.appendChild(title);
  if (typeof target.sub === "string" && target.sub) {
    const sub = document.createElement("span");
    sub.className = "target-sub";
    sub.textContent = target.sub;
    text.appendChild(sub);
  }
  heading.append(ring, text);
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
    }
  }
});

// SolRP: browser preview with sample data (?demo=target, ?demo=zone, ?demo=aim).
if (typeof GetParentResourceName !== "function") import("./demo.js");
