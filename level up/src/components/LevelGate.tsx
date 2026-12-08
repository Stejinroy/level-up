import { skillLevels, type SkillLevel } from "@/data/content";
import type { Discipline } from "@/hooks/useProgress";

export function LevelGate({
  discipline,
  title,
  onPick,
}: {
  discipline: Discipline;
  title: string;
  onPick: (level: SkillLevel) => void;
}) {
  return (
    <div className="system-panel system-corner ignite rounded-xl p-6">
      <p className="font-display text-xs uppercase tracking-[0.4em] text-primary/80">
        Calibration required
      </p>
      <h2 className="mt-2 font-display text-2xl font-black uppercase text-foreground">
        How much {title} experience do you have?
      </h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Pick honestly — your challenges are built from this answer, and they get harder on their own
        as your weeks stack up. You can change it any time.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {skillLevels.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onPick(s.id)}
            data-discipline={discipline}
            className="rounded-xl border border-border bg-background/40 p-4 text-left transition hover:border-primary hover:bg-primary/10"
          >
            <p className="font-display text-sm font-bold uppercase tracking-widest text-primary">
              {s.label}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export function LevelSwitch({
  current,
  onChange,
}: {
  current: SkillLevel;
  onChange: (level: SkillLevel | null) => void;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      <span className="font-display text-[11px] uppercase tracking-widest text-muted-foreground">
        Your level
      </span>
      {skillLevels.map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={() => onChange(s.id)}
          className={`rounded-full border px-3 py-1 font-display text-[11px] uppercase tracking-widest transition ${
            s.id === current
              ? "border-primary bg-primary/15 text-primary"
              : "border-border text-muted-foreground hover:text-primary"
          }`}
        >
          {s.label}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onChange(null)}
        className="ml-auto font-display text-[11px] uppercase tracking-widest text-muted-foreground hover:text-destructive"
      >
        Re-answer
      </button>
    </div>
  );
}
