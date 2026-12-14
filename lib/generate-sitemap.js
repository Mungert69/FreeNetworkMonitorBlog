const fs = require("fs");
const path = require("path");
const matter = require("./frontmatter");
const config = require("../config/config.json");
const { normalizeCategories } = require("./category-catalog.cjs");
const { slugify } = require("./utils/slug.cjs");

const staticPagesDefault = ["", "about", "contact"];
const { isValidPostSlug, resolvePostSlug, isPublishedPost } = require("./publication-policy.cjs");

function normalizePathSegment(value = "") {
  return String(value).replace(/^\/+|\/+$/g, "");
}

function toCategorySlug(value = "") {
  return slugify(value) || "";
}

function normalizeLastmod(value) {
  if (!value) return "";
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  const text = String(value).trim();
  const match = text.match(/^\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : text;
}

function toCanonicalUrl(baseUrl, pathname = "") {
  const cleanedBaseUrl = String(baseUrl || "").replace(/\/+$/g, "");
  const cleanedPath = normalizePathSegment(pathname);
  if (!cleanedPath) return `${cleanedBaseUrl}/`;
  return `${cleanedBaseUrl}/${cleanedPath}/`;
}

function getAllPosts(folder, { cwd = process.cwd(), fsModule = fs, pathModule = path } = {}) {
  const dir = pathModule.join(cwd, "content", folder);
  const files = fsModule.readdirSync(dir);
  return files
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map((file) => {
      const filePath = pathModule.join(dir, file);
      const raw = fsModule.readFileSync(filePath, "utf-8");
      const { data } = matter(raw);
      const slug = resolvePostSlug(file.replace(".md", ""), data);
      return {
        frontmatter: data,
        slug,
      };
    })
    .filter(isPublishedPost);

}

function getAllCategories(posts) {
  const categories = [];
  posts.forEach((post) => {
    if (Array.isArray(post.frontmatter.categories)) {
      normalizeCategories(post.frontmatter.categories).forEach((category) => {
        const slug = toCategorySlug(category);
        if (slug && !categories.includes(slug)) {
          categories.push(slug);
        }
      });
    }
  });
  return categories;
}

function getPaginatedPages(postsLength, postsPerPage) {
  const totalPages = Math.ceil(postsLength / postsPerPage);
  const pages = [];
  for (let i = 2; i <= totalPages; i += 1) {
    pages.push(`page/${i}`);
  }
  return pages;
}

function resolveStaticPages(
  staticPages = staticPagesDefault,
  { cwd = process.cwd(), fsModule = fs, pathModule = path } = {},
) {
  return staticPages.filter((page) => {
    const normalized = normalizePathSegment(page);
    if (!normalized) return true;
    return fsModule.existsSync(pathModule.join(cwd, "content", `${normalized}.md`));
  });
}

function buildUrls({
  baseUrl,
  posts,
  categories,
  staticPages = staticPagesDefault,
}) {
  // Pagination archives are crawlable but intentionally excluded from the
  // sitemap: they are thin, duplicate listings and belong in the index only if
  // Google independently decides they are useful.
  return [
    ...staticPages.map((page) => toCanonicalUrl(baseUrl, page)),
    ...posts.map((post) => toCanonicalUrl(baseUrl, `posts/${post.slug}`)),
    ...categories.map((category) => toCanonicalUrl(baseUrl, `categories/${category}`)),
  ];
}

function buildSitemapXml(urls, lastmods = {}) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((url) => {
    const lastmod = lastmods[url];
    return `<url>
  <loc>${url}</loc>${lastmod ? `\n  <lastmod>${lastmod}</lastmod>` : ""}
</url>`;
  })
  .join("\n")}
</urlset>`;
}

function generateSitemap({
  cfg = config,
  cwd = process.cwd(),
  fsModule = fs,
  pathModule = path,
  outputPath = pathModule.join(__dirname, "../public/sitemap.xml"),
  staticPages = staticPagesDefault,
} = {}) {
  const baseUrl = cfg.site.base_url;
  const blogFolder = cfg.settings.blog_folder;

  const posts = getAllPosts(blogFolder, { cwd, fsModule, pathModule });
  const categories = getAllCategories(posts);
  const resolvedStaticPages = resolveStaticPages(staticPages, {
    cwd,
    fsModule,
    pathModule,
  });

  const urls = buildUrls({
    baseUrl,
    posts,
    categories,
    staticPages: resolvedStaticPages,
  });

  const lastmods = {};
  for (const post of posts) {
    // NetworkMonitorContent uses `last_verified` and `published_at`; older
    // imports used `lastmod` or `dateModified`. Prefer the explicit
    // modification field, then fall back to the verification/publication date.
    const lastmod = normalizeLastmod(
      post.frontmatter.lastmod ||
        post.frontmatter.dateModified ||
        post.frontmatter.last_verified ||
        post.frontmatter.published_at,
    );
    if (lastmod) {
      lastmods[toCanonicalUrl(baseUrl, `posts/${post.slug}`)] = lastmod;
    }
  }

  const sitemap = buildSitemapXml(urls, lastmods);
  fsModule.writeFileSync(outputPath, sitemap);

  const robotsPath = pathModule.join(cwd, "public", "robots.txt");
  if (fsModule.existsSync(robotsPath)) {
    const robots = fsModule.readFileSync(robotsPath, "utf8").replace(/^Sitemap:.*\r?\n?/gim, "").trimEnd();
    fsModule.writeFileSync(robotsPath, `${robots}\n\nSitemap: ${toCanonicalUrl(baseUrl).replace(/\/$/, "")}/sitemap.xml\n`);
  }

  console.log("sitemap.xml generated in /public");

  return {
    posts,
    categories,
    urls,
    sitemap,
    outputPath,
  };
}

if (require.main === module) {
  generateSitemap();
}

module.exports = {
  getAllPosts,
  getAllCategories,
  getPaginatedPages,
  resolveStaticPages,
  isValidPostSlug,
  toCategorySlug,
  toCanonicalUrl,
  buildUrls,
  buildSitemapXml,
  generateSitemap,
};
