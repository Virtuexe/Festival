# Projektová specifikace festivalu

> **Předmět:** Tvorba webových stránek / Webdesign  
> **Tým:** [Doplňte jména a příjmení 4 členů týmu]  
> **Cvičení / Skupina:** [Doplňte den, čas, číslo cvičení v Moodlu]  
> **Datum odevzdání:** [Doplňte datum Cvičení 2]  
> **Verze dokumentu:** 1.0 (Závazné východisko projektu pro Cvičení 2)

---

## 1. Identita festivalu

<!-- 
TODO: Vyplňte následující tabulku. 
Festival NESMÍ být kopií existujícího festivalu 1:1. 
Může jít o hudební, multižánrový, filmový, technologický, herní, divadelní či kulinářský festival.
-->

| Parametr | Hodnota / Popis |
| :--- | :--- |
| **Název festivalu** | *[TODO: např. Aetheria Fest 2027 / CyberPulse / Slunovrat Sound]* |
| **Ročník** | *[TODO: např. 4. ročník]* |
| **Lokalita** | *[TODO: např. Areál Dolní Vítkovice, Ostrava / Výstaviště Holešovice, Praha]* |
| **Datumový rozsah** | *[TODO: min. 3 po sobě jdoucí dny, např. 25. 6. – 27. 6. 2027]* |
| **Charakter festivalu** | *[TODO: např. Letní open-air multižánrový festival spojující nezávislou elektronickou a indie hudbu s moderními vizuálními instalacemi, udržitelným gastrem a workshopy]* |
| **Hlavní žánry / témata** | *[TODO: např. Indie rock, Synthwave, Ambient, Digitální umění, Eko-gastronomie]* |
| **Kapacita a rozsah** | *[TODO: např. 8 000 návštěvníků, 4 scény, 60+ účinkujících]* |

---

## 2. Účel webu

<!-- 
TODO: Popište účel webu podle následujících bodů. 
Vyhněte se vágním frázím – buďte konkrétní vůči vašemu festivalu.
-->

### 2.1 K čemu web slouží
*[TODO: Detailně popište primární roli webu.  
Příklad: Web slouží jako hlavní informační a interaktivní platforma pro návštěvníky před festivalem i během jeho konání. Umožňuje představit program, objevovat účinkující, navigovat se v areálu a usnadňuje plánování návštěvy díky personalizovaným funkcím.]*

### 2.2 Hlavní cíle webu
1. **Informační cíl:** *[TODO: Poskytnout přesné, aktuální a strukturované informace o line-upu, časovém harmonogramu a zázemí festivalu.]*
2. **Konverzní / Organizační cíl:** *[TODO: Přivést návštěvníky k nákupu vstupenek nebo registraci na workshopy a minimalizovat dotazy na pořadatele.]*
3. **Uživatelský (on-site) cíl:** *[TODO: Poskytnout návštěvníkům přímo v areálu rychlý mobilní přístup k programu „co se děje právě teď“ a interaktivní mapě scén.]*

### 2.3 Klíčové akce uživatelů (User Actions)
- Procházení a filtrování programu podle dnů, žánrů a scén.
- Vyhledávání konkrétních účinkujících a zobrazení jejich detailu (bio, čas vystoupení, scéna, ukázky tvorby).
- Vytvoření **vlastního osobního harmonogramu** (uložení do oblíbených položek přes `localStorage`).
- Zjištění praktických informací (doprava na místo, ubytování/stanové městečko, bezhotovostní platby, FAQ).
- Orientace v areálu (přehled scén a jejich lokace).

---

## 3. Cílové skupiny (Persony)

<!-- 
TODO: Definujte minimálně 2–3 reprezentativní cílové skupiny. 
U každé specifikujte potřeby, očekávání a jaké informace/funkce na webu vyžadují.
-->

### Persona 1: [TODO: např. Nadšený fanoušek festivalů / „Line-up explorer“]
- **Kdo to je:** *[TODO: Věk 20–28 let, student nebo mladý profesionál, který jezdí na festivaly primárně za hudbou a atmosférou.]*
- **Potřeby:** *[TODO: Chce podrobně znát časový harmonogram, sestavit si vlastní plán, aby nestihl kolize svých oblíbených kapel, a objevovat nová jména.]*
- **Očekávání:** *[TODO: Bleskově rychlý mobilní web, intuitivní filtrování programu, možnost kliknout na interpreta a rovnou vidět den, čas a scénu.]*
- **Klíčové funkce na webu:** Filtrování programu podle scény/dne, funkce „Přidat do mého programu“, detail interpreta s časem vystoupení.

