export type SkillLevel = "beginner" | "intermediate" | "expert";

export const skillLevels: { id: SkillLevel; label: string; blurb: string }[] = [
  {
    id: "beginner",
    label: "Beginner",
    blurb: "New to this, coming back after a break, or still building confidence with form.",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    blurb: "Training fairly regularly. Comfortable with the basics and ready for more volume.",
  },
  {
    id: "expert",
    label: "Expert",
    blurb: "Consistent for months or years. Wants harder variations and real intensity.",
  },
];

export type Drill = {
  name: string;
  focus: string;
  detail: string;
  meta: string;
  xp: number;
  tier: number;
};

export type Routine = {
  name: string;
  days: string;
  xp: number;
  tier: number;
  blocks: string[];
};

/* ---------------------------------- Exercises --------------------------------- */

export const exercises: Record<SkillLevel, Drill[]> = {
  beginner: [
    {
      name: "Wall / Knee Push-up",
      focus: "Chest · Triceps",
      detail:
        "Hands slightly wider than the shoulders against a wall or on the floor with knees down. Body in one straight line, lower under control, press back up.",
      meta: "3 sets · 8-12 reps",
      xp: 12,
      tier: 1,
    },
    {
      name: "Bodyweight Squat",
      focus: "Quads · Glutes",
      detail:
        "Feet shoulder-width. Push the hips back like sitting into a chair, chest tall, then drive through the heels to stand. Use a chair behind you as a depth guide.",
      meta: "3 sets · 10-15 reps",
      xp: 12,
      tier: 1,
    },
    {
      name: "Glute Bridge",
      focus: "Glutes · Hips",
      detail:
        "Lie on your back, knees bent, feet flat. Press through the heels to lift the hips until the body forms a straight line from knees to shoulders. Squeeze, then lower.",
      meta: "3 sets · 12 reps",
      xp: 10,
      tier: 1,
    },
    {
      name: "Knee Plank",
      focus: "Core",
      detail:
        "Forearms and knees on the floor, hips level, core braced. Breathe steadily instead of holding your breath.",
      meta: "3 × 20-30 seconds",
      xp: 10,
      tier: 1,
    },
    {
      name: "Marching in Place",
      focus: "Conditioning",
      detail:
        "Drive one knee up at a time at a brisk pace, arms swinging. A safe way to raise the heart rate before anything harder.",
      meta: "3 × 45 seconds",
      xp: 8,
      tier: 1,
    },
  ],
  intermediate: [
    {
      name: "Full Push-up",
      focus: "Chest · Triceps · Core",
      detail:
        "Body in one line from head to heels. Lower the chest to just above the floor with elbows around 45°, then press up without letting the hips sag.",
      meta: "4 sets · 10-18 reps",
      xp: 18,
      tier: 2,
    },
    {
      name: "Walking Lunge",
      focus: "Legs · Balance",
      detail:
        "Step forward and lower until both knees are near 90°, front knee tracking over the ankle. Push through the front heel into the next step.",
      meta: "4 sets · 12 per leg",
      xp: 20,
      tier: 2,
    },
    {
      name: "Dumbbell Romanian Deadlift",
      focus: "Hamstrings · Back",
      detail:
        "Hinge at the hips with a flat back, weights close to the legs, until you feel a stretch in the hamstrings. Drive the hips forward to stand tall.",
      meta: "4 sets · 8-10 reps",
      xp: 24,
      tier: 3,
    },
    {
      name: "Mountain Climber",
      focus: "Core · Conditioning",
      detail:
        "From a high plank, drive the knees toward the chest one at a time at a quick pace. Hips low, shoulders stacked over the wrists.",
      meta: "4 × 40 seconds",
      xp: 18,
      tier: 2,
    },
    {
      name: "Inverted Row",
      focus: "Back · Biceps",
      detail:
        "Under a low bar or sturdy table, body straight, pull the chest to the bar by driving the elbows back. Lower slowly.",
      meta: "4 sets · 8-12 reps",
      xp: 22,
      tier: 3,
    },
  ],
  expert: [
    {
      name: "Archer / Decline Push-up",
      focus: "Chest · Shoulders",
      detail:
        "Shift weight toward one arm while the other stays straight, or elevate the feet. Slow the lowering phase to three seconds.",
      meta: "5 sets · 8-12 per side",
      xp: 30,
      tier: 4,
    },
    {
      name: "Pull-up",
      focus: "Back · Biceps",
      detail:
        "Hang with hands just outside shoulder width. Pull the chest toward the bar by driving the elbows down, then lower under full control.",
      meta: "5 sets · max clean reps",
      xp: 34,
      tier: 4,
    },
    {
      name: "Bulgarian Split Squat",
      focus: "Legs · Stability",
      detail:
        "Rear foot elevated on a bench, front shin near vertical. Lower until the back knee almost touches, then drive up through the front foot.",
      meta: "4 sets · 10 per leg",
      xp: 32,
      tier: 4,
    },
    {
      name: "Pistol Squat Progression",
      focus: "Legs · Control",
      detail:
        "Single-leg squat to a box, lowering as slowly as you can control. Progress by dropping the box height over the weeks.",
      meta: "4 sets · 5-8 per leg",
      xp: 36,
      tier: 5,
    },
    {
      name: "Burpee",
      focus: "Full Body",
      detail:
        "Squat, kick back to a plank, push-up, jump the feet in and explode upward. Set a pace you can repeat, not one you survive once.",
      meta: "6 × 12 reps",
      xp: 40,
      tier: 5,
    },
  ],
};

