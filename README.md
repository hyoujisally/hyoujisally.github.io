# Album Portfolio Site

This folder contains the interactive album-style portfolio site. The title page is the front cover and turns over to the left; the remaining pages behave like an album booklet.

## Open the site

1. Extract the complete ZIP folder.
2. Open a terminal in the extracted project folder (the folder containing `AlbumFlip.dc.html`).
3. Start a local server:

   ```bash
   python3 -m http.server 8000
   ```

4. Visit `http://localhost:8000/AlbumFlip.dc.html`.

Keep the folder structure intact. Do not open only the HTML file from inside the ZIP.

## Main files

| File | Purpose | When to edit |
|---|---|---|
| `AlbumFlip.dc.html` | Main page entry point. Loads the stylesheet and scripts, then starts the album with `{ flip: true }`. | Only when changing the entry point, loaded file paths, or album startup options. |
| `turntable/css/album.css` | Visual design, layout, typography, cover-tile appearance, responsive rules, and page-turn styling. | When changing visual styling, layout, or transition appearance. |
| `turntable/js/album.js` | Main interaction logic, cover tile generation/media selection, navigation, and page-turn behavior. | When changing cover media, menu/navigation behavior, interactions, or transition logic. |
| `turntable/js/content.js` | Project data and the text/media content used by the project pages. | When changing project titles, descriptions, captions, or project-page content. |
| `turntable/js/songs.js` | Tracklist/song data used by the album interface. | When changing track names, track metadata, or tracklist content. |
| `support.js` and `vendor/` | Runtime support required by the exported page. | Normally leave these unchanged. |

## Cover-page media

The cover tile code in `turntable/js/album.js` now uses the local files in `img/cover/` instead of temporary `/_blob/` asset URLs.

The current cover folder contains:

- `img/cover/mono-v1.mp4`
- `img/cover/mono-v2.mp4`
- `img/cover/mono-v3.mp4`
- `img/cover/mono-v4.mp4`
- `img/cover/mono-v5.mp4`
- `img/cover/mono-i1.jpg`
- `img/cover/vib-v1.mp4`
- `img/cover/vib-v2.mp4`
- `img/cover/vib-v3.mp4`
- `img/cover/vib-i1.jpg`

The JavaScript groups the `mono-*` files as the main monochrome tile pool and the `vib-*` files as the occasional accent/vibrant pool. It selects among those files when generating the cover tiles.

### Add or replace cover media

1. Put the new image or video in `img/cover/`.
2. Open `turntable/js/album.js`.
3. Update the `MONO` and/or `VIB` arrays in the `// ---------- the cover ----------` section. Each entry is a filename and a media type:
   - `'filename.mp4', 'v'` for a video.
   - `'filename.jpg', 'i'` for an image.
4. Keep the path prefix `./img/cover/` in the `src` construction, since the HTML page is at the project root.
5. Save and reload the site. Check the browser console and network panel if a tile is missing.

The `POOL` list in the same section is a reference list of available cover assets; the tile selection is driven by the `MONO` and `VIB` arrays. Keep these lists consistent when changing the cover asset collection.

Use exact filename capitalization and extensions. Do not use a path specific to your computer.

## Which files need editing?

| Goal | Files to edit |
|---|---|
| Add, remove, or replace cover images/videos | `img/cover/` and `turntable/js/album.js` |
| Change which cover media are treated as monochrome vs. vibrant | `turntable/js/album.js` |
| Change cover tile size, opacity, blur, haze, spacing, or placement | `turntable/css/album.css`; edit `turntable/js/album.js` only if the tile-generation values or per-tile settings need to change |
| Change the cover-to-booklet page-turn appearance | `turntable/css/album.css` |
| Change the page-turn mechanics or navigation behavior | `turntable/js/album.js` (and `turntable/css/album.css` if the visual transition also changes) |
| Change project-page text or image references | `turntable/js/content.js` and the relevant `img/` files |
| Change tracklist text or track metadata | `turntable/js/songs.js` |
| Change which files are loaded or the startup `flip` option | `AlbumFlip.dc.html` |

### For the current cover-folder integration

The cover-folder integration requires changes to **`turntable/js/album.js` only**. The uploaded `img/cover/` assets are already present in the project ZIP, and the JavaScript now points to those local filenames.

