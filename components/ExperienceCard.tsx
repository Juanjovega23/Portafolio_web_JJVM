import type { Experience } from "@/data/experience";

export default function ExperienceCard({ item, index }: { item: Experience; index: number }) {
  return (
    <article
      className="reveal relative rounded-xl border border-base-border bg-base-surface/50 p-6 transition-colors hover:border-signal/40 sm:p-8"
      style={{ animationDelay: `${0.08 * index}s` }}
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-display text-xl font-semibold text-ink-primary">{item.role}</h3>
        <span className="font-mono text-xs text-ink-faint">{item.period}</span>
      </div>
      <p className="mt-1 font-mono text-sm text-signal">{item.company}</p>
      <p className="mt-4 text-sm text-ink-muted">{item.summary}</p>

      <ul className="mt-5 space-y-2.5">
        {item.bullets.map((bullet, i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal/70" aria-hidden="true" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-base-border bg-base-elevated px-3 py-1 font-mono text-[11px] text-ink-faint"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