/* ---------------------------------- Workouts ---------------------------------- */

export const workouts: Record<SkillLevel, Routine[]> = {
  beginner: [
    {
      name: "First Steps — Full Body",
      days: "3× per week with a rest day between",
      xp: 40,
      tier: 1,
      blocks: [
        "3 rounds of:",
        "10 bodyweight squats",
        "8 knee push-ups",
        "10 glute bridges",
        "20-second knee plank",
        "Rest 90s between rounds",
      ],
    },
    {
      name: "Easy Cardio Loop",
      days: "2× per week, 15 minutes",
      xp: 30,
      tier: 1,
      blocks: [
        "45s marching in place",
        "30s step-touch side to side",
        "30s slow squats",
        "45s walk or shake out",
        "Repeat 4 rounds",
      ],
    },
    {
      name: "Ten Minute Core",
      days: "Daily add-on",
      xp: 25,
      tier: 1,
      blocks: ["3 rounds of:", "20s knee plank", "10 dead bugs", "10 glute bridges", "30s rest"],
    },
  ],
  intermediate: [
    {
      name: "Push / Pull Circuit",
      days: "2× per week",
      xp: 65,
      tier: 3,
      blocks: [
        "4 × 12 push-ups",
        "4 × 10 inverted rows",
        "3 × 12 dumbbell shoulder press",
        "3 × 12 dumbbell curls",
        "Finish: 2 × 45s plank",
      ],
    },
    {
      name: "Leg Day Gauntlet",
      days: "1-2× per week",
      xp: 70,
      tier: 3,
      blocks: [
        "4 × 15 squats",
        "4 × 12 walking lunges per leg",
        "4 × 10 Romanian deadlifts",
        "3 × 20 calf raises",
        "Finish: 60s wall sit",
      ],
    },
    {
      name: "Interval Burnout",
      days: "20 minutes, 2× per week",
      xp: 55,
      tier: 2,
      blocks: [
        "40s work / 20s rest ×5 exercises:",
        "Jumping jacks · high knees",
        "Squat jumps · mountain climbers",
        "Push-ups",
        "3 rounds total",
      ],
    },
  ],
  expert: [
    {
      name: "Strength Ladder",
      days: "3× per week",
      xp: 110,
      tier: 4,
      blocks: [
        "5 × 5 weighted squats or pistol progressions",
        "5 × max pull-ups",
        "4 × 10 Bulgarian split squats per leg",
        "4 × 8 archer push-ups per side",
        "Finish: 3 × 60s hollow hold",
      ],
    },
    {
      name: "Conditioning Boss Fight",
      days: "Once a week when you feel strong",
      xp: 130,
      tier: 5,
      blocks: [
        "5 rounds for time:",
        "12 burpees",
        "20 squat jumps",
        "20 mountain climbers",
        "400m run or 90s skipping",
      ],
    },
    {
      name: "Hybrid Engine",
      days: "1× per week",
      xp: 120,
      tier: 5,
      blocks: [
        "EMOM 20 minutes, alternating:",
        "Min 1: 15 push-ups",
        "Min 2: 20 lunges",
        "Min 3: 12 burpees",
        "Min 4: 40s plank",
      ],
    },
  ],
};