- `AlbumFlip.dc.html` does not need to change; it already loads `turntable/js/album.js` and starts the album with the flip transition enabled.
- `turntable/css/album.css` does not need to change just to use these filenames; the existing cover tile styling remains in place.
- `turntable/js/content.js` does not need to change because the cover tile media are selected directly in `album.js`, not from project content data.
- `turntable/js/songs.js` does not need to change for cover media.

## Other image folders

Project-page images are stored under `img/` in project-specific folders, including `img/ck/`, `img/concert/`, `img/news/`, `img/polaris/`, `img/stitch/`, and `img/wmg/`. Keep those folders and their relative paths intact. Project-page image references are managed through the project data in `turntable/js/content.js` and the asset mapping in `turntable/js/album.js`.

CD artwork is stored in `img/cd/`. The album script also contains fallback paths for the CD images under `assets/`; do not remove either location without checking the corresponding references first.

## Troubleshooting

- **Cover tiles are blank:** verify that every filename in the `MONO`/`VIB` arrays exactly matches a file in `img/cover/`; check that the site is being served from the project root.
- **Videos do not play:** confirm they are `.mp4` files and that the browser can load them. The cover videos are muted, autoplaying, and looping.
- **Project images are missing:** check the relevant path in `turntable/js/content.js` and the asset map in `turntable/js/album.js`.
- **Styles or transitions look different:** confirm `AlbumFlip.dc.html` is loading `turntable/css/album.css` from this same project folder.
- **Edits do not appear:** hard-refresh the browser and make sure the local server is running from the folder you edited.

## December 2026 update: how project pages work now

- Each project has a **title page** (title, the problem / question / task it starts from, facts, every external link, and any embedded page such as the Credit Karma prototype or the Animal Crossing dashboard), followed by as many write-up pages as the content needs.
- Write-ups come from `TT.DETAIL` in `turntable/js/content.js` and are **poured into pages automatically** when the album opens (`paginate()` in `album.js`), so text is never cut off. A `{ br: 1 }` block forces a new page.
- Title-page text (descriptions, facts, links, embeds, sub-project colours) lives in the `PJ` list in `turntable/js/album.js`.
- Digital Fashion and the Body: `TT.BODY` in `content.js` (magazine pages shown 2 × 2 on the title page, one page per garment).
- Magazine Templates and Layouts: `TT.STITCH` in `content.js`. Add an issue link to any entry's `link: ''` and it appears beside that spread and on the title page.
- `turntable/js/sizes.js` holds every picture's proportions so pages can be laid out before pictures load. If you add or replace pictures, regenerate it (or add the new path and its width ÷ height by hand).
- Lighter copies of the large garment renders are in `img/_web/body/`.
- Every picture on a project page opens large when clicked (← → to step through, Esc to close). Hovering the outer edge of any page shows where it turns to; click to turn.

## December 13 update: writing project pages

Panels in `TT.DETAIL` (content.js) now accept these extra fields:

- `stage`: small label above a section heading (Intro, Initial research, Observations, Approach, Solution, End). Every top-level section gets a tiny music-note divider.
- `lead`: a larger opening sentence. `quote: [text, who]`: a pull quote.
- `stats: [[number, label], …]`, `flow: [{t, d}, …]`, `cards: [{t, d | items}, …]` (+ `cols`), `vs: [{t, items}, {t, items}]`: graphics that replace text.
- `pair: 1` (+ `side: 'l' | 'r'`, `fw` picture width): the panel's text beside its first picture.
- `slide: 1`: pictures at the full column width. `mh`: maximum picture height. `cols`: pictures per row.
- `pdf: {src, h, label}`: an embedded PDF, page or Figma deck. `orbs: 1`: all 41 Polaris orbs on one page.
- `br: 1`: start a new page.

Emphasis is chosen by hand in text: `**text**` highlights, `^^text^^` sets text in the project's colour, `[[phrase|id]]` links a phrase to the picture whose fig has that `id` (hovering one points at the other).

A project in `PJ` (album.js) can have `right: () => html` (a full page beside the title, used for the live prototypes), `fill` (something under the title), and `deco: 'stars'`.
While editing, the browser console warns about any page that is text only.
After adding pictures, run the size script again (or add their width ÷ height to `sizes.js`).
