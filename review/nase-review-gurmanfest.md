> **Typ dokumentu:** Naše hodnocení cizího projektu (tým č. 164 – Gurmánfest 2027)

# **Cross-review projektu**



### **Metodika**

Web jsme hodnotili pomocí dvou formalizovaných metod a kontroly responzivity:


###### 1\. Kognitivní průchod uživatelskými scénáři (1. metoda):

Prošli jsme všechny 4 scénáře ze souboru `project-specification.md`:

Scénář 1 – Vyhledání degustace podle regionu (Burgundsko): Průchod z úvodní stránky do sekce Degustace a regiony, výběr regionu a kontrola detailu (splněno, drobný vizuální nález).

Scénář 2 – Vyhledání vystoupení hudební skupiny (Wohnout): Vyhledání skupiny v sekci Účinkující, zobrazení detailu a přechod do programu (splněno, významný nález při přepínání detailů).

Scénář 3 – Sestavení osobního festivalového programu: Filtrování podle dne, ukládání událostí a jejich zobrazení/odebrání v sekci Můj program (splněno bez problémů).

Scénář 4 – Doporučovač „Co si dát k poslechu?“: Volba preferencí a kontrola doporučeného regionu a degustace (splněno, nalezena nedodělaná poznámka u Jižní Moravy).





###### 2\. Heuristická analýza použitelnosti – 10 Nielsenových heuristik (2. metoda):

Hodnotili jsme rozhraní podle formalizovaných heuristik použitelnosti, zejména viditelnost stavu systému, konzistenci a minimalismus zobrazení.





###### Kontrolovaná kritéria (responzivita):

Zkontrolovali jsme zobrazení na desktopu i mobilním telefonu a čitelnost textů.





#### Co funguje



Přechody mezi jednotlivými stránkami jsou intuitivní a navigační menu se přizpůsobuje velikosti okna. Položky menu odpovídají tomu, co by člověk očekával, že v nich najde.

Responzivita na mobilu i desktopu je v pořádku a prvky se nikde nerozpadají.

Vyhledávání položek s pomocí filtrů je jednoduché a funguje spolehlivě.

Celá informační část je logicky rozdělena a dostatečně obsáhlá, aby nezmátla běžného uživatele.

Vizuálně je web konzistentní napříč stránkami, takže žádná sekce nepůsobí, že na web nepatří.

Všechny texty jsou dobře čitelné a barevný kontrast nepůsobí pro oči nepříjemně.

Neobsahuje žádné rozbité odkazy ani prázdné stránky.

Nenalezli jsme žádný nedostatek, který by se nám zdál kritický.









#### Seznam nálezů



###### Při přechodu mezi detaily není na první pohled zřejmé, že se detail změnil

Závažnost: Významná

Jak jsme nález objevili: Heuristika č. 1 (Viditelnost stavu systému) při průchodu detailem umělce (`ucinkujici.html`).

Nález a popis nedostatku:

Po překliknutí na jiného umělce se detail sice přepne, ale rozložení vypadá pro všechny umělce stejně a není dost výrazné. Kvůli tomu, že pod detailem vyskočí barevné obrázky ostatních skupin, si uživatel nejspíše ani nevšimne, že se detail změnil.



Řešení:

Zvýraznění karty aktivního detailu (např. odlišným rámečkem, krátkým zvýrazněním při přepnutí nebo plynulým odscrollováním na kartu detailu), aby bylo hned zřejmé, že se obsah změnil.





###### V detailu chybí obrázek skupiny / regionu

Závažnost: Drobná

Jak jsme nález objevili: Průchod Scénářem 1 (Burgundsko) a Scénářem 2 (Wohnout) + Heuristika č. 8 (Estetický a minimalistický design).

Nález a popis nedostatku:

Při procházení scénáře jsme narazili na to, že detail regionu/umělce je vizuálně velmi nevýrazný a pozornost od něj odvádí výrazná spodní část stránky. Detail tak nevynikne a uživatel ho nemusí na první pohled zaregistrovat či zpracovat.


Řešení:

Přidání obrázku do karty detailu, aby byl detail více poutavý a vyvážil se se zbytkem stránky.





###### V detailu regionu zůstala poznámka z vývojové fáze

Závažnost: Drobná

Jak jsme nález objevili: Průchod Scénářem 4 v detailu regionu Jižní Morava (`degustace.html`).

Nález a popis nedostatku:

Při procházení scénáře 4 jsme v detailu regionu Jižní Morava nalezli poznámku v závorce, která je nejspíše jen placeholder z fáze vývoje. V položce „Proč to funguje“ se v textu zobrazuje poznámka „(konkrétní farmu je nutné doplnit).“ Zobrazení nedokončených komentářů v uživatelském rozhraní působí nedodělaně a narušuje dojem hotového produktu. Zároveň se v položce Víno objevuje název vína, který se pak opakuje za položkou v závorce. Název vína je tam tedy uveden 2x za sebou.



Řešení:

Smazat vývojovou poznámku v závorce a odstranit duplicitní název vína u regionu Jižní Morava, aby detail působil profesionálně.





### Závěr



Stránka je plně funkční, responzivní a intuitivní. Mimo pár drobných vizuálních a obsahových nedostatků se na ní dobře orientuje a splňuje vše, co by mohl běžný uživatel očekávat.





### Použití AI a vlastní ověření



AI byla použita jako pomocný nástroj pro strukturování review a formulaci doporučení. Každý uvedený nález jsme sami ručně ověřili přímo v prohlížeči na hodnoceném webu.
