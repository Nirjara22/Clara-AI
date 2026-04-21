import { searchAndFetchPDF } from "@/lib/gdrive-client";
import { addDocumentsToVectorStore, createDocumentsFromText } from "@/lib/langchain-setup";

export async function POST(request) {
  try {
    const { subject } = await request.json();

    if (!subject?.trim()) {
      return Response.json({ error: "Subject required" }, { status: 400 });
    }

    const pdf = await searchAndFetchPDF(subject);

    if (!pdf) {
      return Response.json(
        { error: "PDF not found for subject: " + subject },
        { status: 404 }
      );
    }

    // Add to vector store
    const docs = createDocumentsFromText(pdf.text, {
      subject: pdf.subject,
      source: pdf.name,
    });
    await addDocumentsToVectorStore(docs);

    return Response.json({
      success: true,
      pdfName: pdf.name,
      pdfLink: pdf.driveLink,
      textLength: pdf.text.length,
      message: `✅ PDF loaded and indexed: ${pdf.name}`,
    });
  } catch (error) {
    console.error("PDF Search Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}