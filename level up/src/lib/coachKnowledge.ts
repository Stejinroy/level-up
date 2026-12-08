import { exercises, workouts, yogaPoses, nutrition, type SkillLevel } from "@/data/content";
import { coachFaq } from "@/data/coachFaq";

export type Chunk = {
  id: string;
  kind: "exercise" | "workout" | "yoga" | "nutrition" | "faq";
  title: string;
  level?: SkillLevel;
  text: string;
};

/** Flatten everything the Coach is allowed to talk about into small searchable pieces. */
export function buildChunks(): Chunk[] {
  const chunks: Chunk[] = [];

  for (const [level, drills] of Object.entries(exercises) as [SkillLevel, (typeof exercises)[SkillLevel]][]) {
    for (const d of drills) {
      chunks.push({
        id: `exercise:${level}:${d.name}`,
        kind: "exercise",
        title: d.name,
        level,
        text: `${d.name} (${level} exercise). Focus: ${d.focus}. ${d.detail} Suggested: ${d.meta}.`,
      });
    }
  }

  for (const [level, routines] of Object.entries(workouts) as [SkillLevel, (typeof workouts)[SkillLevel]][]) {
    for (const r of routines) {
      chunks.push({
        id: `workout:${level}:${r.name}`,
        kind: "workout",
        title: r.name,
        level,
        text: `${r.name} (${level} workout, ${r.days}). Blocks: ${r.blocks.join("; ")}.`,
      });
    }
  }

  for (const [level, poses] of Object.entries(yogaPoses) as [SkillLevel, (typeof yogaPoses)[SkillLevel]][]) {
    for (const p of poses) {
      chunks.push({
        id: `yoga:${level}:${p.name}`,
        kind: "yoga",
        title: p.name,
        level,
        text: `${p.name} (${level} yoga). Focus: ${p.focus}. ${p.detail} Suggested: ${p.meta}.`,
      });
    }
  }

  for (const n of nutrition) {
    chunks.push({
      id: `nutrition:${n.title}`,
      kind: "nutrition",
      title: n.title,
      text: `${n.title}. ${n.body} Example foods: ${n.foods.join(", ")}.`,
    });
  }

  for (const [category, items] of Object.entries(coachFaq)) {
    for (const item of items) {
      chunks.push({
        id: `faq:${category}:${item.q}`,
        kind: "faq",
        title: item.q,
        text: `Q: ${item.q} A: ${item.a}`,
      });
    }
  }

  return chunks;
}
