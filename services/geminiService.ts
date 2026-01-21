
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async editImage(base64Image: string, prompt: string): Promise<string | null> {
    try {
      // Re-initialize to ensure latest key if needed (as per instructions for Nano Banana/Veo)
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Image.split(',')[1], // Strip metadata prefix if present
                mimeType: 'image/png',
              },
            },
            {
              text: prompt,
            },
          ],
        },
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      return null;
    } catch (error) {
      console.error("Gemini Image Edit Error:", error);
      return null;
    }
  }

  async getMasterpieceInfo(masterpieceTitle: string, museumName: string, lang: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide an elegant, professional art-historical description for the masterpiece "${masterpieceTitle}" located in the "${museumName}". The language should be ${lang === 'zh' ? 'Chinese' : 'English'}. Keep it to two paragraphs.`,
      });
      return response.text || "Information unavailable at this time.";
    } catch (error) {
      console.error("Gemini Info Error:", error);
      return "An error occurred while fetching information.";
    }
  }
}

export const geminiService = new GeminiService();
