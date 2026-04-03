require("dotenv").config();
const express = require("express");
const axios = require("axios");
const expressAsyncHandler = require("express-async-handler");
const { requireAuth, clerkMiddleware } = require("@clerk/express");

const geminiApp = express.Router();
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODELS = ["gemini-1.5-pro-002", "gemini-1.5-flash"]; // Fallback models

if (!GEMINI_API_KEY) {
    console.error("⚠️ Missing Gemini API Key! Set GEMINI_API_KEY in your environment variables.");
}

// Middleware
geminiApp.use(clerkMiddleware());
geminiApp.use(express.json());

/**
 * 🔹 Calls Gemini AI API with retry and fallback
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function getFiltersFromGemini(query, attempt = 1, modelIndex = 0) {
    if (modelIndex >= GEMINI_MODELS.length) {
        console.error("❌ All Gemini API models failed. Returning empty response.");
        return {};
    }

    const model = GEMINI_MODELS[modelIndex];
    console.log(`🔹 Sending request to AI API (${model}) - Attempt ${attempt}`);

    try {
        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${GEMINI_API_KEY}`,
            {
                contents: [
                    {
                        role: "user",
                        parts: [{ text: `Extract details from this input: '${query}'.
                            Return a valid JSON object with only detected fields.
                            { "wearType": "", "gender": "", "category": "", "price": 0, "ageGroup": "", "size": [], "brand": "" }` }]
                    }
                ]
            },
            { headers: { "Content-Type": "application/json" } }
        );

        let aiResponse = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!aiResponse) return {};

        aiResponse = aiResponse.replace(/```json/g, "").replace(/```/g, "").trim();
        const parsedResponse = JSON.parse(aiResponse);
        return Object.fromEntries(Object.entries(parsedResponse).filter(([_, v]) => v !== "" && v !== null && v !== undefined));
    } catch (error) {
        console.error(`❌ Error with ${model}:`, error.message);

        if (error.response?.status === 429) {
            const delayTime = Math.pow(2, attempt) * 1000;
            console.warn(`⚠️ Rate limit hit! Retrying in ${delayTime / 1000}s...`);
            await delay(delayTime);
            return getFiltersFromGemini(query, attempt + 1, modelIndex + 1);
        }

        return {};
    }
}

// ✅ Route to process user input and extract filters
geminiApp.post("/process-input", expressAsyncHandler(async (req, res) => {
    const { query } = req.body;
    if (!query) return res.status(400).json({ message: "❌ Missing query parameter" });

    const extractedFilters = await getFiltersFromGemini(query);
    res.json({ message: "Process complete", payload: extractedFilters });
}));

module.exports = geminiApp;
