"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BrochureGate } from "./BrochureGate";
import { siteConfig } from "@/lib/programme";

const nav = [
  { href: "/#programme", label: "Programme" },
  { href: "/#projects", label: "Projects" },
  { href: "/#cohorts", label: "Cohorts" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="CreatED Enclaves home">
          <Image src="/images/created-logo.png" alt="CreatED" width={145} height={60} priority />
          <span>ENCLAVES</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <BrochureGate className="text-action" url={siteConfig.brochureUrl}>Brochure</BrochureGate>
          <a className="button button--small" href={siteConfig.applyUrl} target="_blank" rel="noreferrer">Apply now</a>
        </div>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
          <span /><span /><span /><span className="sr-only">Menu</span>
        </button>
      </div>
      {open ? (
        <div className="mobile-panel" id="mobile-navigation">
          <nav aria-label="Mobile navigation">
            {nav.map((item) => <a href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
          </nav>
          <BrochureGate className="button button--outline" url={siteConfig.brochureUrl}>Download brochure</BrochureGate>
          <a className="button" href={siteConfig.applyUrl} target="_blank" rel="noreferrer">Apply now</a>
        </div>
      ) : null}
    </header>
  );
}
