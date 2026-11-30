# Fight for Survival – Game Design Document

**Verzió:** 0.2 (böngészős) · **Státusz:** tervezési fázis · **Dátum:** 2026-11-30

---

## 1. Rögzített döntések

| Téma | Döntés |
|---|---|
| Műfaj | Aszimmetrikus ökoszisztéma-stratégia, helyi 2 játékos, hexatábla, kártyák + marker |
| Platform | Böngésző (HTML5 Canvas 2D), egy gép, egy képernyő; GitHub Pages |
| Nézet | Felülnézet, hex grid (Catan-stílus), fix zoom, pixel-art / vector hybrid |
| Tile | Hex 48 px sugarú (vagy 64), virtuális 1280×720, egész skálázás |
| Motor | HTML5 Canvas 2D + JS ES modulok, build és külső lib nélkül |
| Játékosok | 2 (MVP), később 3–4 opcionális |
| Információ | Teljesen nyílt (Discovery után nincs fog of war, nincs rejtett állapot) |
| Valuta | Biomassza (univerzális) |
| Hős | 1 hős / játékos, a harc hősök között zajlik |
| Marker | Unit marker = jelenlét + termelés + konfliktus jelző (nincs egyéni HP) |
| Art | Kódból rajzolt placeholder, később SVG / egyszerű sprite; nincs letöltött asset |
| Tempó | Körökre osztott, 20–40 perc / party (MVP), hosszú kampány később |
| Alapelv | Minden hatás valós állati biológián alapul; nincs mágia / sci-fi |

---

## 2. Koncepció és pillérek

Két játékos egy-egy fajpárt irányít közös hexatáblán. Cél: túlélni, növekedni, dominálni az ökoszisztémában. Minden döntés ökológiai következménnyel jár.

**Pillérek:**
1. Nyílt információ – minden látható.
2. Aszimmetria – fajok nem cserélhetők.
3. Ökológiai láncreakció – terep ↔ termelés ↔ konfliktus.
4. Hős-központúság – a hős a faj ereje.
5. Adatvezérelt tartalom – kártyák, fajok, események data-*.js-ben.

**Referenciák:** Hearthstone (kártyaérzet), Terraforming Mars (ökológia), Catan (hex + erőforrás), Magic (aszi).

---

## 3. Tábla és csemperendszer

- Hex grid, Catan-szerű elrendezés (fix + 2–3 gyűrű MVP-ben).
- Minden csempe mindig látható a Discovery után.
- Contested: két játékos markere ugyanazon a hexen.
- Underground réteg: Forest, Marsh, Open Land – két játékos egyszerre kontrollálhatja a felszínt és a földalattit.

**Tereptípusok (MVP 5 + 2):**

| Terep | Biomassza | Underground | Megjegyzés |
|---|---|---|---|
| Forest | Fa | Igen | Burrowing kedvez |
| Flower Field | Pollen | Nem | Repülő kedvez |
| River | Víz | Nem | Hálózat |
| Marsh | Vegyes | Igen | |
| Open Land | Alacsony | Igen | Könnyen vitatott |
| Flooded | Víz (hód) | Nem | Nem-vízi büntetve |
| Rocky | Alacsony | Nem | Védelem |

---

## 4. Egységmarkerek és Hős

**Unit Marker:** token a hexen. Jelentése: „itt vagyok”. Termel, konfliktust jelez, mozog. Nincs egyéni HP / támadás.

**Hős:** 1 / játékos. Statok: Health, Base Attack, Special Ability, Evolution Slots. A harc mindig a hősök között zajlik. A hős is a táblán áll.

---

## 5. Harc

Opcionális, contested hexen indítható.

1. Contested detektálva → Fight vagy Negotiate.
2. Harckártyák kijátszása (Unit / Ability).
3. Resolution → vesztes sebzést kap.
4. Aftermath: győztes kontrollálja a hexet.

