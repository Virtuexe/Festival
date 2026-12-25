#!/usr/bin/env python3
"""
Generátor ukázkové datové základny pro fiktivní festival.
Vytvoří plnohodnotný data.json splňující veškeré požadavky zadání:
  - 3 dny (Pátek, Sobota, Neděle)
  - 3 scény (Main Stage, Synth Haven, Acoustic Grove)
  - 60+ fiktivních účinkujících různých žánrů s popisy a tagy
  - 60+ programových položek bez časových kolizí
"""

import json
import sys
from pathlib import Path

# Zajistí správné kódování pro Windows konzoli
if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

DATA_FILE = Path(__file__).parent / "data.json"

festival_meta = {
    "id": "aetheria-fest-2027",
    "name": "Aetheria Festival 2027",
    "edition": "4. ročník",
    "year": 2027,
    "tagline": "Oáza vizuálního umění, nezávislého zvuku a letní atmosféry",
    "description": "Třídenní fiktivní festival v unikátních industriálních kulisách spojující moderní elektroniku, indie kytary, ambientní oázu a udržitelnou gastronomii.",
    "location": {
        "name": "Industriální areál Stará Huť (Dolní Vítkovice)",
        "city": "Ostrava",
        "country": "Česká republika",
        "coordinates": {"lat": 49.8356, "lng": 18.2925},
        "address": "Ruská 2993, 703 00 Ostrava-Vítkovice"
    },
    "date_range": "25. 6. – 27. 6. 2027",
    "days": [
        {"id": "day-1", "date": "2027-06-25", "name": "Pátek", "label": "Pátek 25. 6."},
        {"id": "day-2", "date": "2027-06-26", "name": "Sobota", "label": "Sobota 26. 6."},
        {"id": "day-3", "date": "2027-06-27", "name": "Neděle", "label": "Neděle 27. 6."}
    ],
    "socials": {
        "instagram": "https://instagram.com/aetheriafest_fake",
        "spotify": "https://spotify.com/playlist/fake_aetheria",
        "facebook": "https://facebook.com/aetheriafest_fake"
    }
}

stages = [
    {
        "id": "stage-main",
        "name": "Apex Main Stage",
        "type": "open-air",
        "capacity": 7500,
        "description": "Hlavní festivalové pódium s masivní LED projekční stěnou, laserovou show a špičkovým prostorovým ozvučením L-Acoustics.",
        "location_hint": "Centrální nádvoří areálu u vysoké pece"
    },
    {
        "id": "stage-synth",
        "name": "Neon Haven (Krytá hala)",
        "type": "indoor",
        "capacity": 3000,
        "description": "Krytá industriální hala zaměřená na synthwave, techno, modular synth a hypnotickou světelnou choreografii.",
        "location_hint": "Bývalá kompresorovna, sektor B"
    },
    {
        "id": "stage-acoustic",
        "name": "Forest Sanctuary",
        "type": "covered-outdoor",
        "capacity": 1500,
        "description": "Klidná zóna s posezením v zeleni, akustickými sety, ambientními zvukovými lázněmi a ranními workshopy.",
        "location_hint": "Parková zóna u řeky Ostravice"
    }
]

