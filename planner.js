import { getPlan } from "../services/openai.js";

export async function createPlan(task) {
  const prompt = `
Convert this task into JSON steps:
Task: ${task}

Format:
[
  { "type": "goto", "url": "" },
  { "type": "click", "selector": "" },
  { "type": "type", "selector": "", "text": "" }
]
`;

  const result = await getPlan(prompt);

  try {
    return JSON.parse(result);
  } catch {
    console.log("Failed parsing, raw:", result);
    return [];
  }
}