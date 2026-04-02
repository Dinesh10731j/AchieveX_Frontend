"use client";

import { usePathname } from "next/navigation";

import { HomeNavbar } from "@/components/home/HomeNavbar";

const HEADER_ROUTES = new Set(["/", "/about", "/login", "/register"]);

export function ConditionalHomeNavbar() {
  const pathname = usePathname();

  if (!pathname || !HEADER_ROUTES.has(pathname)) {
    return null;
  }

  return <HomeNavbar />;
}
