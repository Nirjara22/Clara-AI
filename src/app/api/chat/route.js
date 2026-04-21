import { createRAGChain } from "@/lib/rag-chain";

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message?.trim()) {
      return Response.json(
        { error: "Message required" },
        { status: 400 }
      );
    }

    const result = await createRAGChain(message);

    return Response.json({
      success: true,
      message: result.answer,
      sources: result.sources,
    });
  } catch (error) {
    console.error("Chat Error:", error);
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}