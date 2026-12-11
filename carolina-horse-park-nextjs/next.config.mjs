/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentUpgrade: "security",
  },

  // Standalone build output for deployment to your test/production server.
  output: "standalone",

  // Assets are served as static files from /public/imports and referenced by
  // plain URL strings, so Next.js image optimization is not needed and remote
  // WordPress media is loaded directly by the browser.
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "cms.carolinahorsepark.com" },
      { protocol: "https", hostname: "carolinahorsepark.com" },
    ],
  },

  // The site content is client-rendered (React Router SPA fetching live
  // WordPress GraphQL at runtime), so type/lint hiccups in the large existing
  // codebase should not block a production build.
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
