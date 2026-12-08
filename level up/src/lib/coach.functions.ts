import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { retrieve } from "./retrieve";
import { checkSafety } from "./safety";
import { SYSTEM_PROMPT, buildContext } from "./coachPrompt";

// The project's tsconfig has no Node types; this keeps `process.env` typed inside this module only.
declare const process: { env: Record<string, string | undefined> };

const skill = z.enum(["beginner", "intermediate", "expert"]).nullable();

const inputSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(600),
      }),
    )
    .min(1)
    .max(8),

  progress: z.object({
    level: z.number().int().min(1).max(999),
    streak: z.number().int().min(0).max(9999),
    week: z.number().int().min(1).max(9999),
    difficulty: z.number().int().min(1).max(999),
    skill: z.object({
      exercises: skill,
      workouts: skill,
      yoga: skill,
    }),
  }),
});

export type CoachReply = {
  reply: string;
  source: "safety" | "model" | "error";
};

const OFFLINE: CoachReply = {
  reply:
    "The Coach is unavailable right now. Try the quick answers below, or ask again in a bit.",
  source: "error",
};

export const askCoach = createServerFn({ method: "POST" })
  .validator((d: unknown) => inputSchema.parse(d))
  .handler(async ({ data }): Promise<CoachReply> => {
    const last = data.messages[data.messages.length - 1];

    if (!last || last.role !== "user") {
      return OFFLINE;
    }

    // Layer 1: safety rules.
    const verdict = checkSafety(last.content);

    if (verdict.reply) {
      return {
        reply: verdict.reply,
        source: "safety",
      };
    }

    const apiKey = process.env["GEMINI_API_KEY"];
    const model = process.env["GEMINI_MODEL"];

    if (!apiKey || !model) {
      console.error(
        "Coach: GEMINI_API_KEY or GEMINI_MODEL is not set",
      );
      return OFFLINE;
    }

    // Layer 2: retrieval + guarded model call.
    const hits = retrieve(
      last.content,
      4,
      data.progress.skill.exercises,
    );

    const context = buildContext(hits, data.progress);

    // Gemini expects the conversation to start with a user turn.
    const turns = data.messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      content: m.content,
    }));

    while (turns.length > 0 && turns[0]?.role !== "user") {
      turns.shift();
    }

    const contents = turns.map((t, i) => ({
      role: t.role,
      parts: [
        {
          text:
            i === turns.length - 1
              ? `${context}\n${t.content}`
              : t.content,
        },
      ],
    }));

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
      const url =
        `https://generativelanguage.googleapis.com/v1beta/models/` +
        `${encodeURIComponent(model)}:generateContent`;

      console.log(`Coach: requesting Gemini model "${model}"`);

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 700,
          },
        }),
        signal: controller.signal,
      });

      // Read the response body even when Gemini returns an error.
      if (!res.ok) {
        const errorBody = await res.text();

        console.error(
          "Coach: Gemini request failed",
          JSON.stringify({
            status: res.status,
            statusText: res.statusText,
            model,
            body: errorBody.slice(0, 4000),
          }),
        );

        return OFFLINE;
      }

      const json = (await res.json()) as {
        candidates?: {
          content?: {
            parts?: {
              text?: string;
            }[];
          };
        }[];
        promptFeedback?: {
          blockReason?: string;
        };
      };

      const text = json.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim();

      if (!text) {
        console.error(
          "Coach: Gemini returned no usable text",
          JSON.stringify(json).slice(0, 4000),
        );

        return {
          reply:
            "I couldn't come up with a safe answer to that. Try rephrasing, or ask a professional.",
          source: "error",
        };
      }

      return {
        reply: text,
        source: "model",
      };
    } catch (err) {
      console.error(
        "Coach: model call error",
        err instanceof Error
          ? {
              name: err.name,
              message: err.message,
              stack: err.stack,
            }
          : err,
      );

      return OFFLINE;
    } finally {
      clearTimeout(timer);
    }
  });