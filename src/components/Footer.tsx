import Image from "next/image";
import Link from "next/link";
import { BrochureGate } from "./BrochureGate";
import { siteConfig } from "@/lib/programme";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="CreatED Enclaves home"><Image src="/images/created-logo-on-dark.png" alt="CreatED" width={160} height={66} /></Link>
          <p>Keep exploring.<br />Keep building.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/#programme">Programme</Link><Link href="/#projects">Projects</Link><Link href="/#cohorts">Cohorts</Link><Link href="/#faq">FAQ</Link>
        </div>
        <div>
          <h2>Contact</h2>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a>
          <BrochureGate className="footer-link" url={siteConfig.brochureUrl}>Download brochure</BrochureGate>
        </div>
        <div className="footer-cta">
          <p>Applications close</p><strong>10 May 2027</strong>
          <a className="button" href={siteConfig.applyUrl} target="_blank" rel="noreferrer">Apply now</a>
        </div>
      </div>
      <div className="shell footer-bottom"><span>© 2027 CreatED</span><span>Online · Kit included · Grades 7–11</span></div>
    </footer>
  );
}
