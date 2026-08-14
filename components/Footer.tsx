import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-base-border py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 opacity-[0.05] bg-barcode" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 text-center md:flex-row md:justify-between md:px-10 md:text-left">
        <p className="font-mono text-xs text-ink-faint">
          © {year} {profile.name}
        </p>
        <p className="font-mono text-xs text-ink-faint">
          Construido con Next.js · TypeScript · Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
