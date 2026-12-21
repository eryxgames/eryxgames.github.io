# Editing eryxian.com

This guide is for anyone changing the site by hand, and for an LLM asked to do it. Follow it step by step.

## Before you start

```
git checkout main
git pull
npm install
npm run dev
```

`npm run dev` shows the site at http://localhost:4321 and updates as you save files. Stop it with Ctrl+C.

## Add a new article

1. Copy `src/content/posts/_example.md` and rename the copy. The file name is the address: `ionthara-storyline.md` is published at `https://eryxian.com/ionthara-storyline.html`. Use lower-case letters, digits and hyphens only.
2. Fill in the block between the `---` lines at the top:

   | Field | Required | Meaning |
   | --- | --- | --- |
   | `title` | yes | Shown as the heading and in the browser tab |
   | `description` | yes | One or two sentences, under 160 characters. Shown in search results and link previews |
   | `date` | no | `2026-12-05`. With a date the article appears in the devlog, on the home page and in the feed. Without one it is a standalone page |
   | `image` | no | Main picture, a path from `npm run add-image` |
   | `imageAlt` | with `image` | What the picture shows |
   | `tags` | no | `[story]`, `[development]`, `[download]`, or a new one |
   | `section` | no | `devlog` (default), `universe`, `tcg` or `ttrpg`. Sets the breadcrumb and the highlighted menu item |

3. Write the article below the block in Markdown. HTML is allowed too.
4. A file whose name starts with `_` is a draft and is not published.

## Add a picture

```
npm run add-image -- "C:\path\to\picture.png" posts/21
```

This writes `public/media/posts/21/picture.webp` and `picture-800.webp` and prints the lines to paste into the article. Use a new folder number, or a short name, for each article. Always write real alt text. Do not put PNG or JPG originals into the repository.

**A tall picture beside the title.** To show a tall illustration next to the title and intro text, instead of the wide picture under the title, add two lines to the front matter of the article:

```
imageSide: /media/posts/21/picture.webp
imageSideAlt: Describe the picture
```

Keep the wide `image` line as well. It is still used on the devlog cards and in link previews, where a tall picture would be cropped badly. The intro text beside the picture is the article's `description`. Remove the two lines to go back to the normal layout.

**A vertical picture at the side of the text.** For a tall illustration, put this line between two paragraphs of a Markdown article. The text flows around the picture on wide screens, and on phones the picture sits centred between the paragraphs. Use `class="side side--left"` to put it on the left. A caption is optional.

```html
<figure class="side"><img src="/media/posts/21/picture.webp" width="1008" height="1792" loading="lazy" alt="Describe the picture" /><figcaption>Optional caption</figcaption></figure>
```

Tall pictures work best at about 1000 x 1800. Put the line at least two paragraphs before the end of a section, so the text has room to flow around it.

Link previews (Discord, Telegram, X and others) need no extra work. The build makes a 1200 x 630 JPG of every picture in `public/media/` and the pages use it for their preview. It is cropped from the centre, so keep the important part of a main picture in the middle. A picture made at 1600 x 840 fits without cropping.

Pictures hosted elsewhere (Cloudinary) can be used with their full `https://` address.

## Character decorations

Transparent character cutouts (recruit, battle engineer, spybot, crashbots, agrobot, mobile infantry, supply crawler) are in `public/media/deco/`. They are decoration for pages and spots that have no picture. They have no alt text and are not used for link previews.

- **On a page** (`.astro` file): `import Deco from '../components/Deco.astro';` and then `<Deco name="battle-engineer" height={250} wide />`. `wide` hides it on phones, `flip` mirrors it. To set it beside a heading, wrap both: `<div class="head-deco"><div>heading and text</div><Deco ... /></div>`.
- **In an article**: `<figure class="side side--bare"><img src="/media/deco/crashbots.webp" alt="" width="447" height="446" loading="lazy"></figure>` on its own line. The text flows around it. Add `side--left` to put it on the left.
- **A new cutout**: save it as a transparent WebP in `public/media/deco/`, about 500 px on the long side. Larger source pictures (1024 px or more) give cleaner edges.
- The strip at the end of every article ("The Eryxian TCG beta is open", with three buttons) is `articleCta` in `src/data/site.ts`. Change its text and links there, or set `enabled: false`.

