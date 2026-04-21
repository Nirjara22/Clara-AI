import { listPDFsFromFolder } from "@/lib/gdrive-client";

export async function GET(request) {
  try {
    const pdfs = await listPDFsFromFolder(
      process.env.GOOGLE_DRIVE_FOLDER_ID
    );

    return Response.json({
      success: true,
      pdfs,
    });
  } catch (error) {
    console.error("Drive Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}