import { InferenceClient } from "@huggingface/inference";

const hf = new InferenceClient(process.env.HF_TOKEN);

export const generateImage = async (prompt) => {
  try {
    const image = await hf.textToImage({
      inputs: prompt,
      model: "stabilityai/stable-diffusion-xl-base-1.0",
    });

    return image;
  } catch (error) {
    console.error("HuggingFace Error:", error);
    throw error;
  }
};

export default hf;