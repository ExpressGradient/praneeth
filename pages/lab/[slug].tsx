import Article from "@/components/Article";
import { getLabPost, getLabPosts } from "@/lib/lab";
import type { GetStaticProps, GetStaticPaths } from "next";

export default Article;

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = getLabPosts();
  const paths = posts.map((post) => ({
    params: { slug: post.slug },
  }));

  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  if (typeof params?.slug !== "string") return { notFound: true };
  const post = await getLabPost(params.slug);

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
