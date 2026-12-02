import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";

const awardsPhotos = [
  { src: "/projects/awards-1.jpg", alt: "The Sign Your Clan team on stage with their trophies at the iPendoring Awards 2026" },
  { src: "/projects/awards-2.jpg", alt: "Holding the night's trophies in front of the iPendoring Awards backdrop" },
  { src: "/projects/awards-3.jpg", alt: "Celebrating with the trophies at the iPendoring Awards 2026" },
  { src: "/projects/awards-4.jpg", alt: "The team with certificates and trophies at the iPendoring Awards 2026" },
];

export function Projects() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="container-x pt-32 md:pt-40 pb-20">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.2em] text-accent">Projects</div>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
            Sign Your Clan
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-display tracking-tight text-muted-foreground">
            The Most Awarded Campaign at the iPendoring Awards 2026.
          </p>
          <p className="mt-3 text-sm uppercase tracking-[0.18em] text-accent font-semibold">
            10 Awards. 2 Golds. 4 Silvers. 1 Craft Gold. 3 Craft Certificates.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <dl className="mt-10 grid sm:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border max-w-3xl">
            {[
              { k: "Brand", v: "Castle Milk Stout" },
              { k: "Agency", v: "Retroviral" },
              { k: "SASL & Cultural Lead", v: "Hands On Creatives" },
            ].map((s) => (
              <div key={s.k} className="bg-card p-5">
                <dt className="text-[10px] uppercase tracking-[0.22em] text-accent">{s.k}</dt>
                <dd className="mt-2 text-base font-medium tracking-tight">{s.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-12 relative overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-lift)] bg-foreground">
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

        <Reveal delay={200}>
          <div className="mt-16 max-w-3xl">
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
              Out of 400 entries across 69 categories, one campaign stood above them all.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Sign Your Clan — created by Retroviral for Castle Milk Stout — took home 10 awards across Film, Design, Digital and Live Communications, making it the most awarded campaign of the entire night at the iPendoring Awards 2026.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Hands On Creatives was the SASL expert behind it.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              We led the South African Sign Language and cultural direction — creating the first-ever SASL signs for African clan names, ensuring authentic Deaf representation, and turning heritage into a language everyone could sign, feel and celebrate.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              We didn't just translate a campaign. We gave a nation a new way to say who they are.
            </p>
            <p className="mt-8 font-display text-xl md:text-2xl tracking-tight">
              From clan names to hand signs. From culture to craft. From South Africa to the stage.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://signyourmclan.co.za"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-4 text-sm font-semibold tracking-wide hover:scale-[1.03] hover:shadow-[var(--shadow-lift)] active:scale-[0.98] transition-all"
              >
                Explore Sign Your Clan
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="https://www.bizcommunity.com/article/castle-milk-stout-backs-first-sasl-signs-for-african-clan-names-297917a"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-foreground px-7 py-4 text-sm font-semibold tracking-wide hover:bg-foreground hover:text-background active:scale-[0.98] transition-all"
              >
                Read the Story
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-20">
            <div className="flex items-end justify-between gap-6 flex-wrap">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-accent">Gallery</div>
                <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-tight">
                  Awards night, iPendoring 2026.
                </h2>
              </div>
              <a href="/gallery" className="group inline-flex items-center gap-2 text-sm font-semibold hover:text-accent transition-colors">
                View full gallery
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {awardsPhotos.map((p) => (
                <a key={p.src} href="/gallery" className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-border">
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
