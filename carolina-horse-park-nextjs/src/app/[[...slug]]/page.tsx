import type { Metadata } from "next";
import { headers } from "next/headers";
import NotFound from "../not-found";
import { RouteView } from "../RouteView";
import { isKnownPath, pathFromSlug } from "../routeMatch";
import {
  SHARE_IMAGE,
  canonicalUrl,
  jsonLdForPath,
  resolvePageSeo,
} from "../seo";

type PageProps = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ filter?: string | string[] }>;
};

function isProductionHost(host: string | null) {
  return host === "carolinahorsepark.com" || host === "www.carolinahorsepark.com";
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const path = pathFromSlug((await params).slug);
  if (!isKnownPath(path)) {
    return { title: "Page not found | Carolina Horse Park", robots: { index: false, follow: false } };
  }

  const page = resolvePageSeo(path);
  const url = canonicalUrl(path);
  const host = (await headers()).get("host");
  const preview = !isProductionHost(host);

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    robots: page.noindex || preview ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      images: [SHARE_IMAGE],
      type: "website",
      siteName: "Carolina Horse Park",
    },
    twitter: {
      card: "summary_large_image",
      images: [SHARE_IMAGE],
    },
  };
}

export default async function CatchAllPage({ params, searchParams }: PageProps) {
  const path = pathFromSlug((await params).slug);
  if (!isKnownPath(path)) return <NotFound />;

  const query = await searchParams;
  const filter = typeof query.filter === "string" ? query.filter : undefined;
  const jsonLd = jsonLdForPath(path);

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      <RouteView path={path} filter={filter} />
    </>
  );
}
