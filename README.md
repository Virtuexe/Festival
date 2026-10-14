# Projekt Webdesign – Fiktivní Festival

Tento repozitář slouží pro týmový semestrální projekt webu fiktivního festivalu.

## 📌 Rychlý přehled pro Cvičení 2

Na 2. cvičení se odevzdává a prezentuje:
1. **`project-specification.md`** – Projektová specifikace (identita, účel, cílové skupiny, informační architektura, min. 3 scénáře, AI protokol).
2. **`data.json`** – Datová základna (min. 3 dny, min. 2 scény, min. 60 účinkujících, min. 60 programových položek).
3. **Prezentace (3–5 min)** – Šablona viz `prezentace-cviceni-2.md` (či vyexportovaná do PDF/PPTX).

> **Důležité pravidlo:** První a druhý výstup jsou závazným východiskem projektu! Pozdější změny jsou povoleny max. do cca 15 % a musí být řádně zdůvodněny validací/review.

---

## 🗂 Struktura projektu

```text
.
├── project-specification.md   # [CV2] Specifikace festivalu, UX a IA
├── data.json                  # [CV2] Konzistentní databáze festivalu (min. 60 účinkujících, 60 položek)
├── validate_data.py           # Pomocný skript pro validaci data.json (kontrola počtů a relací)
├── prezentace-cviceni-2.md    # [CV2] Osnova / slidy prezentace na cvičení 2 (3–5 minut)
├── documentation.md           # Šablona pro finální souhrnnou dokumentaci
├── prototype/                 # [CV3] Složka pro low/mid-fidelity prototyp
│   └── README.md
├── web/                       # [CV4+] Složka samotného client-side webu
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── images/
└── review/                    # [CV5-6] Podklady pro cross-review
    └── received-review.md
```

---

## ✅ Checklist pro odevzdání na Cvičení 2

- [ ] Vybrat a domluvit si fiktivní festival (název, téma, styl – nesmí být 1:1 kopií existujícího).
- [ ] Vyplnit všechny sekce v `project-specification.md` (nahradit všechny `TODO` bloky).
- [ ] Vytvořit konzistentní `data.json`:
  - [ ] Minimálně 3 festivalové dny
  - [ ] Minimálně 2 scény/místa
  - [ ] Minimálně 60 unikátních účinkujících
  - [ ] Minimálně 60 programových položek
  - [ ] Validní vazby (každé vystoupení odkazuje na existujícího účinkujícího a scénu)
- [ ] Spustit kontrolu dat: `python validate_data.py` (musí projít bez chyb).
- [ ] Zkontrolovat minimálně 3 klíčové uživatelské scénáře v `project-specification.md`.
- [ ] Vyplnit kapitolu o použití AI (k čemu použito, prompt, jak ověřeno, co zamítnuto).
- [ ] Připravit prezentaci na 3–5 minut (osnova v `prezentace-cviceni-2.md`).
- [ ] Odevzdat soubory do Moodlu před začátkem cvičení.
