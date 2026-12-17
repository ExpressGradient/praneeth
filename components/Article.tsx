import Layout from "./Layout";
import Link from "next/link";
import { PostDate } from "./Writing";

export default function Article({
  post,
}: {
  post: {
    slug: string;
    title: string;
    date: string;
    description: string | null;
    content: string;
  };
}) {
  return (
    <Layout article={post} title={post.title} description={post.description}>
      <article className="reading">
        <Link href="/#writing" className="back">
          ← Writing
        </Link>
        <header>
          <h1>{post.title}</h1>
          <PostDate date={post.date} />
        </header>
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        <footer>
          <Link href="/#writing">← All writing</Link>
          <a href="mailto:hi@saipraneeth.in">Reply by email</a>
        </footer>
      </article>
    </Layout>
  );
}
