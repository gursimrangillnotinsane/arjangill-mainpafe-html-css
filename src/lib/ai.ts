import "server-only";

import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import type { z } from "zod";

/*
 * One place for structured AI calls (translation, spec extraction).
 * Provider: OpenAI when OPENAI_API_KEY (or OPENAPI) is set, otherwise Claude
 * when ANTHROPIC_API_KEY is set. AI_MODEL (or TRANSLATE_MODEL) overrides the model.
 */

function openaiKey() {
  return process.env.OPENAI_API_KEY || process.env.OPENAPI || "";
}

export function aiProvider(): "openai" | "anthropic" | null {
  if (openaiKey()) return "openai";
  if (process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN) return "anthropic";
  return null;
}

export function aiEnabled() {
  return aiProvider() !== null;
}

function model() {
  return (
    process.env.AI_MODEL ||
    process.env.TRANSLATE_MODEL ||
    (aiProvider() === "openai" ? "gpt-6-sol" : "claude-opus-5")
  );
}

/** A user-facing error with an HTTP status. */
export class AiError extends Error {
  constructor(
    message: string,
    public status = 502,
  ) {
    super(message);
  }
}

let anthropic: Anthropic | null = null;
let openai: OpenAI | null = null;

/**
 * Asks the model for JSON matching `schema`. `name` labels the schema;
 * `instructions` is the system prompt; `input` is the user content.
 */
export async function generateStructured<T>({
  schema,
  name,
  instructions,
  input,
}: {
  schema: z.ZodType<T>;
  name: string;
  instructions: string;
  input: string;
}): Promise<T> {
  const provider = aiProvider();
  if (!provider) throw new AiError("AI is off. Set OPENAI_API_KEY (or ANTHROPIC_API_KEY) in .env.", 503);

  try {
    if (provider === "openai") {
      openai ??= new OpenAI({ apiKey: openaiKey() });
      const response = await openai.responses.parse({
        model: model(),
        instructions,
        input,
        text: { format: zodTextFormat(schema, name) },
      });
      if (response.status === "incomplete") {
        throw new AiError("The text is too long to process in one go.");
      }
      if (!response.output_parsed) throw new AiError("The AI declined this request.");
      return response.output_parsed;
    }

    anthropic ??= new Anthropic();
    const response = await anthropic.beta.messages.parse({
      model: model(),
      max_tokens: 16000,
      output_config: { effort: "low", format: betaZodOutputFormat(schema) },
      // If the model declines, the API retries on a fallback model in the same call.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: instructions,
      messages: [{ role: "user", content: input }],
    });
    if (response.stop_reason === "refusal") throw new AiError("The AI declined this request.");
    if (response.stop_reason === "max_tokens") throw new AiError("The text is too long to process in one go.");
    if (!response.parsed_output) throw new AiError("The AI answered in an unexpected format. Try again.");
    return response.parsed_output;
  } catch (error) {
    if (error instanceof AiError) throw error;
    if (error instanceof OpenAI.AuthenticationError || error instanceof Anthropic.AuthenticationError) {
      throw new AiError("The AI API key is invalid.", 500);
    }
    if (error instanceof OpenAI.RateLimitError || error instanceof Anthropic.RateLimitError) {
      throw new AiError("Too many AI requests right now. Wait a minute and try again.", 429);
    }
    if (error instanceof OpenAI.APIError || error instanceof Anthropic.APIError) {
      throw new AiError(`AI service error (${error.status ?? "network"}).`);
    }
    throw error;
  }
}
