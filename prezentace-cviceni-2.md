# Prezentace pro Cvičení 2 (Projektová specifikace a data)

> **Délka prezentace:** 3 až 5 minut  
> **Formát:** Markdown prezentace / podklad pro export do PPTX/PDF  
> **Tým:** [Doplňte jména 4 členů týmu]  
> **Projekt:** Aetheria Festival 2027  
> **Cvičení:** [Doplňte den, čas a číslo cvičení v Moodlu]

---

## Slide 1: Titulní strana & Identita festivalu
*(Čas: 0:00 – 0:45 | Mluvčí 1)*

### AETHERIA FESTIVAL 2027
- **Koncepce:** Letní open-air multižánrový festival spojující nezávislou elektroniku, synthwave, kytarový indie rock, ambientní zóny a digitální umění.
- **Lokalita:** Industriální areál Stará Huť, Ostrava (Dolní Vítkovice).
- **Termín & Rozsah:** 25. 6. – 27. 6. 2027 (Pátek–Neděle, 3 dny), 3 pódia, 12 000 návštěvníků.
- **Charakter:** Nekopíruje žádný existující festival 1:1 – nabízí unikátní kontrast industriálních vysokých pecí s vizuálními instalacemi a udržitelným zázemím.

> **Poznámka pro prezentujícího:** Představte stručně členy týmu a vysvětlete atmosféru a žánrové zaměření festivalu.

---

## Slide 2: Účel webu a Cílové skupiny
*(Čas: 0:45 – 1:30 | Mluvčí 1 nebo 2)*

### K čemu web slouží & Hlavní cíle:
1. **Před festivalem:** Objevování 62 interpretů, poslech ukázek, sestavení osobního harmonogramu a nákup vstupenek.
2. **Během festivalu (On-site mobilní web):** Rychlá orientace po areálu, program „kdo hraje právě teď“ a zobrazení osobních oblíbených položek.

### 2 Klíčové cílové skupiny (Persony):
- **1. Martin (24 let) – „Line-up explorer & Hudební nadšenec“:**
  - *Potřeba:* Vyhnout se kolizím interpretů, detailní časový harmonogram po pódiích, funkce „Můj program“.
- **2. Tereza (34 let) – „Pohodová víkendová návštěvnice“:**
  - *Potřeba:* Praktické info – parkování, doprava MHD, bezhotovostní cashless systém a interaktivní FAQ.

---

## Slide 3: Informační architektura (IA) & Struktura webu
*(Čas: 1:30 – 2:30 | Mluvčí 2 nebo 3)*

### Struktura stránek a komponent (Mobile-First):
- **Domovská stránka:** Hero s termínem, headliners highlight, odpočet a rychlé rozcestníky.
- **Program:** Filtrovatelný harmonogram pro 3 dny a 3 pódia s časovou osou.
- **Účinkující (62 interpretů):** Katalog s filtry žánrů a země původu, detail profilu.
- **Místa / Scény:** Apex Main Stage (7 500), Neon Haven (3 000), Forest Sanctuary (1 500).
- **Praktické informace:** Doprava, ubytování, pravidla vstupu, interaktivní FAQ akordeon.
- **Vyhledávání:** Okamžité fulltextové vyhledávání interpretů i pódií.
- **Můj program:** Personalizovaný výběr koncertů (uloženo v paměti prohlížeče / `localStorage`).

### Provázanost entit:
Z programu lze přímo prokliknout na interpreta i scénu. Z profilu kapely je zřejmý den, čas i pódium vystoupení.

---

## Slide 4: Průchod dvěma klíčovými scénáři
*(Čas: 2:30 – 3:30 | Mluvčí 3)*

### Scénář A: Uložení pátečního headlinera do osobního programu
- **Uživatel:** Návštěvník s telefonem v ruce před vstupem do areálu.
- **Průchod:** Otevře `Program` ➔ Zvolí `Pátek 25. 6.` ➔ Vybere scénu `Apex Main Stage` ➔ U kapely *The Midnight Echoes* (21:30) klikne na ikonu `⭐ Přidat do programu`.
- **Výsledek:** Vystoupení se uloží do `localStorage` a odznáček v menu ukáže `1`. Uživatel má program dostupný i offline.

### Scénář B: Vyhledání interpreta a zjištění podrobností
- **Uživatel:** Návštěvník hledající vystoupení synthwave projektu *CyberPulse*.
- **Průchod:** Do vyhledávacího pole napíše `CyberPulse` ➔ Okamžitě se zobrazí karta interpreta i jeho časový slot (Pátek 22:15 – 23:45, scéna Neon Haven).
- **Výsledek:** Uživatel během 5 sekund přesně ví, kam a kdy má v areálu jít.

---

## Slide 5: Datová základna & Použití a ověření AI
*(Čas: 3:30 – 4:30 | Mluvčí 4)*

### Datová základna (`data.json`):
- ✅ **3 festivalové dny**, **3 scény**
- ✅ **62 unikátních účinkujících** s žánry, původem a biografií
- ✅ **62 programových položek** s jednoznačnými vazbami ID bez kolizí
- Splňuje a překračuje všechny minimální limity zadání (min. 3 dny, min. 2 scény, min. 60 účinkujících, min. 60 položek).

### Jak jsme použili AI a jak jsme výstupy ověřili:
- **K čemu byla AI použita:** Brainstorming konceptu festivalu, generování fiktivních biografií a struktury JSON.
- **Zjištěné limity AI:** AI generovala časové kolize (vystoupení se překrývala na stejné scéně) a občas použila neexistující ID scény.
- **Způsob ověření:** 
  - Vytvořili jsme vlastní Python validační skript [`validate_data.py`](file:///validate_data.py), který automaticky otestoval referenční integritu a časové sloty.
  - Ručně jsme upravili nesmyslná klišé ve vygenerovaných textech a vyladili časový harmonogram.
  - Tým ručně prošel informační architekturu a zkontroloval plnění všech požadavků cvičení.

---

## Slide 6: Závěr & Otázky
*(Čas: 4:30 – 5:00)*

- **Aktuální stav:** Kompletní specifikace (`project-specification.md`) i validní datová základna (`data.json`) připraveny k odevzdání.
- **Další krok do Cvičení 3:** Dopracování interaktivních funkcí a mobile-first wireframů.

**Děkujeme za pozornost. Rádi zodpovíme vaše dotazy!**