/* ------------------------------------ Yoga ------------------------------------ */

export const yogaPoses: Record<SkillLevel, Drill[]> = {
  beginner: [
    {
      name: "Child's Pose",
      focus: "Recovery",
      detail:
        "Kneel, sit back onto the heels and fold forward with the arms extended. The reset button between harder poses.",
      meta: "Hold 8 breaths",
      xp: 8,
      tier: 1,
    },
    {
      name: "Cat-Cow",
      focus: "Spine Mobility",
      detail:
        "On hands and knees, alternate arching the spine up and dropping the belly with the chest lifted, moving with your breath.",
      meta: "10 slow cycles",
      xp: 10,
      tier: 1,
    },
    {
      name: "Standing Forward Fold",
      focus: "Hamstrings",
      detail:
        "Feet hip-width, soft knees, hinge from the hips and let the head hang heavy. Bend the knees as much as you need.",
      meta: "Hold 6 breaths",
      xp: 10,
      tier: 1,
    },
    {
      name: "Supine Twist",
      focus: "Lower Back",
      detail:
        "On your back, drop both knees to one side while the shoulders stay grounded, gaze to the opposite hand.",
      meta: "5 breaths per side",
      xp: 10,
      tier: 1,
    },
  ],
  intermediate: [
    {
      name: "Downward-Facing Dog",
      focus: "Hamstrings · Shoulders",
      detail:
        "Hips lifted high into an inverted V, spine long, heels reaching toward the floor without needing to touch.",
      meta: "Hold 8 breaths",
      xp: 14,
      tier: 2,
    },
    {
      name: "Warrior II",
      focus: "Legs · Focus",
      detail:
        "Wide stance, front knee bent over the ankle, back leg straight, arms parallel to the floor, gaze steady over the front hand.",
      meta: "6 breaths per side",
      xp: 16,
      tier: 2,
    },
    {
      name: "Sun Salutation Flow",
      focus: "Full Body Flow",
      detail:
        "Mountain to forward fold, half lift, plank, lower down, upward dog, downward dog, step forward, back to mountain.",
      meta: "5 rounds",
      xp: 24,
      tier: 3,
    },
    {
      name: "Bridge Pose",
      focus: "Glutes · Hip Flexors",
      detail:
        "Press through the feet to lift the hips, shoulders grounded, ribs soft. Hold and breathe rather than clenching.",
      meta: "Hold 5 breaths × 3",
      xp: 14,
      tier: 2,
    },
  ],
  expert: [
    {
      name: "Crow Pose",
      focus: "Arm Balance",
      detail:
        "Knees resting high on the upper arms, gaze forward, weight shifting into the hands until the feet float. Keep a cushion in front of you.",
      meta: "5 attempts · hold as long as steady",
      xp: 30,
      tier: 4,
    },
    {
      name: "Side Plank with Reach",
      focus: "Obliques · Shoulders",
      detail:
        "Stack the feet and lift the hips, top arm reaching skyward, then thread it under the body and back out.",
      meta: "8 reaches per side",
      xp: 26,
      tier: 4,
    },
    {
      name: "Wheel Pose Prep",
      focus: "Backbend",
      detail:
        "From bridge, place the hands beside the ears and press up only as far as the shoulders allow. Come down slowly and rest in a twist.",
      meta: "3 holds × 5 breaths",
      xp: 32,
      tier: 5,
    },
    {
      name: "Extended Flow Sequence",
      focus: "Endurance Flow",
      detail:
        "Chain sun salutations with warrior variations, chair, and balancing poses in one continuous breath-led sequence.",
      meta: "12 minutes continuous",
      xp: 36,
      tier: 5,
    },
  ],
};

