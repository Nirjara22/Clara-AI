import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export const callGroq = async (messages, model = "openai/gpt-oss-20b") => {
  try {
    const response = await client.chat.completions.create({
      model,
      messages,
      temperature: 0.7,
      max_tokens: 2048,
    });

    return response.choices[0]?.message?.content || "";
  } catch (error) {
    console.error("Groq Error:", error);
    throw error;
  }
};

export default client;