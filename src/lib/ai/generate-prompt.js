
import { generateText } from "ai";
import { gemini } from "@/lib/ai/gemini";

export async function generateImprovementPrompt({
  documentText,
  reviewResult,
  category,
}) {
  const { text } = await generateText({
    model: gemini,
    abortSignal: AbortSignal.timeout(60000),

    system: `
      You are an expert prompt engineer.

      Your task is to create a detailed and effective prompt
      that another AI model can use to improve an assignment.

      Do not improve the assignment yourself.
      Only generate the improvement prompt.

      The prompt must be clear, specific, and actionable.
      It must use the provided review feedback.
      It must preserve the original meaning and important information.
      It must instruct the AI not to invent facts or references.
    `,

    prompt: `
      Create an improvement prompt using the following information.

      DOCUMENT CATEGORY:
      ${category}

      REVIEW OVERVIEW:
      ${reviewResult.overview}

      OVERALL SCORE:
      ${reviewResult.overallScore}/100

      FOCUS AREA FEEDBACK:
      ${JSON.stringify(reviewResult.focusAreaFeedback, null, 2)}

      ORIGINAL ASSIGNMENT:
      ${documentText}

      REQUIREMENTS FOR THE GENERATED PROMPT:
      1. Assign the AI an appropriate role.
      2. Explain the objective of improving the assignment.
      3. Include the reviewer's identified weaknesses and suggestions.
      4. Preserve the original meaning and important arguments.
      5. Improve grammar, clarity, structure, and tone according to the feedback.
      6. Do not invent facts, statistics, or references.
      7. Ask the AI to return the complete improved assignment.
      8. Ask the AI to briefly explain the major improvements.

      Return only the final ready-to-use prompt.
    `,

    temperature: 0.3,
  });

  if (typeof text !== "string" || !text.trim()) {
    const error = new Error("The generated improvement prompt was empty.");
    error.name = "InvalidAIOutputError";
    throw error;
  }

  return text.trim();
}
