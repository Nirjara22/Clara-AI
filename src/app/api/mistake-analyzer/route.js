import { analyzeMistake } from "@/lib/rag-chain";

export async function POST(request) {
  try {
    const { topic, submittedAnswer, correctAnswer } = await request.json();

    if (!submittedAnswer?.trim() || !correctAnswer?.trim()) {
      return Response.json(
        { error: "Both answers required" },
        { status: 400 }
      );
    }

    const result = await analyzeMistake(topic, submittedAnswer, correctAnswer);

    return Response.json({
      success: true,
      analysis: result.analysis,
      pdfUsed: result.pdfUsed,
      pdfLink: result.pdfLink,
    });
  } catch (error) {
    console.error("Analysis Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}