import { reviewRequestSchema } from "@/lib/validations/review";
import { extractText } from "@/lib/parsers/extract-text";
import { generateReview } from "@/lib/ai/generate-review";

export async function POST(request) {
  try {
    // 1. Receive form data
    const formData = await request.formData();

    // 2. Extract values
    let focusAreas;

    try {
      focusAreas = JSON.parse(formData.get("focusAreas") || "null");
    } catch {
      return Response.json(
        { success: false, message: "Invalid focus areas format." },
        { status: 400 }
      );
    }
    const inputMode = formData.get("inputMode");
    const category = formData.get("category");
    const instructions = formData.get("instructions");
    const file = formData.get("file");
    const text = formData.get("text");

    // 3. Validate request
    const result = reviewRequestSchema.safeParse({
      inputMode,
      category,
      focusAreas,
      instructions,
      file: file || undefined,
      text: text ?? undefined,
    });

    if (!result.success) {
      return Response.json(
        {
          success: false,
          errors: result.error.flatten(),
        },
        { status: 400 }
      );
    }
    const validatedData = result.data;



    // 4. Extract document text
    let documentText;

    if (validatedData.inputMode === "upload") {
      documentText = await extractText(validatedData.file);
    } else {
      documentText = validatedData.text;
    }

    // 5. Check extracted content
    if (!documentText?.trim()) {
      return Response.json(
        {
          success: false,
          message: "No readable text found in the document.",
        },
        { status: 422 }
      );
    }

    if (documentText.length > 50000) {
      return Response.json(
        {
          success: false,
          message: "Document text cannot exceed 50,000 characters.",
        },
        { status: 413 }
      );
    }

console.log(documentText)

    // 6. Generate AI review
   const review = await generateReview({
  documentText,
  category: validatedData.category,
  focusAreas: validatedData.focusAreas,
  instructions: validatedData.instructions,
});

const returnedAreas = review.focusAreaFeedback.map(
  (item) => item.focusArea
);

const selectedAreas = validatedData.focusAreas;

if (
  returnedAreas.length !== selectedAreas.length ||
  selectedAreas.some((area) => !returnedAreas.includes(area))
) {
  throw new Error("AI returned an invalid focus area structure.");
}


    const fileName = validatedData.inputMode === "upload" ? validatedData.file.name.replace(/\.[^/.]+$/, "").toLowerCase() : "Untitled Document";

    // console.log("kawai :", review)
    
    // 7. Return AI response
    return Response.json({
      success: true,
      data: { name: fileName , documentText, ...review },
    });

  } catch (error) {
    console.error("Review API error:", error);

    return Response.json(
      { success: false, message: "Internal server error." },
      { status: 500 }
    );
  }
}