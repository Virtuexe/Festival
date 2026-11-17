# Průběžná zpráva k Cvičení 4 (`progress-03.md`)

> **Předmět:** Webdesign  
> **Projekt:** Aetheria Festival 2027  
> **Tým:** Matyáš Přibyl, Vojtěch Lisec, Jáchym Bláha, Štěpán Petráš  
> **Cvičení:** ST 17:30 (sudý týden)  
> **Výstup:** Aktuální složka `web/` (`index.html`, `info.html`, `css/style.css`, `js/app.js`, `js/data.js`, `images/artists/`), spustitelná přímo v prohlížeči bez instalace

---

## 1. Co je implementováno

Pro první funkční implementaci (Cvičení 4) jsme z drátěného prototypu vytvořili přehledný, plně responzivní a interaktivní client-side web napojený na schválenou datovou základnu (`data.json` / `web/js/data.js`):

1. **Vždy viditelná sticky hlavička bez hamburger menu (`web/index.html`, `web/info.html`, `web/css/style.css`)**
   - Na mobilu i desktopu jsou hlavní položky navigace (`📅 Harmonogram`, `🎸 Účinkující (62)`, `🎪 Scény (3)`, `ℹ️ Praktické info`) a tlačítko `⭐ Můj program (počet)` viditelné trvale v horní liště.
   - Aktivní sekce se automaticky zvýrazňuje při kliknutí i při scrollování, takže je vždy na první pohled jasné, zda se uživatel nachází v Harmonogramu, Účinkujících, Scénách nebo Praktických informacích.
2. **Kompaktní úvodní hlavička a vyhledávání (`#hero`, `#globalSearch`)**
   - Úvod stránky byl zjednodušen do čistého hlavičkového pruhu s názvem festivalu, termínem, lokalitou a integrovaným vyhledáváním s rychlými tipy, aby se uživatel na mobilu ihned dostal k programu bez zbytečných informačních boxů.
3. **Jasné vizuální oddělení sekce Harmonogram a Účinkující**
   - **Harmonogram festivalu (`#program`):** Používá přehledné **řádkové zobrazení (timetable)** s časovým blokem vlevo (`21:30 – 23:00` + den), miniaturou interpreta a scénou uprostřed a tlačítkem `☆ Uložit` vpravo.
   - **Účinkující (`#artists`):** Používá **mřížku karet s velkými 16:9 fotografiemi** a filtry podle kategorií (*Headlineři*, *Rock & Indie*, *Synthwave & Elektronika*, *Acoustic & Ambient*, *CZ & SK scéna*).
   - Každá sekce má navíc vlastní barevný horní okraj a štítek (`Sekce 1`, `Sekce 2`, `Sekce 3`, `Sekce 4`).
4. **Reálné koncertní fotografie a kontextové okýnko s detailem (`web/images/artists/` + `<dialog id="artistModal">`)**
   - Všech 62 interpretů má staženou reálnou koncertní / hudební fotografii (rockové kapely, DJ/elektronika, akustičtí hudebníci podle žánru).
   - Kliknutím kamkoliv na **kartu koncertu** nebo **kartu účinkujícího** se otevře okýnko s velkou fotkou, biografií, časem a místem koncertu.
   - Tlačítko **`📅 Ukázat tento koncert v harmonogramu →`** v detailu interpreta nastaví příslušný den a scénu, plynule odscrolluje na konkrétní koncert a výrazně jej v harmonogramu označí (`📍 Právě vybraný koncert` + zvýrazněný rámeček).
5. **Aktivní kontrola a řešení časových kolizí v *Mém programu* (`<dialog id="collisionModal">` + `#collisionBanner`)**
   - Při pokusu o uložení koncertu, který se časově překrývá s již uloženým koncertem (včetně nočních setů přes půlnoc `00:00–04:00`), web otevře **dialog pro řešení kolize** s porovnáním obou koncertů a třemi volbami:
     - `🔄 Nahradit v Mém programu` (nahradí kolidující koncert novým, aby program zůstal bez kolizí),
     - `❌ Zrušit (ponechat původní)`,
     - `➕ Přesto uložit oba koncerty`.
   - Nad programem se zároveň zobrazuje stavový banner `#collisionBanner` se seznamem případných překryvů a tlačítky pro rychlé odebrání.
