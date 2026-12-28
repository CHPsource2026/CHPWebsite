import type { Metadata } from "next";
import { NotFoundPage } from "./pages/NotFoundPage";

export const metadata: Metadata = {
  title: "Page not found | Carolina Horse Park",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundPage />;
}
