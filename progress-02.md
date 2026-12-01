## 1. Seznam navržených interaktivních funkcí

Prototyp (`web/index.html` + `prototype/index.html`) je navržen přístupem **mobile-first** a obsahuje **5 interaktivních funkcí**:

- **Filtrování programu podle dne a scény:** Přepínání dnů (`Pátek`, `Sobota`, `Neděle`) a scén (`Apex Main Stage`, `Neon Haven`, `Forest Sanctuary`) včetně řazení nočních setů po půlnoci (`00:00–04:00`).
- **Osobní program („Můj program“) v `localStorage`:** Ukládání a odebírání koncertů jedním kliknutím s živým počítadlem v navigaci.
- **Okamžité vyhledávání:** Fulltextové filtrování kapel, žánrů a scén s přímým zobrazením dne, času a pódia.
- **Kontextový detail interpreta (`<dialog>`):** Zobrazení bio, žánru, země původu, času a scény vystoupení bez opuštění stránky.
- **Filtrování 62 účinkujících a propojení scén:** Kategorie interpretů (*Headlineři*, *Rock/Indie*, *Elektronika*, *Acoustic*, *CZ/SK*) a přímý proklik ze scény do harmonogramu.

## 2. Vazba funkcí na uživatelské potřeby

- **Martin (hudební nadšenec, mobil):** Filtr dne/scény + *Můj program* řeší Scénář 1 (rychlé uložení pátečního headlinera *The Midnight Echoes*).
- **Tereza (víkendová návštěvnice):** Okamžité vyhledávání řeší Scénář 2 (nalezení *CyberPulse* – Pátek 22:15–23:45, *Neon Haven* do 5 sekund).
- **Lukáš (přespolní návštěvník, PC):** Sekce *Praktické info* a FAQ akordeon (`<details>`) řeší Scénář 3 (parkoviště P1, 100% cashless systém).

## 3. Co bylo ověřováno a jak

- **Průchod scénáři 1–3:** Otestováno na mobilním (`375 px`) i desktopovém (`1440 px`) zobrazení včetně uložení do `localStorage` přes obnovení stránky.
- **Responzivita a spuštění bez instalace:** Ověřeno v Chrome DevTools (`320–1280 px`, bez horizontálního přetékání) a přímým otevřením přes `file://` (`web/js/data.js`).

## 4. Použití AI a ověření AI výstupů

- **Použití AI:** Vygenerování klikatelného drátěného prototypu (`web/`, `prototype/index.html`) podle `project-specification.md` a `data.json`.
- **Opravené chyby po kontrole v prohlížeči:**
  - Sjednoceno ID mobilního menu (`main-nav` vs. `mainNav`), aby šlo otevřít hamburger tlačítkem.
  - Do vyhledávání doplněn den, čas a scéna pro splnění Scénáře 2.
  - Doplněn detail interpreta (`<dialog>`) a zobrazení všech 62 kapel místo původních 24.
  - Opraveno řazení koncertů po půlnoci (`00:15–04:00`) na konec dne a přidán `web/js/data.js` pro funkčnost na `file://`.
