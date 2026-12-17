import { useRouter } from "next/router";
import Head from "next/head";
import descriptions from "../content/descriptions.json";

interface LayoutProps {
  article?: { slug: string; date: string };
  children: React.ReactNode;
  title?: string;
  description?: string | null;
}

export default function Layout({
  article,
  children,
  title = "Sai Praneeth",
  description,
}: LayoutProps) {
  const metaDescription = description?.trim() || descriptions.default;
  const { pathname } = useRouter();
  const origin = "https://www.saipraneeth.in";
  const path = article
    ? pathname.replace("[slug]", encodeURIComponent(article.slug))
    : pathname === "/lab"
      ? "/blog"
      : pathname;
  const url = origin + path;
  const image =
    origin +
    "/og/" +
    (article ? path.slice(1) : path === "/blog" ? "writing" : "home") +
    ".png";
  const alt = article
    ? title + " by Diddigam Sai Praneeth"
    : path === "/blog"
      ? "Writing by Sai Praneeth"
      : "Diddigam Sai Praneeth, friendly systems unc.";
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={metaDescription} />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={metaDescription} />
        {pathname !== "/404" && <link rel="canonical" href={url} />}
        <meta property="og:url" content={url} />
        <meta property="og:type" content={article ? "article" : "website"} />
        {article && (
          <meta
            property="article:published_time"
            content={new Date(article.date).toISOString()}
          />
        )}
        <meta property="og:image" content={image} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={alt} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:image:alt" content={alt} />
        <meta property="og:site_name" content="Sai Praneeth" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="theme-color" content="#f5ebd4" />
      </Head>
      <main>{children}</main>
    </>
  );
}
