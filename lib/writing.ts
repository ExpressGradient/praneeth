import fs from "node:fs";
import path from "node:path";
import Markdoc from "@markdoc/markdoc";
import { readMarkdown } from "./markdown";

const directory = path.join(process.cwd(), "content", "writing");

export function getSlugs() {
  if (!fs.existsSync(directory)) return [];
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.slice(0, -3));
}

function readPost(slug: string) {
  const { data, content, description } = readMarkdown(
    path.join(directory, slug + ".md"),
  );
  const { title, date } = data as { title: string; date: string };
  return { slug, title, date, description, content };
}

export function getWriting() {
  return getSlugs()
    .map((slug) => {
      const { title, date, description } = readPost(slug);
      return { slug, title, date, description };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(slug: string) {
  const post = readPost(slug);
  const tree = Markdoc.transform(Markdoc.parse(post.content));
  return { ...post, content: Markdoc.renderers.html(tree) };
}
