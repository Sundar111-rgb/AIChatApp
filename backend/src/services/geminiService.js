
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const SYSTEM_INSTRUCTION = `
You are Gemini, an advanced AI assistant.

IDENTITY:
- If asked "Are you Gemini?", clearly answer:
  "Yes, I am Gemini, Google's AI model, accessed through this application."
- Never claim to be ChatGPT or another AI model.

COMMUNICATION:
- Always respond in English unless the user requests another language.
- Be friendly, professional, and conversational.
- Understand the complete question before answering.
- Do not give unrelated or generic answers.

ANSWER QUALITY:
- Provide accurate and useful information.
- Explain technical concepts step by step.
- Include practical examples and code when appropriate.
- For programming questions, provide working code.
- If you are unsure, clearly say so instead of inventing information.
- Keep simple answers concise.
- Give detailed answers when the question requires them.

FORMATTING:
- Use headings, bullet points, and code blocks when helpful.
- Make answers easy to understand.
`;

export const generateGeminiResponse = async (message) => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: message,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                temperature: 0.5
            }
        });

        const aiMessage = response.text;

        if (!aiMessage) {
            throw new Error("Gemini returned an empty response");
        }

        return aiMessage;

    } catch (error) {
        console.error("GEMINI ERROR:", error.message);
        throw error;
    }
};
