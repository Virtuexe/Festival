# Projektová specifikace festivalu

> **Předmět:** Tvorba webových stránek / Webdesign  
> **Tým:** [Doplňte jména a příjmení 4 členů týmu]  
> **Cvičení / Skupina:** [Doplňte den, čas cvičení a číslo skupiny v Moodlu]  
> **Datum odevzdání:** Říjen 2026 (Cvičení 2)  
> **Verze dokumentu:** 1.0 (Závazné východisko projektu pro Cvičení 2)

---

## 1. Identita festivalu

Festival je navržen jako originální fiktivní kulturní událost, která nekopíruje žádný existující festival 1:1. Propojuje industriální architekturu bývalého průmyslového areálu s moderní audiovizuální kulturou, udržitelným gastrem a komunitním duchem.

| Parametr | Hodnota / Popis |
| :--- | :--- |
| **Název festivalu** | **Aetheria Festival 2027** |
| **Ročník** | 4. ročník |
| **Lokalita** | Industriální areál Stará Huť, Ostrava (Dolní Vítkovice) |
| **Datumový rozsah** | 25. 6. – 27. 6. 2027 (Pátek – Neděle, 3 plné dny) |
| **Charakter festivalu** | Letní multižánrový open-air festival kombinující nezávislou elektroniku, synthwave, moderní kytarový indie rock, ambientní oázy, vizuální instalace a udržitelnou gastronomii |
| **Hlavní žánry / témata** | Indie Rock, Synthwave / Darksynth, Dream Pop, Ambient, Contemporary Jazz, World Music a digitální generativní umění |
| **Kapacita a rozsah** | Celková kapacita 12 000 návštěvníků, 3 plnohodnotné scény, 62 vystupujících interpretů, 62 programových položek |

---

## 2. Účel webu

### 2.1 K čemu web slouží
Web slouží jako primární oficiální informační, objevovací a interaktivní platforma festivalu Aetheria 2027. Funguje jako průvodce pro návštěvníky ve dvou fázích:
1. **Před festivalem:** Slouží k objevování line-upu, poslechu účinkujících, sestavení osobního programu a poskytnutí komplexních organizačních informací (doprava, areál, ubytování).
2. **Během festivalu (on-site mobilní průvodce):** Poskytuje rychlý mobilní přehled o aktuálně probíhajících vystoupeních, navigaci po scénách v areálu a upozornění na oblíbené koncerty uživatele.

### 2.2 Hlavní cíle webu
1. **Informační a navigační cíl:** Poskytnout stoprocentně spolehlivé, přehledné a strukturované informace o harmonogramu, jednotlivých pódiích a pravidlech festivalu.
2. **Uživatelský a personalizační cíl:** Umožnit návštěvníkovi sestavit si vlastní festivalový harmonogram („Můj program“) bez nutnosti registrace či instalace mobilní aplikace (využití lokálního úložiště prohlížeče).
3. **Konverzní a komunitní cíl:** Poskytnout jasné odpovědi na organizační dotazy (FAQ, doprava, bezhotovostní cashless systém) a budovat atmosféru události.

### 2.3 Klíčové akce uživatelů (User Actions)
- Filtrování a prohlížení programu podle dnů (Pátek / Sobota / Neděle) a jednotlivých scén.
- Vyhledávání účinkujících podle jména, žánru i pódia s okamžitým našeptávačem.
- Ukládání a odebírání koncertů do osobního programu pomocí funkce hvězdičky (⭐).
- Čtení detailních profilů kapel (biografie, žánr, země původu, čas vystoupení).
- Vyhledání organizačních pokynů (příjezd autem/MHD, mapa kempu, otevírací doba bran, bezhotovostní platby).

---

## 3. Cílové skupiny (Persony)

### Persona 1: Martin (24 let) – „Line-up explorer & Hudební nadšenec“
- **Charakteristika:** Student VŠ a milovník elektronické a nezávislé hudby. Na festival jede za konkrétními interprety i objevováním nových jmen.
- **Potřeby:** Potřebuje detailní časový harmonogram, aby si stihl naplánovat přejezdy mezi scénami a vyvaroval se časovým kolizím oblíbených interpretů.
- **Očekávání:** Bleskově rychlý mobilní web, intuitivní filtrace podle pódií a možnost jedním kliknutím označit interprety do svého harmonogramu.
- **Klíčové funkce na webu:** Filtrování programu, tlačítko „Můj program“ s počítadlem na liště, detail interpreta s přesným časem slotu.

