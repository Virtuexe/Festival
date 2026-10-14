window.FESTIVAL_DATA = {
  "_comment": "Datová základna pro projekt fiktivního festivalu (Webdesign 2026/2027). Splňuje požadavky na 3 dny, 3 scény, 62 interpretů a 62 programových položek bez časových kolizí.",
  "festival": {
    "id": "aetheria-fest-2027",
    "name": "Aetheria Festival 2027",
    "edition": "4. ročník",
    "year": 2027,
    "tagline": "Oáza vizuálního umění, nezávislého zvuku a letní atmosféry",
    "description": "Čtyřdenní fiktivní festival v unikátních industriálních kulisách spojující moderní elektroniku, indie kytary, ambientní oázu a udržitelnou gastronomii.",
    "location": {
      "name": "Industriální areál Stará Huť",
      "city": "Ostrava",
      "country": "Česká republika",
      "coordinates": {
        "lat": 49.8356,
        "lng": 18.2925
      },
      "address": "Ruská 2993, 703 00 Ostrava-Vítkovice"
    },
    "date_range": "25. 6. – 27. 6. 2027",
    "days": [
      {
        "id": "day-1",
        "date": "2027-06-25",
        "name": "Pátek",
        "label": "Pátek 25. 6."
      },
      {
        "id": "day-2",
        "date": "2027-06-26",
        "name": "Sobota",
        "label": "Sobota 26. 6."
      },
      {
        "id": "day-3",
        "date": "2027-06-27",
        "name": "Neděle",
        "label": "Neděle 27. 6."
      }
    ],
    "socials": {
      "instagram": "https://instagram.com/aetheriafest_fake",
      "spotify": "https://spotify.com/playlist/fake_aetheria",
      "facebook": "https://facebook.com/aetheriafest_fake"
    }
  },
  "stages": [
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
  ],
  "artists": [
    {
      "id": "art-01",
      "name": "The Midnight Echoes",
      "genre": "Indie Rock / Post-Punk",
      "country": "Velká Británie",
      "bio": "Kvartet z Bristolu kombinující melancholické kytarové riffy s pulzujícími syntezátory.",
      "category": "headliner",
      "image": "images/artists/art-01.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-01",
        "web": "https://art-01.example.com"
      }
    },
    {
      "id": "art-02",
      "name": "Aurora Borealis Club",
      "genre": "Dream Pop / Shoegaze",
      "country": "Švédsko",
      "bio": "Éterické vokály a hutné stěny reverbu, které posluchače přenesou do severské noci.",
      "category": "headliner",
      "image": "images/artists/art-02.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-02",
        "web": "https://art-02.example.com"
      }
    },
    {
      "id": "art-03",
      "name": "Kryštofův Stín",
      "genre": "Alternative Rock",
      "country": "Česko",
      "bio": "Tuzemský objev roku s poetickými českými texty a syrovým klubovým zvukem.",
      "category": "regular",
      "image": "images/artists/art-03.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-03",
        "web": "https://art-03.example.com"
      }
    },
    {
      "id": "art-04",
      "name": "Velvet Frequency",
      "genre": "Neo-Psychedelia",
      "country": "Austrálie",
      "bio": "Psychedelické varhany, groovy baskytary a retro estetika 70. let v moderním hávu.",
      "category": "regular",
      "image": "images/artists/art-04.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-04",
        "web": "https://art-04.example.com"
      }
    },
    {
      "id": "art-05",
      "name": "Luna & The Astronauts",
      "genre": "Indie Pop",
      "country": "Německo",
      "bio": "Chytlavé melodie, energické bicí a texty o vesmírné samotě i lásce.",
      "category": "regular",
      "image": "images/artists/art-05.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-05",
        "web": "https://art-05.example.com"
      }
    },
    {
      "id": "art-06",
      "name": "Brutální Poctivost",
      "genre": "Post-Hardcore",
      "country": "Slovensko",
      "bio": "Nekompromisní energie, upřímný projev a masivní moshpity před pódiem.",
      "category": "regular",
      "image": "images/artists/art-06.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-06",
        "web": "https://art-06.example.com"
      }
    },
    {
      "id": "art-07",
      "name": "Ghost Tape '84",
      "genre": "Lo-Fi Indie",
      "country": "USA",
      "bio": "Analogové magnetofonové pásky, nostalgické melodie a intímní atmosféra.",
      "category": "regular",
      "image": "images/artists/art-07.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-07",
        "web": "https://art-07.example.com"
      }
    },
    {
      "id": "art-08",
      "name": "Echoes of Prague",
      "genre": "Modern Chamber Rock",
      "country": "Česko",
      "bio": "Spojení smyčcového kvarteta s dravou rockovou sekcí.",
      "category": "regular",
      "image": "images/artists/art-08.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-08",
        "web": "https://art-08.example.com"
      }
    },
    {
      "id": "art-09",
      "name": "Silent Horizon",
      "genre": "Post-Rock",
      "country": "Island",
      "bio": "Pozvolna gradující epické instrumentální kompozice trvající desítky minut.",
      "category": "regular",
      "image": "images/artists/art-09.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-09",
        "web": "https://art-09.example.com"
      }
    },
    {
      "id": "art-10",
      "name": "Divočina v Nás",
      "genre": "Folk Rock",
      "country": "Česko",
      "bio": "Tradiční nástroje, housle a moderní bicí podtržené nespoutaným vokálem.",
      "category": "regular",
      "image": "images/artists/art-10.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-10",
        "web": "https://art-10.example.com"
      }
    },
    {
      "id": "art-11",
      "name": "CyberPulse",
      "genre": "Darksynth / Cyberpunk",
      "country": "Francie",
      "bio": "Rychlé arpeggia, dunivá basa a atmosféra nočního neonového Tokia.",
      "category": "headliner",
      "image": "images/artists/art-11.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-11",
        "web": "https://art-11.example.com"
      }
    },
    {
      "id": "art-12",
      "name": "Vector Shift",
      "genre": "Synthwave / Outrun",
      "country": "Kanada",
      "bio": "Retro futurismus inspirovaný videohrami z 80. let a filmovými honičkami.",
      "category": "regular",
      "image": "images/artists/art-12.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-12",
        "web": "https://art-12.example.com"
      }
    },
    {
      "id": "art-13",
      "name": "Kód 404",
      "genre": "IDM / Glitch",
      "country": "Česko",
      "bio": "Matematicky přesné beaty, živé modulární syntetizátory a generativní vizuály.",
      "category": "regular",
      "image": "images/artists/art-13.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-13",
        "web": "https://art-13.example.com"
      }
    },
    {
      "id": "art-14",
      "name": "SubZero Bass",
      "genre": "Drum and Bass / Neurofunk",
      "country": "Rakousko",
      "bio": "Hutné basové linky a nekompromisní rychlost pro pozdní noční hodiny.",
      "category": "regular",
      "image": "images/artists/art-14.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-14",
        "web": "https://art-14.example.com"
      }
    },
    {
      "id": "art-15",
      "name": "Plasma Wave",
      "genre": "Future Garage",
      "country": "Velká Británie",
      "bio": "Synkopované rytmy, hluboké sub-basy a melancholické vokální samply.",
      "category": "regular",
      "image": "images/artists/art-15.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-15",
        "web": "https://art-15.example.com"
      }
    },
    {
      "id": "art-16",
      "name": "Neural Drift",
      "genre": "Modular Techno",
      "country": "Německo",
      "bio": "Čistě hardwarový live-set bez použití počítače od berlínského undergroundového mága.",
      "category": "regular",
      "image": "images/artists/art-16.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-16",
        "web": "https://art-16.example.com"
      }
    },
    {
      "id": "art-17",
      "name": "Aura Protocol",
      "genre": "Melodic Techno",
      "country": "Švýcarsko",
      "bio": "Hluboké melodie gradující do hypnotického rytmu, který nenechá nikoho stát.",
      "category": "regular",
      "image": "images/artists/art-17.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-17",
        "web": "https://art-17.example.com"
      }
    },
    {
      "id": "art-18",
      "name": "Hyperdrive Kid",
      "genre": "Chiptune / Electro",
      "country": "Japonsko",
      "bio": "Hudba tvořená na upravených konzolích Game Boy v kombinaci s živými bicími.",
      "category": "regular",
      "image": "images/artists/art-18.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-18",
        "web": "https://art-18.example.com"
      }
    },
    {
      "id": "art-19",
      "name": "Vlna Zvuku",
      "genre": "Synthpop",
      "country": "Česko",
      "bio": "České texty, analogové Moogy a taneční rytmy z 80. let v současném pojetí.",
      "category": "regular",
      "image": "images/artists/art-19.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-19",
        "web": "https://art-19.example.com"
      }
    },
    {
      "id": "art-20",
      "name": "Solar Flare",
      "genre": "Psytrance",
      "country": "Izrael",
      "bio": "Psychotické frekvence, rychlý kick a transcendentální atmosféra.",
      "category": "regular",
      "image": "images/artists/art-20.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-20",
        "web": "https://art-20.example.com"
      }
    },
    {
      "id": "art-21",
      "name": "Elowen Green",
      "genre": "Acoustic Folk",
      "country": "Irsko",
      "bio": "Průzračný hlas doprovázený fingerpicking kytarou a keltskou harfou.",
      "category": "regular",
      "image": "images/artists/art-21.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-21",
        "web": "https://art-21.example.com"
      }
    },
    {
      "id": "art-22",
      "name": "Marek Hladík Trio",
      "genre": "Contemporary Jazz",
      "country": "Česko",
      "bio": "Mladé jazzové trio bořící hranice mezi improvizací a elektronickou hudbou.",
      "category": "regular",
      "image": "images/artists/art-22.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-22",
        "web": "https://art-22.example.com"
      }
    },
    {
      "id": "art-23",
      "name": "Deep Forest Drone",
      "genre": "Dark Ambient",
      "country": "Finsko",
      "bio": "Zvuky severských lesů, terénní nahrávky vody a nízké frekvence.",
      "category": "regular",
      "image": "images/artists/art-23.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-23",
        "web": "https://art-23.example.com"
      }
    },
    {
      "id": "art-24",
      "name": "Klára & Klavír",
      "genre": "Neo-Classical",
      "country": "Česko",
      "bio": "Minimalistické klavírní skladby s jemným doprovodem violoncella.",
      "category": "regular",
      "image": "images/artists/art-24.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-24",
        "web": "https://art-24.example.com"
      }
    },
    {
      "id": "art-25",
      "name": "Breeze Whispers",
      "genre": "Ethereal Ambient",
      "country": "Norsko",
      "bio": "Zpívající mísy, ambientní kytarové smyčky a meditační plochy.",
      "category": "regular",
      "image": "images/artists/art-25.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-25",
        "web": "https://art-25.example.com"
      }
    },
    {
      "id": "art-26",
      "name": "Nomad Strings",
      "genre": "World Music / Flamenco",
      "country": "Španělsko",
      "bio": "Virtuózní španělské kytary a perkusivní rytmy andaluské tradice.",
      "category": "regular",
      "image": "images/artists/art-26.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-26",
        "web": "https://art-26.example.com"
      }
    },
    {
      "id": "art-27",
      "name": "Tiché Údolí",
      "genre": "Acoustic Duo",
      "country": "Slovensko",
      "bio": "Dvě akustické kytary a harmonické vokály zpívající o návratu k přírodě.",
      "category": "regular",
      "image": "images/artists/art-27.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-27",
        "web": "https://art-27.example.com"
      }
    },
    {
      "id": "art-28",
      "name": "Harmonic Zen",
      "genre": "Sound Bath / Meditation",
      "country": "Česko",
      "bio": "Ranní zvuková lázeň s gongy, tibetskými mísami a dechovými cvičeními.",
      "category": "workshop",
      "image": "images/artists/art-28.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-28",
        "web": "https://art-28.example.com"
      }
    },
    {
      "id": "art-29",
      "name": "Coffee & Cassettes",
      "genre": "Chillhop / Lo-Fi Beats",
      "country": "Nizozemsko",
      "bio": "Houpavé hip-hopové beaty s vinylovým praskotem ideální k odpolední kávě.",
      "category": "regular",
      "image": "images/artists/art-29.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-29",
        "web": "https://art-29.example.com"
      }
    },
    {
      "id": "art-30",
      "name": "Symphonia Nova",
      "genre": "String Ensemble",
      "country": "Česko",
      "bio": "Mladí konzervatoristé hrající filmové melodie i úpravy rockových hitů.",
      "category": "regular",
      "image": "images/artists/art-30.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-30",
        "web": "https://art-30.example.com"
      }
    },
    {
      "id": "art-31",
      "name": "Basement Echo",
      "genre": "Garage Rock",
      "country": "Velká Británie",
      "bio": "Rychlé tříakordové vypalovačky ze špinavé londýnské zkušebny.",
      "category": "regular",
      "image": "images/artists/art-31.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-31",
        "web": "https://art-31.example.com"
      }
    },
    {
      "id": "art-32",
      "name": "Prisma V",
      "genre": "Synthwave",
      "country": "Polsko",
      "bio": "Melodický retrowave se zasněnými saxofonovými sóly.",
      "category": "regular",
      "image": "images/artists/art-32.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-32",
        "web": "https://art-32.example.com"
      }
    },
    {
      "id": "art-33",
      "name": "Světelný Kužel",
      "genre": "Indie Pop",
      "country": "Česko",
      "bio": "Barevná pódiová show, energický zpěv a chytlavé refrény.",
      "category": "regular",
      "image": "images/artists/art-33.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-33",
        "web": "https://art-33.example.com"
      }
    },
    {
      "id": "art-34",
      "name": "Glitch Maiden",
      "genre": "Hyperpop",
      "country": "Švédsko",
      "bio": "Extrémně rychlý digitální pop s přebuzenými basy a autotunem.",
      "category": "regular",
      "image": "images/artists/art-34.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-34",
        "web": "https://art-34.example.com"
      }
    },
    {
      "id": "art-35",
      "name": "Vojtěch a Kytara",
      "genre": "Singer-Songwriter",
      "country": "Česko",
      "bio": "Písničkář s humornými i kousavými texty o každodenním životě.",
      "category": "regular",
      "image": "images/artists/art-35.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-35",
        "web": "https://art-35.example.com"
      }
    },
    {
      "id": "art-36",
      "name": "Monolith Sound",
      "genre": "Stoner Rock",
      "country": "USA",
      "bio": "Těžké podladěné kytary a valivé tempo inspirované pouštní krajinou.",
      "category": "regular",
      "image": "images/artists/art-36.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-36",
        "web": "https://art-36.example.com"
      }
    },
    {
      "id": "art-37",
      "name": "Liquid Groove",
      "genre": "Liquid Funk",
      "country": "Velká Británie",
      "bio": "Jemný melodický drum & bass s vlivy soulu a jazzu.",
      "category": "regular",
      "image": "images/artists/art-37.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-37",
        "web": "https://art-37.example.com"
      }
    },
    {
      "id": "art-38",
      "name": "Snění za Dne",
      "genre": "Shoegaze",
      "country": "Česko",
      "bio": "Pražská čtveřice topící se v krabičkách a kytarovém hluku.",
      "category": "regular",
      "image": "images/artists/art-38.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-38",
        "web": "https://art-38.example.com"
      }
    },
    {
      "id": "art-39",
      "name": "Urban Shaman",
      "genre": "Tribal Downtempo",
      "country": "Brazílie",
      "bio": "Jihoamerické domorodé rytmy spojené s moderní pomalou elektronikou.",
      "category": "regular",
      "image": "images/artists/art-39.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-39",
        "web": "https://art-39.example.com"
      }
    },
    {
      "id": "art-40",
      "name": "Polární Liška",
      "genre": "Nordic Folk",
      "country": "Norsko",
      "bio": "Tradiční severské nástroje a hrdelní zpěvy.",
      "category": "regular",
      "image": "images/artists/art-40.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-40",
        "web": "https://art-40.example.com"
      }
    },
    {
      "id": "art-41",
      "name": "Neonové Slzy",
      "genre": "Coldwave",
      "country": "Česko",
      "bio": "Temná novovlnná nostalgie s dunivou bicí mašinou a basou.",
      "category": "regular",
      "image": "images/artists/art-41.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-41",
        "web": "https://art-41.example.com"
      }
    },
    {
      "id": "art-42",
      "name": "The Rusty Spiders",
      "genre": "Blues Rock",
      "country": "USA",
      "bio": "Poctivý vintage blues rock s foukací harmonikou a kytarovým distortionem.",
      "category": "regular",
      "image": "images/artists/art-42.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-42",
        "web": "https://art-42.example.com"
      }
    },
    {
      "id": "art-43",
      "name": "Zero Latency",
      "genre": "Industrial Techno",
      "country": "Německo",
      "bio": "Hrubé kovové perkuse a nekompromisní čtyřčtvrťový tep.",
      "category": "regular",
      "image": "images/artists/art-43.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-43",
        "web": "https://art-43.example.com"
      }
    },
    {
      "id": "art-44",
      "name": "Pavel Vlasák",
      "genre": "Acoustic Fingerstyle",
      "country": "Česko",
      "bio": "Instrumentální kytarová virtuozita a perkusivní údery do těla nástroje.",
      "category": "regular",
      "image": "images/artists/art-44.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-44",
        "web": "https://art-44.example.com"
      }
    },
    {
      "id": "art-45",
      "name": "Velvet Bloom",
      "genre": "Soul / R&B",
      "country": "Francie",
      "bio": "Sametový ženský hlas doprovázený živou dechovou sekcí a Rhodes pianem.",
      "category": "regular",
      "image": "images/artists/art-45.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-45",
        "web": "https://art-45.example.com"
      }
    },
    {
      "id": "art-46",
      "name": "Kvantový Skok",
      "genre": "Dub Techno",
      "country": "Česko",
      "bio": "Prostorové echové ozvěny a nekonečné repetitivní akordy.",
      "category": "regular",
      "image": "images/artists/art-46.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-46",
        "web": "https://art-46.example.com"
      }
    },
    {
      "id": "art-47",
      "name": "Modré Hory Echo",
      "genre": "Folk / Bluegrass",
      "country": "Slovensko",
      "bio": "Tradiční bendžo, housle a tříhlasé vokální harmonie.",
      "category": "regular",
      "image": "images/artists/art-47.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-47",
        "web": "https://art-47.example.com"
      }
    },
    {
      "id": "art-48",
      "name": "Digital Sunset",
      "genre": "Chillwave",
      "country": "USA",
      "bio": "Zvuky šumění moře, rozostřené klávesy a letní odpolední pohoda.",
      "category": "regular",
      "image": "images/artists/art-48.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-48",
        "web": "https://art-48.example.com"
      }
    },
    {
      "id": "art-49",
      "name": "Červený Trpaslík Sound",
      "genre": "Funk / Disco",
      "country": "Česko",
      "bio": "Nakažlivý taneční funk s bláznivými kostýmy a dechy.",
      "category": "regular",
      "image": "images/artists/art-49.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-49",
        "web": "https://art-49.example.com"
      }
    },
    {
      "id": "art-50",
      "name": "The Glass Mirrors",
      "genre": "Art Rock",
      "country": "Velká Británie",
      "bio": "Progresivní struktury skladeb s divadelním vizuálním projevem.",
      "category": "regular",
      "image": "images/artists/art-50.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-50",
        "web": "https://art-50.example.com"
      }
    },
    {
      "id": "art-51",
      "name": "Bassline Architects",
      "genre": "UK Garage",
      "country": "Velká Británie",
      "bio": "Rychlé dvoukrokové beaty a těžké sub-basy pro ranní hodiny.",
      "category": "regular",
      "image": "images/artists/art-51.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-51",
        "web": "https://art-51.example.com"
      }
    },
    {
      "id": "art-52",
      "name": "Tereza a Violoncello",
      "genre": "Modern Classical",
      "country": "Česko",
      "bio": "Smyčcové vrstvení přes pedálový looper vytvářející filmové scény.",
      "category": "regular",
      "image": "images/artists/art-52.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-52",
        "web": "https://art-52.example.com"
      }
    },
    {
      "id": "art-53",
      "name": "Midnight Driver",
      "genre": "Synthwave",
      "country": "Francie",
      "bio": "Noční jízda po prázdné dálnici s retro syntezátory.",
      "category": "regular",
      "image": "images/artists/art-53.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-53",
        "web": "https://art-53.example.com"
      }
    },
    {
      "id": "art-54",
      "name": "Půlnoční Blesk",
      "genre": "Hard Rock",
      "country": "Česko",
      "bio": "Klasické kytarové sólování a energie tuzemského rocku.",
      "category": "regular",
      "image": "images/artists/art-54.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-54",
        "web": "https://art-54.example.com"
      }
    },
    {
      "id": "art-55",
      "name": "Echo Chamber",
      "genre": "Dub / Reggae",
      "country": "Jamajka",
      "bio": "Hluboké basy, space echo a uvolněná karibská atmosféra.",
      "category": "regular",
      "image": "images/artists/art-55.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-55",
        "web": "https://art-55.example.com"
      }
    },
    {
      "id": "art-56",
      "name": "Vesmírný Prach",
      "genre": "Space Ambient",
      "country": "Česko",
      "bio": "Zvukové nahrávky radioteleskopů převedené do hudební kompozice.",
      "category": "regular",
      "image": "images/artists/art-56.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-56",
        "web": "https://art-56.example.com"
      }
    },
    {
      "id": "art-57",
      "name": "Kolektiv 99",
      "genre": "Drum and Bass",
      "country": "Česko",
      "bio": "Místní DJské seskupení reprezentující ostravskou klubovou scénu.",
      "category": "regular",
      "image": "images/artists/art-57.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-57",
        "web": "https://art-57.example.com"
      }
    },
    {
      "id": "art-58",
      "name": "Acoustic Canvas",
      "genre": "Acoustic Pop",
      "country": "Rakousko",
      "bio": "Dvojhlasé jemné písně plné optimismu a melodických háčků.",
      "category": "regular",
      "image": "images/artists/art-58.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-58",
        "web": "https://art-58.example.com"
      }
    },
    {
      "id": "art-59",
      "name": "Acid Rain Project",
      "genre": "Acid Techno",
      "country": "Belgie",
      "bio": "Ikonická basová linka Roland TB-303 v syrovém tanečním podání.",
      "category": "regular",
      "image": "images/artists/art-59.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-59",
        "web": "https://art-59.example.com"
      }
    },
    {
      "id": "art-60",
      "name": "Finální Akord",
      "genre": "Orchestral Rock",
      "country": "Česko",
      "bio": "Slavnostní zakončení festivalu spojující rockovou kapelu s žesťovým orchestrem.",
      "category": "headliner",
      "image": "images/artists/art-60.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-60",
        "web": "https://art-60.example.com"
      }
    },
    {
      "id": "art-61",
      "name": "Morning Sunrise Yoga",
      "genre": "Ambient Soundscape",
      "country": "Česko",
      "bio": "Ranní jemná hudba k probuzení těla i mysli.",
      "category": "workshop",
      "image": "images/artists/art-61.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-61",
        "web": "https://art-61.example.com"
      }
    },
    {
      "id": "art-62",
      "name": "DJ Starlight",
      "genre": "Deep House",
      "country": "Německo",
      "bio": "Melodický house pro západ slunce nad industriálním areálem.",
      "category": "regular",
      "image": "images/artists/art-62.jpg",
      "links": {
        "spotify": "https://spotify.com/artist/fake_art-62",
        "web": "https://art-62.example.com"
      }
    }
  ],
  "program": [
    {
      "id": "prog-001",
      "day": "day-1",
      "stage_id": "stage-main",
      "artist_id": "art-07",
      "title": "Vystoupení: Ghost Tape '84",
      "start_time": "14:30",
      "end_time": "15:30",
      "highlight": false
    },
    {
      "id": "prog-002",
      "day": "day-1",
      "stage_id": "stage-main",
      "artist_id": "art-08",
      "title": "Vystoupení: Echoes of Prague",
      "start_time": "16:00",
      "end_time": "17:15",
      "highlight": false
    },
    {
      "id": "prog-003",
      "day": "day-1",
      "stage_id": "stage-main",
      "artist_id": "art-03",
      "title": "Vystoupení: Kryštofův Stín",
      "start_time": "17:45",
      "end_time": "19:00",
      "highlight": false
    },
    {
      "id": "prog-004",
      "day": "day-1",
      "stage_id": "stage-main",
      "artist_id": "art-04",
      "title": "Vystoupení: Velvet Frequency",
      "start_time": "19:30",
      "end_time": "20:45",
      "highlight": false
    },
    {
      "id": "prog-005",
      "day": "day-1",
      "stage_id": "stage-main",
      "artist_id": "art-01",
      "title": "Vystoupení: The Midnight Echoes",
      "start_time": "21:30",
      "end_time": "23:00",
      "highlight": true
    },
    {
      "id": "prog-006",
      "day": "day-1",
      "stage_id": "stage-main",
      "artist_id": "art-06",
      "title": "Vystoupení: Brutální Poctivost",
      "start_time": "23:30",
      "end_time": "01:00",
      "highlight": false
    },
    {
      "id": "prog-007",
      "day": "day-1",
      "stage_id": "stage-synth",
      "artist_id": "art-41",
      "title": "Vystoupení: Neonové Slzy",
      "start_time": "15:30",
      "end_time": "16:30",
      "highlight": false
    },
    {
      "id": "prog-008",
      "day": "day-1",
      "stage_id": "stage-synth",
      "artist_id": "art-19",
      "title": "Vystoupení: Vlna Zvuku",
      "start_time": "17:00",
      "end_time": "18:15",
      "highlight": false
    },
    {
      "id": "prog-009",
      "day": "day-1",
      "stage_id": "stage-synth",
      "artist_id": "art-18",
      "title": "Vystoupení: Hyperdrive Kid",
      "start_time": "18:45",
      "end_time": "20:00",
      "highlight": false
    },
    {
      "id": "prog-010",
      "day": "day-1",
      "stage_id": "stage-synth",
      "artist_id": "art-13",
      "title": "Vystoupení: Kód 404",
      "start_time": "20:30",
      "end_time": "21:45",
      "highlight": false
    },
    {
      "id": "prog-011",
      "day": "day-1",
      "stage_id": "stage-synth",
      "artist_id": "art-11",
      "title": "Vystoupení: CyberPulse",
      "start_time": "22:15",
      "end_time": "23:45",
      "highlight": true
    },
    {
      "id": "prog-012",
      "day": "day-1",
      "stage_id": "stage-synth",
      "artist_id": "art-14",
      "title": "Vystoupení: SubZero Bass",
      "start_time": "00:15",
      "end_time": "02:00",
      "highlight": false
    },
    {
      "id": "prog-013",
      "day": "day-1",
      "stage_id": "stage-synth",
      "artist_id": "art-51",
      "title": "Vystoupení: Bassline Architects",
      "start_time": "02:15",
      "end_time": "04:00",
      "highlight": false
    },
    {
      "id": "prog-014",
      "day": "day-1",
      "stage_id": "stage-acoustic",
      "artist_id": "art-40",
      "title": "Vystoupení: Polární Liška",
      "start_time": "13:30",
      "end_time": "14:30",
      "highlight": false
    },
    {
      "id": "prog-015",
      "day": "day-1",
      "stage_id": "stage-acoustic",
      "artist_id": "art-28",
      "title": "Vystoupení: Harmonic Zen",
      "start_time": "15:00",
      "end_time": "16:00",
      "highlight": false
    },
    {
      "id": "prog-016",
      "day": "day-1",
      "stage_id": "stage-acoustic",
      "artist_id": "art-21",
      "title": "Vystoupení: Elowen Green",
      "start_time": "16:30",
      "end_time": "17:30",
      "highlight": false
    },
    {
      "id": "prog-017",
      "day": "day-1",
      "stage_id": "stage-acoustic",
      "artist_id": "art-24",
      "title": "Vystoupení: Klára & Klavír",
      "start_time": "18:00",
      "end_time": "19:15",
      "highlight": false
    },
    {
      "id": "prog-018",
      "day": "day-1",
      "stage_id": "stage-acoustic",
      "artist_id": "art-26",
      "title": "Vystoupení: Nomad Strings",
      "start_time": "19:45",
      "end_time": "21:00",
      "highlight": false
    },
    {
      "id": "prog-019",
      "day": "day-1",
      "stage_id": "stage-acoustic",
      "artist_id": "art-29",
      "title": "Vystoupení: Coffee & Cassettes",
      "start_time": "21:30",
      "end_time": "22:45",
      "highlight": false
    },
    {
      "id": "prog-020",
      "day": "day-1",
      "stage_id": "stage-acoustic",
      "artist_id": "art-25",
      "title": "Vystoupení: Breeze Whispers",
      "start_time": "23:15",
      "end_time": "00:30",
      "highlight": false
    },
    {
      "id": "prog-021",
      "day": "day-2",
      "stage_id": "stage-main",
      "artist_id": "art-48",
      "title": "Vystoupení: Digital Sunset",
      "start_time": "14:00",
      "end_time": "15:00",
      "highlight": false
    },
    {
      "id": "prog-022",
      "day": "day-2",
      "stage_id": "stage-main",
      "artist_id": "art-05",
      "title": "Vystoupení: Luna & The Astronauts",
      "start_time": "15:30",
      "end_time": "16:45",
      "highlight": false
    },
    {
      "id": "prog-023",
      "day": "day-2",
      "stage_id": "stage-main",
      "artist_id": "art-10",
      "title": "Vystoupení: Divočina v Nás",
      "start_time": "17:15",
      "end_time": "18:30",
      "highlight": false
    },
    {
      "id": "prog-024",
      "day": "day-2",
      "stage_id": "stage-main",
      "artist_id": "art-31",
      "title": "Vystoupení: Basement Echo",
      "start_time": "19:00",
      "end_time": "20:15",
      "highlight": false
    },
    {
      "id": "prog-025",
      "day": "day-2",
      "stage_id": "stage-main",
      "artist_id": "art-09",
      "title": "Vystoupení: Silent Horizon",
      "start_time": "20:45",
      "end_time": "22:00",
      "highlight": false
    },
    {
      "id": "prog-026",
      "day": "day-2",
      "stage_id": "stage-main",
      "artist_id": "art-02",
      "title": "Vystoupení: Aurora Borealis Club",
      "start_time": "22:30",
      "end_time": "00:00",
      "highlight": true
    },
    {
      "id": "prog-027",
      "day": "day-2",
      "stage_id": "stage-main",
      "artist_id": "art-36",
      "title": "Vystoupení: Monolith Sound",
      "start_time": "00:30",
      "end_time": "01:45",
      "highlight": false
    },
    {
      "id": "prog-028",
      "day": "day-2",
      "stage_id": "stage-synth",
      "artist_id": "art-32",
      "title": "Vystoupení: Prisma V",
      "start_time": "16:30",
      "end_time": "17:45",
      "highlight": false
    },
    {
      "id": "prog-029",
      "day": "day-2",
      "stage_id": "stage-synth",
      "artist_id": "art-15",
      "title": "Vystoupení: Plasma Wave",
      "start_time": "18:15",
      "end_time": "19:30",
      "highlight": false
    },
    {
      "id": "prog-030",
      "day": "day-2",
      "stage_id": "stage-synth",
      "artist_id": "art-12",
      "title": "Vystoupení: Vector Shift",
      "start_time": "20:00",
      "end_time": "21:15",
      "highlight": false
    },
    {
      "id": "prog-031",
      "day": "day-2",
      "stage_id": "stage-synth",
      "artist_id": "art-17",
      "title": "Vystoupení: Aura Protocol",
      "start_time": "21:45",
      "end_time": "23:00",
      "highlight": false
    },
    {
      "id": "prog-032",
      "day": "day-2",
      "stage_id": "stage-synth",
      "artist_id": "art-16",
      "title": "Vystoupení: Neural Drift",
      "start_time": "23:30",
      "end_time": "01:00",
      "highlight": false
    },
    {
      "id": "prog-033",
      "day": "day-2",
      "stage_id": "stage-synth",
      "artist_id": "art-20",
      "title": "Vystoupení: Solar Flare",
      "start_time": "01:15",
      "end_time": "02:45",
      "highlight": false
    },
    {
      "id": "prog-034",
      "day": "day-2",
      "stage_id": "stage-synth",
      "artist_id": "art-43",
      "title": "Vystoupení: Zero Latency",
      "start_time": "03:00",
      "end_time": "04:30",
      "highlight": false
    },
    {
      "id": "prog-035",
      "day": "day-2",
      "stage_id": "stage-acoustic",
      "artist_id": "art-61",
      "title": "Vystoupení: Morning Sunrise Yoga",
      "start_time": "11:00",
      "end_time": "12:15",
      "highlight": false
    },
    {
      "id": "prog-036",
      "day": "day-2",
      "stage_id": "stage-acoustic",
      "artist_id": "art-22",
      "title": "Vystoupení: Marek Hladík Trio",
      "start_time": "13:30",
      "end_time": "14:45",
      "highlight": false
    },
    {
      "id": "prog-037",
      "day": "day-2",
      "stage_id": "stage-acoustic",
      "artist_id": "art-27",
      "title": "Vystoupení: Tiché Údolí",
      "start_time": "15:15",
      "end_time": "16:30",
      "highlight": false
    },
    {
      "id": "prog-038",
      "day": "day-2",
      "stage_id": "stage-acoustic",
      "artist_id": "art-30",
      "title": "Vystoupení: Symphonia Nova",
      "start_time": "17:00",
      "end_time": "18:15",
      "highlight": false
    },
    {
      "id": "prog-039",
      "day": "day-2",
      "stage_id": "stage-acoustic",
      "artist_id": "art-35",
      "title": "Vystoupení: Vojtěch a Kytara",
      "start_time": "18:45",
      "end_time": "20:00",
      "highlight": false
    },
    {
      "id": "prog-040",
      "day": "day-2",
      "stage_id": "stage-acoustic",
      "artist_id": "art-23",
      "title": "Vystoupení: Deep Forest Drone",
      "start_time": "20:30",
      "end_time": "21:45",
      "highlight": false
    },
    {
      "id": "prog-041",
      "day": "day-2",
      "stage_id": "stage-acoustic",
      "artist_id": "art-39",
      "title": "Vystoupení: Urban Shaman",
      "start_time": "22:15",
      "end_time": "23:30",
      "highlight": false
    },
    {
      "id": "prog-042",
      "day": "day-3",
      "stage_id": "stage-main",
      "artist_id": "art-33",
      "title": "Vystoupení: Světelný Kužel",
      "start_time": "15:00",
      "end_time": "16:15",
      "highlight": false
    },
    {
      "id": "prog-043",
      "day": "day-3",
      "stage_id": "stage-main",
      "artist_id": "art-42",
      "title": "Vystoupení: The Rusty Spiders",
      "start_time": "16:45",
      "end_time": "18:00",
      "highlight": false
    },
    {
      "id": "prog-044",
      "day": "day-3",
      "stage_id": "stage-main",
      "artist_id": "art-49",
      "title": "Vystoupení: Červený Trpaslík Sound",
      "start_time": "18:30",
      "end_time": "19:45",
      "highlight": false
    },
    {
      "id": "prog-045",
      "day": "day-3",
      "stage_id": "stage-main",
      "artist_id": "art-50",
      "title": "Vystoupení: The Glass Mirrors",
      "start_time": "20:15",
      "end_time": "21:30",
      "highlight": false
    },
    {
      "id": "prog-046",
      "day": "day-3",
      "stage_id": "stage-main",
      "artist_id": "art-60",
      "title": "Vystoupení: Finální Akord",
      "start_time": "22:00",
      "end_time": "23:45",
      "highlight": true
    },
    {
      "id": "prog-047",
      "day": "day-3",
      "stage_id": "stage-main",
      "artist_id": "art-54",
      "title": "Vystoupení: Půlnoční Blesk",
      "start_time": "00:15",
      "end_time": "01:30",
      "highlight": false
    },
    {
      "id": "prog-048",
      "day": "day-3",
      "stage_id": "stage-synth",
      "artist_id": "art-62",
      "title": "Vystoupení: DJ Starlight",
      "start_time": "14:30",
      "end_time": "15:30",
      "highlight": false
    },
    {
      "id": "prog-049",
      "day": "day-3",
      "stage_id": "stage-synth",
      "artist_id": "art-34",
      "title": "Vystoupení: Glitch Maiden",
      "start_time": "16:00",
      "end_time": "17:15",
      "highlight": false
    },
    {
      "id": "prog-050",
      "day": "day-3",
      "stage_id": "stage-synth",
      "artist_id": "art-46",
      "title": "Vystoupení: Kvantový Skok",
      "start_time": "17:45",
      "end_time": "19:00",
      "highlight": false
    },
    {
      "id": "prog-051",
      "day": "day-3",
      "stage_id": "stage-synth",
      "artist_id": "art-53",
      "title": "Vystoupení: Midnight Driver",
      "start_time": "19:30",
      "end_time": "20:45",
      "highlight": false
    },
    {
      "id": "prog-052",
      "day": "day-3",
      "stage_id": "stage-synth",
      "artist_id": "art-37",
      "title": "Vystoupení: Liquid Groove",
      "start_time": "21:15",
      "end_time": "22:30",
      "highlight": false
    },
    {
      "id": "prog-053",
      "day": "day-3",
      "stage_id": "stage-synth",
      "artist_id": "art-59",
      "title": "Vystoupení: Acid Rain Project",
      "start_time": "23:00",
      "end_time": "00:30",
      "highlight": false
    },
    {
      "id": "prog-054",
      "day": "day-3",
      "stage_id": "stage-synth",
      "artist_id": "art-57",
      "title": "Vystoupení: Kolektiv 99",
      "start_time": "00:45",
      "end_time": "02:15",
      "highlight": false
    },
    {
      "id": "prog-055",
      "day": "day-3",
      "stage_id": "stage-acoustic",
      "artist_id": "art-61",
      "title": "Vystoupení: Morning Sunrise Yoga",
      "start_time": "12:00",
      "end_time": "13:00",
      "highlight": false
    },
    {
      "id": "prog-056",
      "day": "day-3",
      "stage_id": "stage-acoustic",
      "artist_id": "art-44",
      "title": "Vystoupení: Pavel Vlasák",
      "start_time": "13:30",
      "end_time": "14:45",
      "highlight": false
    },
    {
      "id": "prog-057",
      "day": "day-3",
      "stage_id": "stage-acoustic",
      "artist_id": "art-45",
      "title": "Vystoupení: Velvet Bloom",
      "start_time": "15:15",
      "end_time": "16:30",
      "highlight": false
    },
    {
      "id": "prog-058",
      "day": "day-3",
      "stage_id": "stage-acoustic",
      "artist_id": "art-47",
      "title": "Vystoupení: Modré Hory Echo",
      "start_time": "17:00",
      "end_time": "18:15",
      "highlight": false
    },
    {
      "id": "prog-059",
      "day": "day-3",
      "stage_id": "stage-acoustic",
      "artist_id": "art-52",
      "title": "Vystoupení: Tereza a Violoncello",
      "start_time": "18:45",
      "end_time": "20:00",
      "highlight": false
    },
    {
      "id": "prog-060",
      "day": "day-3",
      "stage_id": "stage-acoustic",
      "artist_id": "art-55",
      "title": "Vystoupení: Echo Chamber",
      "start_time": "20:30",
      "end_time": "21:45",
      "highlight": false
    },
    {
      "id": "prog-061",
      "day": "day-3",
      "stage_id": "stage-acoustic",
      "artist_id": "art-58",
      "title": "Vystoupení: Acoustic Canvas",
      "start_time": "22:15",
      "end_time": "23:30",
      "highlight": false
    },
    {
      "id": "prog-062",
      "day": "day-3",
      "stage_id": "stage-acoustic",
      "artist_id": "art-56",
      "title": "Vystoupení: Vesmírný Prach",
      "start_time": "23:45",
      "end_time": "01:00",
      "highlight": false
    }
  ]
};