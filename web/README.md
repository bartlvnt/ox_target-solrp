# ox_target – SolRP felület

Az [overextended/ox_target](https://github.com/overextended/ox_target) v1.18.1 kiadása, a SolRP kinézetével. A `web/` mappa mellett (a Lebegő stílus óta) három kis Lua-változás van: `client/main.lua`, `fxmanifest.lua`, `locales/hu.json` + `en.json`. A célzás működése az eredeti. A kinézet a SolRP szerver repójának `design/` mappáját követi (`DESIGN.md`, `tokens.css`, `mockups/interakciok.html` „Nézz rá”).

## Mi változott

| Hely | Változás |
|---|---|
| `index.html` | Minden helyi. A gyári oldal a Font Awesome-ot és a Nunito betűt az internetről töltötte le. A szem ikon helyett célpont-jel van. |
| `style.css` | **Nézz rá:** kis fehér gyűrű ponttal a képernyő közepén. Amíg nincs célpont, halványabb és kisebb. A lehetőségek panel nélküli, árnyékolt fehér sorok a jel mellett, függőlegesen középre igazítva. Amelyik fölött az egér van, az fehér lapka sötét szöveggel. |
| `js/icons.js` | A gyakori Font Awesome ikonok (autó, zár, csavarkulcs, doboz, számla, nagyító, vissza stb.) helyett a SolRP vonalas ikonjai jelennek meg. A többi Font Awesome marad. |
| `js/createOptions.js` | A felirat `textContent`-tel kerül az oldalra (gyárilag `innerHTML`), így nem lehet benne HTML-t becsempészni. Az `iconColor` mezőt nem veszi figyelembe. |
| `js/fetchNui.js`, `js/main.js`, `js/demo.js` | Böngészőben a hívások csak a konzolba mennek, és próbaadatok töltődnek be. A játékban a `demo.js` nem töltődik be. |
| `js/theme.js` | A játékos felület-stílusa (SolRP / Lebegő, méret, sötét lap, kevesebb mozgás). A szerver repójának `design/theme/theme.ts` másolata sima JS-ben: a kettőt együtt kell változtatni. |
| `style.css` (Lebegő) | A lista a célpont mellett lebeg (a képernyő közepétől jobbra), mögötte lágy sötét köd. Felül: kire/mire nézel (kör ikon, név, alatta pl. rendszám). Alatta számozott sorok gombjellel (1–6); az egér alatti (vagy az első) sor fehér, a többi halványabb. Ikon nincs. |
| `client/main.lua` | **Fejléc:** a `setTarget` üzenet `target` mezőt is visz (jármű: név + rendszám; személy / tárgy / hely: felirat). **1–6:** amíg van lehetőség, a fegyverválasztó 1–6 gombjai le vannak tiltva, és a lenyomott szám kiválasztja az n-edik látható lehetőséget (kurzorral és anélkül is). |
| `fxmanifest.lua`, `solrp/style_bridge.lua` | A játékos stílusa a lapnak (a szn_sound `style_bridge.lua`-jának másolata, hogy az indítási sorrend ne számítson). |
| `locales/*.json` | `solrp_person`, `solrp_object`, `solrp_place` (Személy, Tárgy, Hely). |
| `solrp/` | A SolRP tokenek és betűk másolata. Ne kézzel szerkeszd, hanem a `node web/scripts/sync-design.mjs` futtatásával frissítsd. |
| `vendor/fontawesome/` | Font Awesome Free 7.3.1 (CSS és webfontok) helyben, a licencével. Ez ugyanaz a csomag, amit a gyári oldal a CDN-ről töltött be. |

## Prémium UI, 1. lépés (`premium-ui` ág, 2026. 12. 22.)

A narancs–pink átmenet csak a fő gombon van („ezt nyomd meg most”), sötét felirattal. Címek, kijelölések, vonalak fehérek; hibánál a piros mellett háromszög is van; a legkisebb betű 1080p-n 19 px (Manrope), illetve 20 px (Barlow Condensed). A Lebegő az alapértelmezett stílus. Szabályok: rp-szerver `design/DESIGN.md` 10., ellenőrzés: `node design/tools/premium_check.mjs --contrast` ugyanott. Ha a fenti leírás színátmenetes címet vagy kijelölést említ, az a `lebego` ág állapota. Vissza: `git checkout lebego`.

**2026. 12. 24. óta a Lebegőben a fő gomb fehér** (rp-szerver `design/DESIGN.md` 11.2); a narancs–pink ott az ünnepé és a logóé, ebben a forkban nem jelenik meg. A SolRP-nézet nem változott.

## Új felületek, 14. szakasz (2026. 12. 25., csak Lebegő)

Fölül nagyban, mire nézel, járműnél mellette fehér lapkán a rendszám. A lista a ponttól jobbra fent áll, és vonal megy hozzá (`js/main.js` `lift()`); ha nem fér el, a pont mellett marad, vonal nélkül. A Luában csak a motorháztető jele új (`client/defaults.lua`). Próbák: `?demo=long`, `?demo=many`.

## Fejlesztés böngészőben (Mac)

Build nincs, a fájlok közvetlenül futnak:

```sh
node web/scripts/sync-design.mjs ../rp-szerver/design   # tokenek, betűk, helyi háttérkép
cd web && python3 -m http.server 5192
```

Próbák:
- http://127.0.0.1:5192/index.html?demo=target: autó négy lehetőséggel, a mockup szerint;
- `?demo=zone`: zóna, saját rajz nélküli Font Awesome ikonokkal és egy rejtett lehetőséggel;
- `?demo=aim`: csak a célpont-jel, nincs célpont;
- `&theme=lebego`: a Lebegő stílus (pl. `?demo=target&theme=lebego`).

A háttérkép (`web/dev/preview.jpg`) csak helyben van, nem kerül a repóba.

## Telepítés a szerverre

A szerver repójának telepítője másolja fel (`tools/telepit.ps1`, leírás: `docs/ox_lib-telepites.md` ugyanott): ellenőrzi a gyári verziót (v1.18.1), ment, és átviszi, amit ez a fork megváltoztatott. Build nincs. Vissza: ugyanaz a script `-Vissza` kapcsolóval.

## Upstream frissítés átvétele

```sh
git fetch upstream --tags
git checkout premium-ui
git rebase --onto vX.Y.Z v1.18.1  premium-ui   # vX.Y.Z: az új hivatalos kiadás
```

- Ütközés akkor lehet, ha az új kiadás a `web/` fájljait is módosította. Ilyenkor a gyári változást kézzel átvesszük.
- Utána ellenőrizd, hogy a NUI-üzenetek alakja (`client/main.lua`, `client/state.lua`: `visible`, `leftTarget`, `setTarget`) nem változott-e.
- Írd át ebben a README-ben az alapverziót, és a szerver `CLAUDE.md`-jében az ox_target verzióját.

## Feltételezések (a játékban ellenőrizendő)

- A 157, 158, 160, 164, 165, 159 vezérlő a fegyverválasztó 1–6 gombja, és `DisableControlAction` mellett az `IsDisabledControlJustPressed` jelzi a lenyomásukat.
- `GetLabelText(GetDisplayNameFromVehicleModel(model))` adja a jármű nevét (ha „NULL”, a modellnév marad).
- NUI-fókusz és `SetNuiFocusKeepInput` mellett a számgomb nem fut le kétszer (a lap nem figyel billentyűt, csak a Lua üzenetére kattint).
- A stílus a szn_sound `szn_sound:ui` helyi eventjéből jön (indításkor 1,5 mp múlva és minden változáskor); ha a szn_sound nem fut, a SolRP-stílus marad.

## Biztonság

A fejléc és a gombjelek csak megjelenítés. A kiválasztás ugyanaz a `select` NUI-callback, mint gyárilag; a szerver felé semmi új nem megy. A fejléc szövege `textContent`-tel kerül az oldalra.
