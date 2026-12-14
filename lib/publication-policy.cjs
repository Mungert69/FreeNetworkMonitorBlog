// Presentation-only policy: retain original database/imported content, but never
// publish template slugs. Do not filter titles/categories mentioning testing.
const placeholderSlugPattern = /^(?:default\d*|\d+)$/i;

function isValidPostSlug(slug) {
  return Boolean(slug) && !placeholderSlugPattern.test(String(slug));
}

function resolvePostSlug(slug, frontmatter = {}) {
  // Prefer the explicit slug. Content moved to NetworkMonitorContent uses a
  // full canonical URL in `url`, so stripping every slash would turn
  // `https://blog.example/posts/name/` into a broken path.
  if (frontmatter.slug) {
    return String(frontmatter.slug).replace(/^\/+|\/+$/g, "");
  }
  if (!frontmatter.url) return slug;

  const value = String(frontmatter.url).trim();
  try {
    const parsed = new URL(value);
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length) return parts[parts.length - 1];
  } catch {
    // Not an absolute URL; treat it as a path or a bare slug.
  }
  const parts = value.split("/").filter(Boolean);
  return parts.length ? parts[parts.length - 1] : slug;
}

function isPublishedPost({ slug, frontmatter = {} } = {}) {
  return !frontmatter.draft && frontmatter.layout !== "404" &&
    isValidPostSlug(resolvePostSlug(slug, frontmatter));
}

module.exports = { isValidPostSlug, resolvePostSlug, isPublishedPost };
