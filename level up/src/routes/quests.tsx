import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/Panel";
import { StatusBar } from "@/components/StatusBar";
import { useProgress } from "@/hooks/useProgress";

export const Route = createFileRoute("/quests")({
  head: () => ({
    meta: [
      { title: "Daily Tasks — LEVEL UP" },
      {
        name: "description",
        content:
          "Clear daily fitness tasks, earn XP and keep your streak alive. The task board swaps for a harder one every week.",
      },
      { property: "og:title", content: "Daily Tasks — LEVEL UP" },
      {
        property: "og:description",
        content: "Water, training, steps, stretching, food and sleep — tick them off and level up.",
      },
    ],
  }),
  component: Quests,
});

const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Quests() {
  const { progress, toggleQuest, ready, quests, boardName, week } = useProgress();
  const done = progress.completedQuests;
  const total = quests.reduce((s, q) => s + q.xp, 0);
  const earned = quests.filter((q) => done.includes(q.id)).reduce((s, q) => s + q.xp, 0);
  const allDone = ready && done.length === quests.length;

  const weekStart = progress.weekStart ? new Date(progress.weekStart) : null;
  const dayFlags = dayNames.map((_, i) => {
    if (!weekStart) return false;
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    return progress.weekDays.includes(d.toISOString().slice(0, 10));
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <PageHeader
        title="Daily Task Board"
        tagline="Resets every day. A brand new board — and a difficulty bump — arrives each week you stay consistent."
      />
      <StatusBar />

      <Panel
        className="mt-8"
        title={`Week ${week} · ${boardName}`}
        subtitle={`${earned} / ${total} XP claimed today`}
      >
        <div className="mb-5 flex gap-2">
          {dayNames.map((d, i) => (
            <div
              key={d}
              className={`flex-1 rounded-lg border py-2 text-center font-display text-[10px] uppercase tracking-widest ${
                dayFlags[i]
                  ? "border-success/60 bg-success/15 text-success"
                  : "border-border text-muted-foreground"
              }`}
            >
              {d}
            </div>
          ))}
        </div>

        <ul className="space-y-2">
          {quests.map((q) => {
            const isDone = done.includes(q.id);
            return (
              <li key={q.id}>
                <button
                  type="button"
                  onClick={() => toggleQuest(q.id, q.xp)}
                  className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition ${
                    isDone
                      ? "border-success/60 bg-success/10"
                      : "border-border/60 bg-background/40 hover:border-primary/60"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-sm border text-xs ${
                        isDone ? "border-success text-success" : "border-muted-foreground"
                      }`}
                    >
                      {isDone ? "✓" : ""}
                    </span>
                    <span
                      className={isDone ? "text-muted-foreground line-through" : "text-foreground"}
                    >
                      {q.label}
                    </span>
                  </span>
                  <span className="font-display text-xs text-primary">+{q.xp} XP</span>
                </button>
              </li>
            );
          })}
        </ul>

        {allDone ? (
          <p className="mt-5 rounded-lg border border-accent/60 bg-accent/10 p-3 text-center font-display text-sm uppercase tracking-widest text-accent animate-pulse-glow">
            All tasks cleared — streak secured
          </p>
        ) : null}

        <p className="mt-5 text-sm text-muted-foreground">
          Clear at least 12 tasks this week and next week's board arrives harder, with more volume
          added to every drill and routine.
        </p>
      </Panel>
    </div>
  );
}
