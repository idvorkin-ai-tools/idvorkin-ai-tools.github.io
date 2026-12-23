// node --test tools/tests/
// assets/annotate.js: what an explainer tells the shared comment tool, and
// the only two scripts it may load.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '../../assets/annotate.js'), 'utf8');

function run(dataset) {
  const loaded = [];
  const window = {};
  const document = {
    currentScript: { dataset, src: 'https://idvorkin-ai-tools.github.io/assets/annotate.js' },
    createElement: () => ({}),
    head: { appendChild: (s) => loaded.push(s.src) },
  };
  new Function('window', 'document', source)(window, document);
  return { loaded, window, settings: window.blogAnnotateSettings };
}

test('loads our search and the one tool, from no other host', () => {
  assert.deepStrictEqual(run({}).loaded, [
    'https://idvorkin-ai-tools.github.io/assets/search.js',
    'https://idvork.in/assets/js/annotate.js',
  ]);
});

test('passes the script tag\'s repo and branch, and a search button', () => {
  const { settings, window } = run({ repo: 'a/b', branch: 'site' });
  assert.strictEqual(settings.repo, 'a/b');
  assert.strictEqual(settings.branch, 'site');
  const [find] = settings.buttons;
  assert.strictEqual(find.id, 'blog-annot-find');
  find.run(); // search.js not there yet: nothing happens
  let opened = 0;
  window.mapSearch = { open: () => opened++ };
  find.run();
  assert.strictEqual(opened, 1);
});
