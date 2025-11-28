import { GoogleGenAI, Type } from "@google/genai";
import { PoemAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePoemSentiment = async (poemTitle: string): Promise<PoemAnalysis> => {
  const modelId = "gemini-2.5-flash";

  const prompt = `
    Analyze the Tang Dynasty poem titled "${poemTitle}". 
    If the input is just a title, recall the most famous poem with that title.
    
    Perform the following tasks:
    1. Retrieve the original poem content and author.
    2. Provide a very brief poetic translation or summary in English.
    3. Analyze the emotional spectrum. Identify 4-6 distinct emotions present in the poem and assign a percentage score (0-100) to each.
    4. Create a "mood palette". Select 4 colors (Hex codes) that abstractly represent the poem's atmosphere:
       - base: A background tone (e.g., deep night blue, rice paper white).
       - primary: The dominant emotional color.
       - secondary: A supporting gradient color.
       - accent: A contrasting highlight.
    5. Write a short artistic visual description for an abstract painting of this poem.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          author: { type: Type.STRING },
          content: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          translation: { type: Type.STRING },
          emotions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                score: { type: Type.NUMBER },
                description: { type: Type.STRING }
              }
            }
          },
          palette: {
            type: Type.OBJECT,
            properties: {
              base: { type: Type.STRING },
              primary: { type: Type.STRING },
              secondary: { type: Type.STRING },
              accent: { type: Type.STRING }
            }
          },
          visualizationPrompt: { type: Type.STRING }
        }
      }
    }
  });

  if (!response.text) {
    throw new Error("No response from Gemini.");
  }

  const data = JSON.parse(response.text) as PoemAnalysis;
  return data;
};