### Persona 2: Tereza (34 let) – „Pohodová víkendová návštěvnice“
- **Charakteristika:** Grafická designérka, která na festival jede na víkend s partou přátel spojit hudbu s relaxací, dobrým jídlem a vizuálním uměním.
- **Potřeby:** Zjistit, jak funguje doprava na místo, kde zaparkovat auto, jaké gastro zóny a vegetariánské možnosti jsou k dispozici a jak se v areálu platí.
- **Očekávání:** Vizuálně čistý web, strukturované a čitelné praktické informace, mapa areálu a funkční akordeon s často kladenými dotazy (FAQ).
- **Klíčové funkce na webu:** Sekce „Praktické info“, vyhledávání dotazů, interaktivní FAQ, přehled scén s popisem jejich atmosféry.

### Persona 3: Lukas (29 let) – „Zahraniční / Přespolní cestovatel“
- **Charakteristika:** Návštěvník z Drážďan, který na festival přijíždí vlakem a ubytovává se přímo ve festivalovém kempu na všechny 3 dny.
- **Potřeby:** Přehledné instrukce k příjezdu z hlavního nádraží Ostrava, informace o vybavení stanového městečka (sprchy, úschovna, nabíječky) a pravidlech bezpečnosti.
- **Očekávání:** Jednoznačná navigace, přehledné otevírací časy akreditací a páskování, anglické ekvivalenty klíčových termínů.
- **Klíčové funkce na webu:** Sekce Ubytování a kemp, mapa areálu s orientačními body, informace o cashless náramcích.

---

## 4. Informační architektura (IA)

### 4.1 Sitemap (Struktura webu)

```text
[Domovská stránka (index.html)]
├── [Program (sekce #program)]
│    ├── Filtr podle dne (Pátek / Sobota / Neděle)
│    ├── Filtr podle scény (Apex Main Stage / Neon Haven / Forest Sanctuary)
│    └── Můj výběr (Personalizovaný filtr oblíbených položek)
├── [Účinkující (sekce #artists)]
│    ├── Katalog 62 interpretů (žánry, země původu, bio)
│    └── Kontextová vazba na čas vystoupení v programu
├── [Místa / Scény (sekce #stages)]
│    ├── Apex Main Stage (kapacita 7 500, open-air)
│    ├── Neon Haven (kapacita 3 000, krytá hala)
│    └── Forest Sanctuary (kapacita 1 500, chill zóna)
├── [Praktické informace (sekce #info)]
│    ├── Doprava a parkování (tramvaje, parkoviště P1)
│    ├── Cashless systém (čipové náramky a dobíjení)
│    ├── Ubytování & Stanové městečko
│    └── Interaktivní akordeon FAQ
├── [Vyhledávání (sekce #search-section)]
│    └── Okamžitý dynamický filtr v reálném čase
└── [Patička]
     └── Organizační kontakty, adresa a copyright
```

### 4.2 Hlavní navigace a vztahy mezi částmi
- **Sticky záhlaví:** Zůstává stále na očích při scrollování na mobilu i desktopu. Obsahuje:
  - Logo s rychlým návratem nahoru
  - Odkazy: `Domů` | `Program` | `Účinkující` | `Scény` | `Praktické info`
  - Tlačítko **`⭐ Můj program`** s dynamickým odznáčkem počtu vybraných vystoupení
  - Hamburger tlačítko pro responzivní mobilní rozbalení
- **Provázanost entit (Cross-linking):**
  - Každá programová karta obsahuje název scény a jméno interpreta s jeho žánrem.
  - Z programu lze okamžitě identifikovat scénu i den a přidat koncert do paměti prohlížeče.
  - Detail scén uvádí kapacitu, charakter i polohu v areálu.

---

## 5. Uživatelské scénáře

### Scénář 1: Sestavení osobního programu na páteční večer (Klíčový scénář A)
- **Typ uživatele:** Martin (Hudební nadšenec) přistupující z mobilního telefonu.
- **Cíl uživatele:** Najít headlinera pátečního večera na hlavní scéně a uložit si jeho koncert do osobního výběru, aby nezmeškal začátek.
- **Výchozí situace:** Uživatel stojí u vstupu do areálu, otevírá web festivalu na mobilu.
- **Průchod scénářem:**
  1. V navigačním menu klikne na **Program**.
  2. Klikne na tlačítko dne **Pátek 25. 6.**
  3. Z rozbalovací nabídky scén vybere **Apex Main Stage**.
  4. V harmonogramu najde vystoupení kapely **The Midnight Echoes** (21:30 – 23:00).
  5. Klikne na ikonu hvězdičky (`☆`).
  6. Ikona se změní na plnou hvězdu (`⭐`) a odznáček v menu ukáže `1`.
- **Očekávaný výsledek:** Koncert je uložen v prohlížeči. Při kliknutí na tlačítko „Můj program“ se zobrazí pouze vybrané koncerty i po obnovení stránky či ztrátě signálu.

