import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="sobre-mi" className="border-b border-base-border py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.35fr_0.65fr]">
          <div className="reveal">
            <p className="eyebrow text-xs text-signal">{"// sobre-mi"}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink-primary sm:text-4xl">
              Quién soy
            </h2>
          </div>

          <div className="reveal space-y-6" style={{ animationDelay: "0.1s" }}>
            <p className="text-lg leading-relaxed text-ink-muted">{profile.summary}</p>
            <p className="text-lg leading-relaxed text-ink-muted">{profile.lookingFor}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
