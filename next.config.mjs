/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      ...["/blog", "/lab", "/writing"].map((source) => ({
        source,
        destination: "/#writing",
        permanent: true,
      })),
      ...["blog", "lab"].flatMap((section) => [
        {
          source: `/${section}/:slug`,
          destination: "/writing/:slug",
          permanent: true,
        },
        {
          source: `/og/${section}/:slug.png`,
          destination: "/og/writing/:slug.png",
          permanent: true,
        },
      ]),
      {
        source: "/og/writing.png",
        destination: "/og/home.png",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
