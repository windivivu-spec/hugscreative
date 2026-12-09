import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { agencyPath, guidesPath } from "@/data/search-content";
import "./studio.css";

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <div className="studio-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="studio-nav">
        <Link className="wordmark" href="/" aria-label="HUGs Creative home">
          <Image
            src="/hugs%20creative%20logo.png?v=3"
            alt="HUGs Creative"
            width={1322}
            height={490}
            unoptimized
          />
        </Link>
        <nav aria-label="Studio navigation">
          <Link href="/work">Work</Link>
          <Link href={agencyPath}>For agencies</Link>
          <Link href={guidesPath}>Insights</Link>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="studio-footer">
        <span>HUGs Creative · Da Nang, Vietnam</span>
        <Link href="/privacy">Privacy notice</Link>
      </footer>
    </div>
  );
}