## Add a video or a 3D model

- A video file: `<video src="https://.../clip.mp4" poster="https://.../clip.jpg" controls muted playsinline preload="none"></video>`
- A YouTube video in an `.astro` page: `<VideoEmbed id="YOUTUBE_ID" title="Trailer" poster="/media/..." />`. It loads YouTube only after a click.
- TCG cards, roadmap and catalog items: copy an existing block from a file in `src/content/legacy/` and change its text and addresses. Their styles are in `src/styles/legacy-content.css`.

## Add screenshots and videos to a game

1. Prepare each screenshot: `npm run add-image -- "C:\path\to\shot.png" games/eryxian-tcg`
2. In `src/data/games.ts`, add it to the game's `screenshots` list: `{ src: '/media/games/eryxian-tcg/shot.webp', alt: 'What the screenshot shows' }`
3. For a YouTube video, add `{ id: 'YOUTUBE_ID', title: 'Eryxian TCG gameplay', poster: '/media/games/eryxian-tcg/shot.webp' }` to the game's `videos` list. The `id` is the part after `v=` in the video's address.

The game page and the press kit (`/press/`) show them as soon as the lists are not empty.

## Add pictures to the gallery

The gallery is one list in `src/data/gallery.ts`. The hub (`/development-and-worldbuilding-gallery.html`) shows everything, and each topic has its own page at `/gallery/<topic>/`, for example `/gallery/cargo/`.

A picture from your computer:

```
npm run add-gallery -- "C:\path\picture.png" --title "Labyrinth gate" --topics labyrinths --type concept --note "Concept, first pass"
```

This converts the picture, saves it in `public/media/gallery/` and adds the entry. Types are `concept`, `sketch`, `blueprint`, `render` (AI-augmented renders), `render3d` (renders of 3D models) and `screenshot`. To move a picture to another type, change its `type` word in `src/data/gallery.ts`. Several topics are separated by commas. Then commit and push as usual.

A picture hosted elsewhere, a video or a 3D model: copy an existing line in `galleryItems` and change it. Use `video: 'https://.../clip.mp4'`, `youtube: 'VIDEO_ID'` or `model: 'SKETCHFAB_ID'`, with `src` as the poster picture. Add `shape: 'portrait'` for a tall picture whose size is not given.

The large picture at the top of the gallery is `galleryHero` in the same file. Prepare a new one with `npm run add-image -- "C:\path\picture.png" gallery` and put its address there. With two or three pictures in the list the gallery cross-fades between them.

A new topic: add it to `galleryTopics` with a title, a description and an intro. Its page and its card on the hub appear once one picture uses it. Do not change a topic `id` after its page has been shared.

## Add or change a tool

Each tool has one entry in `src/data/tools.ts`. An entry makes a page at `/tools/<id>/` and a card on `/tools/`.

1. Copy an existing entry and change the text. Keep it short: a one-line `tagline`, one or two paragraphs in `what`, one paragraph in `research` and, if you like, one in `why`.
2. Make the preview image at 1200 by 630 pixels and save it as `public/media/tools/<id>-card.jpg`. This is the picture social networks show when the page is shared. To replace a preview, save the new picture under the same name.
3. A screenshot or GIF: save it in `public/media/tools/` and set `shot: { src, alt, width, height }`. A YouTube clip: set `video: { id, title }`.
4. Buttons come from `demo`, `repo` and `docs`. The "How to cite" block appears when `cite` is set. Add `doi: '10.5281/zenodo...'` there once a release is archived, and update `version` and `released` with each release.
5. `related` lists the ids of other tools shown at the bottom.
6. `group` puts the tool into a section of `/tools/`. The sections are in `toolGroups` at the top of the file. To add one, for example AI tools, add an entry there and add its id to the `group` line of the `Tool` type.

