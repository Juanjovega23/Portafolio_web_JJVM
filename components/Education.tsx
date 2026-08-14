import { education } from "@/data/education";

export default function Education() {
  return (
    <section id="educacion" className="border-b border-base-border py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="reveal">
          <p className="eyebrow text-xs text-signal">{"// educacion"}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink-primary sm:text-4xl">
            Qué formación tengo
          </h2>
        </div>

        <ol className="mt-12 space-y-8 border-l border-base-border pl-8">
          {education.map((item, i) => (
            <li key={item.id} className="reveal relative" style={{ animationDelay: `${0.08 * i}s` }}>
              <span
                className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-signal bg-base"
                aria-hidden="true"
              />
              <p className="font-mono text-xs text-signal">{item.period}</p>
              <h3 className="mt-1.5 font-display text-lg font-medium text-ink-primary sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{item.institution}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
