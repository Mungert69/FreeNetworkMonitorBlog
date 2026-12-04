const test = require('node:test');
const assert = require('node:assert/strict');

const {
  validatePostRedirects,
  renderPostRedirects,
} = require('../lib/generate-post-redirects.cjs');

test('renders a permanent redirect for a bare post slug', () => {
  const output = renderPostRedirects({ oldpost: 'newpost' });
  assert.match(output, /^# Generated from config\/blog-post-redirects\.json\. Do not edit\.$/m);
  assert.match(output, /^RewriteRule \^posts\/oldpost\/\?\$ \/posts\/newpost\/ \[R=301,L,NC\]$/m);
});

test('escapes regular-expression characters in slugs', () => {
  const output = renderPostRedirects({ 'old.post': 'new-post' });
  assert.match(output, /^RewriteRule \^posts\/old\\\.post\/\?\$ \/posts\/new-post\/ \[R=301,L,NC\]$/m);
});

test('rejects a self redirect', () => {
  assert.throws(() => validatePostRedirects({ same: 'same' }), /points at itself/);
});

test('rejects a slug with a path separator', () => {
  assert.throws(
    () => validatePostRedirects({ 'posts/old': 'new' }),
    /must be bare/
  );
  assert.throws(
    () => validatePostRedirects({ old: 'posts/new' }),
    /must be bare/
  );
});

test('rejects an empty map entry', () => {
  assert.throws(() => validatePostRedirects({ old: '' }), /empty source or target/);
});
