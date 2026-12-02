import { useParams } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { NotFound } from "@/pages/NotFound";
import { getProject } from "@/data/projects";
import { useSeo } from "@/hooks/use-seo";

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProject(slug) : undefined;

  useSeo({
    title: project ? `${project.name} - ${project.tagline}` : "Project",
    description: project
      ? `${project.name} - the most awarded campaign at the iPendoring Awards 2026 (Pendoring Awards 2026): 10 awards for ${project.agency} and ${project.client}, with Hands On Creatives as SASL & Cultural Lead. The first-ever SASL signs for African clan names.`
      : "Hands On Creatives project.",
    path: `/projects/${project?.slug ?? ""}`,
    jsonLd: project
      ? {
          "@context": "https://schema.org",
          "@graph": [
          {
          "@type": "CreativeWork",
          name: project.name,
          url: `https://www.handsoncreatives.co.za/projects/${project.slug}`,
          about: "South African Sign Language (SASL) and cultural direction",
          client: { "@type": "Brand", name: project.client },
          creator: [
            { "@type": "Organization", name: "Hands On Creatives", url: "https://www.handsoncreatives.co.za", founder: { "@type": "Person", name: "Mmatlou Moloto" } },
            { "@type": "Organization", name: project.agency },
          ],
          award: "Most Awarded Campaign, iPendoring Awards 2026 - 10 awards",
          },
          {
            "@type": "FAQPage",
            mainEntity: project.qa.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          },
          ...(project.video
            ? [{
                "@type": "VideoObject",
                name: project.video.caption,
                description: `${project.name} campaign film - ${project.client} by ${project.agency}, SASL & Cultural Lead Hands On Creatives. iPendoring Awards 2026.`,
                contentUrl: `https://www.handsoncreatives.co.za${project.video.src}`,
                uploadDate: "2026-11-26",
              }]
            : []),
          ],
        }
      : undefined,
  });

  if (!project) return <NotFound />;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="container-x pt-32 md:pt-40 pb-20">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.2em] text-accent">Projects</div>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
            {project.name}
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-display tracking-tight text-muted-foreground">
            {project.tagline}
          </p>
          {project.awardLine && (
            <p className="mt-3 text-sm uppercase tracking-[0.18em] text-accent font-semibold">
              {project.awardLine}
            </p>
          )}
        </Reveal>

        <Reveal delay={100}>
          <dl className="mt-10 grid sm:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border max-w-3xl">
            {[
              { k: "Brand", v: project.client },
              { k: "Agency", v: project.agency },
              { k: "SASL & Cultural Lead", v: project.role },
            ].map((s) => (
              <div key={s.k} className="bg-card p-5">
                <dt className="text-[10px] uppercase tracking-[0.22em] text-accent">{s.k}</dt>
                <dd className="mt-2 text-base font-medium tracking-tight">{s.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {project.video && (
          <Reveal delay={150}>
            <div className="mt-12 relative overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-lift)] bg-foreground">
              <video
                src={project.video.src}
                controls
                playsInline
                preload="metadata"
                className="w-full aspect-video"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">
              {project.video.caption}
            </p>
          </Reveal>
        )}

        <Reveal delay={200}>
          <div className="mt-16 max-w-3xl">
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
              {project.storyHeading}
            </h2>
            {project.story.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-6 text-lg text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
            {project.storyKicker && (
              <p className="mt-8 font-display text-xl md:text-2xl tracking-tight">
                {project.storyKicker}
              </p>
            )}
            <div className="mt-10 flex flex-wrap gap-4">
              {project.links.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    i === 0
                      ? "group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-4 text-sm font-semibold tracking-wide hover:scale-[1.03] hover:shadow-[var(--shadow-lift)] active:scale-[0.98] transition-all"
                      : "group inline-flex items-center gap-2 rounded-full border border-foreground px-7 py-4 text-sm font-semibold tracking-wide hover:bg-foreground hover:text-background active:scale-[0.98] transition-all"
                  }
                >
                  {link.label}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={225}>
          <div className="mt-16 max-w-3xl">
            <div className="text-xs uppercase tracking-[0.2em] text-accent">Case study Q&amp;A</div>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-tight">
              {project.name}, in short.
            </h2>
            <dl className="mt-8 space-y-6">
              {project.qa.map((item) => (
                <div key={item.q} className="rounded-2xl border border-border bg-card p-6">
                  <dt className="text-base font-semibold tracking-tight">{item.q}</dt>
                  <dd className="mt-2 text-muted-foreground leading-relaxed">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {project.gallery.length > 0 && (
          <Reveal delay={250}>
            <div className="mt-20">
              <div className="flex items-end justify-between gap-6 flex-wrap">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-accent">Gallery</div>
                  <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-tight">
                    {project.galleryTitle}
                  </h2>
                </div>
                <a href="/gallery" className="group inline-flex items-center gap-2 text-sm font-semibold hover:text-accent transition-colors min-h-[44px]">
                  View full gallery
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                {project.gallery.map((p) => (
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
        )}

        <Reveal delay={300}>
          <a href="/projects" className="mt-16 inline-flex items-center gap-2 text-sm font-semibold hover:text-accent transition-colors min-h-[44px]">
            <span aria-hidden>←</span> All projects
          </a>
        </Reveal>
      </div>
    </div>
  );
}
