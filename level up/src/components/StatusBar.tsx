import { useProgress } from "@/hooks/useProgress";

export function StatusBar() {
  const { progress, level, title, xpIntoLevel, xpPerLevel, ready, week, difficulty, boost } =
    useProgress();
  const pct = ready ? (xpIntoLevel / xpPerLevel) * 100 : 0;

  return (
    <div className="system-panel system-corner rounded-xl p-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.35em] text-primary/80">
            Athlete status
          </p>
          <p className="font-display text-3xl font-black text-foreground">
            LV. <span className="text-primary text-glow">{ready ? level : "—"}</span>
          </p>
          <p className="text-sm uppercase tracking-widest text-accent">{ready ? title : ""}</p>
        </div>
        <div className="flex flex-wrap gap-6 text-right">
          <Stat label="Streak" value={ready ? `${progress.currentStreak}d` : "—"} />
          <Stat label="Best" value={ready ? `${progress.longestStreak}d` : "—"} />
          <Stat label="Total XP" value={ready ? String(progress.xp) : "—"} />
          <Stat label="Week" value={ready ? String(week) : "—"} />
          <Stat label="Difficulty" value={ready ? `×${difficulty} (+${boost}%)` : "—"} />
        </div>
      </div>
      <div className="mt-5">
        <div className="mb-1 flex justify-between font-display text-[11px] uppercase tracking-widest text-muted-foreground">
          <span>XP</span>
          <span>
            {ready ? xpIntoLevel : 0} / {xpPerLevel}
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-secondary">
          <div
            className="xp-bar h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-display text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <p className="font-display text-lg font-bold text-primary">{value}</p>
    </div>
  );
}
