
import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosisResult } from "../types";

// Always use process.env.API_KEY directly in the named parameter.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function diagnosePlant(base64Image: string): Promise<DiagnosisResult> {
  // Use ai.models.generateContent directly with the model name and prompt content.
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image.split(',')[1] || base64Image
          }
        },
        {
          text: "You are an expert urban farming agronomist. Analyze this plant image for any signs of disease, pests, or nutrient deficiencies. Provide a clear diagnosis, symptoms identified, and a specific organic/home-ready cure."
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          diagnosis: { type: Type.STRING, description: "Name of the disease or condition." },
          cure: { type: Type.STRING, description: "Detailed treatment plan using accessible ingredients." },
          confidence: { type: Type.NUMBER, description: "Confidence score 0-1." },
          symptoms: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of visual symptoms observed."
          }
        },
        required: ["diagnosis", "cure", "confidence", "symptoms"]
      }
    }
  });

  try {
    // Access the .text property directly from the response.
    const text = response.text || "{}";
    return JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse diagnosis result", e);
    return {
      diagnosis: "Unknown Condition",
      cure: "Try watering consistently and ensure proper sunlight while our systems re-analyze.",
      confidence: 0,
      symptoms: ["Indeterminate visual markers"]
    };
  }
}
