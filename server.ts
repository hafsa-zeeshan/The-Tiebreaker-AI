import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini client on server
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is missing. Gemini requests will fail if invoked.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "MISSING_KEY",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Endpoint for health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API Endpoint for decision analysis
app.post("/api/analyze-decision", async (req, res) => {
  try {
    const { title, mode, options: userOptions, context, customCriteria } = req.body;

    if (!title || typeof title !== "string") {
      return res.status(400).json({ error: "Title/decision prompt is required." });
    }

    const ai = getAiClient();

    const promptText = `
You are an expert executive decision analyst and behavioral economist.
Analyze the following decision scenario and produce a comprehensive, objective decision analysis payload in strict JSON format.

DECISION QUERY: "${title}"
${userOptions && userOptions.length > 0 ? `SPECIFIED OPTIONS: ${JSON.stringify(userOptions)}` : "Identify the 2 or 3 distinct primary options or paths for this decision."}
${context ? `USER CONTEXT & PRIORITIES: ${context}` : ""}
${customCriteria && customCriteria.length > 0 ? `FOCUS CRITERIA TO INCLUDE: ${JSON.stringify(customCriteria)}` : ""}

REQUIREMENTS:
1. Provide 2 to 4 options (e.g. Option A vs Option B or Yes vs No).
2. For EACH option, provide 3-5 distinct Pros and 3-5 Cons with impact weight ratings (1 to 5 for Pros, -1 to -5 for Cons) and a category (e.g. Financial, Lifestyle, Career, Risk, Time, Health, Strategy).
3. Provide 4 to 6 key decision criteria (e.g. Financial Cost, Long-term Growth, Stress & Well-being, Flexibility & Risk, Time Commitment).
4. Provide a matrix rating (score 1 to 10) for EVERY combination of Option and Criteria, with a 1-sentence justification reason.
5. Provide a full SWOT Analysis (Strengths, Weaknesses, Opportunities, Threats) for each option.
6. Provide an Executive Summary with a clear recommendation/verdict, confidence score (0-100%), key tiebreaker factor, and 2-3 overlooked blind spots.
7. Provide 2-3 intuitive "Gut Check" quiz questions to help the user test their emotional intuition.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: promptText,
      config: {
        systemInstruction: "You are The Tiebreaker AI, an unbiased, sharp, multi-perspective decision consultant. Always output structured, valid JSON matching the exact schema requested.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING, description: "e.g. opt-1, opt-2" },
                  name: { type: Type.STRING, description: "Concise name of the option" },
                  summary: { type: Type.STRING, description: "1-2 sentence overview of this choice" },
                  pros: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        text: { type: Type.STRING },
                        weight: { type: Type.INTEGER, description: "Impact score 1 to 5" },
                        category: { type: Type.STRING }
                      },
                      required: ["text", "weight", "category"]
                    }
                  },
                  cons: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        text: { type: Type.STRING },
                        weight: { type: Type.INTEGER, description: "Impact score -1 to -5" },
                        category: { type: Type.STRING }
                      },
                      required: ["text", "weight", "category"]
                    }
                  }
                },
                required: ["id", "name", "summary", "pros", "cons"]
              }
            },
            criteriaList: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING, description: "e.g. c1, c2" },
                  name: { type: Type.STRING, description: "e.g. Financial Return, Stress Level" },
                  description: { type: Type.STRING }
                },
                required: ["id", "name", "description"]
              }
            },
            matrixRatings: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  optionId: { type: Type.STRING },
                  criteriaId: { type: Type.STRING },
                  score: { type: Type.INTEGER, description: "1 to 10 scale" },
                  reason: { type: Type.STRING }
                },
                required: ["optionId", "criteriaId", "score", "reason"]
              }
            },
            swotAnalysis: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  optionId: { type: Type.STRING },
                  strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                  weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                  opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
                  threats: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["optionId", "strengths", "weaknesses", "opportunities", "threats"]
              }
            },
            executiveSummary: {
              type: Type.OBJECT,
              properties: {
                recommendedOptionId: { type: Type.STRING },
                confidenceScore: { type: Type.INTEGER, description: "0 to 100" },
                verdictTitle: { type: Type.STRING, description: "Bold bottom-line synthesis statement" },
                keyTiebreakerFactor: { type: Type.STRING, description: "The single most decisive deciding factor" },
                blindSpotsToConsider: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["recommendedOptionId", "confidenceScore", "verdictTitle", "keyTiebreakerFactor", "blindSpotsToConsider"]
            },
            gutCheckQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  optionAFeeling: { type: Type.STRING },
                  optionBFeeling: { type: Type.STRING }
                },
                required: ["question", "optionAFeeling", "optionBFeeling"]
              }
            }
          },
          required: [
            "title",
            "options",
            "criteriaList",
            "matrixRatings",
            "swotAnalysis",
            "executiveSummary",
            "gutCheckQuestions"
          ]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No text returned from Gemini API");
    }

    const jsonPayload = JSON.parse(text);
    return res.json(jsonPayload);
  } catch (err: any) {
    console.error("Error generating decision analysis:", err);
    return res.status(500).json({
      error: "Failed to analyze decision.",
      details: err?.message || String(err),
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
