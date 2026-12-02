/*
  analytics.js: anonymous, cookieless page counts for every site on this origin.

  Every Pages site under idvorkin-ai-tools loads it with

    <script src="https://idvorkin-ai-tools.github.io/assets/analytics.js" defer></script>

  It loads the Umami tracker vendored next to it (assets/umami.js, the same
  file and sha256 as smilebox-box/vendor/umami.js) and points it at Igor's
  self-hosted Umami on Modal, website "idvorkin-ai-tools.github.io". The page
  path tells the sites apart.

  Why vendored and first-party: this origin is shared with Smilebox, whose
  keys live in localStorage here, so no third-party or unpinned script may run
  on it. Keep both files in this repo.

  What Umami sees: the page path (no ?query, no #hash), the title, the
  referring site's origin (or the path, for a link from this origin), and the
  usual browser, screen and language. It honours Do Not Track and counts only
  on idvorkin-ai-tools.github.io, so local previews send nothing.

  /smilebox-box/ is skipped: it loads its own tracker for its own website.
*/
(function () {
  if (location.hostname !== 'idvorkin-ai-tools.github.io') return
  if (/^\/smilebox-box(\/|$)/.test(location.pathname)) return
  if (window.umami || document.querySelector('script[data-website-id]')) return

  window.aiToolsUmamiBeforeSend = function (type, payload) {
    var clean = Object.assign({}, payload)
    // The tracker already drops ?query and #hash; keep only the origin of an outside referrer.
    if (/^https?:\/\//.test(clean.referrer || '')) {
      try {
        clean.referrer = new URL(clean.referrer).origin
      } catch (e) {
        clean.referrer = ''
      }
    }
    return clean
  }

  var s = document.createElement('script')
  s.defer = true
  s.src = 'https://idvorkin-ai-tools.github.io/assets/umami.js'
  s.setAttribute('data-website-id', '3cad3d35-252f-42b0-b2a5-faa2fd919388')
  s.setAttribute('data-host-url', 'https://idvorkin--smilebox-umami.us-east.modal.run')
  s.setAttribute('data-domains', 'idvorkin-ai-tools.github.io')
  s.setAttribute('data-exclude-search', 'true')
  s.setAttribute('data-exclude-hash', 'true')
  s.setAttribute('data-do-not-track', 'true')
  s.setAttribute('data-before-send', 'aiToolsUmamiBeforeSend')
  document.head.appendChild(s)
})()