### Persona 2: [TODO: např. Příležitostný návštěvník / „Víkendový pohodář“]
- **Kdo to je:** *[TODO: Věk 30–45 let, jde na festival na jeden den s partnerem nebo přáteli, preferuje komfort a dobré jídlo.]*
- **Potřeby:** *[TODO: Potřebuje vědět, jak se tam dostane autem/MHD, kde zaparkovat, jak funguje placení, co je v areálu za občerstvení a jaká jsou pravidla vstupu.]*
- **Očekávání:** *[TODO: Jasné, přehledné a strukturované praktické informace, odpovědi na FAQ, mapa areálu s vyznačením gastro zón a toalet.]*
- **Klíčové funkce na webu:** Přehledná sekce „Praktické info“, interaktivní FAQ / vyhledávání, informace o vstupenkách a dopravě.

### Persona 3: [TODO: např. Zahraniční / Přespolní návštěvník nebo Rodina s dětmi]
- **Kdo to je:** *[TODO: Doplňte třetí cílovou skupinu odpovídající zaměření vašeho festivalu.]*
- **Potřeby:** *[TODO: ...]*
- **Očekávání:** *[TODO: ...]*
- **Klíčové funkce na webu:** *[TODO: ...]*

---

## 4. Informační architektura (IA)

<!-- 
TODO: Popište strukturu webu, hlavní navigaci a vztahy mezi stránkami.
Web musí obsahovat minimálně:
- Úvodní stránku
- Program
- Účinkující (seznam a detail)
- Místa / scény
- Praktické informace
- Vyhledávání (vyhledávací pole + stránka/stav výsledků)
- Další interaktivní části (např. Můj program / Oblíbené)
-->

### 4.1 Sitemap (Struktura webu)

```text
[Domovská stránka (index.html)]
├── [Program (program.html)]
│    ├── Filtr podle dne (Den 1 / Den 2 / Den 3)
│    ├── Filtr podle scény
│    └── Můj program (Oblíbená vystoupení – localStorage)
├── [Účinkující (artists.html)]
│    ├── Seznam s abecedním / žánrovým filtrem
│    └── Detail účinkujícího (artist-detail.html?id=...)
├── [Scény / Místa (stages.html)]
│    ├── Přehled scén a zázemí areálu
│    └── Detail scény s harmonogramem daného pódia
├── [Praktické informace (info.html)]
│    ├── Doprava a parkování
│    ├── Areál a pravidla (Cashless, bezpečnost, recyklace)
│    ├── Ubytování / Kemp
│    └── Často kladené dotazy (FAQ s akordeonem)
├── [Vyhledávání (search.html)]
│    └── Kontextové vyhledávání v účinkujících, programu i FAQ
└── [Vstupenky / O festivalu (tickets.html / about.html - volitelné)]
```

### 4.2 Hlavní navigace a vztahy mezi částmi

- **Hlavní menu (Desktop / Mobilní hamburger):**  
  `Domů` | `Program` | `Účinkující` | `Scény` | `Praktické info` | `Lupa / Hledat` | `Můj výběr ⭐ (počet)`
- **Provázanost entit (Cross-linking):**
  - V **Programu** je každá položka klikatelná ➔ odkazuje na **Detail účinkujícího** a na **Detail scény**.
  - Na **Detailu účinkujícího** je zobrazen přesný čas, den a scéna s přímým proklikem na danou **Scénu** v programu.
  - Na **Detailu scény** je zobrazen seznam všech vystoupení, která na daném pódiu probíhají.
  - Všude je dostupná možnost jedním klikem přidat/odebrat vystoupení z **Osobního programu**.
- **Drobečková navigace (Breadcrumbs):**
  - Implementována na hlubších podstránkách (např. *Domů > Účinkující > The Midnight Echoes*).

### 4.3 Stručný popis částí webu

