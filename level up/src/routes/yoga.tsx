import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel, TierBadge } from "@/components/Panel";
import { LevelGate, LevelSwitch } from "@/components/LevelGate";
import { yogaPoses } from "@/data/content";
import { useProgress } from "@/hooks/useProgress";

export const Route = createFileRoute("/yoga")({
  head: () => ({
    meta: [
      { title: "Yoga & Mobility — LEVEL UP" },
      {
        name: "description",
        content:
          "Yoga and mobility flows for beginner, intermediate and expert practitioners, with breath cues and XP rewards.",
      },
      { property: "og:title", content: "Yoga & Mobility — LEVEL UP" },
      {
        property: "og:description",
        content: "Breathe, stretch and recover between training days — and still earn XP.",
      },
    ],
  }),
  component: Yoga,
});

function Yoga() {
  const { addXp, progress, setSkill, boost, ready } = useProgress();
  const skill = progress.skill.yoga;

  if (!ready) return <div className="px-4 py-10" />;

  if (!skill) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10">
        <LevelGate discipline="yoga" title="yoga" onPick={(l) => setSkill("yoga", l)} />
      </div>
    );
  }

  const list = yogaPoses[skill];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHeader
        title="Recovery Arts"
        tagline="Yoga is breath and control, not depth. Never force a stretch into pain — recovery is what lets you train again tomorrow."
      />
      <LevelSwitch current={skill} onChange={(l) => setSkill("yoga", l)} />
      <div className="grid gap-5 md:grid-cols-2">
        {list.map((p) => (
          <Panel key={p.name} className="ignite">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg text-foreground">{p.name}</h3>
                <p className="text-sm uppercase tracking-wider text-primary/80">{p.focus}</p>
              </div>
              <TierBadge tier={p.tier} />
            </div>
            <p className="mt-3 text-muted-foreground">{p.detail}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-display text-xs uppercase tracking-widest text-accent">
                {p.meta}
                {boost > 0 ? ` · +${boost}% hold time` : ""}
              </span>
              <button
                type="button"
                onClick={() => addXp(p.xp)}
                className="rounded-full border border-primary/60 px-3 py-1.5 font-display text-[11px] uppercase tracking-widest text-primary transition hover:bg-primary/10"
              >
                Log +{p.xp} XP
              </button>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
