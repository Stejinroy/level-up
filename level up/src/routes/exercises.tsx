import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel, TierBadge } from "@/components/Panel";
import { LevelGate, LevelSwitch } from "@/components/LevelGate";
import { exercises } from "@/data/content";
import { useProgress } from "@/hooks/useProgress";

export const Route = createFileRoute("/exercises")({
  head: () => ({
    meta: [
      { title: "Exercise Drills — LEVEL UP" },
      {
        name: "description",
        content:
          "Beginner, intermediate and expert exercise drills with technique cues and XP rewards that scale each week.",
      },
      { property: "og:title", content: "Exercise Drills — LEVEL UP" },
      {
        property: "og:description",
        content: "Tell us your experience level and get drills matched to it.",
      },
    ],
  }),
  component: Exercises,
});

function Exercises() {
  const { addXp, progress, setSkill, boost, ready } = useProgress();
  const skill = progress.skill.exercises;

  if (!ready) return <div className="px-4 py-10" />;

  if (!skill) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10">
        <LevelGate
          discipline="exercises"
          title="strength training"
          onPick={(l) => setSkill("exercises", l)}
        />
      </div>
    );
  }

  const list = exercises[skill];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHeader
        title="Exercise Drills"
        tagline="Every movement is a skill. Own the form first — the numbers follow."
      />
      <LevelSwitch current={skill} onChange={(l) => setSkill("exercises", l)} />
      <div className="grid gap-5 md:grid-cols-2">
        {list.map((e) => (
          <Panel key={e.name} className="ignite">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg text-foreground">{e.name}</h3>
                <p className="text-sm uppercase tracking-wider text-primary/80">{e.focus}</p>
              </div>
              <TierBadge tier={e.tier} />
            </div>
            <p className="mt-3 text-muted-foreground">{e.detail}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-display text-xs uppercase tracking-widest text-accent">
                {e.meta}
                {boost > 0 ? ` · +${boost}% volume` : ""}
              </span>
              <button
                type="button"
                onClick={() => addXp(e.xp)}
                className="rounded-full border border-primary/60 px-3 py-1.5 font-display text-[11px] uppercase tracking-widest text-primary transition hover:bg-primary/10"
              >
                Log +{e.xp} XP
              </button>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
