/*
  annotate.js — Comments on every explainer page: a loader for the one tool.

    <script src="https://idvorkin-ai-tools.github.io/assets/annotate.js" defer></script>

  The tool is the blog's assets/js/annotate.js (idvorkin/idvorkin.github.io;
  its header says what it does), served from idvork.in. Fix it there, never
  here. This file only says what differs on an explainer:

    data-repo="owner/name"  on the script tag, for a site served from the host
                            root (the org index itself)
    data-branch="name"      for a site published from a branch other than main
    🔍                      our search (search.js), a button in the tool's bar

  This origin's localStorage also holds Smilebox's keys, so idvork.in is the
  one other host a script may come from here: Igor's own site, whose main
  branch only he merges to.
*/
(function () {
  "use strict";
  var me = document.currentScript || { dataset: {}, src: "https://idvorkin-ai-tools.github.io/assets/annotate.js" };

  function load(src) {
    var s = document.createElement("script");
    s.src = src;
    document.head.appendChild(s);
  }

  window.blogAnnotateSettings = {
    repo: me.dataset.repo,
    branch: me.dataset.branch,
    buttons: [
      {
        id: "blog-annot-find",
        label: "Search",
        title: "Search this page and every map (/)",
        text: "🔍",
        run: function () {
          if (window.mapSearch) window.mapSearch.open();
        },
      },
    ],
  };
  load(new URL("search.js", me.src).href);
  load("https://idvork.in/assets/js/annotate.js");
})();
