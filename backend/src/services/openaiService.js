
import OpenAI from "openai";

export const generateAIResponse = async (message) => {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY is not configured");
    }

    const openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY
    });

    const response = await openai.responses.create({
        model: process.env.OPENAI_MODEL || "gpt-6.3-astra",

        instructions: `
            You are a helpful AI assistant.
            Answer clearly and accurately.
            Use simple language when explaining technical concepts.
        `,

        input: message
    });

    return response.output_text;
};