# 62 unikátních účinkujících
raw_artists = [
    # Headliners / Indie
    ("art-01", "The Midnight Echoes", "Indie Rock / Post-Punk", "Velká Británie", "Kvartet z Bristolu kombinující melancholické kytarové riffy s pulzujícími syntezátory.", "headliner"),
    ("art-02", "Aurora Borealis Club", "Dream Pop / Shoegaze", "Švédsko", "Éterické vokály a hutné stěny reverbu, které posluchače přenesou do severské noci.", "headliner"),
    ("art-03", "Kryštofův Stín", "Alternative Rock", "Česko", "Tuzemský objev roku s poetickými českými texty a syrovým klubovým zvukem.", "regular"),
    ("art-04", "Velvet Frequency", "Neo-Psychedelia", "Austrálie", "Psychedelické varhany, groovy baskytary a retro estetika 70. let v moderním hávu.", "regular"),
    ("art-05", "Luna & The Astronauts", "Indie Pop", "Německo", "Chytlavé melodie, energické bicí a texty o vesmírné samotě i lásce.", "regular"),
    ("art-06", "Brutální Poctivost", "Post-Hardcore", "Slovensko", "Nekompromisní energie, upřímný projev a masivní moshpity před pódiem.", "regular"),
    ("art-07", "Ghost Tape '84", "Lo-Fi Indie", "USA", "Analogové magnetofonové pásky, nostalgické melodie a intímní atmosféra.", "regular"),
    ("art-08", "Echoes of Prague", "Modern Chamber Rock", "Česko", "Spojení smyčcového kvarteta s dravou rockovou sekcí.", "regular"),
    ("art-09", "Silent Horizon", "Post-Rock", "Island", "Pozvolna gradující epické instrumentální kompozice trvající desítky minut.", "regular"),
    ("art-10", "Divočina v Nás", "Folk Rock", "Česko", "Tradiční nástroje, housle a moderní bicí podtržené nespoutaným vokálem.", "regular"),

    # Electronic / Synthwave / Cyber
    ("art-11", "CyberPulse", "Darksynth / Cyberpunk", "Francie", "Rychlé arpeggia, dunivá basa a atmosféra nočního neonového Tokia.", "headliner"),
    ("art-12", "Vector Shift", "Synthwave / Outrun", "Kanada", "Retro futurismus inspirovaný videohrami z 80. let a filmovými honičkami.", "regular"),
    ("art-13", "Kód 404", "IDM / Glitch", "Česko", "Matematicky přesné beaty, živé modulární syntetizátory a generativní vizuály.", "regular"),
    ("art-14", "SubZero Bass", "Drum and Bass / Neurofunk", "Rakousko", "Hutné basové linky a nekompromisní rychlost pro pozdní noční hodiny.", "regular"),
    ("art-15", "Plasma Wave", "Future Garage", "Velká Británie", "Synkopované rytmy, hluboké sub-basy a melancholické vokální samply.", "regular"),
    ("art-16", "Neural Drift", "Modular Techno", "Německo", "Čistě hardwarový live-set bez použití počítače od berlínského undergroundového mága.", "regular"),
    ("art-17", "Aura Protocol", "Melodic Techno", "Švýcarsko", "Hluboké melodie gradující do hypnotického rytmu, který nenechá nikoho stát.", "regular"),
    ("art-18", "Hyperdrive Kid", "Chiptune / Electro", "Japonsko", "Hudba tvořená na upravených konzolích Game Boy v kombinaci s živými bicími.", "regular"),
    ("art-19", "Vlna Zvuku", "Synthpop", "Česko", "České texty, analogové Moogy a taneční rytmy z 80. let v současném pojetí.", "regular"),
    ("art-20", "Solar Flare", "Psytrance", "Izrael", "Psychotické frekvence, rychlý kick a transcendentální atmosféra.", "regular"),

    # Ambient / Acoustic / Chill / Neo-Classical
    ("art-21", "Elowen Green", "Acoustic Folk", "Irsko", "Průzračný hlas doprovázený fingerpicking kytarou a keltskou harfou.", "regular"),
    ("art-22", "Marek Hladík Trio", "Contemporary Jazz", "Česko", "Mladé jazzové trio bořící hranice mezi improvizací a elektronickou hudbou.", "regular"),
    ("art-23", "Deep Forest Drone", "Dark Ambient", "Finsko", "Zvuky severských lesů, terénní nahrávky vody a nízké frekvence.", "regular"),
    ("art-24", "Klára & Klavír", "Neo-Classical", "Česko", "Minimalistické klavírní skladby s jemným doprovodem violoncella.", "regular"),
    ("art-25", "Breeze Whispers", "Ethereal Ambient", "Norsko", "Zpívající mísy, ambientní kytarové smyčky a meditační plochy.", "regular"),
    ("art-26", "Nomad Strings", "World Music / Flamenco", "Španělsko", "Virtuózní španělské kytary a perkusivní rytmy andaluské tradice.", "regular"),
    ("art-27", "Tiché Údolí", "Acoustic Duo", "Slovensko", "Dvě akustické kytary a harmonické vokály zpívající o návratu k přírodě.", "regular"),
    ("art-28", "Harmonic Zen", "Sound Bath / Meditation", "Česko", "Ranní zvuková lázeň s gongy, tibetskými mísami a dechovými cvičeními.", "workshop"),
    ("art-29", "Coffee & Cassettes", "Chillhop / Lo-Fi Beats", "Nizozemsko", "Houpavé hip-hopové beaty s vinylovým praskotem ideální k odpolední kávě.", "regular"),
    ("art-30", "Symphonia Nova", "String Ensemble", "Česko", "Mladí konzervatoristé hrající filmové melodie i úpravy rockových hitů.", "regular"),

    # Další účinkující pro naplnění 60+ položek
    ("art-31", "Basement Echo", "Garage Rock", "Velká Británie", "Rychlé tříakordové vypalovačky ze špinavé londýnské zkušebny.", "regular"),
    ("art-32", "Prisma V", "Synthwave", "Polsko", "Melodický retrowave se zasněnými saxofonovými sóly.", "regular"),
    ("art-33", "Světelný Kužel", "Indie Pop", "Česko", "Barevná pódiová show, energický zpěv a chytlavé refrény.", "regular"),
    ("art-34", "Glitch Maiden", "Hyperpop", "Švédsko", "Extrémně rychlý digitální pop s přebuzenými basy a autotunem.", "regular"),
    ("art-35", "Vojtěch a Kytara", "Singer-Songwriter", "Česko", "Písničkář s humornými i kousavými texty o každodenním životě.", "regular"),
    ("art-36", "Monolith Sound", "Stoner Rock", "USA", "Těžké podladěné kytary a valivé tempo inspirované pouštní krajinou.", "regular"),
    ("art-37", "Liquid Groove", "Liquid Funk", "Velká Británie", "Jemný melodický drum & bass s vlivy soulu a jazzu.", "regular"),
    ("art-38", "Snění za Dne", "Shoegaze", "Česko", "Pražská čtveřice topící se v krabičkách a kytarovém hluku.", "regular"),
    ("art-39", "Urban Shaman", "Tribal Downtempo", "Brazílie", "Jihoamerické domorodé rytmy spojené s moderní pomalou elektronikou.", "regular"),
    ("art-40", "Polární Liška", "Nordic Folk", "Norsko", "Tradiční severské nástroje a hrdelní zpěvy.", "regular"),
    ("art-41", "Neonové Slzy", "Coldwave", "Česko", "Temná novovlnná nostalgie s dunivou bicí mašinou a basou.", "regular"),
    ("art-42", "The Rusty Spiders", "Blues Rock", "USA", "Poctivý vintage blues rock s foukací harmonikou a kytarovým distortionem.", "regular"),
    ("art-43", "Zero Latency", "Industrial Techno", "Německo", "Hrubé kovové perkuse a nekompromisní čtyřčtvrťový tep.", "regular"),
    ("art-44", "Pavel Vlasák", "Acoustic Fingerstyle", "Česko", "Instrumentální kytarová virtuozita a perkusivní údery do těla nástroje.", "regular"),
    ("art-45", "Velvet Bloom", "Soul / R&B", "Francie", "Sametový ženský hlas doprovázený živou dechovou sekcí a Rhodes pianem.", "regular"),
    ("art-46", "Kvantový Skok", "Dub Techno", "Česko", "Prostorové echové ozvěny a nekonečné repetitivní akordy.", "regular"),
    ("art-47", "Modré Hory Echo", "Folk / Bluegrass", "Slovensko", "Tradiční bendžo, housle a tříhlasé vokální harmonie.", "regular"),
    ("art-48", "Digital Sunset", "Chillwave", "USA", "Zvuky šumění moře, rozostřené klávesy a letní odpolední pohoda.", "regular"),
    ("art-49", "Červený Trpaslík Sound", "Funk / Disco", "Česko", "Nakažlivý taneční funk s bláznivými kostýmy a dechy.", "regular"),
    ("art-50", "The Glass Mirrors", "Art Rock", "Velká Británie", "Progresivní struktury skladeb s divadelním vizuálním projevem.", "regular"),
    ("art-51", "Bassline Architects", "UK Garage", "Velká Británie", "Rychlé dvoukrokové beaty a těžké sub-basy pro ranní hodiny.", "regular"),
    ("art-52", "Tereza a Violoncello", "Modern Classical", "Česko", "Smyčcové vrstvení přes pedálový looper vytvářející filmové scény.", "regular"),
    ("art-53", "Midnight Driver", "Synthwave", "Francie", "Noční jízda po prázdné dálnici s retro syntezátory.", "regular"),
    ("art-54", "Půlnoční Blesk", "Hard Rock", "Česko", "Klasické kytarové sólování a energie tuzemského rocku.", "regular"),
    ("art-55", "Echo Chamber", "Dub / Reggae", "Jamajka", "Hluboké basy, space echo a uvolněná karibská atmosféra.", "regular"),
    ("art-56", "Vesmírný Prach", "Space Ambient", "Česko", "Zvukové nahrávky radioteleskopů převedené do hudební kompozice.", "regular"),
    ("art-57", "Kolektiv 99", "Drum and Bass", "Česko", "Místní DJské seskupení reprezentující ostravskou klubovou scénu.", "regular"),
    ("art-58", "Acoustic Canvas", "Acoustic Pop", "Rakousko", "Dvojhlasé jemné písně plné optimismu a melodických háčků.", "regular"),
    ("art-59", "Acid Rain Project", "Acid Techno", "Belgie", "Ikonická basová linka Roland TB-303 v syrovém tanečním podání.", "regular"),
    ("art-60", "Finální Akord", "Orchestral Rock", "Česko", "Slavnostní zakončení festivalu spojující rockovou kapelu s žesťovým orchestrem.", "headliner"),
    ("art-61", "Morning Sunrise Yoga", "Ambient Soundscape", "Česko", "Ranní jemná hudba k probuzení těla i mysli.", "workshop"),
    ("art-62", "DJ Starlight", "Deep House", "Německo", "Melodický house pro západ slunce nad industriálním areálem.", "regular")
]

