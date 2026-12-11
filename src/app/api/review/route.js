import { reviewRequestSchema } from "@/lib/validations/review";
import { extractText } from "@/lib/parsers/extract-text";
import { generateReview } from "@/lib/ai/generate-review";
import { aiErrorResponse, apiErrorResponse } from "@/lib/ai/route-error";

export async function POST(request) {
  try {
    let formData;

    try {
      formData = await request.formData();
    } catch {
      return apiErrorResponse(
        "INVALID_REQUEST",
        "Please submit a valid review request.",
        400
      );
    }

    let focusAreas;
    try {
      focusAreas = JSON.parse(formData.get("focusAreas") || "null");
    } catch {
      return apiErrorResponse(
        "INVALID_REQUEST",
        "Please select valid focus areas.",
        400
      );
    }

    const inputMode = formData.get("inputMode");
    const category = formData.get("category");
    const instructions = formData.get("instructions");
    const file = formData.get("file");
    const text = formData.get("text");

    const result = reviewRequestSchema.safeParse({
      inputMode,
      category,
      focusAreas,
      instructions,
      file: file || undefined,
      text: text ?? undefined,
    });

    if (!result.success) {
      return apiErrorResponse(
        "INVALID_REQUEST",
        result.error.issues[0]?.message || "Please check your document and review options.",
        400
      );
    }

    const validatedData = result.data;

    let documentText;

    if (validatedData.inputMode === "upload") {
      documentText = await extractText(validatedData.file);
    } else {
      documentText = validatedData.text;
    }

    if (!documentText?.trim()) {
      return apiErrorResponse(
        "EMPTY_DOCUMENT",
        "No readable text found in the document.",
        422
      );
    }

    if (documentText.length > 50000) {
      return apiErrorResponse(
        "DOCUMENT_TOO_LARGE",
        "Document text cannot exceed 50,000 characters.",
        413
      );
    }

    const review = await generateReview({
      documentText,
      category: validatedData.category,
      focusAreas: validatedData.focusAreas,
      instructions: validatedData.instructions,
    });

    const returnedAreas = review.focusAreaFeedback.map((item) => item.focusArea);
    const selectedAreas = validatedData.focusAreas;

    if (
      returnedAreas.length !== selectedAreas.length ||
      selectedAreas.some((area) => !returnedAreas.includes(area))
    ) {
      const error = new Error("AI returned an invalid focus area structure.");
      error.name = "InvalidAIOutputError";
      throw error;
    }

    const fileName =
      validatedData.inputMode === "upload"
        ? validatedData.file.name.replace(/\.[^/.]+$/, "").toLowerCase()
        : "Untitled Document";

    return Response.json({
      success: true,
      data: { ...review, name: fileName, documentText },
    });
  } catch (error) {
    return aiErrorResponse(error, "Review");
  }
}