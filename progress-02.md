# Průběžná zpráva k Cvičení 3 (`progress-02.md`)

> **Předmět:** Webdesign  
> **Projekt:** Aetheria Festival 2027  
> **Tým:** Matyáš Přibyl, Vojtěch Lisec, Jáchym Bláha, Štěpán Petráš  
> **Cvičení:** ST 17:30 (sudý týden)  
> **Výstup:** Interaktivní vibe-kódovaný prototyp (`web/index.html` + `prototype/index.html`, spustitelný přímo v prohlížeči bez instalace)

---

## 1. Seznam navržených interaktivních funkcí

Web je navržen přístupem **mobile-first** (jako kapesní průvodce návštěvníka přímo v areálu i plánovač před akcí na desktopu) a obsahuje **5 interaktivních funkcí** (minimum v zadání jsou 3):

1. **Kombinované filtrování harmonogramu podle dne a scény**
   - Přepínání mezi dny (`Všechny dny`, `Pátek 25. 6.`, `Sobota 26. 6.`, `Neděle 27. 6.`) v kombinaci s výběrem scény (`Apex Main Stage`, `Neon Haven`, `Forest Sanctuary`) a automatickým chronologickým řazením včetně nočních setů po půlnoci (`00:00–04:00`).
   - Součástí je stavový řádek s počtem zobrazených vystoupení a tlačítko pro rychlé zrušení filtrů.
2. **Osobní program („⭐ Můj program“) s trvalým uložením v prohlížeči (`localStorage`)**
   - Návštěvník si může jedním kliknutím uložit nebo odebrat libovolné vystoupení (z programu, z výsledků vyhledávání i z detailu interpreta).
   - Počet uložených koncertů se živě propisuje do odznaku v hlavní navigaci i do přepínače `⭐ Jen můj program`, který vyfiltruje pouze uživatelův osobní harmonogram.
3. **Okamžité fulltextové vyhledávání s přímým zobrazením času a scény**
   - Vyhledávací pole filtruje v reálném čase (při psaní) napříč názvy kapel, žánry, zeměmi původu a scénami.
   - Přímo ve výsledku vyhledávání uživatel okamžitě vidí den, přesný čas (`start_time – end_time`) a scénu vystoupení, a může si koncert rovnou uložit do *Mého programu* nebo otevřít detail interpreta.
4. **Kontextové zobrazení detailu interpreta a vystoupení (modální okno `<dialog>`)**
   - Kliknutím na libovolného interpreta v programu, v seznamu účinkujících nebo ve vyhledávání se bez opuštění stránky otevře kontextový detail (`<dialog>`) s biografií, žánrem, zemí původu, přesným časem a místem vystoupení, kapacitou scény a akčními tlačítky.
5. **Filtrování seznamu 62 účinkujících podle žánrových kategorií a propojení scén**
   - Přehled 62 interpretů umožňuje rychlé filtrování (`Všichni`, `Headlineři`, `Rock, Indie & Alternative`, `Synthwave & Elektronika`, `Acoustic, Folk & Ambient`, `CZ & SK scéna`) a v sekci *Místa a scény* lze jedním kliknutím přejít na harmonogram vybraného pódia.

---

## 2. Vazba funkcí na uživatelské potřeby a scénáře

| Interaktivní funkce | Cílová skupina (Persona) | Řešená uživatelská potřeba a vazba na scénář |
| :--- | :--- | :--- |
| **Filtr programu (Den + Scéna)** + **Osobní program (`localStorage`)** | **Martin (24 let, hudební nadšenec)** – používá web na mobilu přímo v areálu | **Scénář 1:** Martin stojí u vstupu a chce rychle najít pátečního headlinera na hlavní scéně (*The Midnight Echoes*) a uložit si ho do vlastního výběru bez registrace. |
| **Okamžité vyhledávání s časem a scénou** | **Tereza (34 let, víkendová návštěvnice)** – hledá konkrétní kapelu | **Scénář 2:** Tereza zadá do vyhledávání *CyberPulse* a do 5 sekund přímo v kartě výsledku vidí: **Pátek 25. 6., 22:15–23:45, scéna Neon Haven (Krytá hala)**. |
| **Kontextový detail interpreta (`<dialog>`) a filtr účinkujících** | **Martin & Tereza** – objevování line-upu před akcí na desktopu i mobilu | Potřeba zjistit o neznámé kapele více informací (žánr, země, bio) a okamžitě vědět, kdy a kde hraje, aniž by uživatel ztratil pozici v rozscrollovaném programu. |
| **Strukturované praktické info & FAQ akordeon (`<details>`)** | **Lukáš (29 let, přespolní návštěvník)** – plánuje cestu autem z jiného města | **Scénář 3:** Lukáš na PC před odjezdem rychle najde polohu a kapacitu **parkoviště P1 (1 200 míst)** a pravidla **100% cashless čipových náramků** bez nutnosti pročítat dlouhé souvislé texty. |