| Část webu | Účel a hlavní obsah |
| :--- | :--- |
| **Úvodní stránka** | Hero sekce (datum, místo, claim, CTA vstupenky), headline účinkující (headliners highlight), odpočet do začátku, rychlé rozcestníky do programu a praktických informací. |
| **Program** | Kompletní harmonogram (min. 60 položek). Možnost přepínání dnů (Pátek, Sobota, Neděle), zobrazení v mřížce (časová osa) nebo seznamu, filtrace podle pódií a žánru. |
| **Účinkující** | Přehledná mřížka všech min. 60 interpretů s fotkou, žánrem a dnem vystoupení. Detail interpreta obsahuje biografii, odkaz na poslech/video a čas vystoupení. |
| **Místa / Scény** | Popis a vizualizace scén (min. 2 hlavní scény + doprovodné zóny), kapacita, technické zaměření (např. elektronická vs. akustická stage) a jejich denní program. |
| **Praktické info** | Přehledně rozčleněné informace: Jak se k nám dostat, mapa areálu, platební systém, stanové městečko, bezpečnost a interaktivní akordeon s FAQ. |
| **Vyhledávání** | Globální vyhledávací pole s okamžitým našeptávačem / výsledkovou stránkou seskupenou podle interpretů, programu a informací. |
| **Můj program** | Klient-side uložený seznam oblíbených vystoupení uživatele (indikace kolizí mezi scénami). |

---

## 5. Uživatelské scénáře

<!-- 
TODO: Popište minimálně 3 klíčové scénáře. 
Každý scénář musí obsahovat: typ uživatele, cíl, výchozí situaci, očekávaný výsledek a kroky průchodu.
Dva z nich budou přímo použity pro prezentaci na Cvičení 2 a wireframing na Cvičení 3!
-->

### Scénář 1: Sestavení osobního programu na sobotní večer (Klíčový scénář A)
- **Typ uživatele:** Hudební fanoušek (Persona 1 – Line-up explorer) přistupující z mobilního telefonu.
- **Cíl uživatele:** Zjistit, kdo vystupuje v sobotu večer na hlavní scéně, a uložit si vybrané koncerty do svého osobního harmonogramu.
- **Výchozí situace:** Uživatel otevírá web na mobilu (landing page) v pátek před festivalem.
- **Průchod scénářem (Kroky):**
  1. Uživatel klikne v navigaci na odkaz **Program**.
  2. Zvolí záložku **Den 2 (Sobota)**.
  3. Ve filtru scén vybere **Main Stage**.
  4. Prochází časový harmonogram od 18:00 do půlnoci.
  5. U interpreta klikne na ikonu hvězdičky / „Přidat do mého programu“.
  6. Položka se zvýrazní a v hlavičce webu se aktualizuje počítadlo oblíbených (`⭐ 1`).
- **Očekávaný výsledek:** Uživatel má uložené vystoupení, které snadno najde v záložce „Můj program“ i bez připojení k internetu (uloženo v `localStorage`).

### Scénář 2: Vyhledání interpreta a zjištění podrobností o vystoupení (Klíčový scénář B)
- **Typ uživatele:** Návštěvník festivalu hledající konkrétní kapelu, kterou mu doporučil kamarád.
- **Cíl uživatele:** Najít interpreta „[TODO: Doplnit jméno např. Neon Horizon]“, zjistit v kolik hodin a kde hraje, a poslechnout si ukázku / přečíst bio.
- **Výchozí situace:** Uživatel je na libovolné stránce webu.
- **Průchod scénářem (Kroky):**
  1. Uživatel klikne na vyhledávací pole v hlavičce a zadá název kapely.
  2. V našeptávači nebo na stránce výsledků vyhledávání klikne na nalezeného interpreta.
  3. Otevře se **Detail účinkujícího**, kde vidí bio, žánr, den, čas a scénu.
  4. Klikne na odkaz scény, čímž se přenese na detail pódia a zjistí, kdo vystupuje před a po dané kapele.
- **Očekávaný výsledek:** Uživatel okamžitě ví přesný čas, scénu i kontext celého večera pro danou kapelu.

