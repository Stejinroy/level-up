import { buildChunks, type Chunk } from "./coachKnowledge";
import type { SkillLevel } from "@/data/content";

/* Small BM25 keyword retriever. No dependencies, runs on the server per request.
 * It is deliberately simple: it is the baseline an embedding retriever should beat later. */

const STOP = new Set(
  "a an the and or but if of to in on at for with from by is are was were be been am do does did can could should would will i me my we you your it its this that these those what which who how when where why not no so as about into than then there here have has had just very good way start get need want like help please make tell".split(
    " ",
  ),
);

const ALIASES: Record<string, string[]> = {
  ups: ["up"],
  pushup: ["push", "up"],
  pushups: ["push", "up"],
  situp: ["sit", "up"],
  pullup: ["pull", "up"],
  pullups: ["pull", "up"],
  workout: ["workout", "routine"],
  workouts: ["workout", "routine"],
  stretch: ["stretch", "yoga"],
  food: ["food", "nutrition"],
  eat: ["food", "nutrition"],
  diet: ["nutrition"],
};

function stem(w: string): string {
  if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

export function tokenize(text: string): string[] {
  const raw = text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const out: string[] = [];
  for (const w of raw) {
    const alias = ALIASES[w];
    const parts = alias ?? [w];
    for (const p of parts) {
      if (STOP.has(p)) continue;
      out.push(stem(p));
    }
  }
  return out;
}

type Indexed = { chunk: Chunk; tf: Map<string, number>; len: number };
let index: { docs: Indexed[]; df: Map<string, number>; avgLen: number } | null = null;

function getIndex() {
  if (index) return index;
  const docs: Indexed[] = buildChunks().map((chunk) => {
    // Title words count double so "Bodyweight Squat" matches "squat" strongly.
    const tokens = [...tokenize(chunk.title), ...tokenize(chunk.title), ...tokenize(chunk.text)];
    const tf = new Map<string, number>();
    for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    return { chunk, tf, len: tokens.length };
  });
  const df = new Map<string, number>();
  for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  const avgLen = docs.reduce((s, d) => s + d.len, 0) / Math.max(1, docs.length);
  index = { docs, df, avgLen };
  return index;
}

export type Hit = { chunk: Chunk; score: number };

/** Top-k chunks for a question. Chunks matching the user's skill level get a small boost. */
export function retrieve(query: string, k = 4, preferLevel?: SkillLevel | null): Hit[] {
  const { docs, df, avgLen } = getIndex();
  const q = [...new Set(tokenize(query))];
  if (q.length === 0) return [];
  const N = docs.length;
  const k1 = 1.5;
  const b = 0.75;

  const hits: Hit[] = [];
  for (const d of docs) {
    let score = 0;
    for (const t of q) {
      const f = d.tf.get(t);
      if (!f) continue;
      const n = df.get(t) ?? 0;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / avgLen)));
    }
    if (score <= 0) continue;
    if (preferLevel && d.chunk.level === preferLevel) score *= 1.15;
    hits.push({ chunk: d.chunk, score });
  }
  hits.sort((a, b2) => b2.score - a.score);
  return hits.slice(0, k);
}
