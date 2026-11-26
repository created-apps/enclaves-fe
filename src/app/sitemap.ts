import type { MetadataRoute } from "next";
import { projects } from "@/lib/programme";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://enclaves.create-ed.in";
  return [{ url: base, priority: 1 }, ...projects.map((project) => ({ url: `${base}/enclave-projects/${project.slug}`, priority: 0.8 }))];
}
