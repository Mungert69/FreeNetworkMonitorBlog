const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {
  validateGoneConfig,
  renderGoneRules,
  generateGoneRules,
} = require('../lib/generate-gone-rules.cjs');

test('renders 410 Gone rules for retired posts, categories, paths, prefixes and patterns', () => {
  const output = renderGoneRules(
    {
      posts: ['old.post', '[single]'],
      paths: ['docs/nmap'],
      prefixes: ['posts/https:'],
      patterns: ['posts/[0-9]+'],
    },
    [
      ['old-category', 'new-category'],
      ['test', ''],
    ],
  );
  assert.match(output, /^# Generated from config\/blog-gone\.json and config\/blog-categories\.json\. Do not edit\.$/m);
  assert.match(output, /^RewriteRule \^categories\/old-category\/\?\$ - \[G,L,NC\]$/m);
  assert.match(output, /^RewriteRule \^categories\/test\/\?\$ - \[G,L,NC\]$/m);
  assert.match(output, /^RewriteRule \^posts\/old\\\.post\/\?\$ - \[G,L,NC\]$/m);
  assert.match(output, /^RewriteRule \^posts\/\\\[single\\\]\/\?\$ - \[G,L,NC\]$/m);
  assert.match(output, /^RewriteRule \^posts\/\[0-9\]\+\/\?\$ - \[G,L,NC\]$/m);
  assert.match(output, /^RewriteRule \^posts\/https: - \[G,L,NC\]$/m);
  assert.match(output, /^RewriteRule \^docs\/nmap\/\?\$ - \[G,L,NC\]$/m);
  assert.doesNotMatch(output, /R=301/);
});

test('rejects malformed or duplicate gone configuration', () => {
  assert.throws(() => validateGoneConfig({ posts: ['a', 'a'] }), /duplicate/);
  assert.throws(() => validateGoneConfig({ posts: [''], }), /empty/);
  assert.throws(() => validateGoneConfig({ posts: ['posts/old'] }), /must be bare/);
  assert.throws(() => validateGoneConfig({ paths: ['bad path'] }), /cannot contain whitespace/);
  assert.throws(() => validateGoneConfig({ unknown: [] }), /Unknown gone config key/);
});

test('generates .gone.conf and refuses to mark a live export as gone', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-gone-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'config'), { recursive: true });
  fs.mkdirSync(path.join(root, 'out', 'posts', 'live-post'), { recursive: true });
  fs.writeFileSync(path.join(root, 'out', 'posts', 'live-post', 'index.html'), '<h1>live</h1>');
  fs.writeFileSync(path.join(root, 'out', '.post-redirects.conf'), 'stale');
  fs.writeFileSync(path.join(root, 'config', 'blog-gone.json'), JSON.stringify({
    posts: ['retired-post'],
    paths: ['docs/nmap'],
    prefixes: ['posts/https:'],
    patterns: ['posts/[0-9]+'],
  }));

  generateGoneRules(root);
  const output = fs.readFileSync(path.join(root, 'out', '.gone.conf'), 'utf8');
  assert.match(output, /RewriteRule \^posts\/retired-post\/\?\$ - \[G,L,NC\]/);
  assert.equal(fs.existsSync(path.join(root, 'out', '.post-redirects.conf')), false);

  fs.writeFileSync(path.join(root, 'config', 'blog-gone.json'), JSON.stringify({
    posts: ['live-post'],
  }));
  assert.throws(() => generateGoneRules(root), /still exported as a live page/);
});
