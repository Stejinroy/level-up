import type { ReactNode } from "react";
import { tierColor } from "@/data/content";

export function Panel({
  title,
  subtitle,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`system-panel system-corner rounded-xl p-5 ${className}`}>
      {title ? (
        <div className="mb-4 border-b border-border pb-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.3em] text-primary">
            {title}
          </h2>
          {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function TierBadge({ tier }: { tier: number }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-widest ${
        tierColor[tier] ?? tierColor[1]
      }`}
    >
      Tier {tier}
    </span>
  );
}

export function PageHeader({ title, tagline }: { title: string; tagline: string }) {
  return (
    <div className="mb-8 ignite">
      <p className="font-display text-xs uppercase tracking-[0.4em] text-primary/80">Forge Log</p>
      <h1 className="mt-2 text-3xl font-black uppercase text-foreground sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{tagline}</p>
    </div>
  );
}
