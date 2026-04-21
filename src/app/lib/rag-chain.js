import { initGroqLLM, searchVectorStore, callGroqAPI } from "./langchain-setup";
import { searchAndFetchPDF } from "./gdrive-client";

const MODEL = "openai/gpt-oss-20b";

// RAG Chat Chain
export const createRAGChain = async (query) => {
  try {
    const vectorResults = await searchVectorStore(query, 5);

    let context = "";
    let sources = [];

    if (vectorResults.length > 0) {
      context = vectorResults
        .map((doc) => `[${doc.metadata?.subject || 'General'}] ${doc.pageContent}`)
        .join("\n\n");

      sources = vectorResults.map((doc) => ({
        subject: doc.metadata?.subject || 'General',
        snippet: doc.pageContent.substring(0, 100),
      }));
    }

    const systemPrompt = `You are Clara, an AI educational assistant.

${context ? `Reference Material:\n${context}\n` : ""}

Guidelines:
- Clear explanations
- Break down topics
- Give examples
- Be encouraging`;

    const messages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: query },
    ];

    const answer = await callGroqAPI(messages, MODEL);

    return {
      answer,
      sources,
    };
  } catch (error) {
    console.error("RAG Error:", error);
    throw error;
  }
};

// Question Generator
export const generateQuestions = async (topic, examType, count) => {
  try {
    const pdf = await searchAndFetchPDF(topic);

    const prompt = `Generate ${count} high-quality questions for ${examType} on: ${topic}
${pdf ? `From: ${pdf.name}` : ""}

Format as numbered list with answer key.`;

    const messages = [
      { role: "system", content: "You are an expert educator creating exam questions." },
      { role: "user", content: prompt },
    ];

    const questions = await callGroqAPI(messages, MODEL);

    return {
      questions,
      pdfUsed: pdf ? pdf.name : null,
      pdfLink: pdf ? pdf.driveLink : null,
    };
  } catch (error) {
    console.error("Question Error:", error);
    throw error;
  }
};

// Mistake Analyzer
export const analyzeMistake = async (topic, submitted, correct) => {
  try {
    const pdf = await searchAndFetchPDF(topic);

    const prompt = `Analyze this mistake and provide constructive feedback:
Topic: ${topic}
Student's Answer: ${submitted}
Correct Answer: ${correct}
${pdf ? `Reference Material: ${pdf.name}` : ""}

Provide:
1. What went wrong
2. Correct concept
3. Solution approach
4. Tips to avoid this mistake`;

    const messages = [
      { role: "system", content: "You are a patient and encouraging tutor analyzing student mistakes." },
      { role: "user", content: prompt },
    ];

    const analysis = await callGroqAPI(messages, MODEL);

    return {
      analysis,
      pdfUsed: pdf ? pdf.name : null,
      pdfLink: pdf ? pdf.driveLink : null,
    };
  } catch (error) {
    console.error("Mistake Error:", error);
    throw error;
  }
};

// Mind Map Generator
export const generateMindMap = async (topic) => {
  try {
    const pdf = await searchAndFetchPDF(topic);

    const prompt = `Create a detailed mind map structure for: ${topic}
${pdf ? `Using reference: ${pdf.name}` : ""}

Format as hierarchical structure with:
- Main topic in center
- Primary branches (3-5 main concepts)
- Secondary branches (sub-concepts)
- Key details for each branch`;

    const messages = [
      { role: "system", content: "You are an expert at creating mind maps and visual learning structures." },
      { role: "user", content: prompt },
    ];

    const mindmap = await callGroqAPI(messages, MODEL);

    return {
      mindmap,
      pdfUsed: pdf ? pdf.name : null,
      pdfLink: pdf ? pdf.driveLink : null,
    };
  } catch (error) {
    console.error("MindMap Error:", error);
    throw error;
  }
};

// Convert to Notes
export const convertToNotes = async (content, topic) => {
  try {
    const pdf = await searchAndFetchPDF(topic);

    const prompt = `Convert this textbook content into organized study notes:
Topic: ${topic}
Content: ${content}
${pdf ? `Reference: ${pdf.name}` : ""}

Create organized notes with:
- Key concepts highlighted
- Definitions in simple language
- Important formulas/equations
- Real-world examples
- Summary points`;

    const messages = [
      { role: "system", content: "You are an expert at creating concise, well-organized study notes." },
      { role: "user", content: prompt },
    ];

    const notes = await callGroqAPI(messages, MODEL);

    return {
      notes,
      pdfUsed: pdf ? pdf.name : null,
      pdfLink: pdf ? pdf.driveLink : null,
    };
  } catch (error) {
    console.error("Notes Error:", error);
    throw error;
  }
};

// Homework Help
export const provideHomeworkHelp = async (question, subject) => {
  try {
    const pdf = await searchAndFetchPDF(subject);

    const prompt = `Help solve this homework problem:
Subject: ${subject}
Question: ${question}
${pdf ? `Using: ${pdf.name}` : ""}

Provide:
1. Step-by-step solution
2. Explanation of each step
3. Key concepts involved
4. Tips for solving similar problems`;

    const messages = [
      { role: "system", content: "You are a patient tutor helping students understand homework problems step-by-step." },
      { role: "user", content: prompt },
    ];

    const help = await callGroqAPI(messages, MODEL);

    return {
      help,
      pdfUsed: pdf ? pdf.name : null,
      pdfLink: pdf ? pdf.driveLink : null,
    };
  } catch (error) {
    console.error("Help Error:", error);
    throw error;
  }
};