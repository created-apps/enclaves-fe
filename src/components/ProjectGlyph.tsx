import Image from "next/image";
import type { Domain } from "@/lib/programme";

const projectImages: Record<string, { src: string; alt: string }> = {
  magniclean: {
    src: "/images/projects/magniclean-editorial.png",
    alt: "Magnetic beads being lifted from dyed water in a glass vessel",
  },
  farmsoap: {
    src: "/images/projects/farmsoap-editorial.png",
    alt: "Plant-based hand soap with molecular forms and a protective shield",
  },
  spellmotion: {
    src: "/images/projects/spellmotion-editorial.png",
    alt: "A webcam tracking a hand gesture into a glowing game portal",
  },
  soundcipher: {
    src: "/images/projects/soundcipher-editorial.png",
    alt: "Headphones and a speaker transforming sound into a spectrogram",
  },
  reflectiq: {
    src: "/images/projects/reflectiq-editorial.png",
    alt: "A backpack strap with a light sensor and glowing LED strip",
  },
  mindmusic: {
    src: "/images/projects/mindmusic-editorial.png",
    alt: "An EEG headband sending brainwave signals to a music system",
  },
  "mandi-mitra": {
    src: "/images/projects/mandi-mitra-editorial.png",
    alt: "A crop market decision device surrounded by produce and route lines",
  },
  tradewars: {
    src: "/images/projects/tradewars-editorial.png",
    alt: "An illustrated globe crossed by trade routes and economic controls",
  },
};

export function ProjectGlyph({ slug, domain, eager = false }: { slug: string; domain: Domain; eager?: boolean }) {
  const image = projectImages[slug];

  return (
    <div className={`project-visual project-visual--image tone-${domain}`}>
      <Image
        className="project-visual__image"
        src={image.src}
        alt={image.alt}
        fill
        loading={eager ? "eager" : "lazy"}
        sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw"
      />
      <span className="project-visual__shade" aria-hidden="true" />
    </div>
  );
}
