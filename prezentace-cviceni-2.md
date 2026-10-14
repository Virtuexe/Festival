# Prezentace pro Cvičení 2 (Projektová specifikace a data)

> **Délka prezentace:** 3 až 5 minut  
> **Formát:** Markdown prezentace / podklad pro export do PPTX/PDF  
> **Tým:** [Doplňte jména členů týmu]  
> **Projekt:** [Doplňte název festivalu, např. Aetheria Festival 2027]  
> **Cvičení:** [Doplňte den a čas]

---

## Slide 1: Titulní strana & Identita festivalu
*(Čas: 0:00 – 0:45 | Mluvčí 1)*

### [TODO: Název festivalu – např. AETHERIA FESTIVAL 2027]
- **Koncepce:** Multižánrový open-air festival (elektronika, indie rock, ambientní oáza).
- **Lokalita:** Industriální areál Stará Huť, Ostrava.
- **Termín & Rozsah:** 25. 6. – 27. 6. 2027 (3 dny), 3 pódia, 60+ vystupujících.
- **Charakter:** Fiktivní festival nekopírující existující akce 1:1 – propojení syrového industriálního prostředí s moderním uměním a udržitelností.

> **Poznámka pro prezentujícího:** Stručně uveďte název týmu a vysvětlete, čím je festival unikátní a jaké je jeho vizuální/hudební ladění.

---

## Slide 2: Účel webu a Cílové skupiny
*(Čas: 0:45 – 1:30 | Mluvčí 1 nebo 2)*

### K čemu web slouží & Hlavní cíle:
1. **Před festivalem:** Objevování line-upu, poslech interpretů, sestavení vlastního plánu a nákup vstupenek.
2. **Během festivalu (On-site mobile):** Rychlé zjištění „kdo hraje teď a kde“, orientace na scénách, upozornění na změny.

### 2 Klíčové cílové skupiny (Persony):
- **1. Nadšený fanoušek („Line-up explorer“, 20–28 let):**
  - *Potřeba:* Vyhnout se kolizím interpretů, detailní časový harmonogram, funkce „Můj program“.
- **2. Víkendový pohodář (30–45 let, rodina/přátelé):**
  - *Potřeba:* Praktické info – parkování, cashless systém, gastro zóny, mapa a bezpečnost.

---

## Slide 3: Informační architektura (IA) & Sitemap
*(Čas: 1:30 – 2:30 | Mluvčí 2 nebo 3)*

### Struktura webu (Mobile-First):
- **Domovská stránka:** Hero s termínem, headliners highlight, odpočet, rozcestník.
- **Program:** Interaktivní harmonogram pro 3 dny, filtr scén, zobrazení časové osy.
- **Účinkující (60+ interpretů):** Filtrovatelný katalog + detail každého umělce.
- **Místa / Scény:** Apex Main Stage, Neon Haven, Forest Sanctuary.
- **Praktické informace:** Doprava, ubytování, pravidla, interaktivní FAQ.
- **Vyhledávání:** Globální vyhledávací pole s našeptávačem.
- **Můj program:** Personalizovaný výběr koncertů (uloženo v prohlížeči / `localStorage`).

### Propojení entit:
Každé vystoupení v programu odkazuje na detail účinkujícího a scénu. Z detailu interpreta se lze vrátit na čas jeho vystoupení i na příbuzné interprety.

---

## Slide 4: Průchod dvěma klíčovými scénáři
*(Čas: 2:30 – 3:30 | Mluvčí 3)*

### Scénář A: Uložení sobotního koncertu do osobního programu
- **Uživatel:** Návštěvník s mobilem v ruce.
- **Kroky:** Otevře sekci `Program` ➔ Zvolí `Sobota` ➔ Zafiltruje `Apex Main Stage` ➔ U headlinera klikne na ikonu `⭐ Přidat do programu`.
- **Výsledek:** Položka se okamžitě uloží do lokálního harmonogramu a v záhlaví svítí `⭐ 1`.

### Scénář B: Vyhledání interpreta a zjištění podrobností
- **Uživatel:** Návštěvník hledající konkrétní jméno kapely.
- **Kroky:** Zadá název do vyhledávacího pole ➔ Klikne na výsledek v seznamu ➔ Otevře `Detail interpreta` s biografií, odkazem na Spotify a přesným časovým slotem ➔ Proklikne se na scénu.
- **Výsledek:** Během 10 sekund ví, v kolik hodin a kde interpret hraje.

---

## Slide 5: Datová základna & Použití a ověření AI
*(Čas: 3:30 – 4:30 | Mluvčí 4)*

### Datová základna (`data.json`):
- ✅ **3 festivalové dny**, **3 scény**
- ✅ **62 unikátních účinkujících** s žánry, původem a biografií
- ✅ **62 programových položek** provázaných s interprety a scénami

### Jak jsme použili AI & Jak jsme výstupy ověřili:
- **K čemu byla AI použita:** Brainstorming konceptu festivalu, generování fiktivních biografií a struktury JSON.
- **Zjištěné limity AI:** AI generovala časové kolize (vystoupení se překrývala na stejné scéně) a občas použila neexistující ID scény.
- **Způsob ověření:** 
  - Vytvořili jsme vlastní Python validační skript [`validate_data.py`](file:///validate_data.py), který automaticky otestoval referenční integritu a časové sloty.
  - Ručně jsme upravili nesmyslná klišé ve vygenerovaných textech a vyladili časový harmonogram.
  - Tým ručně prošel informační architekturu a zkontroloval plnění všech požadavků cvičení.

---

## Slide 6: Závěr & Otázky
*(Čas: 4:30 – 5:00)*

- **Aktuální stav:** Kompletní specifikace (`project-specification.md`) i validní datová základna (`data.json`) připraveny.
- **Další krok do Cvičení 3:** Návrh wireframů / mobile-first prototypu se zapojením min. 3 interaktivních funkcí.

**Děkujeme za pozornost. Rádi zodpovíme vaše dotazy!**
