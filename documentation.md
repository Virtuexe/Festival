# Dokumentace projektu festivalového webu

> **Předmět:** Tvorba webových stránek / Webdesign  
> **Projekt:** [TODO: Název festivalu, např. Aetheria Festival 2027]  
> **Tým:** [TODO: Jména a příjmení členů týmu]  
> **Odkaz na repozitář:** [TODO: Odkaz]

---

## 1. Vývoj projektu a změny

<!-- 
TODO (průběžně vyplňovat):
- Popište hlavní změny mezi verzemi (od specifikace po finální verzi).
- Popište změny po Cvičení 6 na základě cross-review.
- Zdůvodněte změny (validace, konzultace, oponentura).
- Pamatujte: Odchylka od specifikace z CV1/CV2 nesmí přesáhnout cca 15 %!
-->

### 1.1 Změny mezi Cvičením 2 a Cvičením 4 (Implementace)
- *[TODO: Popište případné úpravy v datech či navigaci při převodu z prototypu do kódu]*

### 1.2 Změny po Cvičení 6 (Zapracování Cross-Review)
- *[TODO: Popište konkrétní úpravy provedené na základě hodnocení od oponentního týmu]*

---

## 2. Cross-review (Přijaté připomínky a jejich řešení)

<!-- 
TODO: Po Cvičení 5 a 6 doplňte do níže uvedené šablony reálné připomínky od oponentního týmu.
-->

| Připomínka oponentního týmu | Závažnost (Kritická / Významná / Drobná) | Rozhodnutí (Přijato / Odmítnuto) | Provedená změna / Zdůvodnění odmítnutí |
| :--- | :--- | :--- | :--- |
| *[TODO: Příklad: Tlačítko filtru v mobilním zobrazení překrývalo obsah]* | *Významná* | *Přijato* | *[TODO: Upraven z-index a přidán margin v mobilním layoutu]* |
| *[TODO: Příklad: Chyběl alt popisek u fotek v detailu interpreta]* | *Drobná* | *Přijato* | *[TODO: Doplněny smysluplné alt atributy pro splnění WCAG 2.0 AA]* |

---

## 3. Postup práce a technické řešení

### 3.1 Jednotlivé fáze projektu
1. **Fáze 1 (Cvičení 1–2):** Návrh identity festivalu, informační architektury, uživatelských scénářů a příprava strukturované datové základny (`data.json`).
2. **Fáze 2 (Cvičení 3):** Low/mid-fidelity prototypování s důrazem na mobile-first a průchod klíčovými scénáři.
3. **Fáze 3 (Cvičení 4):** Klient-side implementace (sémantické HTML5, Vanilla CSS s moderními design tokeny, JavaScript).
4. **Fáze 4 (Cvičení 5–6):** Cross-review jiného týmu, expertní hodnocení metodikami, finální ladění a WCAG/SEO audit.

### 3.2 Zásadní návrhová a technická rozhodnutí
- **Client-side architektura:** Žádný backend, Node.js ani build proces (spustitelné přímo v prohlížeči).
- **Státová data:** Ukládání oblíbených položek programu do `localStorage`.
- **Sémantika & Přístupnost:** Důsledné použití elementů `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<time>`, `<address>`, `<footer>`. Kontrola kontrastu a klávesnicové navigace dle WCAG 2.0 AA.

### 3.3 SEO, AEO a GEO optimalizace (AI Search Engine Optimization)
<!-- 
TODO: Popište, jak jste implementovali optimalizaci pro AI agenty a moderní vyhledávače.
-->
- **Strukturovaná data (Schema.org / JSON-LD):** Označení události `Festival`, `MusicEvent`, `Place` a `PerformingGroup`.
- **Sémantický obsah:** Jasná hierarchie nadpisů (h1 -> h2 -> h3), konkrétní meta description a title pro každou stránku.
- **AI Agent-friendly struktura:** Přehledná data bez zbytečných skrytých elementů usnadňující extrakci pro AI asistenty.

### 3.4 Týmová spolupráce
- *[TODO: Popište rozdělení rolí v 4členném týmu (např. koordinátor + data, UI/UX designér, frontend HTML/CSS, frontend JavaScript)]*

---

## 4. Protokol o použití generativní AI

### 4.1 Použité nástroje a účel
- *[TODO: Seznam nástrojů – např. Claude 3.5 Sonnet, ChatGPT 4o, Gemini 1.5 Pro, Midjourney/DALL-E pro grafické prvky]*

### 4.2 Reprezentativní příklady promptů
- *[TODO: Uveďte 2–3 konkrétní prompty použité během práce]*

### 4.3 Kontrola výstupů a odmítnuté návrhy
- *[TODO: Uveďte konkrétní chyby, které AI udělala a jak jste je detekovali a opravili]*

### 4.4 Vlastní kritické zhodnocení přínosu AI
- *[TODO: Shrnutí, v čem AI pomohla (úspora času při tvorbě textů/dat) a kde selhávala (konzistence, prostorová logika, WCAG detaily)]*
