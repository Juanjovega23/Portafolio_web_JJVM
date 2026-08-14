import { skillGroups, softSkills } from "@/data/skills";

export default function Skills() {
  return (
    <section id="habilidades" className="border-b border-base-border py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="reveal">
          <p className="eyebrow text-xs text-signal">{"// habilidades"}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink-primary sm:text-4xl">
            Qué sé hacer
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <div
              key={group.id}
              className="reveal rounded-xl border border-base-border bg-base-surface/50 p-6 transition-colors hover:border-signal/40"
              style={{ animationDelay: `${0.05 * i}s` }}
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                {group.eyebrow}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-medium text-ink-primary">
                {group.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-base-border bg-base-elevated px-3 py-1 font-mono text-xs text-ink-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-14" style={{ animationDelay: "0.2s" }}>
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            habilidades blandas
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-signal/30 px-4 py-1.5 font-mono text-xs text-signal"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
