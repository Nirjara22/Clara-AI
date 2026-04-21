import { provideHomeworkHelp } from "@/lib/rag-chain";

export async function POST(request) {
  try {
    const { question, subject = "General" } = await request.json();

    if (!question?.trim()) {
      return Response.json(
        { error: "Question required" },
        { status: 400 }
      );
    }

    const result = await provideHomeworkHelp(question, subject);

    return Response.json({
      success: true,
      help: result.help,
      pdfUsed: result.pdfUsed,
      pdfLink: result.pdfLink,
    });
  } catch (error) {
    console.error("Help Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}