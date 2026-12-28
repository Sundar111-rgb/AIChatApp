import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
//import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import chatRoutes from "./routes/chatRoutes.js";

//dotenv.config();

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_ORIGINS === "*"
        ? "*"
        : process.env.CLIENT_ORIGINS.split(",")
}));

// Parse JSON before registering routes
app.use(express.json({ limit: "10kb" }));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false
});

app.use("/api", limiter);

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        status: "healthy",
        service: "AIChat Backend"
    });
});

// Chat routes
app.use("/api/chat", chatRoutes);

const PORT = process.env.PORT || 5050;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Chat Server running on port ${PORT}`);
});
