
const express = require("express");
const {
    askOpenRouter,

    // askOpenai
} = require("../controllers/aiController");

const limiter = require("../middleware/rateLimiter");

const aiRouter = express.Router();

aiRouter.post("/ask", limiter, askOpenRouter);

// aiRouter.post("/openai", limiter, askOpenai);

module.exports = aiRouter;
