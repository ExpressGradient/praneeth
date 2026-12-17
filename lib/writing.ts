import { getBlogPosts } from "./blog";
import { getLabPosts } from "./lab";

export function getWriting() {
  return [
    ...getBlogPosts().map(({ slug, title, date }) => ({
      href: "/blog/" + slug,
      title,
      date,
    })),
    ...getLabPosts().map(({ slug, title, date }) => ({
      href: "/lab/" + slug,
      title,
      date,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));
}
