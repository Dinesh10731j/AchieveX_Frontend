"use client";

import { usePathname } from "next/navigation";

import { HomeFooter } from "../home/HomeFooter";

const HEADER_ROUTES = new Set(["/", "/about", "/login", "/register"]);

export function ConditionalFooter() {
  const pathname = usePathname();

  if (!pathname || !HEADER_ROUTES.has(pathname)) {
    return null;
  }

  return <HomeFooter />;
}
