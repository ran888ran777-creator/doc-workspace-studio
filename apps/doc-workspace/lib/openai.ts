import OpenAI from "openai";
import { env } from "@/lib/env";

type AiProvider = "disabled" | "openai" | "anthropic";

function getProvider(): AiProvider {
  if (env.OPENAI_API_KEY) {
    return "openai";
  }

  if (env.ANTHROPIC_API_KEY) {
    return "anthropic";
  }

  return "disabled";
}

function getOpenAIClient() {
  return new OpenAI({
    apiKey: env.OPENAI_API_KEY,
    baseURL: env.OPENAI_BASE_URL || undefined
  });
}

async function callAnthropic(prompt: string, system: string) {
  const response = await fetch(env.ANTHROPIC_BASE_URL, {
    method: "POST",
    headers: {
      "x-api-key": env.ANTHROPIC_API_KEY ?? "",
      "anthropic-version": "2023-06-01",
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model: env.ANTHROPIC_MODEL,
      max_tokens: 1400,
      system,
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`${response.status} ${response.statusText}${text ? `: ${text}` : ""}`);
  }

  const payload = (await response.json()) as {
    content?: Array<{ type?: string; text?: string }>;
  };

  return payload.content?.find((item) => item.type === "text")?.text ?? "";
}

export function isAiConfigured() {
  return getProvider() !== "disabled";
}

export function getAiProviderLabel() {
  const provider = getProvider();
  if (provider === "openai") {
    return "OpenAI-compatible";
  }
  if (provider === "anthropic") {
    return "Claude";
  }
  return "Disabled";
}

export async function generateSummary(markdown: string) {
  const provider = getProvider();

  if (provider === "disabled") {
    throw new Error("AI provider is not configured. Add OPENAI_* or ANTHROPIC_* env vars.");
  }

  if (provider === "anthropic") {
    return callAnthropic(
      `Summarize this document. Return overview, key facts, and action items.\n\n${markdown}`,
      "You summarize parsed business documents with precision."
    );
  }

  const client = getOpenAIClient();
  const completion = await client.chat.completions.create({
    model: env.OPENAI_MODEL,
    messages: [
      {
        role: "system",
        content: "You summarize parsed business documents with precision."
      },
      {
        role: "user",
        content: `Summarize this document. Return overview, key facts, and action items.\n\n${markdown}`
      }
    ]
  });

  return completion.choices[0]?.message?.content ?? "";
}

export async function answerQuestion(markdown: string, question: string) {
  const provider = getProvider();

  if (provider === "disabled") {
    throw new Error("AI provider is not configured. Add OPENAI_* or ANTHROPIC_* env vars.");
  }

  if (provider === "anthropic") {
    return callAnthropic(
      `Document:\n${markdown}\n\nQuestion:\n${question}`,
      "Answer only from the provided document text. If evidence is missing, say so directly."
    );
  }

  const client = getOpenAIClient();
  const completion = await client.chat.completions.create({
    model: env.OPENAI_MODEL,
    messages: [
      {
        role: "system",
        content: "Answer only from the provided document text. If evidence is missing, say so directly."
      },
      {
        role: "user",
        content: `Document:\n${markdown}\n\nQuestion:\n${question}`
      }
    ]
  });

  return completion.choices[0]?.message?.content ?? "";
}
