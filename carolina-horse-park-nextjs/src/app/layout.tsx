import type { Metadata } from "next";
import { headers } from "next/headers";
import "../styles/index.css";
import { CmsProvider } from "./cms/CmsProvider";
import { loadSiteCms } from "./cms/load";
import { SiteChrome } from "./SiteChrome";

function isProductionHost(host: string | null) {
  return host === "carolinahorsepark.com" || host === "www.carolinahorsepark.com";
}

export async function generateMetadata(): Promise<Metadata> {
  const cms = await loadSiteCms();
  const host = (await headers()).get("host");
  const preview = !isProductionHost(host);
  const favicon = cms.siteSettings.faviconUrl || "/favicon.png";

  return {
    metadataBase: new URL("https://carolinahorsepark.com"),
    title: "Carolina Horse Park",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: favicon },
      ],
      apple: [{ url: favicon }],
    },
    robots: preview ? { index: false, follow: false } : undefined,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cms = await loadSiteCms();

  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <CmsProvider value={cms}>
          <SiteChrome>{children}</SiteChrome>
        </CmsProvider>
      </body>
    </html>
  );
}
