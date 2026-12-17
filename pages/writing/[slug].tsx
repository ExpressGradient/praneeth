import Article from "@/components/Article";
import { getArticle, getSlugs } from "@/lib/writing";
import type { GetStaticProps, GetStaticPaths } from "next";

export default Article;

export const getStaticPaths: GetStaticPaths = () => ({
  paths: getSlugs().map((slug) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => {
  if (typeof params?.slug !== "string") return { notFound: true };
  return { props: { post: getArticle(params.slug) } };
};
