> **Typ dokumentu:** Přijaté hodnocení (od oponentního týmu na náš projekt Aetheria Festival 2027)

**RECENZE WEBOVÉ PREZENTACE**

# **Aetheria Festival 2027**

Oponentské hodnocení uživatelské přívětivosti, vzhledu a funkčnosti

# **1\. Celkové zhodnocení**

Web má dobře rozpoznatelnou strukturu a pro návštěvníka nabízí důležité části na jednom místě: harmonogram, seznam účinkujících, přehled scén a praktické informace. Pozitivně hodnotíme také vyhledávání, filtrování podle dne a scény a možnost sestavit si vlastní program. Ukládání výběru do localStorage je praktické, protože návštěvník nemusí svůj seznam koncertů vytvářet při každém otevření stránky znovu.

Největší prostor ke zlepšení se nachází v detailech interakce s oblíbenými koncerty a v jednotnosti rozhraní. Právě plánování programu je jednou z hlavních funkcí festivalového webu, a proto by mělo být řešení časových kolizí co nejpřesnější a pro uživatele snadno pochopitelné. Dále je důležité sjednotit informace o festivalu, aby návštěvník nedostal odlišné údaje podle toho, kterou část webu čte.

# **2\. Zjištěné nedostatky a doporučení**

**1\. Nahrazení více kolidujících koncertů najednou  \[VÝZNAMNÁ\]**

**Zjištění:** Pokud má uživatel v Mém programu uložené dva koncerty, které se časově překrývají, a následně přidá třetí koncert kolidující s oběma, volba „Nahradit“ odstraní oba původní koncerty. Zdrojový kód vytváří seznam všech kolidujících položek a při potvrzení je všechny odebere.

**Dopad:** Uživatel může nechtěně přijít o koncert, který si chtěl ponechat. Rozhodnutí je příliš hromadné a nedává možnost vybrat, který konkrétní koncert má být nahrazen.

**Doporučení:** V dialogu nabídnout jednotlivé kolidující koncerty samostatně, například volby „Nahradit první“, „Nahradit druhý“ a případně „Nahradit oba“. Výchozí volbou by nemělo být automatické odstranění všech kolidujících položek.

**2\. Nejednotný vzhled karet v jednotlivých sekcích  \[DROBNÁ\]**

**Zjištění:** Karty v sekci Scény a Praktické info působí zaobleněji, zatímco karty v Harmonogramu a u Účinkujících mají často hranatější vzhled. Rozdíl je patrný zejména při přecházení mezi částmi webu.

**Dopad:** Rozhraní působí méně sjednoceně a může vyvolávat dojem, že jednotlivé sekce vznikaly odděleně. Nejde o funkční chybu, ale o nedostatek vizuální konzistence.

**Doporučení:** Sjednotit základní komponenty pomocí společných CSS proměnných pro zaoblení rohů, okraje, stíny a vnitřní odsazení. Odlišnosti ponechat pouze tam, kde mají jasný funkční důvod.

**3\. Zbytečné tlačítko „Hotovo“ ve filtrech  \[DROBNÁ\]**

**Zjištění:** Filtry se aplikují bezprostředně po změně vybrané volby. Přesto je v dolní části panelu také tlačítko „Hotovo“, které pouze zavře panel.

**Dopad:** Tlačítko může působit dojmem, že je nutné výběr potvrdit, přestože změny již proběhly. Přidává tak zbytečný krok a může mást uživatele.

**Doporučení:** Nahradit tlačítko „Hotovo“ jednoduchou ikonou zavření (křížkem) v horní části panelu. Zachovat možnost zavření kliknutím mimo panel a klávesou Escape.

**4\. Kolizní upozornění v detailu interpreta  \[DROBNÁ\]**

**Zjištění:** V detailu interpreta se může zobrazit informace o časové kolizi, ale při pokusu uložit koncert se zároveň otevírá další samostatné dialogové okno pro řešení kolize. Uživatel tak dostává upozornění ve dvou vrstvách.

**Dopad:** Další dialog přerušuje práci s detailem interpreta a může působit rušivě. Uživatel musí přepínat pozornost mezi informací v detailu a samostatným oknem.

**Doporučení:** Zobrazit možnosti řešení přímo v detailu interpreta, například jako rozbalenou část pod informací o koncertu. Pokud samostatný dialog zůstane, měl by být jeho účel jasný a neměl by zbytečně překrývat již zobrazené upozornění.

**5\. Nesoulad v popisu délky festivalu  \[VÝZNAMNÁ\]**

**Zjištění:** V datovém souboru je festival popsán jako „Čtyřdenní“, ale datumový rozsah je 25.–27. 6\. 2027 a seznam festivalových dnů obsahuje pouze pátek, sobotu a neděli, tedy tři dny.

**Dopad:** Návštěvník může získat nejasnou představu o délce akce. Rozpor snižuje důvěryhodnost informací a může komplikovat plánování návštěvy.

