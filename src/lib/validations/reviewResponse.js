
import { z } from "zod";

const feedbackItemSchema = z.object({
  title: z.string(),
  explanation: z.string(),
});

const improvementSchema = z.object({
  title: z.string(),
  explanation: z.string(),
  suggestion: z.string(),
});

const focusAreaSchema = z.object({
  focusArea: z.enum(["clarity", "grammar", "structure", "tone"]),
  score: z.number().int().min(0).max(100),
  summary: z.string(),
  strengths: z.array(feedbackItemSchema),
  improvements: z.array(improvementSchema),
});

export const reviewResponseSchema = z.object({
  name: z.string(),
  overallScore: z.number().int().min(0).max(100),
  overview: z.string(),
  focusAreaFeedback: z.array(focusAreaSchema),
  conclusion: z.string(),
});
