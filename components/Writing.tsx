import Link from "next/link";
import type { getWriting } from "@/lib/writing";

const format = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
export function PostDate({ date }: { date: string }) {
  return <time dateTime={date}>{format.format(new Date(date))}</time>;
}
export default function Writing({
  posts,
}: {
  posts: ReturnType<typeof getWriting>;
}) {
  return (
    <ul>
      {posts.map(({ slug, title, date }) => (
        <li className="entry" key={slug}>
          <Link href={"/writing/" + encodeURIComponent(slug)}>{title}</Link>
          <PostDate date={date} />
        </li>
      ))}
    </ul>
  );
}
