const fs = require('node:fs');
const path = require('node:path');

const CONFIG_FILE = path.join('config', 'blog-post-redirects.json');

function loadPostRedirects(root = process.cwd()) {
  const file = path.join(root, CONFIG_FILE);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function validatePostRedirects(map) {
  if (!map || typeof map !== 'object' || Array.isArray(map)) {
    throw new Error('Post redirect map must be an object of source slug -> target slug.');
  }
  for (const [source, target] of Object.entries(map)) {
    if (!source || !target) {
      throw new Error(`Post redirect has an empty source or target: ${source} -> ${target}`);
    }
    if (source === target) {
      throw new Error(`Post redirect points at itself: ${source}`);
    }
    for (const value of [source, target]) {
      if (value.includes('/') || value.includes('..')) {
        throw new Error(`Post redirect slug must be bare: ${value}`);
      }
    }
  }
  return map;
}

function renderPostRedirects(map) {
  validatePostRedirects(map);
  const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return '# Generated from config/blog-post-redirects.json. Do not edit.\n' +
    Object.entries(map)
      .map(([source, target]) =>
        `RewriteRule ^posts/${escape(source)}/?$ /posts/${target}/ [R=301,L,NC]`
      )
      .join('\n') + '\n';
}

function generatePostRedirects(root = process.cwd()) {
  const map = validatePostRedirects(loadPostRedirects(root));
  const output = path.join(root, 'out', '.post-redirects.conf');
  fs.writeFileSync(output, renderPostRedirects(map));

  for (const [source, target] of Object.entries(map)) {
    const targetPage = path.join(root, 'out', 'posts', target, 'index.html');
    if (!fs.existsSync(targetPage)) {
      throw new Error(`Post redirect target was not exported: ${source} -> ${target}`);
    }
  }
  console.log(`Generated and verified ${Object.keys(map).length} permanent post redirects.`);
}

if (require.main === module) generatePostRedirects();

module.exports = {
  loadPostRedirects,
  validatePostRedirects,
  renderPostRedirects,
  generatePostRedirects,
};
