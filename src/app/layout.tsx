import type { Metadata } from "next";
import { ConditionalHomeNavbar } from "@/components/layout/ConditionalHomeNavbar";
import { ConditionalFooter } from "@/components/layout/ConditionalFooter";
import { Providers } from "@/app/providers";

import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "AchieveX",
  description: "Goal and manifestation tracking for ambitious teams",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="min-h-screen bg-background text-text antialiased">
        <Providers>
          <ConditionalHomeNavbar />
          {children}
          <ConditionalFooter />
        </Providers>
      </body>
    </html>
  );
}
