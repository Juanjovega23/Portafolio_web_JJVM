import { experience } from "@/data/experience";
import ExperienceCard from "./ExperienceCard";

export default function Experience() {
  return (
    <section id="experiencia" className="border-b border-base-border py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="reveal">
          <p className="eyebrow text-xs text-signal">{"// experiencia"}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink-primary sm:text-4xl">
            Qué experiencia tengo
          </h2>
          <p className="mt-4 max-w-2xl text-ink-muted">
            Experiencia práctica combinando soporte técnico, desarrollo interno y control de
            procesos de datos e inventarios.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {experience.map((item, i) => (
            <ExperienceCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