artists = []
for a in raw_artists:
    artists.append({
        "id": a[0],
        "name": a[1],
        "genre": a[2],
        "country": a[3],
        "bio": a[4],
        "category": a[5],
        "image": f"images/artists/{a[0]}.jpg",
        "links": {
            "spotify": f"https://spotify.com/artist/fake_{a[0]}",
            "web": f"https://{a[0]}.example.com"
        }
    })

# Sestavení 62 programových položek bez kolizí (3 dny, 3 scény)
# Časové sloty bez překryvu pro každou scénu
schedule = []
prog_counter = 1

slots_by_day = {
    "day-1": {
        "stage-main": [
            ("14:30", "15:30", "art-07"),
            ("16:00", "17:15", "art-08"),
            ("17:45", "19:00", "art-03"),
            ("19:30", "20:45", "art-04"),
            ("21:30", "23:00", "art-01"),  # Main headliner Day 1
            ("23:30", "01:00", "art-06")
        ],
        "stage-synth": [
            ("15:30", "16:30", "art-41"),
            ("17:00", "18:15", "art-19"),
            ("18:45", "20:00", "art-18"),
            ("20:30", "21:45", "art-13"),
            ("22:15", "23:45", "art-11"),  # Synth headliner Day 1
            ("00:15", "02:00", "art-14"),
            ("02:15", "04:00", "art-51")
        ],
        "stage-acoustic": [
            ("13:30", "14:30", "art-40"),
            ("15:00", "16:00", "art-28"),
            ("16:30", "17:30", "art-21"),
            ("18:00", "19:15", "art-24"),
            ("19:45", "21:00", "art-26"),
            ("21:30", "22:45", "art-29"),
            ("23:15", "00:30", "art-25")
        ]
    },
    "day-2": {
        "stage-main": [
            ("14:00", "15:00", "art-48"),
            ("15:30", "16:45", "art-05"),
            ("17:15", "18:30", "art-10"),
            ("19:00", "20:15", "art-31"),
            ("20:45", "22:00", "art-09"),
            ("22:30", "00:00", "art-02"),  # Main headliner Day 2
            ("00:30", "01:45", "art-36")
        ],
        "stage-synth": [
            ("16:30", "17:45", "art-32"),
            ("18:15", "19:30", "art-15"),
            ("20:00", "21:15", "art-12"),
            ("21:45", "23:00", "art-17"),
            ("23:30", "01:00", "art-16"),
            ("01:15", "02:45", "art-20"),
            ("03:00", "04:30", "art-43")
        ],
        "stage-acoustic": [
            ("11:00", "12:15", "art-61"),  # Morning yoga
            ("13:30", "14:45", "art-22"),
            ("15:15", "16:30", "art-27"),
            ("17:00", "18:15", "art-30"),
            ("18:45", "20:00", "art-35"),
            ("20:30", "21:45", "art-23"),
            ("22:15", "23:30", "art-39")
        ]
    },
    "day-3": {
        "stage-main": [
            ("13:30", "14:30", "art-38"),
            ("15:00", "16:15", "art-33"),
            ("16:45", "18:00", "art-42"),
            ("18:30", "19:45", "art-49"),
            ("20:15", "21:30", "art-50"),
            ("22:00", "23:45", "art-60"),  # Grand Finale Headliner Day 3
            ("00:15", "01:30", "art-54")
        ],
        "stage-synth": [
            ("14:30", "15:30", "art-62"),
            ("16:00", "17:15", "art-34"),
            ("17:45", "19:00", "art-46"),
            ("19:30", "20:45", "art-53"),
            ("21:15", "22:30", "art-37"),
            ("23:00", "00:30", "art-59"),
            ("00:45", "02:15", "art-57")
        ],
        "stage-acoustic": [
            ("12:00", "13:00", "art-61"),
            ("13:30", "14:45", "art-44"),
            ("15:15", "16:30", "art-45"),
            ("17:00", "18:15", "art-47"),
            ("18:45", "20:00", "art-52"),
            ("20:30", "21:45", "art-55"),
            ("22:15", "23:30", "art-58"),
            ("23:45", "01:00", "art-56")
        ]
    }
}

