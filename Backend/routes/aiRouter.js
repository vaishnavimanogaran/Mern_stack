
const express = require("express");
const {
    askOpenRouter,
    askGemini,
    // askOpenai
} = require("../controllers/aiController");

const limiter = require("../middleware/rateLimiter");

const aiRouter = express.Router();

aiRouter.post("/ask", limiter, askOpenRouter);
aiRouter.post("/gemini", limiter, askGemini);
// aiRouter.post("/openai", limiter, askOpenai);

module.exports = aiRouter;
