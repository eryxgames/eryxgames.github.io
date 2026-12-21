# eryxian.com

Source of [eryxian.com](https://eryxian.com), built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

The previous Publii output is kept in the `publii-final` tag.

## Run it

```
npm install
npm run dev       # http://localhost:4321
npm run build     # writes the site to dist/
```

## Where things are

| What | Where |
| --- | --- |
| Site name, links, analytics ID, active skin, announcement bar | `src/data/site.ts` |
| Games and projects (cards, pages at `/games/<id>/`) | `src/data/games.ts` |
| Titles, descriptions, dates and tags of the article pages | `src/data/pages.json` |
| New articles (Markdown) | `src/content/posts/` |
| Carried-over article bodies (HTML) | `src/content/legacy/<slug>.html` |
| Colours, fonts and skins | `src/styles/global.css` |
| Styles of content components (panels, TCG cards, roadmap) | `src/styles/legacy-content.css` |
| Header, footer, consent banner, video block, fireflies, terminal | `src/components/` |
| Terminal text and easter eggs, per game | `src/data/terminal.ts` |
| Terminal screensavers and glitches: words and settings | `src/data/terminal-fx.ts` |
| Terminal screensavers and glitches: the pictures | `src/terminal-fx/` |
| Images | `public/media/` |

## Common changes

- **Add an article:** copy `src/content/posts/_example.md`, rename it and write in Markdown. It is published at `/<file name>.html`. See [docs/EDITING.md](docs/EDITING.md) for the full workflow.
- **Add a picture:** `npm run add-image -- <file> posts/<folder>` converts it and prints the lines to paste.
- **Add a game:** add an entry to `src/data/games.ts`.
- **Change the announcement bar:** edit `announcement` in `src/data/site.ts`. Use a new `id` each time.
- **Switch skin:** set `site.skin` in `src/data/site.ts` to a `[data-skin]` name from `src/styles/global.css`. Copy a block there to make a new one.
- **Embed a video:** `<VideoEmbed id="YOUTUBE_ID" title="Trailer" poster="/media/..." />` in an `.astro` page. In article HTML, a plain `<video>` tag works.
- **Beta signup form:** set `betaFormEndpoint` in `src/data/site.ts` to the URL that receives the form. Until then the beta page points to Discord.

## URLs

Article pages keep their original `.html` addresses. Pages removed in the rebuild (`test-post.html`, `card-test-online.html`, `new-ancients-card.html`, `authors/eryx-games/`) are redirect stubs in `public/`.
