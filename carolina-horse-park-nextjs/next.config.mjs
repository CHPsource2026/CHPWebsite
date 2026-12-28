/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  trailingSlash: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "cms.carolinahorsepark.com" },
      { protocol: "https", hostname: "carolinahorsepark.com" },
    ],
  },
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
