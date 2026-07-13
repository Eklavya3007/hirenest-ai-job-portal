import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export async function GET() {
  try {
    const { text } = await generateText({
      model: google("gemini-2.5-flash-001"),
      prompt: "Say AI is working.",
    });

    return Response.json({
      success: true,
      text,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}