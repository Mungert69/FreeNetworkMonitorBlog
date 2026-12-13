import parseMDX from "@lib/utils/mdxParser";
import fs from "fs";
import matter from "./frontmatter";
import path from "path";
import he from "he";
import { normalizeCategories } from "./category-catalog.cjs";
import { sortByDate } from "./utils/post-order.cjs";
import { isPublishedPost, resolvePostSlug } from "./publication-policy.cjs";

// get list page data, ex: _index.md
export const getListPage = async (filePath) => {
  const pageData = fs.readFileSync(filePath, "utf-8");
  const pageDataParsed = matter(pageData);
  const notFoundPage = fs.readFileSync("content/404.md", "utf-8");
  const notFoundDataParsed = matter(notFoundPage);
  let frontmatter, content;

  if (pageDataParsed) {
    content = pageDataParsed.content;
    frontmatter = pageDataParsed.data;
  } else {
    content = notFoundDataParsed.content;
    frontmatter = notFoundDataParsed.data;
  }
  const mdxContent = await parseMDX(content);

  return {
    frontmatter,
    content,
    mdxContent,
  };
};

// get all single pages, ex: blog/post.md
export const getSinglePage = (folder) => {
  const filesPath = fs.readdirSync(folder);
  const sanitizeFiles = filesPath.filter((file) => file.endsWith(".md"));
  const filterSingleFiles = sanitizeFiles.filter((file) =>
    file.match(/^(?!_)/)
  );
  const singlePages = filterSingleFiles.map((filename) => {
    const slug = filename.replace(".md", "");
    const pageData = fs.readFileSync(path.join(folder, filename), "utf-8");
    const pageDataParsed = matter(pageData);
    const frontmatterString = JSON.stringify(pageDataParsed.data);
    const frontmatter = JSON.parse(frontmatterString);
    if (frontmatter.categories) frontmatter.categories = normalizeCategories(frontmatter.categories);

    // The content registry uses the canonical schema; the blog layout still
    // reads the older field names. Normalize at the boundary instead of
    // duplicating fields in every post.
    delete frontmatter.url;
    if (!frontmatter.date && frontmatter.published_at) {
      frontmatter.date = frontmatter.published_at;
    }
    if (!frontmatter.lastmod && frontmatter.last_verified) {
      frontmatter.lastmod = frontmatter.last_verified;
    }
    if (!frontmatter.testedWith && frontmatter.tested_with) {
      frontmatter.testedWith = frontmatter.tested_with;
    }
    if (frontmatter.draft === undefined && frontmatter.status) {
      frontmatter.draft = frontmatter.status !== "published";
    }
    if (Array.isArray(frontmatter.faq)) {
      frontmatter.questions = frontmatter.faq.map((item) => item.question);
      frontmatter.answers = frontmatter.faq.map((item) => item.answer);
    }
    if (Array.isArray(frontmatter.sources)) {
      frontmatter.sources = frontmatter.sources
        .map((source) => (typeof source === "string" ? source : source?.url))
        .filter(Boolean);
    }

    let content = pageDataParsed.content;
    // Escape '<' that is not followed by a letter, /, or ! (to avoid breaking MDX/JSX)
    content = content.replace(/<(?=[^a-zA-Z\/!])/g, "&lt;");
    const url = resolvePostSlug(slug, frontmatter);
    return { frontmatter: frontmatter, slug: url, content: content };
  });

  const publishedPages = singlePages.filter(isPublishedPost);

  return sortByDate(publishedPages);
};

// get a regular page data from many pages, ex: about.md
export const getRegularPage = async (slug) => {
  const publishedPages = getSinglePage("content");
  const pageData = publishedPages.filter((data) => data.slug === slug);
  const notFoundPage = fs.readFileSync("content/404.md", "utf-8");
  const notFoundDataParsed = matter(notFoundPage);

  let frontmatter, content;
  if (pageData[0]) {
    content = pageData[0].content;
    frontmatter = pageData[0].frontmatter;
  } else {
    content = notFoundDataParsed.content;
    frontmatter = notFoundDataParsed.data;
  }
  const mdxContent = await parseMDX(content);

  return {
    frontmatter,
    content,
    mdxContent,
  };
};
