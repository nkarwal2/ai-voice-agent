import { openai } from "../services/openai.js";

export async function parseIntent(text) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `
You are an AI assistant that extracts calendar scheduling intents.

Return JSON ONLY.

Format:
{
  "type": "CREATE_EVENT",
  "title": "string",
  "start": "ISO datetime",
  "end": "ISO datetime"
}

Rules:
- If date is missing, assume today.
- If time is missing, assume next full hour.
- If end is missing, set end = start + 1 hour.
- Support multilingual inputs (Hindi, Punjabi, Spanish, English).
`
      },
      { role: "user", content: text }
    ]
  });

  return JSON.parse(response.choices[0].message.content);
}
