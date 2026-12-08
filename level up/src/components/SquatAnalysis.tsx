import { useState } from "react";
import { Panel } from "@/components/Panel";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/useProgress";
import { askCoach } from "@/lib/coach.functions";

const API = "http://localhost:8000";
const XP_REWARD = 20;

type Analysis = {
  reps: number;
  min_knee_angles: number[];
  issues: string[];
  chart_image?: string | null;
  keyframe_image?: string | null;
};

function buildSummary(r: Analysis): string {
  const angles = r.min_knee_angles.length
    ? r.min_knee_angles.map((a) => `${a}°`).join(", ")
    : "none";
  const issues = r.issues.length ? r.issues.join("; ") : "none detected";
  const text =
    `I did ${r.reps} squats. Minimum knee angle per rep: ${angles}. ` +
    `Depth issues flagged: ${issues}. The tool only checks squat depth, ` +
    `not knee alignment or back position. Explain what this means and how I can improve.`;
  return text.slice(0, 580); // the Coach accepts at most 600 characters
}

function fallbackExplanation(r: Analysis): string {
  return r.issues.length
    ? "Some reps were too shallow. Lower your hips until your knee angle is about 100° or less, keep your chest up and your heels on the floor."
    : "No depth problems were detected. Keep your chest up, your heels down, and control the way down. This check only measures depth, not knee alignment or back position.";
}

export default function SquatAnalysis() {
  const { progress, level, week, difficulty, addXp } = useProgress();
  const [result, setResult] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [xpMsg, setXpMsg] = useState("");
  const [coachText, setCoachText] = useState("");
  const [coachNote, setCoachNote] = useState("");
  const [coachBusy, setCoachBusy] = useState(false);

  async function load(request: () => Promise<Response>, award: boolean) {
    setLoading(true);
    setError("");
    setXpMsg("");
    setCoachText("");
    setCoachNote("");
    try {
      const res = await request();
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data as Analysis);
      if (award && data.reps > 0) {
        addXp(XP_REWARD);
        setXpMsg(`+${XP_REWARD} XP for completing a squat analysis`);
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "";
      setError(
        "Could not reach the analysis server. Start it with: uvicorn server:app --port 8000 (in the levelup-ml folder). " +
          msg,
      );
    } finally {
      setLoading(false);
    }
  }

  const analyzeSample = () => load(() => fetch(`${API}/analyze/sample`), true);
  const loadLast = () => load(() => fetch(`${API}/last`), false);
  const analyzeUpload = (file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    return load(() => fetch(`${API}/analyze`, { method: "POST", body: fd }), true);
  };

  async function explain() {
    if (!result || coachBusy) return;
    setCoachBusy(true);
    setCoachText("");
    setCoachNote("");
    try {
      const res = await askCoach({
        data: {
          messages: [{ role: "user", content: buildSummary(result) }],
          progress: {
            level,
            streak: progress.currentStreak,
            week,
            difficulty,
            skill: progress.skill,
          },
        },
      });
      if (res.source === "error") {
        setCoachText(fallbackExplanation(result));
        setCoachNote("The AI Coach is unavailable right now, so this is the built-in explanation.");
      } else {
        setCoachText(res.reply);
      }
    } catch {
      setCoachText(fallbackExplanation(result));
      setCoachNote("The AI Coach is unavailable right now, so this is the built-in explanation.");
    } finally {
      setCoachBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <Panel
        title="Squat Form Analysis"
        subtitle="Pose analysis (MediaPipe) with rule-based depth checking. Prototype."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" disabled={loading} onClick={() => void analyzeSample()}>
            Analyze sample squat
          </Button>
          <Button type="button" variant="outline" disabled={loading} onClick={() => void loadLast()}>
            Load last result
          </Button>
          <input
            type="file"
            accept="video/*"
            disabled={loading}
            className="text-sm"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void analyzeUpload(f);
            }}
          />
        </div>

        {loading ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Analyzing video, this can take up to a minute…
          </p>
        ) : null}
        {error ? <p className="mt-3 text-sm text-red-400">{error}</p> : null}

        {result ? (
          <div className="mt-4 space-y-2 text-sm">
            <p>
              <b>Repetitions detected:</b> {result.reps}
            </p>
            <p>
              <b>Minimum knee angle per rep:</b>{" "}
              {result.min_knee_angles.length
                ? result.min_knee_angles.map((a) => `${a}°`).join(", ")
                : "none"}
            </p>
            <p>
              <b>Feedback:</b>{" "}
              {result.issues.length ? result.issues.join(" | ") : "No depth issues flagged"}
            </p>
            {xpMsg ? <p className="text-primary">{xpMsg}</p> : null}

            <div className="flex flex-wrap gap-3 pt-2">
              {result.keyframe_image ? (
                <img
                  src={result.keyframe_image}
                  alt="Deepest squat with skeleton"
                  className="max-w-[420px] rounded-lg border border-border"
                />
              ) : null}
              {result.chart_image ? (
                <img
                  src={result.chart_image}
                  alt="Knee angle over time"
                  className="max-w-[420px] rounded-lg border border-border"
                />
              ) : null}
            </div>

            <Button type="button" disabled={coachBusy} onClick={() => void explain()}>
              {coachBusy ? "Coach is thinking…" : "Ask AI Coach to explain"}
            </Button>
          </div>
        ) : null}
      </Panel>

      {coachText ? (
        <Panel title="Coach's explanation" subtitle="Based on your squat analysis.">
          <p className="whitespace-pre-wrap text-sm text-muted-foreground">{coachText}</p>
          {coachNote ? <p className="mt-2 text-xs text-muted-foreground">{coachNote}</p> : null}
        </Panel>
      ) : null}
    </div>
  );
}