import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize safely. If no API key, the service functions will handle errors gracefully.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateProductLore = async (productName: string, fandom: string): Promise<string> => {
  if (!ai) {
    return "Lore unavailable. Please configure API_KEY.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Write a short, cinematic, and immersive "lore description" for a fictional or real prop replica called "${productName}" from the "${fandom}" universe. 
    It should sound like an museum archive entry. Keep it under 80 words. Focus on its history and significance.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "No lore found in the archives.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Archive connection lost. Lore unavailable.";
  }
};
