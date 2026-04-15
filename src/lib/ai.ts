import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function explainSnippet(code: string, language: string) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Explain the following ${language} code snippet clearly and concisely for a developer. Focus on what it does and any key functions or logic used. Keep it professional.

Code:
\`\`\`${language}
${code}
\`\`\``;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return text;
  } catch (error) {
    console.error("AI Explanation Error:", error);
    throw new Error("Failed to generate AI explanation.");
  }
}
