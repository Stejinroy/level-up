import { Link } from "@tanstack/react-router";
import { useProgress } from "@/hooks/useProgress";

const links = [
  { to: "/", label: "Home", icon: "◆" },
  { to: "/exercises", label: "Exercises", icon: "⬢" },
  { to: "/workouts", label: "Workouts", icon: "⛊" },
  { to: "/yoga", label: "Yoga", icon: "☯" },
  { to: "/quests", label: "Daily Tasks", icon: "✦" },
  { to: "/nutrition", label: "Nutrition", icon: "❖" },
  { to: "/coach", label: "Coach", icon: "✧" },
  { to: "/squat", label: "Squat Analysis", icon: "◉" },
] as const;

export function Sidebar() {
  const {
    progress,
    level,
    title,
    xpIntoLevel,
    xpPerLevel,
    ready,
    week,
    difficulty,
    boost,
    reset,
  } = useProgress();

  const pct = ready ? (xpIntoLevel / xpPerLevel) * 100 : 0;

  return (
    <aside className="lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:shrink-0 lg:overflow-y-auto">
      <div className="flex h-full flex-col gap-4 p-4">
        <Link
          to="/"
          className="font-display text-xl font-black uppercase tracking-[0.3em] text-primary text-glow"
        >
          Level Up
        </Link>

        <div className="system-panel system-corner rounded-xl p-4">
          <p className="font-display text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
            Check status
          </p>
          <p className="mt-1 font-display text-2xl font-black text-foreground">
            LV. <span className="text-primary text-glow">{ready ? level : "—"}</span>
          </p>
          <p className="text-xs uppercase tracking-widest text-accent">
            {ready ? title : ""}
          </p>

          <div className="mt-3">
            <div className="mb-1 flex justify-between font-display text-[10px] uppercase tracking-widest text-muted-foreground">
              <span>XP</span>
              <span>
                {ready ? xpIntoLevel : 0}/{xpPerLevel}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-secondary">
              <div
                className="xp-bar h-full rounded-full transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
            <Row label="Streak" value={ready ? `${progress.currentStreak} d` : "—"} />
            <Row label="Best" value={ready ? `${progress.longestStreak} d` : "—"} />
            <Row label="Total XP" value={ready ? String(progress.xp) : "—"} />
            <Row label="Week" value={ready ? String(week) : "—"} />
            <Row label="Difficulty" value={ready ? `×${difficulty}` : "—"} />
            <Row label="Volume" value={ready ? `+${boost}%` : "—"} />
          </dl>

          <p className="mt-4 text-[11px] leading-snug text-muted-foreground">
            Tasks reset every day. A new task board and a difficulty bump arrive each
            week you stay consistent.
          </p>
        </div>

        <nav className="system-panel system-corner rounded-xl p-2">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "bg-primary/15 text-primary" }}
              className="flex items-center gap-3 rounded-lg px-3 py-2 font-display text-sm uppercase tracking-widest text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
            >
              <span aria-hidden>{l.icon}</span>
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={reset}
          className="mt-auto font-display text-[10px] uppercase tracking-widest text-muted-foreground transition hover:text-destructive"
        >
          Reset all progress
        </button>
      </div>
    </aside>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-display text-[9px] uppercase tracking-widest text-muted-foreground">
        {label}
      </dt>
      <dd className="font-display text-sm font-bold text-primary">{value}</dd>
    </div>
  );
}