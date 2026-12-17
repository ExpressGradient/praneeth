import Head from "next/head";
import descriptions from "../content/descriptions.json";

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string | null;
}

export default function Layout({
  children,
  title = "Sai Praneeth",
  description,
}: LayoutProps) {
  const metaDescription = description?.trim() || descriptions.default;
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={metaDescription} />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Sai Praneeth" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="theme-color" content="#f5ebd4" />
      </Head>
      <main>{children}</main>
    </>
  );
}
