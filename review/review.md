# Cross-review projektu: Gurmánfest (2027)

## Metodika

Web jsme hodnotili kombinací průchodu uživatelskými scénáři a dvou formalizovaných metod:

1. **Kognitivní průchod uživatelskými scénáři (`project-specification.md`):**
   - Prošli jsme klíčové scénáře ze specifikace: *Scénář 1 – Vyhledání degustace podle regionu (Burgundsko)*, *Scénář 2 – Vyhledání vystoupení hudební skupiny (Wohnout)* a *Scénář 4 – Doporučovač „Co si dát k poslechu?“*.
2. **Heuristická analýza použitelnosti (10 Nielsenových heuristik):**
   - Zaměřili jsme se zejména na viditelnost stavu systému, konzistenci a minimalismus rozhraní.
3. **Kontrola responzivity a základní přístupnosti (WCAG 2.0 AA):**
   - Zkontrolovali jsme zobrazení na desktopu i mobilním telefonu, čitelnost, barevný kontrast a základní přístupnost (přítomnost skip-linku, popisků `<label>` u filtrů, `aria-expanded` a `aria-live`).

## Co funguje

- Přechody mezi jednotlivými stránkami jsou intuitivní a navigační menu se přizpůsobuje velikosti okna. Položky menu odpovídají tomu, co uživatel očekává.
- Responzivita na mobilu i desktopu je v pořádku a nic se nerozpadá.
- Vyhledávání položek s pomocí filtrů je jednoduché a funguje spolehlivě.
- Informační část je logicky rozdělena a přehledná.
- Vizuálně je web konzistentní napříč stránkami.
- Všechny texty jsou dobře čitelné, barevný kontrast je příjemný a základní přístupnost je v pořádku.
- Web neobsahuje rozbité odkazy ani prázdné stránky a nenašli jsme žádný kritický nedostatek.

## Seznam nálezů

### 1. Při přechodu mezi detaily není na první pohled zřejmé, že se detail změnil
- **Závažnost:** Významná
- **Jak jsme nález objevili:** Heuristika č. 1 (*Viditelnost stavu systému*) při průchodu detailem umělce (`ucinkujici.html`).
- **Zdůvodnění:** Po překliknutí na jiného umělce se detail sice přepne, ale rozložení vypadá stejně a pod detailem zůstávají výrazné barevné obrázky ostatních skupin. Uživatel si změny nemusí hned všimnout.
- **Návrh úpravy:** Zvýraznit kartu aktivního detailu (např. odlišným rámečkem, krátkým zvýrazněním při přepnutí nebo plynulým odscrollováním na kartu detailu).

### 2. V detailu chybí obrázek skupiny / regionu
- **Závažnost:** Drobná
- **Jak jsme nález objevili:** Průchod uživatelským scénářem (*Scénář 1 – Burgundsko* / *Scénář 2 – Wohnout*) + Heuristika č. 8 (*Estetický a minimalistický design*).
- **Zdůvodnění:** Karta detailu regionu/umělce je vizuálně nevýrazná a pozornost od ní odvádí výrazná spodní část stránky s obrázky.
- **Návrh úpravy:** Doplnit obrázek přímo do karty detailu, aby se vizuálně vyrovnala zbytku stránky.

### 3. V detailu regionu zůstala poznámka z vývojové fáze
- **Závažnost:** Drobná
- **Jak jsme nález objevili:** Průchod scénářem 4 v detailu regionu *Jižní Morava* (`degustace.html`).
- **Zdůvodnění:** V položce „Proč to funguje“ se zobrazuje nedokončený komentář `„(konkrétní farmu je nutné doplnit).“` a v položce Víno se název vína opakuje dvakrát za sebou (v závorce). To narušuje důvěryhodnost hotového webu.
- **Návrh úpravy:** Odstranit vývojovou poznámku v závorce a smazat duplicitní název vína u regionu Jižní Morava.

## Závěr

Stránka je funkční, responzivní a intuitivní. Kromě několika drobných až významných vizuálních a obsahových nedostatků se na ní uživatel dobře orientuje.

## Použití AI a vlastní ověření

- **Použití AI:** Pomoc se strukturou review a formulací doporučení podle zadání.
- **Ověření:** Každý uvedený nález jsme ručně ověřili přímo v prohlížeči na hodnoceném webu a ověřili i v jeho zdrojových souborech.
