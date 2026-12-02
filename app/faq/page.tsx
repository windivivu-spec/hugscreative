import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FAQ from "@/components/sections/FAQ";
import GlassButton from "@/components/ui/GlassButton";
import { Arrow } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Common Questions | HUGs Creative",
  description:
    "Find out what to share in your brief, how we scope projects, and where we cover events.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return (
    <main className="faq-page" id="main">
      <header className="detail-toolbar faq-toolbar">
        <Link className="wordmark" href="/" aria-label="HUGs Creative home">
          <Image
            src="/hugs%20creative%20logo.png?v=3"
            alt="HUGs Creative"
            width={1322}
            height={490}
            unoptimized
          />
        </Link>
        <Link className="text-link" href="/">
          <Arrow direction="left" /> Back to home
        </Link>
      </header>
      <FAQ standalone />
      <div className="faq-page-contact">
        <GlassButton href="/#contact" primary>
          Start a project
        </GlassButton>
      </div>
    </main>
  );
}
