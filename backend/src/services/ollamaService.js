
const OLLAMA_URL = "http://127.0.0.1:11434/api/chat";

export const generateAIResponse = async (message) => {
    try {
        const response = await fetch(OLLAMA_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "qwen2.5:3b",
                messages: [
                    {
                        role: "system",
    content: "You are a helpful AI assistant. Always respond in English only. Do not use Hindi or any other language unless the user explicitly requests it. Give clear and concise answers."
                    },
                    {
                        role: "user",
                        content: message
                    }
                ],
                stream: false
            })
        });

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(`Ollama API error: ${response.status} - ${errorData}`);
        }

        const data = await response.json();

        return data.message.content;

    } catch (error) {
        console.error("OLLAMA ERROR:", error.message);
        throw error;
    }
};
