import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel, TierBadge } from "@/components/Panel";
import { LevelGate, LevelSwitch } from "@/components/LevelGate";
import { workouts } from "@/data/content";
import { useProgress } from "@/hooks/useProgress";

export const Route = createFileRoute("/workouts")({
  head: () => ({
    meta: [
      { title: "Workout Routines — LEVEL UP" },
      {
        name: "description",
        content:
          "Full routines for beginner, intermediate and expert training, with sets, rounds and XP that scale week by week.",
      },
      { property: "og:title", content: "Workout Routines — LEVEL UP" },
      {
        property: "og:description",
        content: "Pick your experience level and get a routine built for it.",
      },
    ],
  }),
  component: Workouts,
});

function Workouts() {
  const { addXp, progress, setSkill, boost, ready } = useProgress();
  const skill = progress.skill.workouts;

  if (!ready) return <div className="px-4 py-10" />;

  if (!skill) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10">
        <LevelGate
          discipline="workouts"
          title="structured workout"
          onPick={(l) => setSkill("workouts", l)}
        />
      </div>
    );
  }

  const list = workouts[skill];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHeader
        title="Training Sessions"
        tagline="Consistency beats intensity — a short routine done often beats a brutal one done once."
      />
      <LevelSwitch current={skill} onChange={(l) => setSkill("workouts", l)} />
      <div className="grid gap-6 md:grid-cols-2">
        {list.map((w) => (
          <Panel key={w.name} className="ignite">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg text-foreground">{w.name}</h3>
                <p className="text-sm text-muted-foreground">{w.days}</p>
              </div>
              <TierBadge tier={w.tier} />
            </div>
            <ul className="mt-4 space-y-1.5 text-muted-foreground">
              {w.blocks.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-primary">▸</span>
                  {b}
                </li>
              ))}
            </ul>
            {boost > 0 ? (
              <p className="mt-3 font-display text-[11px] uppercase tracking-widest text-accent">
                This week: add {boost}% more volume (extra reps or one more round)
              </p>
            ) : null}
            <button
              type="button"
              onClick={() => addXp(w.xp)}
              className="mt-5 w-full rounded-full bg-primary px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground transition hover:brightness-110"
            >
              Complete — claim {w.xp} XP
            </button>
          </Panel>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        Stop and see a doctor or physiotherapist if anything hurts. Rest days are part of progress,
        not a failure.
      </p>
    </div>
  );
}
