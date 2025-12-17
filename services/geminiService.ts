import { GoogleGenAI, Type } from "@google/genai";
import { AiUrlAnalysis } from '../types';

export const analyzeUrlWithGemini = async (url: string): Promise<AiUrlAnalysis> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are a world-class cybersecurity expert specialized in Phishing Detection.
    Your task is to analyze a given URL for potential phishing threats, social engineering patterns, or malicious intent.
    Be extremely critical. Look for typosquatting, weird TLDs, obfuscation, and context.
  `;

  const prompt = `Analyze this URL: "${url}". Assess its safety.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskLevel: {
              type: Type.STRING,
              enum: ['Safe', 'Low', 'Medium', 'High', 'Critical']
            },
            explanation: {
              type: Type.STRING,
              description: "A concise, non-technical explanation of why this URL is safe or dangerous."
            },
            indicators: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of specific technical or behavioral indicators found."
            }
          },
          required: ["riskLevel", "explanation", "indicators"],
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from AI");
    
    return JSON.parse(jsonText) as AiUrlAnalysis;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to perform AI analysis.");
  }
};