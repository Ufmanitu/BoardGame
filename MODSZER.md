# Módszer: AI mint egyszemélyes fejlesztőcsapat

2026-11-30 · Fight for Survival adaptáció

## Alapfeltevés

A felhasználó nem fejlesztői környezetben dolgozik: nem tud letölteni, szerkeszteni vagy futtatni semmit. Csak az AI-chatet és egy git-tárhely webes felületét éri el.

Az AI az egyetlen fejlesztő; az ember kizárólag **fájlfeltöltő és (a végén) tesztelő**. Minden módszertani döntés ebből a korlátból következik.

## 1. A projekt előre szétbontva, lépés-katalógusban

- A teljes terméket előre felbontjuk sorszámozott, **kicsi, önálló lépésekre** (ID, cím, mit olvass, mit csinálj, hogyan ellenőrizd).
- A lépéseket mérföldkövekbe csoportosítjuk, a **legnagyobb kockázatot a legelejére** téve: a contested production + harc dönti el, érdemes-e folytatni.
- Ismétlődő tartalomtípusokra (faj, kártyacsomag) **sablon-minta** van.
- A katalógus a repóban él, több fájlra osztva, hogy az AI mindig csak a szükséges szakaszt töltse be (token-takarékosság).

## 2. Állapot a repóban, nem a beszélgetésben

- A beszélgetések állapotmentesek és eldobhatók: az AI minden lépés elején **újraolvassa a repót**, köztük a STATE.md-t.
- A STATE.md a közös memória: utolsó kész lépés, fájl-index az API-kkal, hangolt paraméterek, ismert hibák. Kemény méretkorlát (≤ 120 sor).
- Egy verziófájl minden lépésben frissül, és látszik a termékben.
- A GDD a döntések forrása; az utasítás-fájl rövid kivonatot tartalmaz.

## 3. Szigorú, minimális kommunikációs protokoll

- Az AI válasza: **fájlok + legfeljebb 3 sor + egy kötelező státuszsor** (kész / nincs kész). Nincs magyarázat, összefoglaló, udvariaskodás, kód a chatben.
- A 3 sor szerepe rögzített: mit töltsön fel az ember, van-e emberi feladat, mi maradt ki.
- Három egyszerű parancs: "Következő", "\<lépés-ID>", "HIBA: ...".
- Ha egy lépés nem fér bele, az AI nem csal: részleges státuszt jelez, és az ember a "Következő"-vel folytatja.

## 4. Az ember eszközzé szűkítése, automata ellenőrzés

- Minden olyan lépést, amely emberi játékot vagy kattintást kérne, az AI **automata ellenőrzéssel váltja ki**.
- Architektúra: **logika külön a megjelenítéstől és a DOM-tól**, Node-ban futtatható.
- Háromszintű ellenőrzés: egységtesztek; smoke-teszt (modulok betöltése + szkriptelt szimuláció + invariánsok); ha az AI tud futtatni, **csak zöld állapotban ad át**.
- A hibák és a tesztek eredménye a UI-n is megjelenik másolható formában.

## 5. Szerkezeti fegyelem az AI korlátai miatt

- Lapos fájlszerkezet előtagokkal, **fájlméret- és lépésenkénti fájlszám-korlát** (≤ 6 fájl / lépés, ≤ 300 sor / fájl).
- Technológiai minimalizmus: nincs build, nincs külső függőség.
- **Adatvezérelt tartalom**: szabályok kódban, tartalom (kártyák, fajok, események) data-*.js-ben.
- Asset-független: kódból rajzolt placeholder, később cserélhető.
- Lokalizáció a kezdettől.

## 6. Kockázatkezelés

- Korai prototípus a legbizonytalanabb mechanikára (contested + harc).
- Kiadás önálló egységenként (faj-csomagok).
- Ismert hibák a STATE-ben, súlyosság szerint javítva.

## Lényeg egy mondatban

**Állapotmentes AI-munkamenetek + repóban tárolt közös állapot + előre bontott, sablonos lépéskatalógus + minimális kimeneti protokoll + AI-oldali automatizált ellenőrzés**, hogy a korlátozott képességű ember is végig tudjon vinni egy nagy projektet pusztán feltöltésekkel.
