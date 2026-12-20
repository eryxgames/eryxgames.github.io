---
title: "Battle lab and custom tools: testing a card game on hard numbers"
description: Why a small team building Eryxian TCG ended up writing its own tools, from asset management to an automated battle lab that tests new rules and effects.
date: 2026-12-07T10:00
image: /media/posts/21/eryxian-tcg-cave-cards.webp
imageAlt: Eryxian TCG cards in front of a cave with a giant gastropoid and two flying drones
imageSide: /media/posts/21/eryxian-keybot-vertical.webp
imageSideAlt: A machine core with a glowing red triangle, surrounded by cables and small flying drones
tags: [development]
section: devlog
stream: notes
---

We realised early that custom tools are inevitable for productive development. Even basic tasks such as viewing and managing assets brought new tools onto our table.

## Tools that came out of the game

Several of them are now public on the [Tools](/tools/) pages:

- [Kurator](/tools/kurator/), a local asset manager for artists and game developers.
- [Project Navigator](/tools/project-navigator/), for fast movement through a Unity project.
- [SFX Workbench](/tools/sfx-workbench/), a browser workbench for game sound effects. Its sounds are in the game.
- [PBR experiments](/tools/pbr-experiments/), with a trained model for generating material maps from card art.

## AI-augmented development

We decided early to embrace AI-augmented development. In parallel we explored research into an adventure system for games, based on graph theory and open-world simulation, and AI modelling was used to test design concepts.

One of the seed ideas was to provide trained models that let players and game masters craft their own print and play cards and tabletop components in the lore of the Eryxian worlds. That idea is still on the table.

## The battle lab

<figure class="side side--bare"><img src="/media/deco/crashbots.webp" alt="Crashbots: two yellow machines marked TEST-01 and TEST-02 with two small drones" width="447" height="446" loading="lazy"></figure>

As a small team with time constraints, we needed a way to test new concepts on hard numbers. The battle lab is a harness that runs automated battles across levels and difficulty tiers. It was built, and is still being developed, to give direction on a simple question: which new rules or effects work generally, and which only work for narrative or singleplayer.

The scale explains why. The task ran from singleplayer and the balancing of mechanics to multiplayer gameplay and the art. The starting set had 60 to 80 cards. The beta has over 200, and more than 400 cards are in development.

## Related

- [Building a card game indie style](/building-a-card-game-indie-style.html), the longer history of the game.
- [The development timeline](/devlog/), with every milestone.
