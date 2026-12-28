"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to?: string;
  href?: string;
  children?: ReactNode;
  replace?: boolean;
};

export function Link({ to, href, replace, children, onClick, ...props }: LinkProps) {
  const destination = to ?? href ?? "/";
  const isExternal = /^(https?:|mailto:|tel:)/i.test(destination);

  if (isExternal) {
    return (
      <a href={destination} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <NextLink href={destination} replace={replace} onClick={onClick} {...props}>
      {children}
    </NextLink>
  );
}

export function useLocation() {
  const pathname = usePathname() ?? "/";
  const search = typeof window === "undefined" ? "" : window.location.search;
  const hash = typeof window === "undefined" ? "" : window.location.hash;
  return { pathname, search, hash, key: pathname };
}

export function useNavigate() {
  const router = useRouter();
  return (to: string) => {
    router.push(to);
  };
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string>>() {
  const pathname = usePathname() ?? "/";
  const parts = pathname.split("/").filter(Boolean);
  const params: Record<string, string> = {};
  if (parts[0] === "events" && parts[1]) params.slug = parts[1];
  return params as T;
}

export function useSearchParams(): [URLSearchParams, (next: URLSearchParams) => void] {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const search = typeof window === "undefined" ? "" : window.location.search;
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);

  const setSearchParams = (next: URLSearchParams) => {
    const query = next.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return [params, setSearchParams];
}

export function isRouteErrorResponse(_error: unknown): _error is { status: number } {
  return false;
}

export function useRouteError() {
  return null;
}

export function handleNavClick(event: MouseEvent<HTMLAnchorElement>) {
  return event;
}
