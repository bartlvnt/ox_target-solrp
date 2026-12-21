// SolRP browser preview: replays the messages ox_target's Lua sends, with Hungarian sample
// options. Loaded only outside the game (see main.js). Open index.html?demo=target.
const send = (data) => window.postMessage(data, "*");

const demos = {
  // Only the aim, nothing targeted.
  aim: () => send({ event: "visible", state: true }),

  // A car, as on design/mockups/interakciok.html.
  target: () => {
    send({ event: "visible", state: true });
    send({
      event: "setTarget",
      target: { kind: "vehicle", title: "Sabre GT", sub: "49ODZ749" },
      options: {
        __global: [],
        vehicle: [
          { label: "Motorháztető", icon: "fa-solid fa-car" },
          { label: "Átvizsgálás", icon: "fa-solid fa-magnifying-glass" },
          { label: "Csomagtartó", icon: "fa-solid fa-car-rear" },
          { label: "Zárás", icon: "fa-solid fa-lock" },
        ],
      },
    });
  },

  // A zone with Font Awesome icons we do not draw ourselves, and a hidden option.
  zone: () => {
    send({ event: "visible", state: true });
    send({
      event: "setTarget",
      target: { kind: "place", title: "Hely" },
      options: {},
      zones: [
        [
          { label: "Kávé vásárlása", icon: "fa-solid fa-mug-hot" },
          { label: "Pult kinyitása", icon: "fa-solid fa-cash-register" },
          { label: "Rejtett lehetőség", icon: "fa-solid fa-eye", hide: true },
          { label: "Számla kiállítása", icon: "fa-solid fa-file-invoice-dollar" },
        ],
      ],
    });
  },
};

document.documentElement.classList.add("demo-background");
const demo = new URLSearchParams(location.search).get("demo") ?? "target";
setTimeout(() => (demos[demo] ?? demos.target)(), 300);
