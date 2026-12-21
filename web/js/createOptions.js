import { fetchNui } from "./fetchNui.js";
import { createIcon } from "./icons.js";

const optionsWrapper = document.getElementById("options-wrapper");

function onClick() {
  // when nuifocus is disabled after a click, the hover event is never released
  this.style.pointerEvents = "none";

  fetchNui("select", [this.targetType, this.targetId, this.zoneId]);
  // is there a better way to handle this? probably
  setTimeout(() => (this.style.pointerEvents = "auto"), 100);
}

// SolRP: the option is built with DOM nodes and textContent (stock: innerHTML), so a label
// cannot inject markup. `iconColor` is ignored: the options are white like the HUD.
export function createOptions(type, data, id, zoneId) {
  if (data.hide) return;

  const option = document.createElement("div");
  const label = document.createElement("p");
  label.className = "option-label";
  label.textContent = data.label;

  // SolRP: the key cap of the number key that picks it (1-6), shown by the "Lebegő" style.
  const index = optionsWrapper.childElementCount + 1;
  if (index <= 6) {
    const key = document.createElement("span");
    key.className = "option-key";
    key.textContent = String(index);
    option.appendChild(key);
  }

  if (data.icon) option.appendChild(createIcon(data.icon));
  option.appendChild(label);
  option.className = "option-container";
  option.style.animationDelay = `${optionsWrapper.childElementCount * 30}ms`;
  option.targetType = type;
  option.targetId = id;
  option.zoneId = zoneId;

  option.addEventListener("click", onClick);
  optionsWrapper.appendChild(option);
}
