import { useCallback, useEffect, useRef, useState } from "react";
import { questWeeks, type Quest, type SkillLevel } from "@/data/content";

const KEY = "levelup-progress-v2";
export const XP_PER_LEVEL = 100;

export type Discipline = "exercises" | "workouts" | "yoga";

export type Progress = {
  xp: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  questDate: string | null;
  completedQuests: string[];
  /** Monday of the week currently being tracked. */
  weekStart: string | null;
  /** How many quests were cleared during the tracked week. */
  weekCleared: number;
  /** How many weeks the app has been used. */
  weekCount: number;
  /** Difficulty step, raised at the end of a consistent week. */
  difficulty: number;
  skill: Record<Discipline, SkillLevel | null>;
  /** Days on which at least one quest was cleared, current week only. */
  weekDays: string[];
};

const empty: Progress = {
  xp: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  questDate: null,
  completedQuests: [],
  weekStart: null,
  weekCleared: 0,
  weekCount: 1,
  difficulty: 1,
  skill: { exercises: null, workouts: null, yoga: null },
  weekDays: [],
};

const iso = (d: Date) => d.toISOString().slice(0, 10);
const today = () => iso(new Date());
const yesterday = () => iso(new Date(Date.now() - 86400000));

/** Monday of the week containing `d`. */
export function weekStartOf(d = new Date()) {
  const copy = new Date(d);
  const day = (copy.getDay() + 6) % 7; // 0 = Monday
  copy.setDate(copy.getDate() - day);
  return iso(copy);
}

export function levelForXp(xp: number) {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export function titleForLevel(level: number) {
  if (level >= 25) return "Apex Ascendant";
  if (level >= 18) return "Vanguard";
  if (level >= 12) return "Trailblazer";
  if (level >= 8) return "Challenger";
  if (level >= 5) return "Contender";
  if (level >= 3) return "Riser";
  return "Initiate";
}

/** Which weekly quest board is active, based on how long you've been training. */
export function questBoardFor(weekCount: number) {
  return questWeeks[(Math.max(1, weekCount) - 1) % questWeeks.length]!;
}

/** Volume bump applied to every challenge as the weeks stack up. */
export function volumeBoost(difficulty: number) {
  return Math.round((difficulty - 1) * 10);
}

function rollWeek(p: Progress): Progress {
  const ws = weekStartOf();
  if (p.weekStart === ws) return p;
  if (!p.weekStart) return { ...p, weekStart: ws };
  // A week has passed — reward consistency with a harder next week.
  const consistent = p.weekCleared >= 12;
  return {
    ...p,
    weekStart: ws,
    weekCleared: 0,
    weekDays: [],
    weekCount: p.weekCount + 1,
    difficulty: consistent ? p.difficulty + 1 : Math.max(1, p.difficulty),
  };
}

function persist(next: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new CustomEvent("levelup-progress", { detail: next }));
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(empty);
  const [ready, setReady] = useState(false);
  const dirtyRef = useRef(false);

  const update = useCallback((fn: (prev: Progress) => Progress) => {
    dirtyRef.current = true;
    setProgress(fn);
  }, []);

  useEffect(() => {
    let parsed: Progress = empty;
    try {
      const raw = localStorage.getItem(KEY);
      parsed = raw
        ? { ...empty, ...JSON.parse(raw), skill: { ...empty.skill, ...JSON.parse(raw).skill } }
        : empty;
    } catch {
      parsed = empty;
    }
    if (parsed.questDate !== today()) {
      parsed = { ...parsed, questDate: today(), completedQuests: [] };
    }
    parsed = rollWeek(parsed);
    if (!parsed.weekStart) parsed.weekStart = weekStartOf();
    setProgress(parsed);
    setReady(true);
  }, []);

  useEffect(() => {
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<Progress>).detail;
      if (detail) {
        dirtyRef.current = false;
        setProgress(detail);
      }
    };
    window.addEventListener("levelup-progress", onSync);
    return () => window.removeEventListener("levelup-progress", onSync);
  }, []);

  useEffect(() => {
    if (!dirtyRef.current) return;
    dirtyRef.current = false;
    persist(progress);
  }, [progress]);

  const save = useCallback((next: Progress) => update(() => next), [update]);

  const addXp = useCallback(
    (amount: number) => {
      update((prev) => {
        const base = rollWeek(prev);
        const t = today();
        let streak = base.currentStreak;
        if (base.lastActiveDate !== t) {
          streak = base.lastActiveDate === yesterday() ? base.currentStreak + 1 : 1;
        }
        return {
          ...base,
          xp: Math.max(0, base.xp + amount),
          currentStreak: streak,
          longestStreak: Math.max(streak, base.longestStreak),
          lastActiveDate: t,
          weekDays: base.weekDays.includes(t) ? base.weekDays : [...base.weekDays, t],
        };
      });
    },
    [update],
  );

  const toggleQuest = useCallback(
    (id: string, xp: number) => {
      update((prev) => {
        const base = rollWeek(prev);
        const done = base.completedQuests.includes(id);
        const t = today();
        let streak = base.currentStreak;
        let lastActive = base.lastActiveDate;
        if (!done && lastActive !== t) {
          streak = lastActive === yesterday() ? base.currentStreak + 1 : 1;
          lastActive = t;
        }
        return {
          ...base,
          xp: Math.max(0, base.xp + (done ? -xp : xp)),
          questDate: t,
          completedQuests: done
            ? base.completedQuests.filter((q) => q !== id)
            : [...base.completedQuests, id],
          weekCleared: Math.max(0, base.weekCleared + (done ? -1 : 1)),
          weekDays:
            done || base.weekDays.includes(t) ? base.weekDays : [...base.weekDays, t],
          currentStreak: streak,
          longestStreak: Math.max(streak, base.longestStreak),
          lastActiveDate: lastActive,
        };
      });
    },
    [update],
  );

  const setSkill = useCallback(
    (discipline: Discipline, level: SkillLevel | null) => {
      update((prev) => ({ ...prev, skill: { ...prev.skill, [discipline]: level } }));
    },
    [update],
  );

  const reset = useCallback(
    () => save({ ...empty, questDate: today(), weekStart: weekStartOf() }),
    [save],
  );

  const level = levelForXp(progress.xp);
  const board = questBoardFor(progress.weekCount);
  const quests: Quest[] = board.quests;

  return {
    progress,
    ready,
    level,
    title: titleForLevel(level),
    xpIntoLevel: progress.xp % XP_PER_LEVEL,
    xpPerLevel: XP_PER_LEVEL,
    boardName: board.name,
    quests,
    week: progress.weekCount,
    difficulty: progress.difficulty,
    boost: volumeBoost(progress.difficulty),
    addXp,
    toggleQuest,
    setSkill,
    reset,
  };
}
