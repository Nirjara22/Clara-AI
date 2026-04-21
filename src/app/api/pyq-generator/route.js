import { generateQuestions } from "@/lib/rag-chain";

export async function POST(request) {
  try {
    const { topic, examType = "IIT-JEE", numberOfQuestions = 5 } =
      await request.json();

    if (!topic?.trim()) {
      return Response.json({ error: "Topic required" }, { status: 400 });
    }

    const result = await generateQuestions(topic, examType, numberOfQuestions);

    return Response.json({
      success: true,
      questions: result.questions,
      pdfUsed: result.pdfUsed,
      pdfLink: result.pdfLink,
    });
  } catch (error) {
    console.error("PYQ Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}