---
title: "Building a card game indie style: the timeline so far"
description: How Eryxian TCG grew from an older print and play card game into a digital game with AI opponents and multiplayer, and what stayed from the original idea.
date: 2026-12-06T10:00
image: /media/posts/21/eryxian-tcg-courier-cards.webp
imageAlt: A courier on a hover bike in a red desert, next to the Scientist and Courier cards
tags: [development]
section: devlog
stream: notes
---

The digital Eryxian TCG took between two and three years to reach its beta. The idea behind it is much older.

## Before Eryxian: a print and play game

The original print and play version of proto-Eryxian was called Exxodus. Its core concept was to create a huge number of scenarios and variations, and interesting situations, with a limited set of cards. To get there, every card could be played in more than one way:

- **Technology cards were twofold.** It counted which way a card was played on the board.
- **Any card could be stacked.** A leader on a ship became a captain. On a planet the same leader became an administrator. Played alone, a leader could perform missions.
- **Ships had several roles.** A ship could be played alone or added to a fleet. On a planet it affected trading and production.

## The same idea, one level up

The Eryxian universe follows a similar idea: make the games as modular as possible. The core is an ecosystem of card and tabletop games that can be combined in creative ways depending on the number of players, with a tabletop roleplaying game as the backbone.

## How Eryxian TCG connects

For the digital game the system was simplified to a standard trading card game system. The first prototype was built on TCG Engine by Indie Marc, a card game engine for Unity. The engine allows many options and card effects, and several modes for single and multiplayer. We extended it to accommodate new AI opponents and multiplayer modes.

## The timeline

- **May 2024.** Development starts in Unity.
- **June 2024.** The first full set of cards, a Human campaign, the first Android tablet build, and arena mode.
- **2025.** The lore wiki opens and grows: civilisations, technology, eras, astronomy, and a page for each game.
- **June 2026.** Online accounts and multiplayer duels.
- **August 2026.** A new faction, the first iOS build, events and tournaments, and twelve AI levels.
- **September 2026.** The battle lab for automated balance testing, then garrisons, vehicles and bosses.
- **October and November 2026.** All campaigns playable, localisation, items, perks and crafting.
- **December 2026.** The beta opens. Round 1 started on 17 December.

The full list is on the [development timeline](/devlog/). The task was large for a small team: singleplayer, balancing of mechanics, multiplayer, and the art. How we kept it testable is the subject of [Battle lab and custom tools](/battle-lab-and-custom-tools.html).
