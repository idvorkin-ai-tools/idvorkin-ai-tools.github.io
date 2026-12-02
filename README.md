# idvorkin-ai-tools.github.io

The org front page: an index of every explainer, field map and interactive that has a live GitHub Pages site under this org.

Live: https://idvorkin-ai-tools.github.io/

## Shared terms

`assets/terms.js` (Plain / Technical / ELI5 explanations and term boxes), `assets/glossary/` and `assets/widgets.js` are shared by every map. How a map adopts them: [docs/SHARED-TERMS.md](docs/SHARED-TERMS.md).

## Analytics

Every Pages site on this origin loads `assets/analytics.js`, which loads the vendored Umami tracker `assets/umami.js` (the same file as `smilebox-box/vendor/umami.js`, sha256 `417a0b92…13dd`) and sends anonymous, cookieless page counts to Igor's self-hosted Umami on Modal, website `idvorkin-ai-tools.github.io`. Umami gets the page path (no query string or hash), the title and the referring site's origin; it honours Do Not Track and counts nothing off this hostname. `/smilebox-box/` is skipped because it sends to its own website. New sites add `<script src="https://idvorkin-ai-tools.github.io/assets/analytics.js" defer></script>` next to the annotate.js tag. Both scripts stay in this repo: the origin is shared with Smilebox, whose keys live in localStorage here, so no third-party or unpinned script may load.

## Search

Every explainer page loads `assets/annotate.js`, which draws a 🔍 button (and binds `/`) next to the 💬 comments and GitHub buttons. Its Maps and Pages results come from `search.json` here: the index's cards plus every page (title, h2/h3 headings) of every site a card links to.

`search.json` is generated, not hand-edited: `python3 scripts/build_search.py` (stdlib only) crawls the live sites. The `search index` Action reruns it nightly, on pushes that touch the HTML or the script, and by hand (`gh workflow run "search index"`), and commits only when the file changed. An unreachable site keeps its previous entries.
