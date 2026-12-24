"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { externalProps, isExternal } from "@/lib/inline";

export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  // "page" on the page itself, "true" on pages under it (an article).
  const current =
    pathname === href
      ? "page"
      : href !== "/" && pathname.startsWith(`${href}/`)
        ? "true"
        : undefined;
  if (isExternal(href)) {
    return (
      <a href={href} {...externalProps(href)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} aria-current={current}>
      {children}
    </Link>
  );
}
