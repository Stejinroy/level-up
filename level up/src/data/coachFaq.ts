/** Static quick answers shown on the Coach page and used as retrieval knowledge. */
export type Category = "Exercise" | "Workouts" | "Yoga" | "Nutrition" | "Mindset";

export const coachFaq: Record<Category, { q: string; a: string }[]> = {
  Exercise: [
    {
      q: "How do I know my form is right?",
      a: "Slow the rep down. If you can't control the lowering phase, the weight or variation is too hard. Film one set from the side and compare it to the description in the Skill Library.",
    },
    {
      q: "How many reps should I do?",
      a: "Stop 1-2 reps before total failure on most sets. That's enough to drive progress without wrecking your next session.",
    },
    {
      q: "Something hurts — should I push through?",
      a: "No. Sharp pain, joint pain or anything lingering means stop and see a doctor or physiotherapist. Pushing through is how a week off becomes three months off.",
    },
  ],
  Workouts: [
    {
      q: "How often should I train?",
      a: "Three sessions a week, with a rest day between, is plenty to start. Consistency beats intensity — a short routine done regularly beats a brutal one done once and abandoned.",
    },
    {
      q: "I missed a day. Should I do double tomorrow?",
      a: "Never. Missing a day costs you almost nothing; doubling up to 'make up' is how people get injured and quit. Just start the next session on schedule.",
    },
    {
      q: "When do I move up a rank?",
      a: "When the current routine feels controlled and you finish with a little left in the tank for two weeks straight.",
    },
  ],
  Yoga: [
    {
      q: "I'm not flexible enough for yoga.",
      a: "Flexibility is the result, not the entry fee. Bend the knees in downward dog, shorten the stance in warrior II — the pose adapts to you.",
    },
    {
      q: "When should I do it?",
      a: "Sun salutations work as a warm-up; child's pose, cat-cow and bridge work best on rest days or after training.",
    },
    {
      q: "How deep should a stretch go?",
      a: "To a strong stretch, never into pain. Yoga rewards breath and control far more than depth.",
    },
  ],
  Nutrition: [
    {
      q: "Do I need to cut carbs?",
      a: "No. Carbohydrates are your body's preferred fuel for harder training. They're not 'bad' and don't need avoiding to see progress.",
    },
    {
      q: "How much protein?",
      a: "Aim for a protein source at each meal rather than one huge serving — spreading it out works better for active people.",
    },
    {
      q: "Should I follow a strict diet plan?",
      a: "This app gives general, educational guidance only. For a personalised plan — especially with any health condition — talk to a registered dietitian or doctor.",
    },
  ],
  Mindset: [
    {
      q: "How do I keep the streak alive?",
      a: "Shrink the minimum. On a bad day, one quest counts. The habit is the win; the workout quality is a bonus.",
    },
    {
      q: "I don't see changes yet.",
      a: "Track what you did, not how you look — sessions completed, reps added, streak length. Those move weeks before anything visible does.",
    },
    {
      q: "Is rest really progress?",
      a: "Yes. Muscle rebuilds between sessions, not during them. Rest days are part of the plan, not a failure of it.",
    },
  ],
};

export const faqCategories = Object.keys(coachFaq) as Category[];
