import type { Metadata } from "next";
// Global styles — same chain the Vite app used (fonts -> tailwind -> theme).
import "../styles/index.css";

export const metadata: Metadata = {
  title: "Carolina Horse Park Foundation",
  description:
    "Carolina Horse Park Foundation — equestrian events, facilities, and community programs.",
  metadataBase: new URL("https://carolinahorsepark.com"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: [{ url: "/favicon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
