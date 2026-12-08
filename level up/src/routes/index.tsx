import { createFileRoute, Link } from "@tanstack/react-router";
import { StatusBar } from "@/components/StatusBar";
import { Panel } from "@/components/Panel";
import { useProgress } from "@/hooks/useProgress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LEVEL UP — Exercises, Workouts, Yoga, Daily Tasks & Nutrition" },
      {
        name: "description",
        content:
          "A gamified fitness hub: pick your experience level, train with drills, routines and yoga, clear daily tasks and get harder every week.",
      },
      { property: "og:title", content: "LEVEL UP — Train, Track, Get Harder Every Week" },
      {
        property: "og:description",
        content:
          "Exercises, workouts, yoga, daily tasks and nutrition, all tuned to your level and your streak.",
      },
    ],
  }),
  component: Home,
});

const tiles = [
  {
    to: "/exercises",
    title: "Exercises",
    copy: "Single-movement drills with technique cues, matched to your level.",
  },
  { to: "/workouts", title: "Workouts", copy: "Full routines with rounds, sets and rest built in." },
  { to: "/yoga", title: "Yoga", copy: "Flows and holds for mobility, breath and recovery." },
  { to: "/quests", title: "Daily Tasks", copy: "Six tasks a day. New board every week." },
  { to: "/nutrition", title: "Nutrition", copy: "What to eat to fuel training and recovery." },
] as const;

function Home() {
  const { quests, boardName, week, ready, boost } = useProgress();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="ignite mb-10">
        <p className="font-display text-xs uppercase tracking-[0.5em] text-primary/80 animate-pulse-glow">
          The forge is lit
        </p>
        <h1 className="mt-3 text-4xl font-black uppercase leading-[1.05] sm:text-6xl">
          Train today.
          <br />
          <span className="text-primary text-glow">Get harder</span> every week.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Tell us your experience level, and every drill, routine and flow is built to match it.
          Clear your daily tasks, hold your streak, and the whole board steps up a gear each week.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/quests"
            className="rounded-full bg-primary px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-primary-foreground transition hover:brightness-110"
          >
            Start today's tasks
          </Link>
          <Link
            to="/workouts"
            className="rounded-full border border-primary/60 px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-primary transition hover:bg-primary/10"
          >
            Browse workouts
          </Link>
        </div>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {tiles.map((t, i) => (
          <Link
            key={t.to}
            to={t.to}
            style={{ animationDelay: `${i * 70}ms` }}
            className="system-panel system-corner ignite rounded-xl p-5 transition hover:-translate-y-1 hover:brightness-125"
          >
            <h2 className="font-display text-sm uppercase tracking-[0.2em] text-primary">
              {t.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{t.copy}</p>
          </Link>
        ))}
      </div>

      <StatusBar />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Panel title={`Week ${ready ? week : "—"} · ${boardName}`} subtitle="Today's task board">
          <ul className="space-y-2">
            {quests.map((q) => (
              <li
                key={q.id}
                className="flex items-center justify-between rounded-lg border border-border/60 bg-background/40 px-3 py-2"
              >
                <span className="text-foreground">{q.label}</span>
                <span className="font-display text-xs text-primary">+{q.xp}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/quests"
            className="mt-4 inline-block font-display text-xs uppercase tracking-widest text-primary hover:underline"
          >
            Open task board →
          </Link>
        </Panel>

        <Panel title="How you progress" subtitle="Daily status, weekly step-up">
          <ul className="space-y-3 text-muted-foreground">
            <li>
              <span className="text-primary">▸</span> Your status updates the moment you log a drill
              or tick a task — XP, level, streak, all live in the panel on the left.
            </li>
            <li>
              <span className="text-primary">▸</span> Every task you clear counts toward the week.
              Clear 12 or more and next week's difficulty goes up.
            </li>
            <li>
              <span className="text-primary">▸</span> Current volume bonus:{" "}
              <span className="font-display text-accent">+{ready ? boost : 0}%</span> on every drill
              and routine.
            </li>
            <li>
              <span className="text-primary">▸</span> Miss a week and nothing is lost — the board
              simply holds at your current difficulty.
            </li>
          </ul>
        </Panel>
      </div>
    </div>
  );
}