Do not change an `id` after the page has been shared, because the address would change. After the site is live, a new preview can be checked with the post preview of the network, and some networks keep the old picture for a few days.

## Devlog

The devlog (`/devlog/`) has three parts.

- **Posts and tabs.** Every dated article appears under All. Add `stream: news` (for players: releases, betas, events) or `stream: notes` (for developers: how things are made) to the front matter of a Markdown article to put it on the News or Developer notes tab. For carried-over articles the same word is in `src/data/pages.json`.
- **Events.** In-game events are entries in `src/data/events.ts`: a title, a type, a start day and, when known, an end day, one or two sentences and a link (usually the Discord announcement). Add new ones at the top. The Community page and `/community/events/` sort them into Now, Upcoming and Past from the dates. The planned design competitions are in the same file under `competitions`.
- **New and Updated stickers.** These need no work. An article shows New for 30 days after its `date`. When you revise an article, add or change `updated: 2026-12-20` (the day of the revision) in its front matter and it shows Updated for 30 days. Only one sticker shows at a time: Archived first, then Updated, then New.
- **Archived articles.** An old article that should stay online but no longer describes the current state gets `archived: true` in its front matter (or `"archived": true` in `src/data/pages.json` for carried-over articles). It then shows an Archived label on its card and a note on top that links to the newest article of the same tab. To link to a specific replacement instead, add `"successor": "address-of-the-new-article"` in `src/data/pages.json` (the article's file name without `.md`), or an address such as `"successor": "/devlog/news/"` together with `"successorTitle": "Devlog news"`. Remove the lines to take the label off.
- **Development progress.** The timeline on the right is the `progress` list in `src/data/progress.ts`: one line per release or milestone with `date`, `project`, `title`, and optionally `text` and `href`. Dated articles are added by themselves. Add `planned: true` for a date that is announced but has not happened yet. The filter chips and the chip that is selected first are `progressFilters` and `progressDefault` in the same file; after the `until` day the timeline opens on All.
- **Roadmap.** The `roadmap` list in the same file has one row per project. To move a phase forward, change its `status` word to `done`, `active`, `next` or `planned`. A new project is a new row.

## Fun terminal

The retro terminal shows on every game page: in the top section for Cargo, Gordian Moon and CLIo, and beside the About text for games with a hero picture. It is hidden on phones and only starts when it scrolls into view.

All its words are in `src/data/terminal.ts`:

- `shared` holds the commands every terminal knows. `about` gives a command its line in `help`; a command without one is a hidden easter egg.
- `profiles` has one entry per game, keyed by the id in `src/data/games.ts`: the title bar, the prompt, the boot lines and the commands that answer differently in that game. The same command can mean something different in each game: `deck` is a full card deck in Eryxian TCG and a bugrat-infested deck on the Cargo hauler.
- To add a command to one game, add it under that game's `commands`, and to its `about` if it should be listed in `help`. A command can be more than one word, such as `run rootless`.
- Write lines as plain text, or with the colour helpers `ok()`, `warn()`, `err()`, `info()`, `accent()`, `dim()`, and `link('text', '/address/')` for a clickable line. `''` is an empty line.
- `info`, `links`, `map`, `log` and `events` fill in by themselves from `games.ts`, the star map, the progress timeline and `events.ts`. `log` also takes a game's `log.projects` and `log.words` to pick timeline entries.

`public/js/terminal.js` only runs the terminal (typing speed, colours); its words are not edited there.

### Screensavers and glitches

After 10 to 15 seconds without mouse or keyboard, a terminal shows a screensaver: an advert from a company in the lore (IN/CO, Hauler Hansa, Foopp, Sarco, Visit Eryxia, Neurodroid, Azuza), a nod to one of the games, or a science picture. Moving the mouse or pressing a key brings the terminal back as it was. Now and then a terminal also glitches for a moment; Gordian Moon does it often. Visitors can type `screensaver`, `screensaver list`, `screensaver hansa`, `ads`, `ad sarco`, `glitch` or `glitch crash`.

All words and settings are in `src/data/terminal-fx.ts`:

- `ads`: each company's slogans and small print, for the adverts that have a picture of their own.
- `sponsors`: a second advert for each company in another style: a short `logo`, the full `name`, two `colours`, `slogans`, `fine` print, and the `scene` (a screensaver) that plays behind, with its options under `with`. A new company is a new entry; nothing else needs changing.
- `fx`: how long to wait (`idle`), how long one screensaver stays (`rotate`), how often each glitch level glitches (`every`), and the lists of screensavers.
- `games`: per game, the screensaver shown first (`lead`), the ones it prefers (`likes`), screensavers set up just for it with their own captions and title (`plays`), ones to leave out (`skip`), the glitch level (`glitch`: 0 never, 1 now and then, 2 rough, 3 failing), and the words its glitches use (`whispers`, `titles`, `crash`).
- `links`: after waking, the terminal says what was on screen, with a link.

The pictures are in `src/terminal-fx/`, one file per screensaver in `savers/` and one per glitch in `glitches/`. To add, replace or remove one, see `src/terminal-fx/README.md`.

## Search

The search page (`/search/`) uses an index that `npm run build` makes from the finished pages, so new pages are found without any extra step. It works on the live site and in `npm run preview`, and not in `npm run dev`. Pages marked `noindex` are left out.

## Change an existing article

- Articles carried over from the old site: the text is in `src/content/legacy/<slug>.html`, and the title, description, date and tags are in `src/data/pages.json`.
- Articles written in Markdown: edit the file in `src/content/posts/`.

Never rename a file of a published article. Its address would change and links from search engines would break. To retire a page, replace it with a redirect stub like `public/test-post.html`.

## Change other things

| What | Where |
| --- | --- |
| Announcement bar, links, active skin, analytics ID | `src/data/site.ts` |
| Games: text, status, links, slideshow pictures (`slides`, up to two extra) | `src/data/games.ts` |
| Gallery: pictures, topics | `src/data/gallery.ts` |
| Tools and research: text, links, citation | `src/data/tools.ts` |
| Menu | `src/components/Header.astro` |
| Footer | `src/components/Footer.astro` |
| Colours and skins | `src/styles/global.css` |
| Home page | `src/pages/index.astro` |
| Terms of Use and Code of Conduct (set `updated` there and `lastmod` in `src/pages/sitemap.xml.ts` when the text changes; keep the section ids such as `#names`) | `src/pages/terms/index.astro` |
| Privacy page (set `updated` there when the text changes) | `src/pages/privacy/index.astro` |
| Star map: places, routes, looks and layers (read `docs/STARMAP.md` first) | `src/content/locations/`, `src/data/starmap.ts` |

## Check and publish

```
npm run build
```

The build must finish without errors. Then:

```
git add -A
git commit -m "Add article: Ionthara storyline"
git push
```

A push to `main` rebuilds and publishes the site in about two minutes. Progress is under the Actions tab on GitHub.

## Rules for an LLM editing this repository

- Read this file first. Make the smallest change that does the job.
- Keep every published address working. Do not rename or delete files in `src/content/legacy/`, `src/content/posts/` or entries in `src/data/pages.json` unless asked, and add a redirect stub if a page is removed.
- Every page needs a unique `title` and `description`. Every image needs alt text that describes it.
- Use names consistently: "Eryxian TCG", "Eryxian TTRPG", "Xenotikon", "CLIo".
- Do not invent facts about the games, dates or lore. Ask, or take them from the project READMEs and the lore wiki.
- Images go through `npm run add-image`. No PNG or JPG files over 200 KB in the repository.
- Do not add tracking scripts, external fonts or other third-party requests. Analytics is loaded only by `src/components/Consent.astro` after consent.
- Do not commit secrets, bot tokens or webhook addresses.
- Run `npm run build` before committing and fix any error or warning it reports.
