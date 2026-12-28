
//import { generateAIResponse } from "../services/ollamaService.js";
import { generateGeminiResponse } from "../services/geminiService.js";
export const sendMessage = async (req, res) => {
    try {
        const { message } = req.body;

        // Validate message
        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Message is required"
            });
        }

        if (message.length > 4000) {
            return res.status(400).json({
                success: false,
                message: "Message cannot exceed 4000 characters"
            });
        }

        // Generate AI response
        //const aiResponse = await generateAIResponse(message.trim());
const aiResponse = await generateGeminiResponse(message.trim());

        return res.status(200).json({
            success: true,
            message: "AI response generated successfully",
            data: {
                userMessage: message.trim(),
                aiMessage: aiResponse
            }
        });

    } catch (error) {
    console.error("OPENAI ERROR:", error);

    res.status(500).json({
        success: false,
        message: error.message
    });
}
};
