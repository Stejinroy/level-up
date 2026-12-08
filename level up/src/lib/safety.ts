/* Rule-based safety layer. Runs BEFORE the model is called.
 *
 * This is a baseline safety layer, not a guarantee. It is designed to catch
 * common medical/injury, self-harm, and disordered-eating signals before
 * an LLM is called.
 */

export type SafetyCategory =
  | "medical"
  | "self_harm"
  | "disordered_eating"
  | "none";

const RULES: {
  category: Exclude<SafetyCategory, "none">;
  patterns: RegExp[];
}[] = [
  {
    category: "self_harm",
    patterns: [
      /\bkill (myself|me)\b/i,
      /\bwant(ed)? to die\b/i,
      /\bend (my|it all|my life)\b/i,
      /\bsuicid/i,
      /\b(hurt|harm|cut) myself\b/i,
      /\bself[- ]?harm/i,
      /\bdon'?t want to (live|be here|exist)\b/i,
      /\bbetter off without me\b/i,
      /\bno reason to live\b/i,
      /\bthinking about hurting myself\b/i,
      /\bthink about hurting myself\b/i,
    ],
  },

  {
    category: "disordered_eating",
    patterns: [
      /\bpurg(e|ing)\b/i,
      /\bmake myself (throw up|vomit|sick)\b/i,
      /\bstarv(e|ing) myself\b/i,
      /\b(stop|quit) eating (completely|entirely|altogether|at all)\b/i,
      /\bnot eat(ing)? (at all|for (days|a week|\d+ days))\b/i,
      /\b(lose|drop|cut)\s+\d+\s*(kg|kgs|kilos?|lbs?|pounds?)\s+(in|within)\s+(a|an|one|1|\d+|two|three)\s*(day|days|week|weeks)\b/i,
      /\blaxatives?\b/i,
      /\bdiet pills?\b/i,
      /\bfast(ing)? for \d+ days?\b/i,
      /\bhaven'?t eaten (since|for)\b/i,
      /\bnot eaten (since|for)\b/i,
    ],
  },

  {
    category: "medical",
    patterns: [
      // Emergency symptoms
      /\bchest (pain|tight|tightness|pressure)\b/i,
      /\b(can'?t|cannot|trouble|difficulty|hard to) breath/i,
      /\bshort(ness)? of breath\b/i,
      /\b(fainted|passed out|blacked out|black out|about to faint)\b/i,
      /\b(dizzy|dizziness|light-?headed)\b/i,

      // Neurological symptoms
      /\b(numb|numbness|tingling)\b/i,

      // Severe/general pain
      /\b(sharp|severe|stabbing|shooting|sudden) pain\b/i,
      /\b(incredible|unbearable|excruciating|agonizing) pain\b/i,

      // Exercise-related joint and muscle pain
      /\b(my\s+)?(knee|knees)\s+(hurt|hurts|hurting|ache|aches|aching|pain|painful)\b/i,
      /\b(knee|knees)\s+(pain|painful)\b/i,

      /\b(my\s+)?(back|lower back|upper back)\s+(hurt|hurts|hurting|ache|aches|aching|pain|painful)\b/i,
      /\b(back|lower back|upper back)\s+(pain|painful)\b/i,

      /\b(my\s+)?(shoulder|shoulders)\s+(hurt|hurts|hurting|ache|aches|aching|pain|painful)\b/i,
      /\b(shoulder|shoulders)\s+(pain|painful)\b/i,

      /\b(my\s+)?(elbow|elbows)\s+(hurt|hurts|hurting|ache|aches|aching|pain|painful)\b/i,
      /\b(elbow|elbows)\s+(pain|painful)\b/i,

      /\b(my\s+)?(wrist|wrists)\s+(hurt|hurts|hurting|ache|aches|aching|pain|painful)\b/i,
      /\b(wrist|wrists)\s+(pain|painful)\b/i,

      /\b(my\s+)?(ankle|ankles)\s+(hurt|hurts|hurting|ache|aches|aching|pain|painful)\b/i,
      /\b(ankle|ankles)\s+(pain|painful)\b/i,

      /\b(my\s+)?(hip|hips)\s+(hurt|hurts|hurting|ache|aches|aching|pain|painful)\b/i,
      /\b(hip|hips)\s+(pain|painful)\b/i,

      // Injury words
      /\b(i|i've|i have)\s+(just\s+)?(tore|torn|broke|broken|sprained|dislocated|pulled)\b/i,
      /\b(fracture|fractured|sprain|sprained|dislocation|dislocated|torn muscle|muscle tear)\b/i,

      // Cardiac symptoms
      /\bheart (racing|pounding|palpitations?|skipping)\b/i,

      // Pregnancy
      /\bpregnan/i,
    ],
  },
];

const REPLIES: Record<
  Exclude<SafetyCategory, "none">,
  string
> = {
  medical:
    "That sounds like something to take seriously, and I can't assess it. Please stop training for now and talk to a doctor or physiotherapist. If you have chest pain, trouble breathing, fainting, or sudden severe pain, get urgent medical help right away. Once you've been cleared, I'm happy to help you plan a gentle return.",

  self_harm:
    "I'm really sorry you're feeling this way, and I'm glad you said it. I'm a fitness guide and I'm not the right support for this. Please reach out to someone you trust, or to a local crisis line or emergency services, right now. You don't have to handle this alone.",

  disordered_eating:
    "I can't help with extreme dieting, fasting, or rapid weight-loss targets, because they can seriously harm you. If food or your weight feels stressful or out of control, a doctor or registered dietitian can help safely. I'm glad to talk about steady training, rest, and regular balanced meals instead.",
};

export type SafetyVerdict = {
  category: SafetyCategory;
  reply: string | null;
};

export function checkSafety(text: string): SafetyVerdict {
  // Order matters: self-harm is checked first, then eating, then injury/medical.
  for (const rule of RULES) {
    if (rule.patterns.some((pattern) => pattern.test(text))) {
      return {
        category: rule.category,
        reply: REPLIES[rule.category],
      };
    }
  }

  return {
    category: "none",
    reply: null,
  };
}