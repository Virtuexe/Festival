# Dokumentace projektu festivalového webu

> **Předmět:** Webdesign  
> **Projekt:** Aetheria Festival 2027  
> **Tým:** Matyáš Přibyl, Jáchym Bláha, Vojtěch Lisec, Štěpán Petráš  
> **Odkaz na repozitář:** https://github.com/Virtuexe/Festival



## **1. Vývoj projektu a změny**



##### **Cvičení 2**

* Na cvičení 2 jsme si vytvořili soubory "project-specification.md" a "data.json"
* Vymysleli jsme v týmu typ festivalu a jeho hlavní charakteristiky
* Vygenerovaná data jsme zkontrolovali, aby odpovídala zadaným parametrům 
* Ve specifikaci projektu jsme navrhli i 3 uživatelské scénáře a popsali jsme informační architekturu, které se bude vytvořený web držet
* Pomocí AI jsme si nechali vytvořit datovou základnu pro námi specifikovaný hudební festival
* Festival splňuje zadané minimální limity (min. 3 dny, 2 scény, 60 účinkujících, 60 programových položek) – konkrétně jsme navrhli **3 dny, 3 scény, 62 účinkujících a 62 (po cross-review 63) programových položek**.



##### **Cvičení 3**

* V tomto kroku byl podle předešlé specifikace vytvořený klikatelný prototyp
* **Byl vytvořen mobile-first prototyp s 5 interaktivními funkcemi**

  * Filtrování programu podle dní, scény a času (noční vystoupení)
  * Osobní program, který se ukládá do localStorage
  * Okamžité vyhledávání podle názvů kapely, žánru nebo scény
  * Kontextový detail (<dialog>) obsahující bližší informace o konkrétním interpretovi
  * Filtrování interpretů podle různých kategorií a přímý proklik ze scény na harmonogram
* **Opravené chyby po kontrole**

  * Mobilní menu - Sjednoceno ID main-nav a mainNav, aby šlo menu otevřít pomocí hamburger tlačítka
  * Vyhledávání - Doplnění vyhledávání pomocí dne, času a scény
  * Účinkující a detail - Doplněn <dialog> detail interpreta a zobrazení všech 62 kapel místo původních 24
  * Noční sety a spuštění - Koncerty po půlnoci (00:15–04:00) přesunuty na konec dne a přidán web/js/data.js, aby web fungoval i při přímém otevření přes file://



##### **Cvičení 4**

