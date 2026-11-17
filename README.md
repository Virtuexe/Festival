# Aetheria Festival 2027 – Semestrální projekt Webdesign

Týmový semestrální projekt fiktivního multižánrového hudebního festivalu **Aetheria Festival 2027** (Industriální areál Stará Huť, Ostrava).

- **Tým:** Matyáš Přibyl, Vojtěch Lisec, Jáchym Bláha, Štěpán Petráš
- **Cvičení:** ST 17:30 (sudý týden)

---

## 🚀 Jak aplikaci nejjednodušeji zapnout (Spuštění bez instalace)

Web je vytvořen jako **čistě client-side aplikace** (HTML + CSS + Vanilla JS) a má data předpřipravená v `web/js/data.js` (synchronizovaná s `data.json`), takže **nepotřebuje žádný server ani instalaci**:

### Způsob 1: Dvojklikem v Průzkumníku Windows (Nejrychlejší)
1. Dvakrát klikněte na soubor **`spustit-web.bat`** (nebo přímo na **`web/index.html`** či **`index.html`** v hlavní složce).
2. Web se okamžitě otevře ve vašem výchozím prohlížeči se všemi 62 účinkujícími, filtry, vyhledáváním a ukládáním do *Mého programu*.
3. Pokud chcete ukázat drátěný low/mid-fidelity wireframe prototyp, otevřete **`prototype/index.html`**.

### Způsob 2: Přes lokální HTTP server (volitelné, např. v terminálu nebo VS Code)
Pokud chcete aplikaci spustit přes `http://localhost:8000`:
```powershell
python -m http.server 8000
```
Poté v prohlížeči otevřete: `http://localhost:8000/web/`

---

## 📦 Co je připraveno na Cvičení 3 (Odevzdání a prezentace)

Podle požadavků v Moodlu jsou pro **Cvičení 3** připraveny tyto soubory:
1. **`web/` (`web/index.html`, `web/css/style.css`, `web/js/app.js`, `web/js/data.js`)** – Plně funkční, responzivní (*mobile-first*) vibe-kódovaný základ a interaktivní prototyp webu.
2. **`prototype/index.html`** – Klikatelný mid-fidelity wireframe prototyp s přepínačem do plné verze.
3. **`progress-02.md`** – Požadovaná dokumentace pro Cvičení 3:
   - seznam 5 navržených interaktivních funkcí,
   - vazba funkcí na uživatelské potřeby a persony,
   - popis způsobu ověření a testování scénářů,
   - protokol o použití AI a 5 konkrétních chybách AI, které jsme odhalili a opravili.
4. **`project-specification.md`** a **`data.json`** – Výchozí specifikace (upravená s přehlednou tabulkou identity a AI sekcí) a validovaná datová základna (3 dny, 3 scény, 62 interpretů, 62 vystoupení).

---

## 🎯 Rychlý tahák na prezentaci u Cvičení 3 (3–5 minut)

1. **Průchod Scénářem 1 (Uložení koncertu do Mého programu):**
   - V sekci **Harmonogram festivalu** klikněte na **Pátek 25. 6.** a vyberte scénu **Apex Main Stage**.
   - U headlinera **The Midnight Echoes (21:30 – 23:00)** klikněte na tlačítko **☆ Uložit**.
   - V horní liště i na tlačítku **⭐ Jen můj program (1)** naskočí jednička; kliknutím na něj zobrazíte uložený osobní harmonogram.
2. **Průchod Scénářem 2 (Rychlé vyhledání interpreta do 5 sekund):**
   - Do vyhledávacího pole nahoře napište **`CyberPulse`** (nebo klikněte na rychlý tip `CyberPulse` pod vyhledáváním).
   - Okamžitě se zobrazí výsledek: **CyberPulse — 📅 Pátek 25. 6., 🕒 22:15 – 23:45, 🎪 Scéna: Neon Haven (Krytá hala)** včetně tlačítka pro uložení a otevření detailu.
3. **Ukázka dalších interaktivních funkcí a mobile-first responzivity:**
   - Klikněte na libovolného interpreta pro otevření **kontextového modálního detailu (`<dialog>`)**.
   - V sekci **Účinkující (62 umělců)** ukažte žánrové filtry (*Headlineři*, *Synthwave & Elektronika*, *CZ & SK scéna*).
   - Zužte okno prohlížeče (nebo v DevTools `F12` přepněte na mobilní zobrazení) a ukažte responzivní **hamburger menu** a mobilní karty.
