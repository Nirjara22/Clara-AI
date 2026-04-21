import { convertToNotes } from "@/lib/rag-chain";

export async function POST(request) {
  try {
    const { bookContent, topic } = await request.json();

    if (!bookContent?.trim()) {
      return Response.json({ error: "Content required" }, { status: 400 });
    }

    const result = await convertToNotes(bookContent, topic || "General");

    return Response.json({
      success: true,
      notes: result.notes,
      pdfUsed: result.pdfUsed,
      pdfLink: result.pdfLink,
    });
  } catch (error) {
    console.error("Notes Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}