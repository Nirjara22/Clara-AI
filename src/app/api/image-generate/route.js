import { generateImage } from "@/utils/huggingface";

export async function POST(request) {
  try {
    const { prompt } = await request.json();

    if (!prompt?.trim()) {
      return Response.json({ error: "Prompt required" }, { status: 400 });
    }

    const imageBlob = await generateImage(prompt);
    const buffer = await imageBlob.arrayBuffer();
const base64 = Buffer.from(buffer).toString("base64");

// sometimes HF returns jpeg, not png
const imageUrl = `data:image/jpeg;base64,${base64}`;

    return Response.json({
      success: true,
      imageUrl,
    });
  } catch (error) {
    console.error("Image Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}