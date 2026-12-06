
import { generateImprovementPrompt } from "@/lib/ai/generate-prompt";

export async function POST(request) {
  try {
    const { documentText, reviewResult, category } =  await request.json();

    // Basic validation
    if (!documentText?.trim() ||  !reviewResult ||  !category ) {
      return Response.json(
        {
          success: false,
          message: "Missing required information.",
        },
        { status: 400 }
      );
    }

    // Generate improvement prompt
    const prompt = await generateImprovementPrompt({
      documentText,
      reviewResult,
      category,
    });

    return Response.json({
      success: true,
      data: { prompt },
    });

  } catch (error) {
    console.error("Prompt generation error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to generate improvement prompt.",
      },
      { status: 500 }
    );
  }
}
