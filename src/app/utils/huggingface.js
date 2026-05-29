export const generateImage = async (prompt) => {
  try {
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;

    const response = await fetch(imageUrl);

    if (!response.ok) {
      throw new Error("Failed to fetch image");
    }

    const imageBlob = await response.blob();
    return imageBlob;

  } catch (error) {
    console.error("Image Error:", error);
    throw error;
  }
};