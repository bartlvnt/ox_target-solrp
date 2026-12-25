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
      target: { kind: "vehicle", title: "Corvo GT", sub: "SOL 481" },
      options: {
        __global: [],
        vehicle: [
          { label: "Motorháztető", icon: "fa-solid fa-hood" },
          { label: "Csomagtartó", icon: "fa-solid fa-box" },
          { label: "Bezárom", icon: "fa-solid fa-lock" },
          { label: "Átnézem", icon: "fa-solid fa-magnifying-glass" },
        ],
      },
    });
  },

  // The most rows with a number key, and labels longer than usual.
  long: () => {
    send({ event: "visible", state: true });
    send({
      event: "setTarget",
      target: { kind: "vehicle", title: "Corvo GT Classic Cabrio", sub: "SOL 481" },
      options: {
        vehicle: ["Motorháztető felnyitása", "Átvizsgálás elsősegélycsomagért", "Csomagtartó", "Zárás", "Bilincsbe vert személy kiültetése", "Kerékcsere"].map((label) => ({ label, icon: "fa-solid fa-car" })),
      },
    });
  },

  // More than fits over the aim: the list stays beside it.
  many: () => {
    send({ event: "visible", state: true });
    send({
      event: "setTarget",
      target: { kind: "person", title: "Játékos" },
      options: { player: Array.from({ length: 12 }, (_, i) => ({ label: `Lehetőség ${i + 1}`, icon: "fa-solid fa-user" })) },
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
