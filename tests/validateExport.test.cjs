const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const {
  validatePublicationArtifacts,
  resolveExpectedSlug,
  validateExportArtifacts,
} = require('../lib/validate-export');

const makeTempDir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'fnmb-export-'));

test('resolveExpectedSlug prefers explicit override', () => {
  const slug = resolveExpectedSlug({ overrideSlug: 'manual-slug' });
  assert.equal(slug, 'manual-slug');
});

test('resolveExpectedSlug reads the first post from content/posts', () => {
  const root = makeTempDir();
  const postsDir = path.join(root, 'content', 'posts');
  fs.mkdirSync(postsDir, { recursive: true });
  fs.writeFileSync(path.join(postsDir, 'latest-post.md'), '---\ntitle: Latest\n---\n');

  const slug = resolveExpectedSlug({
    postsDir,
    overrideSlug: '',
  });

  assert.equal(slug, 'latest-post');
});

test('validateExportArtifacts passes when required files exist', () => {
  const outDir = makeTempDir();
  const slug = 'latest-post';
  const postDir = path.join(outDir, 'posts', slug);

  fs.mkdirSync(postDir, { recursive: true });
  fs.writeFileSync(path.join(postDir, 'index.html'), '<html>post</html>');
  fs.writeFileSync(path.join(outDir, 'posts', 'index.html'), '<html>posts</html>');
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), '<xml/>');

  assert.doesNotThrow(() =>
    validateExportArtifacts({ outDirectory: outDir, expectedSlug: slug })
  );
});

test('validateExportArtifacts fails when slug page is missing', () => {
  const outDir = makeTempDir();

  fs.mkdirSync(path.join(outDir, 'posts'), { recursive: true });
  fs.writeFileSync(path.join(outDir, 'posts', 'index.html'), '<html>posts</html>');
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), '<xml/>');

  assert.throws(
    () => validateExportArtifacts({ outDirectory: outDir, expectedSlug: 'missing-slug' }),
    /Missing expected export artifact/
  );
});


test('validateExportArtifacts rejects category URLs without an exported route', () => {
  const outDir = makeTempDir();
  fs.mkdirSync(path.join(outDir, 'posts', 'latest-post'), {recursive: true});
  fs.writeFileSync(path.join(outDir, 'posts', 'latest-post', 'index.html'), '<html/>');
  fs.writeFileSync(path.join(outDir, 'posts', 'index.html'), '<html/>');
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), '<urlset><url><loc>https://example.com/categories/ssl-tls/</loc></url></urlset>');
  assert.throws(() => validateExportArtifacts({outDirectory: outDir, expectedSlug: 'latest-post'}), /Sitemap category has no exported page/);
  fs.mkdirSync(path.join(outDir, 'categories', 'ssltls'), {recursive: true});
  fs.writeFileSync(path.join(outDir, 'categories', 'ssltls', 'index.html'), '<html/>');
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), '<urlset><url><loc>https://example.com/categories/ssltls/</loc></url></urlset>');
  assert.doesNotThrow(() => validateExportArtifacts({outDirectory: outDir, expectedSlug: 'latest-post'}));
});


test('publication validation rejects template routes', () => {
  const outDir = makeTempDir();
  fs.mkdirSync(path.join(outDir, 'posts', 'default1'), {recursive: true});
  assert.throws(() => validatePublicationArtifacts({outDirectory: outDir}), /Placeholder post was exported/);
  fs.rmSync(path.join(outDir, 'posts', 'default1'), {recursive: true});
  fs.mkdirSync(path.join(outDir, 'posts'), {recursive: true});
  assert.doesNotThrow(() => validatePublicationArtifacts({outDirectory: outDir}));
});
