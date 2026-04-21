import { generateMindMap } from "@/lib/rag-chain";

export async function POST(request) {
  try {
    const { topic } = await request.json();

    if (!topic?.trim()) {
      return Response.json({ error: "Topic required" }, { status: 400 });
    }

    const result = await generateMindMap(topic);

    return Response.json({
      success: true,
      mindmap: result.mindmap,
      pdfUsed: result.pdfUsed,
      pdfLink: result.pdfLink,
    });
  } catch (error) {
    console.error("MindMap Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}