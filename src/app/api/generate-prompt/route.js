
import { generateImprovementPrompt } from "@/lib/ai/generate-prompt";
import { z } from "zod";
import { aiErrorResponse, apiErrorResponse } from "@/lib/ai/route-error";
import { reviewResponseSchema } from "@/lib/validations/reviewResponse";

const promptRequestSchema = z.object({
  documentText: z.string().trim().min(1).max(50000),
  reviewResult: reviewResponseSchema,
  category: z.enum(["Assignment", "Resume", "Proposal", "Report", "Article", "Other"]),
});

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return apiErrorResponse(
        "INVALID_REQUEST",
        "Please submit a valid prompt generation request.",
        400
      );
    }

    const result = promptRequestSchema.safeParse(body);
    if (!result.success) {
      return apiErrorResponse(
        "INVALID_REQUEST",
        "Please provide a document and its review.",
        400
      );
    }

    const prompt = await generateImprovementPrompt({
      documentText: result.data.documentText,
      reviewResult: result.data.reviewResult,
      category: result.data.category,
    });

    return Response.json({
      success: true,
      data: { prompt },
    });
  } catch (error) {
    return aiErrorResponse(error, "Prompt generation");
  }
}
