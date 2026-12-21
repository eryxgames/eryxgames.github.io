---
# Copy this file, rename it (the file name is the id and the address), and fill it in.
# Files starting with "_" are not published. Every field is described in docs/STARMAP.md.
name: "Place name in the games"
kind: faction            # home | faction | landmark | extreme | dark | cargo
status: proposed         # canon | proposed | candidate | portal | not-canon
games: []                # ids from src/data/games.ts, for example [cargo, eryxian-tcg]
# cargo: "Place code in Cargo"
# portal: true           # Cargo places past the Stellar Portal
hazard: none             # none | flare | radiation | blackhole | supernova | debris | cold | dust | remnant | unknown
stage: mature            # nursery | young | mature | ancient | dying | failed | remnant
real:
  name: "Catalogue name, for example HD 176051"
  constellation: "Lyra"
  ra: 284.2567           # J2000 right ascension in degrees (hours x 15)
  dec: 32.9013           # J2000 declination in degrees
  distance_ly: 49
  spectral: "G0V + K1V binary"
  temperature_k: 5900    # main star's surface temperature, for the temperature scan
  # size_deg: 1          # only for nebulae and clusters: apparent size in the sky
  see: "How to see it from Earth"
  notes: "One or two sentences of real astronomy."
lore:
  summary: "One or two sentences of lore."
  # faction: "Faction name"
  # note: "Extra lore note"
# differs: "Where the lore and the real object disagree. Shown on the map with a ! flag."
---

Optional longer text for the place's page goes here, in Markdown.