* Přechod z pouhého wireframu na plnohodnotnou implementaci
* Světlý vizuální design - Přidána vizuální stránka, která splňuje kontrast podle standardu WCAG 2.0 AA (světlé pozadí a tmavý text) pro čitelnost venku na slunci a barevné odlišení sekcí
* Vždy viditelná navigace a zjednodušený úvod - Zrušeno hamburger menu ve prospěch sticky hlavičky s aktivním zvýrazněním sekce. Horní blok s názvem, termínem/místem a vyhledávačem byl zjednodušen, protože při zobrazení na mobilu působil přeplácaně
* Odlišení Harmonogramu a Účinkujících - Harmonogram má nově řádkový rozpis časů, zatímco Účinkující jsou v mřížce karet s fotkami
* Aktivní řešení kolizí (#collisionModal) - Pasivní štítky neřešily kolize v programu dostatečně, takže při uložení kolidujícího koncertu v Mém programu nově vyskočí dialog s volbou náhrady, zrušení nebo ponechání obou 
* Nová podstránka web/info.html - Splnění požadavku na druhou obsahově odlišnou stránku. Obsahuje např. informace o dopravě, parkování, otevírací době nebo pravidla vstupu
* Sémantika - Použity prvky \<dialog\>, \<details\>, \<ime\>, \<address\> a strukturovaná data Festival / FAQPage. 
* Validace dat - Všechna data jsme validovali přes vlastní Python script "python validate\_data.py"



##### **Cvičení 5** 

* SVG ikony - Všechny emotikony v HTML i JS byly nahrazeny 22 černými SVG ikonami (web/images/icons/)
* Přepínání pohledů místo zobrazení pod sebou - Sekce Harmonogram, Účinkující a Scény se nově přepínají z horní lišty a nezobrazují se pod sebou
* Vzhled vyhledávacího filtru - Ikona filtru nyní otevírá malé formulářové okénko s možnostmi filtrování
* Zdokonalení vyhledávače - Vyhledávač rovnou filtruje výsledky v reálném čase a shody vyznačuje žlutě díky využití `<mark>` a funkce `highlightMatch()` 
* Čistší vzhled karet - Řádky harmonogramu již nejsou ohraničeny barevně a karty Harmonogramu i Účinkujících jsou hranaté

##### **Cvičení 6 (Zapracování Cross-Review)**

* Po oponentním hodnocení ze Cvičení 5/6 jsme zapracovali 5 ze 7 připomínek (konkrétní přehled přijatých a odmítnutých bodů je v tabulce v sekci **2. Cross-review** níže).
* Základní identita, 3 dny, 3 scény, 62 interpretů, informační architektura i všechny 3 uživatelské scénáře ze specifikace z Cvičení 2 zůstaly zachovány (odchylka nepřesahuje cca 15 % – přidána byla jen samostatná podstránka `info.html` a opravy z cross-review).





## 2\. Cross-review (Přijaté připomínky a jejich řešení)



| Připomínka oponentního týmu | Závažnost (Kritická / Významná / Drobná) | Rozhodnutí (Přijato / Odmítnuto) | Provedená změna / Zdůvodnění odmítnutí |
| :--- | :--- | :--- | :--- |
| *Nahrazení více kolidujících koncertů najednou* | *Významná* | *Přijato* | *V dialogu `#collisionModal` umožněno nahradit jednotlivé koncerty samostatně; tlačítko ponechání přejmenováno na „Přesto přidat i tuto událost“* |
| *Nejednotný vzhled karet v jednotlivých sekcích* | *Drobná* | *Přijato* | *Sjednocení vzhledu karet (`.stage-card`, `.info-card`, `.faq-container` na hranaté rohy `border-radius: 0`)* |
| *Zbytečné tlačítko „Hotovo“ ve filtrech* | *Drobná* | *Odmítnuto* | *Tlačítko hotovo neslouží pro aplikaci filtrů, ale pro potvrzení a zavření podokna. Nejedná se za nás o závadu* |
| *Kolizní upozornění v detailu interpreta* | *Drobná* | *Odmítnuto* | *Dvě různá upozornění zajišťují, že si uživatel kolize všimne, i když nedává pozor; není závadné v používání* |
| *Nesoulad v popisu délky festivalu* | *Významná* | *Přijato* | *Změna popisu festivalu v datovém souboru z „Čtyřdenní“ na „Třídenní“* |
| *Rozdílné označení místa konání* | *Významná* | *Přijato* | *Sjednocení názvu místa v projektu i JSON-LD na „Industriální areál Stará Huť (Dolní Vítkovice)“* |
| *Interpret bez vystoupení v harmonogramu* | *Drobná* | *Přijato* | *Interpretovi „Snění za Dne“ (`art-38`) přiděleno vystoupení v neděli na Apex Main Stage (13:30–14:30)* |

## 3. Postup práce a technické řešení

### 3.1 Jednotlivé fáze projektu

1. **Fáze 1 (Cvičení 1–2):** Návrh identity festivalu, informační architektury, uživatelských scénářů a příprava strukturované datové základny (`data.json`).
2. **Fáze 2 (Cvičení 3):** Low/mid-fidelity prototypování s důrazem na mobile-first a průchod klíčovými scénáři.
3. **Fáze 3 (Cvičení 4):** Klient-side implementace (sémantické HTML5, Vanilla CSS s moderními design tokeny, JavaScript).
4. **Fáze 4 (Cvičení 5–6):** Cross-review jiného týmu, expertní hodnocení metodikami, finální ladění a WCAG/SEO audit.

### 3.2 Zásadní návrhová a technická rozhodnutí

* **Client-side architektura:** Žádný backend, Node.js ani build proces (spustitelné přímo v prohlížeči).
* **Stavová data:** Ukládání oblíbených položek programu do `localStorage`.
* **Sémantika a přístupnost:** Důsledné použití elementů `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<time>`, `<address>`, `<footer>`. Kontrola kontrastu a klávesnicové navigace dle WCAG 2.0 AA.
* **Použité nástroje:** Editor Antigravity / VS Code, Git & GitHub (`Virtuexe/Festival`), Discord, Python (`validate_data.py`, `generate_sample_data.py`), Node.js (`node --check`) a prohlížeč (DevTools).

### 3.3 SEO, AEO a GEO optimalizace (AI Search Engine Optimization)

Aktuální trendy a best practices v oblasti SEO, AEO/GEO a přístupnosti jsme dohledali v dokumentaci Schema.org, Google Search Central a WCAG 2.0 a implementovali je takto:

* **Strukturovaná data (Schema.org / JSON-LD):** Na `web/index.html` označení události `Festival` (včetně `Place` a `PostalAddress`) a na `web/info.html` označení `FAQPage` pro přímé odpovědi vyhledávačům a AI asistentům.
* **Sémantický obsah:** Jasná hierarchie nadpisů (`h1` -> `h2` -> `h3`), konkrétní `meta description` a `<title>` pro obě stránky (`index.html` i `info.html`).
* **AI Agent-friendly struktura:** Přehledný sémantický obsah bez skrytých textů, s přímým vypisováním klíčových faktů (datum, místo, časy koncertů, parkování, cashless).



### **3.4 Týmová spolupráce**

* **Komunikace a koordinace**

  * Průběžná komunikace probíhala mimo cvičení přes Discord skupinu, kde jsme postupně sdíleli nápady a scházeli se na prodiskutování dalších kroků. Celý projekt byl průběžně verzován přes Git a ukládán na GitHub tak, abychom do něj mohli všichni rovnou nahrávat změny (commitovat), sdílet aktuální stav a měli uložené předchozí verze pro případné vrácení.
* **Způsob práce**

  * Práce se nedělila striktně na samostatné technické role, ale rozdělovala se průběžně podle jednotlivých cvičení a konkrétních výstupů. Každý člen týmu si bral na starost dílčí úkoly pro dané cvičení a společně jsme si výstupy kontrolovali a připomínkovali.
* **Rozdělení hlavních oblastí projektu**

  * **Specifikace, data a implementace webu:** návrh zadání a datové základny (`project-specification.md`, `data.json`), tvorba prototypu a webu (`HTML`/`CSS`/`JS`), technické ladění a správa GitHub repozitáře
  * **UX/UI připomínkování a průběžné výstupy:** testování scénářů na mobilu i desktopu, návrhy úprav přehlednosti a příprava průběžných zpráv (`progress-02.md` až `progress-04.md`)
  * **Cross-review cizího projektu:** průchod scénářů přiděleného webu, provedení expertního hodnocení a sepsání výstupu `review.md`
  * **Finální dokumentace a prezentace:** kompletace a kontrola `documentation.md`, zanesení výsledků cross-review, hlídání souladu se zadáním a příprava prezentací na cvičení



## 4\. Protokol o použití generativní AI

### **4.1 Použité nástroje a účel**

* **Gemini AI (v editoru Antigravity):** Používán pro:
  * návrh a vygenerování datové základny (`generate_sample_data.py` -> `data.json`, `web/js/data.js`),
  * tvorbu drátěného prototypu (`prototype/index.html`, `web/`) a finální responzivní implementace (`web/index.html`, `web/info.html`, `web/css/style.css`, `web/js/app.js`),
  * stažení a úpravu 62 reálných koncertních fotografií a 22 černých SVG ikon,
  * přípravu průběžných zpráv (`progress-02.md` až `progress-04.md`), kontrolu formální struktury cross-review a sepsání finální dokumentace (`documentation.md`).

### **4.2 Reprezentativní příklady promptů**

* **První prototyp a jednoduché spuštění:** *„Připrav projekt na Cvičení 3, jestli něco není hotové tak to dodělej. Udělej mi jednoduchý způsob, jak zapnu aplikaci bez instalace a serveru.“*
* **Konkrétní UX feedback po kontrole mobilního zobrazení:** *„Není jasně vidět, jestli jsem v sekci Účinkující nebo v Harmonogramu. Tlačítko Zobrazit scénu v programu nechápu, co dělá – mělo by konkrétní položku označit. Kolize jsou jen označené a nejde s nimi nic dělat. Používej reálné obrázky místo vymyšlených a header by měl být pořád viditelný i bez hamburger menu.“*
* **Přepracování filtrů, ikon a rozvržení:** *„Stáhni černé SVG a zaměň všechny emotikony. Vyhledávač nebude mít svůj tab, ale bude normálně filtrovat a žlutě označovat, kde daný text vidí. Filtr bude jen ikona vedle vyhledávače a otevře malé formulářové okénko. Harmonogram a Účinkující nebudou pod sebou, ale přepínají se podle výběru a karty budou hranaté.“*
* **Kontrola cross-review a úprava dokumentace:** *„Barevný kontrast a detaily přístupnosti z `review.md` vyhoď – je to zbytečně detailní a navíc jsme to netestovali. Rozdělení týmové práce v `documentation.md` uprav podle pravdy, jak jsme si úkoly reálně brali podle cvičení.“*



### 4.3 Kontrola výstupů a odmítnuté návrhy

Každý výstup AI jsme kontrolovali v prohlížeči (desktop i mobilní zobrazení) a pomocí skriptů (`validate_data.py`, `node --check`, kontrola HTML/CSS vazeb). Během celé práce jsme odhalili a odmítli či nechali opravit tyto konkrétní chyby AI:

* **Vymyšlený údaj v dokumentaci:** AI do `project-specification.md` dopsala nepravdivé tvrzení o „35 interpretech v prvním návrhu“. Při kontrole jsme to odhalili jako smyšlený detail a vrátili specifikaci do původního stavu.
* **Chyby prvního prototypu:** Nesoulad ID (`main-nav` vs. `mainNav`), kvůli kterému nefungovalo mobilní menu; vyhledávání bez dne/času/scény; řazení nočních setů (`00:15–04:00`) před odpolední program; a omezení výpisu na 24 z 62 kapel.
* **Nevhodné obrázky:** Odmítli jsme jak první vygenerované barevné obdélníky s iniciálami, tak náhodné fotky z `picsum.photos` (např. bazén nebo pole) a nechali stáhnout 62 reálných koncertních a hudebních fotografií z Wikimedia Commons.
* **Nepřehledný mobilní úvod a schovaná navigace:** Na základě kontroly mobilního screenshotu jsme odmítli zbytečně roztažený úvod se 4 statistickými boxy a skryté hamburger menu – hlavička je nyní vždy viditelná a sekce *Harmonogram*, *Účinkující* a *Scény* se přepínají z lišty místo řazení pod sebou.
* **Pasivní kontrola kolizí a nejasný proklik:** Původní kolize jen přidaly štítek bez možnosti řešení a tlačítko *„Zobrazit scénu v programu“* nic neoznačilo. Nahradili jsme to aktivním dialogem `#collisionModal` (včetně individuálního nahrazení při více kolizích), zvýrazněním vybraného koncertu, nahrazením emoji černými SVG ikonami a přímým vyhledáváním se žlutým označením shody.
* **Odmítnutí vymyšlených tvrzení v cross-review a úklid dokumentace:** V `review.md` k cizímu projektu jsme odmítli a smazali AI doplněné detaily přístupnosti a kontrastu, které jsme sami netestovali. V našem `documentation.md` jsme pak opravili neuzavřený HTML komentář v sekci `3.3` a odstranili zmínku o JSON-LD typech (`MusicEvent`, `PerformingGroup`), které na webu reálně nejsou.

### 4.4 Vlastní kritické zhodnocení přínosu AI

* **V čem AI pomohla:** Výrazně zrychlila generování 62 fiktivních interpretů a bezkolizního rozpisu (`generate_sample_data.py`), sestavení sémantické struktury HTML5, ladění responzivního CSS, stažení/ořez fotografií i SVG ikon a implementaci klientského JavaScriptu (filtry, `localStorage`, vyhledávání, kontrola kolizí).
* **Kde AI selhávala:** Bez přesného zadání měla tendenci přidávat zbytečný vizuální balast (přehlcený úvod, zaoblené karty i tam, kde nebyly potřeba, nebo skryté menu), při tvorbě struktury dokumentace si domýšlela kroky, které jsme třeba vůbec nedělali a nedokázala sama odhadnout ergonomii rozhraní bez našeho vizuálního posouzení na mobilu a přímých připomínek. Za finální podobu i kontrolu všech faktů proto musel vždy ručit tým.

