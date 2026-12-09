import type { Metadata } from "next";
import "./globals.css";
import MotionAtmosphere from "@/components/ui/MotionAtmosphere";
import { searchRobots, siteUrl } from "@/lib/seo";
import SiteIdentity from "@/components/ui/SiteIdentity";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  robots: searchRobots(),
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <SiteIdentity />
        {children}
        <MotionAtmosphere />
      </body>
    </html>
  );
}
