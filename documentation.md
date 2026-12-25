# Dokumentace projektu festivalového webu

<<<<<<< HEAD
=======
> **Předmět:** Webdesign
> **Projekt:** Aetheria Festival 2027
> **Tým:** Matyáš Přibyl, Jáchym Bláha, Vojtěch Lisec, Štěpán Petráš
> **Odkaz na repozitář:** [TODO: Odkaz]
>>>>>>> e313a318dc0977958cef4bfc9fde07428379f644


> **Předmět:** Web design  
> **Projekt:** Aetheria Festival 2027 
> **Tým:** Matyáš Přibyl, Jáchym Bláha, Vojtěch Lisec, Štěpán Petráš



## **1. Vývoj projektu a změny**



##### **Cvičení 2**

* Na cvičení 2 jsme si vytvořili soubory "project-specification.md" a "data.json"
* Vymysleli jsme v týmu typ festivalu a jeho hlavní charakteristiky
* Vygenerovaná data jsme zkontrolovali, aby odpovídala zadaným parametrům 
* Ve specifikaci projektu jsme navrhli i 3 uživatelské scénáře a popsali jsme informační architekturu, které se bude vytvořený web držet
* Pomocí AI jsme si nechali vytvořit datovou základnu pro námi specifikovaný hudební festival
* Festival měl předem dané podmínky: 	3 dny
 					2 scény

&#x09;				60 účinkujících

&#x09;				60 jednotlivých programových položek



##### **Cvičení 3**

