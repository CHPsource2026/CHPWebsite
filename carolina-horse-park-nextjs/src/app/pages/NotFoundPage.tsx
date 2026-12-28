"use client";

import { ArrowLeft, CalendarDays, SearchX } from "lucide-react";
import { Link, isRouteErrorResponse, useRouteError } from "../compat/navigation";

const colors = {
  green: "#173C2B",
  dark: "#1A2B1F",
  gold: "#C9A84C",
  cream: "#F8F5ED",
  muted: "#657168",
};

function ActionLinks({ reload = false }: { reload?: boolean }) {
  const primaryClass =
    "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5";

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
      {reload ? (
        <a
          href="/"
          className={primaryClass}
          style={{ background: colors.gold, color: colors.dark }}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Return home
        </a>
      ) : (
        <Link
          to="/"
          className={primaryClass}
          style={{ background: colors.gold, color: colors.dark }}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Return home
        </Link>
      )}
      <a
        href="/events"
        className={primaryClass}
        style={{ border: `1px solid ${colors.green}`, color: colors.green }}
      >
        <CalendarDays size={17} aria-hidden="true" />
        View events
      </a>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <main
      className="flex min-h-[68vh] items-center justify-center px-6 py-24 text-center"
      style={{ background: colors.cream }}
    >
      <div className="mx-auto max-w-2xl">
        <SearchX
          className="mx-auto mb-7"
          size={44}
          strokeWidth={1.5}
          color={colors.gold}
          aria-hidden="true"
        />
        <p
          className="mb-4 text-xs font-semibold uppercase tracking-[0.26em]"
          style={{ color: colors.green }}
        >
          Error 404
        </p>
        <h1
          className="mb-5 text-4xl font-semibold tracking-tight sm:text-5xl"
          style={{ color: colors.dark }}
        >
          This page could not be found
        </h1>
        <p className="mx-auto mb-9 max-w-xl text-base leading-7" style={{ color: colors.muted }}>
          The page may have moved, or the address may be incorrect. Return to the homepage or
          explore upcoming events at Carolina Horse Park.
        </p>
        <ActionLinks />
      </div>
    </main>
  );
}

export function RouteErrorBoundary() {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ background: colors.cream, fontFamily: "'Outfit', sans-serif" }}
    >
      <header className="px-6 py-6 sm:px-10">
        <a
          href="/"
          className="text-sm font-semibold uppercase tracking-[0.18em]"
          style={{ color: colors.green }}
        >
          Carolina Horse Park
        </a>
      </header>
      <main className="flex flex-1 items-center justify-center px-6 py-16 text-center">
        <div className="max-w-2xl">
          <SearchX
            className="mx-auto mb-7"
            size={44}
            strokeWidth={1.5}
            color={colors.gold}
            aria-hidden="true"
          />
          <p
            className="mb-4 text-xs font-semibold uppercase tracking-[0.26em]"
            style={{ color: colors.green }}
          >
            {isNotFound ? "Error 404" : "Something went wrong"}
          </p>
          <h1
            className="mb-5 text-4xl font-semibold tracking-tight sm:text-5xl"
            style={{ color: colors.dark }}
          >
            {isNotFound ? "This page could not be found" : "We could not load this page"}
          </h1>
          <p className="mx-auto mb-9 max-w-xl text-base leading-7" style={{ color: colors.muted }}>
            {isNotFound
              ? "The page may have moved, or the address may be incorrect."
              : "Please return to the homepage and try again. If the problem continues, contact the Carolina Horse Park team."}
          </p>
          <ActionLinks reload />
        </div>
      </main>
    </div>
  );
}
