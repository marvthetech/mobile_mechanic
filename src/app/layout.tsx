import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { business } from "@/server/business";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: business.name, template: "%s | Raleigh Mobile Auto Repair" },
  description: "Mobile brake service, tune-ups, basic engine repair, and pre-purchase inspections with Marvin Little in Raleigh, NC.",
  icons: { icon: "/brand-mark.svg" }
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>
    <a href="#main" className="skip">Skip to content</a>
    <header className="border-b border-white/15"><div className="wrap mast">
      <Link href="/" className="wordmark"><Image src="/brand-mark.svg" width={36} height={41} alt="" />
        <span><strong>Marvin Little</strong><small>Mobile Auto Repair</small></span>
      </Link>
      <nav aria-label="Main navigation"><Link href="/#services">Services</Link><Link href="/#contact">Contact</Link></nav>
    </div></header>
    {children}
    <footer className="wrap" id="contact"><div><strong>{business.owner}</strong><p>{business.area}</p></div>
      <address><a href={"tel:" + business.phone.replace(/[^+0-9]/g, "")}>{business.phone}</a>
      <a href={"mailto:" + business.email}>{business.email}</a></address>
    </footer>
  </body></html>;
}
