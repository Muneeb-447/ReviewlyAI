import { z } from "zod";

export const reviewResponseSchema = z.object({
  overview: z.string(),

  strengths: z.array(
    z.object({
      title: z.string(),
      explanation: z.string(),
    })
  ),

  improvements: z.array(
    z.object({
      title: z.string(),
      explanation: z.string(),
      suggestion: z.string(),
    })
  ),

  grammarIssues: z.array(
    z.object({
      original: z.string(),
      correction: z.string(),
      explanation: z.string(),
    })
  ),

  conclusion: z.string(),
});