import { certifications, languages } from "@/data/education";

export default function Languages() {
  return (
    <section id="certificaciones" className="border-b border-base-border py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow text-xs text-signal">{"// certificaciones"}</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink-primary sm:text-3xl">
              Certificaciones
            </h2>
            <div className="mt-6 space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center justify-between rounded-xl border border-base-border bg-base-surface/50 px-5 py-4"
                >
                  <div>
                    <p className="font-medium text-ink-primary">{cert.title}</p>
                    <p className="text-sm text-ink-muted">{cert.institution}</p>
                  </div>
                  <span className="rounded-full border border-signal/30 px-3 py-1 font-mono text-[11px] text-signal">
                    {cert.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal" style={{ animationDelay: "0.1s" }}>
            <p className="eyebrow text-xs text-signal">{"// idiomas"}</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink-primary sm:text-3xl">
              Idiomas
            </h2>
            <div className="mt-6 space-y-3">
              {languages.map((lang) => (
                <div
                  key={lang.id}
                  className="flex items-center justify-between rounded-xl border border-base-border bg-base-surface/50 px-5 py-4"
                >
                  <p className="font-medium text-ink-primary">{lang.language}</p>
                  <span className="rounded-full border border-base-border px-3 py-1 font-mono text-[11px] text-ink-muted">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
