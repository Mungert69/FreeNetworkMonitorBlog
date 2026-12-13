import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const contentDir = path.resolve(
  process.env.CONTENT_DIR || path.join(root, "..", "NetworkMonitorContent"),
);

const postsSource = path.join(contentDir, "content", "blog", "posts");
const postsTarget = path.join(root, "content", "posts");
const blogpicsSource = path.join(contentDir, "content", "media", "blog", "blogpics");
const blogpicsTarget = path.join(root, "public", "blogpics");

async function replaceDirectory(source, target, { preserve = [] } = {}) {
  await mkdir(target, { recursive: true });
  const existing = await readdir(target).catch(() => []);
  for (const entry of existing) {
    if (preserve.includes(entry)) continue;
    await rm(path.join(target, entry), { recursive: true, force: true });
  }
  await cp(source, target, { recursive: true, force: true });
}

await replaceDirectory(postsSource, postsTarget, { preserve: ["_index.md"] });
await replaceDirectory(blogpicsSource, blogpicsTarget);

console.log(`Synced blog content from ${contentDir}`);
