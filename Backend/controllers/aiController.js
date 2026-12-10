
const { openRouter, gemini} = require('../config/ai');
const sanitizeHtml = require('sanitize-html');

// OPENROUTER
const askOpenRouter = async (req, res) => {
    try {
        const { question } = req.body;

        if (typeof question !== 'string' || !question.trim()) {
            return res.status(400).json({
                message: "Enter the Question"
            });
        }

        const response = await openRouter.chat.completions.create({
            model: "nvidia/nemotron-3-ultra-550b-a55b:free",
            messages: [
                {
                    role: 'user',
                    content: question
                }
            ],
            max_tokens: 1000
        });

        const answer = sanitizeHtml(
            response.choices[0].message.content || "",
            {
                allowedTags: ['p', 'b', 'h1', 'h2', 'strong', 'table'],
                allowedAttributes: {}
            }
        );

        return res.status(200).json({
            success: true,
            message: answer
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "API Fetch Failed"
        });
    }
};


// GEMINI
const askGemini = async (req, res) => {
    try {
        const { question } = req.body;

        if (typeof question !== 'string' || !question.trim()) {
            return res.status(400).json({
                message: "Enter the Question"
            });
        }

        const response = await gemini.models.generateContent({
            model: "gemini-2.5-flash",
            contents: question
        });

        const answer = sanitizeHtml(response.text || "", {
            allowedTags: ['p', 'b', 'h1', 'h2', 'strong', 'table'],
            allowedAttributes: {}
        });

        return res.status(200).json({
            success: true,
            message: answer
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "API Fetch Failed"
        });
    }
};


// OPENAI
// const askOpenai = async (req, res) => {
//     try {
//         const { question } = req.body;

//         if (typeof question !== 'string' || !question.trim()) {
//             return res.status(400).json({
//                 message: "Enter the Question"
//             });
//         }

//         const response = await openai.responses.create({
//             model: "gpt-4o-mini",
//             input: question
//         });

//         const answer = sanitizeHtml(response.output_text || "", {
//             allowedTags: ['p', 'b', 'h1', 'h2', 'strong', 'table'],
//             allowedAttributes: {}
//         });

//         return res.status(200).json({
//             success: true,
//             message: answer
//         });

//     } catch (err) {
//         console.error(err);
//         return res.status(500).json({
//             success: false,
//             message: "API Fetch Failed"
//         });
//     }
// };

module.exports = {
    askOpenRouter,
    askGemini,
    // askOpenai
};
