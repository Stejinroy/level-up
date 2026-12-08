import { useEffect, useRef, useState } from "react";
import { Panel } from "@/components/Panel";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useProgress } from "@/hooks/useProgress";
import { askCoach } from "@/lib/coach.functions";

type Msg = { role: "user" | "assistant"; content: string };

const MAX_CHARS = 500;
const STARTERS = [
  "How do I do a bodyweight squat safely?",
  "How much rest do I need between sessions?",
  "What should I eat around training?",
];

export function CoachChat() {
  const { progress, level, week, difficulty } = useProgress();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  async function send(text: string) {
    const content = text.trim().slice(0, MAX_CHARS);
    if (!content || busy) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await askCoach({
        data: {
          messages: next.slice(-6),
          progress: {
            level,
            streak: progress.currentStreak,
            week,
            difficulty,
            skill: progress.skill,
          },
        },
      });
      setMessages([...next, { role: "assistant", content: res.reply }]);
    } catch {
      setMessages([
        ...next,
        { role: "assistant", content: "Something went wrong reaching the Coach. Please try again." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel title="Ask the Coach" subtitle="Questions about training, yoga, food and consistency.">
      <div className="max-h-96 min-h-24 space-y-3 overflow-y-auto pr-1" aria-live="polite">
        {messages.length === 0 ? (
          <div className="flex flex-wrap gap-2">
            {STARTERS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => void send(s)}
                className="rounded border border-border px-3 py-2 text-left text-sm text-muted-foreground transition hover:border-primary/50 hover:text-primary"
              >
                {s}
              </button>
            ))}
          </div>
        ) : (
          messages.map((m, i) => (
            <div
              key={i}
              className={
                m.role === "user"
                  ? "ml-auto max-w-[85%] rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-sm"
                  : "mr-auto max-w-[85%] whitespace-pre-wrap rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground"
              }
            >
              {m.content}
            </div>
          ))
        )}
        {busy ? <p className="text-sm text-muted-foreground">Coach is thinking…</p> : null}
        <div ref={endRef} />
      </div>

      <div className="mt-4 flex items-end gap-2">
        <Textarea
          value={input}
          maxLength={MAX_CHARS}
          rows={2}
          placeholder="Ask a question…"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send(input);
            }
          }}
        />
        <Button type="button" disabled={busy || !input.trim()} onClick={() => void send(input)}>
          Send
        </Button>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {input.length}/{MAX_CHARS} · Educational information only, not medical advice. Chats aren't saved.
      </p>
    </Panel>
  );
}