highlights = []

for day_id, stage_dict in slots_by_day.items():
    for stage_id, slot_list in stage_dict.items():
        for start_t, end_t, artist_id in slot_list:
            art = next((a for a in artists if a["id"] == artist_id), None)
            art_name = art["name"] if art else "Unknown"
            prog_id = f"prog-{prog_counter:03d}"
            
            if art and art.get("category") == "headliner":
                highlights.append(prog_id)

            schedule.append({
                "id": prog_id,
                "day": day_id,
                "stage_id": stage_id,
                "artist_id": artist_id,
                "title": f"Vystoupení: {art_name}",
                "start_time": start_t,
                "end_time": end_t
            })
            prog_counter += 1

output_data = {
    "_comment": "Datová základna pro projekt fiktivního festivalu (Webdesign 2026/2027). Splňuje požadavky na 3 dny, 3 scény, 62 interpretů a 62 programových položek bez časových kolizí.",
    "festival": festival_meta,
    "stages": stages,
    "artists": artists,
    "program": schedule,
    "highlights": highlights
}

with open(DATA_FILE, "w", encoding="utf-8") as f:
    json.dump(output_data, f, ensure_ascii=False, indent=2)

WEB_DATA_FILE = Path(__file__).parent / "web" / "js" / "data.js"
if WEB_DATA_FILE.parent.exists():
    with open(WEB_DATA_FILE, "w", encoding="utf-8") as f:
        f.write("window.FESTIVAL_DATA = ")
        json.dump(output_data, f, ensure_ascii=False, indent=2)
        f.write(";\n")

