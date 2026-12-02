import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";
import { useSeo } from "@/hooks/use-seo";

export function Projects() {
  useSeo({
    title: "Projects - Sign Your Clan, iPendoring Awards 2026",
    description:
      "Hands On Creatives projects: Sign Your Clan, the most awarded campaign at the iPendoring Awards 2026 (Pendoring Awards 2026) - SASL and cultural direction for Castle Milk Stout with Retroviral, and more.",
    path: "/projects",
  });
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="container-x pt-32 md:pt-40 pb-20">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.2em] text-accent">Projects</div>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-semibold tracking-tight leading-tight">
            Sign Your Clan and the work around it.
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-display tracking-tight text-muted-foreground max-w-3xl">
            Every big project gets its own story. Pick one.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={100 + i * 60}>
              <a
                href={`/projects/${project.slug}`}
                className="group block overflow-hidden rounded-[2rem] border border-border bg-card shadow-[var(--shadow-lift)] hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.hero.src}
                    alt={project.hero.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <div className="text-[10px] uppercase tracking-[0.25em] text-accent font-semibold">
                    {project.client}
                  </div>
                  <h2 className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-tight">
                    {project.name}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {project.tagline}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold group-hover:text-accent transition-colors">
                    View project
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
