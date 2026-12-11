"use client";

import dynamic from "next/dynamic";

// The site is a client-rendered React Router application. We mount it through a
// Next.js optional catch-all route so every path is served by the SPA, while
// Next.js provides the build/standalone output and server runtime.
//
// ssr:false is required because the router uses createBrowserRouter (needs the
// DOM) and the existing pages fetch live data from WordPress GraphQL at runtime
// in the browser — exactly the "CMS = source of truth, no redeploy" behavior.
const App = dynamic(() => import("../App"), { ssr: false });

export default function CatchAllPage() {
  return <App />;
}
