import { profile } from "@/data/profile";

const statusLines = [
  { key: "rol", value: "Full Stack Junior" },
  { key: "stack", value: "JS · Node · React · PHP · Python" },
  { key: "db", value: "MySQL · SQL" },
  { key: "ubicacion", value: profile.location },
  { key: "estado", value: "Disponible para nuevas oportunidades" },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-base-border bg-grid-fade pt-24"
    >
      {/* faint barcode texture, echoes the scanner work in Lola Jeans */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-40 opacity-[0.06] bg-barcode" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-14 px-6 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="reveal eyebrow mb-6 flex items-center gap-2 text-xs text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal animate-blink" aria-hidden="true" />
            disponible para trabajar
          </p>

          <h1 className="reveal font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink-primary sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>

          <p
            className="reveal mt-5 font-mono text-base text-signal sm:text-lg"
            style={{ animationDelay: "0.08s" }}
          >
            {profile.roles.join(" · ")}
          </p>

          <p
            className="reveal mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            style={{ animationDelay: "0.16s" }}
          >
            {profile.heroTagline}
          </p>

          <div
            className="reveal mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "0.24s" }}
          >
            <a
              href="#proyecto"
              className="rounded-full bg-signal px-6 py-3 font-mono text-sm font-medium text-base transition-transform hover:scale-[1.03] hover:bg-signal-bright"
            >
              Ver proyecto
            </a>
            <a
              href="#contacto"
              className="rounded-full border border-base-border px-6 py-3 font-mono text-sm text-ink-primary transition-colors hover:border-signal hover:text-signal"
            >
              Contactarme
            </a>
          </div>

          <div
            className="reveal mt-10 flex items-center gap-6 font-mono text-xs text-ink-faint"
            style={{ animationDelay: "0.3s" }}
          >
            {profile.social.github ? (
              <a href={profile.social.github} target="_blank" rel="noreferrer" className="hover:text-signal transition-colors">
                GitHub
              </a>
            ) : (
              <span className="cursor-not-allowed opacity-50" title="Enlace pendiente de configurar">
                GitHub
              </span>
            )}
            {profile.social.linkedin ? (
              <a href={profile.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-signal transition-colors">
                LinkedIn
              </a>
            ) : (
              <span className="cursor-not-allowed opacity-50" title="Enlace pendiente de configurar">
                LinkedIn
              </span>
            )}
            <a href={`mailto:${profile.email}`} className="hover:text-signal transition-colors">
              Email
            </a>
          </div>
        </div>

        {/* Signature element: a terminal-like status readout with an animated scanline,
            nodding to his real work with barcode scanners and inventory systems. */}
        <div
          className="reveal relative overflow-hidden rounded-2xl border border-base-border bg-base-surface/70 shadow-[0_0_60px_-25px_rgba(79,216,196,0.35)]"
          style={{ animationDelay: "0.2s" }}
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-signal/25 via-signal/5 to-transparent" />

          <div className="flex items-center gap-2 border-b border-base-border px-5 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-faint/50" />
            <span className="ml-3 font-mono text-xs text-ink-faint">sistema — estado.log</span>
          </div>

          <dl className="space-y-4 p-6 font-mono text-sm">
            {statusLines.map((line) => (
              <div key={line.key} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                <dt className="w-24 shrink-0 text-ink-faint">{line.key}</dt>
                <dd className="text-ink-primary">{line.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