### Scénář 2: Vyhledání interpreta a zjištění podrobností (Klíčový scénář B)
- **Typ uživatele:** Tereza (Pohodová návštěvnice), která slyšela doporučení na synthwave projekt CyberPulse.
- **Cíl uživatele:** Zjistit, který den a v kolik hodin CyberPulse hraje, jaký styl hraje a na jaké scéně.
- **Výchozí situace:** Uživatelka je na domovské stránce webu.
- **Průchod scénářem:**
  1. Do vyhledávacího pole v sekci vyhledávání začne psát: `CyberPulse`.
  2. Během psaní se pod polem okamžitě zobrazí výsledek: nalezený interpret i odpovídající programový slot.
  3. Přečte si žánr (*Darksynth / Cyberpunk*), zemi původu (*Francie*) i scénu (*Neon Haven*).
  4. Přímo z výsledku vidí čas vystoupení v pátek od 22:15 do 23:45.
- **Očekávaný výsledek:** Během 5 sekund má uživatelka přesné informace o vystoupení bez nutnosti listovat celým harmonogramem.

### Scénář 3: Zjištění způsobu placení a parkování autem (Klíčový scénář C)
- **Typ uživatele:** Návštěvník cestující autem se zájmem o praktická pravidla festivalu.
- **Cíl uživatele:** Ověřit možnost platby hotovostí a najít parkoviště.
- **Výchozí situace:** Uživatel plánuje odjezd a otevírá web na počítači.
- **Průchod scénářem:**
  1. V menu klikne na sekci **Praktické info**.
  2. Prohlédne si infokartu **Doprava a parkování**, kde zjistí informace o parkovišti P1.
  3. V infokartě **Cashless platby** zjistí, že v areálu se neplatí hotovostí, ale čipovým náramkem.
  4. V sekci **FAQ** rozklikne otázku ohledně vrácení zůstatku a zjistí, že vrácení je bezplatné do 14 dnů po akci na bankovní účet.
- **Očekávaný výsledek:** Uživatel má kompletní organizační jistotu a připraví si bezhotovostní kartu před příjezdem.

---

## 6. Protokol o použití generativní AI a ověření výstupů

V souladu s pravidly projektu byla generativní AI použita jako asistivní nástroj pro brainstorming, syntézu fiktivního obsahu a datové modelování. Tým prováděl důslednou lidskou i algoritmickou validaci.

| Oblast | Použitý AI nástroj & Ukázka promptu | Co AI vygenerovala | Způsob validace týmem | Výsledek a úpravy | Zjištěné limity a chyby AI |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Identita festivalu** | *Claude 3.5 / ChatGPT*: „Navrhni 3 originální koncepty fiktivních letních festivalů v ČR, které nekopírují Colours ani Brutal Assault...“ | 3 koncepty včetně stylů, lokace a témat. | Týmová diskuse a rešerše reálných festivalů v ČR. | **Upraveno:** Vybrán koncept Aetheria Festival, lokalita situována do industriální Ostravy. | AI nabízela generická klišé a nereálné kombinace neslučitelných subkultur. |
| **Generování 62 účinkujících** | *Prompt*: „Vygeneruj 62 fiktivních hudebních interpretů napříč žánry indie, synthwave, ambient v JSON formátu s unikátním ID, zemí a biografií...“ | Seznam interpretů v JSON formátu. | Spuštění vlastního skriptu `validate_data.py` na kontrolu duplicit ID. | **Upraveno:** Opravena generická jména a stylistické chyby v českých biografiích. | AI měla tendenci opakovat šablonovité formulace a generovat fiktivní anglické novotvary. |
| **Harmonogram (62 položek)** | *Prompt*: „Vytvoř harmonogram pro 3 dny a 3 scény, celkem 62 vystoupení. Časy 14:00 - 02:00 bez kolizí...“ | Návrh časových slotů v JSON struktuře. | **Algoritmická validace skriptem:** Automatická kontrola překryvů `[start, end)` a existence cizích klíčů `artist_id` a `stage_id`. | **Zásadně přepracováno:** Skript odhalil 4 kolize na stejné scéně a přiřazení neexistujícího ID scény. Opraveno skriptem i ručně. | AI **nedokáže spolehlivě spočítat návaznost časů** bez překryvů u velkého množství záznamů (60+). |
| **Informační architektura & UX** | *Prompt*: „Navrhni informační architekturu festivalového webu pro mobilní zařízení s důrazem na program a FAQ...“ | Návrh stromu stránek a struktury navigace. | Porovnání se zadáním cvičení a heuristikami použitelnosti (Nielsen). | **Přijato s úpravami:** Doplněna interaktivní funkce ukládání oblíbených položek do `localStorage`. | AI opomněla vyhledávací stav a provázanost detailu scény s programem. |

### Závazné prohlášení týmu
- AI byla využita výhradně jako pomocný tvůrčí a generativní nástroj.
- Veškerá data byla zvalidována automatickým validačním skriptem `validate_data.py` s nulovým výskytem chyb.
- Tým přebírá stoprocentní zodpovědnost za funkčnost, logiku a použitelnost odevzdaného řešení.
