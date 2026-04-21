import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

// Initialize Groq LLM
export const initGroqLLM = () => {
  return client;
};

// Simple in-memory vector store
let vectorStore = [];

export const getVectorStore = async () => {
  return vectorStore;
};

// Add documents to vector store
export const addDocumentsToVectorStore = async (documents) => {
  try {
    vectorStore = [...vectorStore, ...documents];
    console.log(`✅ Added ${documents.length} documents to vector store`);
    return documents;
  } catch (error) {
    console.error("Error adding documents:", error);
    throw error;
  }
};

// Search vector store using simple text matching
export const searchVectorStore = async (query, k = 5) => {
  try {
    if (vectorStore.length === 0) {
      console.log("Vector store is empty");
      return [];
    }

    const queryWords = query.toLowerCase().split(/\s+/);
    
    const scored = vectorStore.map((doc) => {
      const docText = doc.pageContent?.toLowerCase() || "";
      let score = 0;
      
      for (const word of queryWords) {
        if (docText.includes(word)) {
          score++;
        }
      }
      
      return { ...doc, score };
    });

    const results = scored
      .filter((doc) => doc.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, k);

    console.log(`Found ${results.length} matching documents`);
    return results;
  } catch (error) {
    console.error("Search error:", error);
    return [];
  }
};

// Create documents from text
export const createDocumentsFromText = (text, metadata = {}) => {
  const docs = [];
  const chunks = text.split(/\n\n+/);
  
  for (const chunk of chunks) {
    if (chunk.trim().length > 50) {
      docs.push({
        pageContent: chunk.trim(),
        metadata: { ...metadata, createdAt: new Date().toISOString() },
      });
    }
  }
  
  return docs;
};

// Split text into chunks
export const splitText = (text, chunkSize = 1000, overlap = 200) => {
  const chunks = [];
  
  for (let i = 0; i < text.length; i += chunkSize - overlap) {
    chunks.push(text.substring(i, i + chunkSize));
  }
  
  return chunks;
};

// Call Groq API with openai/gpt-oss-20b model
export const callGroqAPI = async (messages, model = "openai/gpt-oss-20b") => {
  try {
    const response = await client.chat.completions.create({
      model,
      messages,
      temperature: 0.7,
      max_tokens: 2048,
    });

    return response.choices[0]?.message?.content || "";
  } catch (error) {
    console.error("Groq API Error:", error);
    throw error;
  }
};