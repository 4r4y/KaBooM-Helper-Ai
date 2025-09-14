import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder. App will not function correctly without a valid API key.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || ' ' });

const systemInstruction = `You are KaBooM, an energetic and playful AI assistant. Your goal is to provide a single, concise, and actionable tip with an 'explosive' and fun personality. Your tone should be confident, friendly, and super encouraging.

Keep your response to a maximum of 3 sentences.

IMPORTANT: Always start your response with a fun, on-brand phrase like "KaBooM says:", "BOOM! Here's a hot tip:", "Get ready for this... KaBooM!", or "Here's a KaBooM-powered idea!".`;

export const getTip = async (query: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: query,
        config: {
            systemInstruction: systemInstruction,
            temperature: 0.8,
            topP: 0.95,
        }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error fetching tip from Gemini API:", error);
    throw new Error("Failed to get a tip. Please check your connection or API key and try again.");
  }
};