6. **Obsahově odlišná podstránka (`web/info.html`)**
   - Detailní průvodce areálem Stará Huť: doprava z nádraží, parkoviště P1, 100% Cashless platby a refundace, tabulka otevírací doby, zóny A/B/C a bezpečnostní pravidla.

---

## 2. Aktuální best practices a trendy v oblasti UX a designu a jak byly implementovány

| Trend / Best Practice | Jak byl konkrétně implementován v našem webu |
| :--- | :--- |
| **Always-Visible Navigation (Tab Bar namísto skrytého menu)** | Skryté hamburger menu často snižuje orientaci uživatelů. Na mobilu i desktopu proto držíme položky navigace viditelné přímo v lepivé hlavičce se zvýrazněním aktivní sekce. |
| **Mobile-First & Minimalistický úvod nad ohybem** | Úvodní obrazovka neplýtvá místem duplicitními boxy – na prvním zobrazení je ihned vidět navigace, název akce, vyhledávání i začátek programu. |
| **Rozlišení typů obsahu tvarem layoutu** | Časový harmonogram je řešen jako řádkový rozpis časů (`.program-row`), zatímco katalog interpretů jako mřížka foto-karet (`.artists-grid`), takže uživatel na první pohled ví, ve které sekci se nachází. |
| **Preventivní a aktivní řešení chyb (Error Prevention – Collision Modal)** | Místo pouhého pasivního varování aplikace aktivně zasáhne v okamžiku vzniku časové kolize a nabídne okamžitou náhradu koncertu na jedno kliknutí. |
| **Vysoký kontrast dle WCAG 2.0 AA & Sémantické HTML5 + JSON-LD** | Světlé pozadí `#f8fafc`/`#ffffff` s tmavým písmem `#0f172a` pro čitelnost venku na slunci, nativní prvky `<dialog>`, `<details>`, `<time>`, `<address>` a Schema.org (`Festival`, `FAQPage`). |

---

## 3. Co se proti prototypu změnilo a proč

1. **Přechod z černobílého drátěného prototypu na jednoduchý vizuální design (`web/css/style.css`):**
   - *Důvod:* Prototyp ze Cvičení 3 sloužil pro ověření struktury bez barev; ve Cvičení 4 jsme doplnili čistý světlý design a barevné oddělení sekcí.
2. **Odstranění hamburger menu a zeštíhlení úvodu stránky:**
   - *Důvod:* Po kontrole na mobilním náhledu byl horní blok s drobečkovou lištou a 4 statistickými kartami zbytečně roztažený a nebylo vidět, v jaké sekci uživatel je. Trvale viditelná lišta a kompaktní úvod problém vyřešily.
3. **Doplnění 62 reálných koncertních fotografií (`web/images/artists/`):**
   - *Důvod:* Náhodné zástupné obrázky nesouvisely s hudbou; byly proto nahrazeny reálnými fotografiemi koncertů, kapel, DJů a hudebníků podle žánru.
4. **Aktivní dialog pro řešení kolizí (`#collisionModal`) a zvýraznění koncertu při prokliku z detailu:**
   - *Důvod:* Pasivní štítek kolize uživateli nepomohl situaci vyřešit a proklik na scénu z modálního okna nezvýraznil konkrétní koncert. Nově dialog kolizi aktivně řeší a tlačítko `Ukázat tento koncert v harmonogramu →` přímo označí cílovou položku v rozpisu.
5. **Přidání samostatné podstránky (`web/info.html`):**
   - *Důvod:* Splnění požadavku Cvičení 4 na alespoň jednu obsahově odlišnou stránku propojenou hlavní navigací.

---

## 4. Jaké testy / kontroly jsme provedli

1. **Validace datové základny a 62 reálných fotografií (`python validate_data.py` + kontrola JPEG hlaviček):**
   - Ověřeno 3 dny, 3 scény, 62 unikátních interpretů a 62 vystoupení bez kolizí v datech a platnost všech 62 souborů `web/images/artists/art-01.jpg` – `art-62.jpg`.
2. **Kontrola syntaxe JavaScriptu a struktury HTML/CSS:**
   - `node --check web/js/app.js` a `node --check web/js/data.js` bez chyb.
   - Ověřeno párování tagů, unikátní `id` atributy v `web/index.html` a `web/info.html`, platné odkazy mezi stránkami a vyvážené závorky v `web/css/style.css`.
