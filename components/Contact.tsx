import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contacto" className="py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="reveal rounded-2xl border border-base-border bg-base-surface/50 p-8 sm:p-14">
          <p className="eyebrow text-xs text-signal">{"// contacto"}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink-primary sm:text-4xl">
            ¿Hablamos?
          </h2>
          <p className="mt-4 max-w-xl text-ink-muted">
            {profile.lookingFor.replace("Actualmente busco", "Estoy interesado en")}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <dl className="space-y-4 font-mono text-sm">
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-ink-faint">email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`} className="text-ink-primary hover:text-signal transition-colors">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-ink-faint">tel</dt>
                <dd className="text-ink-primary">{profile.phone}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-ink-faint">github</dt>
                <dd>
                  {profile.social.github ? (
                    <a href={profile.social.github} target="_blank" rel="noreferrer" className="text-ink-primary hover:text-signal transition-colors">
                      {profile.social.github}
                    </a>
                  ) : (
                    <span className="text-ink-faint">por configurar</span>
                  )}
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-ink-faint">linkedin</dt>
                <dd>
                  {profile.social.linkedin ? (
                    <a href={profile.social.linkedin} target="_blank" rel="noreferrer" className="text-ink-primary hover:text-signal transition-colors">
                      {profile.social.linkedin}
                    </a>
                  ) : (
                    <span className="text-ink-faint">por configurar</span>
                  )}
                </dd>
              </div>
            </dl>

            <div className="flex items-start sm:items-center sm:justify-end">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(
                  "Oportunidad laboral — " + profile.shortName
                )}`}
                className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-mono text-sm font-medium text-base transition-transform hover:scale-[1.03] hover:bg-signal-bright"
              >
                Escribir un correo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
