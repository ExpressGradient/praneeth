import Article from "@/components/Article";
import { getBlogPost, getBlogPosts } from "@/lib/blog";
import type { GetStaticProps, GetStaticPaths } from "next";

export default Article;

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = getBlogPosts();
  const paths = posts.map((post) => ({
    params: { slug: post.slug },
  }));

  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  if (typeof params?.slug !== "string") return { notFound: true };
  const post = await getBlogPost(params.slug);

  if (!post) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      post,
    },
  };
};
