import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host")?.split(":")[0] ?? "";
  const production = host === "carolinahorsepark.com" || host === "www.carolinahorsepark.com";

  if (!production) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://carolinahorsepark.com/sitemap.xml",
  };
}
