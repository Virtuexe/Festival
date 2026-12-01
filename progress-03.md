## 1. Co je implementováno

- **Vždy viditelná navigace bez hamburger menu:** Sticky hlavička s aktivním zvýrazněním sekce (`Harmonogram`, `Účinkující`, `Scény`, `Praktické info`, `Můj program`).
- **Kompaktní úvod a vyhledávání:** Zjednodušený horní blok s názvem festivalu, termínem/místem a vyhledávacím polem.
- **Odlišení Harmonogramu a Účinkujících:** Řádkový rozpis časů v *Harmonogramu* vs. mřížka karet s velkými 16:9 fotkami v *Účinkujících*.
- **62 reálných fotografií a detail v `<dialog>`:** Kliknutí na koncert nebo interpreta otevře okýnko s fotkou a detailem; tlačítko *„Ukázat tento koncert v harmonogramu“* na něj odscrolluje a označí ho.
- **Aktivní kontrola kolizí v *Mém programu* (`#collisionModal`):** Při uložení kolidujícího koncertu nabídne náhradu, zrušení nebo ponechání obou + banner nad programem.
- **Podstránka `web/info.html`:** Doprava, parkoviště P1, Cashless, otevírací doba, zóny areálu a pravidla vstupu.

## 2. Aktuální best practices a trendy (UX a design)

- **Always-Visible Navigation:** Položky navigace trvale viditelné v hlavičce místo skrytého menu.
- **Mobile-First & WCAG 2.0 AA kontrast:** Světlé pozadí (`#f8fafc` / `#ffffff`) s tmavým písmem (`#0f172a`) pro čitelnost venku na slunci.
- **Kontextový detail (`<dialog>`) a prevence chyb:** Otevření detailu bez opuštění stránky a aktivní dialog při časové kolizi.
- **Sémantické HTML5 a JSON-LD:** Prvky `<dialog>`, `<details>`, `<time>`, `<address>` a strukturovaná data `Festival` / `FAQPage`.

## 3. Co se proti prototypu změnilo a proč

- **Světlý vizuální design místo wireframu:** Přidána čistá paleta a barevné odlišení sekcí.
- **Zrušení hamburger menu a zkrácení úvodu:** Na mobilním screenshotu byl vršek nepřehledný a menu skryté.
- **62 reálných koncertních fotografií:** Náhrada za zástupné a náhodné obrázky.
- **Aktivní řešení kolizí a označení koncertu:** Pasivní štítky nestačily, doplněn dialog `#collisionModal` a zvýraznění vybraného koncertu.
- **Přidána podstránka `web/info.html`:** Splnění požadavku na druhou obsahově odlišnou stránku.

## 4. Jaké testy / kontroly jsme provedli

- `python validate_data.py` (3 dny, 3 scény, 62 interpretů, 62 vystoupení) a kontrola 62 JPEG fotografií.
- `node --check web/js/app.js`, `node --check web/js/data.js` a kontrola HTML tagů/ID/CSS závorek.
- Unit test kolizního algoritmu (`test_collisions.js`) včetně setů přes půlnoc.

## 5. Použití AI a ověření AI výstupů

- **Co jsme po AI chtěli:** Jednoduchý design, okýnko s fotkou po kliknutí na lidi/koncerty, reálné testovací fotky, kontrolu kolizí a `web/info.html`.
- **Co jsme vrátili k přepracování:**
  - Odmítnuty umělé obdélníky i náhodné fotky z Picsum (bazén, pole) → staženo 62 reálných koncertních fotek z Wikimedia Commons.
  - Zjednodušen přeplácaný mobilní úvod ze screenshotu a zrušeno hamburger menu.
  - Oddělen *Harmonogram* (řádky) od *Účinkujících* (foto-mřížka) a přidáno označení vybraného koncertu při prokliku.
  - Pasivní označení kolizí předěláno na aktivní dialog `#collisionModal`.
