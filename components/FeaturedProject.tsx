import { projects } from "@/data/projects";

export default function FeaturedProject() {
  const project = projects.find((p) => p.featured) ?? projects[0];
  if (!project) return null;

  return (
    <section id="proyecto" className="border-b border-base-border py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="reveal">
          <p className="eyebrow text-xs text-signal">{"// proyecto-destacado"}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink-primary sm:text-4xl">
            Lo que he construido
          </h2>
        </div>

        <div className="reveal mt-12 overflow-hidden rounded-2xl border border-base-border bg-base-surface/60" style={{ animationDelay: "0.1s" }}>
          {/* Image slot — reserved for real screenshots of the running system */}
          <div className="relative flex aspect-[16/8] w-full items-center justify-center border-b border-base-border bg-base-elevated">
            <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-barcode" aria-hidden="true" />
            <div className="relative flex flex-col items-center gap-2 text-center">
              <span className="font-mono text-xs text-ink-faint">[ captura principal pendiente ]</span>
              <span className="font-mono text-[11px] text-ink-faint/70">
                data/projects.ts → image
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-[0.6fr_0.4fr]">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold text-ink-primary sm:text-3xl">
                  {project.name}
                </h3>
                <span className="font-mono text-xs text-ink-faint">{project.period}</span>
              </div>

              <p className="mt-3 text-ink-muted">{project.tagline}</p>
              <p className="mt-4 leading-relaxed text-ink-muted">{project.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-signal/30 px-3 py-1 font-mono text-xs text-signal"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-signal px-5 py-2.5 font-mono text-sm text-base"
                  >
                    Ver en GitHub
                  </a>
                ) : (
                  <span
                    className="cursor-not-allowed rounded-full border border-base-border px-5 py-2.5 font-mono text-sm text-ink-faint"
                    title="Enlace de GitHub pendiente de activar"
                  >
                    GitHub (próximamente)
                  </span>
                )}
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-signal/40 px-5 py-2.5 font-mono text-sm text-signal"
                  >
                    Ver demo
                  </a>
                ) : (
                  <span
                    className="cursor-not-allowed rounded-full border border-base-border px-5 py-2.5 font-mono text-sm text-ink-faint"
                    title="Demo pendiente de activar"
                  >
                    Demo (próximamente)
                  </span>
                )}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                características
              </p>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal/70" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Screenshot strip slot — reserved for future gallery */}
          {project.screenshots.length === 0 && (
            <div className="border-t border-base-border px-6 py-6 sm:px-10">
              <p className="font-mono text-[11px] text-ink-faint">
                [ galería de capturas de pantalla — agregar rutas en data/projects.ts → screenshots ]
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
