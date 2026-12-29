# idvorkin-ai-tools.github.io

The org front page: a hand-picked index of the explainers, field maps and interactives on GitHub Pages under this org. Not every live Pages site is listed.

Cards sit under 16 subjects in three groups, chosen to match those planned for the [blog](https://idvork.in), so keep the names the same in both places. A card goes under one subject. Links from elsewhere point at the subjects' ids, old ones included (`class="was"`), so keep those too.

Live: https://idvorkin-ai-tools.github.io/

## One-page explainers

`safety.html` is the AI Safety Front Door. `front-door/` holds its nine one-page explainers and the study plan, moved here from [ai-safety-field-map](https://github.com/idvorkin-ai-tools/ai-safety-field-map) in December 2026; the old addresses lead here, so keep file names and section ids.

## Shared terms

`assets/terms.js` (Plain / Technical / ELI5 explanations and term boxes), `assets/glossary/` and `assets/widgets.js` are shared by every map. How a map adopts them: [docs/SHARED-TERMS.md](docs/SHARED-TERMS.md).

## Analytics

Every Pages site on this origin loads `assets/analytics.js`, which loads the vendored Umami tracker `assets/umami.js` (the same file as `smilebox-box/vendor/umami.js`, sha256 `417a0b92…13dd`) and sends anonymous, cookieless page counts to Igor's self-hosted Umami on Modal, website `idvorkin-ai-tools.github.io`. Umami gets the page path (no query string or hash), the title and the referring site's origin; it honours Do Not Track and counts nothing off this hostname. `/smilebox-box/` is skipped because it sends to its own website. New sites add `<script src="https://idvorkin-ai-tools.github.io/assets/analytics.js" defer></script>` next to the annotate.js tag. Both scripts stay in this repo: the origin is shared with Smilebox, whose keys live in localStorage here, so no third-party or unpinned script may load. One exception: the comment tool, from Igor's own idvork.in (see Comments).

## Comments

Every explainer page loads `assets/annotate.js`, a loader for the one comment tool, `https://idvork.in/assets/js/annotate.js` (source: `assets/js/annotate.js` in idvorkin/idvorkin.github.io). Change the tool there; here is only what differs on an explainer: the repo and branch from the script tag, and the search button.

## Search

`assets/search.js`, loaded by `assets/annotate.js`, puts a 🔍 button next to the 💬 comments and GitHub buttons and binds `/`. Its Maps and Pages results come from `search.json` here: the index's cards plus every page (title, h2/h3 headings) of every site a card links to.

`search.json` is generated, not hand-edited: `python3 scripts/build_search.py` (stdlib only) crawls the live sites. The `search index` Action reruns it nightly, on pushes that touch the HTML or the script, and by hand (`gh workflow run "search index"`), and commits only when the file changed. An unreachable site keeps its previous entries.
