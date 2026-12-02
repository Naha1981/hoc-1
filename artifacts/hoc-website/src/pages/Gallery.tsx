import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { useSeo } from "@/hooks/use-seo";

const awards = [
  { src: "/projects/awards-1.jpg", alt: "The Sign Your Clan team on stage with their trophies at the iPendoring Awards 2026" },
  { src: "/projects/awards-2.jpg", alt: "Holding the night's trophies in front of the iPendoring Awards backdrop" },
  { src: "/projects/awards-3.jpg", alt: "Celebrating with the trophies at the iPendoring Awards 2026" },
  { src: "/projects/awards-4.jpg", alt: "The team with certificates and trophies at the iPendoring Awards 2026" },
];

const behindTheScenes = Array.from({ length: 12 }, (_, i) => ({
  src: `/projects/bts-${i + 1}.jpg`,
  alt: `Behind the scenes on the Sign Your Clan campaign, photo ${i + 1}`,
}));

function Grid({ photos }: { photos: { src: string; alt: string }[] }) {
  return (
    <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {photos.map((p) => (
        <div key={p.src} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-border">
          <img
            src={p.src}
            alt={p.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ))}
    </div>
  );
}

export function Gallery() {
  useSeo({
    title: "Gallery - Sign Your Clan at the iPendoring Awards 2026",
    description:
      "Photos and film from Sign Your Clan: awards night at the iPendoring Awards 2026 and behind the scenes on the Castle Milk Stout campaign with Retroviral and Hands On Creatives.",
    path: "/gallery",
  });
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="container-x pt-32 md:pt-40 pb-20">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.2em] text-accent">Gallery</div>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
            Sign Your Clan, in pictures.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Awards night at the iPendoring Awards 2026, and behind the scenes on the campaign with Castle Milk Stout and Retroviral.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-14 relative overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-lift)] bg-foreground">
            <video
              src="/projects/sign-your-clan-campaign.mp4"
              controls
              playsInline
              preload="metadata"
              className="w-full aspect-video"
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Sign Your Clan - campaign film
          </p>
        </Reveal>

        <Reveal delay={180}>
          <div className="mt-16">
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">Awards night</h2>
            <Grid photos={awards} />
          </div>
        </Reveal>

        <Reveal delay={220}>
          <div className="mt-16">
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">Behind the scenes</h2>
            <Grid photos={behindTheScenes} />
          </div>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-16 flex justify-center">
            <a href="/projects" className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-4 text-sm font-semibold tracking-wide hover:scale-[1.03] hover:shadow-[var(--shadow-lift)] active:scale-[0.98] transition-all">
              Back to the project
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
