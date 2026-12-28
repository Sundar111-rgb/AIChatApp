
const BASE_URL = "http://192.168.1.202:5050";

interface ChatResponse {
    success: boolean;
    message: string;
    data?: {
        userMessage: string;
        aiMessage: string;
    };
}

export const sendChatMessage = async (
    message: string
): Promise<string> => {

    try {
        const response = await fetch(`${BASE_URL}/api/chat`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message
            })
        });

        const result: ChatResponse = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Something went wrong"
            );
        }

        if (!result.data?.aiMessage) {
            throw new Error("AI response was empty");
        }

        return result.data.aiMessage;

    } catch (error) {
        console.error("Chat API Error:", error);
        throw error;
    }
};
