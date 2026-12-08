import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/Panel";
import { CoachChat } from "@/components/CoachChat";
import { coachFaq, faqCategories, type Category } from "@/data/coachFaq";


export const Route = createFileRoute("/coach")({
  head: () => ({
    meta: [
      { title: "Coach — LEVEL UP" },
      {
        name: "description",
        content:
          "Straight answers on training, yoga, food and staying consistent — with safe, non-extreme guidance.",
      },
      { property: "og:title", content: "Coach — LEVEL UP" },
      {
        property: "og:description",
        content: "Common questions on form, frequency, food and mindset, answered simply.",
      },
    ],
  }),
  component: Coach,
});

function Coach() {
  const [active, setActive] = useState<Category>("Exercise");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <PageHeader
        title="System Coach"
        tagline="The answers you'd normally ask a trainer for — no extremes, no body talk, no guessing about injuries."
      />

      <CoachChat />

      <h2 className="mb-4 mt-10 font-display text-sm uppercase tracking-[0.3em] text-primary">
        Quick answers
      </h2>

      <div className="mb-6 flex flex-wrap gap-2">
        {faqCategories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={`rounded border px-4 py-2 font-display text-[11px] uppercase tracking-widest transition ${
              active === c
                ? "border-primary bg-primary/15 text-primary text-glow"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-primary"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {coachFaq[active].map((item) => (
          <Panel key={item.q}>
            <h3 className="font-display text-base text-primary">{item.q}</h3>
            <p className="mt-2 text-muted-foreground">{item.a}</p>
          </Panel>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Educational information only — not medical advice. Anything painful or persistent goes to a
        real professional.
      </p>
    </div>
  );
}
