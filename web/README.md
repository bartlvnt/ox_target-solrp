# ox_target – SolRP felület

Az [overextended/ox_target](https://github.com/overextended/ox_target) v1.18.1 kiadása, a SolRP kinézetével. **Csak a `web/` mappa változott.** A Lua és a működés az eredeti. A kinézet a SolRP szerver repójának `design/` mappáját követi (`DESIGN.md`, `tokens.css`, `mockups/interakciok.html` „Nézz rá”).

## Mi változott

| Hely | Változás |
|---|---|
| `index.html` | Minden helyi. A gyári oldal a Font Awesome-ot és a Nunito betűt az internetről töltötte le. A szem ikon helyett célpont-jel van. |
| `style.css` | **Nézz rá:** kis fehér gyűrű ponttal a képernyő közepén. Amíg nincs célpont, halványabb és kisebb. A lehetőségek panel nélküli, árnyékolt fehér sorok a jel mellett, függőlegesen középre igazítva. Amelyik fölött az egér van, az fehér lapka sötét szöveggel. |
| `js/icons.js` | A gyakori Font Awesome ikonok (autó, zár, csavarkulcs, doboz, számla, nagyító, vissza stb.) helyett a SolRP vonalas ikonjai jelennek meg. A többi Font Awesome marad. |
| `js/createOptions.js` | A felirat `textContent`-tel kerül az oldalra (gyárilag `innerHTML`), így nem lehet benne HTML-t becsempészni. Az `iconColor` mezőt nem veszi figyelembe. |
| `js/fetchNui.js`, `js/main.js`, `js/demo.js` | Böngészőben a hívások csak a konzolba mennek, és próbaadatok töltődnek be. A játékban a `demo.js` nem töltődik be. |
| `solrp/` | A SolRP tokenek és betűk másolata. Ne kézzel szerkeszd, hanem a `node web/scripts/sync-design.mjs` futtatásával frissítsd. |
| `vendor/fontawesome/` | Font Awesome Free 7.3.1 (CSS és webfontok) helyben, a licencével. Ez ugyanaz a csomag, amit a gyári oldal a CDN-ről töltött be. |

## Fejlesztés böngészőben (Mac)

Build nincs, a fájlok közvetlenül futnak:

```sh
node web/scripts/sync-design.mjs ../rp-szerver/design   # tokenek, betűk, helyi háttérkép
cd web && python3 -m http.server 5192
```

Próbák:
- http://127.0.0.1:5192/index.html?demo=target: autó négy lehetőséggel, a mockup szerint;
- `?demo=zone`: zóna, saját rajz nélküli Font Awesome ikonokkal és egy rejtett lehetőséggel;
- `?demo=aim`: csak a célpont-jel, nincs célpont.

A háttérkép (`web/dev/preview.jpg`) csak helyben van, nem kerül a repóba.

## Telepítés a szerverre

1. A szerveren a hivatalos `ox_target` v1.18.1 fut (ellenőrzés: az `fxmanifest.lua` `version` sora).
2. A szerver `ox_target/web/` mappáját cseréld le ennek a repónak a `web/` mappájára (Windowson: `robocopy web <ox_target>\web /MIR`). A `dev/` mappát nem kell vinni.
3. A teljes szerver újraindítása. Ha nem jó, a hivatalos kiadás `web/` mappája visszaállítja a gyári felületet.

A Shadow PC-s lépésenkénti leírás a szerver repójában van: `docs/ox_lib-telepites.md`.

## Upstream frissítés átvétele

```sh
git fetch upstream --tags
git checkout solrp
git rebase --onto vX.Y.Z v1.18.1 solrp   # vX.Y.Z: az új hivatalos kiadás
```

- Ütközés akkor lehet, ha az új kiadás a `web/` fájljait is módosította. Ilyenkor a gyári változást kézzel átvesszük.
- Utána ellenőrizd, hogy a NUI-üzenetek alakja (`client/main.lua`, `client/state.lua`: `visible`, `leftTarget`, `setTarget`) nem változott-e.
- Írd át ebben a README-ben az alapverziót, és a szerver `CLAUDE.md`-jében az ox_target verzióját.
