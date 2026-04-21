export const extractTextFromPDFBuffer = async (buffer) => {
  try {
    const pdf = await import("pdfjs-dist");
    
    const pdfdoc = await pdf.getDocument({
      data: buffer,
    }).promise;

    let fullText = "";

    for (let i = 1; i <= pdfdoc.numPages; i++) {
      const page = await pdfdoc.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item) => item.str)
        .join(" ");
      fullText += pageText + "\n";
    }

    return fullText;
  } catch (error) {
    console.error("PDF extraction error:", error);
    return "";
  }
};

export const formatPDFForRAG = (text, subject) => {
  return {
    content: text,
    subject,
    metadata: {
      source: "google-drive",
      subject,
      timestamp: new Date().toISOString(),
    },
  };
};