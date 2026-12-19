---
title: "The languages for a universe that doesn't exist yet"
description: Localization notes from Eryxian TCG. How an invented universe was translated into nine languages, from the vocabulary and the jokes to grammar, review passes and fonts.
date: 2026-12-19T12:00
image: /media/posts/21/eryxian-tcg-survey-team.webp
imageAlt: A survey team in a red desert studies a towering alien structure while a courier waits on a hover bike
tags: [development]
section: tcg
stream: notes
---

*Eryxian TCG · localization notes*

Translating a game is hard. Translating a game set in a universe we invented is harder. Nobody has ever said "Riftcaller", "Sloughing Pool" or "Hovertank" in Czech or Japanese, so there is no dictionary to look them up in. Not to mention the specific Eryxian dialects of Neurolang and Conlang, and other cargo hauler or exosoldier lingos. Every invented word needs a decision, and that decision has to hold across 2,000 card texts, hundreds of menu labels, the shop, the battle log and now the perk tree.

Eryxian now speaks **German, Polish, Czech, Russian, Ukrainian, Japanese, Simplified Chinese, Spanish and French**. A first **Vietnamese** version is with our beta testers. Here is what that took.

## One word per idea, in every language

The first tool isn't software. It's a **vocabulary**: a list of every name and rules word in the game, with the one translation each language uses. Once "Defender" is *Obránce* in Czech, it is *Obránce* on every card, tooltip and perk that mentions it, so players learn a keyword once.

| English | Czech | Russian | German | Japanese | Vietnamese |
|---|---|---|---|---|---|
| Defender | Obránce | Защитник | Verteidiger | 守護 | Hộ Vệ |
| the Ancients | Prastaří | Древние | Uralte | 古代種 | Thượng Cổ |
| the Collective | Kolektiv | Коллектив | Kollektiv | コレクティブ | Tập Thể |
| Action Points | AB | ОД | AP | AP | AP |

That vocabulary has grown into a **termbase**: one row per concept, with each language's agreed term next to the one the game actually shows. It also records grammatical gender and case forms (Czech *Káhira, Káhiry, Káhiře, Káhirou…*). Future story content can then put a place name into a sentence in the correct case.

## AP

Eryxian's soldiers and machines spend **Action Points**.

Vietnamese needed a decision of its own. In the MOBA games Vietnamese players know best, *năng lượng* ("energy") is the mana bar and "AP" means ability power. We kept **AP** on the cards, spelled out *điểm hành động* in the menus, and asked the beta testers whether it reads right.

## Jokes don't translate; they get rebuilt

Many card and perk names are puns or in-jokes. A literal translation kills them, so we treated each one as a small creative brief: keep the joke where the language can carry it, or build a new one on a local idiom.

- **Brood Parasite** became *Tu Hú Đẻ Nhờ* in Vietnamese: the koel, a bird that lays its eggs in other birds' nests.
- **Blissfully Ignorant** became *Điếc Không Sợ Súng*, "the deaf don't fear guns".
- **Last Stand** became 背水の陣 in Japanese, the classic "back to the river" battle formation.
- **Mercy** stays a pun where a language can manage it: *Мерси* in Russian, *Merci* in French.
- **Ossa** is written オサ in Japanese, not オッサ, which reads like *ossan*, "old man".

## Grammar that English never asks about

English hides a lot. Other languages don't let you:

- **Gender.** Greer is a woman and can be the commander, so a Russian perk called *"I ate the egg"* can't use the masculine past tense. It became *Яйцо съедено* ("the egg has been eaten"). Ossa has no gender, so translators use neutral titles.
- **Plurals.** English has two forms. Czech has three, and Russian, Ukrainian and Polish have four: *1 монета, 2 монеты, 5 монет*. The game picks the right form for every number.
- **Typography.** French puts a narrow no-break space before `: ; ! ?`. Czech and Polish don't leave a one-letter word like *v* or *z* at the end of a line. Ukrainian has its own apostrophe (ʼ). The game applies these rules itself, so translators simply type ordinary spaces.
- **Buttons that must match.** When a perk says "choose *Bribe*", the encounter's button has to say exactly the same word, in the same grammatical form, in every language.

## Two passes, and English that can change

Each language goes through two separate passes. A translator works from the English, the vocabulary and notes on every text: who speaks it, where it appears, how long it may be. Then an independent editor reads every row against the English, the cards' own wording and the glossary. We did this with AI assistance, and our native-speaking beta testers have the final word.

The editors caught things a single pass would miss:

- a Spanish name with an unintended political edge;
- a Russian word that already meant "equipment bearer" on the cards;
- a Japanese button that couldn't work as a command.

The English keeps changing too. When an English text changes, its translations are **put on hold**: players see the new English rather than an outdated translation. A fixed typo doesn't cost anything, though. The tools spot "probably a spelling fix", and after a quick look the translations come back. Each language can also refine its own words without touching the others: Czech *Zimní bedna* became *Zimní zásoby* without disturbing anything else.

## Fonts: every letter, with every accent

None of this matters if the letters don't show. Our interface fonts, **Gemunu Libre** and **Dosis**, are open-licence fonts we have extended into our own *Game* versions.

- **Vietnamese** uses 134 accented letters, some with two marks stacked on one letter, even on capitals: *ĐẶC QUYỀN*. We added every one, in every weight, and made sure the stacked marks don't collide or get clipped.
- **Cyrillic** is complete, including Ukrainian Ґ ґ Є є Ї ї.
- **Japanese and Chinese** get companion fonts built from open-source CJK fonts: one with 6,356 kanji for Japanese and one with 6,763 simplified characters for Chinese.

Japanese and Chinese share most of their characters, but they draw many of them differently. A Chinese font showing Japanese text looks subtly wrong to a Japanese reader. So the game keeps a separate copy of each interface font per language. When you switch to Japanese, every label switches to its Japanese companion, with Latin letters still in Gemunu's style.

A few symbols in the battle log, such as ★, ◈ and ❗, still come from your device's system fonts. They're on our list to add.

## What's next

- **Vietnamese beta:** the testers' verdict on AP, the stat names and the puns.
- **Korean:** it will get its own companion font in the same way.
- **The story campaign:** it is being finalized scenario by scenario, and each scenario goes to translation only once its English is marked ready.

If you play in one of these languages and something reads oddly, [tell us on Discord](https://discord.gg/byK5wznYqX). A term, a joke that fell flat, a line that overflows its button: that feedback is how an invented universe starts to sound native.

*— The Eryxian team*