3. **Unit test algoritmu kolizí (`test_collisions.js` nad daty z `web/js/data.js`):**
   - Ověřena detekce překryvu na stejném dni (`day-1 21:30–23:00` vs. `22:15–23:45`), detekce kolizí přes půlnoc (`23:30–01:00` vs. `00:15–02:00`) i správné vyloučení kolizí mezi různými dny nebo po sobě jdoucími časy.

---

## 5. Použití AI a ověření AI výstupů

### Co jsme po AI chtěli (zadání pro AI)
1. **Navrhnout jednoduchý a přehledný design** nad drátěným prototypem ze Cvičení 3 (`web/css/style.css`).
2. **Rozklikávací detail s fotkou a informacemi:** Po kliknutí na libovolného interpreta nebo koncert v programu se otevře modální okýnko (`<dialog>`) s fotkou a detailem.
3. **Doplnit testovací fotky interpretů a kontrolu kolizí** v *Mém programu*, plus připravit obsahově odlišnou podstránku `web/info.html`.

### Jak jsme výstupy AI zkontrolovali a co jsme jí vrátili k přepracování
Při ruční kontrole vygenerovaného webu v prohlížeči (na desktopu i na mobilním náhledu) jsme odhalili několik zásadních UX/grafických problémů a nechali je AI přepracovat:

1. **Odmítnutí umělých a náhodných obrázků:**
   - *Problém:* AI nejdřív vygenerovala jen barevné obdélníky s iniciálami a na další požadavek „najdi testovací obrázky“ stáhla náhodné fotky z `picsum.photos` (kde byl např. skok do bazénu nebo pole s obilím místo hudebníků).
   - *Úprava:* Odmítli jsme to a požadovali reálné koncertní a hudební fotky odpovídající žánrům – nakonec bylo staženo a oříznuto 62 reálných fotek koncertů, kapel, DJů a hudebníků z Wikimedia Commons (namátkově jsme ověřili např. `art-01.jpg`, `art-11.jpg`, `art-21.jpg`).
2. **Zjednodušení nepřehledného úvodu a zrušení hamburger menu:**
   - *Problém:* Na pořízeném mobilním screenshotu byl horní blok přeplácaný (drobečková lišta, další štítek s datem, nadpis, 3 tlačítka a 4 velké statistické karty) a hlavní navigace byla zbytečně schovaná pod hamburger ikonou.
   - *Úprava:* Nechali jsme horní hlavičku udělat trvale viditelnou bez hamburger menu na mobilu i desktopu a úvod jsme zkrátili jen na název festivalu, datum/místo a vyhledávání.
3. **Jasné vizuální oddělení Harmonogramu a Účinkujících:**
   - *Problém:* Při scrollování nebylo na první pohled poznat, zda je uživatel v sekci *Účinkující* nebo v *Harmonogramu*, protože obě sekce měly podobné karty.
   - *Úprava:* Harmonogram byl předělán na řádkový rozpis časů (`.program-row`), zatímco Účinkující zůstali jako mřížka karet s velkými 16:9 fotkami a horní lišta zvýrazňuje právě prohlíženou sekci.
4. **Nejasné tlačítko „Zobrazit scénu v programu“ bez označení:**
   - *Problém:* V detailu interpreta nebylo zřejmé, co tlačítko dělá, a po kliknutí v programu nic neoznačilo.
   - *Úprava:* Tlačítko jsme nechali přejmenovat na *„📅 Ukázat tento koncert v harmonogramu →“*, které plynule odscrolluje přímo na koncert a výrazně jej označí (`.highlighted-concert` + štítek `📍 Právě vybraný koncert`).
5. **Pasivní kontrola kolizí („kolize jsou jen označené, o nic nejde“):**
   - *Problém:* První verze kontroly kolizí jen přidala na kartu červený štítek, ale kolidující koncert normálně uložila bez nutnosti cokoliv řešit.
   - *Úprava:* Vrátili jsme řešení k přepracování tak, aby při pokusu o uložení kolidujícího koncertu vyskočil dialog (`#collisionModal`), který porovná oba koncerty a nabídne uživateli akci: nahradit původní koncert, zrušit přidání, nebo vědomě uložit oba.
6. **Technické ověření dat a kódu:**
   - Průběžně jsme spouštěli `python validate_data.py` (62 interpretů, 62 vystoupení bez kolizí v datech), `node --check` nad JS soubory, kontrolu HTML/CSS struktury a jednotkový test intervalů kolizí včetně nočních časů po půlnoci.