**Doporučení:** Rozhodnout, zda má festival trvat tři, nebo čtyři dny. Podle toho upravit popis, datumový rozsah, seznam dnů i harmonogram tak, aby všechny části uváděly stejné informace.

**6\. Rozdílné označení místa konání  \[VÝZNAMNÁ\]**

**Zjištění:** V titulku stránky a hlavním úvodním textu je uvedeno „Dolní Vítkovice“, zatímco strukturovaná data Schema.org v HTML a datový soubor uvádějí „Industriální areál Stará Huť“.

**Dopad:** Místo konání je pro návštěvníka zásadní informace. Rozdílné názvy mohou vyvolat nejistotu, kam se má skutečně dostavit; nesoulad se může projevit také ve strojově zpracovávaných informacích.

**Doporučení:** Sjednotit název a adresu místa ve viditelném obsahu, metadatech i strukturovaných datech. Pokud jde o dvě různá označení stejného areálu, vysvětlit jejich vztah.

**7\. Interpret bez vystoupení v harmonogramu  \[DROBNÁ\]**

**Zjištění:** Datový soubor obsahuje 62 účinkujících, ale u interpreta „Snění za Dne“ není nalezena odpovídající položka v seznamu 62 vystoupení.

**Dopad:** Uživatel může interpreta najít v seznamu účinkujících, ale nemusí zjistit, kdy a kde vystupuje. To je matoucí zejména v případě, že návštěvník chce koncert přidat do vlastního programu.

**Doporučení:** Doplnit vystoupení včetně dne, času a scény, nebo jasně označit, že interpret nemá samostatný koncert v harmonogramu. Zároveň doporučujeme kontrolovat úplnost vazeb mezi seznamem účinkujících a programem.

# **4\. Pozitivní stránky webu**

* Přehledné rozdělení hlavních částí webu na Harmonogram, Účinkující, Scény a Praktické info.  
* Vyhledávání umožňuje rychle dohledat kapelu, žánr nebo scénu a pomáhá zkrátit cestu k požadované informaci.  
* Filtry podle festivalového dne, scény a dalších kategorií podporují orientaci v rozsáhlejším programu.  
* Funkce Můj program je pro festivalový web užitečná a ukládání výběru mezi návštěvami zvyšuje praktičnost.  
* Detail interpreta spojuje základní informace o účinkujícím s údaji o jeho koncertu.  
* V HTML jsou použity sémantické prvky, popisky formulářových prvků a odkaz pro přeskočení na hlavní obsah, což jsou dobré základy přístupnosti.

# **5\. Doporučené pořadí oprav**

| Priorita | Co upravit | Důvod |
| :---- | :---- | :---- |
| **1 – vysoká** | Výběr konkrétního koncertu při nahrazování kolizí. | Zabránit nechtěné ztrátě uloženého programu. |
| **2 – vysoká** | Sjednotit délku festivalu a místo konání ve všech zdrojích. | Zajistit správnost zásadních informací. |
| **3 – střední** | Zpřehlednit řešení kolize v detailu interpreta. | Zjednodušit hlavní uživatelský scénář. |
| **4 – střední** | Sjednotit vzhled karet a ovládání filtrů. | Zlepšit konzistenci a plynulost používání. |
| **5 – nižší** | Doplnit nebo vysvětlit chybějící vystoupení interpreta. | Zajistit úplnost programu. |

# **6\. Závěrečné hodnocení**

Aetheria Festival 2027 má dobrý základ a nabízí funkce, které návštěvník hudebního festivalu skutečně využije. Největší přínos webu spočívá v propojení harmonogramu, informací o účinkujících a možnosti sestavit si vlastní program. Aby však web působil jako dotažený celek, je potřeba odstranit nejednoznačnosti v údajích o festivalu a zpřesnit práci s časovými kolizemi.

Za nejdůležitější považujeme úpravu nahrazování kolidujících koncertů. Uživatel by měl mít vždy kontrolu nad tím, které položky ze svého programu odstraní. Následně doporučujeme sjednotit informace o místě a délce konání a provést vizuální sjednocení jednotlivých sekcí. Po zapracování těchto změn bude web přehlednější, důvěryhodnější a pohodlnější pro plánování návštěvy festivalu.

**Poznámka k metodice:** Připomínky 1–4 vycházejí také z uživatelských situací popsaných v dodaném dokumentu. Další body byly identifikovány kontrolou HTML a datových souborů v ZIP archivu. Hodnocení neobsahuje tvrzení o výsledcích kompletního testování na reálných mobilních zařízeních.

# **7\. Využití AI**

AI jsme využili na napsání textu. Prezentovali jsme mu naše poznatky a dodatky a pouze zadali prompt: Sepiš toto dohromady do souvislých srozumitelných vět, jelikož my takto formální mluvy schopni zkrátka nejsme.

