const fs = require('node:fs');
const path = require('node:path');
const { categoryRedirects } = require('./category-catalog.cjs');

const CONFIG_FILE = path.join('config', 'blog-gone.json');

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizePath(value) {
  return String(value).trim().replace(/^\/+|\/+$/g, '');
}

function assertUniqueList(values, label) {
  if (!Array.isArray(values)) {
    throw new Error(`${label} must be an array`);
  }
  const seen = new Set();
  for (const value of values) {
    if (typeof value !== 'string' || !value.trim()) {
      throw new Error(`${label} contains an empty entry`);
    }
    if (seen.has(value)) {
      throw new Error(`${label} contains duplicate entry "${value}"`);
    }
    seen.add(value);
  }
}

function validateGoneConfig(config = {}) {
  if (!config || typeof config !== 'object' || Array.isArray(config)) {
    throw new Error('Gone config must be an object');
  }
  const allowed = new Set(['posts', 'paths', 'prefixes', 'patterns']);
  for (const key of Object.keys(config)) {
    if (!allowed.has(key)) throw new Error(`Unknown gone config key "${key}"`);
  }
  const posts = config.posts ?? [];
  const paths = config.paths ?? [];
  const prefixes = config.prefixes ?? [];
  const patterns = config.patterns ?? [];
  for (const [values, label] of [
    [posts, 'posts'],
    [paths, 'paths'],
    [prefixes, 'prefixes'],
    [patterns, 'patterns'],
  ]) {
    assertUniqueList(values, label);
  }
  for (const slug of posts) {
    if (slug.includes('/') || slug.includes('..') || /\s/.test(slug)) {
      throw new Error(`Gone post slug must be bare: "${slug}"`);
    }
  }
  for (const [values, label] of [[paths, 'paths'], [prefixes, 'prefixes'], [patterns, 'patterns']]) {
    for (const value of values) {
      if (/[\s?#]/.test(value)) {
        throw new Error(`${label} entry cannot contain whitespace, query or fragment: "${value}"`);
      }
    }
  }
  return { posts, paths, prefixes, patterns };
}

function loadGoneConfig(root = process.cwd()) {
  const file = path.join(root, CONFIG_FILE);
  return validateGoneConfig(JSON.parse(fs.readFileSync(file, 'utf8')));
}

function renderGoneRules(config = {}, categories = categoryRedirects()) {
  const { posts, paths, prefixes, patterns } = validateGoneConfig(config);
  const lines = [
    '# Generated from config/blog-gone.json and config/blog-categories.json. Do not edit.',
  ];

  const categorySources = [...new Set(categories.map(([source]) => source))]
    .filter(Boolean)
    .sort();
  for (const source of categorySources) {
    lines.push(`RewriteRule ^categories/${escapeRegex(source)}/?$ - [G,L,NC]`);
  }
  for (const slug of [...posts].sort()) {
    lines.push(`RewriteRule ^posts/${escapeRegex(slug)}/?$ - [G,L,NC]`);
  }
  for (const pattern of patterns) {
    lines.push(`RewriteRule ^${normalizePath(pattern)}/?$ - [G,L,NC]`);
  }
  for (const prefix of prefixes) {
    lines.push(`RewriteRule ^${escapeRegex(normalizePath(prefix))} - [G,L,NC]`);
  }
  for (const retiredPath of paths) {
    lines.push(`RewriteRule ^${escapeRegex(normalizePath(retiredPath))}/?$ - [G,L,NC]`);
  }
  return `${lines.join('\n')}\n`;
}

function listExportedDirectories(directory) {
  if (!fs.existsSync(directory)) return new Set();
  return new Set(
    fs.readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name.toLowerCase()),
  );
}

function validateNoLiveConflicts(root, config, categories) {
  const outDir = path.join(root, 'out');
  const livePosts = listExportedDirectories(path.join(outDir, 'posts'));
  for (const slug of config.posts) {
    if (livePosts.has(slug.toLowerCase())) {
      throw new Error(`Gone post "${slug}" is still exported as a live page`);
    }
  }
  const liveCategories = listExportedDirectories(path.join(outDir, 'categories'));
  for (const [source] of categories) {
    if (source && liveCategories.has(source.toLowerCase())) {
      throw new Error(`Gone category "${source}" is still exported as a live page`);
    }
  }
  for (const retiredPath of config.paths) {
    const normalized = normalizePath(retiredPath);
    if (
      fs.existsSync(path.join(outDir, `${normalized}.html`)) ||
      fs.existsSync(path.join(outDir, normalized, 'index.html'))
    ) {
      throw new Error(`Gone path "/${normalized}" still exists in the export`);
    }
  }
}

function generateGoneRules(root = process.cwd()) {
  const config = loadGoneConfig(root);
  const categories = categoryRedirects();
  validateNoLiveConflicts(root, config, categories);
  const outputPath = path.join(root, 'out', '.gone.conf');
  fs.writeFileSync(outputPath, renderGoneRules(config, categories));
  // Remove generated files from the former redirect-only generators so a
  // non-clean local build cannot leave stale includes in out/.
  for (const legacy of ['.post-redirects.conf', '.category-redirects.conf']) {
    fs.rmSync(path.join(root, 'out', legacy), { force: true });
  }
  console.log(
    `Generated gone rules: ${config.posts.length} posts, ${categories.length} category aliases, ` +
    `${config.paths.length} paths, ${config.prefixes.length} prefixes, ${config.patterns.length} patterns.`,
  );
  return { outputPath, config, categories };
}

if (require.main === module) generateGoneRules();
module.exports = {
  escapeRegex,
  normalizePath,
  validateGoneConfig,
  loadGoneConfig,
  renderGoneRules,
  generateGoneRules,
};
