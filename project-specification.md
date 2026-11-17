# Projektová specifikace festivalu (Cvičení 2)

> **Předmět:** Webdesign  
> **Projekt:** Aetheria Festival 2027  
> **Tým:** Matyáš Přibyl, Vojtěch Lisec, Jáchym Bláha, Štěpán Petráš
> **Cvičení:** sudý 17:30  
> **Výstupy:** `project-specification.md`, `data.json`  

## 1. Identita festivalu

Název: Aetheria Festival 2027  
Ročník: 4. ročník  
Lokalita: Industriální areál Stará Huť, Ostrava (Dolní Vítkovice)  
Datumový rozsah: 25. 6. – 27. 6. 2027 (pátek–neděle, 3 dny hudebního programu)  
Charakter festivalu: Letní multižánrový hudební festival pod širým nebem se zaměřením na živé koncerty, odpočinkové zóny a doprovodný kulturní program  
Hlavní žánry a témata: Rock, pop, indie, elektronická hudba a alternativní scéna  

## 2. Účel webu

### K čemu web slouží
Web slouží jako informační a praktický průvodce festivalem. Před akcí umožňuje návštěvníkům projít program, poslechnout si kapely a naplánovat návštěvu. Během festivalu funguje v mobilu jako rychlý přehled harmonogramu a areálu přímo na místě.

### Hlavní cíle
- Poskytnout přehledný časový harmonogram pro 3 dny a 3 scény.
- Umožnit sestavení vlastního výběru koncertů (Můj program) bez nutnosti registrace.
- Zodpovědět organizační otázky (doprava, parkování, cashless systém, ubytování).

### Důležité akce uživatelů
- Filtrovat program podle dne a scény.
- Vyhledávat kapely podle názvu.
- Ukládat a odebírat vystoupení z vlastního programu.
- Zobrazit detail interpreta s časem a scénou vystoupení.
- Vyhledat organizační informace a odpovědi v FAQ.

## 3. Cílové skupiny

### 1. Hudební nadšenec (Martin, 24 let)
- **Potřeby:** Zjistit přesný harmonogram a vyhnout se překryvům oblíbených kapel.
- **Očekávání:** Rychlý mobilní web, spolehlivé filtry scén a okamžitá odezva.
- **Potřebné funkce:** Filtrování programu, tlačítko pro uložení do vlastního programu, detail interpreta s časem vystoupení.

### 2. Víkendová návštěvnice (Tereza, 34 let)
- **Potřeby:** Zjistit dopravu, parkování, nabídku jídla a způsob placení.
- **Očekávání:** Přehledné a strukturované praktické informace bez zbytečných textů.
- **Potřebné funkce:** Sekce praktických informací, FAQ akordeon, mapa areálu.

### 3. Přespolní návštěvník (Lukas, 29 let)
- **Potřeby:** Informace o příjezdu z nádraží, otevírací době akreditací a zázemí kempu.
- **Očekávání:** Jasné instrukce k příjezdu, pravidla stanového městečka a bezhotovostních plateb.
- **Potřebné funkce:** Sekce Ubytování a kemp, instrukce k MHD, přehled cashless systému.

## 4. Informační architektura

### 4.1 Struktura webu (Sitemap)

```text
[Domovská stránka (index.html)]
├── [Program (#program)] — filtry podle dnů a scén + filtr Můj program
├── [Účinkující (#artists)] — seznam 62 interpretů + detailní profilová karta
├── [Scény (#stages)] — přehled 3 scén (kapacity, zázemí, umístění)
├── [Praktické info (#info)] — doprava, parkování, cashless, kemp, FAQ
├── [Vyhledávání (#search)] — rychlý dynamický filtr v reálném čase
└── [Patička] — kontakty, sociální sítě, organizační informace
```

### 4.2 Hlavní navigace a vztahy mezi částmi
- **Fixní záhlaví:** Logo (návrat nahoru) | `Domů` | `Program` | `Účinkující` | `Scény` | `Praktické info` | `Můj program (počet)`.
- **Provázanost entit (Cross-linking):**
  - **Program ↔ Účinkující:** Kliknutím na interpreta v programu se otevře jeho detail (a z detailu interpreta je odkaz na čas a scénu vystoupení).
  - **Program ↔ Scény:** Každá položka programu je jednoznačně přiřazena ke konkrétní scéně.

### 4.3 Popis jednotlivých částí
- **Úvodní stránka:** Úvodní panel s datem, lokalitou, odpočtem a hlavními lákadly festivalu.
- **Program:** Interaktivní harmonogram řazený podle časové osy s filtry dnů a scén.
- **Účinkující (Seznam a detail):** Přehled interpretů s fotkou, žánrem, zemí původu a biografií.
- **Místa / Scény:** Informace o pódiích: Apex Main Stage (7 500 osob), Neon Haven (3 000 osob), Forest Sanctuary (1 500 osob).
- **Praktické informace:** Sekce dopravy, parkování, cashless systému a akordeon s často kladenými dotazy (FAQ).
- **Interaktivní části:** Osobní záložka Můj program ukládaná v prohlížeči (localStorage), okamžité vyhledávání.

## 5. Uživatelské scénáře

### Scénář 1: Uložení koncertu do osobního programu
- **Typ uživatele:** Hudební nadšenec (Martin) na mobilním telefonu.
- **Cíl:** Najít pátečního headlinera na hlavní scéně a uložit si ho do svého programu.
- **Výchozí situace:** Uživatel stojí u vstupu do areálu a otevírá web na mobilu.
- **Očekávaný výsledek:** Zvolí pátek a scénu Apex Stage, klikne na ikonu uložení u kapely The Midnight Echoes. Koncert se uloží do paměti prohlížeče a na záložce Můj program naskočí počet 1.

### Scénář 2: Rychlé vyhledání interpreta a scény
- **Typ uživatele:** Víkendová návštěvnice (Tereza), která hledá kapelu CyberPulse.
- **Cíl:** Zjistit den, přesný čas a pódium, kde interpret hraje.
- **Výchozí situace:** Uživatelka je na hlavní stránce webu.
- **Očekávaný výsledek:** Do vyhledávače napíše CyberPulse, okamžitě se vyfiltruje výsledek: Pátek 22:15–23:45, scéna Neon Haven. Zjištěno do 5 sekund.

### Scénář 3: Zjištění způsobu placení a parkování
- **Typ uživatele:** Přespolní návštěvník (Lukas) plánující cestu autem.
- **Cíl:** Ověřit pravidla parkování a zjistit, zda lze v areálu platit hotovostí nebo kartou.
- **Výchozí situace:** Uživatel sedí u PC před odjezdem na festival.
- **Očekávaný výsledek:** V sekci Praktické info zjistí polohu parkoviště P1 a v informacích o cashless systému zjistí nutnost nabití čipového náramku.

## 6. Datová základna (data.json)

Kompletní strukturovaná data jsou uložena v souboru `data.json`.
- Rozsah: 3 festivalové dny, 3 scény, 62 interpretů, 62 programových položek bez kolizí.
- Entity: festival, místa/scény, účinkující, programové položky.
- Konzistence: všechny vazby mezi programem, účinkujícími a scénami jsou jednoznačné a otestované.

