import Layout from "@/components/Layout";
import Writing from "@/components/Writing";
import { getWriting } from "@/lib/writing";
import Link from "next/link";
import descriptions from "@/content/descriptions.json";

export default function Archive({
  posts,
}: {
  posts: ReturnType<typeof getWriting>;
}) {
  return (
    <Layout title="Writing" description={descriptions.blog}>
      <Link className="back" href="/">
        ← Diddigam Sai Praneeth
      </Link>
      <h1 className="mb-8">Writing</h1>
      <Writing posts={posts} />
    </Layout>
  );
}
export function getStaticProps() {
  return { props: { posts: getWriting() } };
}