**Retreat** = szomszédos hexre. **Withdraw** = le a tábláról (később biomasszával újra lerakható). Alapértelmezett = Retreat.

---

## 6. Gazdaság – Biomassza

- Minden hex fix mennyiséget termel körönként.
- Aki a hexen áll, gyűjti.
- Contested + nincs megállapodás a Production fázis végéig → senki sem kap.

Felhasználás: kártyák, mozgás, újralerakás, struktúrák, evolúció, special.

---

## 7. Kártyarendszer

Kézméret: 5. Saját fajpárból épített pakli.

| Típus | Jelentés |
|---|---|
| Action | Egyszeri hatás |
| Aura | Tartós, max 3 aktív |
| Trap | Bejelentett, face-down saját hexen |
| Structure | Tartós építmény |
| Ability | Hős képesség (költség / CD) |
| Unit | Csak harcban |

Minden hatás valós biológián alapul, fizikai tokenekkel feloldható. Nincs rejtett / dormant állapot.

---

## 8. Fajok (MVP 4, később 22)

MVP: Beavers, Wolves, Bees, Spiders.

Teljes lista a GDD 0.1-ből (Ants … Piranha). Axolotl / Tardigrade koncepció.

---

## 9. Körstruktúra

1. Environmental Event
2. Production (+ kéz feltöltés)
3. Player Action (mozgás, kártyák, harc, tárgyalás)
4. Danger (Apex, mérgek, timer)
5. Maintenance & Growth

---

## 10. Nyílt információ (kritikus)

Discovery után teljesen nyílt. Tilos: láthatatlan egység, dormant, scout, bármi „nem látod”.

---

## 11. Prioritás (MoSCoW)

**Kell (MVP):**
- Hex tábla + 5 tereptípus
- Unit marker + Hős
- Biomassza termelés + contested
- Alap harc (Retreat / Withdraw)
- 2–4 faj minimális kártyakészlettel
- Action / Aura / Trap / Structure / Ability / Unit

**Kellene:** teljes 22 faj, Environmental Events, Apex Predator, Underground, Symbiosis Track, Legacy

**Lehetne:** Evolúció, küldetések, szezon, 3–4 játékos

---

## 12. Nyitott kérdések

1. Végleges név: Fight for Survival vagy FactionWars?
2. Max játékos (2 / 3 / 4)?
3. Symbiosis Track küszöbei
4. Apex Predator szabályok
5. Legacy forma
6. Axolotl / Tardigrade bekerül-e

---

## 13. Technikai megjegyzések

- Kártyák tiszta adatstruktúra → data-cards.js / data-factions.js
- Legnagyobb kockázat: contested production + harc + Retreat/Withdraw együttese → M0–M1-ben validálni
- Tech: 1 HTML + vanilla JS modulok, nincs build, relatív import
- Logika DOM/canvas-független → Node-tesztelhető
- Lapos repo, fájl ≤ ~300 sor, lépésenként ≤ 6 fájl

---

## 14. Ütemterv (mérföldkövek)

| # | Mérföldkő | Kész, ha… |
|---|---|---|
| M0 | Hex + marker + kör | hex grid, 2 marker, körstruktúra skeleton, biomassza szám |
| M1 | Termelés + contested | production fázis, contested szabály, Negotiate/Fight döntés |
| M2 | Harc mag | harc resolution, Retreat/Withdraw, hős HP |
| M3 | Kártyák alap | Action + Unit + kézkezelés |
| M4 | 2 faj teljes | Beavers + Wolves minimális paklival |
| M5 | Struktúra + Aura + Trap | teljes kártyatípusok |
| M6 | Underground + Event | második réteg, 1 környezeti esemény |
| M7 | UI + mentés | teljes kör, localStorage, export |
| M8 | 4 faj + polish | Bees + Spiders, balansz, playteszt |
| M9+ | Tartalom bővítés | további fajok, Apex, Symbiosis |

---

**Ez a dokumentum a lépéskatalógus egyetlen igazságforrása.**
