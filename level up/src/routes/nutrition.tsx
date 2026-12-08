import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/Panel";
import { nutrition } from "@/data/content";

export const Route = createFileRoute("/nutrition")({
  head: () => ({
    meta: [
      { title: "Nutrition & Fuel — LEVEL UP" },
      {
        name: "description",
        content:
          "What to eat to fuel training: protein, carbs, healthy fats, micronutrients and hydration, with everyday food examples.",
      },
      { property: "og:title", content: "Nutrition & Fuel — LEVEL UP" },
      {
        property: "og:description",
        content: "Simple, non-restrictive food guidance to support your training and recovery.",
      },
    ],
  }),
  component: Nutrition,
});

function Nutrition() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHeader
        title="Fuel Stats"
        tagline="Food is your stat boost. No extreme cuts, no forbidden foods — just enough of the right things, often enough."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {nutrition.map((n) => (
          <Panel key={n.title}>
            <h3 className="font-display text-lg text-foreground">{n.title}</h3>
            <p className="mt-2 text-muted-foreground">{n.body}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {n.foods.map((f) => (
                <span
                  key={f}
                  className="rounded border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs uppercase tracking-wider text-primary"
                >
                  {f}
                </span>
              ))}
            </div>
          </Panel>
        ))}
      </div>
      <Panel className="mt-6" title="A Sample Day of Eating">
        <ul className="grid gap-2 text-muted-foreground sm:grid-cols-2">
          <li>▸ Morning: oats or eggs with fruit</li>
          <li>▸ Mid-morning: yogurt or a handful of nuts</li>
          <li>▸ Lunch: rice/roti + dal or chicken + vegetables</li>
          <li>▸ Pre-workout: banana or toast</li>
          <li>▸ Post-workout: protein source + carbs</li>
          <li>▸ Dinner: lighter protein + vegetables</li>
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          This is general educational information, not a personalised diet plan. For any health
          condition, speak to a doctor or registered dietitian.
        </p>
      </Panel>
    </div>
  );
}