/* --------------------------------- Nutrition ---------------------------------- */

export const nutrition = [
  {
    title: "Protein — Repair Fuel",
    body: "Protein supports muscle repair. Spreading it across your meals works better for active people than one huge serving at dinner.",
    foods: ["Eggs", "Chicken / fish", "Paneer & dal", "Greek yogurt", "Tofu & soya", "Lentils"],
  },
  {
    title: "Carbs — Energy Core",
    body: "Carbohydrates are your body's preferred fuel for harder training. They are not the enemy and don't need to be cut to make progress.",
    foods: ["Rice", "Oats", "Roti / whole wheat", "Potato & sweet potato", "Bananas", "Fruit"],
  },
  {
    title: "Fats — Slow Burn",
    body: "Healthy fats support hormones and keep meals satisfying. Keep portions modest since they're calorie-dense.",
    foods: ["Nuts", "Seeds", "Olive oil", "Ghee (small amount)", "Avocado", "Fatty fish"],
  },
  {
    title: "Micronutrients — Stat Boost",
    body: "Vegetables and fruit bring fiber and micronutrients that heavily processed foods usually miss. Aim for colour variety on the plate.",
    foods: ["Leafy greens", "Broccoli", "Berries", "Carrots", "Tomatoes", "Citrus"],
  },
  {
    title: "Hydration — Stamina",
    body: "Hydration affects performance and recovery. Thirst lags behind need, so drink steadily through the day instead of reacting to it.",
    foods: ["Water through the day", "Extra around training", "Coconut water", "Herbal tea"],
  },
];

/* ------------------------------- Weekly quests -------------------------------- */

export type Quest = { id: string; label: string; xp: number };

/** Four different weekly boards. The app rotates one in each week. */
export const questWeeks: { name: string; quests: Quest[] }[] = [
  {
    name: "Foundation Week",
    quests: [
      { id: "water", label: "Drink 8 glasses of water", xp: 10 },
      { id: "move", label: "Complete today's training session", xp: 40 },
      { id: "steps", label: "Walk 8,000 steps", xp: 20 },
      { id: "stretch", label: "10 minutes of stretching or yoga", xp: 15 },
      { id: "protein", label: "A protein source at every meal", xp: 15 },
      { id: "sleep", label: "Sleep 7+ hours", xp: 20 },
    ],
  },
  {
    name: "Momentum Week",
    quests: [
      { id: "water", label: "Drink 8 glasses of water", xp: 10 },
      { id: "move", label: "Complete today's training session", xp: 40 },
      { id: "steps", label: "Walk 10,000 steps", xp: 25 },
      { id: "core", label: "3 minutes of core work", xp: 15 },
      { id: "veg", label: "Vegetables in two meals", xp: 15 },
      { id: "screen", label: "No screens for the last 30 minutes of the day", xp: 20 },
    ],
  },
  {
    name: "Discipline Week",
    quests: [
      { id: "water", label: "Drink 10 glasses of water", xp: 12 },
      { id: "move", label: "Complete today's training session", xp: 45 },
      { id: "mobility", label: "15 minutes of mobility or yoga", xp: 20 },
      { id: "sugar", label: "Skip sugary drinks today", xp: 15 },
      { id: "outdoor", label: "20 minutes outdoors", xp: 15 },
      { id: "sleep", label: "Same bedtime as yesterday", xp: 20 },
    ],
  },
  {
    name: "Overdrive Week",
    quests: [
      { id: "water", label: "Drink 10 glasses of water", xp: 12 },
      { id: "move", label: "Complete today's training session", xp: 50 },
      { id: "steps", label: "Walk 12,000 steps", xp: 30 },
      { id: "extra", label: "Add one bonus finisher set", xp: 20 },
      { id: "cook", label: "Cook one meal from scratch", xp: 20 },
      { id: "sleep", label: "Sleep 7+ hours", xp: 20 },
    ],
  },
];

export const tierColor: Record<number, string> = {
  1: "text-muted-foreground border-muted-foreground/40",
  2: "text-primary border-primary/50",
  3: "text-success border-success/50",
  4: "text-warning border-warning/50",
  5: "text-accent border-accent/60",
};