# Generování ilustračních fotek interpretů do web/images/artists/
try:
    import math
    from PIL import Image, ImageDraw, ImageFont
    out_dir = Path(__file__).parent / "web" / "images" / "artists"
    out_dir.mkdir(parents=True, exist_ok=True)
    palettes = [
        ((30, 41, 59), (79, 70, 229), (199, 210, 254)),
        ((15, 41, 66), (2, 132, 199), (186, 230, 253)),
        ((46, 26, 71), (147, 51, 234), (233, 213, 255)),
        ((19, 46, 40), (5, 150, 105), (167, 243, 208)),
        ((59, 24, 47), (219, 39, 119), (251, 207, 232)),
        ((54, 34, 20), (217, 119, 6), (253, 230, 138)),
    ]
    generated_img_count = 0
    for idx, art in enumerate(artists):
        img_path = out_dir / f"{art['id']}.jpg"
        if img_path.exists():
            continue
        w, h = 640, 360
        bg1, bg2, accent = palettes[idx % len(palettes)]
        img = Image.new("RGB", (w, h), bg1)
        draw = ImageDraw.Draw(img)
        for y in range(h):
            t = y / h
            r = int(bg1[0] * (1 - t) + bg2[0] * t)
            g = int(bg1[1] * (1 - t) + bg2[1] * t)
            b = int(bg1[2] * (1 - t) + bg2[2] * t)
            draw.line([(0, y), (w, y)], fill=(r, g, b))
        cx = int(w * (0.76 if idx % 2 == 0 else 0.24))
        cy = int(h * 0.42)
        for radius in range(36, 220, 36):
            draw.ellipse([cx - radius, cy - radius, cx + radius, cy + radius], outline=accent, width=2)
        for bx in range(36, w - 36, 16):
            bh = int(14 + 28 * abs(math.sin((bx + idx * 17) * 0.09)))
            draw.rectangle([bx, h - bh - 18, bx + 8, h - 18], fill=accent)
        words = [wd for wd in art["name"].split() if wd[0].isalnum()]
        initials = "".join(wd[0].upper() for wd in words[:2]) or "AF"
        draw.rounded_rectangle([36, 32, 112, 108], radius=16, fill=(255, 255, 255), outline=accent, width=3)
        try:
            f_big = ImageFont.truetype("arialbd.ttf", 32)
            f_title = ImageFont.truetype("arialbd.ttf", 28)
            f_sub = ImageFont.truetype("arial.ttf", 18)
        except Exception:
            f_big = ImageFont.load_default()
            f_title = ImageFont.load_default()
            f_sub = ImageFont.load_default()
        draw.text((52, 48), initials, fill=bg1, font=f_big)
        draw.text((36, 134), art["name"], fill=(255, 255, 255), font=f_title)
        draw.text((36, 174), f"{art['genre']}  •  {art['country']}", fill=accent, font=f_sub)
        if art.get("category") == "headliner":
            draw.rounded_rectangle([w - 165, 32, w - 36, 68], radius=8, fill=accent)
            draw.text((w - 150, 40), "HEADLINER", fill=bg1, font=f_sub)
        img.save(img_path, quality=86)
        generated_img_count += 1
    print(f"   - Doplněno {generated_img_count} chybějících fotek interpretů do {out_dir}")
except Exception as e:
    print("Poznámka: Generování obrázků přeskočeno:", e)

print(f"✅ data.json úspěšně vygenerován do: {DATA_FILE}")
print(f"   - Scény: {len(stages)}")
print(f"   - Dny: {len(festival_meta['days'])}")
print(f"   - Účinkující: {len(artists)}")
print(f"   - Programové položky: {len(schedule)}")
