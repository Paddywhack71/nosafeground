# No Safe Ground

Static website for the No Safe Ground audiovisual archive. No build step or package installation is required.

## Develop and test

From the repository root, run `python3 -m http.server 8000` and visit <http://localhost:8000/>. Open `archive.html` too. The site can be served from a subdirectory. Videos, fonts and the Vimeo player require network access.

Run the automated tests with Node.js 18 or later:

```sh
node --test tests/*.test.js
```

The tests cover search, filtering, query parameters and timestamp fallback. They do not replace a browser check: test both pages at phone and desktop widths, keyboard navigation, screen-reader announcements, Vimeo playback and timestamps before release.

## Content and publishing

Publish the repository's static files, including `archive.js`, `media/` and `CNAME`, to the configured static host. Preserve relative paths. `index.html` and `archive.html` contain their own styles; there is no Vite build.

The passages in `archive.html` are the source of truth for the searchable transcript and its no-JavaScript version. Edit their speaker, timestamp and text together; `archive.js` progressively enhances those passages. `media/episode-01-transcript.txt` is the original unreviewed machine output retained for reference, not a second authoritative transcript. The transcript has **not** been checked against the recording; names, speaker labels and wording can be wrong. Before presenting it as authoritative, review it against the final film and mark inaudible or uncertain words rather than guessing.

Before publishing, check permissions, media, links and captions. The local videos do not yet have caption tracks; create accurate, reviewed WebVTT files from the recordings and add `<track kind="captions" ...>` to each video. Check Vimeo captions separately in the player. Do not treat the unreviewed machine transcript as finished captions. See `docs/NO_SAFE_GROUND_STYLE_BIBLE.md` for editorial guidance.
