#!/usr/bin/env python3
"""
Validační skript pro kontrolu datové základny festivalu (data.json).
Ověřuje minimální požadavky dle zadání pro Cvičení 2:
  - Minimálně 3 dny
  - Minimálně 2 scény / místa
  - Minimálně 60 unikátních účinkujících
  - Minimálně 60 programových položek
  - Referenční integrita (artist_id i stage_id musí existovat)
  - Kontrola časových kolizí na stejné scéně ve stejný den
"""

import json
import sys
from pathlib import Path
from datetime import datetime

# Zajistí správné kódování pro Windows konzoli
if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

DATA_FILE = Path(__file__).parent / "data.json"

def validate_festival_data():
    if not DATA_FILE.exists():
        print(f"❌ CHYBA: Soubor {DATA_FILE.name} nebyl nalezen!")
        return False

    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
    except Exception as e:
        print(f"❌ CHYBA: Soubor {DATA_FILE.name} není validní JSON: {e}")
        return False

    errors = []
    warnings = []

    # 1. Kontrola kořenových entit
    required_keys = ["festival", "stages", "artists", "program"]
    for key in required_keys:
        if key not in data:
            errors.append(f"Chybí povinná hlavní entita: '{key}'")

    if errors:
        print("❌ Chyba ve struktuře:")
        for err in errors:
            print(f"   - {err}")
        return False

    festival = data.get("festival", {})
    stages = data.get("stages", [])
    artists = data.get("artists", [])
    program = data.get("program", [])

    print("=" * 60)
    print(f"🔍 KONTROLA DATOVÉ ZÁKLADNY: {festival.get('name', 'Neznámý festival')}")
    print("=" * 60)

    # 2. Kontrola festivalu
    fest_days = festival.get("days", [])
    if len(fest_days) < 3:
        errors.append(f"Festival má pouze {len(fest_days)} dny/dní. Požadováno je minimálně 3!")
    else:
        print(f"  ✅ Dny festivalu: {len(fest_days)} ({', '.join([d.get('date', d.get('id', '')) for d in fest_days])})")

    # 3. Kontrola scén
    stage_ids = set()
    for s in stages:
        sid = s.get("id")
        if not sid:
            errors.append("Některá scéna nemá vyplněné 'id'!")
        elif sid in stage_ids:
            errors.append(f"Duplicitní ID scény: '{sid}'")
        else:
            stage_ids.add(sid)

    if len(stage_ids) < 2:
        errors.append(f"Máte pouze {len(stage_ids)} scény/místa. Požadováno je minimálně 2!")
    else:
        print(f"  ✅ Scény / Místa: {len(stage_ids)} ({', '.join(stage_ids)})")

    # 4. Kontrola účinkujících
    artist_ids = set()
    for a in artists:
        aid = a.get("id")
        if not aid:
            errors.append(f"Účinkující '{a.get('name', 'Neznámé jméno')}' nemá 'id'!")
        elif aid in artist_ids:
            errors.append(f"Duplicitní ID účinkujícího: '{aid}'")
        else:
            artist_ids.add(aid)

    if len(artist_ids) < 60:
        errors.append(f"Počet účinkujících je {len(artist_ids)}. Požadováno je minimálně 60!")
    else:
        print(f"  ✅ Účinkující: {len(artist_ids)} unikátních interpretů (splňuje min. 60)")

    # 5. Kontrola programu
    program_ids = set()
    day_stage_slots = {}  # (day, stage_id) -> list of (start, end, prog_id, artist_id)

    valid_day_ids = {d.get("id") for d in fest_days if "id" in d}

    for item in program:
        pid = item.get("id")
        if not pid:
            errors.append("Některá programová položka nemá 'id'!")
            continue
        if pid in program_ids:
            errors.append(f"Duplicitní ID programové položky: '{pid}'")
        program_ids.add(pid)

        aid = item.get("artist_id")
        sid = item.get("stage_id")
        day = item.get("day")
        start = item.get("start_time")
        end = item.get("end_time")

        # Kontrola referenční integrity
        if aid not in artist_ids:
            errors.append(f"Položka '{pid}': Odkazuje na neexistující artist_id '{aid}'")
        if sid not in stage_ids:
            errors.append(f"Položka '{pid}': Odkazuje na neexistující stage_id '{sid}'")
        if valid_day_ids and day not in valid_day_ids:
            warnings.append(f"Položka '{pid}': Den '{day}' neodpovídá žádnému id ze seznamu festival.days")

        # Časová kontrola kolizí
        if start and end and sid and day:
            try:
                from datetime import timedelta
                t_start = datetime.strptime(start, "%H:%M")
                t_end = datetime.strptime(end, "%H:%M")

                # Noční festivalový režim: časy mezi 00:00 a 08:00 jsou považovány za dojezd noci
                if t_start.hour < 8:
                    t_start += timedelta(days=1)
                if t_end.hour < 8 or t_end <= t_start:
                    t_end += timedelta(days=1)

                slot_key = (day, sid)
                if slot_key not in day_stage_slots:
                    day_stage_slots[slot_key] = []

                # Ověřit kolizi se stávajícími sloty na stejné scéně
                for ex_start, ex_end, ex_pid, ex_aid in day_stage_slots[slot_key]:
                    # Překryv [start, end) a [ex_start, ex_end)
                    if max(t_start, ex_start) < min(t_end, ex_end):
                        warnings.append(
                            f"Časová kolize na scéně '{sid}' v den '{day}': "
                            f"'{pid}' ({start}-{end}) se překrývá s '{ex_pid}' ({ex_start.strftime('%H:%M')}-{ex_end.strftime('%H:%M')})"
                        )
                day_stage_slots[slot_key].append((t_start, t_end, pid, aid))
            except ValueError:
                errors.append(f"Položka '{pid}': Čas start_time ('{start}') nebo end_time ('{end}') není ve formátu HH:MM")

    if len(program_ids) < 60:
        errors.append(f"Počet programových položek je {len(program_ids)}. Požadováno je minimálně 60!")
    else:
        print(f"  ✅ Programové položky: {len(program_ids)} vystoupení (splňuje min. 60)")

    # 6. Vyhodnocení
    print("-" * 60)
    if warnings:
        print(f"⚠️  VAROVÁNÍ ({len(warnings)}):")
        for w in warnings[:10]:
            print(f"   - {w}")
        if len(warnings) > 10:
            print(f"   ... a dalších {len(warnings) - 10} varování.")

    if errors:
        print(f"\n❌ CHYBY VALIDACE ({len(errors)}):")
        for err in errors[:15]:
            print(f"   - {err}")
        if len(errors) > 15:
            print(f"   ... a dalších {len(errors) - 15} chyb.")
        print("\n❌ DATA NEJSOU PLATNÁ! Opravte výše uvedené chyby před odevzdáním.")
        return False

    print("\n🎉 VŠECHNY KONTROLY PROŠLY ÚSPĚŠNĚ!")
    print("Datová základna splňuje veškeré požadavky zadání pro Cvičení 2.")
    return True

if __name__ == "__main__":
    success = validate_festival_data()
    sys.exit(0 if success else 1)