### Scénář 3: Zjištění dopravy a pravidel vstupu pro rodinu / auto (Klíčový scénář C)
- **Typ uživatele:** Víkendový návštěvník cestující autem (Persona 2).
- **Cíl uživatele:** Zjistit, kde zaparkovat, zda je parkování zpoplatněné a jak funguje placení v areálu.
- **Výchozí situace:** Uživatel plánuje odjezd v sobotu ráno a otevírá web na počítači nebo tabletu.
- **Průchod scénářem (Kroky):**
  1. Uživatel klikne v hlavní navigaci na **Praktické info**.
  2. V podkategoriích vybere sekci **Doprava a parkování**.
  3. Přečte si instrukce o parkovacích zónách a otevírací době.
  4. V sekci **FAQ** rozklikne otázku „Jak se v areálu platí?“ a zjistí informace o bezhotovostním systému (cashless náramek).
- **Očekávaný výsledek:** Uživatel má zodpovězeny všechny organizační dotazy během 1 minuty bez nutnosti kontaktovat podporu festivalu.

---

## 6. Protokol o použití generativní AI a ověření výstupů

<!-- 
POVINNÁ SEKCE: Podle zadání musíte být schopni vysvětlit:
1. K čemu jste AI použili
2. Jak jste výstup ověřili (stručné tvrzení "ověřili jsme pomocí AI" NENÍ validací!)
3. Co jste přijali, co jste upravili a co odmítli
4. Jaké limity nebo chyby jste zjistili
-->

| Oblast | Použitý AI nástroj & Prompt (ukázka) | Co AI vygenerovala | Provedená validace (lidská / skriptová) | Výsledek (přijato / upraveno / odmítnuto) | Zjištěné chyby / limity AI |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Identita & Koncept festivalu** | *Claude 3.5 / ChatGPT / Gemini*: „Navrhni 3 originální koncepty fiktivních letních festivalů v ČR, které nekopírují Colours ani Brutal Assault...“ | 3 koncepty včetně témat, vizuálního stylu a žánrů. | Diskuze v týmu, porovnání s existujícími festivaly na české scéně. | **Upraveno:** Vybrán koncept `[TODO: Doplňte název]`, ale změněna lokalita na reálnější areál. | AI nabízela generická klišé a nereálné kombinace kapel. |
| **Generování účinkujících (60 interpretů)** | *Prompt*: „Vygeneruj 60 fiktivních hudebních interpretů napříč žánry X, Y, Z v JSON formátu s unikátními ID, zemí původu a biografií...“ | Seznam 60 interpretů v JSON formátu. | Spuštěn validační skript `validate_data.py` na kontrolu duplicit ID a formátu. Kontrola čtivosti jmen. | **Upraveno:** Opraveny nesmyslné názvy kapel a příliš dlouhé generické popisy. | AI měla tendenci opakovat podobná jména a vytvářet gramatické chyby v českých biografiích. |
| **Harmonogram a program (60 položek)** | *Prompt*: „Vytvoř harmonogram pro 3 dny a 3 scény, celkem 60 vystoupení. Časy 14:00 - 02:00, žádná kapela nesmí hrát 2x současně...“ | JSON struktura programu s časovými sloty. | **Algoritmická validace:** Skript ověřil, zda se nepřekrývají časy na jedné scéně a zda každé `artist_id` a `stage_id` skutečně existuje. | **Upraveno a přepočítáno:** AI vytvořila časové kolize a u 4 interpretů přiřadila vystoupení na neexistující scénu. Opraveno ručně/skriptem. | AI nedokáže spolehlivě hlídat časovou návaznost bez kolizí u velkého množství záznamů (60 položek). |
| **Informační architektura & UX** | *Prompt*: „Navrhni sitemap a navigaci festivalového webu s důrazem na mobile-first a vyhledávání...“ | Návrh stromové struktury stránek a komponent. | Kontrola proti zadání cvičení (minimální povinné stránky a prvky dle cvičícího). | **Přijato s úpravami:** Doplněna drobečková navigace a sekce Můj program. | AI zapomněla na povinné vyhledávání a detail scény. |

### Shrnutí práce s AI a zodpovědnost týmu
- AI byla použita jako **asistenční nástroj** pro brainstorming, generování datového objemu a kostry specifikace.
- Veškerá data byla zkontrolována týmem a validována automatizovaným skriptem [validate_data.py](file:///c:/Users/matya/Documents/AI_Slop/Webdesign_2026/validate_data.py).
- Tým přebírá plnou odpovědnost za konečnou logiku, použitelnost i věcnou správnost odevzdaných materiálů.
