## 1. Aktuální stav a změny

Web (`web/`) je ve stavu pro cross-review. Oproti minulé verzi jsme udělali tyto úpravy:

- **Černé SVG ikony místo emoji:** Všechny emotikony v HTML i JS nahrazeny 22 černými SVG ikonami (`web/images/icons/`).
- **Přepínání pohledů místo zobrazení pod sebou:** *Harmonogram*, *Účinkující* a *Scény* se přepínají z horní lišty a nezobrazují se pod sebou.
- **Filtr vedle vyhledávače:** Ikona filtru otevírá malé formulářové okýnko (kolečka = `radio`, čtverce = `checkbox`), jehož obsah se mění podle aktuálně vybrané sekce.
- **Přímé vyhledávání se žlutým označením:** Vyhledávač nemá vlastní rozbalovací tab, rovnou filtruje zobrazenou sekci a shody označuje žlutě (`<mark>`).
- **Čistší vzhled karet:** Odstraněny boční barevné proužky u řádků harmonogramu a karty v *Harmonogramu* i *Účinkujících* jsou hranaté (`border-radius: 0`).

## 2. Známé nedostatky

- Před odevzdáním zbývá ručně projít všechny texty a odkazy v `info.html` na mobilu i desktopu přímo v prohlížeči.

## 3. Co jsme testovali a jak

- `python validate_data.py` (3 dny, 3 scény, 62 interpretů, 62 vystoupení).
- `node --check web/js/app.js` a `node --check web/js/data.js` (syntaxe JS bez chyb).
- Kontrola existence 22 SVG ikon, 62 obrázků, párování HTML tagů, unikátnosti ID a vyváženosti CSS závorek.

## 4. Použití AI a ověření AI výstupů

- **Použití AI:** Stažení 22 černých SVG ikon, úprava vyhledávače a kontextového filtru (`radio`/`checkbox`), žluté zvýrazňování shody (`highlightMatch()`), přepínání sekcí a hranaté styly karet.
- **Ověření:** Zkontrolováno odstranění emoji, bezpečné escapování HTML v `highlightMatch()` proti XSS a spuštěny kontroly JS/HTML/CSS/dat bez chyb.