---

## 3. Co bylo ověřováno a jak

1. **Průchod klíčovými uživatelskými scénáři (Walkthrough test na mobilním a desktopovém viewportu):**
   - **Scénář 1 (Uložení koncertu):** Otestováno na šířce 375 px (iPhone SE/13) i 1440 px (Desktop). Přepnutí filtru na *Pátek 25. 6.* + *Apex Main Stage* -> nalezení *The Midnight Echoes (21:30–23:00)* -> kliknutí na `☆ Uložit` -> ověřeno uložení do `localStorage` (přežije obnovení stránky `F5`) a aktualizace čítače `⭐ Můj program (1)`.
   - **Scénář 2 (Rychlé vyhledání CyberPulse):** Změřen čas průchodu – po napsání `"Cyber"` do vyhledávacího pole se okamžitě zobrazí karta *CyberPulse* s údaji *Pátek 25. 6. | 22:15 – 23:45 | Scéna: Neon Haven (Krytá hala)*.
   - **Scénář 3 (Parkování a Cashless):** Ověřena viditelnost karet *Doprava a parkování (P1)* a *Cashless platby* a funkčnost rozbalovacích otázek v sekci FAQ.
2. **Kontrola responzivity (Mobile-First) a přístupnosti:**
   - Ověřeno v Chrome DevTools (šířky `320px`, `375px`, `768px`, `1280px`) – nikde nevzniká horizontální přetékání (`overflow-x`), ovládací prvky mají dostatečnou dotykovou plochu a navigace se na mobilu skládá do přístupného hamburger menu (`aria-expanded`).
3. **Kontrola spustitelnosti bez instalace (`file://` protokol):**
   - Ověřeno přímým otevřením souboru `web/index.html` dvojklikem z průzkumníku souborů (bez lokálního serveru) – data se spolehlivě načítají ze synchronizovaného souboru `web/js/data.js`, který je automaticky odvozen z `data.json`.

---

## 4. Použití AI a ověření AI výstupů

### K čemu jsme AI použili
- Pomocí generativní AI (vibe-coding) jsme na základě naší `project-specification.md` a `data.json` nechali vygenerovat klikatelný low-/mid-fidelity drátěný prototyp webu (`web/index.html`, `web/css/style.css`, `web/js/app.js` a `prototype/index.html`) bez finálního grafického designu, se zaměřením na informační hierarchii, mobile-first rozložení a interaktivní funkce.

### Jak jsme výstup ověřili a co jsme museli v prototypu opravit
Vygenerovaný prototyp jsme otevřeli v prohlížeči, prošli podle zadání klíčové scénáře na mobilním i desktopovém zobrazení a nechali opravit chyby, které první verze vygenerovaného prototypu měla:

1. **Nefunkční mobilní menu (`main-nav` vs. `mainNav`):**
   - První verze prototypu měla v `index.html` element `<nav id="main-nav">`, ale v `app.js` hledala `getElementById('mainNav')`, takže hamburger menu na mobilu nešlo otevřít. Opraveno sjednocením ID.
2. **Neúplné výsledky vyhledávání pro Scénář 2 (`CyberPulse`):**
   - Vyhledávání v první verzi vypisovalo jen název kapely a žánr bez dne, času a scény vystoupení. Upraveno tak, aby výsledek rovnou ukazoval den (`Pátek 25. 6.`), čas (`22:15–23:45`), scénu (`Neon Haven`) a tlačítko pro uložení do programu.
3. **Chybějící detail interpreta a omezení výpisu na 24 kapel:**
   - V první verzi nešlo v programu ani v seznamu účinkujících rozkliknout detail kapely a zobrazovalo se jen prvních 24 z 62 interpretů. Doplněno modální okno (`<dialog>`) s detailem interpreta a tlačítko + filtry pro zobrazení všech 62 účinkujících.
4. **Řazení nočních koncertů po půlnoci (`00:15–04:00`):**
   - Koncerty začínající po půlnoci se řadily na začátek dne před odpolední program. Upraveno tak, aby časy po půlnoci navazovaly na konec daného festivalového dne.
5. **Načítání dat bez nutnosti spouštět lokální server (`file://`):**
   - Přímé načítání `fetch('data.json')` prohlížeč při otevření souboru dvojklikem z disku blokoval kvůli CORS. Data proto načítáme ze souboru `web/js/data.js` odvozeného z `data.json`, takže prototyp funguje okamžitě dvojklikem bez instalace.

