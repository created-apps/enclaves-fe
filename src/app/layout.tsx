import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollAnimations } from "@/components/ScrollAnimations";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://enclaves.create-ed.in"),
  title: { default: "CreatED Enclaves 2027", template: "%s | CreatED Enclaves" },
  description: "Eight ambitious hands-on projects. Four domains. One focused online week for students in Grades 7–11.",
  openGraph: {
    title: "CreatED Enclaves 2027",
    description: "Explore. Build. Showcase.",
    images: [{ url: "/images/enclaves-hero-editorial.png", width: 1672, height: 941 }],
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f6f3e8" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollAnimations />
      </body>
    </html>
  );
}