* V tomto kroku byl podle předešlé specifikace vytvořený klikatelný protopyp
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
* Odlišení Harmonogramu a účinkujících - Harmonogram má nově řádkový rozpis časů, zatímco Účinkující jsou v mřížce karet s fotkami
* Aktivní řešení kolizí (#collisionModal) - Pasivní štítky neřešily kolize v programu dostatečně, takže při uložení kolidujícího koncertu v Mém programu nově vyskočí dialog s volbou náhrady, zrušení nebo ponechání obou 
* Nová podstránka web/info.html - Splnění požadavku na druhou obsahově odlišnou stránku. Obsahuje např. informace o dopravě, parkování, otevírací době nebo pravidla vstupu
* Sémantika - Použity prvky <dialog>, <details>, <time>, <address> a strukturovaná data Festival / FAQPage. 
* Validace dat - Všechna data jsme validovali přes vlastní Python script "python validate\_data.py"



##### **Cvičení 5** 

* SVG ikony - Všechny emotikony v HTML i JS byly nahrazeny 22 černými SVG ikonami (web/images/icons/)
* Přepínání pohledů místo zobrazení pod sebou - Sekce Harmonogram, Účinkující a Scény se nově přepínají z horní lišty a nezobrazují se pod sebou
* Vzhled vyhledávacího filtru - Ikona filtru nyní otevírá malé formulářové okénko s možnostmi filtrování
* Zdokonalení vyhledavače - Vyhledavač rovnou filtruje výsledky v reálném čase a shody vyznačuje žlutě díky využití <mark> a funkce highlightMatch() 
* Čistší vzhled karet - Řádky harmonogramu již nejsou ohraničeny barevně a karty Harmonogram i Účinkujících jsou hranaté





## 2\. Cross-review (Přijaté připomínky a jejich řešení)



|Připomínka oponentního týmu|Závažnost (Kritická / Významná / Drobná)|Rozhodnutí (Přijato / Odmítnuto)|Provedená změna / Zdůvodnění odmítnutí|
|-|-|-|-|
|*Nahrazení více kolidujících koncertů najednou*|*Významná*|*Přijato*|<br />*Místo "Přesto přidat oba koncerty" přepsat možnost přidání na "Přesto přidat i tuto událost"<br />*|
|<br />*Nejednotný vzhled karet v jednotlivých sekcích<br />*|*Drobná*|*Přijato*|*Sjednocení vzhledu karet*|
|<br />*Zbytečné tlačítko „Hotovo“ ve filtrech<br />*|*Drobná*|*Odmítnuto*|<br />*Tlačítko hotovo neslouží pro aplikaci filtrů ale pro potvrzení a zavření podokna. Nejedná se za nás o závadu<br />*|
|<br />*Kolizní upozornění v detailu interpreta<br />*|*Drobná*|*Odmítnuto*|<br />*Dvě různá upozornění zajištují, že si uživatel kolize všimne i když nedává pozor, není závadné v používání<br />*|
|<br />*Nesoulad v popisu délky festivalu<br />*|*Významná*|*Přijato*|<br />*Změna z popisu festivalu v datovém souboru z "Čtyřdenní" na "Třídenní"<br />*|
|<br />*Rozdílné označení místa konání<br />*|*Významná*|*Přijato*|<br />*Sjednocení adresy v projektu na "Dolní Vítkovice"<br />*|
|<br />*Interpret bez vystoupení v harmonogramu<br />*|*Drobná*|*Přijato*|*Interpretovi "Snění za Dne" přiděleno vystoupení*|



## 

## 3\. Postup práce a technické řešení

### 3.1 Jednotlivé fáze projektu

1. **Fáze 1 (Cvičení 1–2):** Návrh identity festivalu, informační architektury, uživatelských scénářů a příprava strukturované datové základny (`data.json`).
2. **Fáze 2 (Cvičení 3):** Low/mid-fidelity prototypování s důrazem na mobile-first a průchod klíčovými scénáři.
3. **Fáze 3 (Cvičení 4):** Klient-side implementace (sémantické HTML5, Vanilla CSS s moderními design tokeny, JavaScript).
4. **Fáze 4 (Cvičení 5–6):** Cross-review jiného týmu, expertní hodnocení metodikami, finální ladění a WCAG/SEO audit.

### 3.2 Zásadní návrhová a technická rozhodnutí

* **Client-side architektura:** Žádný backend, Node.js ani build proces (spustitelné přímo v prohlížeči).
* **Státová data:** Ukládání oblíbených položek programu do `localStorage`.
* **Sémantika \& Přístupnost:** Důsledné použití elementů `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<time>`, `<address>`, `<footer>`. Kontrola kontrastu a klávesnicové navigace dle WCAG 2.0 AA.

### 3.3 SEO, AEO a GEO optimalizace (AI Search Engine Optimization)

<!-- 
TODO: Popište, jak jste implementovali optimalizaci pro AI agenty a moderní vyhledávače.

* **Strukturovaná data (Schema.org / JSON-LD):** Označení události `Festival`, `MusicEvent`, `Place` a `PerformingGroup`.
* **Sémantický obsah:** Jasná hierarchie nadpisů (h1 -> h2 -> h3), konkrétní meta description a title pro každou stránku.
* **AI Agent-friendly struktura:** Přehledná data bez zbytečných skrytých elementů usnadňující extrakci pro AI asistenty.



### **3.4 Týmová spolupráce**

* **Komunikace a koordinace**

  * Průběžná komunikace probíhala mimo cvičení přes Discord skupinu, kde jsme postupně sdíleli nápady a scházeli se na prodiskutování dalších kroků. Celý projekt byl tvořen přes GitHub tak, abychom do něj mohli všichni rovnou propisovat změny a zároveň měli uložené předchozí verze pro případné využití. 
* **Způsob práce**

  * Práce byla vždy rozdělena do dílčích úkolů podle jednotlivých fází projektu podle jednotlivých cvičení - tedy práce na zlepšení podle specifikací pro každé další cvičení. Každý člen týmu se podílel na své části a zároveň jsme si výstupy průběžně vzájemně kontrolovali a diskutovali o nich.
* **Rozdělení hlavních oblastí projektu**

  * Koordinace projektu, struktura dat (data.json) a kontrola konzistence
  * UI/UX návrh, informační architektura, prototyp a vizuální sjednocení
  * Frontend implementace (sémantika HTML5, CSS a responzivita)
  * JavaScriptová logika (filtry, vyhledávání, localStorage, kolize) a testování



## 4\. Protokol o použití generativní AI

### **4.1 Použité nástroje a účel**

* *Gemini AI (Model Helium) - Používán především při tvorbě Cross-review a dokumentace na návrh struktury a kontrolu* 



### **4.2 Reprezentativní příklady promptů**

* *Potřebujeme vytvořit dokumentaci k našemu projektu na Web design. Navrhni mi prosím osnovu, od které se můžeme odpíchnout. Potřebujeme do ní zapracovat popis projektu, rozdíly mezi jednotlivými fázemi projektu, zapracování Cross-review, popis našeho postupu a Využití AI v projektu.*



### 4.3 Kontrola výstupů a odmítnuté návrhy

* *\[TODO: Uveďte konkrétní chyby, které AI udělala a jak jste je detekovali a opravili]*



### 4.4 Vlastní kritické zhodnocení přínosu AI

* *\[TODO: Shrnutí, v čem AI pomohla (úspora času při tvorbě textů/dat) a kde selhávala (konzistence, prostorová logika, WCAG detaily)]*

